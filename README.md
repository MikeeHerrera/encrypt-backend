
# 🛡️ Voice Encrypt Backend  
API de Encriptación y Desencriptación RSA (Google Cloud Functions Gen 2)

Este backend forma parte de la prueba técnica donde se implementa un flujo completo de:

- Reconocimiento de voz (frontend)
- Validación de nombre
- Encriptación RSA/ECB/PKCS1Padding
- Desencriptación con llave privada
- Deploy en Google Cloud Functions Gen 2

---

## 🚀 Tecnologías utilizadas
- Node.js 20  
- Google Cloud Functions Gen2  
- Crypto RSA (nativo de Node)  
- Keys RSA 2048 bits  
- CORS + Sanitización  
- Testing con revert de CVE-2023-46809

---

## 📁 Estructura del Proyecto
backend/
│── keys/
│── src/
│   ├── controllers/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── index.js
│── tests/
│── package.json

---

## 🔐 Endpoints

### 1️⃣ Encriptar nombre (POST /encryptNameFn)
Body:
{
  "name": "Miguel"
}

### 2️⃣ Desencriptar nombre (POST /decryptNameFn)
Body:
{
  "encrypted": "BASE64"
}

---

## ▶️ Local

npm install

npm run dev:encrypt  
npm run dev:decrypt  

Curl local:

curl -X POST http://localhost:8080 -H "Content-Type: application/json" -d '{"name":"Miguel"}'

curl -X POST http://localhost:8081 -H "Content-Type: application/json" -d '{"encrypted":"BASE64"}'

---

## ☁️ Deploy Google Cloud Functions

gcloud functions deploy encryptNameFn --entry-point=encryptNameFn --runtime=nodejs20 --trigger-http --allow-unauthenticated --source=. --gen2 --region=us-central1

gcloud functions deploy decryptNameFn --entry-point=decryptNameFn --runtime=nodejs20 --trigger-http --allow-unauthenticated --source=. --gen2 --region=us-central1
