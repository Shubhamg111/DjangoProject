from django.urls import path
from .views import *

urlpatterns = [
    path('post',PostList.as_view()),
    path('post/<int:pk>',PostItem.as_view())
]
