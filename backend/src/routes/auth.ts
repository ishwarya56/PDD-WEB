import { Router } from 'express';
import fetch from 'node-fetch';
import jwt from 'jsonwebtoken';
import { auth as firebaseAuth, firestore } from '../config/firebase';
import { z } from 'zod';

const router = Router();

const registerSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  phoneNumber: z.string().min(8),
  preferredLanguage: z.string().optional()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

router.post('/register', async (req, res, next) => {
  try {
    const data = registerSchema.parse(req.body);
    const userRecord = await firebaseAuth.createUser({
      email: data.email,
      password: data.password,
      displayName: data.fullName,
      phoneNumber: data.phoneNumber
    });

    await firestore.collection('users').doc(userRecord.uid).set({
      fullName: data.fullName,
      email: data.email,
      phoneNumber: data.phoneNumber,
      preferredLanguage: data.preferredLanguage || 'English',
      role: 'patient',
      createdAt: new Date().toISOString()
    });

    const token = jwt.sign({ uid: userRecord.uid, role: 'patient' }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.json({ token, user: { uid: userRecord.uid, email: data.email, fullName: data.fullName } });
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);
    const apiKey = process.env.FIREBASE_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ message: 'Firebase API key is not configured.' });
    }

    const authResponse = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: data.email, password: data.password, returnSecureToken: true })
    });

    const authData = await authResponse.json();
    if (!authResponse.ok) {
      return res.status(401).json({ message: authData.error?.message || 'Invalid credentials' });
    }

    const userRecord = await firestore.collection('users').doc(authData.localId).get();
    const storedUser = userRecord.exists ? userRecord.data() : { fullName: 'Patient', role: 'patient' };
    const token = jwt.sign({ uid: authData.localId, role: storedUser?.role || 'patient' }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });

    res.json({ token, user: { uid: authData.localId, email: data.email, fullName: storedUser?.fullName || 'Patient' } });
  } catch (error) {
    next(error);
  }
});

export { router as authRouter };
