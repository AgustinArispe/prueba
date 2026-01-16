import firebase_admin
from firebase_admin import credentials, firestore
from dotenv import load_dotenv
import os
import json

load_dotenv()

# Solo inicializar una vez
if not firebase_admin._apps:
    cred_data = os.environ.get("FIREBASE_CREDENTIALS")
    cred_dict = json.loads(cred_data)
    
    # 🔑 Solución: reparar los saltos de línea de la clave privada
    cred_dict["private_key"] = cred_dict["private_key"].replace("\\n", "\n")
    
    cred = credentials.Certificate(cred_dict)
    firebase_admin.initialize_app(cred)

def get_db():
    return firestore.client()
