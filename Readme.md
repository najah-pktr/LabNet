# LabNet

**LAN communication tool for DHIU Computer Resource Center**
*Group chat · Direct messages · Online status board*

LabNet is a lightweight LAN-based chat application designed for classroom or lab environments. It allows multiple users to communicate in real-time, manage private messages, and see the online status of peers — all without requiring an internet connection.

---

## 🚀 Features

* **Group chat** — `#lab-general` visible to all users on the LAN
* **Direct messages** — private chats with any user in the sidebar
* **Unread badge** — red notification on DM tabs for new messages
* **Multiple tabs** — handle multiple private conversations simultaneously
* **Status board** — see who is online, busy, or away in real-time
* **Offline LAN mode** — works entirely on the local network

---

## 💻 Quick Start (One-Click Setup)

Open your terminal (macOS/Linux) or Git Bash / WSL (Windows) and paste this single command to download, install dependencies, and launch LabNet instantly:

```bash
curl -sSL [https://raw.githubusercontent.com/najah-pktr/LabNet/main/install.sh](https://raw.githubusercontent.com/najah-pktr/LabNet/main/install.sh) | bash
```

💻 Manual Setup
If you prefer to run it manually or use Windows Command Prompt/PowerShell:

1. Prerequisites
Ensure you have Node.js installed (Download from https://nodejs.org/).

2. Start the Server
Bash
git clone [https://github.com/najah-pktr/LabNet.git](https://github.com/najah-pktr/LabNet.git)
cd LabNet
npm install
npm start
The terminal will show the IP addresses for your LAN, for example: http://192.168.20.14:3000

⚠️ Make sure firewall permissions allow incoming connections on the chosen port (3000 by default).

🛠 Stack
Backend: Node.js + Express (static file server)

Realtime: Socket.IO (WebSocket events)

Frontend: Vanilla HTML/CSS/JS (no build step, no framework)

⚖ License
MIT — free to use, modify, and distribute.
Built for DHIU. Open to the world.
