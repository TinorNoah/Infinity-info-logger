export interface Pagination {
    has_more: boolean;
    before: string;
    after: string;
}

export interface ApiResponse<T> extends Pagination {
    data: T[];
}

export interface Workspace {
    id: number;
    object: 'workspace';
    name: string;
    photo_url: string | null;
    owner_id: number;
    deleted: boolean;
}

export interface Board {
    id: string;
    object: 'board';
    name: string;
    sort_order: string;
    color: string;
    description: string | null;
    user_ids: number[];
    deleted: boolean;
}

export interface Folder {
    id: string;
    object: 'folder';
    name: string;
    sort_order: string;
    color: string | null;
    settings: Record<string, any>;
    attribute_ids: string[];
    parent_id: string | null;
    deleted: boolean;
}

export interface ItemValue {
    object: 'value';
    data: any;
    attribute_id: string;
    deleted: boolean;
}

export interface Item {
    id: string;
    object: 'item';
    values: ItemValue[];
    folder_id: string;
    parent_id: string | null;
    created_at: string;
    sort_order: string;
    deleted: boolean;
}

export interface Attribute {
    id: string;
    object: 'attribute';
    name: string;
    type: string;
    default_data: any;
    settings: Record<string, any>;
    created_by: number;
    created_at: string;
    deleted: boolean;
}

export interface Member {
    id: number;
    object: 'user';
    name: string;
    email: string;
    photo_url: string;
    created_at: string;
    role: string;
    deleted: boolean;
}
