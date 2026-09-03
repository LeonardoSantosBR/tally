import os
from pathlib import Path

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent

load_dotenv(BASE_DIR / ".env")

SECRET_KEY = os.getenv("DJANGO_SECRET_KEY", "dev-only-nao-use-em-producao")
DEBUG = os.getenv("DJANGO_DEBUG", "true").lower() == "true"
ALLOWED_HOSTS = [h for h in os.getenv("ALLOWED_HOSTS", "*").split(",") if h]

# Sem ORM: os dados vivem no MongoDB, acessados via pymongo.
# Por isso nada de contrib.admin/auth/contenttypes/sessions e nada de DATABASES.
INSTALLED_APPS = [
    "django.contrib.staticfiles",
    "corsheaders",
    "rest_framework",
    "closures",
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.common.CommonMiddleware",
]

ROOT_URLCONF = "tally.urls"
WSGI_APPLICATION = "tally.wsgi.application"
TEMPLATES = []
DATABASES = {}

CORS_ALLOWED_ORIGINS = [
    o.strip()
    for o in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")
    if o.strip()
]
CORS_ALLOW_HEADERS = ["content-type", "x-api-key"]

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [],
    "DEFAULT_PERMISSION_CLASSES": ["closures.permissions.HasApiKey"],
    "UNAUTHENTICATED_USER": None,
}

# Mongo
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017").strip()
MONGO_DB = os.getenv("MONGO_DB", "tally").strip()

# Chave simples de acesso à API (single-user). Vazia = sem checagem (só dev).
# strip() porque espaço acidental no .env quebraria a comparação silenciosamente.
API_KEY = os.getenv("API_KEY", "").strip()

LANGUAGE_CODE = "pt-br"
TIME_ZONE = "UTC"
USE_TZ = True
STATIC_URL = "static/"
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"
