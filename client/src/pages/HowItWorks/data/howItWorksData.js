import {
  Gem,
  Crown,
  Sparkles,
  Bot,
  Globe,
  Type,
  Scissors,
  KeyRound,
  CalendarClock,
  LayoutGrid,
  UserCheck,
  ArrowLeftRight,
  ArrowRightLeft,
  BadgeDollarSign,
  Gavel,
  Search,
  Building2,
  Briefcase,
  Users,
  FileCheck2,
  Lightbulb,
  BookOpen,
  ShieldCheck,
  FlaskConical,
  Palette,
  BarChart3,
  Layers,
  Handshake,
  ServerCog,
  Store,
  Code2,
  Info,
  FileText,
  MessageSquareQuote,
  BookOpenText,
} from 'lucide-react';

export const formatTwoDigits = (num) => String(num).padStart(2, '0');

export const tickCountdown = (prev) => {
  if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
  if (prev.minutes > 0) {
    return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
  }
  if (prev.hours > 0) {
    return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
  }
  if (prev.days > 0) {
    return {
      ...prev,
      days: prev.days - 1,
      hours: 23,
      minutes: 59,
      seconds: 59,
    };
  }
  return prev;
};

export const HEADER_NAV_LINKS = [
  { href: '#services', label: 'Register Domains' },
  { href: '#contests-how-it-works', label: 'Naming & Branding' },
  { href: '#footer', label: 'Partners' },
  { href: '#faq', label: 'About' },
];

export const PREMIUM_MARKETPLACES = [
  {
    title: 'Premium Domain Marketplace',
    description:
      'Explore 400K+ expert-curated, brandable domains to elevate your business.',
    Icon: Gem,
  },
  {
    title: 'Ultra Premium Marketplace',
    description:
      "Discover the world's most coveted and powerful domains for top-tier brands.",
    Icon: Crown,
  },
  {
    title: 'Sapphire Marketplace',
    description:
      'Find one-word domains with modern extensions like .ai, .io, and .xyz.',
    Icon: Sparkles,
  },
];

export const TOP_DOMAIN_COLLECTIONS = [
  { label: 'AI Domains', badge: 'Popular', Icon: Bot },
  { label: 'SI Domains', badge: 'Hot', Icon: Globe },
  { label: 'Premium SI Domains', Icon: Sparkles },
  { label: 'One-Word Domains', Icon: Type },
  { label: 'Short Domains', Icon: Scissors },
  { label: 'Domains for Rent', Icon: KeyRound },
  { label: 'Lease-to-Own Domains', Icon: CalendarClock },
  { label: 'All Domain Collections', Icon: LayoutGrid },
];

export const DOMAIN_SERVICES_MENU = [
  { label: 'Domain Broker', Icon: UserCheck },
  { label: 'AtomPay', Icon: ArrowLeftRight },
  { label: 'Domain Appraisal', Icon: BadgeDollarSign },
  { label: 'Domain Auctions', Icon: Gavel },
];

export const REGISTER_DOMAIN_ITEMS = [
  {
    title: 'Register a Domain',
    description:
      'Find and register the perfect domain with our domain registrar.',
    Icon: Globe,
  },
  {
    title: 'AI Domain Name Generator',
    description: 'Get hundreds of smart domain ideas in seconds.',
    Icon: Sparkles,
  },
  {
    title: 'Transfer a Domain',
    description: 'Move your domain to Atom quickly and securely.',
    Icon: ArrowRightLeft,
  },
];

export const POPULAR_DOMAIN_EXTENSIONS = [
  '.com',
  '.ai',
  '.si',
  '.io',
  '.co',
  '.net',
  '.dev',
  '.app',
];

export const EXPLORE_MORE_REGISTER = [
  {
    label: 'Schedule Domain Transfers',
    badge: 'New',
    Icon: CalendarClock,
  },
  {
    label: 'WHOIS Domain Lookup',
    Icon: Search,
  },
];

