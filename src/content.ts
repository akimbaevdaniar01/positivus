export const navLinks = [
  { label: 'About us', href: '#team' },
  { label: 'Services', href: '#services' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Pricing', href: '#contact' },
  { label: 'Blog' },
] as const

export const partners = [
  { name: 'Amazon', asset: 'amazon', width: 124.113 },
  { name: 'Dribbble', asset: 'dribbble', width: 126.369 },
  { name: 'HubSpot', asset: 'hubspot', width: 128.626 },
  { name: 'Notion', asset: 'notion', width: 145.551 },
  { name: 'Netflix', asset: 'netflix', width: 125.241 },
  { name: 'Zoom', asset: 'zoom', width: 110.573 },
]

export const services = [
  { lines: ['Search engine', 'optimization'], color: 'gray', label: 'lime', art: 'service-seo', height: 170 },
  { lines: ['Pay-per-click', 'advertising'], color: 'lime', label: 'white', art: 'service-ppc', height: 147.624 },
  { lines: ['Social Media', 'Marketing'], color: 'ink', label: 'white', art: 'service-social', height: 210 },
  { lines: ['Email', 'Marketing'], color: 'gray', label: 'lime', art: 'service-email', height: 192.68 },
  { lines: ['Content', 'Creation'], color: 'lime', label: 'white', art: 'service-content', height: 195.915 },
  { lines: ['Analytics and', 'Tracking'], color: 'ink', label: 'lime', art: 'service-analytics', height: 170 },
] as const

export const caseStudies = [
  {
    title: 'Local restaurant',
    description: 'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
  },
  {
    title: 'B2B software company',
    description: 'For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.',
  },
  {
    title: 'National retail chain',
    description: 'For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.',
  },
]

export const process = [
  {
    title: 'Consultation',
    description: 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
  },
  {
    title: 'Research and Strategy Development',
    description: 'We research your audience, competitors, and current marketing performance to develop a strategy for your goals.',
  },
  {
    title: 'Implementation',
    description: 'We put the strategy into action across the agreed channels and prepare the campaigns for launch.',
  },
  {
    title: 'Monitoring and Optimization',
    description: 'We track campaign performance and adjust the strategy based on the results.',
  },
  {
    title: 'Reporting and Communication',
    description: 'We share progress and results, discuss what we learned, and agree on the next steps.',
  },
  {
    title: 'Continual Improvement',
    description: 'We apply what we learn from each campaign to improve future results.',
  },
]

export const team = [
  { name: 'John Smith', role: 'CEO and Founder', photo: 'john', bio: '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy' },
  { name: 'Jane Doe', role: 'Director of Operations', photo: 'jane', bio: '7+ years of experience in project management and team leadership. Strong organizational and communication skills' },
  { name: 'Michael Brown', role: 'Senior SEO Specialist', photo: 'michael', bio: '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization' },
  { name: 'Emily Johnson', role: 'PPC Manager', photo: 'emily', bio: '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis' },
  { name: 'Brian Williams', role: 'Social Media Specialist', photo: 'brian', bio: '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement' },
  { name: 'Sarah Kim', role: 'Content Creator', photo: 'sarah', bio: '2+ years of experience in writing and editing\nSkilled in creating compelling, SEO-optimized content for various industries' },
]

export const testimonial = {
  quote: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
  author: 'John Smith',
  role: 'Marketing Director at XYZ Corp',
}
