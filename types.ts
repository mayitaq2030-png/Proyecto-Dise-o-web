
export enum AppTab {
  HOME = 'inicio',
  ABOUT = 'nosotros',
  SERVICES = 'servicios',
  TEAM = 'equipo',
  CONTACT = 'contacto'
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  image: string;
}

export interface Specialist {
  id: string;
  name: string;
  role: string;
  description: string;
  experience: number;
  specialty: string;
  image: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  date: string;
  type: string;
  image: string;
}
