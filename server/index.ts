import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { db } from './db';

const app = new Hono();

app.use('/*', cors());

app.get('/', (c) => {
    return c.text('Infinity Explorer API is running!');
});

// Get Items for a Folder
app.get('/api/folders/:folderId/items', (c) => {
    const folderId = c.req.param('folderId');
    const query = db.query('SELECT * FROM items WHERE folder_id = ?');
    const items = query.all(folderId);

    // Parse values_json back to object
    const parsedItems = items.map((item: any) => ({
        ...item,
        values: JSON.parse(item.values_json || '[]')
    }));

    return c.json(parsedItems);
});

import { syncWorkspace } from './sync';

// Stats Endpoint
app.get('/api/stats', (c) => {
    const workspaces = db.query('SELECT COUNT(*) as count FROM workspaces').get() as { count: number };
    const boards = db.query('SELECT COUNT(*) as count FROM boards').get() as { count: number };
    const folders = db.query('SELECT COUNT(*) as count FROM folders').get() as { count: number };
    const items = db.query('SELECT COUNT(*) as count FROM items').get() as { count: number };

    return c.json({
        workspaces: workspaces.count,
        boards: boards.count,
        folders: folders.count,
        items: items.count,
    });
});

// Activity Endpoint (Items created per day for last 30 days)
app.get('/api/activity', (c) => {
    const query = db.query(`
    SELECT date(created_at) as date, COUNT(*) as count 
    FROM items 
    WHERE created_at >= date('now', '-30 days')
    GROUP BY date(created_at)
    ORDER BY date ASC
  `);
    const activity = query.all();
    return c.json(activity);
});

// Sync Endpoint
app.post('/api/sync', async (c) => {
    try {
        const { apiKey, workspaceId } = await c.req.json();
        if (!apiKey || !workspaceId) {
            return c.json({ error: 'Missing apiKey or workspaceId' }, 400);
        }

        // Run sync in background (or await if we want to block)
        // For better UX, we await it so the user knows when it's done.
        await syncWorkspace(apiKey, Number(workspaceId));

        return c.json({ message: 'Sync completed successfully' });
    } catch (error) {
        console.error(error);
        return c.json({ error: (error as Error).message }, 500);
    }
});

export default {
    port: 3000,
    fetch: app.fetch,
};
