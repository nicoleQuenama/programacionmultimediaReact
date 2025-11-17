import os
from dotenv import load_dotenv
load_dotenv()

SECRET_KEY= os.getenv("SECRET_KEY","SCRAMPI")
ALGORITHM= os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE= int(os.getenv("ACCESS_TOKEN_EXPIRE", "20"))
BASE_URL = os.getenv("BASE_URL", "")