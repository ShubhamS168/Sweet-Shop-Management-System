export interface RegisterInput {
    email: string;
    username: string;
    password: string;
    confirmPassword: string;
}
export interface LoginInput {
    email: string;
    password: string;
}
export declare const authService: {
    register(input: RegisterInput): Promise<{
        id: number | undefined;
        email: string;
        username: string;
        is_admin: boolean | undefined;
    }>;
    login(input: LoginInput): Promise<{
        token: any;
        user: {
            id: number | undefined;
            email: string;
            username: string;
            is_admin: boolean | undefined;
        };
    }>;
};
//# sourceMappingURL=authService.d.ts.map