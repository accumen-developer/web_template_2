export interface TestimonialItem {
  readonly id: string;
  readonly quote: string;
  readonly name: string;
  readonly title: string;
  readonly avatar: string;
  readonly avatarClass: string;
  readonly stars: readonly number[];
}

export interface StatItem {
  readonly id: string;
  readonly value: string;
  readonly label: string;
}

export const testimonialsData = {
  testimonials: [
    {
      id: 'brendan',
      quote: 'We needed intelligent automation — and they nailed it. Every step was collaborative, transparent, and focused on delivering the best outcome for us',
      name: 'Brendan',
      title: 'Marketing Director at StratIQ',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/cZ9VBNOcSpg8RiRzIkAXdz6ScF4.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_1200_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[12%]",
      stars: [1, 2, 3, 4]
    },
    {
      id: 'lena',
      quote: 'Their team helped us identify key opportunities for AI, then built tools that boosted both our speed and accuracy. We\'re already seeing results.',
      name: ' Lena M',
      title: 'Manager at NovaTech',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/PG5vQAQIzOrDyrT8NDWpDNTPoY.png",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_840_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[12%]",
      stars: [1, 2, 3, 4]
    },
    {
      id: 'eli',
      quote: 'From ideation to final delivery, they were incredibly proactive and sharp. Our new AI-powered assistant reduced manual work and improved user satisfaction',
      name: 'Eli R',
      title: 'COO at GridFrame',
      avatar: "https://c.animaapp.com/medyfg7gRio3iI/assets/gcvmIxm2XRx6NG3kYAPz3zZXc6E.jpg",
      avatarClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_818_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[12%]",
      stars: [1, 2, 3, 4]
    }
  ] as const,

  stats: [
    { id: 'projects', value: '100+', label: 'Projects Completed' },
    { id: 'satisfaction', value: '95%', label: 'Client Satisfaction' },
    { id: 'experience', value: '10+', label: 'Years of Experience' }
  ] as const
} as const;
