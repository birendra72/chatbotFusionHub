from django.shortcuts import render
from django.http import JsonResponse
from django.conf import settings
from django.views.decorators.http import require_http_methods
from django.core.exceptions import ValidationError
from .models import Conversation, Message
import logging
import google.generativeai as genai

# Configure logging
logger = logging.getLogger(__name__)

# Configure the Gemini API using environment variable
genai.configure(api_key=settings.GEMINI_AI_API_KEY)
model = genai.GenerativeModel('gemini-pro')

def index(request):
    """Render the React app interface"""
    return render(request, 'react_app.html')

def react_app(request):
    """Render the React app interface"""
    return render(request, 'react_app.html')

def mychatbot(request):
    """Render the React app interface"""
    return render(request, 'chatbot.html')

@require_http_methods(["POST"])
def chat_response(request):
    """Handle chat requests and return bot responses"""
    try:
        user_input = request.POST.get("prompt", "").strip()

        if not user_input:
            return JsonResponse({"error": "Empty message"}, status=400)

        conversation_id = request.POST.get("conversation_id")
        if conversation_id:
            conversation = Conversation.objects.filter(id=conversation_id).first()
        else:
            conversation = Conversation.objects.create()

        # Save user message
        Message.objects.create(
            conversation=conversation,
            role='user',
            content=user_input
        )

        # Generate content using Gemini API
        response = model.generate_content(user_input)
        bot_reply = response.text.strip()

        # Save bot message
        Message.objects.create(
            conversation=conversation,
            role='assistant',
            content=bot_reply
        )

        return JsonResponse({
            "reply": bot_reply,
            "conversation_id": conversation.id
        })

    except ValidationError as e:
        logger.error(f"Validation error: {str(e)}")
        return JsonResponse({"error": "Invalid input provided"}, status=400)
    except Exception as e:
        logger.error(f"Unexpected error in chat_response: {str(e)}")
        return JsonResponse({"error": "An unexpected error in chat_response"}, status=500)
