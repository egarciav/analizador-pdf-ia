# Analizador de PDFs con IA

¿Alguna vez te has preguntado qué tipo de documento es ese PDF que acabas de recibir? ¿O necesitas un resumen rápido sin leer todo? Este proyecto hace exactamente eso.

Sube un PDF, y la app te dice si es un CV, contrato, factura o reporte. Además te da un resumen, las palabras más importantes y algunos datos interesantes del documento.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)

## ¿Qué hace?

**Lo básico:**
- Arrastra un PDF y listo, se analiza automáticamente
- Te dice qué tipo de documento es (CV, contrato, factura, reporte, etc.)
- Genera un resumen del contenido
- Extrae las 10 palabras más relevantes
- Te muestra cuántas palabras tiene y cuánto tardarías en leerlo

**La interfaz:**
- Drag & drop (porque nadie quiere hacer clic en "examinar")
- Se ve bien en móvil y desktop
- Animaciones que no molestan
- Te dice si algo salió mal de forma clara

## Cómo funciona (la versión corta)

**Frontend (Angular):** La interfaz donde subes el PDF. Valida que sea un PDF real y que no pese más de 10MB.

**Backend (Node.js + Express):** Recibe el PDF, extrae el texto con `pdf-parse`, y lo analiza con algoritmos simples de NLP.

**El análisis:** Cuenta palabras clave específicas para cada tipo de documento. Por ejemplo, si encuentra muchas veces "experience", "education", "skills" → probablemente es un CV.

## Instalación rápida

**Necesitas:**
- Node.js 18 o más reciente
- npm (viene con Node.js)

**Pasos:**

```bash
# 1. Clona el repo
git clone https://github.com/tu-usuario/ai-pdf-analyzer.git
cd ai-pdf-analyzer

# 2. Instala el backend
cd backend
npm install
cp .env.example .env

# 3. Instala el frontend
cd ../frontend
npm install
```

**Ejecutar:**

Necesitas dos terminales:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

Abre `http://localhost:4200` y ya está.

## Estructura del código

```
backend/
  ├── routes/        # Endpoints de la API
  └── services/      # Lógica de procesamiento PDF y análisis

frontend/
  ├── components/    # Componente principal de la UI
  └── services/      # Servicio HTTP para comunicarse con el backend
```

El backend es simple: un endpoint que recibe el PDF, lo procesa y devuelve JSON.

El frontend es un solo componente de Angular que maneja todo: subida, validación y mostrar resultados.

## Cómo funciona el análisis

**Clasificación:**
Cuenta cuántas veces aparecen palabras clave de cada tipo de documento. El que tenga más coincidencias, gana.

Por ejemplo:
- Si encuentra "experience", "education", "skills" → CV
- Si encuentra "agreement", "party", "terms" → Contrato
- Si encuentra "invoice", "payment", "total" → Factura

**Keywords:**
Toma todas las palabras del documento, elimina las comunes ("the", "and", "with"), cuenta frecuencias y te da las 10 más repetidas.

**Resumen:**
Agarra la primera oración del documento y le añade contexto según el tipo detectado. Simple pero efectivo.

**Ejemplo de respuesta:**
```json
{
  "type": "CV",
  "summary": "Juan Pérez es desarrollador...",
  "keywords": ["angular", "typescript", "node"],
  "confidence": 0.85,
  "metadata": {
    "wordCount": 1234,
    "estimatedReadingTime": 7
  }
}
```

## API

**POST /api/analyze**

Sube un PDF y recibe el análisis.

```bash
curl -X POST http://localhost:3000/api/analyze -F "pdf=@documento.pdf"
```

**GET /health**

Verifica que el servidor esté vivo.

```bash
curl http://localhost:3000/health
```

## Ideas para mejorar

Cosas que estarían cool:
- Integrar GPT-4 para resúmenes más inteligentes
- OCR para PDFs escaneados (ahora solo funciona con texto real)
- Guardar historial de análisis
- Exportar resultados a JSON o CSV
- Soporte para más idiomas
- Comparar dos documentos
- Procesamiento por lotes (subir varios PDFs a la vez)

## Notas

- Los PDFs no se guardan en el servidor (todo se procesa en memoria)
- Funciona mejor con PDFs que tengan texto real, no imágenes escaneadas
- El análisis es completamente local, no usa APIs externas
- El límite de 10MB es configurable en el `.env`

## Licencia

MIT - Haz lo que quieras con el código.

---

Si te sirvió el proyecto, dale una ⭐ en GitHub
