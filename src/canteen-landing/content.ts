export type Link = [text: string, href: string];
export type BitKind = 'samosa' | 'chai' | 'fries' | 'coin' | 'leaf';
export type FoodArtKind = 'thali' | 'samosa' | 'chai' | 'fries' | 'roll' | 'coffee';
export type StepIcon = 'tray' | 'upi' | 'flame' | 'bell';

export type MenuItem = {
  name: string;
  desc: string;
  price: number;
  tags: string[];
  tile: string;
  art: FoodArtKind;
};

export type Review = {
  stars: number;
  title: string;
  text: string;
  item: string;
  name: string;
  where: string;
  face: string;
};

export const DATA = {
  hero: {
    title: ['Skip the', 'queue'],
    sub: 'Order from your seat. Pay online. Pick up hot.',
    cta: 'Order now',
    pills: [
      { text: 'Pre-pay online', x: '-7%', y: '30%', r: -9 },
      { text: 'Ready when you arrive', x: '74%', y: '-2%', r: 4 },
      { text: 'No cash, no waiting', x: '78%', y: '79%', r: -6 },
    ],
    bits: [
      { k: 'samosa', x: '21%', y: '60%', s: 54, a: -24, t: 7 },
      { k: 'chai', x: '24%', y: '76%', s: 46, a: 0, t: 5.5 },
      { k: 'coin', x: '9%', y: '82%', s: 34, a: 0, t: 6.5 },
      { k: 'fries', x: '80%', y: '60%', s: 56, a: 18, t: 6 },
      { k: 'leaf', x: '88%', y: '79%', s: 40, a: 140, t: 7.5 },
      { k: 'samosa', x: '73%', y: '80%', s: 38, a: 20, t: 5 },
      { k: 'coin', x: '30%', y: '50%', s: 26, a: 0, t: 8 },
      { k: 'chai', x: '68%', y: '46%', s: 34, a: 10, t: 6.8 },
    ] as { k: BitKind; x: string; y: string; s: number; a: number; t: number }[],
  },
  ribbon: ['Skip the queue', 'Pre-order. Pre-pay.', 'Ready when you arrive', 'ADCET Canteen'],
  about: {
    label: 'About the canteen',
    text: 'We’re the ADCET campus canteen, now with one simple idea: your food should be waiting, not you. Pick your meal between classes, pay online, and walk in to a hot tray with your name on it.',
    facts: [
      { text: '0 queue', r: 5 },
      { text: 'Pre-paid', r: -6 },
      { text: 'Ready on arrival', r: 4 },
    ],
  },
  conveyor: [
    { tile: 'var(--hs-c-tomato)', food: 'thali' as FoodArtKind, alt: 'Hot campus thali plate' },
    { tile: 'var(--hs-c-ink)', ink: 'var(--hs-c-yellow)', big: '₹', note: ['Pay online', 'Zero cash'] },
    { tile: 'var(--hs-c-yellow)', food: 'chai' as FoodArtKind, alt: 'Cutting masala chai' },
    { tile: 'var(--hs-c-basil)', food: 'samosa' as FoodArtKind, alt: 'Crispy samosa plate' },
    { tile: 'var(--hs-c-paper)', ink: 'var(--hs-c-tomato)', big: '0 queue', note: ['Order ahead', 'Every break'] },
    { tile: 'var(--hs-c-yellow)', food: 'fries' as FoodArtKind, alt: 'Crispy canteen fries' },
    { tile: 'var(--hs-c-tomato)', ink: 'var(--hs-c-cream)', big: 'Pre-pay', note: ['Pick up hot', 'At counter'] },
    { tile: 'var(--hs-c-sand)', food: 'thali' as FoodArtKind, alt: 'Fresh canteen thali' },
  ] as {
    tile: string;
    ink?: string;
    food?: FoodArtKind;
    alt?: string;
    big?: string;
    note?: [string, string];
  }[],
  menu: {
    label: 'Today’s menu',
    title: ['Fresh from', 'the counter'],
    filters: ['All', 'Snacks', 'Meals', 'Drinks', 'Veg', 'Spicy'],
    items: [
      {
        name: 'Veg Thali',
        desc: 'Dal · Sabzi · 3 rotis · Steamed rice',
        price: 80,
        tags: ['Meals', 'Veg'],
        tile: 'var(--hs-c-yellow)',
        art: 'thali',
      },
      {
        name: 'Samosa Plate',
        desc: 'Two crisp samosas · Mint & tamarind chutney',
        price: 30,
        tags: ['Snacks', 'Veg', 'Spicy'],
        tile: 'var(--hs-c-tomato)',
        art: 'samosa',
      },
      {
        name: 'Masala Chai',
        desc: 'Fresh ginger · Cardamom · Steaming cup',
        price: 15,
        tags: ['Drinks', 'Veg'],
        tile: 'var(--hs-c-ink)',
        art: 'chai',
      },
      {
        name: 'Fries',
        desc: 'Crisp potato fries · Spiced peri-peri dust',
        price: 50,
        tags: ['Snacks', 'Veg', 'Spicy'],
        tile: 'var(--hs-c-basil)',
        art: 'fries',
      },
      {
        name: 'Paneer Roll',
        desc: 'Grilled paneer · Paratha · Mint dressing',
        price: 60,
        tags: ['Meals', 'Snacks', 'Veg', 'Spicy'],
        tile: 'var(--hs-c-sand)',
        art: 'roll',
      },
      {
        name: 'Cold Coffee',
        desc: 'Chilled coffee · Creamy milk · Cocoa dusting',
        price: 40,
        tags: ['Drinks', 'Veg'],
        tile: 'var(--hs-c-yellow)',
        art: 'coffee',
      },
    ] as MenuItem[],
    end: {
      title: ['Can’t pick?', 'Pre-order it all.'],
      pills: ['Any time', 'Pay online'],
      cta: 'Order now',
    },
  },
  delivery: {
    label: 'How it works',
    title: ['From craving', 'to counter'],
    minutes: 10,
    steps: [
      {
        a: 'Pick',
        b: 'a meal',
        icon: 'tray',
        text: 'Choose from the menu between classes before the break rush begins.',
        status: 'Order placed',
        x: '52%',
        pad: '7%',
      },
      {
        a: 'Pay',
        b: 'online',
        icon: 'upi',
        text: 'Pay online in seconds — no cash, no coins, no change needed.',
        status: 'Paid',
        x: '13%',
        pad: '3%',
      },
      {
        a: 'Cook',
        b: 'it hot',
        icon: 'flame',
        text: 'The kitchen prepares your tray fresh for your arrival slot.',
        status: 'In the kitchen',
        x: '42%',
        pad: '14%',
      },
      {
        a: 'Walk',
        b: 'in',
        icon: 'bell',
        text: 'Collect your meal at the counter without queueing.',
        status: 'Ready for pickup',
        x: '18%',
        pad: '9%',
      },
    ] as {
      a: string;
      b: string;
      icon: StepIcon;
      text: string;
      status: string;
      x: string;
      pad: string;
    }[],
    end: 'Ready!',
  },
  reviews: {
    label: 'Reviews',
    title: ['Said between', 'classes'],
    stats: [
      { value: 4.8, decimals: 1, suffix: '', label: 'rating' },
      { value: 2, decimals: 0, suffix: ' min', label: 'avg. wait' },
      { value: 95, decimals: 0, suffix: '%', label: 'picked up on time' },
    ],
    items: [
      {
        stars: 5,
        title: 'Walked past the entire 12:30 lunch crowd.',
        text: 'Ordered my Veg Thali five minutes before the lab ended. By the time I reached the counter my tray was steaming and ready. Best upgrade on campus.',
        item: 'Veg Thali',
        name: 'Aarav P.',
        where: 'CSE, 3rd year',
        face: 'var(--hs-c-yellow)',
      },
      {
        stars: 5,
        title: 'No more hunting for ₹15 change between lectures.',
        text: 'Used to miss half the short break waiting just to pay for chai and samosas. Now it is pre-paid from the classroom bench and picked up in two minutes.',
        item: 'Masala Chai & Samosa',
        name: 'Sneha M.',
        where: 'ENTC, 2nd year',
        face: 'var(--hs-c-basil)',
      },
      {
        stars: 5,
        title: 'The Paneer Roll is actually hot when you reach.',
        text: 'Placed the order right after submitting my assignment. Walked down to the canteen, showed the token at the counter, and went straight to the table.',
        item: 'Paneer Roll',
        name: 'Rohan D.',
        where: 'Mech, 4th year',
        face: 'var(--hs-c-sand)',
      },
      {
        stars: 5,
        title: 'Saved our project group during viva prep.',
        text: 'Four cold coffees and two plates of fries ordered together from the library. Zero confusion at the cash desk and everything arrived on one tray.',
        item: 'Cold Coffee & Fries',
        name: 'Tanvi K.',
        where: 'AIDS, 3rd year',
        face: 'var(--hs-c-yellow)',
      },
      {
        stars: 4,
        title: 'Fastest counter pickup in the whole college.',
        text: 'Four stars only because the samosas are too tempting during 10am breaks. Super smooth when the whole block empties out at lunch.',
        item: 'Samosa Plate',
        name: 'Omkar S.',
        where: 'Civil, 2nd year',
        face: 'var(--hs-c-basil)',
      },
    ] as Review[],
  },
  faq: {
    label: 'Frequently asked',
    title: ['Fair', 'questions'],
    items: [
      {
        q: 'How does pre-ordering work?',
        a: 'Browse today’s menu, add your items in the ordering dashboard, and pay online. Your order goes straight to the canteen kitchen and a pickup token is issued for the counter.',
      },
      {
        q: 'How do I pay for my meal?',
        a: 'All orders are pre-paid online at checkout, so you don’t need to carry cash or wait for change at the counter.',
      },
      {
        q: 'What if I arrive a few minutes late?',
        a: 'Your tray is held safely at the pickup counter for your break window. Just show your order token when you walk in.',
      },
      {
        q: 'Can I cancel an order after placing it?',
        a: 'Orders can be cancelled before the kitchen starts preparing your items. Once preparation begins, fresh food cannot be cancelled.',
      },
      {
        q: 'What are the canteen timings?',
        a: 'ADCET Canteen is open Mon–Sat, 8am – 6pm. Pre-orders are accepted throughout serving hours.',
      },
      {
        q: 'Where do I collect my order?',
        a: 'Head straight to the dedicated Pre-Order Pickup counter inside ADCET Canteen and show your digital token.',
      },
    ],
  },
  order: {
    title: 'Hungry yet?',
    pills: ['Pre-pay online', 'Skip the queue'],
    lead: 'Pick your meal now. It’ll be hot when you arrive.',
    cta: 'Order now',
    doorSays: 'Ready!',
  },
  footer: {
    say: ['Okay, that’s', 'enough queue talk.'],
    cta: 'Order now',
    hoursLabel: 'Canteen hours',
    hoursValue: 'Mon–Sat · 8am – 6pm',
    cols: [
      {
        title: 'Menu',
        links: [
          ['Today’s menu', '#hs-menu'],
          ['How it works', '#hs-delivery'],
          ['Reviews', '#hs-reviews'],
          ['Questions', '#hs-faq'],
        ] as Link[],
      },
      {
        title: 'Hours',
        rows: [
          ['Mon–Sat', '8am – 6pm'],
          ['Sunday', 'Closed'],
        ],
      },
      {
        title: 'Counter',
        rows: [['ADCET Canteen'], ['Pre-Order Pickup'], ['Pay online'], ['Zero queue']],
      },
    ] as { title: string; links?: Link[]; rows?: string[][] }[],
    legal: ['© 2026 ADCET Canteen', 'Pre-order & pre-pay portal.'],
    brand: 'ADCET CANTEEN',
  },
};

export const money = (n: number) => '₹' + n;
export const pad2 = (n: number) => String(n).padStart(2, '0');
