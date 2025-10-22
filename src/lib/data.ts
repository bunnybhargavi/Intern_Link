import type { Project, Application, User, Discussion } from './types';

// Mock database tables
const users: User[] = [
  {
    id: 'user_student_1',
    name: 'Alex Doe',
    email: 'alex.doe@university.edu',
    role: 'student',
    avatarUrl: 'https://i.pravatar.cc/150?u=alexdoe',
    projectsCompleted: 1,
    skills: ['React', 'Node.js', 'Firebase', 'Data Visualization']
  },
  {
    id: 'user_mentor_1',
    name: 'Jane Mentor',
    email: 'jane.mentor@innovations.com',
    role: 'mentor',
    avatarUrl: 'https://i.pravatar.cc/150?u=janementor',
    companyId: 'comp_1',
  },
  {
    id: 'user_student_2',
    name: 'Sam Ray',
    email: 'sam.ray@university.edu',
    role: 'student',
    avatarUrl: 'https://i.pravatar.cc/150?u=samray',
    projectsCompleted: 0,
    skills: ['Python', 'Machine Learning', 'Data Analysis']
  },
];

const projects: Project[] = [
  {
    id: 'proj_1',
    title: 'AI-Powered Personal Finance Advisor',
    company: 'FinTech Innovations',
    description:
      'Develop a mobile app that uses AI to provide personalized financial advice and budget tracking.',
    longDescription:
      'Join our team to build a cutting-edge personal finance application. You will be responsible for developing the core AI engine that analyzes user spending habits and provides actionable insights. This project involves machine learning, mobile app development, and UI/UX design. We are looking for students with a passion for technology and finance.',
    tags: ['AI', 'Mobile App', 'FinTech'],
    imageUrl: 'https://picsum.photos/seed/tech-startup/600/400',
    imageHint: 'technology office',
  },
  {
    id: 'proj_2',
    title: 'Data Visualization Dashboard for Climate Change',
    company: 'EcoData Inc.',
    description:
      'Create an interactive web dashboard to visualize global climate change data from various sources.',
    longDescription:
      'EcoData Inc. is looking for a talented student to build a powerful data visualization dashboard. This project aims to make complex climate data accessible to the public. You will work with large datasets, modern frontend frameworks like React, and data visualization libraries such as D3.js or Chart.js. Strong skills in data handling and frontend development are required.',
    tags: ['Data Science', 'Web Dev', 'React'],
    imageUrl: 'https://picsum.photos/seed/data-analytics/600/400',
    imageHint: 'data analytics',
  },
  {
    id: 'proj_3',
    title: 'E-commerce Platform for Local Artisans',
    company: 'Crafty Connect',
    description:
      'Build a full-stack e-commerce website to help local artisans sell their products online.',
    longDescription:
      'Help empower local creators by building a beautiful and functional e-commerce platform. This is a full-stack project where you will handle everything from database design and backend APIs to the frontend user experience. You will gain experience with payment gateway integration, user authentication, and deploying a web application at scale.',
    tags: ['E-commerce', 'Full-stack', 'Node.js'],
    imageUrl: 'https://picsum.photos/seed/mobile-app/600/400',
    imageHint: 'mobile app',
  },
  {
    id: 'proj_4',
    title: 'Gamified Language Learning App',
    company: 'LingoQuest',
    description:
      'Design and develop a mobile app that makes learning new languages fun through gamification.',
    longDescription:
      'LingoQuest is on a mission to revolutionize language education. We are seeking a creative developer to build our core mobile experience. You will design engaging mini-games, implement a points and rewards system, and create a user-friendly interface. Experience with mobile development (React Native or native) and a keen eye for UX are highly desirable.',
    tags: ['Mobile App', 'Gamification', 'UX Design'],
    imageUrl: 'https://picsum.photos/seed/ux-design/600/400',
    imageHint: 'design wireframe',
  },
  {
    id: 'proj_5',
    title: 'IoT Smart Home Automation System',
    company: 'FutureHome',
    description:
      'Develop the cloud backend and firmware for an IoT-based smart home automation system.',
    longDescription:
      'Step into the future with our smart home project. You will work on the brain of our system, developing the cloud platform that connects and controls various IoT devices. This involves backend development, working with IoT protocols like MQTT, and ensuring the system is secure and scalable. This is a great opportunity for students interested in IoT and cloud computing.',
    tags: ['IoT', 'Cloud', 'Backend'],
    imageUrl: 'https://picsum.photos/seed/cloud-platform/600/400',
    imageHint: 'cloud infrastructure',
  },
  {
    id: 'proj_6',
    title: 'Autonomous Drone Delivery Simulation',
    company: 'AeroLogistics',
    description:
      'Create a simulation environment to test and optimize routes for an autonomous drone delivery fleet.',
    longDescription:
      'Join AeroLogistics in pioneering the future of delivery. Your task is to build a high-fidelity simulation environment to train our drone AI. This project involves 3D graphics, physics simulation, and pathfinding algorithms. If you have a passion for robotics, AI, and complex problem-solving, this project is for you.',
    tags: ['AI', 'Robotics', 'Simulation'],
    imageUrl: 'https://picsum.photos/seed/robotics-ai/600/400',
    imageHint: 'robotics drone',
  },
];

