export interface FeatureItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
  readonly hasImage: boolean;
  readonly image?: string;
  readonly imageClass?: string;
}

export const featuresData = {
  features: [
    {
      id: 'ai',
      title: 'Cutting-Edge AI',
      description: 'Deploy AI solutions that adapt quickly, learn fast, and scale with your business needs.',
      icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-13.svg",
      hasImage: true,
      image: "https://c.animaapp.com/medyfg7gRio3iI/assets/jt6hxbLaCBNrS66LsJbeYLxd4no.png",
      imageClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_1200_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-2xl"
    },
    {
      id: 'workflows',
      title: 'Automated Workflows',
      description: 'Streamline tasks and boost efficiency with powerful, scalable AI-powered automation tools for growing teams and projects.',
      icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-14.svg",
      hasImage: false
    },
    {
      id: 'analytics',
      title: 'Insightful Analytics',
      description: 'Gain deep, real-time data insights with advanced AI analytics to guide smarter strategies, decisions, and scalable business growth.',
      icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-15.svg",
      hasImage: false
    },
    {
      id: 'support',
      title: 'AI-Powered Support',
      description: 'Enhance customer experience with AI-driven virtual assistants available for support and engagement.',
      icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-16.svg",
      hasImage: true,
      image: "https://c.animaapp.com/medyfg7gRio3iI/assets/NUbGSZcPrAH7CFfBazSJOsGIP4.png",
      imageClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_800_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-2xl"
    }
  ] as const
} as const;
