import React from 'react';

// Types
import type { Post } from '../../../types/post';

// Styles and Icons
import './PostCard.css';

interface PostCardProps {
    post: Post;
}

export default function PostCard({ post }: PostCardProps) {
    return (
        <div className="container">
            <h2 className="titleText">{post.title}</h2>
            <p className="bodyText">{post.body}</p>
            <p className="authorText">{post.author.fullName}</p>
            <p className="bodyText">{post.postedAt.toLocaleDateString()}</p>
            <p className="bodyText">{post.editedAt.toLocaleDateString()}</p>
            <p className="bodyText">{post.editNote}</p>
            <p className="bodyText">{post.tags.map(tag => tag.name).join(', ')}</p>
        </div>
    );
}
