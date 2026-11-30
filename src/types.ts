/** Short project information. The long-form story lives in public/content/projects/. */
export interface Project {
  id: string;
  title: string;
  type: string;
  color: string;
  ink: string;
  dates: string;
  team: string;
  organization: string;
  role: string;
  subtitle: string;
  context: string;
  features: string[];
  tools: string[];
  demo: string;
  repo: string;
  screenshot: string;
  alt: string;
  challenge: string;
  result: string;
}

export interface ContactFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}
