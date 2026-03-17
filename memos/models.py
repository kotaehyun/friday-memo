from django.db import models

# Create your models here.
class Memo(models.Model): # models.Model 상속 필수
  title = models.CharField(max_length=200)  # 제목
  content = models.TextField()              # 내용
  created_at = models.DateTimeField(auto_now_add=True)  # 생성일
  updated_at = models.DateTimeField(auto_now=True)  # 수정일


  def __str__(self):
    return self.title

  