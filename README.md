# fantick: AI-Powered Design Architect 🎨

**fantick** is an intelligent design system generator that transforms abstract brand ideas into concrete technical parameters (Design Tokens). Stop guessing hex codes—simply describe your project's "vibe," and let AI handle the aesthetics.

> **Status:** MVP (Developed by an AI Engineering student at ITMO University) 🚀

---

## ✨ Key Features
* **Semantic Theming:** Generates color palettes and typography based on natural language descriptions.
* **Real-time Preview:** Instantly applies generated styles to the live interface.
* **Design Tokens:** Exports production-ready HEX codes, border radiuses, and Google Fonts.
* **Fullstack Architecture:** Seamless integration between a FastAPI (Python) backend and a Next.js (TypeScript) frontend.

---

## 🛠 Tech Stack

### Backend
* **Python 3.10+**
* **FastAPI** – High-performance web framework.
* **OpenRouter API** – Orchestrating top-tier models (Claude 3.5, Gemini 2.0, Llama 3.3).
* **Pydantic** – Strict data validation for AI outputs.

### Frontend
* **Next.js 14+ (App Router)**
* **TypeScript** – For type safety and scalability.
* **Tailwind CSS** – For dynamic, utility-first styling.

---

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone [https://github.com/your-username/fantick.git](https://github.com/your-username/fantick.git)
cd fantick
```


### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

Create a .env file in the backend folder:

```
OPENROUTER_API_KEY=your_key_here
```

Run the server:

```bash
uvicorn main:app --reload
```

### 3. Frontend Setup

Open a new terminal:

```Bash
cd frontend
npm install
npm run dev
```
Open http://localhost:3000 in your browser.



### 👨‍💻 Author

Andrey Rybalka

AI Engineering Student @ ITMO University

Aspiring Fullstack AI Engineer
