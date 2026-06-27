
# AI Chatbot

A modern, minimalist, and responsive single-page AI Chatbot web application built entirely using vanilla frontend technologies (HTML5, CSS3, and JavaScript). The application interfaces directly with the high-performance **Groq API** to stream real-time conversational responses powered by the **Llama-3.3-70b-versatile** model.



## 🚀 Features

 **Real-Time AI Conversational Stream:** Instantly fetch and render smooth, accurate responses from modern Large Language Models.
 **Multimedia Capability:** Supports base64 rendering pipelines to handle user-selected images natively within the UI layout.
 **Sleek UI/UX Mechanics:** Implements a dynamic "scrollytelling" aesthetic, fluid auto-scroll transitions, and intuitive visual loading indicator animations.
 **Error & Rate-Limit Resiliency:** Built-in catch blocks gracefully capture API exceptions and explicitly handle HTTP status `429` (Rate Limits) visually for the user.



## 🛠️ Tech Stack & Key Concepts

 **Markup & Structure:** HTML5
 **Styling & Layout:** CSS3 (Flexbox/Grid structure designed for modern web aesthetics)
 **Logic & Networking:** Vanilla Asynchronous JavaScript (ES6+, `Fetch API`, `FileReader API`)


## 📂 Project Structure

```text
├── index.html       # Application core semantic structure
├── style.css        # Layout styling, animations, and typography
├── script.js       # Core async communication and DOM manipulation pipelines
├── ai.avif          # High-performance asset for AI profile branding
├── user.png         # Fallback default image asset for user profile
├── loading.gif      # Dynamic loading placeholder state spinner
├── img.svg          # Minimalist media upload button icon
└── submit.svg       # Explicit interactive action submission vector

```

---

## ⚙️ Setup and Installation

Follow these quick steps to set up and host the application locally for evaluation or styling development:

### 1. Clone the Project

```bash
git clone https://github.com/Suhan1977/AI-ChatBot.git
cd "AI-ChatBot"

```

### 2. Configure Your Environment Variables

Open the `script.js` file and locate lines **7-10**. Ensure the endpoint is defined and configure your bearer authentication key locally:

```javascript
// https://api.groq.com/openai/v1/chat/completions
const API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_KEY = "Bearer YOUR_PRIVATE_GROQ_API_KEY";

```

> ⚠️ **Security Notice:** Keeping keys hardcoded in frontend files exposes them to clients via browser dev-tools inspection. It is recommended to pull these keys behind an explicit backend proxy service (like a Node.js/Express environment) when migrating out of a local testing workspace.

### 3. Launching Locally

Since the script uses pure vanilla DOM endpoints, you can execute it straight from your workstation:

* Simply double-click `index.html` to open it in your browser of choice.
* Alternatively, serve it via your editor ecosystem (such as the VS Code **Live Server** extension) to view changes in real-time.

---

## 🧩 Code Architecture Deep-Dive

### The UI Builder Pipeline

The client interfaces interactively with a dynamic component handler function `createChatBox()`. This maps incoming data matrices securely into clean DOM trees before pushing changes visually onto the active application scrolling viewport window:

```javascript
function createChatBox(html, classes) {
  let div = document.createElement("div");
  div.innerHTML = html;
  div.classList.add(classes);
  return div;
}

```
