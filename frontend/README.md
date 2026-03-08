# AI Agentic Repository Analyst

An intelligent repository analysis tool that uses AI agents to provide insights and answer questions about your codebase. Built with a React frontend and Node.js backend featuring Retrieval-Augmented Generation (RAG) for context-aware responses.

## Features

- **AI-Powered Analysis**: Uses OpenAI's GPT models for intelligent code analysis
- **RAG System**: Retrieval-Augmented Generation with local embeddings for accurate context (scans repo files automatically)
- **Agent Architecture**: Multi-agent system with tool-calling, reflection, and evaluation capabilities
- **Tool Framework**: Agent can invoke defined tools (e.g. search, list_files) based on reasoning
- **Real-time Chat Interface**: Modern React-based chat UI with dark/light theme support
- **Document Processing**: Analyzes repository documentation and provides contextual answers
- **Detailed Metrics**: Responses now include accuracy/relevance/clarity scores along with overall rating

## System Architecture

```mermaid
flowchart TD

User[User Question] --> API[Node.js Backend API]

API --> Agent[Agent Orchestrator]

Agent --> LLM[LLM Reasoning - Gemma via LM Studio]

LLM --> ToolDecision{Need Tool?}

ToolDecision -->|Yes| Tools[Tool Framework]
ToolDecision -->|No| Draft[Draft Answer]

Tools --> SearchDocs[search_docs Tool]
Tools --> ListFiles[list_files Tool]
Tools --> ReadFile[read_file Tool]

SearchDocs --> RAG[RAG Retrieval System]
RAG --> Vector[Vector Search]
Vector --> Context[Relevant Context]

ListFiles --> ToolResult[Tool Result]
ReadFile --> ToolResult
Context --> ToolResult

ToolResult --> Agent

Agent --> Reflection[Reflection Engine]

Reflection --> Improved[Improved Answer]

Improved --> Evaluation[Evaluation Engine]

Evaluation --> Score[Accuracy, Relevance, Clarity]

Score --> Response[Final Response]

Response --> Frontend[React Chat UI]
```

### Backend
- **Express.js** server with CORS support
- **OpenAI Integration** for LLM interactions
- **Transformers.js** for local embedding generation
- **Agent System** with specialized components:
  - Agent: Main reasoning engine
  - Reflection: Response improvement
  - Evaluation: Quality assessment
  - RAG: Document retrieval and context

### Frontend
- **React 19** with modern hooks
- **Vite** for fast development and building
- **Responsive Design** with CSS custom properties
- **Real-time Chat** with loading states and smooth scrolling

## Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API key
- LM Studio (for local LLM) or OpenAI API access

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-agentic-repo-analyst
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

## Configuration

1. **Backend Configuration**
   Create a `.env` file in the backend directory:
   ```env
   OPENAI_BASE_URL=http://localhost:1234/v1  # LM Studio Local server endpoint
   # or for OpenAI API:
   # OPENAI_API_KEY=your-api-key-here
   ```

2. **Add Documentation**
   Place your repository documentation in `backend/data/docs.txt`

## Usage

1. **Start the backend server**
   ```bash
   cd backend
   node src/api.js
   ```
   The server will start on port 3000.

2. **Start the frontend**
   ```bash
   cd frontend
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

3. **Ask questions** about your repository through the chat interface

## API Endpoints

### POST /ask
Ask questions about the repository.

**Request Body:**
```json
{
  "question": "What is this project about?"
}
```

**Response:**
```json
{
  "answer": "AI-powered repository analysis tool...",
  "score": "8"
}
```

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── agent.js      # Main agent logic
│   │   ├── api.js        # Express server
│   │   ├── evaluator.js  # Response evaluation
│   │   ├── llm.js        # LLM integration
│   │   ├── rag.js        # RAG system
│   │   ├── reflection.js # Response improvement
│   │   └── tools.js      # Utility functions
│   ├── data/
│   │   └── docs.txt      # Repository documentation
│   │   └ architecture.mmd # System Architecture      
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx       # Main app component
│   │   ├── Chat.jsx      # Chat interface
│   │   ├── api.js        # Frontend API client
│   │   ├── App.css       # Chat styling
│   │   └── index.css     # Global styles
│   ├── public/
│   └── package.json
└── README.md
```

## Technologies Used

### Backend
- Node.js
- Express.js
- OpenAI API
- Transformers.js (@xenova/transformers)
- CORS
- dotenv

### Frontend
- React 19
- Vite
- ESLint
- CSS Custom Properties

## Development

### Backend Scripts
```bash
npm test  # Run tests (placeholder)
```

### Frontend Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC License

## Disclaimer

AI Repo Assistant can make mistakes. Always verify important information and use your judgment when making decisions based on AI responses.
