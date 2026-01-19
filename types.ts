
export interface UserState {
  isSubscribed: boolean;
  email?: string;
  name?: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  videoUrl?: string;
  isPremium: boolean;
}

export interface ConsultationSlot {
  id: string;
  time: string;
  date: string;
  isAvailable: boolean;
}
