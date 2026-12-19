export interface ResumeProfile {
  name: string;
  initials: string;
  location?: string;
  googleDocsUrl?: string;
  contact: {
    telegram: string;
    email: string;
    linkedin?: string;
    github?: string;
  };
}

// Personal information belongs only to the main page's entry point.
// The anonymous page never imports this module at runtime.
export const profileData: ResumeProfile = {
  name: 'Artem Kalashnikov',
  initials: 'AK',
  contact: {
    telegram: 'https://t.me/qweasd1762626',
    email: 'artemkalashnikov751902@gmail.com',
  },
};
