export interface SocialLink {
  readonly href: string;
  readonly icon: string;
}

export interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly avatar: string;
  readonly avatarClass: string;
  readonly containerClass: string;
  readonly socialLinks: readonly SocialLink[];
}

export interface TeamData {
  readonly members: readonly TeamMember[];
}

export const teamData: TeamData = {
  members: [
    {
      id: 'gwen-1',
      name: 'Gwen chase',
      role: 'Marketing',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/dzEC00SFNN9jYAWHYtHPJjBWt6E.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_1200_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[100%_50%] md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
      ]
    },
    {
      id: 'james-1',
      name: 'James Bond',
      role: 'Designer',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/J6jmeeQ4LkquClkM5PWIjZzc.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_833_/_673] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[100%_50%] md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
      ]
    },
    {
      id: 'emily-1',
      name: 'Emily Gwen',
      role: 'Support Team',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/uE9g3sAexq5lq1NgDnLpdT9Y.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_800_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[100%_50%] md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
      ]
    },
    {
      id: 'ikta-1',
      name: 'Ikta Sollork',
      role: 'Founder / CEO',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/hjTtrulO3P5Z9JPrXqZZrUjWRjI.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_800_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[100%_50%] md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
      ]
    },
    // Repeat pattern for carousel effect
    {
      id: 'gwen-2',
      name: 'Gwen chase',
      role: 'Marketing',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/dzEC00SFNN9jYAWHYtHPJjBWt6E.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_1200_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[51.4286%_50%] md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
      ]
    },
    {
      id: 'james-2',
      name: 'James Bond',
      role: 'Designer',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/J6jmeeQ4LkquClkM5PWIjZzc.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_833_/_673] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[51.4286%_50%] md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
      ]
    },
    {
      id: 'emily-2',
      name: 'Emily Gwen',
      role: 'Support Team',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/uE9g3sAexq5lq1NgDnLpdT9Y.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_800_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[2.85714%_50%] md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
      ]
    },
    {
      id: 'ikta-2',
      name: 'Ikta Sollork',
      role: 'Founder / CEO',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/hjTtrulO3P5Z9JPrXqZZrUjWRjI.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_800_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[0%_50%] md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
      ]
    },
    // Continue pattern for full carousel
    {
      id: 'gwen-3',
      name: 'Gwen chase',
      role: 'Marketing',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/dzEC00SFNN9jYAWHYtHPJjBWt6E.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_1200_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[0%_50%] md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
      ]
    },
    {
      id: 'james-3',
      name: 'James Bond',
      role: 'Designer',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/J6jmeeQ4LkquClkM5PWIjZzc.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_833_/_673] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[0%_50%] md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
      ]
    },
    {
      id: 'emily-3',
      name: 'Emily Gwen',
      role: 'Support Team',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/uE9g3sAexq5lq1NgDnLpdT9Y.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_800_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[0%_50%] md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-38.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-39.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-40.svg" }
      ]
    },
    {
      id: 'ikta-3',
      name: 'Ikta Sollork',
      role: 'Founder / CEO',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/hjTtrulO3P5Z9JPrXqZZrUjWRjI.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_800_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] visible w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[0%_50%] md:invisible md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-41.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-42.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-43.svg" }
      ]
    },
    {
      id: 'gwen-4',
      name: 'Gwen chase',
      role: 'Marketing',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/dzEC00SFNN9jYAWHYtHPJjBWt6E.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_1200_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] visible w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[0%_50%] md:invisible md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-41.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-42.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-43.svg" }
      ]
    },
    {
      id: 'james-4',
      name: 'James Bond',
      role: 'Designer',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/J6jmeeQ4LkquClkM5PWIjZzc.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_833_/_673] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] visible w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[0%_50%] md:invisible md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-41.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-42.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-43.svg" }
      ]
    },
    {
      id: 'emily-4',
      name: 'Emily Gwen',
      role: 'Support Team',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/uE9g3sAexq5lq1NgDnLpdT9Y.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_800_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] visible w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[0%_50%] md:invisible md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-41.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-42.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-43.svg" }
      ]
    },
    {
      id: 'ikta-4',
      name: 'Ikta Sollork',
      role: 'Founder / CEO',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/hjTtrulO3P5Z9JPrXqZZrUjWRjI.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_800_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-lg",
      containerClass: "static box-content shrink h-auto min-h-0 min-w-0 origin-[50%_50%] visible w-auto md:relative md:aspect-auto md:box-border md:shrink-0 md:h-full md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:origin-[0%_50%] md:invisible md:w-[calc(33.3333%_-_16px)] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      socialLinks: [
        { href: 'https://twitter.com/', icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-41.svg" },
        { href: "https://www.instagram.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-42.svg" },
        { href: "https://www.linkedin.com/", icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-43.svg" }
      ]
    }
  ] as const
} as const;

// Helper functions for better data access
export const getUniqueTeamMembers = (): readonly TeamMember[] => {
  const uniqueMembers = new Map<string, TeamMember>();
  
  teamData.members.forEach(member => {
    const baseName = member.name.toLowerCase().replace(/\s+/g, '');
    if (!uniqueMembers.has(baseName)) {
      uniqueMembers.set(baseName, member);
    }
  });
  
  return Array.from(uniqueMembers.values());
};

export const getTeamMembersByRole = (role: string): readonly TeamMember[] => {
  return teamData.members.filter(member => 
    member.role.toLowerCase() === role.toLowerCase()
  );
};

export const getTeamMemberById = (id: string): TeamMember | undefined => {
  return teamData.members.find(member => member.id === id);
};
