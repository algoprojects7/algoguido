import { Injectable, BadRequestException } from '@nestjs/common';
import { put } from '@vercel/blob';

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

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
      throw new BadRequestException('File size exceeds the 10 MB limit');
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

    const safeName = (file.originalname || 'document.pdf').replace(/[^a-zA-Z0-9._-]/g, '_');
    const mimeType = file.mimetype || (isPdf ? 'application/pdf' : 'application/octet-stream');

    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      // Fallback when Vercel Blob is not configured (e.g. local dev or unlinked project)
      const base64 = Buffer.isBuffer(file.buffer)
        ? file.buffer.toString('base64')
        : Buffer.from(file.buffer).toString('base64');
      return {
        url: `data:${mimeType};base64,${base64}`,
        fileName: file.originalname || safeName,
        size: file.size || 0,
        mimeType,
      };
    }

    try {
      const blob = await put(`uploads/${Date.now()}-${safeName}`, file.buffer, {
        access: 'public',
        contentType: mimeType,
      });
      return {
        url: blob.url,
        fileName: file.originalname || safeName,
        size: file.size || 0,
        mimeType,
      };
    } catch (error: any) {
      throw new BadRequestException(`Failed to upload file to Vercel Blob: ${error.message}`);
    }
  }
}
