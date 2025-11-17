import jwt 
from datetime import datetime, timedelta
from app.config import SECRET_KEY, ALGORITHM, ACCESS_TOKEN_EXPIRE

def create_token(data: dict):
    payload= {
        "exp": datetime.utcnow()+ timedelta(hours=10),
        "iat": datetime.utcnow(),
        "sub": data["nombre_usuario"]
    }
    return jwt.encode(payload, SECRET_KEY, algorithm="HS256")

def verify_token(token:str):
    try:
        return jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
    except:
        return None