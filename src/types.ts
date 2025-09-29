export type IssueStatus = 'backlog' | 'in_progress' | 'done';
export type IssuePriority = 'low' | 'medium' | 'high';

export interface Issue {
    id: string;
    title: string;
    status: IssueStatus;
    priority: IssuePriority;
    severity: 1 | 2 | 3 | 4 | 5;
    createdAt: string;
    assignee: string;
    tags: string[];
    rank: number;
}

export interface User {
    name: string;
    role: 'admin' | 'contributor';
}

export type Theme = 'light' | 'dark';

export interface ErrorState {
    message: string | null;
    visible: boolean;
}