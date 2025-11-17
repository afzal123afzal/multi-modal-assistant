# Multi-Modal AI Assistant

A modern, full-stack AI assistant application that supports both text and image-based queries using Groq's Llama vision models. Built with FastAPI and React, featuring a beautiful Material-UI interface.

## 🚀 Features

- **Text-Only Queries**: Ask questions and get AI-powered responses
- **Image Analysis**: Upload images and ask questions about them
- **Multi-Modal Support**: Combine text prompts with images for enhanced understanding
- **Modern UI**: Beautiful, responsive interface built with Material-UI
- **Fast API**: Powered by Groq's high-performance inference API
- **Vision Capabilities**: Leverages Llama 4 Scout vision model for image understanding

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Groq API** - High-performance AI inference
- **Python-dotenv** - Environment variable management
- **Requests** - HTTP library for API calls

### Frontend
- **React 19** - UI library
- **Material-UI (MUI)** - Component library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **Emotion** - CSS-in-JS styling

## 📋 Prerequisites

- Python 3.8+ (Python 3.12 recommended)
- Node.js 16+ and npm
- Groq API key ([Get one here](https://console.groq.com/))

## 🔧 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Multi-Modal-Assistant
```

### 2. Backend Setup

```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
# On Linux/Mac:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install fastapi uvicorn python-dotenv requests python-multipart
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

### 4. Environment Configuration

Create a `.env` file in the root directory:

```env
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL_NAME=meta-llama/llama-4-scout-17b-16e-instruct
```

**Note**: The `GROQ_MODEL_NAME` is optional and defaults to `meta-llama/llama-4-scout-17b-16e-instruct` if not specified.

## 🚀 Running the Application

### Start the Backend Server

From the root directory (with virtual environment activated):

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### Start the Frontend Development Server

In a new terminal, navigate to the frontend directory:

```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173` (or the port Vite assigns)

### Production Build

To build the frontend for production:

```bash
cd frontend
npm run build
```

The built files will be in the `frontend/dist` directory.

## 📡 API Endpoints

### 1. `/query` (POST)
Unified endpoint that accepts both text and image inputs.

**Request:**
- `image` (file, optional): Image file to analyze
- `text` (string, optional): Text prompt/question

**Response:**
```json
{
  "answer": "AI response text"
}
```

**Example:**
```bash
curl -X POST "http://localhost:8000/query" \
  -F "text=What is in this image?" \
  -F "image=@path/to/image.jpg"
```

### 2. `/query-text` (POST)
Text-only query endpoint.

**Request:**
- `prompt` (string, required): Text prompt/question

**Response:**
```json
{
  "response": "AI response text"
}
```

**Example:**
```bash
curl -X POST "http://localhost:8000/query-text" \
  -F "prompt=Explain quantum computing in simple terms"
```

### 3. `/query-image` (POST)
Image analysis endpoint with optional text prompt.

**Request:**
- `file` (file, required): Image file to analyze
- `prompt` (string, optional): Optional text prompt/question

**Response:**
```json
{
  "answer": "AI analysis of the image",
  "filename": "image.jpg",
  "filesize_bytes": 123456
}
```

**Example:**
```bash
curl -X POST "http://localhost:8000/query-image" \
  -F "file=@path/to/image.jpg" \
  -F "prompt=Describe what you see"
```

## 📁 Project Structure

```
Multi-Modal-Assistant/
├── main.py                 # FastAPI backend application
├── .env                    # Environment variables (not in git)
├── .gitignore             # Git ignore rules
├── README.md              # This file
├── venv/                  # Python virtual environment (not in git)
└── frontend/
    ├── src/
    │   ├── App.jsx        # Main React component
    │   ├── App.css        # App styles
    │   ├── main.jsx       # React entry point
    │   └── index.css      # Global styles
    ├── public/            # Static assets
    ├── package.json       # Frontend dependencies
    ├── vite.config.js     # Vite configuration
    └── .gitignore         # Frontend git ignore rules
```

## 🎨 Usage

1. **Text Mode**: 
   - Select "Text Mode" from the interface
   - Enter your question in the text field
   - Click "Send Message" to get AI response

2. **Vision Mode**:
   - Select "Vision Mode" from the interface
   - Click "Upload Image" to select an image file
   - Optionally add a text prompt about the image
   - Click "Analyze" to get AI analysis

## ⚙️ Configuration

### API Parameters

The application uses the following default parameters for Groq API calls:
- `max_tokens`: 1024
- `temperature`: 0.7
- `timeout`: 40 seconds

You can modify these in `main.py` if needed.

### Model Selection

The default model is `meta-llama/llama-4-scout-17b-16e-instruct`, which supports vision capabilities. You can change this in your `.env` file or use other Groq-supported models.

## 🔒 Security Notes

- Never commit your `.env` file to version control
- Keep your Groq API key secure
- The `.gitignore` file is configured to exclude sensitive files

## 🐛 Troubleshooting

### Backend Issues

- **Import errors**: Ensure virtual environment is activated and dependencies are installed
- **API errors**: Verify your Groq API key is correct and has sufficient credits
- **Port already in use**: Change the port in the uvicorn command: `--port 8001`

### Frontend Issues

- **CORS errors**: Ensure the backend is running and accessible
- **Build errors**: Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- **API connection**: Check that the backend URL matches in your frontend configuration

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on the repository.

---

**Built with ❤️ using FastAPI, React, and Groq**
