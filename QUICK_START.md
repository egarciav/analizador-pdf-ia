# Guía Rápida de Instalación

## Requisitos Previos

- Node.js 18 o superior
- npm 9 o superior

Verifica tus versiones:
```bash
node --version
npm --version
```

## Instalación

### 1. Backend

```bash
cd backend
npm install
```

Crea el archivo `.env`:
```bash
copy .env.example .env
```

El archivo `.env` debe contener:
```
PORT=3000
NODE_ENV=development
MAX_FILE_SIZE=10485760
ALLOWED_ORIGINS=http://localhost:4200
```

### 2. Frontend

```bash
cd frontend
npm install
```

## Ejecución

Necesitas dos terminales:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Deberías ver:
```
Server running on port 3000
Environment: development
API available at: http://localhost:3000/api
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Deberías ver:
```
Angular Live Development Server is listening on localhost:4200
✔ Compiled successfully.
```

## Prueba la Aplicación

1. Abre tu navegador en `http://localhost:4200`
2. Arrastra un archivo PDF o haz clic en "Browse Files"
3. Selecciona un PDF (máximo 10MB)
4. Haz clic en "Analyze PDF"
5. Espera los resultados

## Verificación del Backend

Prueba que el backend esté funcionando:
```bash
curl http://localhost:3000/health
```

Deberías recibir:
```json
{
  "status": "OK",
  "message": "AI PDF Analyzer API is running",
  "timestamp": "..."
}
```

## Solución de Problemas

### Error: Puerto 3000 en uso

Cambia el puerto en `.env`:
```
PORT=3001
```

Y actualiza `frontend/src/environments/environment.ts`:
```typescript
apiUrl: 'http://localhost:3001/api'
```

### Error: Cannot connect to server

1. Verifica que el backend esté corriendo
2. Revisa la consola del backend por errores
3. Verifica que el puerto sea el correcto

### Error: CORS

Asegúrate que `.env` tenga:
```
ALLOWED_ORIGINS=http://localhost:4200
```

## Scripts Disponibles

### Backend
- `npm run dev` - Desarrollo con auto-reload
- `npm run build` - Compilar TypeScript
- `npm start` - Producción

### Frontend
- `npm start` - Desarrollo (puerto 4200)
- `npm run build` - Compilar para producción
- `npm test` - Ejecutar tests

## Estructura del Proyecto

```
ai-pdf-analyzer/
├── backend/
│   ├── src/
│   │   ├── routes/          # Endpoints API
│   │   ├── services/        # Lógica de negocio
│   │   ├── app.ts          # Configuración Express
│   │   └── server.ts       # Servidor HTTP
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/ # Componentes Angular
│   │   │   └── services/   # Servicios HTTP
│   │   └── environments/   # Configuración
│   └── package.json
│
└── README.md
```

## Tipos de Documentos Soportados

El sistema puede clasificar:
- **CV/Resume**: Currículums y hojas de vida
- **Contract**: Contratos y acuerdos legales
- **Invoice**: Facturas y documentos de pago
- **Report**: Reportes y documentos analíticos
- **General Document**: Otros tipos de documentos

## API Endpoint

### POST /api/analyze

Analiza un documento PDF.

**Request:**
```bash
curl -X POST http://localhost:3000/api/analyze \
  -F "pdf=@documento.pdf"
```

**Response:**
```json
{
  "success": true,
  "filename": "documento.pdf",
  "size": 123456,
  "analysis": {
    "type": "CV",
    "summary": "...",
    "keywords": ["angular", "node", "typescript"],
    "confidence": 0.85,
    "metadata": {
      "wordCount": 1234,
      "characterCount": 7890,
      "estimatedReadingTime": 7
    }
  }
}
```

## Notas Importantes

- Los archivos PDF no se guardan en el servidor
- El tamaño máximo por defecto es 10MB
- Solo se aceptan archivos PDF
- El análisis es completamente local (no usa APIs externas)
- Los logs del backend muestran el progreso del procesamiento

## Próximos Pasos

1. Prueba con diferentes tipos de PDFs
2. Revisa el código en `backend/src/services/ai.service.ts` para entender los algoritmos
3. Personaliza los colores en `frontend/src/app/components/pdf-analyzer/pdf-analyzer.component.css`
4. Agrega más tipos de documentos modificando las keywords en `ai.service.ts`
