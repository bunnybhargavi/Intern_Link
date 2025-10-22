export type Project = {
  id: string;
  title: string;
  company: string;
  description: string;
  longDescription: string;
  tags: string[];
  imageUrl: string;
  imageHint: string;
};

export type ApplicationStatus = 'pending' | 'accepted' | 'rejected' | 'completed';

export type Application = {
  id: string;
  projectId: string;
  studentId: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
  submissionLink?: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'company';
  avatarUrl: string;
};
