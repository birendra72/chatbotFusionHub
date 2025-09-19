from django.http import HttpResponse
from django.shortcuts import render

def home(request):
    #return HttpResponse("Hello, you are at the home page")
    return render(request,'home.html')

def chatbot(request):
    return render(request,'chatbot.html')

def fussionchat(request):
    return render(request,'webpages/index.html')

def login(request):
    return HttpResponse("This is the login page")

def about(request):
    return HttpResponse("This is the about page")

def contact(request):
    return HttpResponse("this is the contact page")