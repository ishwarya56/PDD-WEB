import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/navbar';

export const metadata: Metadata = {
  title: 'MediBridge Triage',
  description: 'AI-powered symptom triage, medical record management, and doctor discovery.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-background text-text">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
