import AnimatedHeading from '@/components/client/AnimatedHeading';
import PrimaryButton from '@/ui/PrimaryButton';

export default function AboutIntro() {
  return (
    <div className="animate-about-intro">
      <AnimatedHeading className="font-bebas text-5xl sm:text-7xl text-secondary mb-6 text-left">
        Who Am I?
      </AnimatedHeading>
      <p className="text-base sm:text-xl mb-10 text-zinc-300 leading-relaxed max-w-xl">
        I&apos;m Ferdous Ahmed, a WordPress developer with over 4 years of experience and a
        Fiverr Level 2 Seller. I build sites with Elementor and Gutenberg, set up WooCommerce
        stores and fix slow websites.
        <br />
        <br />
        Agencies bring me in when they have more work than developers. You keep the client
        relationship, and I deliver the build under your name. I also work with React and Next.js
        when a project needs it.
      </p>
      <a href="#portfolio">
        <PrimaryButton>SEE OUR PROJECTS</PrimaryButton>
      </a>
    </div>
  );
}
