import { Router } from 'express';

const router = Router();

const doctors = [
  { id: 'doc-1', name: 'Dr. Priya Mehta', specialty: 'Cardiologist', rating: 4.8, location: 'Mumbai', availability: 'Available now' },
  { id: 'doc-2', name: 'Dr. Arun Shah', specialty: 'General Physician', rating: 4.6, location: 'Pune', availability: 'Open today' },
  { id: 'doc-3', name: 'Dr. Kavita Rao', specialty: 'Neurologist', rating: 4.9, location: 'Bangalore', availability: 'Next slot 10 AM' }
];

router.get('/', (req, res) => {
  res.json(doctors);
});

export { router as doctorsRouter };
