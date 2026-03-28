const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

let users = {};

io.on("connection", (socket) => {
    console.log("User connected");

    socket.on("join", (username) => {
        users[socket.id] = username;
        io.emit("chat message", username + " joined the chat");
    });

    socket.on("chat message", (msg) => {
        let username = users[socket.id];
        io.emit("chat message", username + ": " + msg);
    });

    socket.on("disconnect", () => {
        let username = users[socket.id];
        io.emit("chat message", username + " left the chat");
        delete users[socket.id];
    });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});