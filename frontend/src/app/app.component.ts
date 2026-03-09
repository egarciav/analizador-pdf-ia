import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PdfAnalyzerComponent } from './components/pdf-analyzer/pdf-analyzer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PdfAnalyzerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AI PDF Analyzer';
}
