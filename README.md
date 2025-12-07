# NIELIT Chatbot Project

A full-stack AI chatbot for the National Institute of Electronics & Information Technology (NIELIT), Haridwar. This project helps students get instant information about courses like CCC, 'O' Level, Python, and more.

## 🏗 Architecture

- **Frontend:** React.js (User Interface)
- **Backend:** Node.js/Express (API Middleware)
- **AI Core:** Rasa Framework (Natural Language Processing)

## 🚀 How to Run the Project

You need to run three separate terminals.

### Terminal 1: Rasa Server (The Brain)

Navigate to the bot folder:

```bash
cd rasa-bot
```

Activate your Python environment (if you have one).

Run the server:

```bash
rasa run --enable-api --cors "*"
```

### Terminal 2: Node.js Backend (The Middleware)

Navigate to the server folder:

```bash
cd website/server
```

Install dependencies (first time only):

```bash
npm install
```

Start the server:

```bash
node index.js
```

(Runs on port 3001)

### Terminal 3: React Frontend (The Interface)

Navigate to the client folder:

```bash
cd website/client
```

Install dependencies (first time only):

```bash
npm install
```

Start the application:

```bash
npm start
```

(Opens <http://localhost:3000>)

## 🛠 Features

- **Bilingual Support:** Switch between English and Hindi.
- **Course Details:** Detailed info on 9+ certification courses.
- **Interactive Chat:** AI-powered answers for fees, eligibility, and syllabus.
- **Responsive Design:** Works on mobile and desktop.

## 📂 Project Structure

```text
/rasa-bot          - Contains NLU data, stories, and domain files.
/website/server    - Express.js proxy server.
/website/client    - React frontend code.
```
