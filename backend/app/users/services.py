from sqlalchemy.orm import Session
from app.models import User
from app.schemas import UserCreate
from app.auth.password_handler import hash_password

def get_user_by_username(db: Session, username:str):
    return db.query(User).filter(User.nombre_usuario == username).first()

def get_user_by_email(db: Session, email:str):
    return db.query(User).filter(User.email == email).first()

def create_user(db: Session, user_data: UserCreate) -> User:
    # Hashear la contraseña antes de guardarla
    hashed_pass = hash_password(user_data.password)
    # Crear el objeto 
    db_user = User(
        nombre=user_data.nombre,
        direccion=user_data.direccion,
        telefono=user_data.telefono,
        email=user_data.email,
        nombre_usuario=user_data.nombre_usuario,
        password=hashed_pass
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_users(db: Session, skip: int = 0, limit: int = 100):
    return db.query(User).offset(skip).limit(limit).all()