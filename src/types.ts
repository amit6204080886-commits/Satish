export interface SchoolConfig {
  name: string;
  shortName: string;
  motto: string;
  subMotto: string;
  affiliationNo: string;
  schoolCode: string;
  board: string;
  city: string;
  state: string;
  country: string;
  pinCode: string;
  fullAddress: string;
  landmark: string;
  primaryPhone: string;
  secondaryPhone: string;
  tollFree: string;
  primaryEmail: string;
  admissionsEmail: string;
  principalEmail: string;
  principalName: string;
  directorName: string;
  establishedYear: string;
  campusArea: string;
  studentTeacherRatio: string;
  currentAcademicSession: string;
  schoolTimingsSummer: string;
  schoolTimingsWinter: string;
  officeHours: string;
}

export type NoticeCategory = 'all' | 'academic' | 'examination' | 'admission' | 'holiday' | 'circular';

export interface NoticeItem {
  id: string;
  title: string;
  category: 'academic' | 'examination' | 'admission' | 'holiday' | 'circular';
  date: string;
  isNew: boolean;
  isPinned?: boolean;
  summary: string;
  content: string;
  pdfTitle?: string;
  fileSize?: string;
  targetAudience?: string;
}

export interface LeadershipMessage {
  role: 'Principal' | 'Director';
  name: string;
  designation: string;
  qualifications: string;
  image: string;
  quote: string;
  shortExcerpt: string;
  fullMessage: string[];
  signatureText: string;
}

export interface WhyChoosePillar {
  id: string;
  title: string;
  badge: string;
  description: string;
  icon: string;
  bulletPoints: string[];
  statNumber: string;
  statLabel: string;
}

export interface AcademicWing {
  id: string;
  title: string;
  subtitle: string;
  grades: string;
  ageGroup: string;
  description: string;
  curriculumFocus: string[];
  keyHighlights: string[];
  timings: string;
  image: string;
}

export interface SchoolFacility {
  id: string;
  name: string;
  tagline: string;
  category: 'academic' | 'technology' | 'sports' | 'wellness' | 'arts';
  description: string;
  features: string[];
  specifications: string;
  image: string;
  icon: string;
}

export interface HouseSystem {
  id: string;
  name: string;
  colorName: string;
  accentBg: string;
  textColor: string;
  motto: string;
  virtue: string;
  emblemSymbol: string;
  description: string;
}

export interface SchoolClub {
  id: string;
  name: string;
  category: string;
  description: string;
  activities: string[];
  icon: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  category: 'cultural' | 'sports' | 'academic' | 'national' | 'competition';
  dateStr: string;
  day: string;
  month: string;
  year: string;
  time: string;
  venue: string;
  description: string;
  image: string;
  status: 'upcoming' | 'recent' | 'annual';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'campus' | 'academics' | 'sports' | 'cultural' | 'labs';
  image: string;
  caption: string;
  date: string;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  role: 'Parent' | 'Alumni' | 'Student';
  detail: string;
  rating: number;
  avatar: string;
  quote: string;
  story: string;
}

export interface DisclosureSection {
  id: string;
  title: string;
  icon: string;
  entries: {
    sNo: number;
    title: string;
    details: string;
    isDocLink?: boolean;
    docCode?: string;
  }[];
}

export interface AdmissionStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  documentsNeeded: string[];
}

export interface EnquiryFormState {
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  grade: string;
  academicYear: string;
  currentSchool: string;
  city: string;
  message: string;
}
