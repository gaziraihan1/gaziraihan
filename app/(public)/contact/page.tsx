// app/(public)/contact/page.tsx
import { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { ContactInfo } from '@/components/features/contact/ContactInfo';
import { FAQSection } from '@/components/features/contact/FaqSection';
import dynamic from 'next/dynamic';

const ContactForm = dynamic(
  () => import('@/components/features/contact/ContactForm').then(mod => mod.ContactForm),
  {
    loading: () => (
      <div className="animate-pulse border border-line bg-panel p-6">
        <div className="mb-4 h-6 w-1/3 bg-white/10" />
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 w-1/4 bg-white/10" />
              <div className="h-10 bg-white/10" />
            </div>
          ))}
        </div>
        <div className="mt-6 h-12 bg-white/10" />
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch for project inquiries, collaborations, or just to say hello. I respond within 24-48 hours.',
  openGraph: {
    title: `Contact | ${siteConfig.name}`,
    description: 'Get in touch for project inquiries and collaborations.',
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.name,
    images: [siteConfig.ogImage],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact | ${siteConfig.name}`,
    description: 'Get in touch for project inquiries and collaborations.',
    images: [siteConfig.ogImage],
  },
};

export const revalidate = 3600;

export default function ContactPage() {
  return (
    <div className="wrap section-pad">
      <div className="mb-14">
        <h1 className="mb-5 text-4xl font-bold tracking-tight text-paper md:text-6xl">
          Contact
        </h1>
        <p className="max-w-[60ch] text-lg leading-relaxed text-fog">
          Got a project in mind, a job opening, or just want to say hi? Tell me
          about it — I&apos;ll get back to you within a day or two.
        </p>
      </div>

      <div className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-10">
        <div className="lg:col-span-2">
          <ContactForm />
        </div>

        <div className="lg:col-span-1">
          <ContactInfo />
        </div>
      </div>

      <FAQSection />
    </div>
  );
}
