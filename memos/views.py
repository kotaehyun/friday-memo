from django import shortcuts
from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Memo
from .serializers import MemoSerializer


# Create your views here.
# 목록 조회 + 메모 생성
@api_view(['GET', 'POST'])
def memo_list(request):

    # GET: 전체 메모 조회
    if request.method == 'GET':
        memos = Memo.objects.all().order_by('-created_at')
        serializer = MemoSerializer(memos, many=True)
        return Response(serializer.data)

    # Post: 새 매모 저장
    elif request.method == 'POST':
        serializer = MemoSerializer(data=request.data)
        if serializer.is_valid():
          serializer.save()
          return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# 메모 삭제
@api_view(['DELETE'])
def memo_detail(request, pk):
    try:
        memo = Memo.objects.get(pk=pk)
    except Memo.DoesNotExist:
      return Response(status=status.HTTP_404_NOT_FOUND)


    if request.method == 'DELETE':
        memo.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


def index(request):
    return render(request, 'memos/index.html')