export const NAMING_BRANDING_ITEMS = [
  {
    title: 'Name Your Company',
    description: 'AI names, premium domains, and human experts - one flow.',
    Icon: Building2,
  },
  {
    title: 'Hire Our Naming Agency',
    description: 'Get agency-level naming without agency fees.',
    Icon: Briefcase,
  },
  {
    title: 'Human Naming Contests',
    description: 'Add human brainstorming to get powerful name ideas.',
    Icon: Users,
  },
];

export const NAMING_FREE_TOOLS = [
  { label: 'LLC Formation', Icon: FileCheck2 },
  { label: 'AI Naming Contest', Icon: Sparkles },
  { label: 'Business Name Generator', Icon: Lightbulb },
  { label: 'How to Name a Business/Product', Icon: BookOpen },
  { label: 'Trademark Search', Icon: ShieldCheck },
  { label: 'AI Name Testing', Icon: FlaskConical },
  { label: 'AI Logo Generator', Icon: Palette },
  { label: 'AI Audience Testing', Icon: BarChart3 },
  { label: 'Build a Brand', Icon: Layers },
];

export const PARTNERS_MENU_ITEMS = [
  {
    title: 'Partner With Atom',
    description: 'Learn more about our full partner ecosystem.',
    column: 'left',
    Icon: Handshake,
  },
  {
    title: 'MCP Server',
    description:
      'Access premium domains, availability checks, and trademark data.',
    column: 'left',
    Icon: ServerCog,
  },
  {
    title: 'White Label Marketplace',
    description:
      'Offer a turnkey branded domain marketplace on your site.',
    column: 'right',
    Icon: Store,
  },
  {
    title: 'Partnership APIs',
    description: 'Share our premium domains with your clients.',
    column: 'right',
    Icon: Code2,
  },
];

export const ABOUT_MENU_MAIN = {
  title: 'About Us',
  description:
    'Learn about Atom.com, our mission, and the team helping businesses find the perfect name.',
  Icon: Info,
};

export const ABOUT_MENU_LINKS = [
  { label: 'Case Studies', Icon: FileText },
  { label: 'Testimonials', Icon: MessageSquareQuote },
  { label: 'Blog', Icon: BookOpenText },
];

export const CONTEST_STEPS = [
  {
    step: 'Step 1',
    text: 'Fill out your Naming Brief and begin receiving name ideas in minutes',
    arrowKey: null,
  },
  {
    step: 'Step 2',
    text: 'Rate the submissions and provide feedback to ceatives. Creatives submit even more names based on your feedback.',
    arrowKey: 'arrow1',
  },
  {
    step: 'Step 3',
    text: 'Our team helps you test your favorite names with your target audience.We also assist with Trademark screening.',
    arrowKey: 'arrow2',
  },
  {
    step: 'Step 4',
    text: 'Pick a Winner. The winner gets paid for their submission.',
    arrowKey: 'arrow3',
  },
];

export const FAQ_TABS = [
  { id: 'Launching A Contest', label: 'Launching A Contest' },
  { id: 'Buying From Marketplace', label: 'Buying From Marketplace' },
  { id: 'Managed Contests', label: 'Managed Contests' },
  { id: 'For-creatives', label: 'For Creatives' },
];

