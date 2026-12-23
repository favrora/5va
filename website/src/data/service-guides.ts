type ServiceGuide = {
  label: string;
  href: `/blog/${string}`;
};

const compareCosts: ServiceGuide = {
  label: 'Compare your repair and replacement costs',
  href: '/blog/appliance-repair-or-replace/#repair-or-replace-calculator',
};

export const serviceGuides: Record<string, ServiceGuide[]> = {
  'refrigerator-repair': [
    { label: 'LG fridge warm or showing O FF', href: '/blog/lg-refrigerator-not-cooling/' },
    {
      label: 'What to do if your refrigerator is not cooling',
      href: '/blog/refrigerator-not-cooling/',
    },
    {
      label: 'Find where a refrigerator is leaking water',
      href: '/blog/refrigerator-leaking-water/',
    },
    {
      label: 'Identify when a refrigerator makes an unusual noise',
      href: '/blog/refrigerator-making-noise-philadelphia/',
    },
    { label: 'What affects refrigerator repair cost', href: '/blog/refrigerator-repair-cost/' },
    {
      label: 'Samsung refrigerator not cooling',
      href: '/blog/samsung-refrigerator-not-cooling/',
    },
    { label: 'Refrigerator freezing food', href: '/blog/refrigerator-freezing-food/' },
    { label: 'Water dispenses but the ice maker stopped', href: '/blog/ice-maker-not-working/' },
    {
      label: 'Replacing a refrigerator water filter',
      href: '/blog/fridge-water-filter-replacement/',
    },
  ],
  'washer-repair': [
    { label: 'LG washer shows OE or 0E', href: '/blog/lg-washer-oe-code/' },
    {
      label: 'Washer not filling with water',
      href: '/blog/washing-machine-not-filling-with-water/',
    },
    { label: 'Musty or sewer smells from a washer', href: '/blog/washing-machine-smells/' },
    { label: 'Washer making a loud noise', href: '/blog/washer-making-loud-noise/' },
    { label: 'Washer not draining', href: '/blog/washer-not-draining/' },
    { label: 'Washer not spinning', href: '/blog/washer-not-spinning-philadelphia/' },
    { label: 'Washer leaking water', href: '/blog/washer-leaking-water-philadelphia/' },
    { label: 'LG washer UE imbalance code', href: '/blog/lg-washer-ue-code/' },
    { label: 'Samsung washer SC or 5C drain code', href: '/blog/samsung-washer-sc-code/' },
    {
      label: 'What affects washing machine repair cost',
      href: '/blog/washing-machine-repair-cost/',
    },
  ],
  'dryer-repair': [
    { label: 'LG Flow Sense d80 after vent cleaning', href: '/blog/lg-dryer-d80-code/' },
    { label: 'Dryer drum won’t turn', href: '/blog/dryer-not-spinning/' },
    { label: 'Dryer smells like burning', href: '/blog/dryer-smells-like-burning/' },
    { label: 'Dryer vent and lint screen checks', href: '/blog/how-to-clean-dryer-vent/' },
    { label: 'Dryer squeaking during a cycle', href: '/blog/dryer-squeaking/' },
    { label: 'Dryer runs but clothes stay damp', href: '/blog/dryer-not-drying/' },
    { label: 'Dryer not heating', href: '/blog/dryer-not-heating-philadelphia/' },
    { label: 'Samsung dryer not heating', href: '/blog/samsung-dryer-not-heating/' },
    { label: 'Dryer won’t start', href: '/blog/dryer-wont-start/' },
    { label: 'What affects dryer repair cost', href: '/blog/dryer-repair-cost/' },
  ],
  'oven-stove-repair': [
    { label: 'Oven not heating', href: '/blog/oven-not-heating/' },
    compareCosts,
  ],
  'dishwasher-repair': [
    {
      label: 'Whirlpool dishwasher holding water after a cycle',
      href: '/blog/whirlpool-dishwasher-not-draining/',
    },
    { label: 'Dishwasher won’t turn on', href: '/blog/dishwasher-wont-turn-on/' },
    { label: 'Dishwasher leaves dishes wet', href: '/blog/dishwasher-not-drying/' },
    { label: 'Dishwasher odor by location', href: '/blog/dishwasher-smells/' },
    { label: 'Dishwasher leaking onto the floor', href: '/blog/dishwasher-leaking/' },
    { label: 'Dishwasher not draining', href: '/blog/dishwasher-not-draining/' },
    { label: 'Dishwasher not cleaning dishes', href: '/blog/dishwasher-not-cleaning/' },
    { label: 'Dishwasher not getting water', href: '/blog/dishwasher-not-getting-water/' },
    { label: 'Samsung dishwasher LC moisture code', href: '/blog/samsung-dishwasher-lc-code/' },
    { label: 'Bosch dishwasher E15 water detection code', href: '/blog/bosch-dishwasher-e15/' },
    { label: 'Bosch dishwasher E24 drain code', href: '/blog/bosch-dishwasher-e24/' },
    { label: 'What affects dishwasher repair cost', href: '/blog/dishwasher-repair-cost/' },
  ],
  'freezer-repair': [
    {
      label: 'Defrost a freezer and recognize recurring frost',
      href: '/blog/how-to-defrost-a-freezer/',
    },
    { label: 'Freezer not freezing', href: '/blog/freezer-not-freezing/' },
    compareCosts,
  ],
  'microwave-repair': [
    { label: 'Microwave not heating', href: '/blog/microwave-not-heating-philadelphia/' },
    compareCosts,
  ],
  'ice-maker-repair': [
    {
      label: 'Frigidaire ice maker stopped making ice',
      href: '/blog/frigidaire-refrigerator-ice-maker-not-working/',
    },
    {
      label: 'Samsung refrigerator ice maker checks',
      href: '/blog/samsung-ice-maker-not-working/',
    },
    { label: 'Whirlpool ice maker not working', href: '/blog/whirlpool-ice-maker-not-working/' },
    { label: 'Ice maker stopped but water still dispenses', href: '/blog/ice-maker-not-working/' },
    { label: 'If the freezer is also warming up', href: '/blog/freezer-not-freezing/' },
    { label: 'If the refrigerator is also warm', href: '/blog/refrigerator-not-cooling/' },
    compareCosts,
  ],
};

