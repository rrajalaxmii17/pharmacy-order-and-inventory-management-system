const app = require("./app");

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

const io = require("socket.io")(server, {
    cors: {
        origin: "*"
    }
});

app.set("io", io);

io.on("connection", (socket) => {
    console.log("Client Connected");

    socket.on("disconnect", () => {
        console.log("Client Disconnected");
    });
});