import { Router } from 'express';
import { firestore, storage } from '../config/firebase';
import { authMiddleware } from '../middleware/auth';
import { z } from 'zod';

const router = Router();

const uploadSchema = z.object({
  title: z.string().min(3),
  category: z.string().min(3),
  url: z.string().url()
});

router.post('/upload', authMiddleware, async (req, res, next) => {
  try {
    const data = uploadSchema.parse(req.body);
    const report = {
      title: data.title,
      category: data.category,
      downloadUrl: data.url,
      uploadedBy: req.user?.uid,
      createdAt: new Date().toISOString()
    };
    const ref = await firestore.collection('reports').add(report);
    res.json({ id: ref.id, ...report });
  } catch (error) {
    next(error);
  }
});

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const snapshot = await firestore.collection('reports').where('uploadedBy', '==', req.user?.uid).orderBy('createdAt', 'desc').get();
    const reports = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(reports);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    const id = req.params.id;
    await firestore.collection('reports').doc(id).delete();
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

export { router as reportsRouter };
