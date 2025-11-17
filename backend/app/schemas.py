from pydantic import BaseModel, ConfigDict

class UserCreate(BaseModel):
    nombre:str
    direccion:str
    telefono:str
    email:str
    nombre_usuario:str
    password:str

class UserLogin(BaseModel):
    nombre_usuario:str
    password:str

class UserResponse(BaseModel):
    id:int
    nombre:str
    email:str
    nombre_usuario:str

    class Config:
        model_config= ConfigDict(from_attributes=True)