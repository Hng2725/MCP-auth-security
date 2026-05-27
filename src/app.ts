import express, { Request, Response, NextFunction } from 'express';
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import { VALID_API_KEYS, User } from './config/auth.js';
import { createMcpServerForUser, activeTransports } from './services/mcpService.js';
import cors from 'cors';

const app = express();
app.use(cors());
// app.use(express.json());

// Mở rộng kiểu Request của Express để nhét thêm thông tin user
interface AuthRequest extends Request {
    user?: User;
}

// Chốt chặn Cửa (Middleware)
const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    let apiKey = "";
    const authHeader = req.headers.authorization;

    // Hỗ trợ cả 2 chuẩn: Header (dành cho AI) hoặc Query (dành cho Giao diện Web)
    if (authHeader && authHeader.startsWith("Bearer ")) {
        apiKey = authHeader.split(" ")[1];
    } else if (req.query.apiKey) {
        apiKey = req.query.apiKey as string;
    }

    if (!apiKey) {
        return res.status(401).send("Thiếu Header Xác thực!");
    }

    const user = VALID_API_KEYS[apiKey];
    if (!user) {
        return res.status(403).send("API Key sai. Cấm truy cập!");
    }

    req.user = user; 
    next(); 
};

// Endpoint kết nối (Bắt buộc qua Middleware bảo mật)
app.get('/sse', authMiddleware, async (req: AuthRequest, res: Response) => {
    const user = req.user!;
    console.log(`[AUTH] User '${user.username}' (Role: ${user.role}) đã kết nối.`);

    const mcpServer = createMcpServerForUser(user);
    const transport = new SSEServerTransport("/message", res);
    
    await mcpServer.connect(transport);
    activeTransports.set(transport.sessionId, transport);
});

// Endpoint nhận tin nhắn
app.post('/message', async (req: Request, res: Response) => {
    const sessionId = req.query.sessionId as string;
    const transport = activeTransports.get(sessionId);

    if (!transport) {
        return res.status(404).send("Session không tồn tại.");
    }

    await transport.handlePostMessage(req, res);
});

export default app;
