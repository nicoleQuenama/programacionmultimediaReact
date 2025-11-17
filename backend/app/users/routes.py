from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal, get_db
from app.schemas import UserCreate, UserResponse 
from app.models import User
from typing import List
from app.users import services 

user_router = APIRouter()

@user_router.post("/", response_model=UserResponse)
def register_user(data: UserCreate, db: Session = Depends(get_db)):
    db_user_email = services.get_user_by_email(db, email=data.email)
    if db_user_email:
        raise HTTPException(status_code=400, detail="El email ya está registrado")
    db_user_username = services.get_user_by_username(db, username=data.nombre_usuario)
    if db_user_username:
        raise HTTPException(status_code=400, detail="El nombre de usuario ya existe")
    new_user = services.create_user(db=db, user_data=data)
    return new_user

@user_router.get("/", response_model=List[UserResponse])
def read_users(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    users = services.get_users(db, skip=skip, limit=limit)
    return users