import Link from 'next/link';
import Contact from '@/components/Contact';
import FAQ from '@/components/FAQ';
import Reviews from '@/components/Reviews';
import ServiceCards from '@/components/ServiceCards';
import Stats from '@/components/Stats';
import { createPageMetadata } from '@/lib/seo';
import PrimaryButton from '@/ui/PrimaryButton';
import { Suspense } from 'react';

export const metadata = createPageMetadata({
  title: 'White-Label WordPress Development for Agencies | Ferdous Ahmed',
  description:
    'White-label Elementor, Gutenberg and WooCommerce development for web design, SEO and marketing agencies. NDA on request, no credit taken, 30 days of bug fixes.',
  path: '/white-label',
});

const whatsappUrl = `https://wa.me/8801997722621?text=${encodeURIComponent(
  "Hi Ferdous, I'd like to talk about white-label work."
)}`;

const services = [
  {
    title: 'Figma to WordPress',
    description: 'Your approved design built in Elementor or Gutenberg, responsive on every screen.',
  },
  {
    title: 'WooCommerce',
    description: 'Online stores set up, redesigned or cleaned up.',
  },
  {
    title: 'Speed and Fixes',
    description: 'Slow sites, plugin conflicts and PHP errors tracked down and fixed.',
  },
  {
    title: 'Design Support',
    description: 'UI, logo and graphic design from trusted designers, managed by me.',
  },
];

const promises = [
  'A reply within 4 business hours',
  'At least 4 hours of overlap with your working day',
  'A landing page in 3 to 5 business days once the design is ready',
  'NDA on request, no credit taken and no contact with your clients',
  '30 days of free bug fixes after delivery',
];

const steps = [
  {
    title: 'Send the brief',
    description: 'Share the design or requirements and the deadline.',
  },
  {
    title: 'Get a quote',
    description: 'I confirm the scope, price and timeline before any work starts.',
  },
  {
    title: 'Review on staging',
    description: 'I build on a staging site and make the changes you send back.',
  },
  {
    title: 'Hand over',
    description: 'You present the finished site to your client as your own work.',
  },
];

export default function WhiteLabelPage() {
  return (
    <div>
      <section className="section text-center flex flex-col items-center px-4 pt-20 pb-10">
        <h1 className="font-bebas uppercase text-5xl sm:text-7xl text-secondary max-w-4xl">
          White-Label WordPress Development for Agencies
        </h1>
        <p className="mt-6 max-w-2xl text-zinc-400 text-lg sm:text-xl">
          You sell the website, I build it under your name. For web design, SEO and marketing
          agencies that have more work than developers.
        </p>
        <div className="mt-10">
          <PrimaryButton href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            Send Me the Brief
          </PrimaryButton>
        </div>
      </section>

      <ServiceCards title="What I Build" cards={services} />

      <section className="section max-w-3xl mx-auto my-20 px-4">
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-10 text-center">
          What You Can Count On
        </h2>
        <ul className="space-y-4">
          {promises.map((promise) => (
            <li
              key={promise}
              className="bg-zinc-800/40 border border-zinc-700/50 rounded-2xl px-6 py-4 text-zinc-200"
            >
              <span aria-hidden="true" className="text-secondary mr-3">
                ✓
              </span>
              {promise}
            </li>
          ))}
        </ul>
      </section>

      <section className="section my-20 px-4">
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-10 text-center">
          How It Works
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <span className="text-secondary font-bold">0{index + 1}</span>
              <h3 className="text-xl font-bold text-white mt-2 mb-3">{step.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-center">
          <Link href="/work" className="text-secondary underline underline-offset-4">
            See the case studies
          </Link>
        </p>
      </section>

      <Stats />
      <Suspense fallback={null}>
        <Reviews />
      </Suspense>
      <FAQ
        title="Agency Questions"
        description="What agencies usually ask before sending the first project."
        faqs={[
          {
            question: 'Can you sign an NDA?',
            answer: 'Yes, send it over before you share the project details.',
          },
          {
            question: 'Will you contact our client?',
            answer: 'No. All communication goes through you.',
          },
          {
            question: 'Which builders do you use?',
            answer: 'Elementor and Gutenberg, with WooCommerce for online stores.',
          },
        ]}
      />
      <Contact />
    </div>
  );
}
