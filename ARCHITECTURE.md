# 🏗️ Arquitectura Técnica - AI PDF Analyzer

Este documento explica en detalle la arquitectura del proyecto, las decisiones técnicas y el flujo de datos.

---

## 📐 Visión General

AI PDF Analyzer es una aplicación **full-stack** que sigue el patrón **cliente-servidor** con las siguientes características:

- **Frontend**: SPA (Single Page Application) con Angular
- **Backend**: API RESTful con Node.js/Express
- **Comunicación**: HTTP/REST con JSON
- **Arquitectura**: Separación por capas (Layered Architecture)

---

## 🎯 Principios de Diseño

### 1. Separación de Responsabilidades (SoC)

Cada capa tiene una responsabilidad única:

- **Presentación**: Solo UI/UX
- **Lógica de Negocio**: Solo procesamiento y análisis
- **Datos**: Solo manejo de archivos y extracción

### 2. Modularidad

Cada componente es independiente y reutilizable:

```typescript
// Ejemplo: Puedes cambiar pdf-parse por otra librería
// sin afectar el resto del sistema
export class PdfService {
  async extractText(buffer: Buffer): Promise<string> {
    // Implementación intercambiable
  }
}
```

### 3. Tipado Fuerte

TypeScript en todo el stack garantiza:

- Detección temprana de errores
- Autocompletado inteligente
- Refactoring seguro

### 4. Escalabilidad

Diseñado para crecer:

- Servicios independientes (fácil migrar a microservicios)
- Stateless (fácil escalar horizontalmente)
- Configuración por variables de entorno

---

## 🔧 Backend - Node.js/Express

### Estructura de Capas

```
┌─────────────────────────────────────┐
│         HTTP Request                │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│      Middleware Layer               │
│  - CORS                             │
│  - Body Parser                      │
│  - Multer (File Upload)             │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│      Routes Layer                   │
│  - analyze.routes.ts                │
│  - Define endpoints                 │
│  - Validate requests                │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│      Service Layer                  │
│  - pdf.service.ts                   │
│  - ai.service.ts                    │
│  - Business logic                   │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│      Response (JSON)                │
└─────────────────────────────────────┘
```

### Componentes Clave

#### 1. server.ts - Punto de Entrada

**Responsabilidad**: Iniciar el servidor HTTP

```typescript
import app from './app';

const PORT = process.env.PORT || 3000;
app.listen(PORT);
```

**Por qué separado de app.ts**: Permite testing sin iniciar servidor real.

#### 2. app.ts - Configuración de Express

**Responsabilidad**: Configurar middlewares y rutas

```typescript
app.use(cors());           // Habilita CORS
app.use(express.json());   // Parsea JSON
app.use('/api', routes);   // Monta rutas
```

**Decisión**: Configuración centralizada facilita mantenimiento.

#### 3. analyze.routes.ts - Definición de Endpoints

**Responsabilidad**: Manejar peticiones HTTP

```typescript
router.post('/analyze', upload.single('pdf'), async (req, res) => {
  // 1. Validar archivo
  // 2. Llamar servicios
  // 3. Devolver respuesta
});
```

**Patrón**: Controller pattern - delega lógica a servicios.

#### 4. pdf.service.ts - Extracción de Texto

**Responsabilidad**: Convertir PDF binario a texto

```typescript
export class PdfService {
  async extractText(buffer: Buffer): Promise<string> {
    const data = await pdf(buffer);
    return this.cleanText(data.text);
  }
}
```

**Algoritmo de limpieza**:
1. Eliminar espacios múltiples
2. Normalizar saltos de línea
3. Trim espacios al inicio/final

#### 5. ai.service.ts - Análisis Inteligente

**Responsabilidad**: Clasificar, resumir y extraer keywords

##### Clasificación de Documentos

```typescript
classifyDocument(text: string): DocumentType {
  // 1. Define keywords por tipo
  const cvKeywords = ['experience', 'education', 'skills'];
  
  // 2. Calcula score por tipo
  const cvScore = this.calculateScore(text, cvKeywords);
  
  // 3. Retorna el tipo con mayor score
  return maxScoreType;
}
```

**Algoritmo**: Frequency-based classification
- Simple pero efectivo
- No requiere entrenamiento
- Fácil de ajustar

##### Extracción de Keywords

```typescript
extractKeywords(text: string): string[] {
  // 1. Tokenización
  const words = text.toLowerCase().split(/\s+/);
  
  // 2. Filtrar stop words
  const filtered = words.filter(w => !stopWords.has(w));
  
  // 3. Contar frecuencias
  const frequencies = new Map<string, number>();
  
  // 4. Ordenar y tomar top 10
  return topWords.slice(0, 10);
}
```

