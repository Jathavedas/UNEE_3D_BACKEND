import { Injectable } from '@nestjs/common';
import { v2 as cloudinary, UploadApiResponse, UploadApiErrorResponse } from 'cloudinary';
import * as streamifier from 'streamifier';

@Injectable()
export class CloudinaryService {
  constructor() {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'test_cloud_name',
      api_key: process.env.CLOUDINARY_API_KEY || 'test_api_key',
      api_secret: process.env.CLOUDINARY_API_SECRET || 'test_api_secret',
    });
  }

  async uploadFile(file: Express.Multer.File, resourceType: 'image' | 'raw' = 'image'): Promise<UploadApiResponse | UploadApiErrorResponse> {
    return new Promise((resolve, reject) => {
      const options: any = { resource_type: resourceType, folder: 'unee3d' };
      
      if (resourceType === 'raw' && file.originalname) {
        const ext = file.originalname.split('.').pop();
        const randomString = Math.random().toString(36).substring(2, 15);
        options.public_id = `model_${randomString}.${ext}`;
      }

      const uploadStream = cloudinary.uploader.upload_stream(
        options,
        (error, result) => {
          if (error) return reject(error);
          if (result) resolve(result);
          else reject(new Error('Upload failed with no result'));
        },
      );
      streamifier.createReadStream(file.buffer).pipe(uploadStream);
    });
  }
}
