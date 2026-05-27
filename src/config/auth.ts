// Định nghĩa kiểu dữ liệu chặt chẽ cho hệ thống
export type Role = "viewer" | "admin";

export interface User {
    username: string;
    role: Role;
}

// Giả lập Database chứa thông tin người dùng
export const VALID_API_KEYS: Record<string, User> = {
    "key-alice-viewer": { username: "Alice", role: "viewer" },
    "key-bob-admin": { username: "Bob", role: "admin" }
};