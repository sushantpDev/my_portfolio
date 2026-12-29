import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SiShopify } from 'react-icons/si';
import { integrations } from '../data/integrations';
import signatureDay from '../assets/signatureday.webp';
import shelfMerch from '../assets/shelfmerch.webp';
import workSync from '../assets/worksync.webp';
import shelfish from '../assets/shelfish.webp';

const projects = [
  {
    name: 'SignatureDay', category: 'Custom apparel', image: signatureDay,
    url: 'https://signaturedaytshirt.com/',
    summary: 'Groups can customize T-shirts and merchandise, collect approvals and place orders together. I built the storefront and backend, including role-based approvals and secure checkout, for around 3,000 users.',
  },
  {
    name: 'ShelfMerch', category: 'Corporate merchandise', image: shelfMerch,
    url: 'https://shelfmerch.io/',
    summary: 'Companies create branded swag stores, curate product collections and set budgets. Employees can redeem reward points for merchandise from their company store.',
  },
  {
    name: 'WorkSync', category: 'Workforce management', image: workSync,
    url: 'https://worksync-web.onrender.com/login', login: true,
    summary: 'Teams use one workspace to manage employee information, coordinate daily work and handle internal operations.',
  },
  {
    name: 'Shelfish', category: 'Supplier management', image: shelfish,
    url: 'https://shelfish.in/login', login: true,
    summary: 'An internal directory brings supplier contacts, product catalogs, categories and minimum order quantities together. Employee invitations and role-based permissions control access.',
  },
];

export function Projects() {
  const reduced = useReducedMotion();
  return (
    <div className="portfolio-projects">
      <h1>Featured Projects</h1>
      {projects.map(({ name, category, image, url, summary, login }, index) => (
        <motion.article key={name}
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}>
          <div>
            <div className="heading-label">0{index + 1} &nbsp;/&nbsp; {category}</div>
            <h2>{name}</h2>
            <p>{summary}</p>
            <a href={url} target="_blank" rel="noreferrer" className="pill-btn"
              aria-label={login ? `View ${name} login` : `Visit ${name}`}>
              {login ? 'View login' : 'Visit website'} <ArrowUpRight size={20} strokeWidth={2.4} aria-hidden="true" />
            </a>
          </div>
          <img src={image} alt={`${name} ${login ? 'sign-in page' : 'homepage'}`}
            width="1440" height="960" loading={index ? 'lazy' : 'eager'} />
        </motion.article>
      ))}
      <section aria-labelledby="published">
        <h2 id="published">Published Integrations</h2>
        <p>I developed and published three ShelfMerch integrations, handling OAuth, webhooks and marketplace reviews.</p>
        <div className="marketplaces">
          {integrations.map(({ name, logo, store, url, summary }) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">
              <h3>
                {name}
                {logo ? <img src={logo} alt="" /> : <SiShopify color="#96bf48" aria-hidden="true" />}
              </h3>
              <p>{summary}</p>
              <span>{store} <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden="true" /></span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
