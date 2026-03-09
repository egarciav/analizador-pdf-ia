import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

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

export interface AnalysisResponse {
  success: boolean;
  filename: string;
  size: number;
  analysis: DocumentAnalysis;
}

@Injectable({
  providedIn: 'root'
})
export class PdfAnalyzerService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  analyzePdf(file: File): Observable<AnalysisResponse> {
    const formData = new FormData();
    formData.append('pdf', file);

    return this.http.post<AnalysisResponse>(`${this.apiUrl}/analyze`, formData)
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Error al procesar el PDF';

    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else if (error.error?.message) {
      errorMessage = error.error.message;
    } else if (error.status === 0) {
      errorMessage = 'No se puede conectar al servidor. Verifica que el backend esté corriendo.';
    } else if (error.status === 400) {
      errorMessage = 'Archivo PDF inválido o solicitud incorrecta';
    } else if (error.status === 500) {
      errorMessage = 'Error del servidor al procesar el PDF';
    }

    console.error('API Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
