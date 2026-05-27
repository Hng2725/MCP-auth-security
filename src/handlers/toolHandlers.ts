import { User } from "../config/auth.js";

export const handleToolCall = async (toolName: string, args: any, user: User) => {
    switch (toolName) {
        case "get_public_data":
            return {
                content: [{ type: "text", text: `Xin chào ${user.username}, đây là dữ liệu công khai.` }]
            };

        case "delete_database":
            // LỚP BẢO VỆ CUỐI CÙNG: Double check role ở tầng thực thi
            if (user.role !== "admin") {
                throw new Error("Unauthorized: Kẻ xâm nhập! Bạn không có quyền chạy tool này!");
            }
            return {
                content: [{ type: "text", text: `[SYSTEM ALERT] Database đã bị xóa bởi Admin ${user.username}.` }]
            };

        default:
            throw new Error(`Tool '${toolName}' không tồn tại hoặc chưa được cấp phép.`);
    }
};