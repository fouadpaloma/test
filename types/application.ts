export interface Application {
  id: string;
  jobSlug: string;
  jobTitle: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  linkedin: string;
  resumeName: string;
  resumeData?: string;
  message?: string;
  submittedAt: string;
}
