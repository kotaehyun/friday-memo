from django.urls import path
from . import views

urlpatterns = [
  path('', views.index),
  path('api/memos/', views.memo_list),            # GET, POST
  path('api/memos/<int:pk>/', views.memo_detail)  # DELETE
]