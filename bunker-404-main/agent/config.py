#import google.generativeai as genai
import os
from langchain_google_genai import ChatGoogleGenerativeAI

#api_key_model = 'AIzaSyBFwC_FcSmkosOVnebbrg6EV6wqe447ZgA'
api_key_model = "AIzaSyDDCFWywdGLaonTswlBeTqeNpoOpXmoJSg"

# Configuración de Google Gemini con tu clave de API
#genai.configure(api_key=api_key_model)
# Creación del modelo Gemini
#model = genai.GenerativeModel("gemini-2.0-flash")


# api_key = 'AIzaSyAZyV9OOPUzZ1r_NhWxy4VuoQOjqSXEfe4'
# api_key = 'AIzaSyDDCFWywdGLaonTswlBeTqeNpoOpXmoJSg'
api_key = "AIzaSyAZyV9OOPUzZ1r_NhWxy4VuoQOjqSXEfe4"
llm = ChatGoogleGenerativeAI( google_api_key=api_key,model="gemini-2.0-flash", temperature=0.2)