**Algoritmo**: TF (Term Frequency)
- Palabras más frecuentes = más importantes
- Stop words eliminadas (the, and, etc.)
- Top 10 para mantener relevancia

##### Generación de Resumen

```typescript
generateSummary(text: string, type: string): string {
  // 1. Dividir en oraciones
  const sentences = text.split(/[.!?]+/);
  
  // 2. Seleccionar oraciones clave
  const first = sentences[0];
  const middle = sentences[Math.floor(length / 2)];
  
  // 3. Contextualizar según tipo
  return `This is a ${type}. ${first}...`;
}
```

**Algoritmo**: Extractive summarization
- Usa oraciones originales del documento
- Contextualiza según tipo detectado
- Limita a 300 caracteres

---

## 🎨 Frontend - Angular

### Estructura de Componentes

```
┌─────────────────────────────────────┐
│      AppComponent (Root)            │
│  - app.component.ts                 │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│   PdfAnalyzerComponent              │
│  - UI Logic                         │
│  - Event Handlers                   │
│  - State Management                 │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│   PdfAnalyzerService                │
│  - HTTP Requests                    │
│  - Error Handling                   │
│  - Data Transformation              │
└─────────────────────────────────────┘
```

### Componentes Clave

#### 1. pdf-analyzer.component.ts - Lógica del Componente

**Responsabilidades**:
- Manejar interacción del usuario
- Validar archivos
- Gestionar estado de la UI
- Comunicarse con el servicio

**Estado del Componente**:

```typescript
selectedFile: File | null = null;      // Archivo seleccionado
isAnalyzing: boolean = false;          // Loading state
analysisResult: AnalysisResponse | null = null;  // Resultados
errorMessage: string | null = null;    // Errores
dragOver: boolean = false;             // Drag & drop state
```

**Flujo de Eventos**:

```
Usuario arrastra PDF
       ↓
onDragOver() → dragOver = true
       ↓
onDrop() → handleFile()
       ↓
Validación (tipo, tamaño)
       ↓
selectedFile = file
       ↓
Usuario click "Analyze"
       ↓
analyzePdf()
       ↓
service.analyzePdf()
       ↓
Mostrar resultados
```

#### 2. pdf-analyzer.service.ts - Comunicación HTTP

**Responsabilidad**: Manejar peticiones al backend

```typescript
analyzePdf(file: File): Observable<AnalysisResponse> {
  const formData = new FormData();
  formData.append('pdf', file);
  
  return this.http.post<AnalysisResponse>(
    `${this.apiUrl}/analyze`, 
    formData
  ).pipe(
    catchError(this.handleError)
  );
}
```

**Por qué Observable**: 
- Permite cancelación
- Composición con operadores RxJS
- Manejo elegante de errores

#### 3. Interfaces TypeScript

**Propósito**: Contrato de datos entre frontend y backend

```typescript
export interface DocumentAnalysis {
  type: 'CV' | 'Contract' | 'Invoice' | 'Report' | 'General Document';
  summary: string;
  keywords: string[];
  confidence: number;
  metadata?: {
    wordCount: number;
    characterCount: number;
    estimatedReadingTime: number;
  };
}
```

**Beneficios**:
- Autocompletado en el IDE
- Validación en tiempo de compilación
- Documentación viva del API

---

## 🔄 Flujo de Datos Completo

### 1. Subida de Archivo

```
┌─────────────┐
│   Usuario   │
└──────┬──────┘
       │ Selecciona PDF
       ▼
┌─────────────────────┐
│  Angular Component  │
│  - Valida tipo      │
│  - Valida tamaño    │
└──────┬──────────────┘
       │ File válido
       ▼
┌─────────────────────┐
│  selectedFile       │
│  (Estado local)     │
└─────────────────────┘
```

### 2. Análisis del PDF

```
┌─────────────────────┐
│  Component          │
│  analyzePdf()       │
└──────┬──────────────┘
       │ FormData
       ▼
┌─────────────────────┐
│  Service            │
│  HTTP POST          │
└──────┬──────────────┘
       │ multipart/form-data
       ▼
┌─────────────────────┐
│  Express + Multer   │
│  Recibe archivo     │
└──────┬──────────────┘
       │ Buffer
       ▼
┌─────────────────────┐
│  PdfService         │
│  extractText()      │
└──────┬──────────────┘
       │ String (texto)
       ▼
┌─────────────────────┐
│  AiService          │
│  analyzeDocument()  │
└──────┬──────────────┘
       │ Analysis
       ▼
┌─────────────────────┐
│  JSON Response      │
└──────┬──────────────┘
       │
       ▼
┌─────────────────────┐
│  Component          │
│  Muestra resultados │
└─────────────────────┘
```