export const FAQ_SECTIONS = [
  {
    id: 'Launching A Contest',
    title: 'Launching A Contest',
    items: [
      {
        q: 'How long does it take to start receiving submissions?',
        a: 'For Naming contests, you will start receiving your submissions within few minutes of launching your contest. Since our creatives are located across the globe, you can expect to receive submissions 24 X 7 throughout the duration of the brainstorming phase.',
      },
      {
        q: 'How long do Naming Contests last?',
        a: 'You can choose a duration from 1 day to 7 days. We recommend a duration of 3 Days or 5 Days. This allows for sufficient time for entry submission as well as brainstorming with creatives. If you take advantage of our validation services such as Audience Testing and Trademark Research, both will be an additional 4-7 days (3-5 business days for Audience Testing and 1-2 business days for Trademark Research).',
      },
      {
        q: 'Where are the creatives located?',
        a: 'About 70% of our Creatives are located in the United States and other English speaking countries (i.e. United Kingdom, Canada, and Australia.). We utilize an advanced rating score algorithm to ensure that high quality creatives receive more opportunities to participate in our contests.',
      },
      {
        q: 'What if I do not like any submissions?',
        a: [
          {
            type: 'paragraph',
            content:
              'While it is unusually rare that you will not like any names provided, we have a few options in case this problem occurs:',
          },
          {
            type: 'list',
            items: [
              {
                content:
                  'If the contest ends and you have not yet found a name that you’d like to move forward with, we can provide a complimentary extension of your contest as well as a complimentary consultation with one of our branding consultants (a $99 value).',
              },
              {
                content:
                  'By exploring our premium domain marketplace you can apply the contest award towards the purchase of any name listed for sale.',
              },
              {
                content: [
                  {
                    text: 'If you choose the Gold package or Platinum package and keep the contest as ‘Not Guaranteed’, you can request a partial refund if you choose not to move forward with any name from your project. (Please note that the refund is for the contest award). Here is a link to our ',
                  },
                  {
                    text: 'Refund Policy',
                    href: 'https://www.atom.com/help/article/refund-policy-for-contests',
                  },
                  { text: '.' },
                ],
              },
            ],
          },
        ],
      },
      {
        q: 'How much does it cost?',
        a: [
          {
            type: 'paragraph',
            content: [
              {
                text: 'Our naming competitions start at $299, and our logo design competitions start at $299. Also, there are three additional contest levels that each offer more features and benefits. See our ',
              },
              {
                text: 'Pricing Page',
                href: 'https://www.atom.com/pricing',
              },
              { text: ' for details' },
            ],
          },
        ],
      },
      {
        q: 'I need both a Name and a Logo. Do you offer any discount for multiple contests?',
        a: [
          {
            type: 'paragraph',
            content: [
              {
                text: 'Yes! We have many contest bundles - our most popular being our Name, Tagline, and Logo bundle. Bundles allow you to purchase multiple contests at one time and save as much as from $75 - $400. You can learn more about our bundle options on our ',
              },
              {
                text: 'Pricing Page',
                href: 'https://www.atom.com/pricing.php?bundle-id=4',
              },
              { text: '.' },
            ],
          },
        ],
      },
      {
        q: 'What if I want to keep my business idea private?',
        a: 'You can select a Non Disclosure Agreement (NDA) option at the time of launching your competition. This will ensure that only those contestants who agree to the NDA will be able to read your project brief and participate in the contest. The contest details will be kept private from other users, as well as search engines.',
      },
      {
        q: 'Can you serve customers outside the US?',
        a: 'Absolutely, Atom services organizations across the globe. Our customers come from many countries, such as the United States, Australia, Canada, Europe, India, and MENA. We’ve helped more than 25,000 customers around the world.',
      },
      {
        q: 'Can I see any examples?',
        a: [
          {
            type: 'paragraph',
            content:
              'Our creatives have submitted more than 6 Million names and thousands of logos on our platform. Here are some examples of Names, Taglines, and Logos that were submitted in recent contests.',
          },
          {
            type: 'list',
            items: [
              {
                content: [
                  {
                    text: 'Name Examples',
                    href: 'https://www.atom.com/Name-Ideas',
                  },
                ],
              },
              {
                content: [
                  {
                    text: 'Tagline Examples',
                    href: 'https://www.atom.com/tagline-slogan-ideas',
                  },
                ],
              },
              {
                content: [
                  {
                    text: 'Logo Examples',
                    href: 'https://www.atom.com/logo-design-examples',
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'Buying From Marketplace',
    title: 'Buying From Marketplace',
    items: [
      {
        q: 'What’s included with a Domain Purchase?',
        a: 'When you purchase a domain from our premium domain marketplace, you will receive the exact match .com URL, a complimentary logo design (along with all source files), as well as a complimentary Trademark report and Audience Testing if you’re interested in validating your name.',
      },
      {
        q: 'How does the Domain transfer process work?',
        a: 'Once you purchase a Domain, our transfer specialists will reach out to you (typically on the same business day). In most cases we can transfer the domain to your preferred registrar (such as GoDaddy). Once we confirm the transfer details with you, the transfers are typically initiated to your account within 1 business day.',
      },
      {
        q: 'If I purchase a Domain on installments, can I start using it to setup my website?',
        a: 'We offer Lease to Own plans for many domains in our Marketplace. If you purchase a domain on a Lease to Own plan, we hold the domain in an Escrow account until it is fully paid off. However our team can assist you with making any changes to the domains (such as Nameserver changes), so that you can start using the domain right away after making your first installment payment.',
      },
    ],
  },
  {
    id: 'Managed Contests',
    title: 'Managed Contests',
    items: [
      {
        q: 'What are Managed Contests?',
        a: [
          {
            type: 'paragraph',
            content:
              "The 'Managed' option is a fully managed service by Atom Branding experts. It includes a formal brief preparation by Atom team and management of your contest. Managed Contests are a great fit for companies that are looking for an 'Agency' like experience and they do not want to manage the contest directly.",
          },
          {
            type: 'paragraph',
            content:
              'Our branding team has directly managed hundreds of branding projects and has learned several best practices that lead to successful project outcomes. Our team will apply all best practices towards the management of your branding project.',
          },
          {
            type: 'paragraph',
            content: [
              { text: 'Learn more about our ' },
              {
                text: 'Managed Contest Service',
                href: 'https://www.atom.com/managed-contests',
              },
            ],
          },
        ],
      },
      {
        q: 'What’s a typical timeline for a Managed Contest?',
        a: [
          {
            type: 'paragraph',
            content: 'The overall process takes 12-13 days.',
          },
          {
            type: 'list',
            items: [
              {
                content:
                  'The Managed projects start with a project kick-off call with your Branding Consultant. You can schedule this call online immediately after making your payment.',
              },
              {
                content:
                  'After your kick-off call, the Branding consultant will write your project brief and send for your approval within 1 business day.',
              },
              {
                content:
                  'Upon your approval, the contest will go live. The branding consultant will help manage your project throughout the brainstorming phase (typically 5 days).',
              },
              {
                content:
                  'Upon the completion of brainstorming phase, the branding consultant will work with you to test the top 3 names from your Shortlist (1-5 Days). In addition, the branding consultant will coordinate the detailed Trademark screening (1-3 days)',
              },
            ],
          },
        ],
      },
      {
        q: 'How much do Managed Contests cost?',
        a: [
          {
            type: 'paragraph',
            content:
              'We offer two levels of Managed Contests. Standard ($1499) and Enterprise ($2999). The Enterprise managed contest includes:',
          },
          {
            type: 'list',
            items: [
              {
                content:
                  'A $1000 award amount (instead of $300), which will attract our top Creatives and provide more options to choose from.',
              },
              {
                content:
                  'We will ensure a senior member of our branding team is assigned to your project and this branding team will invest about 30x more time in the day-to-day management of your project.',
              },
              {
                content:
                  'You will receive a high-end Trademark report that includes recommendations for your audience too.',
              },
              {
                content: [
                  { text: 'Here is a link to our ' },
                  {
                    text: 'Pricing page',
                    href: 'https://www.atom.com/views/contests/create/managed_contests.php',
                  },
                  {
                    text: ' with a detailed comparison of the two packages.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        q: 'Where are the Branding Consultants located?',
        a: 'All our branding consultants are based in our Headquarters (Hoffman Estates, IL). Our branding consultants have many years of experience in managing hundreds of branding projects for companies ranging from early stage startups to Fortune 500 corporations.',
      },
    ],
  },
  {
    id: 'For-creatives',
    title: 'For Creatives',
    items: [
      {
        q: 'Can anyone join your platform?',
        a: [
          {
            type: 'paragraph',
            content: [
              { text: "We are open to anyone to signup. However, we have an extensive '" },
              {
                text: 'Quality Scoring',
                href: 'https://www.atom.com/help/article/percentile-ranking-score',
              },
              {
                text: "' process which ensures that high quality creatives have the ability to continue to participate in the platform. On the other hand, we limit the participation from those creatives who do not consistently receive high ratings.",
              },
            ],
          },
        ],
      },
      {
        q: 'Can I start participating immediately upon signing up?',
        a: "When you initially signup, you are assigned few contests to assess your overall quality of submissions. Based upon the quality of your submissions, you will continue to be assigned additional contests. Once you have received enough high ratings on your submissions, your account will be upgraded to 'Full Access', so that you can begin participating in all open contests.",
      },
      {
        q: 'How Do I Get Paid?',
        a: 'We handle creative payouts via Paypal or Payoneer. Depending upon your country of residence, we may require additional documentation to verify your identity as well as your Tax status.',
      },
    ],
  },
];

export const CATEGORY_TAGS = [
  'Tech',
  'Clothing',
  'Finance',
  'Real Estate',
  'Crypto',
  'Short',
  'One word',
];

export const DRAWER_ITEMS = [
  { href: '#top', label: '• Start here' },
  { href: '#services', label: '• Ways to work together' },
  { href: '#process', label: '• The four project steps' },
  { href: '#faq', label: '• Common questions' },
  { href: '#search-domains', label: '• Find a name' },
];

export const INITIAL_CHAT_MESSAGES = [
  {
    sender: 'bot',
    text: 'Hello! Tell us a little about the idea you are working on, and we will point you in the right direction.',
  },
];

export const FOOTER_COLUMNS = [
  [
    {
      heading: 'Premium Domains',
      links: [
        'Premium Domains for Sale',
        'Ultra Premium Domains',
        'Sapphire Domains',
        'Premium .ai Domains',
        'Premium .si Domains',
        'One Word Domains',
        'Short Domains',
        '3 Letter Domains',
        '4 Letter Domains',
        '5 Letter Domains',
        '6 Letter Domains',
        '7 Letter Domains',
        'Aged Domains',
        'Aftermarket Domains',
        'Expired Domains',
        'ccTLD Domains',
        'All Domain Collections',
      ],
    },
    {
      heading: 'Domain Services',
      links: ['Domain Broker', 'Domains for Rent', 'Domain Auctions'],
    },
  ],
  [
    {
      heading: 'Register Domains',
      links: [
        'Register a Domain',
        'Domain Extensions',
        'Transfer a Domain',
        'Schedule Domain Transfers',
      ],
    },
    {
      heading: 'Domain Tools',
      links: [
        'Domain Name Generator',
        'Domain Appraisal',
        'WHOIS Lookup',
        'AtomRadar (Domain Research)',
      ],
    },
  ],
  [
    {
      heading: 'Naming & Branding',
      links: [
        'Name Your Company',
        'Business Name Generator',
        'Human Naming Contests',
        'AI Naming Contest',
        'Hire Our Naming Agency',
        'Audience Research',
        'AI Audience Testing',
        'Slogan & Tagline Ideas',
        'How to Name a Business',
      ],
    },
    {
      heading: 'Branding',
      links: [
        'Brand Identity Design',
        'AI Logo Generator',
        'Build a Brand',
        'Startup Toolkit',
      ],
    },
    {
      heading: 'Brand Protection',
      links: [
        'Free Trademark Checker',
        'Premium Trademark Reports',
        'Brand Monitoring',
      ],
    },
  ],
  [
    {
      heading: 'Sell Domains',
      links: [
        'Become a Seller',
        'Domain Selling Info',
        'Ultra Premium Seller Info',
        'Sapphire Marketplace',
        'ccTLD Marketplace',
        'AtomPay',
      ],
    },
    {
      heading: 'Creatives',
      links: [
        'Become a Creative',
        'Active Contests',
        'Recent Winners',
        'Creative FAQs',
        'Discussion Forum',
      ],
    },
  ],
  [
    {
      heading: 'Atom',
      links: [
        'About',
        'Contact',
        'Case Studies',
        'Testimonials',
        'Blog',
        'Careers',
      ],
    },
    {
      heading: 'Support',
      links: ['Customer Support', 'Help & FAQs', 'Report Abuse'],
    },
    {
      heading: 'Partner with Us',
      links: [
        'AtomConnect Partnership Program',
        'Distribution Network API',
        'Affiliate Program',
        'MCP Server',
        'White Label Marketplace',
      ],
    },
    {
      heading: 'Legal',
      links: [
        'Terms of Service',
        'Privacy Policy',
        'Cookie Policy',
        'Terms & Agreements',
      ],
    },
  ],
];