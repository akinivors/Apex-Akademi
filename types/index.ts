export interface Instructor {
  id: string;
  name: string;
  role: string;
  imagePath: string;
  instagramUrl: string;
  specialization?: string;
}

export type CourseType = "egitim" | "tur";

export interface Course {
  id: string;
  title: string;
  type: CourseType;
  description: string;
  features: string[];
  imagePath: string;
  badge?: string;
}

export type WhatsAppMessage = {
  phone: string;
  text: string;
};
