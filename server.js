const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const os = require('os');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = 3000;

app.use(express.static('public'));

// Track connected users: socketId -> { pcName, username, status }
const users = {};

function broadcastUsers() {
  io.emit('users-update', Object.values(users));
}

io.on('connection', (socket) => {

  socket.on('join', ({ pcName, username }) => {
    users[socket.id] = {
      id: socket.id,
      pcName: pcName || 'unknown',
      username: username || 'anonymous',
      status: 'online',
      joinedAt: Date.now()
    };
    broadcastUsers();
    io.emit('system-message', {
      text: `${users[socket.id].username} (${users[socket.id].pcName}) joined LabNet`,
      ts: Date.now()
    });
  });

  socket.on('set-status', (status) => {
    if (users[socket.id]) {
      users[socket.id].status = status;
      broadcastUsers();
    }
  });

  socket.on('group-message', (msg) => {
    if (!users[socket.id]) return;
    io.emit('group-message', {
      from: users[socket.id].username,
      pcName: users[socket.id].pcName,
      text: msg,
      ts: Date.now()
    });
  });

  socket.on('dm', ({ toId, text }) => {
    if (!users[socket.id] || !users[toId]) return;
    const payload = {
      from: users[socket.id].username,
      fromPc: users[socket.id].pcName,
      fromId: socket.id,
      text,
      ts: Date.now()
    };
    socket.to(toId).emit('dm', payload);
    socket.emit('dm-sent', { ...payload, toName: users[toId].username, toPc: users[toId].pcName });
  });

  socket.on('disconnect', () => {
    if (users[socket.id]) {
      io.emit('system-message', {
        text: `${users[socket.id].username} (${users[socket.id].pcName}) left`,
        ts: Date.now()
      });
      delete users[socket.id];
      broadcastUsers();
    }
  });
});

// Show local IPs on start
server.listen(PORT, '0.0.0.0', () => {
  const nets = os.networkInterfaces();
  console.log('\n╔══════════════════════════════════╗');
  console.log('║         LabNet is running         ║');
  console.log('╠══════════════════════════════════╣');
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log(`║  http://${net.address}:${PORT}       ║`);
      }
    }
  }
  console.log(`║  http://localhost:${PORT}            ║`);
  console.log('╚══════════════════════════════════╝');
  console.log('\nShare the IP above with your lab. Ctrl+C to stop.\n');
});