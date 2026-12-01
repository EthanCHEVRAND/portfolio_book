/** Project information displayed on the projects page. */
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
