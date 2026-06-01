import { Router } from 'express';
import { firestore } from '../config/firebase';
import { authMiddleware } from '../middleware/auth';
import { z } from 'zod';

const router = Router();

const reminderSchema = z.object({
  medicineName: z.string().min(2),
  dosage: z.string().min(1),
  frequency: z.string().min(1),
  duration: z.string().min(1)
});

router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const data = reminderSchema.parse(req.body);
    const reminder = {
      medicineName: data.medicineName,
      dosage: data.dosage,
      frequency: data.frequency,
      duration: data.duration,
      createdBy: req.user?.uid,
      status: 'Active',
      createdAt: new Date().toISOString()
    };
    const ref = await firestore.collection('reminders').add(reminder);
    res.json({ id: ref.id, ...reminder });
  } catch (error) {
    next(error);
  }
});

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const snapshot = await firestore.collection('reminders').where('createdBy', '==', req.user?.uid).orderBy('createdAt', 'desc').get();
    const reminders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(reminders);
  } catch (error) {
    next(error);
  }
});

export { router as remindersRouter };
