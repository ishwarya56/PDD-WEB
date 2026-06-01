import fetch from 'node-fetch';

export async function generateTriageAnalysis(description: string) {
  const prompt = `Analyze the following patient symptom input and return a JSON object with symptoms, possible_concerns, urgency_level, recommended_action, doctor_speciality. Input: ${description}`;
  const openAiKey = process.env.OPENAI_API_KEY;

  if (!openAiKey) {
    return {
      symptoms: ['chest pain', 'shortness of breath'],
      possible_concerns: ['Angina', 'Acute stress reaction'],
      urgency_level: 'High',
      recommended_action: 'Seek immediate medical evaluation and contact emergency services if symptoms worsen.',
      doctor_speciality: 'Cardiologist'
    };
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${openAiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 400,
      temperature: 0.5
    })
  });

  const data = await response.json();
  const output = data?.choices?.[0]?.message?.content || '';

  try {
    const parsed = JSON.parse(output);
    return parsed;
  } catch {
    return {
      symptoms: ['chest pain', 'shortness of breath'],
      possible_concerns: ['Angina', 'Acute stress reaction'],
      urgency_level: 'High',
      recommended_action: 'Seek immediate medical evaluation and contact emergency services if symptoms worsen.',
      doctor_speciality: 'Cardiologist'
    };
  }
}
