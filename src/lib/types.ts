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

export type ApplicationStatus = 'pending' | 'accepted' | 'rejected' | 'completed' | 'submitted';

export type Application = {
  id: string;
  projectId: string;
  studentId: string; // This could be the team lead
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
  submissionLink?: string;
  isGroupApplication?: boolean;
  teamMembers?: string[]; // array of studentIds
  githubRepo?: string;
  mentorFeedback?: string;
  mentorRating?: number;
  certificateURL?: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'company' | 'mentor';
  avatarUrl: string;
  companyId?: string; // for mentors/company accounts
  projectsCompleted?: number;
  skills?: string[];
};

export type Discussion = {
  id: string;
  projectId: string;
  studentUid: string;
  threadTitle: string;
  initialComment: string;
  status: 'Open' | 'Completed';
  createdAt: string;
  author?: User; // Added for convenience
};
