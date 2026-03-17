const API_URL = '/api/memos/';

// CSRF 토큰 가져오기 (Django 필수)
function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    document.cookie.split(';').forEach(function(cookie) {
      const c = cookie.trim();
      if (c.startsWith(name + '=')) {
        cookieValue = decodeURIComponent(c.substring(name.length + 1));
      }
    });
  }
  return cookieValue;
}

// =====================
// 메모 목록 불러오기 (GET)
// =====================
function loadMemos() {
  $('#loading').show();

  $.ajax({
    url: API_URL,
    type: 'GET',
    success: function(data) {
      $('#memoList').empty();

      if (data.length === 0) {
        $('#memoList').html(`
          <div class="col-12 text-center text-muted py-5">
            <h5>아직 메모가 없습니다 ✏️</h5>
          </div>
        `);
        return;
      }

      data.forEach(function(memo) {
        const card = `
          <div class="col" id="memo-${memo.id}">
            <div class="card memo-card h-100 shadow-sm">
              <div class="card-body">
                <h5 class="card-title">${memo.title}</h5>
                <p class="card-text text-muted">${memo.content}</p>
              </div>
              <div class="card-footer text-end">
                <small class="text-muted me-2">${new Date(memo.created_at).toLocaleString('ko-KR')}</small>
                <button class="btn btn-sm btn-danger" onclick="deleteMemo(${memo.id})">삭제</button>
              </div>
            </div>
          </div>
        `;
        $('#memoList').append(card);
      });
    },
    error: function() {
      alert('메모를 불러오는 데 실패했습니다.');
    },
    complete: function() {
      $('#loading').hide();
    }
  });
}

// =====================
// 메모 저장하기 (POST)
// =====================
$('#btnSave').on('click', function() {
  const title   = $('#memoTitle').val().trim();
  const content = $('#memoContent').val().trim();

  if (!title || !content) {
    alert('제목과 내용을 모두 입력해주세요!');
    return;
  }

  $.ajax({
    url: API_URL,
    type: 'POST',
    contentType: 'application/json',
    headers: { 'X-CSRFToken': getCookie('csrftoken') },
    data: JSON.stringify({ title: title, content: content }),
    success: function() {
      $('#memoTitle').val('');
      $('#memoContent').val('');
      loadMemos(); // 목록 새로고침
    },
    error: function() {
      alert('메모 저장에 실패했습니다.');
    }
  });
});

// =====================
// 메모 삭제하기 (DELETE)
// =====================
function deleteMemo(id) {
  if (!confirm('정말 삭제할까요?')) return;

  $.ajax({
    url: API_URL + id + '/',
    type: 'DELETE',
    headers: { 'X-CSRFToken': getCookie('csrftoken') },
    success: function() {
      $(`#memo-${id}`).fadeOut(300, function() {
        $(this).remove();
      });
    },
    error: function() {
      alert('삭제에 실패했습니다.');
    }
  });
}

// =====================
// 페이지 로드 시 실행
// =====================
$(document).ready(function() {
  loadMemos();
});
