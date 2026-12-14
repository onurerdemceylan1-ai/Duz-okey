const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send(`
    <h1>DÜZ OKEY</h1>
    <p>Oyun sunucusu çalışıyor.</p>
  `);
});

io.on("connection", socket => {
  socket.emit("mesaj", "Oyuna bağlandın!");
});

server.listen(process.env.PORT || 3000);
