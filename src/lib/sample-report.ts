/**
 * Content for /sample-report/.
 *
 * Everything here is ILLUSTRATIVE. The company, application, hostnames and
 * findings are fictional and exist only to show the structure of a real report.
 * Nothing in this file comes from a client engagement, and nothing may be
 * edited to look like one: keep the "fictional" labelling on the page, use only
 * reserved example domains, and never paste client data in here.
 */

export type Severity = 'Critical' | 'High' | 'Medium' | 'Low';

export type RetestResult = {
  /** Retests cover critical and high findings only (see ENGAGEMENT.retestWindowDays). */
  status: 'Fixed and verified' | 'Partly fixed' | 'Not in the included retest';
  note: string;
};

export type SampleFinding = {
  id: string;
  title: string;
  severity: Severity;
  /** CVSS v3.1 base score and vector. The severity label is the score's band (see SEVERITY_RUBRIC). */
  cvss: { score: number; vector: string };
  /** One-line classification: OWASP category and CWE. */
  classification: string;
  where: string;
  whatHappens: string;
  steps: string[];
  /** Sanitised request/response shown as evidence. */
  evidence: string;
  impact: string;
  fix: string[];
  detection: string;
  retest: RetestResult;
};

export const SAMPLE_META = {
  title: 'Web and API assessment',
  plan: 'Focused plan',
  client: 'ShopLab Pvt Ltd (fictional)',
  application: 'ShopLab storefront and its REST API (fictional)',
  environment: 'One staging environment, staging.shoplab.example',
  roles: 'Two test accounts from the client: customer and support agent',
  coverage: '14 screens and 9 API endpoints',
  window: 'Ten working days, inside the windows agreed in the rules of engagement',
  stack: 'Node.js (Express) and PostgreSQL',
  author: 'Zephryx',
  reference: 'SAMPLE-0001',
} as const;

export const SUMMARY_PLAIN = [
  'ShopLab’s storefront is in reasonable shape on the basics: it resists SQL injection, sessions are handled sensibly, and payment details never touch the application. The serious problems are all in who is allowed to do what.',
  'One finding is critical: anyone on the internet can change the product catalogue and download the customer list, with no login at all. Two are high: a password-reset link keeps working after it has been used, and any logged-in customer can read, and cancel, other customers’ orders. These three should be fixed before the next release.',
  'The remaining three are medium or low and can be scheduled into normal work.',
] as const;

export const FIX_FIRST = [
  'Put the whole admin API behind authentication and an admin check (F-01).',
  'Make password-reset links single-use and short-lived (F-02).',
  'Check on the server that an order belongs to the person asking for it (F-03).',
] as const;

export const WENT_WELL = [
  'All 31 inputs tested for SQL injection were parameterised; no injection was found.',
  'Session cookies are HttpOnly and Secure, and sessions end at logout.',
  'Card data is handled entirely by the payment provider, so it never reaches ShopLab’s servers.',
] as const;

export const SCOPE_IN = [
  'The storefront web application on staging.shoplab.example',
  'The REST API behind it, under /api/',
  'Authenticated testing as the customer and support-agent accounts',
] as const;

export const SCOPE_OUT = [
  'The payment provider’s hosted checkout',
  'Denial-of-service testing',
  'Social engineering and physical access',
  'Production systems',
] as const;

export const METHOD_STEPS = [
  { title: 'Map', body: 'Walk every screen and API route as each role, and list every place user input reaches a decision.' },
  { title: 'Test by hand', body: 'Try to break access control, authentication, business logic and input handling manually. Tools support this; they do not replace it.' },
  { title: 'Prove it', body: 'Only report what was reproduced. Every finding below has the steps and the evidence to repeat it.' },
  { title: 'Write it for two readers', body: 'A summary for leadership, and the exact fix and detection note for the engineers.' },
] as const;

export const SEVERITY_RUBRIC: { level: Severity; range: string; meaning: string; target: string }[] = [
  { level: 'Critical', range: '9.0 to 10.0', meaning: 'Easy to exploit and gives an attacker control of data or functions across the whole application.', target: 'Fix before the next release' },
  { level: 'High', range: '7.0 to 8.9', meaning: 'Realistic to exploit and exposes many users’ data or lets an attacker act as another user.', target: 'Fix before the next release' },
  { level: 'Medium', range: '4.0 to 6.9', meaning: 'Needs some conditions to be met, or has limited impact on its own.', target: 'Schedule into normal work' },
  { level: 'Low', range: '0.1 to 3.9', meaning: 'Little direct impact; worth fixing as hardening.', target: 'Fix when convenient' },
];

