# 📱 TEDxMMCOE Command Center

**Version:** 1.0 (Prototype)  
**Status:** Event-Ready  
**Tech:** React Native (Expo) + Firebase Firestore

This is the official communication app for the TEDxMMCOE organizing team. It replaces walkie-talkies with a real-time chat interface that works over College Wi-Fi and 4G.

---

## 🚀 Setup Instructions for the Team

### 1. Prerequisites
Before you start, make sure you have:
* **Node.js** installed on your laptop.
* **Git** installed.
* **Expo Go** app installed on your phone (Android/iOS).

### 2. Installation
Open your terminal and run:

```bash
# 1. Clone the repo
git clone [https://github.com/tanmayg008/TEDx-Command-Center.git](https://github.com/tanmayg008/TEDx-Command-Center.git)
cd TEDx-Command-Center

# 2. Install dependencies (this re-downloads the 'hidden' node_modules)
npm install
3. ⚠️ IMPORTANT: Set Your Identity
Do not skip this step. By default, everyone is "Chief of Staff". You must change this to your own role.

Open app/index.js in VS Code.

Scroll to the very bottom (around line 90).

Find the user object:

JavaScript

user={{
  _id: 1,               // <--- CHANGE THIS to a unique number (2, 3, 4...)
  name: 'Chief of Staff', // <--- CHANGE THIS to your Name/Role (e.g., 'Stage Manager')
}}
Save the file.

4. Running the App
Since we are moving between College Wi-Fi and Mobile Data, always run in Tunnel Mode:

Bash

npx expo start --tunnel
Scan the QR code with the Expo Go app on your phone.

🆘 Troubleshooting
"Network Error" or Infinite Loading:

Stop the server (Ctrl + C).

Run npx expo start --tunnel -c (The -c clears the cache).

Chat not updating:

Check if you are on the correct Channel tab (Alerts vs Stage).

Restart the app on your phone.

📡 Operational Rules
🚨 ALERTS: Read-only. Used for critical announcements (Lunch, Fire, Doors Open).

🎤 Stage: Only for Tech & Stage crew cues.

👤 Guest Channels: Private coordination for guest handling.