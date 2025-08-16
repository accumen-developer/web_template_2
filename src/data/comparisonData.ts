export interface ComparisonItem {
  readonly id: string;
  readonly title: string;
  readonly features: readonly string[];
  readonly hasButton: boolean;
}

export const comparisonData = {
  comparisons: [
    {
      id: 'orb-ai',
      title: 'ORB AI',
      features: [
        'Automated workflows',
        'Personalized AI-driven strategies',
        'Data-backed, real-time insights',
        'Scalable AI systems',
        'Trained chatbots',
        'Rapid, AI-generated content',
        'Real time data analysis'
      ],
      hasButton: true
    },
    {
      id: 'others',
      title: 'Others',
      features: [
        'Manual workflows',
        'Generic, one-size-fits-all solutions',
        'decision-making based on guesswork',
        'Lacks scalability',
        'Standard chatbots',
        'Time-consuming content creation'
      ],
      hasButton: false
    }
  ] as const
} as const;
