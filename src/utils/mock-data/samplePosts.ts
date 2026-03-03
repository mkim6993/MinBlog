import type { Post } from "../../types/post";
import type { Author } from "../../types/author";

const me: Author = {
    username: 'minsung',
    fullName: 'Minsung Kim',
    quote: 'Secrets are so fun. Secrets hurt someone.'
}

const now = new Date();

export const samplePosts = [
    {
        title: 'Deer-Duck-en',
        body: 'Deer-Duck-En is a chicken inside a duck inside a deer all cooked together. It is a profoundly delicious dish that is sure to please your taste buds.',
        author: me,
        postedAt: now,
        editedAt: new Date(now.getTime() + 1000 * 60 * 60 * 24),
        editNote: "P.S. I'm a vegetarian.",
        tags: [
            {
                name: 'Health',
                colorCode: '#000000'
            }
        ]

    },
    {
        title: 'Absurdism vs Pooism',
        body: 'The main difference between absurdism and pooism is that absurdism is a philosophy that is based on the idea that the world is absurd, while pooism is a philosophy that is based on the idea that the world is a pile of poo.',
        author: me,
        postedAt: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 2),
        editedAt: new Date(now.getTime() + 1000 * 60 * 60 * 24),
        editNote: 'I forgot to add the main difference between absurdism and pooism.',
        tags: [
            {
                name: 'Philosophy',
                colorCode: '#000000'
            },
            {
                name: 'Other',
                colorCode: '#000000'
            }
        ]
    },
    {
        title: 'Chicken Butt Disorder',
        body: 'Chicken butt disorder is a condition that affects the butt of chickens. It is characterized by a sudden and unexpected appearance of a chicken butt on the chicken\'s butt.',
        author: me,
        postedAt: now,
        editedAt: new Date(now.getTime() + 1000 * 60 * 60 * 24),
        editNote: 'I forgot to mention that Turkey Butt Disorder is a condition that affects the butt of turkeys.',
        tags: [
            {
                name: 'Health',
                colorCode: '#000000'
            }
        ]
    }
] satisfies Post[];