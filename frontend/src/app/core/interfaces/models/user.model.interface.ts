

export interface Iuser{
    id: number;
    name: string;
    email: string;
    status: 'active' | 'pending';
    password: string;
    createdAt: string;
    updatedAt: string;
}