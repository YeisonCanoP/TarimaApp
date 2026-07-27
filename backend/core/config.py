import os

# Ruta del archivo SQLite: en Docker apunta a /data (volumen), local usa la carpeta del backend
DB_PATH = os.getenv("TARIMA_DB_PATH", os.path.join(os.path.dirname(os.path.dirname(__file__)), "tarima.db"))
DATABASE_URL = f"sqlite:///{DB_PATH}"

# Orígenes permitidos para CORS (demo: todos)
CORS_ORIGINS = os.getenv("TARIMA_CORS_ORIGINS", "*").split(",")
