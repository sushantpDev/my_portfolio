import { Accessibility, Webhook, Workflow, KeyRound } from 'lucide-react';
import {
  SiShopify, SiSlack, SiZoho, SiFramer, SiTailwindcss,
  SiStorybook, SiGraphql, SiPrisma, SiExpress, SiVercel,
} from 'react-icons/si';
import shelfMerchLogo from '../assets/shelf-merch.jpeg';
import { skillRows } from '../components/SkillRows';

const tiles = [
  ['Shelf Merch', null, '#fff'],
  ['Shopify', SiShopify, '#95bf47'],
  ['Slack', SiSlack, '#ecb22e'],
  ['Zoho', SiZoho, '#48b2ff'],
  ...skillRows.flat(),
  ['Framer Motion', SiFramer, '#ff54bb'],
  ['Tailwind CSS', SiTailwindcss, '#38bdf8'],
  ['Storybook', SiStorybook, '#ff4785'],
  ['GraphQL', SiGraphql, '#e535ab'],
  ['Prisma', SiPrisma, '#a5b4fc'],
  ['Express', SiExpress, '#fff'],
  ['Vercel', SiVercel, '#fff'],
  ['Webhooks', Webhook, '#45d7b7'],
  ['CI/CD', Workflow, '#a78bfa'],
  ['OAuth', KeyRound, '#fbbf24'],
  ['Accessibility', Accessibility, '#60a5fa'],
] as const;

export function Work() {
  return (
    <>
      <section className="featured-employer" aria-labelledby="employer-name">
        <div>
          <div className="heading-label">Experience</div>
          <h1 id="employer-name">Shelf Merch</h1>
          <p className="featured-employer__meta">Hyderabad, India &middot; On-site</p>
          <h2>Software Engineer</h2>
          <p className="featured-employer__meta">
            <time dateTime="2026-01">Jan 2026</time> &ndash; Present &middot; Full-time
          </p>
          <p>
            I build integrations at Shelf Merch. I shipped apps to the Shopify App Store,
            Slack Marketplace, and Zoho Marketplace, handling OAuth, webhooks, and each
            platform&apos;s review requirements.
          </p>
          <h2>Associate Software Engineer</h2>
          <p className="featured-employer__meta">
            <time dateTime="2025-03">Mar 2025</time> &ndash; <time dateTime="2025-12">Dec 2025</time> &middot; Internship
          </p>
          <p>
            I built and
            launched SignatureDay, a group merchandise platform that grew to around 3,000
            users. I developed the frontend and backend, including role-based approvals
            and secure checkout.
          </p>
        </div>
        <img src={shelfMerchLogo} width="1280" height="1280" alt="Shelf Merch logo" />
      </section>

      <section className="work-wall" aria-labelledby="wall-title">
        <h2 id="wall-title"><span className="heading-label">In the</span>Room with</h2>
        <ul aria-label="Employer, integrations and technical tools">
          {tiles.map(([name, Icon, color]) => (
            <li key={name}>
              <button type="button" aria-label={name} style={{ color }}
                onClick={event => event.currentTarget.focus()}>
                {Icon ? <Icon aria-hidden="true" /> : <img src={shelfMerchLogo} alt="" />}
              </button>
              <span aria-hidden="true">{name}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
