# AI System Behavior Simulator 🚀

A full-stack web application that simulates how distributed systems behave under different conditions (traffic spikes, latency, service failures) and uses OpenAI to explain the results and suggest improvements.

## ✨ Features

- **Rule-based Simulation Engine**: Real-time simulation of response times, stability, and failure probabilities.
- **AI Reliability Analyst**: Integrates with OpenAI to provide technical root-cause analysis and architectural suggestions.
- **Modern Dashboard**: Sleek dark-mode UI with glassmorphic cards and interactive charts.
- **Simulation History**: Save and re-run past simulations stored in MongoDB.
- **Visual Analytics**: Interactive "Load vs. Latency" projection charts.

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite), Chart.js, Lucide Icons, Vanilla CSS.
- **Backend**: Node.js, Express.
- **Database**: MongoDB (Mongoose).
- **AI**: OpenAI API (GPT-4o-mini).

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- OpenAI API Key

### 1. Backend Setup
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Create a `.env` file (if not already present):
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/ai_system_simulator
   OPENAI_API_KEY=your_actual_openai_key_here
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```

### 2. Frontend Setup
1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🧠 How It Works

1. **Parameters**: Users input system variables like request rate and service count.
2. **Simulation**: The backend calculates metrics based on reliability engineering heuristics (e.g., cascading failures, queueing theory approximations).
3. **AI Layer**: Results are fed to OpenAI with a custom prompt to act as a Reliability Engineer.
4. **Insights**: The dashboard displays visual metrics, projected growth curves, and AI-driven recommendations.

---
Built with ❤️ for Distributed Systems Enthusiasts.