let applications: Application[] = [
  {
    id: 'app_1',
    projectId: 'proj_2',
    studentId: 'user_student_1',
    status: 'pending',
    appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'app_2',
    projectId: 'proj_3',
    studentId: 'user_student_1',
    status: 'accepted',
    appliedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'app_3',
    projectId: 'proj_5',
    studentId: 'user_student_1',
    status: 'completed',
    appliedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    submissionLink: 'https://github.com/alexdoe/smarthome-project',
    githubRepo: 'https://github.com/alexdoe/smarthome-project',
    mentorFeedback: 'Excellent work, Alex. The project was well-structured, the code was clean, and the final result exceeded our expectations. Your documentation was particularly impressive. Great job!',
    mentorRating: 5,
    certificateURL: '/certs/cert_app_3.pdf'
  },
  {
    id: 'app_4',
    projectId: 'proj_6',
    studentId: 'user_student_1',
    status: 'rejected',
    appliedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'app_5',
    projectId: 'proj_1',
    studentId: 'user_student_1',
    status: 'submitted',
    appliedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    isGroupApplication: true,
    teamMembers: ['user_student_1', 'user_student_2'],
    githubRepo: 'https://github.com/team-awesome/ai-finance-advisor',
    submissionLink: 'https://github.com/team-awesome/ai-finance-advisor'
  }
];

let discussions: Discussion[] = [
    {
        id: 'disc_1',
        projectId: 'proj_1',
        studentUid: 'user_student_2',
        threadTitle: 'Feature Idea: Add crypto tracking',
        initialComment: 'It would be great if we could also track cryptocurrency investments in addition to stocks. What does everyone think?',
        status: 'Open',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 'disc_2',
        projectId: 'proj_1',
        studentUid: 'user_mentor_1',
        threadTitle: 'UI Feedback for the dashboard',
        initialComment: 'The dashboard looks good, but the font size for the chart labels is a bit small. Could we increase it for better readability?',
        status: 'Completed',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    }
];

// Data access functions
// In a real app, these would be async and fetch from a database.

export const getProjects = async (): Promise<Project[]> => {
  return Promise.resolve(projects);
};

export const getProjectsByCompany = async (companyName: string): Promise<Project[]> => {
  return Promise.resolve(projects.filter(p => p.company === companyName));
};


export const getProjectById = async (
  id: string
): Promise<Project | undefined> => {
  return Promise.resolve(projects.find((p) => p.id === id));
};

export const getUserById = async (id: string): Promise<User | undefined> => {
    return Promise.resolve(users.find(u => u.id === id));
}

export const getCurrentUser = async (): Promise<User> => {
  // To test different roles, you can change the index here
  // 0: Alex Doe (student)
  // 1: Jane Mentor (mentor)
  return Promise.resolve(users[0]);
};

export const getApplicationById = async (
  applicationId: string
): Promise<Application | undefined> => {
  return Promise.resolve(applications.find((a) => a.id === applicationId));
};

export const getApplicationWithProject = async (
  applicationId: string
): Promise<(Application & { project?: Project }) | undefined> => {
    const application = await getApplicationById(applicationId);
    if (!application) return undefined;
    const project = await getProjectById(application.projectId);
    return { ...application, project };
}


export const getApplicationForProject = async (
  projectId: string,
  studentId: string
): Promise<Application | undefined> => {
  return Promise.resolve(
    applications.find(
      (a) => a.projectId === projectId && a.studentId === studentId
    )
  );
};

export const getApplicationsForProject = async (projectId: string): Promise<Application[]> => {
    return Promise.resolve(applications.filter(a => a.projectId === projectId));
}

export const getApplicationsByStudentId = async (studentId: string): Promise<Application[]> => {
    return Promise.resolve(applications.filter(a => a.studentId === studentId));
}

export const getDiscussionsForProject = async (projectId: string): Promise<Discussion[]> => {
    const projectDiscussions = discussions.filter(d => d.projectId === projectId);
    // Add user data to discussions
    const discussionsWithAuthors = await Promise.all(
        projectDiscussions.map(async discussion => {
            const author = await getUserById(discussion.studentUid);
            return {...discussion, author };
        })
    );
    return discussionsWithAuthors;
}

export const createApplication = (projectId: string, studentId: string): Application => {
    const newApplication: Application = {
        id: `app_${applications.length + 1}`,
        projectId,
        studentId,
        status: 'pending',
        appliedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    applications.push(newApplication);
    console.log('Current applications:', applications);
    return newApplication;
}

export const updateApplication = (applicationId: string, submissionLink: string): Application | undefined => {
    const appIndex = applications.findIndex(a => a.id === applicationId);
    if (appIndex !== -1) {
        applications[appIndex] = {
            ...applications[appIndex],
            submissionLink,
            status: 'submitted', // Changed from 'completed' to 'submitted'
            updatedAt: new Date().toISOString(),
            githubRepo: submissionLink, // Assuming submission link is the repo
        };
        console.log('Current applications:', applications);
        return applications[appIndex];
    }
    return undefined;
}
