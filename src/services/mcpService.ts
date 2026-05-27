import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { User } from "../config/auth.js";
import { getToolsForRole } from "../tools/schemas.js";
import { handleToolCall } from "../handlers/toolHandlers.js";

// Lưu trữ tất cả các kết nối SSE đang mở
export const activeTransports = new Map<string, SSEServerTransport>();

export const createMcpServerForUser = (user: User): Server => {
    // 1. Tạo Server độc lập cho 1 user
    const mcpServer = new Server(
        { name: `SecureServer-${user.username}`, version: "1.0.0" },
        { capabilities: { tools: {} } }
    );

    // 2. Gắn logic "Phân quyền hiển thị"
    mcpServer.setRequestHandler(ListToolsRequestSchema, async () => {
        return { tools: getToolsForRole(user.role) };
    });

    // 3. Gắn logic "Thực thi"
    mcpServer.setRequestHandler(CallToolRequestSchema, async (request) => {
        return await handleToolCall(request.params.name, request.params.arguments, user);
    });

    return mcpServer;
};