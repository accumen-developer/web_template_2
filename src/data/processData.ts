export interface ProcessStep {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly number: string;
  readonly icon: string;
  readonly image: string;
  readonly imageClass: string;
  readonly containerClass: string;
  readonly dots: readonly string[];
}

export const processData = {
  steps: [
    {
      id: 'assessment',
      title: 'Workflow Assessment',
      description: 'We begin by examining your existing workflows to identify where AI can deliver the greatest impact.',
      number: '01',
      icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-23.svg",
      image: "https://c.animaapp.com/medyfg7gRio3iI/assets/I11kmPYZO5IptYaE3LYgilI1Xk.jpeg",
      imageClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_1200_/_800] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-2xl",
      containerClass: "box-content block md:aspect-auto md:box-border md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      dots: ["static bg-transparent box-content shrink min-h-0 min-w-0 w-auto rounded-none md:relative md:aspect-square md:bg-black md:box-border md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-2.5 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[13px]", 'static bg-transparent box-content shrink min-h-0 min-w-0 opacity-100 w-auto rounded-none md:relative md:aspect-square md:bg-black md:box-border md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:opacity-35 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-2.5 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[13px]', 'static bg-transparent box-content shrink min-h-0 min-w-0 opacity-100 w-auto rounded-none md:relative md:aspect-square md:bg-black md:box-border md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:opacity-35 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-2.5 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[13px]']
    },
    {
      id: 'deploy',
      title: 'Deploy with Confidence',
      description: 'Our team develops custom AI systems built around your goals, ensuring safe and reliable deployment.',
      number: '02',
      icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-24.svg",
      image: "https://c.animaapp.com/medyfg7gRio3iI/assets/13.jpg",
      imageClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_800_/_1200] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-2xl",
      containerClass: "relative content-center items-center box-border gap-x-6 flex basis-auto flex-col grow-0 shrink-0 h-min justify-center gap-y-6 w-full md:basis-0 md:grow md:w-px",
      dots: ["static bg-transparent box-content shrink min-h-0 min-w-0 opacity-100 w-auto rounded-none md:relative md:aspect-square md:bg-black md:box-border md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:opacity-35 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-2.5 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[13px]", "static bg-transparent box-content shrink min-h-0 min-w-0 w-auto rounded-none md:relative md:aspect-square md:bg-black md:box-border md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-2.5 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[13px]", 'static bg-transparent box-content shrink min-h-0 min-w-0 opacity-100 w-auto rounded-none md:relative md:aspect-square md:bg-black md:box-border md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:opacity-35 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-2.5 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[13px]']
    },
    {
      id: 'support',
      title: 'Ongoing Support & Optimization',
      description: 'After deployment, we provide support and refine your AI systems to keep them performing at their best.',
      number: '03',
      icon: "https://c.animaapp.com/medyfg7gRio3iI/assets/icon-25.svg",
      image: "https://c.animaapp.com/medyfg7gRio3iI/assets/rL2mn1WNvlJqhxa5RfsgWqkaxg.png",
      imageClass: "box-content h-auto object-fill align-middle w-auto rounded-none md:aspect-[auto_800_/_1015] md:box-border md:h-full md:object-cover md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:align-baseline md:w-full md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-2xl",
      containerClass: "box-content block md:aspect-auto md:box-border md:contents md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]",
      dots: ["static bg-transparent box-content shrink min-h-0 min-w-0 opacity-100 w-auto rounded-none md:relative md:aspect-square md:bg-black md:box-border md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:opacity-35 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-2.5 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[13px]", 'static bg-transparent box-content shrink min-h-0 min-w-0 opacity-100 w-auto rounded-none md:relative md:aspect-square md:bg-black md:box-border md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:opacity-35 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-2.5 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[13px]', "static bg-transparent box-content shrink min-h-0 min-w-0 w-auto rounded-none md:relative md:aspect-square md:bg-black md:box-border md:shrink-0 md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-2.5 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[13px]"]
    }
  ] as const
} as const;
