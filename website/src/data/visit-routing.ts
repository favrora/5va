import { business } from './business.ts';

// Contact methods match the visible Call and Text links. A service visit takes
// place at the customer's home, so there is no walk-in serviceLocation.
export const visitChannel = {
  '@type': 'ServiceChannel',
  servicePhone: { '@type': 'ContactPoint', telephone: business.phoneHref.slice(4) },
  serviceSmsNumber: { '@type': 'ContactPoint', telephone: business.smsHref.slice(4) },
};

export type SymptomLink = {
  label: string;
  href: `/blog/${string}/` | '#symptoms' | '#project-preparation';
};

interface VisitHelp {
  symptoms: [SymptomLink, SymptomLink, SymptomLink];
  example: string;
}

// Each example is a suggested description of a fault, never a customer quote.
export const visitHelp: Record<string, VisitHelp> = {
  'refrigerator-repair': {
    symptoms: [
      { label: 'Fridge warm but freezer still cold', href: '/blog/refrigerator-not-cooling/' },
      {
        label: 'Water under the drawers or on the floor',
        href: '/blog/refrigerator-leaking-water/',
      },
      {
        label: 'New buzzing, clicking or rattling',
        href: '/blog/refrigerator-making-noise-philadelphia/',
      },
    ],
    example:
      'My fridge got warm overnight, but the freezer is still cold. It’s a French-door model fitted between cabinets.',
  },
  'washer-repair': {
    symptoms: [
      { label: 'Water left in the drum', href: '/blog/washer-not-draining/' },
      {
        label: 'Washer drains but clothes are soaked',
        href: '/blog/washer-not-spinning-philadelphia/',
      },
      {
        label: 'Water leaking around the washer',
        href: '/blog/washer-leaking-water-philadelphia/',
      },
    ],
    example:
      'The washer stopped after rinsing. There’s water in the drum and the door is locked. The dryer is stacked on top.',
  },
  'dryer-repair': {
    symptoms: [
      { label: 'Drum turns but there’s no heat', href: '/blog/dryer-not-heating-philadelphia/' },
      { label: 'Dryer heats but clothes stay damp', href: '/blog/dryer-not-drying/' },
      { label: 'Dryer won’t start', href: '/blog/dryer-wont-start/' },
    ],
    example:
      'My electric dryer tumbles and gets warm. Towels used to dry in one cycle and now come out damp. The washer still spins as usual.',
  },
  'oven-stove-repair': {
    symptoms: [
      { label: 'Oven takes too long to heat', href: '/blog/oven-not-heating/' },
      { label: 'One burner or oven mode stopped working', href: '#symptoms' },
      { label: 'An error appears on the display', href: '#project-preparation' },
    ],
    example:
      'Our electric range still broils, but the oven stopped heating on Bake. The cooktop works and there’s no error on the display.',
  },
  'dishwasher-repair': {
    symptoms: [
      { label: 'Water covers the bottom of the tub', href: '/blog/dishwasher-not-draining/' },
      { label: 'Dishes still dirty after a cycle', href: '/blog/dishwasher-not-cleaning/' },
      { label: 'Water leaking onto the floor', href: '/blog/dishwasher-leaking/' },
    ],
    example:
      'The top rack comes out dirty, even when the lower rack is clean. The dishwasher finishes the cycle and drains.',
  },
  'freezer-repair': {
    symptoms: [
      { label: 'Food softening or temperature rising', href: '/blog/freezer-not-freezing/' },
      { label: 'Heavy frost or recurring ice', href: '/blog/how-to-defrost-a-freezer/' },
      { label: 'Freezer door or lid won’t seal', href: '#symptoms' },
    ],
    example:
      'My chest freezer is in the basement. There’s new frost along one edge of the lid and I first noticed soft food this morning.',
  },
  'microwave-repair': {
    symptoms: [
      {
        label: 'Microwave runs but food stays cold',
        href: '/blog/microwave-not-heating-philadelphia/',
      },
      { label: 'Microwave stops during use', href: '#project-preparation' },
      { label: 'Door damaged or won’t close', href: '#symptoms' },
    ],
    example:
      'Our over-the-range microwave counts down and the turntable moves, but food stayed cold. I have a photo of the model label.',
  },
  'ice-maker-repair': {
    symptoms: [
      { label: 'Water dispenses but the ice bin is empty', href: '/blog/ice-maker-not-working/' },
      { label: 'Ice in the bin won’t dispense', href: '#symptoms' },
      { label: 'Water leaking from the refrigerator', href: '/blog/refrigerator-leaking-water/' },
    ],
    example:
      'The bin has ice, but pressing the lever no longer dispenses it. Water still comes through the door and the freezer is cold.',
  },
};
