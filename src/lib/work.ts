export const referenceProjects = [
  {
    slug: 'struct',
    title: 'Struct',
    context: 'Independent project',
    headline: 'Find out what connected devices are reporting.',
    summary: 'An independent project that explores how to collect and display readings from connected devices.',
    description: 'Struct is an independent project about device telemetry. It explores how to collect readings from connected devices, keep track of where they came from, and show them to the people running the devices.',
    cover: {
      src: '/images/work/struct-telemetry.png',
      width: 1893,
      height: 910,
      alt: 'The Struct dashboard showing a purple device telemetry chart beside the navigation.',
    },
    coverCaption: 'Struct’s device telemetry dashboard.',
    sections: [
      {
        title: 'What’s hard about it',
        body: 'Devices can send a lot of data. You still need to know which device sent a reading and how recent it is. If a device goes quiet, you also need to know whether it’s idle or has stopped reporting.',
      },
      {
        title: 'How it fits together',
        body: 'Struct looks at what happens between a device sending a reading and someone seeing it on a screen. Giving every device a consistent ID and every reading a clear format helps people trace the data back to the right device.',
      },
      {
        title: 'Questions we’re exploring',
        body: 'Where should late readings appear in the timeline? When should a reading be marked out of date? What do you need to see to figure out why a device stopped reporting?',
      },
    ],
    topics: ['Device telemetry', 'Collecting readings', 'Connected devices'],
  },
  {
    slug: 'medical-technology',
    title: 'Medical technology software',
    context: 'Past experience',
    headline: 'Tools for staff who manage connected devices.',
    summary: 'Past work on device management, staff tools, integrations, and AWS infrastructure.',
    description: 'This work comes from earlier software engineering at a medical technology company. It included staff applications, tools for connected devices, and the systems behind them.',
    cover: {
      src: '/images/work/twilight-hardware.png',
      width: 1920,
      height: 1080,
      alt: 'A SightGard Twilight controller and headset connected by a blue cable.',
    },
    coverCaption: 'SightGard Twilight hardware render.',
    gallery: [
      {
        src: '/images/work/twilight-results.png',
        width: 1280,
        height: 619,
        alt: 'The SightGard Twilight results chart alongside its test configuration panel.',
        caption: 'SightGard Twilight results screen.',
      },
      {
        src: '/images/work/simpleerg.avif',
        width: 713,
        height: 713,
        alt: 'Hands holding a phone displaying the SimpleERG waveform screen.',
        caption: 'SimpleERG mobile interface.',
      },
    ],
    sections: [
      {
        title: 'What staff used',
        body: 'The work included web apps, admin dashboards, and tools staff used every day. Staff also used the software to find and manage information about connected devices.',
      },
      {
        title: 'What ran behind the screens',
        body: 'The work covered AWS infrastructure, APIs, integrations, automation, and data processing. That included the screens staff used and the services that kept the information available.',
      },
      {
        title: 'What we took from it',
        body: 'Start by asking what staff need to decide. Then follow the information they need, from the screen back to where it comes from. That helps us decide what the software should do.',
      },
    ],
    topics: ['Full-stack development', 'AWS infrastructure', 'Staff tools'],
  },
] as const;

export const conceptProjects = [
  {
    slug: 'field-service',
    visual: 'dispatch',
    title: 'Field service scheduling',
    context: 'Example project',
    category: 'Web & mobile apps',
    headline: 'One schedule for the office and crews in the field.',
    summary: 'A web schedule for dispatchers and a mobile app for crews to see changes and mark jobs done.',
    description: 'Here’s how we’d help a field service company that schedules jobs by phone and spreadsheet. The office and crews would share one schedule and enter job updates in one place.',
    sections: [
      { title: 'How people would use it', body: 'Dispatchers would assign jobs and see which ones need attention. Technicians would see the day’s route, add notes, and mark jobs done from their phones.' },
      { title: 'How we’d build it', body: 'The office and the app would use the same work orders. We’d set who can see or edit them and keep a record of changes. If a phone loses its connection, it saves updates and syncs them when it’s back online.' },
    ],
    topics: ['Web dashboard', 'Mobile app', 'Offline sync'],
  },
  {
    slug: 'supplier-operations',
    visual: 'intake',
    title: 'Supplier requests',
    context: 'Example project',
    category: 'Automation & integrations',
    headline: 'See who’s handling each supplier request.',
    summary: 'One place to review requests, get approvals, and send orders to purchasing.',
    description: 'This example is for a team that handles supplier requests across email and purchasing tools. The app would show who owns each request, where it stands, and whether it made it into purchasing.',
    sections: [
      { title: 'What happens to a request', body: 'The app would check the details and send routine requests straight to purchasing. Anything that needs a closer look would go to an approver. Staff could see what happened or reopen a request if something changes.' },
      { title: 'Getting orders into purchasing', body: 'Each request would keep the same ID, so retrying a failed transfer wouldn’t create a second order. Staff could check which orders made it through and which need help.' },
    ],
    topics: ['Internal tool', 'Approvals', 'API integration'],
  },
  {
    slug: 'reporting-workspace',
    visual: 'reporting',
    title: 'Operations reporting',
    context: 'Example project',
    category: 'Data & reporting',
    headline: 'One place to check orders, stock, and shipments.',
    summary: 'A reporting app that pulls data from different tools and lets people check the records behind each number.',
    description: 'This example brings order, stock, and shipment data together. Teams would see numbers calculated the same way and could check where they came from.',
    sections: [
      { title: 'What teams would see', body: 'Staff could filter reports by location or date, open the records behind a number, and export what they’re looking at. Each report would show when the data was last updated.' },
      { title: 'What happens to the data', body: 'We’d set up imports that check for missing or invalid data. Each report would use the same definitions, so the team could add reports without rewriting the calculations.' },
    ],
    topics: ['Data imports', 'Reports', 'Shared calculations'],
  },
  {
    slug: 'platform-modernization',
    visual: 'migration',
    title: 'Replacing an older service',
    context: 'Example project',
    category: 'Cloud & software updates',
    headline: 'Replace older software while people keep using it.',
    summary: 'Move traffic to a new service in stages. Check that it works and keep a way to switch back.',
    description: 'This example is for a business that finds its main application hard to update. We’d replace one service first and leave the old version available while more traffic moves to the new one.',
    sections: [
      { title: 'What we’d move first', body: 'We’d pick a set of requests to move, check that the new service handles them the same way, and agree on when to switch back if we see problems.' },
      { title: 'How the team would run it', body: 'We’d automate deployment, track requests and errors, and write down how to pause or reverse a release. The team could use the same steps to move the next service.' },
    ],
    topics: ['Moving a service', 'Cloud deployments', 'Monitoring'],
  },
] as const;

export const projects = [...conceptProjects, ...referenceProjects];