type LocalVisitLink = {
  label: string;
  href: `/service-areas/${string}`;
  detail: string;
};

export const serviceLocalLinks: Partial<Record<string, LocalVisitLink[]>> = {
  'refrigerator-repair': [
    {
      label: 'Abington refrigerator visits · 19001',
      href: '/service-areas/montgomery-county/#abington',
      detail: 'See what to share before a visit for a built-in refrigerator.',
    },
    {
      label: 'King of Prussia · 19406',
      href: '/service-areas/#zip-19406',
      detail: 'Check your service ZIP and tell us which compartment is warming up.',
    },
  ],
  'washer-repair': [
    {
      label: 'Willow Grove · 19090',
      href: '/service-areas/montgomery-county/#willow-grove',
      detail: 'Check coverage and what to tell us about a stacked washer in a closet.',
    },
    {
      label: 'Access for a washer visit',
      href: '/service-areas/pennsylvania/#access',
      detail: 'Prepare access and approval for a washer in a shared building or rental.',
    },
  ],
  'dryer-repair': [
    {
      label: 'Dryer repair in King of Prussia · 19406',
      href: '/service-areas/#zip-19406',
      detail: 'Check the service ZIP and share any basement stairs or narrow access.',
    },
    {
      label: 'Willow Grove · 19090 laundry visits',
      href: '/service-areas/montgomery-county/#willow-grove',
      detail: 'Confirm the service address and describe where the dryer is installed.',
    },
  ],
  'dishwasher-repair': [
    {
      label: 'Huntingdon Valley · 19006',
      href: '/service-areas/montgomery-county/#huntingdon-valley',
      detail: 'Check coverage and see what to share about a built-in dishwasher.',
    },
    {
      label: 'Preparing for a kitchen visit',
      href: '/service-areas/pennsylvania/#access',
      detail: 'Plan access to the kitchen and confirm who can approve the work.',
    },
  ],
  'freezer-repair': [
    {
      label: 'Freezer visits in King of Prussia · 19406',
      href: '/service-areas/#zip-19406',
      detail: 'Confirm your ZIP and tell us where the freezer is installed.',
    },
  ],
  'ice-maker-repair': [
    {
      label: 'Blue Bell appliance visits',
      href: '/service-areas/#zip-19422',
      detail: 'Check ZIP 19422 or 19424 and share any access restrictions around the refrigerator.',
    },
  ],
};

const laundryPhoto = {
  name: 'laundry',
  alt: 'Front-load dryer next to a top-load washer with wall plumbing behind them',
};

type ServiceProof = {
  photo: { name: string; alt: string };
  reviewer?: string;
};

// These are existing business-uploaded photos. The caption does not tie a photo to a review.
export const serviceProof: Partial<Record<string, ServiceProof>> = {
  'refrigerator-repair': {
    photo: {
      name: 'refrigerator',
      alt: 'Stainless French-door refrigerator with a red tool bag on the floor',
    },
    reviewer: 'Tim Kurb',
  },
  'washer-repair': {
    photo: laundryPhoto,
    reviewer: 'Sabina Haydarova',
  },
  'dryer-repair': {
    photo: laundryPhoto,
  },
  'oven-stove-repair': {
    photo: {
      name: 'range',
      alt: 'Stainless double-oven range beneath a patterned tile backsplash',
    },
  },
  'dishwasher-repair': {
    photo: {
      name: 'dishwasher',
      alt: 'Built-in stainless dishwasher with a red-and-white towel on the handle',
    },
    reviewer: 'Ashley Natalini',
  },
};
