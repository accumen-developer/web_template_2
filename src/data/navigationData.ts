export interface NavigationItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export interface SocialLink {
  readonly id: string;
  readonly href: string;
  readonly icon: string;
}

export const navigationData = {
  mainNavigation: [
    { id: 'features', label: 'Features', href: './#features' },
    { id: 'pricing', label: 'Pricing', href: './#pricing' },
    { id: 'services', label: 'Services', href: './#services' },
    { id: 'updates', label: 'Updates', href: './changelog' },
    { id: 'contact', label: 'Contact', href: './contact' }
  ] as const,

  socialLinks: [
    { id: 'twitter', href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
    { id: 'linkedin', href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
    { id: 'github', href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
  ] as const,

  footerLinks: [
    { id: 'features', label: 'Features', href: './#features' },
    { id: 'contact', label: 'Contact', href: './contact#contact' },
    { id: 'projects', label: 'Projects', href: './#projects' },
    { id: 'updates', label: 'Updates', href: './changelog' },
    { id: 'privacy', label: 'Privacy', href: './privacy' }
  ] as const
} as const;
