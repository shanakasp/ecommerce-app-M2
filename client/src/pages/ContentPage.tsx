import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getContentBySlug } from '../api/client';
import type { ContentPage as ContentPageType } from '../types';

const FALLBACK_CONTENT: Record<string, { title: string; body: string }> = {
  about: {
    title: 'About Us',
    body: '# About Us\n\nWe are Royal Focus—focused on quality, clarity, and reliability. Our goal is to offer a curated selection of products with transparent pricing and dependable delivery.\n\n## Our approach\n\nWe work with established suppliers and brands to ensure the products we offer meet consistent standards. Every item is chosen with long-term value in mind.\n\n## What you can expect\n\n- Clear product information and honest descriptions\n- Straightforward checkout and secure payment\n- Reliable shipping and tracking\n- Responsive support when you need it\n\n**Get in touch:** Visit our Contact page.',
  },
  faq: {
    title: 'Frequently Asked Questions',
    body: '# Frequently asked questions\n\n## Orders\n\n**How do I track my order?**\nAfter your order ships, you will receive an email with a tracking link. You can also view the status under Account → Orders.\n\n**Can I change or cancel my order?**\nContact us as soon as possible. Once an order has been shipped, it cannot be cancelled.\n\n**Is my payment secure?**\nYes. We use industry-standard encryption and do not store full payment details on our servers.\n\n## Shipping\n\n**How long does shipping take?**\nStandard delivery is 5–7 business days. Express options are shown at checkout.\n\n**Do you ship internationally?**\nCurrently we ship to the regions listed at checkout. If your country is not listed, please contact us.\n\n## Returns\n\n**What is your return policy?**\nUnused, unopened items in original packaging may be returned within 30 days of delivery for a full refund. See our Shipping & Returns page for details.\n\n**When will I get my refund?**\nRefunds are processed within 5–7 business days after we receive and inspect the return.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: '# Privacy policy\n\nThis policy describes how we collect, use, and protect your information when you use our website and services.\n\n## Information we collect\n\nWe collect information you provide directly: name, email address, shipping and billing address, phone number (if given), and order history. We also collect technical data such as IP address and browser type for security and basic analytics.\n\n## How we use it\n\nWe use your information to process orders, send order and shipping updates, respond to enquiries, and improve our site and services. We do not sell your personal data to third parties.\n\n## Payment data\n\nPayment processing is handled by secure third-party providers. We do not store your full card number on our servers.\n\n## Your rights\n\nYou may request access to, correction of, or deletion of your personal data by contacting us. We will respond within a reasonable time and in line with applicable law.',
  },
  terms: {
    title: 'Terms of Service',
    body: '# Terms of service\n\nBy using this website and our services, you agree to these terms.\n\n## Use of the site\n\nYou must be at least 18 years old (or the age of majority in your jurisdiction) to place an order. You are responsible for providing accurate account and shipping information and for keeping your login details secure.\n\n## Products and pricing\n\nWe strive to display products and prices accurately. We reserve the right to correct errors, update prices, and limit quantities.\n\n## Orders and payment\n\nPlacing an order constitutes an offer to buy. We accept the offer when we confirm the order. We may refuse or cancel orders in cases of error, suspected fraud, or violation of these terms.\n\n## Returns\n\nReturns are subject to our Shipping & Returns policy. For questions, contact us.',
  },
  shipping: {
    title: 'Shipping & Returns',
    body: '# Shipping & returns\n\n## Shipping\n\n**Rates and delivery**\n- Standard: Delivery in 5–7 business days. Flat rate; free on orders over $50.\n- Express: Delivery in 2–3 business days. Rate calculated at checkout.\n\nYou will receive a shipping confirmation and tracking number by email.\n\n## Returns\n\n**Eligibility**\nYou may return most unused items in original packaging within 30 days of delivery for a full refund.\n\n**How to return**\n1. Contact us or use the return link in your order confirmation.\n2. We will send return instructions and a prepaid label where applicable.\n3. Pack the item securely and ship it back.\n4. Refunds are processed within 5–7 business days after we receive and inspect the item.\n\n**Questions?** See our FAQ or contact us.',
  },
};

function renderContentBody(body: string) {
  const lines = body.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith('# ')) {
      elements.push(<h2 key={i} className="mt-10 mb-3 text-xl font-semibold text-surface-900 first:mt-0">{line.slice(2)}</h2>);
      i++;
      continue;
    }
    if (line.startsWith('## ')) {
      elements.push(<h3 key={i} className="mt-6 mb-2 text-base font-semibold text-surface-900">{line.slice(3)}</h3>);
      i++;
      continue;
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const listItems: string[] = [];
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('* '))) {
        listItems.push(lines[i].slice(2).trim());
        i++;
      }
      elements.push(
        <ul key={i} className="mt-2 mb-0 list-disc pl-5 space-y-1 text-surface-600">
          {listItems.map((item, j) => (
            <li key={j}>{item}</li>
          ))}
        </ul>
      );
      continue;
    }
    if (line.trim() === '') {
      elements.push(<br key={i} />);
      i++;
      continue;
    }
    const trimmed = line.trim();
    if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
      elements.push(<p key={i} className="mt-2 font-medium text-surface-800">{trimmed.slice(2, -2)}</p>);
    } else {
      elements.push(<p key={i} className="mt-2 text-surface-600 leading-relaxed">{trimmed}</p>);
    }
    i++;
  }
  return elements;
}

interface ContentPageProps {
  overrideSlug?: string;
}

export default function ContentPage({ overrideSlug }: ContentPageProps) {
  const { slug: paramSlug } = useParams<{ slug: string }>();
  const slug = overrideSlug ?? paramSlug;
  const [page, setPage] = useState<ContentPageType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    getContentBySlug(slug)
      .then(setPage)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="page-container py-20">
        <div className="flex justify-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" /></div>
      </div>
    );
  }

  const fallback = slug ? FALLBACK_CONTENT[slug] : null;
  const displayPage = page ?? (fallback ? { title: fallback.title, body: fallback.body } : null);

  if (!displayPage) {
    return (
      <div className="page-container py-20 text-center">
        <p className="text-surface-600 font-medium">{error || 'Page not found.'}</p>
        <Link to="/" className="btn-primary mt-6 inline-flex rounded-xl px-6 py-3 font-semibold">Home</Link>
      </div>
    );
  }

  return (
    <article className="page-container py-12 lg:py-16 animate-fade-in">
      <div className="mx-auto max-w-3xl">
        <p className="section-label">Info</p>
        <h1 className="mt-1 section-heading">{displayPage.title}</h1>
        <div className="prose-content mt-10">{renderContentBody(displayPage.body)}</div>
        <Link to="/" className="mt-12 inline-flex items-center gap-2 rounded-xl border border-surface-200 bg-white px-5 py-2.5 text-sm font-semibold text-surface-700 transition-all duration-200 hover:bg-surface-50 hover:border-surface-300">
          ← Back to home
        </Link>
      </div>
    </article>
  );
}
