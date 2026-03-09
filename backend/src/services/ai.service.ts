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

export class AiService {
  async analyzeDocument(text: string): Promise<DocumentAnalysis> {
    const type = this.classifyDocument(text);
    const keywords = this.extractKeywords(text);
    const summary = this.generateSummary(text, type);
    const metadata = this.generateMetadata(text);

    return {
      type,
      summary,
      keywords,
      confidence: this.calculateConfidence(text, type),
      metadata
    };
  }

  private classifyDocument(text: string): DocumentAnalysis['type'] {
    const lowerText = text.toLowerCase();

    const cvKeywords = ['experience', 'education', 'skills', 'resume', 'curriculum', 'cv', 'work history', 'employment', 'qualification', 'degree', 'university', 'college'];
    const contractKeywords = ['agreement', 'contract', 'party', 'parties', 'terms and conditions', 'hereby', 'whereas', 'clause', 'obligation', 'liability', 'termination'];
    const invoiceKeywords = ['invoice', 'bill', 'payment', 'amount due', 'total', 'subtotal', 'tax', 'due date', 'invoice number', 'billing'];
    const reportKeywords = ['executive summary', 'introduction', 'methodology', 'findings', 'conclusion', 'analysis', 'results', 'recommendations', 'abstract'];

    const cvScore = this.calculateKeywordScore(lowerText, cvKeywords);
    const contractScore = this.calculateKeywordScore(lowerText, contractKeywords);
    const invoiceScore = this.calculateKeywordScore(lowerText, invoiceKeywords);
    const reportScore = this.calculateKeywordScore(lowerText, reportKeywords);

    const scores = [
      { type: 'CV' as const, score: cvScore },
      { type: 'Contract' as const, score: contractScore },
      { type: 'Invoice' as const, score: invoiceScore },
      { type: 'Report' as const, score: reportScore }
    ];

    const maxScore = Math.max(...scores.map(s => s.score));

    if (maxScore < 2) {
      return 'General Document';
    }

    const winner = scores.find(s => s.score === maxScore);
    return winner ? winner.type : 'General Document';
  }

  private calculateKeywordScore(text: string, keywords: string[]): number {
    return keywords.reduce((score, keyword) => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      const matches = text.match(regex);
      return score + (matches ? matches.length : 0);
    }, 0);
  }

  private extractKeywords(text: string): string[] {
    const words = text
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .split(/\s+/)
      .filter(word => word.length > 3);

    const stopWords = new Set([
      'this', 'that', 'with', 'from', 'have', 'been', 'were', 'will',
      'would', 'could', 'should', 'about', 'which', 'their', 'there',
      'when', 'where', 'what', 'who', 'how', 'why', 'some', 'such',
      'into', 'than', 'then', 'them', 'these', 'those', 'very', 'just',
      'only', 'over', 'also', 'more', 'most', 'much', 'many', 'other'
    ]);

    const wordFrequency = new Map<string, number>();
    
    words.forEach(word => {
      if (!stopWords.has(word)) {
        wordFrequency.set(word, (wordFrequency.get(word) || 0) + 1);
      }
    });

    const sortedWords = Array.from(wordFrequency.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(entry => entry[0]);

    return sortedWords;
  }

  private generateSummary(text: string, type: DocumentAnalysis['type']): string {
    const sentences = text
      .split(/[.!?]+/)
      .map(s => s.trim())
      .filter(s => s.length > 20);

    if (sentences.length === 0) {
      return 'Unable to generate summary - document text is too short.';
    }

    const firstSentence = sentences[0];
    const middleSentence = sentences[Math.floor(sentences.length / 2)];
    
    let summary = '';

    switch (type) {
      case 'CV':
        summary = `${firstSentence}. Contains professional background and qualifications.`;
        break;
      case 'Contract':
        summary = `${firstSentence}. Legal agreement outlining terms between parties.`;
        break;
      case 'Invoice':
        summary = `${firstSentence}. Financial document with payment details.`;
        break;
      case 'Report':
        summary = `${firstSentence}. ${sentences.length > 1 ? middleSentence : ''}`;
        break;
      default:
        summary = sentences.length > 1 ? `${firstSentence}. ${middleSentence}` : firstSentence;
    }

    return summary.length > 300 ? summary.substring(0, 297) + '...' : summary;
  }

  private calculateConfidence(text: string, type: DocumentAnalysis['type']): number {
    if (type === 'General Document') {
      return 0.5;
    }

    const textLength = text.length;
    
    let baseConfidence = 0.7;
    
    if (textLength > 1000) {
      baseConfidence += 0.1;
    }
    if (textLength > 5000) {
      baseConfidence += 0.1;
    }

    return Math.min(baseConfidence, 0.95);
  }

  private generateMetadata(text: string): DocumentAnalysis['metadata'] {
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const wordCount = words.length;
    const characterCount = text.length;
    const estimatedReadingTime = Math.ceil(wordCount / 200);

    return {
      wordCount,
      characterCount,
      estimatedReadingTime
    };
  }
}
