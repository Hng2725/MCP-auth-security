import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`🛡️  Hệ thống bảo mật MCP Server đã khởi động tại http://localhost:${PORT}`);
    console.log(`========================================================`);
    console.log(`🔑 Key cho Alice (Viewer): key-alice-viewer`);
    console.log(`🔑 Key cho Bob (Admin):    key-bob-admin`);
    console.log(`========================================================`);
});