import AnimatedHeading from '@/components/client/AnimatedHeading';
import PrimaryButton from '@/ui/PrimaryButton';
import Link from 'next/link';

export default function HeroInfo() {
  return (
    <div className="text-center flex flex-col items-center px-4">
      <h1 className="text-2xl sm:text-5xl lg:text-7xl leading-tight flex flex-col items-center">
        <AnimatedHeading
          as="span"
          className="text-5xl mb-3 sm:mb-0 sm:text-7xl text-secondary leading-snug max-w-4xl"
        >
          White-Label WordPress Development
        </AnimatedHeading>{' '}
        <div className="text-nowrap mx-auto py-3 origin-left overflow-hidden animate-hero-growth">
          For{' '}
          <span
            className="px-5 rounded-xl text-black bg-secondary"
            style={{ boxShadow: '0.4px -0.4px 1.5px rgba(255,255,255,1)' }}
          >
            Agencies
          </span>
        </div>
      </h1>

      <p className="mt-6 max-w-2xl text-zinc-400 text-lg sm:text-xl">
        I&apos;m Ferdous. I build WordPress sites with Elementor and Gutenberg under your
        agency&apos;s name, so you can take on more client work without hiring.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row gap-6 items-center justify-center">
        <PrimaryButton href="https://wa.me/8801997722621" target="_blank" rel="noopener noreferrer">
          Discuss Your Project
        </PrimaryButton>
        <Link
          href="/white-label"
          className="text-zinc-300 hover:text-white underline underline-offset-4 transition-colors font-medium"
        >
          How White-Label Works
        </Link>
      </div>
    </div>
  );
}
