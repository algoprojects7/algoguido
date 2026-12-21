import { Injectable, BadRequestException } from '@nestjs/common';
import { put } from '@vercel/blob';

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

@Injectable()
export class UploadsService {
  async uploadFile(
    file: any,
    options?: { pdfOnly?: boolean }
  ): Promise<{ url: string; fileName: string; size: number; mimeType: string }> {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      throw new BadRequestException('File size exceeds the 5 MB limit');
    }

    const isPdf =
      file.mimetype === 'application/pdf' ||
      (typeof file.originalname === 'string' &&
        file.originalname.toLowerCase().endsWith('.pdf'));

    if (options?.pdfOnly && !isPdf) {
      throw new BadRequestException('Only PDF documents (.pdf) are allowed');
    }

    if (isPdf && Buffer.isBuffer(file.buffer)) {
      const header = file.buffer.subarray(0, 4).toString('ascii');
      if (header !== '%PDF') {
        throw new BadRequestException('Uploaded file is not a valid PDF document');
      }
    }

    try {
      const safeName = (file.originalname || 'document.pdf').replace(/[^a-zA-Z0-9._-]/g, '_');
      const blob = await put(`uploads/${Date.now()}-${safeName}`, file.buffer, {
        access: 'public',
        contentType: file.mimetype || 'application/pdf',
      });
      return {
        url: blob.url,
        fileName: file.originalname || safeName,
        size: file.size || 0,
        mimeType: file.mimetype || 'application/pdf',
      };
    } catch (error: any) {
      throw new BadRequestException(`Failed to upload file to Vercel Blob: ${error.message}`);
    }
  }
}
