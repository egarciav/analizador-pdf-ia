import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PdfAnalyzerService, AnalysisResponse, DocumentAnalysis } from '../../services/pdf-analyzer.service';

@Component({
  selector: 'app-pdf-analyzer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pdf-analyzer.component.html',
  styleUrls: ['./pdf-analyzer.component.css']
})
export class PdfAnalyzerComponent {
  selectedFile: File | null = null;
  isAnalyzing: boolean = false;
  analysisResult: AnalysisResponse | null = null;
  errorMessage: string | null = null;
  dragOver: boolean = false;

  constructor(private pdfAnalyzerService: PdfAnalyzerService) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.handleFile(input.files[0]);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragOver = false;

    if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
      this.handleFile(event.dataTransfer.files[0]);
    }
  }

  private handleFile(file: File): void {
    if (file.type !== 'application/pdf') {
      this.errorMessage = 'Por favor selecciona un archivo PDF válido';
      this.selectedFile = null;
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      this.errorMessage = 'El archivo debe ser menor a 10MB';
      this.selectedFile = null;
      return;
    }

    this.selectedFile = file;
    this.errorMessage = null;
    this.analysisResult = null;
  }

  analyzePdf(): void {
    if (!this.selectedFile) {
      this.errorMessage = 'Por favor selecciona un archivo PDF primero';
      return;
    }

    this.isAnalyzing = true;
    this.errorMessage = null;
    this.analysisResult = null;

    this.pdfAnalyzerService.analyzePdf(this.selectedFile).subscribe({
      next: (response) => {
        this.analysisResult = response;
        this.isAnalyzing = false;
      },
      error: (error) => {
        this.errorMessage = error.message || 'Error al analizar el PDF';
        this.isAnalyzing = false;
      }
    });
  }

  reset(): void {
    this.selectedFile = null;
    this.analysisResult = null;
    this.errorMessage = null;
    this.isAnalyzing = false;
  }

  getDocumentTypeColor(type: string): string {
    const colors: { [key: string]: string } = {
      'CV': '#10b981',
      'Contract': '#3b82f6',
      'Invoice': '#f59e0b',
      'Report': '#8b5cf6',
      'General Document': '#6b7280'
    };
    return colors[type] || '#6b7280';
  }

  translateDocumentType(type: string): string {
    const translations: { [key: string]: string } = {
      'CV': 'Currículum',
      'Contract': 'Contrato',
      'Invoice': 'Factura',
      'Report': 'Reporte',
      'General Document': 'Documento General'
    };
    return translations[type] || type;
  }

  getConfidencePercentage(): number {
    return this.analysisResult ? Math.round(this.analysisResult.analysis.confidence * 100) : 0;
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }
}
