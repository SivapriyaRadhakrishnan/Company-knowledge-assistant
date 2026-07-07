# 🚀 TechNova AI Knowledge Assistant

An AI-powered internal company knowledge assistant that enables employees to ask questions about HR policies, attendance, leave policies, employee handbooks, and other company documentation using natural language.

The application implements **Retrieval-Augmented Generation (RAG)** by retrieving relevant information from company documents stored in a vector database before generating responses using **Google Gemini**.

---

# 📌 Features

- 🤖 AI-powered company knowledge assistant
- 📄 Company PDF knowledge base
- 🔍 Semantic document search
- 🧠 Retrieval-Augmented Generation (RAG)
- ⚡ Google Gemini AI integration
- 📚 Pinecone Vector Database
- ☁️ Google Drive document storage
- 🔄 Automated document ingestion using n8n
- 💬 Responsive React chat interface

---

# 🏗️ System Architecture

```text
                        ┌──────────────────────┐
                        │ Company PDF Documents│
                        └──────────┬───────────┘
                                   │
                                   ▼
                            Google Drive
                                   │
                                   ▼
                     n8n Knowledge Ingestion Workflow
                                   │
             Search → Download → Extract PDF Text
                                   │
                                   ▼
                    Google Gemini Embedding Model
                                   │
                                   ▼
                      Pinecone Vector Database
────────────────────────────────────────────────────────────

                            React Frontend
                                   │
                                   ▼
                             n8n Webhook
                                   │
                                   ▼
                              AI Agent
                          ┌────────┴────────┐
                          ▼                 ▼
              Google Gemini Chat      Pinecone Search
                          │                 │
                          └────────┬────────┘
                                   ▼
                    Retrieved Knowledge Context
                                   │
                                   ▼
                     AI Generated Response
                                   │
                                   ▼
                           React Frontend
```

---

# 🔄 Workflow Overview

## 📥 Knowledge Ingestion Workflow

This workflow is responsible for indexing company documents into the vector database.

```text
Execute Workflow
        │
        ▼
Search Company Folder
        │
        ▼
Search PDF Files
        │
        ▼
Download PDF
        │
        ▼
Extract PDF Text
        │
        ▼
Default Data Loader
        │
        ▼
Generate Gemini Embeddings
        │
        ▼
Store Embeddings in Pinecone
```

### Steps

1. Search the company documents folder in Google Drive.
2. Download all PDF documents.
3. Extract text from each PDF.
4. Convert extracted text into LangChain Documents.
5. Generate vector embeddings using Google Gemini.
6. Store embeddings and metadata in Pinecone Vector Database.

---

## 💬 AI Chat Workflow

This workflow answers employee questions using Retrieval-Augmented Generation (RAG).

```text
User Question
      │
      ▼
React Frontend
      │
      ▼
n8n Webhook
      │
      ▼
AI Agent
      │
      ▼
Search Pinecone
      │
      ▼
Retrieve Relevant Document Chunks
      │
      ▼
Google Gemini Chat Model
      │
      ▼
Generate Final Answer
      │
      ▼
Respond to Webhook
      │
      ▼
React Frontend
```

### Steps

1. User submits a question through the React application.
2. The question is sent to the n8n Webhook.
3. The AI Agent receives the request.
4. Pinecone retrieves the most relevant document chunks using semantic search.
5. Google Gemini generates an answer using the retrieved context.
6. The response is returned to the React interface.

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Vite
- JavaScript (ES6+)
- Axios
- CSS3

## Workflow Automation

- n8n Cloud
- AI Agent
- Webhook
- Respond to Webhook

## AI & Large Language Model

- Google Gemini 2.5 Flash
- Google Gemini Embedding Model

## Vector Database

- Pinecone
- Dense Vector Index
- Cosine Similarity Search

## Cloud Storage

- Google Drive API

## Document Processing

- PDF Extraction
- Default Data Loader
- Document Chunking
- Embedding Generation

---

# 🧠 AI Concepts Used

- Retrieval-Augmented Generation (RAG)
- Semantic Search
- Vector Embeddings
- Similarity Search
- Context Retrieval
- Large Language Models (LLMs)
- Prompt Engineering
- Document Indexing

---

# 📂 Project Structure

```text
TechNova-AI/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   │    └── api.js
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
│
├── public/
│
├── .env
├── package.json
├── vite.config.js
└── README.md
```

---

# ⚙️ Environment Variables

Create a `.env` file.

```env
VITE_N8N_WEBHOOK=YOUR_N8N_PRODUCTION_WEBHOOK_URL
```

---

# 📦 n8n Nodes Used

### Knowledge Ingestion Workflow

- Manual Trigger
- Google Drive Search
- Google Drive Download
- Extract From PDF
- Default Data Loader
- Google Gemini Embeddings
- Pinecone Vector Store

### AI Chat Workflow

- Webhook
- AI Agent
- Google Gemini Chat Model
- Pinecone Vector Store
- Respond to Webhook

---

# 📸 Application Screenshots

## Home Page

_Add screenshot here_

## Chat Interface

_Add screenshot here_

## n8n Knowledge Ingestion Workflow

_Add screenshot here_

## n8n AI Chat Workflow

_Add screenshot here_

---

# 🚀 Future Enhancements

- Conversation Memory
- User Authentication
- Source Document Citations
- Streaming AI Responses
- Admin Dashboard
- Multiple Knowledge Bases
- Document Upload Interface
- Chat History
- Role-Based Access Control

---

# 👨‍💻 Author

**Sivapriya M R**

MCA Graduate | MERN Stack Developer | AI Automation Enthusiast

- GitHub: https://github.com/yourusername
- LinkedIn: https://linkedin.com/in/yourprofile

---

# 📜 License

This project is created for learning and portfolio purposes.