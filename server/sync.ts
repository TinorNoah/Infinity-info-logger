import { db } from './db';

const API_BASE_URL = 'https://app.startinfinity.com/api/v2';

async function fetchInfinity(url: string, apiKey: string) {
    const response = await fetch(`${API_BASE_URL}${url}`, {
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Accept': 'application/json',
            'X-API-Version': '2025-12-01.morava',
        },
    });
    if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
    }
    return response.json();
}

export async function syncWorkspace(apiKey: string, workspaceId: number) {
    console.log(`Syncing workspace ${workspaceId}...`);

    // 1. Sync Workspace Details (Optional, if we had a workspace endpoint)
    // For now, we assume workspace exists or we just sync its children.
    // Actually, let's fetch workspaces list to ensure we have it.
    const workspacesData = await fetchInfinity('/workspaces', apiKey);
    const workspace = workspacesData.data.find((w: any) => w.id === workspaceId);

    if (workspace) {
        db.run('INSERT OR REPLACE INTO workspaces (id, name) VALUES (?, ?)', [workspace.id, workspace.name]);
    }

    // 2. Sync Boards
    const boardsData = await fetchInfinity(`/workspaces/${workspaceId}/boards?limit=100`, apiKey);
    const boards = boardsData.data;

    const insertBoard = db.prepare('INSERT OR REPLACE INTO boards (id, name, workspace_id) VALUES (?, ?, ?)');
    const insertAttribute = db.prepare('INSERT OR REPLACE INTO attributes (id, name, board_id, type) VALUES (?, ?, ?, ?)');
    const insertFolder = db.prepare('INSERT OR REPLACE INTO folders (id, name, board_id) VALUES (?, ?, ?)');
    const insertItem = db.prepare('INSERT OR REPLACE INTO items (id, folder_id, created_at, updated_at, values_json) VALUES (?, ?, ?, ?, ?)');

    for (const board of boards) {
        insertBoard.run(board.id, board.name, workspaceId);
        console.log(`  Syncing board ${board.name}...`);

        // 3. Sync Attributes
        const attrsData = await fetchInfinity(`/workspaces/${workspaceId}/boards/${board.id}/attributes?limit=100`, apiKey);
        for (const attr of attrsData.data) {
            insertAttribute.run(attr.id, attr.name, board.id, attr.type);
        }

        // 4. Sync Folders
        const foldersData = await fetchInfinity(`/workspaces/${workspaceId}/boards/${board.id}/folders?limit=100`, apiKey);
        for (const folder of foldersData.data) {
            insertFolder.run(folder.id, folder.name, board.id);
            console.log(`    Syncing folder ${folder.name}...`);

            // 5. Sync Items
            // Note: Pagination might be needed for large folders, but starting with limit=100
            const itemsData = await fetchInfinity(`/workspaces/${workspaceId}/boards/${board.id}/items?folder_id=${folder.id}&limit=100&expand[0]=values`, apiKey);

            const itemsTransaction = db.transaction((items: any[]) => {
                for (const item of items) {
                    insertItem.run(
                        item.id,
                        folder.id,
                        item.created_at,
                        item.updated_at,
                        JSON.stringify(item.values || [])
                    );
                }
            });
            itemsTransaction(itemsData.data);
        }
    }
    console.log('Sync complete!');
}
