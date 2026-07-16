export interface ContactFormPayload {
  email: string;
  message: string;
}

export interface ContactSubmissionResult {
  success: boolean;
  message: string;
}

export async function submitContactForm(payload: ContactFormPayload): Promise<ContactSubmissionResult> {
  // TODO: Replace this stub with a real backend request once the API endpoint is available.
  // TODO: Add the real request payload shape, headers, and error mapping here.

  await new Promise((resolve) => window.setTimeout(resolve, 400));

  if (payload.email.includes('fail')) {
    return {
      success: false,
      message: 'Unable to submit your message right now. Please try again later.',
    };
  }

  return {
    success: true,
    message: 'Thanks for reaching out! We appreciate your message.',
  };
}
