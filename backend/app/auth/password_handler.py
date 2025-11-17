from argon2 import PasswordHasher, exceptions

argon= PasswordHasher()

def hash_password(password:str)-> str:
    return argon.hash(password)

def verify_password(password:str, hashed:str)-> bool:
    try:
        return argon.verify(hashed, password)
    except exceptions.VerifyMismatchError:
        return False