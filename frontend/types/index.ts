export type SymptomAnalysis = {
  symptoms: string[];
  possible_concerns: string[];
  urgency_level: 'Low' | 'Medium' | 'High' | 'Emergency';
  recommended_action: string;
  doctor_speciality: string;
};

export type HealthReport = {
  id: string;
  title: string;
  category: string;
  uploadedAt: string;
  downloadUrl: string;
};
