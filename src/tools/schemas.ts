// 1. Tool Đọc (Dành cho mọi người)
const getPublicDataTool = {
    name: "get_public_data",
    description: "Lấy dữ liệu công khai",
    inputSchema: { type: "object", properties: {} }
};

// 2. Tool Xóa (Chỉ dành cho Admin)
const deleteDatabaseTool = {
    name: "delete_database",
    description: "Xóa toàn bộ dữ liệu (Chỉ dành cho Admin)",
    inputSchema: { type: "object", properties: {} }
};

// Hàm Scoping: Trả về danh sách Tool dựa trên Role của người dùng
export const getToolsForRole = (role: string) => {
    const tools = [getPublicDataTool];
    
    if (role === "admin") {
        tools.push(deleteDatabaseTool); // Admin thì được nhét thêm tool xóa
    }
    
    return tools;
};