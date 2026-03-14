export type Locale = 'en' | 'ga' | 'ru';

export interface Translations {
  nav: {
    services: string;
    portfolio: string;
    contact: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  trust: {
    electric: { title: string; desc: string };
    ciri: { title: string; desc: string };
    insurance: { title: string; desc: string };
  };
  services: {
    title: string;
    subtitle: string;
    renovations: { title: string; desc: string };
    extensions: { title: string; desc: string };
    roofing: { title: string; desc: string };
    carpentry: { title: string; desc: string };
  };
  portfolio: {
    title: string;
    subtitle: string;
    before: string;
    after: string;
    projects: Array<{ title: string; location: string }>;
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: Array<{ name: string; location: string; text: string }>;
  };
  contact: {
    title: string;
    subtitle: string;
    address: string;
    phone: string;
    whatsapp: string;
    form: {
      name: string;
      phone: string;
      service: string;
      message: string;
      submit: string;
      success: string;
      error: string;
      services: string[];
      placeholders: {
        name: string;
        phone: string;
        message: string;
      };
      errors: {
        nameRequired: string;
        phoneRequired: string;
        serviceRequired: string;
        messageRequired: string;
      };
    };
  };
  footer: {
    tagline: string;
    copyright: string;
  };
}
