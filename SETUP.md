# 🚀 Guía de Instalación y Ejecución - AI PDF Analyzer

Esta guía te llevará paso a paso para instalar y ejecutar el proyecto completo.

---

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** versión 18 o superior ([Descargar](https://nodejs.org/))
- **npm** versión 9 o superior (viene con Node.js)
- **Git** ([Descargar](https://git-scm.com/))

Verifica las versiones instaladas:

```bash
node --version
npm --version
```

---

## 🔧 Instalación Paso a Paso

### PASO 1: Configurar el Backend

#### 1.1 Navegar a la carpeta del backend

```bash
cd C:\Users\egrcv\CascadeProjects\ai-pdf-analyzer\backend
```

#### 1.2 Instalar dependencias

```bash
npm install
```

**Esto instalará:**
- express
- multer
- pdf-parse
- cors
- dotenv
- typescript
- ts-node-dev
- Y todas las definiciones de tipos necesarias

#### 1.3 Crear archivo de configuración

```bash
copy .env.example .env
```

El archivo `.env` ya tiene la configuración por defecto que funciona:

```env
PORT=3000
NODE_ENV=development
MAX_FILE_SIZE=10485760
ALLOWED_ORIGINS=http://localhost:4200
```

**No necesitas modificar nada**, estos valores son correctos para desarrollo local.

---

### PASO 2: Configurar el Frontend

#### 2.1 Navegar a la carpeta del frontend

```bash
cd ..\frontend
```

#### 2.2 Instalar dependencias

```bash
npm install
```

**Esto instalará:**
- Angular 17
- RxJS
- TypeScript
- Y todas las dependencias de Angular

**Nota:** Esta instalación puede tardar varios minutos.

---

## ▶️ Ejecutar el Proyecto

### Opción 1: Ejecutar en Modo Desarrollo (Recomendado)

Necesitarás **DOS terminales** abiertas.

#### Terminal 1: Backend

```bash
cd C:\Users\egrcv\CascadeProjects\ai-pdf-analyzer\backend
npm run dev
```

**Deberías ver:**
```
🚀 Server running on port 3000
📝 Environment: development
🌐 API available at: http://localhost:3000/api
```

#### Terminal 2: Frontend

```bash
cd C:\Users\egrcv\CascadeProjects\ai-pdf-analyzer\frontend
npm start
```

**Deberías ver:**
```
** Angular Live Development Server is listening on localhost:4200 **
✔ Compiled successfully.
```

#### Abrir en el navegador

Abre tu navegador y ve a:

```
http://localhost:4200
```

---

### Opción 2: Ejecutar en Modo Producción

#### Backend

```bash
cd backend
npm run build
npm start
```

#### Frontend

```bash
cd frontend
npm run build
```

Los archivos compilados estarán en `frontend/dist/`. Necesitarás un servidor web para servirlos.

---

## 🧪 Probar la Aplicación

### 1. Verificar que el backend está funcionando

Abre en tu navegador:

```
http://localhost:3000/health
```

Deberías ver:

```json
{
  "status": "OK",
  "message": "AI PDF Analyzer API is running",
  "timestamp": "2024-03-04T19:00:00.000Z"
}
```

### 2. Probar el endpoint de análisis

Puedes usar Postman o curl:

```bash
curl -X POST http://localhost:3000/api/analyze -F "pdf=@ruta/a/tu/archivo.pdf"
```

### 3. Usar la interfaz web

1. Abre `http://localhost:4200`
2. Arrastra un PDF o haz click en "Browse Files"
3. Selecciona un PDF (máximo 10MB)
4. Haz click en "Analyze PDF"
5. Espera los resultados

---

## 🐛 Solución de Problemas

### Error: "Puerto 3000 ya está en uso"

**Solución 1:** Cambiar el puerto en `.env`:

```env
PORT=3001
```

**Solución 2:** Matar el proceso que usa el puerto:

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Error: "Cannot find module"

**Solución:** Reinstalar dependencias:

```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Error: "CORS policy"

**Solución:** Verifica que el backend tenga en `.env`:

```env
ALLOWED_ORIGINS=http://localhost:4200
```

### Error: "Failed to analyze PDF"

**Posibles causas:**
1. El PDF está corrupto
2. El PDF está protegido con contraseña
3. El PDF es una imagen escaneada (no tiene texto extraíble)

**Solución:** Usa un PDF diferente con texto real.

---

## 📝 Scripts Disponibles

### Backend

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor en modo desarrollo con auto-reload |
| `npm run build` | Compila TypeScript a JavaScript |
| `npm start` | Inicia el servidor en modo producción |

### Frontend

| Comando | Descripción |
|---------|-------------|
| `npm start` | Inicia el servidor de desarrollo (puerto 4200) |
| `npm run build` | Compila la aplicación para producción |
| `npm test` | Ejecuta las pruebas unitarias |

---

## 🎯 Próximos Pasos

Una vez que tengas todo funcionando:

1. **Prueba con diferentes tipos de PDFs:**
   - Un CV
   - Un contrato
   - Una factura
   - Un reporte

2. **Explora el código:**
   - Backend: `backend/src/services/ai.service.ts` (algoritmos de análisis)
   - Frontend: `frontend/src/app/components/pdf-analyzer/`

3. **Personaliza:**
   - Modifica los colores en el CSS
   - Ajusta los algoritmos de clasificación
   - Añade nuevos tipos de documentos

---

## 📚 Recursos Adicionales

- [Documentación de Express](https://expressjs.com/)
- [Documentación de Angular](https://angular.io/docs)
- [Documentación de pdf-parse](https://www.npmjs.com/package/pdf-parse)
- [Documentación de multer](https://www.npmjs.com/package/multer)

---

## 💡 Consejos

- **Desarrollo:** Usa `npm run dev` en el backend para que se reinicie automáticamente al hacer cambios
- **Debugging:** Abre las DevTools del navegador (F12) para ver errores en el frontend
- **Logs:** El backend muestra logs en la consola con emojis para fácil identificación
- **Performance:** Para PDFs grandes, el análisis puede tardar unos segundos

---

**¿Problemas?** Revisa la sección de [Solución de Problemas](#-solución-de-problemas) o abre un issue en GitHub.
