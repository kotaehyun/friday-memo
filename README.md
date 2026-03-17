🛠️ 최종 기술 스택

분류        기술
Frontend : HTML, CSS, Bootstrap, jQuery
Backend : Django
Database: MariaDB
통신: REST API (Django REST Framework)
협업/문서 : Git + GitHub + README


🗺️ 업데이트된 커리큘럼 (7단계)
단계  내용
1단계 Git 초기 세팅 + Django 프로젝트 생성
2단계 MariaDB 연결 + Model 설계
3단계 DRF로 REST API 만들기 (GET/POST/DELETE)
4단계 Bootstrap으로 UI 화면 만들기
5단계 jQuery AJAX로 API 호출
6단계 전체 기능 연결 및 테스트
7단계 README 작성 + GitHub에 최종 Push


# 📝 Friday Memo

Django + jQuery + Bootstrap + MariaDB로 만든 메모 CRUD 웹앱입니다.

## 🛠️ 기술 스택

| 분류 | 기술 |
|------|------|
| Frontend | HTML, CSS, Bootstrap 5, jQuery 3 |
| Backend | Django 6, Django REST Framework |
| Database | MariaDB |
| 기타 | Git, python-dotenv |

## ⚙️ 설치 및 실행

### 1. 가상환경 설정
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

### 2. 환경변수 설정
.env 파일 생성 후 아래 내용 입력:
DB_NAME=friday_memo
DB_USER=root
DB_PASSWORD=비밀번호
DB_HOST=127.0.0.1
DB_PORT=3306

### 3. DB 마이그레이션
python manage.py migrate

### 4. 서버 실행
python manage.py runserver

접속: http://127.0.0.1:8000

## 📌 주요 기능

- ✅ 메모 작성 (POST)
- ✅ 메모 목록 조회 (GET)
- ✅ 메모 삭제 (DELETE)
- ✅ 페이지 새로고침 없는 AJAX 통신

## 📁 프로젝트 구조

friDay_task/
├── config/         # Django 설정
├── memos/          # 메모 앱
│   ├── models.py
│   ├── views.py
│   ├── serializers.py
│   ├── urls.py
│   ├── templates/
│   └── static/
├── .env            # 환경변수 (git 제외)
├── .gitignore
└── manage.py