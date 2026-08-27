export interface HRUser {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'RECRUITER' | 'INTERVIEWER';
}
