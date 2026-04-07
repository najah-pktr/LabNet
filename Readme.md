# LabNet

**LAN communication tool for DHIU Computer Resource Center**  
Group chat · Direct messages · Online status board

---

## Quick Start

### 1. Get the files
Copy this folder to the shared D drive (e.g. `\\chs-1\D$\labnet\`)

### 2. Start the server
On the PC that will host (anyone's PC works):

```
cd \\chs-1\D$\labnet
node server.js
```

The terminal will show the IP address, e.g:
```
http://192.168.1.15:3000
```

### 3. Everyone connects
All 42 PCs open that URL in any browser. That's it.

---

## Features
- **Group chat** — `#lab-general` visible to everyone
- **Direct messages** — click any user in the sidebar to open a DM tab
- **Status board** — see who's online, busy, or away in real time
- **Unread badge** — red badge on DM tabs when new messages arrive

---

## Stack
- Node.js + Express (static file server)
- Socket.IO (real-time WebSocket events)
- Vanilla HTML/CSS/JS frontend (no build step, no framework)

---

## License
MIT — free to use, modify, distribute.  
Built for DHIU. Open to the world.