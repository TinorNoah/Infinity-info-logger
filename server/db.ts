import { Database } from 'bun:sqlite';

export const db = new Database('infinity.sqlite');

// Initialize Schema
db.run(`
  CREATE TABLE IF NOT EXISTS workspaces (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL
  );
`);

db.run(`
  CREATE TABLE IF NOT EXISTS boards (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    workspace_id INTEGER NOT NULL,
    FOREIGN KEY(workspace_id) REFERENCES workspaces(id)
  );
`);

db.run(`
  CREATE TABLE IF NOT EXISTS folders (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    board_id TEXT NOT NULL,
    FOREIGN KEY(board_id) REFERENCES boards(id)
  );
`);

db.run(`
  CREATE TABLE IF NOT EXISTS attributes (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    board_id TEXT NOT NULL,
    type TEXT NOT NULL,
    FOREIGN KEY(board_id) REFERENCES boards(id)
  );
`);

db.run(`
  CREATE TABLE IF NOT EXISTS items (
    id TEXT PRIMARY KEY,
    folder_id TEXT NOT NULL,
    created_at TEXT,
    updated_at TEXT,
    values_json TEXT, -- Storing item values as JSON string
    FOREIGN KEY(folder_id) REFERENCES folders(id)
  );
`);
