import About from '@/components/About';
import Contact from '@/components/Contact';
import FAQ from '@/components/FAQ';
import Hero from '@/components/Hero';
import JsonLd from '@/components/JsonLd';
import LeadBanner from '@/components/LeadBanner';
import LogoSlider from '@/components/LogoSlider';
import Portfolio from '@/components/Portfolio';
import Reviews from '@/components/Reviews';
import Services from '@/components/Services';
import Stats from '@/components/Stats';
import { buildHomeJsonLd, createPageMetadata, SITE_DESCRIPTION } from '@/lib/seo';
import { Suspense } from 'react';

export const metadata = createPageMetadata({
  title: 'White-Label WordPress Developer for Agencies | Ferdous Ahmed',
  description: SITE_DESCRIPTION,
  path: '/',
});

const homeFaqs = [
  {
    question: 'Do you work white-label?',
    answer:
      'Yes. I work under your agency name, take no credit, never contact your clients and can sign an NDA.',
  },
  {
    question: 'How long does a project take?',
    answer:
      'A landing page takes 3 to 5 business days once the design is ready. For larger sites I agree a timeline with you before starting.',
  },
  {
    question: 'How is pricing worked out?',
    answer:
      'Pricing is per project and depends on the number of pages, the features and the deadline. Send me the brief and I will quote it.',
  },
  {
    question: 'What happens after delivery?',
    answer: 'You get 30 days of free bug fixes on the work I delivered.',
  },
];

const sectionFallback = (
  <div className='min-h-30 flex items-center justify-center text-zinc-400'>
    Loading...
  </div>
);

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />
      <Hero />
      <Suspense fallback={sectionFallback}>
        <LogoSlider />
      </Suspense>
      <Stats />
      <About />
      <Services />
      <Suspense fallback={sectionFallback}>
        <Portfolio />
      </Suspense>
      <LeadBanner
        text="Have a client project waiting for a developer?"
        buttonText='Send Me the Brief'
        message="Hi Ferdous, I have a client project I'd like to discuss."
      />
      <Suspense fallback={sectionFallback}>
        <Reviews />
      </Suspense>
      <LeadBanner
        text='Need an extra pair of hands on your team?'
        buttonText='Discuss Your Project'
        message="Hi Ferdous, I'd like to talk about white-label work."
      />
      <FAQ
        faqs={homeFaqs}
        description="Common questions agencies ask before we start working together."
      />
      <Contact />
    </>
  );
}
