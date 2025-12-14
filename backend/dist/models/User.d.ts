export interface User {
    id?: number;
    email: string;
    username: string;
    password_hash?: string;
    is_admin?: boolean;
    created_at?: Date;
    updated_at?: Date;
}
export declare const UserModel: {
    findByEmail(email: string): Promise<User | null>;
    findByUsername(username: string): Promise<User | null>;
    create(email: string, username: string, passwordHash: string): Promise<User>;
    findById(id: number): Promise<User | null>;
};
//# sourceMappingURL=User.d.ts.map