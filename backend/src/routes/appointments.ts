import { Router } from 'express';
import { firestore } from '../config/firebase';
import { authMiddleware } from '../middleware/auth';
import { z } from 'zod';

const router = Router();

const appointmentSchema = z.object({
  doctorName: z.string().min(3),
  patientNotes: z.string().optional(),
  requestedDate: z.string().min(10)
});

router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const data = appointmentSchema.parse(req.body);
    const appointment = {
      doctorName: data.doctorName,
      patientNotes: data.patientNotes || '',
      requestedDate: data.requestedDate,
      status: 'Pending',
      createdBy: req.user?.uid,
      createdAt: new Date().toISOString()
    };
    const ref = await firestore.collection('appointments').add(appointment);
    res.json({ id: ref.id, ...appointment });
  } catch (error) {
    next(error);
  }
});

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const snapshot = await firestore.collection('appointments').where('createdBy', '==', req.user?.uid).orderBy('createdAt', 'desc').get();
    const appointments = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(appointments);
  } catch (error) {
    next(error);
  }
});

export { router as appointmentsRouter };
