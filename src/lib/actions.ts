'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createApplication, updateApplication, getApplicationForProject } from './data';

export async function applyToProject(projectId: string, studentId: string) {
  try {
    // In a real app, you would add a new document to the 'applications' collection in Firestore.
    // For this mock, we are directly calling a function that mutates an in-memory array.
    createApplication(projectId, studentId);
    
    revalidatePath(`/projects/${projectId}`);
    return { success: true, message: 'Applied successfully!' };
  } catch (error) {
    return { success: false, message: 'Failed to apply.' };
  }
}

const SubmissionSchema = z.object({
  submissionLink: z.string().url({ message: 'Please enter a valid URL.' }),
});

export async function submitWork(
  projectId: string,
  applicationId: string,
  prevState: any,
  formData: FormData
) {
  try {
    const validatedFields = SubmissionSchema.safeParse({
      submissionLink: formData.get('submissionLink'),
    });

    if (!validatedFields.success) {
      return {
        success: false,
        message: 'Invalid submission link.',
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }
    
    // In a real app, you'd update the application document in Firestore.
    // For this mock, we are directly calling a function that mutates an in-memory array.
    updateApplication(applicationId, validatedFields.data.submissionLink);
    
    revalidatePath(`/projects/${projectId}`);
    return { success: true, message: 'Work submitted successfully!' };
  } catch (error) {
    return { success: false, message: 'Failed to submit work.' };
  }
}
