# 🤖 AI Chatbot with Alibaba Cloud API + Web Scraper

An intelligent AI chatbot built with **Node.js** that integrates with the **Alibaba Cloud AI API**. This chatbot can answer general questions and also extract information from any website using a built-in **Web Scraper**.

When a user provides a website URL, the chatbot automatically scrapes the website, extracts the content, and uses the AI model to generate accurate responses based on that data.

---

## ✨ Features

- 🤖 AI-powered chatbot using Alibaba Cloud API
- 🌐 Website scraping support
- 📄 Extracts website content automatically
- 💬 Answers questions based on scraped website data
- ⚡ Fast and lightweight backend
- 🖥️ Simple Node.js server
- 🔄 Easy development setup

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- Alibaba Cloud AI API
- Web Scraper
- JavaScript
- HTML
- CSS

---

## 📂 Project Structure

```
project-folder/
│
├── node_modules/
├── server.js          # Backend Server
├── package.json
├── package-lock.json
├── .env               # API Keys (Not Included)
├── public/
├── src/
└── README.md
```

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/your-repository-name.git
```

### 2. Go to Project Folder

```bash
cd your-repository-name
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Create Environment File

Create a `.env` file in the project root.

Example:

```env
ALIBABA_API_KEY=your_api_key
```

> Add any other environment variables required by your project.

---

## ▶️ Run the Project

Start the development server using:

```bash
npm run dev
```

If everything is installed correctly, the chatbot will start successfully.

---

## 💡 How It Works

### General Chat

- User sends a message.
- The chatbot forwards it to the Alibaba Cloud AI API.
- The AI generates a response.

### Website Chat

- User enters a website URL.
- The web scraper extracts the website content.
- The extracted data is sent to the AI.
- The chatbot generates answers based on the website content.

---

## 📌 Example Workflow

```
User
   │
   ▼
Website URL
   │
   ▼
Web Scraper
   │
   ▼
Extract Website Content
   │
   ▼
Alibaba Cloud AI API
   │
   ▼
AI Response
   │
   ▼
User
```

---

## 📦 Available Scripts

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

---

## 🔐 Environment Variables

Example:

```env
ALIBABA_API_KEY=your_api_key
```

Keep your API keys private and never upload the `.env` file to GitHub.

---

## 📖 Use Cases

- AI Website Assistant
- Website Knowledge Chatbot
- Documentation Chatbot
- Customer Support Bot
- AI Research Assistant
- Business Information Chatbot

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push the branch

```bash
git push origin feature-name
```

5. Create a Pull Request

---

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Adil Ahmed Shekhani**

If you like this project, don't forget to ⭐ the repository.
```
