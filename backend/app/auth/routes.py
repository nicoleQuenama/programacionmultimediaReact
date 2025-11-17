from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import get_db 
from app.schemas import UserLogin
from app.users import services 
from app.auth.password_handler import verify_password
from app.auth.jwt_handler import create_token

auth_router = APIRouter()

@auth_router.post("/login")
def login_user(data: UserLogin, db: Session = Depends(get_db)):
    user = services.get_user_by_username(db, username=data.nombre_usuario)
    if not user:
        raise HTTPException(status_code=404, detail="Usuario o contraseña incorrectos")
    if not verify_password(data.password, user.password):
        raise HTTPException(status_code=401, detail="Usuario o contraseña incorrectos")
    
    token_data = {"nombre_usuario": user.nombre_usuario}
    token = create_token(token_data)
    return {"access_token": token, "token_type": "bearer"}