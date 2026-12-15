export interface AdminUser {
    Id: string;
    Email: string;
    FirstName: string;
    LastName: string;
}

export interface AdminUsersPage {
    Items: AdminUser[];
    ContinuationToken: string | null;
}
