import pdf from 'pdf-parse';

export class PdfService {
  async extractText(buffer: Buffer): Promise<string> {
    try {
      const data = await pdf(buffer);
      
      const text = data.text;
      
      const cleanedText = text
        .replace(/\s+/g, ' ')
        .replace(/\n+/g, '\n')
        .trim();
      
      return cleanedText;
    } catch (error) {
      throw new Error(`Failed to extract text from PDF: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  getMetadata(buffer: Buffer): Promise<any> {
    return pdf(buffer).then(data => ({
      pages: data.numpages,
      info: data.info,
      metadata: data.metadata,
      version: data.version
    }));
  }
}
