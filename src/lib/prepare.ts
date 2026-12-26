import { SERVICES } from './site';

/** Content of /prepare/. It has to agree with PROCESS, RULES and PRICING in site.ts. */
export type Step = { title: string; body: string; why: string };

export const STEPS: Step[] = [
  {
    title: 'Get permission in writing',
    body: 'Someone who owns the system, or who can sign for the company, has to say yes in writing. If another company hosts it for you, check their rules on testing as well. Some want to be told first.',
    why: 'Without permission, a test is just an attack. I do not start until this is signed.',
  },
  {
    title: 'List what to test, and what to leave alone',
    body: 'Write down the web addresses, apps and servers you want tested. Then write down what must not be touched, such as a payment company’s system that yours talks to.',
    why: 'Nothing outside the written list is tested. If something is missing from the list, nobody looks at it.',
  },
  {
    title: 'Set up a test copy',
    body: 'Make a copy of the system with the same code and settings, but with made-up customer data. This is often called staging. If only the live system can be tested, we agree on the method and the hours in writing first.',
    why: 'Something can break during a test. It is better if that happens to a copy.',
  },
  {
    title: 'Make two test accounts for each type of user',
    body: 'If you have customers and admins, that is four accounts: two customers and two admins. Use new accounts, not the login of a real person.',
    why: 'One of the main checks is whether one customer can see another customer’s data. That needs two customers.',
  },
  {
    title: 'Take a backup, and check that it works',
    body: 'Back up the system just before the test. Then restore the backup somewhere else once, to be sure that it opens.',
    why: 'A backup that nobody has ever restored is only a hope.',
  },
  {
    title: 'Pick one contact person',
    body: 'Choose someone who can answer the phone during the test and can make a decision. Have a second person ready in case the first one is away.',
    why: 'If I find something critical, I tell you immediately. This is the person I call.',
  },
];

export const CHOICES = [
  {
    title: 'Do you tell the people who watch your alerts?',
    body: 'If you tell them, nobody loses a day chasing a test. If you do not, you find out whether they notice. Either is fine, but at least one person on your side must know, so that a real attack in the same week is not waved away as the test.',
  },
  {
    title: 'Does your web firewall stay on for me?',
    body: 'If it stays on, you learn what it stops. If it lets my address through, more of the time goes into the app itself, and you see the problems that the firewall was hiding.',
  },
] as const;

export const NOT_NEEDED = [
  'You do not need to fix everything first. Finding it is the point.',
  'You do not need a security team. You need one person who can answer questions.',
  'You do not need to send real customer data or anyone’s real password.',
] as const;

const id = (s: string) => {
  const service = SERVICES.find((x) => x.id === s);
  if (!service) throw new Error(`unknown service: ${s}`);
  return service;
};

/** What each service needs on top of the six steps. */
export const EXTRA = [
  { service: id('web-application-penetration-testing'), needs: 'The test copy and the test accounts from steps 3 and 4.' },
  { service: id('network-infrastructure-penetration-testing'), needs: 'The list of your public servers and addresses, and a yes or no on whether I may exploit what I find.' },
  { service: id('active-directory-security-assessment'), needs: 'One ordinary staff account made for the test, and a VPN or a jump host (a server you set up for me to connect through).' },
  { service: id('purple-team-detection-engineering'), needs: 'Someone who can show me what your logs and alerts recorded, and a list of attacks we agree on in advance.' },
] as const;

/** Plain-text version for the copy button, to paste into a ticket or an email. */
export const CHECKLIST_TEXT = ['Before the pentest', ...STEPS.map((s) => `[ ] ${s.title}`), ...CHOICES.map((c) => `[ ] Decide: ${c.title}`)].join('\n');
