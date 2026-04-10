from .models import *
from rest_framework import serializers


class PostSerializers(serializers.ModelSerializer):
    author = serializers.ReadOnlyField(source='author.username')
    author_id = serializers.ReadOnlyField(source='author.id')
    class Meta:
        model = Post
        fields = ['id','title','url','content','image','author','author_id','created_at']