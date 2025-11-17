from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.auth.routes import auth_router
from app.users.routes import user_router

app= FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # URLs de React/Vite
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix= "/auth", tags=['Auth'])
app.include_router(user_router, prefix="/user", tags=["Users"])

@app.get("/")
def read_root():
    return {"message": "API de Isabella's Cookies funcionando correctamente"}