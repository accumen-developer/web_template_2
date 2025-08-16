export interface FAQItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export const faqData = {
  faqs: [
    {
      id: 'services',
      question: 'What services do you offer?',
      answer: 'We specialize in AI solutions, including machine learning models, automation, chatbots, predictive analytics, and consulting tailored to your business needs'
    },
    {
      id: 'timeline',
      question: 'How long does it take to develop an AI solution?',
      answer: 'Depending on the project\'s complexity, timelines typically range from 2 to 12 weeks. We\'ll provide a detailed timeline after our initial discovery call'
    },
    {
      id: 'expertise',
      question: 'Do I need technical expertise to work with you?',
      answer: 'No technical background is required! We handle all the complexity for you and explain every step in simple, actionable terms'
    },
    {
      id: 'security',
      question: 'Is my data safe when working with your agency?',
      answer: 'Absolutely. We follow strict data privacy protocols, comply with GDPR standards, and offer NDAs to ensure your information stays secure'
    },
    {
      id: 'growth',
      question: 'Can AI really help my business grow?',
      answer: 'Yes! AI can automate tasks, enhance customer experiences, uncover insights, and open new revenue streams — and we\'ll show you exactly how it can work for your business.'
    }
  ] as const
} as const;
