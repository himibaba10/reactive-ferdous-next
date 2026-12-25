'use client';

import Link from 'next/link';
import * as m from 'motion/react-m';
import {
  MdWeb,
  MdOutlineHandshake,
  MdArrowForward,
} from 'react-icons/md';
import type { ReactNode } from 'react';

type ServiceItem = {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
  url: string;
};

const services: ServiceItem[] = [
  {
    id: 5,
    title: 'White-Label WordPress',
    description:
      'Elementor, Gutenberg and WooCommerce builds delivered under your agency name, with an NDA if you need one.',
    icon: <MdOutlineHandshake size={40} className="text-secondary" />,
    url: '/white-label',
  },
  {
    id: 1,
    title: 'Web Development',
    description:
      'We build lightning-fast, high-converting websites and applications tailored to solve your specific business challenges and rank higher on Google.',
    icon: <MdWeb size={40} className="text-secondary" />,
    url: '/services/web-development',
  },
];

const designServices = [
  { title: 'Figma UI/UX Design', url: '/services/figma-design' },
  { title: 'Graphic Design', url: '/services/graphic-design' },
  { title: 'Logo Design', url: '/services/logo-design' },
];

export default function ServicesGrid() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { y: 16 },
    visible: { y: 0, transition: { duration: 0.4 } },
  };

  return (
    <>
    <m.div
      className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15, margin: '60px' }}
    >
      {services.map((service) => (
        <m.div
          key={service.id}
          variants={itemVariants}
          className="bg-zinc-800/50 border border-zinc-700/50 p-6 rounded-2xl hover:bg-zinc-800 transition-colors duration-300 group flex flex-col"
        >
          <div className="bg-zinc-900 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
            {service.icon}
          </div>
          <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
          <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
            {service.description}
          </p>
          <Link
            href={service.url}
            className="inline-flex items-center text-secondary text-sm font-semibold group/link mt-auto w-fit"
          >
            Explore {service.title}
            <MdArrowForward
              className="ml-2 group-hover/link:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </m.div>
      ))}
    </m.div>

    <p className="mt-10 text-center text-zinc-400">
      Need design too? I can handle it with trusted designers:{' '}
      {designServices.map((service) => (
        <Link
          key={service.url}
          href={service.url}
          className="inline-block mx-2 text-secondary underline underline-offset-4"
        >
          {service.title}
        </Link>
      ))}
    </p>
    </>
  );
}
