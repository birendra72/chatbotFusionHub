# Fusionhub AI Chatbot - Django + React Project

Fusionhub is an innovative AI chatbot platform built with Django backend and React frontend, powered by Google Gemini AI. It provides a modern, responsive web interface to interact with cutting-edge AI services, including Gemini AI for natural language conversations.

## Features

- **Modern React Frontend**: Built with React, TypeScript, Tailwind CSS, and shadcn/ui components
- **AI Chatbot Backend**: Powered by Google Gemini API for intelligent conversations
- **Conversation History**: Persistent chat history stored in SQLite database
- **Responsive Design**: Mobile-friendly interface with dark/light theme support
- **Client-side Routing**: React Router for seamless navigation between pages
- **Environment Variable Support**: Secure API key management
- **Comprehensive Logging**: Debug logging for monitoring and troubleshooting

## Requirements

- Python 3.8+
- Node.js 16+ and npm
- Django 5.1.3
- google-generativeai
- python-dotenv

## Setup Instructions

1. Clone the repository:

```bash
git clone <repository-url>
cd Mini_project
```

2. **Backend Setup**:

   a. Create and activate a virtual environment:

   ```bash
   python -m venv .venv
   # On Windows
   .venv\Scripts\activate
   # On Unix or MacOS
   source .venv/bin/activate
   ```

   b. Install Python dependencies:

   ```bash
   pip install -r requirements.txt
   ```

   c. Set up environment variables:

   Create a `.env` file in the project root with the following content:

   ```
   GEMINI_AI_API_KEY=your_gemini_api_key_here
   ```

3. **Frontend Setup**:

   a. Navigate to the React app directory:

   ```bash
   cd chatbot/chatbot-nexus
   ```

   b. Install Node.js dependencies:

   ```bash
   npm install
   ```

   c. Build the React app for production:

   ```bash
   npm run build
   ```

   d. Return to the project root:

   ```bash
   cd ../..
   ```

4. **Database Setup**:

   ```bash
   python manage.py migrate
   ```

5. **Run the Development Server**:

   ```bash
   python manage.py runserver
   ```

6. Open your browser and navigate to `http://127.0.0.1:8000/` to access the application.

## Project Structure

- `Mini_project/` - Django project settings and configuration
- `chatbot/` - Django app containing:
  - `models.py` - Database models for conversations and messages
  - `views.py` - API endpoints for chat functionality
  - `urls.py` - URL routing for the chatbot app
  - `static/react/` - Built React application assets
  - `templates/react_app.html` - Django template serving the React app
- `chatbot/chatbot-nexus/` - React frontend application:
  - `src/` - React source code with components, pages, and utilities
  - `public/` - Static assets for the React app
  - Built with Vite, TypeScript, Tailwind CSS, and shadcn/ui

## API Endpoints

- `POST /chat_response/` - Send a message and receive AI response
- `GET /` - Main application interface (React app)
- `GET /about` - About page (handled by React Router)
- `GET /contact` - Contact page (handled by React Router)

## Notes

- Make sure to replace the Gemini API key with your own valid key from Google AI Studio.
- The React app is built and served as static files by Django for production.
- During development, you can run the React app separately with `npm run dev` in the `chatbot-nexus` directory.
- Logging is configured to output to console and a file named `debug.log`.
- The application uses SQLite for data persistence by default.

## Development

To work on the React frontend during development:

1. Start the Django backend: `python manage.py runserver`
2. In a separate terminal, navigate to `chatbot/chatbot-nexus` and run: `npm run dev`
3. The React app will run on `http://localhost:8080` with hot reloading

## License

This project is open source and free to use for personal or commercial purposes.
