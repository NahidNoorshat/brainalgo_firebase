'use server';

import { z } from 'zod';
import { personalizeContent } from '@/ai/flows/personalize-content';
import { SERVICES, PROJECTS } from './data';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  service: z.string().optional(),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export type ContactFormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    service?: string[];
    message?: string[];
  };
  success: boolean;
};

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    service: formData.get('service'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please correct the errors below.',
      errors: validatedFields.error.flatten().fieldErrors,
      success: false,
    };
  }

  // Simulate sending data to a CRM
  console.log('New lead submitted:', validatedFields.data);

  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    message: 'Thank you for your message! We will get back to you shortly.',
    success: true,
  };
}


export async function getPersonalizedContent(interest: string) {
  try {
    const availableServices = SERVICES.map(s => s.title);
    const availableCaseStudies = PROJECTS.map(p => `${p.title} (${p.service})`);

    const recommendations = await personalizeContent({
      userBehavior: `User has shown a strong interest in ${interest}. They are looking for a reliable partner to help them with their digital presence.`,
      availableServices,
      availableCaseStudies,
    });
    
    return { success: true, data: recommendations };

  } catch (error) {
    console.error("AI personalization failed:", error);
    return { success: false, error: 'Failed to get personalized recommendations.' };
  }
}
