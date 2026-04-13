import { Injectable } from '@angular/core';
import { DOC_ORIENTATION, NgxImageCompressService } from 'ngx-image-compress';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  constructor(
    private readonly imageCompress: NgxImageCompressService,
    private readonly toast: ToastrService
  ) { }

  async compress(
    file: string,
    maxSize = 1,
    ratio = 100,
    quality = 80,
    attempt = 0
  ): Promise<string> {
    const MAX_SIZE_MB = maxSize;
    const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

    const MIN_SIZE_KB = 200;
    const MIN_SIZE_BYTES = MIN_SIZE_KB * 1024;

    const orientation: DOC_ORIENTATION = 1;
    const FILE_SIZE_BYTES = this.imageCompress.byteCount(file);

    const MAX_ATTEMPTS = 10;

    if (FILE_SIZE_BYTES <= MAX_SIZE_BYTES) {
      return file;
    } else if (attempt === 0) {
      this.toast.info(`Memperkecil file...`);
    }

    return this.imageCompress
      .compressFile(file, orientation, ratio, quality)
      .then(
        async (result: string): Promise<string> => {
          if (attempt >= MAX_ATTEMPTS) {
            return result;
          }
          const COMPRESSED_SIZE = this.imageCompress.byteCount(result);

          if (COMPRESSED_SIZE >= MAX_SIZE_BYTES) {
            // recompress: turunkan ratio
            return this.compress(result, maxSize, ratio * 0.75, quality, attempt + 1);
          } else if (COMPRESSED_SIZE < MIN_SIZE_BYTES) {
            if (ratio === 100 && quality === 100) {
              return result;
            } else {
              const newRatio = Math.min(ratio * 1.1, 100);
              const newQuality = Math.min(quality + 10, 100);
              return this.compress(file, maxSize, newRatio, newQuality, attempt + 1);
            }
          } else {
            return result;
          }
        },
        (error: any): string => {
          console.error('Gagal memperkecil file', error);
          return file;
        }
      );
  }

}
