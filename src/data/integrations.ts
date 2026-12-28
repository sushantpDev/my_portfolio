import slackLogo from '../assets/slack.png';
import zohoLogo from '../assets/zoho-people.svg';

export const integrations = [
  {
    name: 'Shopify', logo: null, store: 'Shopify App Store',
    url: 'https://apps.shopify.com/shelfmerch-connector',
    summary: 'Connects ShelfMerch to Shopify so merchants can manage merchandise and automate store workflows.',
  },
  {
    name: 'Slack', logo: slackLogo, store: 'Slack Marketplace',
    url: 'https://slack.com/marketplace/A0BQ4PKF22H',
    summary: 'Brings ShelfMerch gifting and employee rewards into Slack, where teams already communicate.',
  },
  {
    name: 'Zoho People', logo: zohoLogo, store: 'Zoho Marketplace',
    url: 'https://marketplace.zoho.in/app/people/shelfmerch-integration-for-zoho-people',
    summary: 'Connects ShelfMerch to Zoho People so HR teams can include gifts and rewards in employee workflows.',
  },
];
