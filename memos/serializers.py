from rest_framework import serializers
from .models import Memo


class MemoSerializer(serializers.ModelSerializer):
  class Meta:
      model = Memo
      fields = '__all__'  # 모든 필드 포함
       