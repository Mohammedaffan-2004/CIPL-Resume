// Cross-cutting Infrastructure Service: File & Resume Storage Adapter
export class StorageService {
  async saveFile(fileBuffer: Buffer, fileName: string): Promise<string> {
    // Local / Cloud Storage saving interface placeholder
    return `/uploads/${fileName}`;
  }
}
