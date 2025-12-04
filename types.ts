export interface Reciter {
  id: number;
  name: string;
  origin: string;
  image: string;
  description: string;
}

export interface ScheduleItem {
  time: string;
  activity: string;
  description?: string;
  icon?: 'mic' | 'prayer' | 'speech' | 'food';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface RegistrationForm {
  name: string;
  email: string;
  whatsapp: string;
  attendees: number;
}