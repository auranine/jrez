export interface ContactInfo {
  location: string;
  email: string;
  phone: string;
  linkedin?: string;
}

export interface BulletGroup {
  heading?: string;
  bullets: string[];
}

export interface Experience {
  dates: string;
  title: string;
  company: string;
  groups: BulletGroup[];
  tech?: string;
}

export interface Education {
  credential: string;
  institution: string;
  note?: string;
}

export interface Resume {
  name: string;
  title: string;
  contact: ContactInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  additionalInfo?: string;
}
