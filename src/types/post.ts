import type { Author } from "./author";

export interface Tag {
    name: 'Career' | 'Social' | 'Emotional' | 'Health' | 'Finance' | 'Philosophy' | 'Technology' | 'Other';
    colorCode: string;
}

export interface Post {
    title: string;
    body: string;
    author: Author;
    postedAt: Date;
    editedAt: Date;
    editNote: string | null;
    tags: Tag[];
}