export const FINDINGS: SampleFinding[] = [
  {
    id: 'F-01',
    title: 'The admin API can be used without logging in',
    severity: 'Critical',
    cvss: { score: 9.1, vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:N' },
    classification: 'OWASP API Security 2023 API5 (Broken Function Level Authorization) · CWE-306',
    where: 'PUT /api/admin/products/{id} and GET /api/admin/customers/export',
    whatHappens:
      'The admin routes are not behind the authentication check that protects the rest of the API. A request with no credentials at all is accepted: it changes a product, and it returns the customer list.',
    steps: [
      'Send the request below with no Authorization header and no cookie.',
      'The API answers 200 and the product price on the storefront changes.',
      'Send a request for the customer export, again with no credentials: the API returns every customer’s name and email address.',
    ],
    evidence: `PUT /api/admin/products/58 HTTP/1.1
Host: staging.shoplab.example
Content-Type: application/json

{"price": 1}

HTTP/1.1 200 OK
{"id":58,"name":"(product name)","price":1}

GET /api/admin/customers/export HTTP/1.1
Host: staging.shoplab.example

HTTP/1.1 200 OK
[{"name":"(customer)","email":"(email)"}, ...]`,
    impact:
      'Anyone on the internet can change prices, hide products or download the customer list. Setting a price to ₹1 would let an attacker place real orders at that price.',
    fix: [
      'Mount the admin router behind authentication and an admin-role check, and deny by default: any new route under /api/admin/ should be protected without anyone having to remember.',
      'Do the role check on the server from the verified session, not from a value the client sends.',
      'Add an automated test that every /api/admin/ route returns 401 without a session and 403 for a non-admin.',
    ],
    detection:
      'Alert on any successful (2xx) request to /api/admin/ where the session has no admin role, and on any admin request with no session at all. A burst of PUT or DELETE requests to product routes from one address is the pattern to look for.',
    retest: {
      status: 'Fixed and verified',
      note: 'Unauthenticated and customer requests now return 401 and 403. The new route test is in the client’s CI.',
    },
  },
  {
    id: 'F-02',
    title: 'Password-reset links keep working after they have been used',
    severity: 'High',
    cvss: { score: 7.4, vector: 'CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N' },
    classification: 'OWASP API Security 2023 API2 (Broken Authentication) · CWE-640',
    where: 'POST /api/auth/reset-password',
    whatHappens:
      'A reset link can be used more than once and does not expire for 24 hours. Anyone who later sees the link (browser history, a forwarded email, a proxy log) can set a new password for the account.',
    steps: [
      'Request a reset for the customer account and open the emailed link.',
      'Set a new password. The link is now used.',
      'Send the same token again with a different password.',
      'The API accepts it, and the second password now works.',
    ],
    evidence: `POST /api/auth/reset-password HTTP/1.1
{"token":"(token from the email)","password":"(second password)"}

HTTP/1.1 200 OK
{"ok":true}`,
    impact:
      'Account takeover for anyone who can see an old reset link. The legitimate owner is not told when it happens.',
    fix: [
      'Store reset tokens hashed, mark them used the first time they are redeemed, and refuse them afterwards.',
      'Shorten the lifetime to 15 minutes.',
      'When a password changes, invalidate every other outstanding reset token and all existing sessions for that account.',
      'Email the account owner when a password is changed.',
    ],
    detection:
      'Log the reset token’s ID (never the token itself). Alert when one token ID appears in two successful redemptions, or when a password change is followed within minutes by a login from a new address.',
    retest: {
      status: 'Fixed and verified',
      note: 'A used token is refused, tokens expire after 15 minutes, and sessions are cleared on password change.',
    },
  },
  {
    id: 'F-03',
    title: 'Any logged-in user can read other customers’ orders',
    severity: 'High',
    cvss: { score: 7.1, vector: 'CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:L/A:N' },
    classification: 'OWASP API Security 2023 API1 (Broken Object Level Authorization) · CWE-639',
    where: 'GET /api/orders/{id}',
    whatHappens:
      'Changing the order number in the request returns another customer’s order, and the same missing check lets a user cancel another customer’s pending order. The server checks that you are logged in but not that the order is yours.',
    steps: [
      'Log in as the customer account and open one of your own orders. Note the order number in the request.',
      'Replace it with a neighbouring number.',
      'The API returns that order, including the name and delivery address.',
      'Send a cancel request for a neighbouring pending order: the API cancels it.',
    ],
    evidence: `GET /api/orders/1043 HTTP/1.1
Host: staging.shoplab.example
Authorization: Bearer (customer account token)

HTTP/1.1 200 OK
{"id":1043,"customer":"(another customer)","address":"(address)","items":[...]}`,
    impact:
      'Names, addresses and purchases of every customer are open to any account holder, and pending orders can be cancelled by anyone. Order numbers are sequential, so all of them can be collected with a short script.',
    fix: [
      'Before returning an order, check on the server that it belongs to the requesting user: add the user to the query, not only the order number.',
      'Do not rely on order numbers being hard to guess. Switching to random identifiers helps, but it does not replace the ownership check.',
      'Apply the same check to every route that takes an object identifier (invoices, addresses, returns).',
    ],
    detection:
      'Your logs show one session requesting many different order numbers in a short time. Alert when a single session reads an unusual number of distinct orders, or reads orders that do not belong to it.',
    retest: {
      status: 'Partly fixed',
      note: 'Orders are now checked. The same flaw is still present on GET /api/invoices/{id}, which returns any customer’s invoice.',
    },
  },
  {
    id: 'F-04',
    title: 'Login has no limit on repeated attempts',
    severity: 'Medium',
    cvss: { score: 5.9, vector: 'CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:N/A:N' },
    classification: 'OWASP API Security 2023 API2 (Broken Authentication) · CWE-307',
    where: 'POST /api/auth/login',
    whatHappens:
      'The login route accepts attempts without any slowing down or lockout, so passwords from other breaches can be tried against ShopLab accounts at high speed.',
    steps: [
      'Send several hundred login attempts for one account within a minute.',
      'Every attempt is answered normally; none is delayed or blocked.',
    ],
    evidence: `500 attempts in 60 seconds, one account:
  responses: 500 x 401 (wrong password)
  rate limit headers: none
  lockout or delay: none`,
    impact:
      'Accounts that reuse a password exposed elsewhere can be taken over automatically (credential stuffing).',
    fix: [
      'Limit attempts per account and per address, with increasing delays rather than a hard lockout that can be used to lock others out.',
      'Offer optional two-factor sign-in for customers and require it for the support-agent role.',
    ],
    detection:
      'Alert on many failed logins from one address, on one address failing across many different accounts, and on a success that follows a long run of failures.',
    retest: {
      status: 'Not in the included retest',
      note: 'The included retest covers critical and high findings. A retest of this one can be quoted separately.',
    },
  },
  {
    id: 'F-05',
    title: 'Product reviews can run script in other visitors’ browsers',
    severity: 'Medium',
    cvss: { score: 5.4, vector: 'CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:C/C:L/I:L/A:N' },
    classification: 'OWASP Top 10 2021 A03 (Injection) · CWE-79',
    where: 'POST /api/products/{id}/reviews, shown on the product page',
    whatHappens:
      'The review text is saved as entered and shown on the product page without being escaped, so markup in a review runs for everyone who views that product.',
    steps: [
      'Submit a review whose text contains a harmless script that shows an alert.',
      'Open the product page as a different user: the alert appears.',
    ],
    evidence: `Review text: <img src=x onerror=alert(document.domain)>
Product page as another user: alert shown, origin = staging.shoplab.example`,
    impact:
      'An attacker can act as any visitor who opens the page, including a support agent. Impact is limited by the HttpOnly session cookie, which stops the session being read directly.',
    fix: [
      'Escape review text when it is displayed. If some formatting is wanted, allow a short list of safe tags and remove everything else.',
      'Add a Content-Security-Policy that blocks inline script, so a missed case does not become a working attack.',
    ],
    detection:
      'Flag reviews that contain angle brackets or patterns such as onerror= or <script when they are saved, and review any CSP violation reports once a policy is in place.',
    retest: {
      status: 'Not in the included retest',
      note: 'The included retest covers critical and high findings. A retest of this one can be quoted separately.',
    },
  },
  {
    id: 'F-06',
    title: 'Error responses reveal internal details',
    severity: 'Low',
    cvss: { score: 3.7, vector: 'CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:L/I:N/A:N' },
    classification: 'OWASP API Security 2023 API8 (Security Misconfiguration) · CWE-209',
    where: 'Any route, when sent malformed JSON',
    whatHappens:
      'A malformed request returns a full error trace, including file paths and the name of an internal database host.',
    steps: ['Send a request with a broken JSON body to any API route.', 'The response body contains the trace.'],
    evidence: `HTTP/1.1 500 Internal Server Error
{"error":"Unexpected token } in JSON at position 17",
 "stack":"at /srv/app/routes/orders.js:42 ... db.internal.example:5432"}`,
    impact: 'Gives an attacker a map of the application and its infrastructure, which makes other attacks easier. No direct harm on its own.',
    fix: [
      'Return a short generic error to the client in every environment that faces users, and keep the detail in server logs.',
      'Run the application in its production mode outside development.',
    ],
    detection: 'Watch for a run of 500 responses to one client, which is usually someone probing with malformed input.',
    retest: {
      status: 'Not in the included retest',
      note: 'The included retest covers critical and high findings.',
    },
  },
];
