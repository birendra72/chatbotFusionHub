from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path("chat_response/", views.chat_response, name="chat_response"),
    path('react/', views.react_app, name='react_app'),
    path('mychatbot/', views.mychatbot, name='chatbot')
]
