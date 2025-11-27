export type Role = 'admin' | 'editor';

export interface User {
    id: string;
    username: string;
    password: string; // In a real app, this should be hashed!
    name: string;
    role: Role;
}

export type PostStatus = 'published' | 'draft';

export interface Post {
    id: number;
    title: string;
    excerpt: string;
    category: string;
    date: string;
    imageUrl?: string;
    content?: string;
    status: PostStatus;
    author: {
        name: string;
        role: string;
    };
}

const defaultPosts: Post[] = [];

const defaultUsers: User[] = [
    {
        id: '1',
        username: 'admin',
        password: 'admin',
        name: 'Administrador',
        role: 'admin'
    }
];

const POSTS_KEY = 'blog_posts';
const USERS_KEY = 'blog_users';

// --- Posts ---

export function getPosts(): Post[] {
    const stored = localStorage.getItem(POSTS_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    localStorage.setItem(POSTS_KEY, JSON.stringify(defaultPosts));
    return defaultPosts;
}

export function getPublishedPosts(): Post[] {
    return getPosts().filter(p => p.status === 'published');
}

export function addPost(post: Omit<Post, 'id' | 'date' | 'author' | 'status'> & { status?: PostStatus, author?: { name: string, role: string } }): void {
    const posts = getPosts();
    const newPost: Post = {
        ...post,
        id: Date.now(),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: post.status || 'published',
        author: post.author || {
            name: 'Usuario',
            role: 'Editor',
        },
    };

    const updatedPosts = [newPost, ...posts];
    localStorage.setItem(POSTS_KEY, JSON.stringify(updatedPosts));
}

export function updatePost(updatedPost: Post): void {
    const posts = getPosts();
    const index = posts.findIndex(p => p.id === updatedPost.id);
    if (index !== -1) {
        posts[index] = updatedPost;
        localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    }
}

export function deletePost(id: number): void {
    const posts = getPosts();
    const updatedPosts = posts.filter(p => p.id !== id);
    localStorage.setItem(POSTS_KEY, JSON.stringify(updatedPosts));
}

export function getPostById(id: number): Post | undefined {
    const posts = getPosts();
    return posts.find(post => post.id === id);
}

// --- Users ---

export function getUsers(): User[] {
    const stored = localStorage.getItem(USERS_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
    return defaultUsers;
}

export function addUser(user: Omit<User, 'id'>): void {
    const users = getUsers();
    const newUser: User = {
        ...user,
        id: Date.now().toString(),
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
}

export function deleteUser(id: string): void {
    const users = getUsers();
    // Prevent deleting the last admin
    const userToDelete = users.find(u => u.id === id);
    if (userToDelete?.username === 'admin') return;

    const updatedUsers = users.filter(u => u.id !== id);
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
}

export function getUserByUsername(username: string): User | undefined {
    return getUsers().find(u => u.username === username);
}