---

## 🔒 Seguridad

### Validaciones Implementadas

#### Frontend

1. **Tipo de archivo**: Solo PDFs
2. **Tamaño**: Máximo 10MB
3. **Validación visual**: Feedback inmediato

#### Backend

1. **Multer fileFilter**: Valida MIME type
2. **Límite de tamaño**: Configurable en .env
3. **Manejo de errores**: Try-catch en todos los endpoints
4. **CORS**: Solo orígenes permitidos

### Mejoras de Seguridad Futuras

- [ ] Rate limiting (express-rate-limit)
- [ ] Sanitización de nombres de archivo
- [ ] Validación de contenido PDF (magic bytes)
- [ ] Autenticación JWT
- [ ] HTTPS en producción

---

## ⚡ Performance

### Optimizaciones Actuales

#### Backend

1. **Memory Storage**: Multer guarda en RAM (más rápido que disco)
2. **Streaming**: pdf-parse procesa en chunks
3. **Async/Await**: Operaciones no bloqueantes

#### Frontend

1. **Lazy Loading**: Componentes cargados bajo demanda
2. **OnPush Change Detection**: Reduce ciclos de detección
3. **Standalone Components**: Bundle más pequeño

### Métricas Esperadas

- **Subida de archivo**: < 100ms
- **Extracción de texto**: 500ms - 2s (depende del PDF)
- **Análisis**: < 100ms
- **Total**: ~1-3 segundos para PDF típico

---

## 🧪 Testing (Futuro)

### Backend

```typescript
describe('AiService', () => {
  it('should classify CV correctly', () => {
    const text = 'Experience: 5 years. Education: MIT';
    const result = aiService.classifyDocument(text);
    expect(result).toBe('CV');
  });
});
```

### Frontend

```typescript
describe('PdfAnalyzerComponent', () => {
  it('should reject non-PDF files', () => {
    const file = new File([''], 'test.txt', { type: 'text/plain' });
    component.handleFile(file);
    expect(component.errorMessage).toBeTruthy();
  });
});
```

---

## 🚀 Escalabilidad

### Escenarios de Crecimiento

#### Escenario 1: Más Usuarios

**Solución**: Escalar horizontalmente

```
┌─────────┐     ┌─────────┐     ┌─────────┐
│ Node 1  │     │ Node 2  │     │ Node 3  │
└────┬────┘     └────┬────┘     └────┬────┘
     └────────────┬────────────────┘
                  │
           ┌──────▼──────┐
           │ Load Balancer│
           └─────────────┘
```

#### Escenario 2: Procesamiento Pesado

**Solución**: Queue + Workers

```
API → Redis Queue → Worker 1
                 → Worker 2
                 → Worker 3
```

#### Escenario 3: Múltiples Funcionalidades

**Solución**: Microservicios

```
┌──────────────┐
│   Gateway    │
└──────┬───────┘
       ├─→ PDF Service
       ├─→ AI Service
       ├─→ User Service
       └─→ Storage Service
```

---

## 📊 Monitoreo (Futuro)

### Métricas Clave

1. **Latencia**: Tiempo de respuesta del API
2. **Throughput**: Requests por segundo
3. **Error Rate**: Porcentaje de errores
4. **CPU/Memory**: Uso de recursos

### Herramientas Sugeridas

- **Logging**: Winston + ELK Stack
- **Monitoring**: Prometheus + Grafana
- **APM**: New Relic / Datadog
- **Error Tracking**: Sentry

---

## 🔄 CI/CD (Futuro)

### Pipeline Sugerido

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    - npm test
  
  build:
    - npm run build
  
  deploy:
    - Deploy to Heroku/AWS/Azure
```

---

## 📝 Conclusión

Esta arquitectura está diseñada para:

✅ **Mantenibilidad**: Código limpio y modular
✅ **Escalabilidad**: Fácil de escalar vertical y horizontalmente
✅ **Extensibilidad**: Fácil agregar nuevas funcionalidades
✅ **Testabilidad**: Componentes independientes y testeables
✅ **Performance**: Optimizado para respuestas rápidas

El proyecto es un excelente punto de partida que puede evolucionar según las necesidades del negocio.
