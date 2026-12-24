/**
 * Static job openings and contact email for the Fundfolio Careers footer (REQ-6).
 * Kept lightweight in code until openings are served from a backend or CMS.
 */
export interface JobOpening {
  id: string;
  title: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Internship';
}

export const CAREERS_EMAIL = 'support@fundfolio.in';

export const JOB_OPENINGS: readonly JobOpening[] = [
  {
    id: 'job-rn',
    title: 'React Native Engineer',
    location: 'Remote / India',
    type: 'Full-time',
  },
  {
    id: 'job-be',
    title: 'Backend Engineer',
    location: 'Bengaluru / Hybrid',
    type: 'Full-time',
  },
  {
    id: 'job-design',
    title: 'Product Designer',
    location: 'Remote / India',
    type: 'Part-time',
  },
];

export function formatCareerContactLine(): string {
  return `Apply at ${CAREERS_EMAIL}`;
}
