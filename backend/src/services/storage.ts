import { storage } from '../config/firebase';

export async function getReportDownloadUrl(reportPath: string) {
  const bucket = storage.bucket();
  const file = bucket.file(reportPath);
  const [url] = await file.getSignedUrl({
    action: 'read',
    expires: Date.now() + 1000 * 60 * 60
  });
  return url;
}
