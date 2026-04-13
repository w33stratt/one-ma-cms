export class DocumentHelper {
  static toggleDocumentActions(elId: string): void {
    const slideUpEl = document.getElementById(elId);
    if (slideUpEl) {
      slideUpEl.classList.toggle('show');
      this.toggleModalOpenClass();
    }
  }

  private static toggleModalOpenClass(): void {
    document.body.classList.toggle('modal-open');
  }

  static viewFile(file: string, fileName: string): void {
    const fileWindow = window.open();
    if (!fileWindow) return;

    const meta = file.split(',')[0];
    const fileType = meta.split(/[:;]/)[1] ?? 'application/octet-stream';

    const pdfSetting =
      fileType === 'application/pdf'
        ? `width="100%" style="width:-webkit-fill-available;height:-webkit-fill-available"`
        : '';

    fileWindow.document.write(`
      <title>${fileName}</title>
      <body style="overflow: auto; margin: 0">
        <object ${pdfSetting}
          type="${fileType}"
          data="${encodeURI(file)}">
        </object>
      </body>
    `);
  }

  static async getFileType(file: File): Promise<'image' | 'pdf' | 'other'> {
    const images = ['image/jpg', 'image/jpeg', 'image/png'];
    const pdf = ['application/pdf'];
    if (images.includes(file.type)) {
      return 'image';
    } else if (pdf.includes(file.type)) {
      return 'pdf';
    }
    return 'other';
  }

  static async getBase64Type(file: string): Promise<'image' | 'tiff' | 'pdf' | 'other'> {
    const type = file.split(';')[0].split(':')[1];
    const imageTypes = ['image/jpg', 'image/jpeg', 'image/png'];
    const tiff = ['image/tiff'];
    const pdf = ['application/pdf'];

    if (imageTypes.includes(type)) {
      return 'image';
    } else if (tiff.includes(type)) {
      return 'tiff';
    } else if (pdf.includes(type)) {
      return 'pdf';
    }
    return 'other';
  }

  static async fileToBase64(file: File): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  }
}
