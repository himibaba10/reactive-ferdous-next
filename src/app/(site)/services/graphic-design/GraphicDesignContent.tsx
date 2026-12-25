import { MdContactPage, MdOutlineImage, MdOutlineShare, MdViewDay } from 'react-icons/md';
import DesignGallery from '@/components/DesignGallery';
import AuditBanner from '@/components/AuditBanner';
import Contact from '@/components/Contact';
import Reviews from '@/components/Reviews';
import ServiceCards from '@/components/ServiceCards';
import ServiceHero from '@/components/ServiceHero';

export default function GraphicDesign() {
  const cards = [
    {
      title: 'Poster Design',
      description:
        'High-impact poster designs for events, marketing campaigns, and promotions that grab attention instantly.',
      icon: <MdOutlineImage />,
    },
    {
      title: 'Business Card Design',
      description:
        'Professional and memorable business cards that leave a lasting impression on your clients and partners.',
      icon: <MdContactPage />,
    },
    {
      title: 'Banner Design',
      description:
        'Engaging web and print banners that communicate your message clearly.',
      icon: <MdViewDay />,
    },
    {
      title: 'Social Media Graphics',
      description:
        'Optimized, shareable graphics tailored for Instagram, Facebook, LinkedIn, and Twitter to share.',
      icon: <MdOutlineShare />,
    },
  ];

  return (
    <div>
      <ServiceHero
        title="Visual Identities That"
        highlightedText="Stand Out"
        description="Graphic design from logos to full marketing kits, made by designers I trust and managed by me."
      />

      <AuditBanner serviceName="Graphic Design" />

      <section className="section max-w-5xl mx-auto mb-10 text-center px-4">
        <h2 className="text-3xl sm:text-5xl font-bold text-white mb-6">
          Why Visual Identity Matters
        </h2>
        <p className="text-zinc-400 text-lg leading-relaxed mb-6">
          In today&apos;s crowded digital landscape, your visual identity is often the first
          interaction a potential customer has with your business. A strong, cohesive design
          language builds trust, conveys professionalism, and separates you from the competition.
        </p>
        <p className="text-zinc-400 text-lg leading-relaxed">
          The work starts with your business, not only the look. Marketing materials, brand guidelines and digital assets are matched to what you stand for and who you want to reach.
        </p>
      </section>

      <ServiceCards
        title="Graphic Design Services"
        description="Comprehensive design solutions tailored to your specific marketing and branding needs."
        cards={cards}
      />

      <DesignGallery
        category="Graphic Design"
        title="Graphic Design Portfolio"
        description="Explore a selection of recent branding and graphic design projects."
      />

      <Reviews />
      <Contact />
    </div>
  );
}
