from sqlalchemy import Column, Integer, String
from app.database import Base

class User(Base):
    __tablename__="users"
    id = Column(Integer, primary_key= True, index=True)
    nombre = Column(String, nullable = False)
    direccion= Column(String, nullable= False)
    telefono= Column(String, nullable= False)
    email= Column(String, unique=True, index=True)
    nombre_usuario= Column(String, nullable=False)
    password= Column(String, nullable=False)