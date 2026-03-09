import { Router, Request, Response } from 'express';
import multer from 'multer';
import { PdfService } from '../services/pdf.service';
import { AiService } from '../services/ai.service';

const router = Router();

const storage = multer.memoryStorage();

const upload = multer({
  storage: storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760')
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos PDF'));
    }
  }
});

router.post('/analyze', upload.single('pdf'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'No se subió ningún archivo',
        message: 'Por favor sube un archivo PDF'
      });
    }

    console.log(`Processing PDF: ${req.file.originalname} (${req.file.size} bytes)`);

    const pdfService = new PdfService();
    const text = await pdfService.extractText(req.file.buffer);

    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        error: 'PDF vacío',
        message: 'El PDF parece estar vacío o no contiene texto extraíble'
      });
    }

    console.log(`Text extracted: ${text.length} characters`);

    const aiService = new AiService();
    const analysis = await aiService.analyzeDocument(text);

    console.log(`Analysis complete - Type: ${analysis.type}, Confidence: ${analysis.confidence}`);

    res.status(200).json({
      success: true,
      filename: req.file.originalname,
      size: req.file.size,
      analysis: analysis
    });

  } catch (error) {
    console.error('Error processing PDF:', error);
    res.status(500).json({
      error: 'Error al procesar',
      message: error instanceof Error ? error.message : 'Ocurrió un error desconocido'
    });
  }
});

router.get('/test', (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Analyze route is working',
    endpoints: {
      analyze: 'POST /api/analyze - Upload and analyze a PDF file'
    }
  });
});

export default router;
