import Heading from '@/ui/Heading';
import FAQList, { type FaqItem } from '@/components/client/FAQList';
import JsonLd from '@/components/JsonLd';

const defaultFaqs: FaqItem[] = [
  {
    question: 'How long does it take to build a website/app?',
    answer:
      'The timeline depends entirely on the complexity of your project. A landing page usually takes 3 to 5 business days once the design is ready, while a full web application can take 1 to 3 months. I confirm the timeline before starting.',
  },
  {
    question: 'What is your pricing structure?',
    answer:
      'Pricing depends on the scope, features and complexity of the work. Send me the details and I will quote before starting.',
  },
  {
    question: "What if I don't have a design ready?",
    answer:
      'No problem at all! If you need a design from scratch, I can arrange it with designers I trust before development begins.',
  },
  {
    question: 'Do you offer ongoing support after launch?',
    answer:
      'Absolutely. I fix bugs free for 30 days after launch, and can help with maintenance after that.',
  },
];

export default function FAQ({
  faqs = defaultFaqs,
  title = 'Frequently Asked Questions',
  description = "Common questions clients ask before we start working together.",
}: {
  faqs?: FaqItem[];
  title?: string;
  description?: string;
}) {
  return (
    <section id="faq" className="section my-20 py-20 w-full relative">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }}
      />
      <div className="text-center mb-16">
        <Heading className="text-4xl sm:text-6xl mb-6">{title}</Heading>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">{description}</p>
      </div>

      <FAQList faqs={faqs} />
    </section>
  );
}
