import { lgLaundryGuides } from './lg-laundry-guides.ts';
import { articles as existingArticles, services } from './content.ts';
import { localGuides } from './local-guides.ts';
import { costGuides } from './cost-guides.ts';
import { symptomGuides } from './symptom-guides.ts';
import { repairSymptomGuides } from './repair-symptom-guides.ts';
import { dryerSqueakingGuide } from './high-demand-dryer-guide.ts';
import { washerOdorGuide } from './high-demand-washer-guide.ts';
import { novemberColdGuides } from './november-cold-guides.ts';
import { novemberDishwasherGuides } from './november-dishwasher-guides.ts';
import { novemberLaundryGuides } from './november-laundry-guides.ts';
import { novemberDryerVentGuide } from './november-dryer-vent-guide.ts';
import { brandCodeGuides } from './brand-code-guides.ts';
import { brandModelGuides } from './brand-model-guides.ts';
import { lgCoolingGuide } from './lg-cooling-guide.ts';
import { whirlpoolDrainGuide } from './whirlpool-drain-guide.ts';
import { frigidaireIceGuide } from './frigidaire-ice-guide.ts';
export interface JournalSection {
  anchor?: string;
  heading: string;
  paragraphs: string[];
  questions?: string[];
  links?: { label: string; href: string }[];
  table?: { caption: string; headings: string[]; rows: string[][] };
}
export interface JournalArticle {
  slug: string;
  title: string;
  seoTitle: string;
  category: string;
  description: string;
  sections: JournalSection[];
  publishedOn?: string;
  updatedOn?: string;
  sources: { title: string; url: string }[];
  primaryKeyword: string;
  relatedServices: string[];
  faqs: { q: string; a: string }[];
  takeaway: string;
  wordCount: number;
  readTime: string;
  icon: string;
  group: 'kitchen' | 'laundry' | 'planning';
  image: string;
  imageAlt: string;
}
const metadata: Record<
  string,
  { primaryKeyword: string; relatedServices: string[]; takeaway: string }
> = {
  'refrigerator-not-cooling': {
    primaryKeyword: 'refrigerator not cooling',
    relatedServices: ['refrigerator-repair', 'freezer-repair'],
    takeaway:
      'Protect food first. Record cooling behavior and check only visible controls, door closure, and air vents before arranging an assessment.',
  },
  'washer-not-draining': {
    primaryKeyword: 'washing machine not draining',
    relatedServices: ['washer-repair'],
    takeaway:
      'Distinguish wet clothes from standing water, note the cycle and error code, and avoid opening components or repeating cycles on a leaking machine.',
  },
  'appliance-repair-or-replace': {
    primaryKeyword: 'repair or replace appliance',
    relatedServices: ['refrigerator-repair', 'washer-repair', 'oven-stove-repair'],
    takeaway:
      'Compare an assessed repair with the full replacement cost, including delivery, installation, fit, and removal. 5VA repairs appliances; we do not sell replacements or retail parts.',
  },
};
const titles: Record<string, string> = {
  'lg-dryer-d80-code': 'LG Dryer d80 Code After Vent Cleaning? Flow Sense Guide | 5VA',
  'lg-washer-oe-code': 'LG Washer OE Code: Front Load vs Top Load Drain Checks | 5VA',
  'frigidaire-refrigerator-ice-maker-not-working':
    'Frigidaire Refrigerator Ice Maker Not Working? Model Checks | 5VA',
  'whirlpool-dishwasher-not-draining':
    'Whirlpool Dishwasher Not Draining? Water After a Cycle | 5VA',
  'lg-refrigerator-not-cooling': 'LG Refrigerator Not Cooling? O FF & Freezer Checks | 5VA',
  'samsung-dryer-not-heating': 'Samsung Dryer Not Heating? Check the Cycle and Symptoms | 5VA',
  'lg-washer-ue-code': 'LG Washer UE Code: Load Balance and Spin Checks | 5VA',
  'whirlpool-ice-maker-not-working': 'Whirlpool Ice Maker Not Working? Water and Ice Checks | 5VA',
  'samsung-washer-sc-code': 'Samsung Washer SC or 5C Code: Drain Checks | 5VA',
  'samsung-dishwasher-lc-code': 'Samsung Dishwasher LC Code: Safe Leak Checks | 5VA',
  'samsung-refrigerator-not-cooling': 'Samsung Refrigerator Not Cooling? What to Check | 5VA',
  'bosch-dishwasher-e15': 'Bosch Dishwasher E15: What to Do After a Leak Alert | 5VA',
  'bosch-dishwasher-e24': 'Bosch Dishwasher E24: Drain Path and Filter Checks | 5VA',
  'refrigerator-freezing-food': 'Refrigerator Freezing Food? Check Cold Spots and Settings | 5VA',
  'dishwasher-not-getting-water': 'Dishwasher Not Getting Water? How to Spot a Fill Fault | 5VA',
  'fridge-water-filter-replacement': 'Fridge Water Filter Replacement and Low Flow | 5VA',
  'samsung-ice-maker-not-working': 'Samsung Ice Maker Not Working? Model-Specific Checks | 5VA',
  'how-to-defrost-a-freezer': 'How to Defrost a Freezer and Protect Your Food | 5VA',
  'dishwasher-smells': 'Dishwasher Smells? Find Where the Odor Starts | 5VA',
  'dishwasher-not-drying': 'Dishwasher Not Drying? Plastics, Glass and Settings | 5VA',
  'dishwasher-wont-turn-on': 'Dishwasher Won’t Turn On? Check the Controls | 5VA',
  'dryer-not-spinning': 'Dryer Not Spinning? When the Drum Stays Still | 5VA',
  'dryer-smells-like-burning': 'Dryer Smells Like Burning? When to Stop Using It | 5VA',
  'washing-machine-not-filling-with-water': 'Washing Machine Not Filling With Water? | 5VA',
  'how-to-clean-dryer-vent': 'How to Clean a Dryer Vent Safely | 5VA',
  'dryer-squeaking': 'Dryer Squeaking? Identify the Sound and When It Starts | 5VA',
  'washing-machine-smells': 'Washing Machine Smells? Musty, Sewer or Burning Odors | 5VA',
  'dryer-not-drying': 'Dryer Not Drying Clothes? Check Heat and Airflow | 5VA',
  'dishwasher-leaking': 'Dishwasher Leaking? Check Where Water Appears | 5VA',
  'ice-maker-not-working': 'Ice Maker Not Working? When Water Still Dispenses | 5VA',
  'washer-making-loud-noise': 'Washer Making a Loud Noise? Identify the Cycle | 5VA',
  'dishwasher-not-cleaning': 'Dishwasher Not Cleaning Dishes? Causes by Rack | 5VA',
  'dryer-wont-start': 'Dryer Won’t Start? Safe Checks and Repair Signs | 5VA',
  'refrigerator-repair-cost': 'Refrigerator Repair Cost: Estimates & Decisions | 5VA',
  'washing-machine-repair-cost': 'Washing Machine Repair Cost: Pump, Drum & Labor | 5VA',
  'dryer-repair-cost': 'Dryer Repair Cost: Parts, Labor & Decisions | 5VA',
  'dishwasher-repair-cost': 'Dishwasher Repair Cost: Repair or Replace? | 5VA',
  'refrigerator-compressor-replacement-cost': 'Refrigerator Compressor Replacement Cost | 5VA',
  'washer-not-spinning-philadelphia': 'Washer Not Spinning? Wet Clothes vs Standing Water | 5VA',
  'microwave-not-heating-philadelphia':
    'Microwave Runs but Won’t Heat? Timer, Door and Demo Mode | 5VA',
  'washer-leaking-water-philadelphia':
    'Washer Leaking Water? Where It Starts and When to Stop | 5VA',
  'refrigerator-making-noise-philadelphia':
    'Refrigerator Making Noise? Clicks, Buzzing and Rattles | 5VA',
  'appliance-repair-philadelphia': 'Booking Appliance Repair Near Philadelphia | 5VA',
  'dryer-not-heating-philadelphia': 'Dryer Not Heating? Gas and Electric Dryer Checks | 5VA',
  'dishwasher-not-draining': 'Dishwasher Not Draining? Standing Water and Backflow | 5VA',
  'oven-not-heating': 'Oven Not Heating but the Stove Works? Bake vs Broil | 5VA',
  'refrigerator-leaking-water': 'Refrigerator Leaking Water Under Drawers or Onto Floor | 5VA',
  'freezer-not-freezing': 'Freezer Not Freezing? Food & Repair Guide | 5VA',
  'appliance-repair-visit-checklist':
    'Appliance Repair Visit Checklist: Before Your Technician Arrives',
  'refrigerator-not-cooling': 'Refrigerator Not Cooling? Freezer and Fridge Checks | 5VA',
  'washer-not-draining': 'Washer Not Draining? Standing Water and Drain Errors | 5VA',
  'appliance-repair-or-replace': 'Repair or Replace an Appliance? Cost Calculator | 5VA',
};
const imageDescriptions: Record<string, string> = {
  'lg-dryer-d80-code': 'A layer of lint lifted from a mesh screen beside an open clothes dryer',
  'lg-washer-oe-code':
    'Standing water and wet towels visible through a closed front-load washer door',
  'frigidaire-refrigerator-ice-maker-not-working':
    'Four crescent-shaped ice cubes in the bin of an open freezer drawer',
  'whirlpool-dishwasher-not-draining':
    'Open dishwasher with standing water around the filter and the bottom rack pulled forward',
  'lg-refrigerator-not-cooling':
    'A thermometer on a refrigerator shelf beside a pitcher, leafy greens and eggs',
  'lg-washer-ue-code':
    'Open white top-load washer with a dark-blue fabric bundle beside the central agitator',
  'samsung-washer-sc-code':
    'Silver front-load washer with clothing visible through its circular glass door',
  'samsung-dishwasher-lc-code':
    'Closed stainless dishwasher between pale cabinets, with a green towel to its left',
  'bosch-dishwasher-e15': 'Closed stainless dishwasher between wood drawers and cabinets',
  'bosch-dishwasher-e24':
    'Open built-in dishwasher with the empty bottom rack extended over the door',
  'samsung-dryer-not-heating':
    'Open silver front-load dryer with a folded white towel inside the drum',
  'whirlpool-ice-maker-not-working': 'Ice maker above an open white bin containing a few ice cubes',
  'samsung-refrigerator-not-cooling':
    'Open French-door refrigerator with empty shelves and clear produce drawers',
  'refrigerator-freezing-food':
    'Frost-edged leafy greens inside a clear refrigerator produce drawer',
  'dishwasher-not-getting-water':
    'Open stainless dishwasher with white plates standing in the lower rack',
  'fridge-water-filter-replacement':
    'White refrigerator filter cartridge and an open notebook on a kitchen island',
  'samsung-ice-maker-not-working':
    'Open bottom freezer drawer with two bins, one holding ice cubes',
  'how-to-defrost-a-freezer':
    'Empty upright freezer with the door ajar and a towel spread below it',
  'how-to-clean-dryer-vent': 'Metal dryer exhaust hood mounted below a window on a brick wall',
  'dryer-not-spinning': 'Open white dryer with a blue towel at the bottom of its metal drum',
  'dryer-smells-like-burning':
    'Closed white clothes dryer beside a laundry basket, with its display dark',
  'washing-machine-not-filling-with-water':
    'Open top-load washer seen from above, with an empty perforated basket',
  'dishwasher-smells':
    'Open dishwasher with an empty rack extended and the filter area visible behind it',
  'dishwasher-not-drying':
    'Upside-down plastic container with droplets beside upright plates in a dishwasher',
  'dishwasher-wont-turn-on':
    'Closed stainless dishwasher under a counter between sage-green cabinets',
  'dryer-squeaking': 'Silver tumble dryer beside a wooden stool with a stack of folded towels',
  'washing-machine-smells':
    'Open white front-load washer showing the rubber gasket around its drum',
  'dryer-not-drying': 'Pale towels hanging over the opening of a white front-load dryer',
  'dishwasher-leaking': 'Small puddle on the floor below a closed stainless dishwasher',
  'ice-maker-not-working': 'Nearly empty ice bin below the maker in an open freezer compartment',
  'washer-making-loud-noise':
    'White front-load washer with blue and cream towels visible through the door',
  'dishwasher-not-cleaning': 'Open dishwasher with cups and plates in the extended upper rack',
  'dryer-wont-start': 'Closed white dryer with an empty drum and a laundry basket beside it',
  'refrigerator-repair-cost':
    'Stainless French-door refrigerator next to a counter with an open notebook',
  'washing-machine-repair-cost':
    'White front-load washer beneath a counter, beside shelves of folded towels',
  'dryer-repair-cost':
    'Household dryer beside a laundry basket, with a notebook on the adjacent counter',
  'dishwasher-repair-cost':
    'Dishwasher with dishes in both racks, built into dark-green kitchen cabinets',
  'refrigerator-compressor-replacement-cost':
    'Back of a refrigerator with the compressor, tubing, and coils visible',
  'microwave-not-heating-philadelphia':
    'Countertop microwave with a dark display next to a ceramic bowl',
  'washer-not-spinning-philadelphia':
    'Silver front-load washer with clothes visible and a full laundry basket beside it',
  'washer-leaking-water-philadelphia': 'Puddle on a tiled floor beside a washer and a rolled towel',
  'refrigerator-making-noise-philadelphia':
    'Stainless refrigerator opposite a kitchen island with a phone and notebook',
  'appliance-repair-philadelphia':
    'Kitchen refrigerator and range with a tool bag on the floor by the oven',
  'dryer-not-heating-philadelphia':
    'Open white dryer with the empty drum and lower lint screen area visible',
  'dishwasher-not-draining':
    'Open dishwasher with loaded racks and water visible around the lower filter area',
  'oven-not-heating':
    'Stainless electric range with a glass cooktop between light kitchen cabinets',
  'refrigerator-leaking-water':
    'Stainless refrigerator with water and a folded towel on the floor beside it',
  'freezer-not-freezing':
    'Open upright freezer with food packages visible through its clear drawers',
  'appliance-repair-visit-checklist':
    'Phone, appliance paperwork, notebook, and a tool bag on a counter in front of a washer',
  'refrigerator-not-cooling':
    'Open refrigerator stocked with food and a round thermometer on a shelf',
  'washer-not-draining':
    'White washer with clothes in the front window and an empty basket beside it',
  'appliance-repair-or-replace': 'Tool bag, tape measure, and notebook on a kitchen island',
};
type JournalInput = Omit<
  JournalArticle,
  'seoTitle' | 'wordCount' | 'readTime' | 'icon' | 'group' | 'image' | 'imageAlt'
>;
const newGuides: JournalInput[] = [
  {
    slug: 'microwave-not-heating-philadelphia',
    title: 'Microwave Not Heating? A Home Repair Guide',
    category: 'Kitchen care',
    description:
      'Microwave runs but food stays cold? Compare safe observations, countertop and built-in repair decisions, and at-home service in select Pennsylvania ZIP codes.',
    primaryKeyword: 'microwave not heating near Philadelphia',
    relatedServices: ['microwave-repair', 'oven-stove-repair'],
    publishedOn: '2026-10-26',
    updatedOn: '2026-12-23',
    takeaway:
      'A working light, fan or turntable does not establish that a microwave is heating. Check only normal user controls and your model’s instructions. Keep the housing closed, stop using a damaged appliance, and discuss the model and installation before booking a repair.',
    sections: [
      {
        heading: 'First, describe what still works',
        paragraphs: [
          '“My microwave is broken” can describe several different appointments. A completely dark display, a cycle that never starts, and a normal-looking cycle that leaves food cold are separate complaints. Start with the behavior you already observed during ordinary use. Does the display respond? Did a cooking countdown run? Did the light, fan or turntable operate? Was the food completely cold or simply less warm than expected? You do not need to recreate the failure to answer these questions.',
          'A short, specific description helps the first conversation stay focused: “The microwave starts and counts down, but yesterday’s food stayed cold; it is an over-the-range model.” Include when the change began and whether it is consistent or intermittent. Do not translate that observation into a diagnosis such as “it needs a magnetron.” Different problems can produce a similar no-heat complaint, and ordering a part from a symptom list can leave the original problem unresolved.',
        ],
        table: {
          caption: 'Microwave symptoms to describe when requesting repair',
          headings: [
            'What you noticed',
            'Useful detail to share',
            'What the observation does not prove',
          ],
          rows: [
            [
              'Light and countdown work; food stays cold',
              'Selected cooking function, power setting and when this began',
              'Which internal component needs replacement',
            ],
            [
              'Display works; cooking will not begin',
              'Exact message, normal door behavior and control response',
              'That the heating system itself has failed',
            ],
            [
              'Food warms less than expected',
              'Usual food, setting and whether the change is new',
              'A safe diagnosis from cooking time alone',
            ],
            [
              'Visible door damage, smoke or sparks',
              'Describe it from a safe position and stop use',
              'That another test cycle is appropriate',
            ],
          ],
        },
      },
      {
        heading: 'Check the function, not the inside of the appliance',
        paragraphs: [
          'GE Appliances notes that a kitchen timer can be mistaken for a cooking cycle. A timer can count down without instructing the microwave to heat. Look at the function you selected and compare it with the owner’s manual for your exact model. Panasonic also identifies power settings and model-specific demonstration modes as possible explanations for a no-heat report. These are user-control checks, not reasons to remove a cover or try a button sequence found for a different appliance.',
          'If the display shows a message, photograph it before clearing anything. Record the exact characters rather than guessing at their meaning. A model number matters because similarly named controls and error codes do not necessarily mean the same thing across products. Avoid repeatedly unplugging the appliance, cycling a breaker or experimenting with hidden service menus to chase a fault. If a breaker trips again, or a cord or outlet appears damaged, stop and arrange suitable professional help.',
          'You can consult normal operating instructions without running another heating test. Do not run the microwave empty, heat liquids for an improvised test, or keep extending cooking time when its behavior has changed. Explain what happened during your last ordinary use instead. If the basic control information does not explain the problem, an assessment is the next useful step.',
        ],
      },
      {
        anchor: 'example',
        heading: 'Which half of a combination oven needs service?',
        paragraphs: [
          'In a wall unit with a microwave above a conventional oven, both cavities may share one control panel. A service request for an “oven that won’t heat” can easily point to the wrong half. Identify the cavity by location, the exact function selected and what the other cavity was doing when the problem occurred.',
          'If the upper unit has both convection and microwave cooking, mention which function previously worked. A browned crust on a convection setting says little about microwave heating. Send one photo of the whole installed unit and a second of the panel if safe. Leave trim, screws and the door assembly in place.',
        ],
        links: [
          {
            href: '/blog/oven-not-heating/',
            label: 'If the lower oven is the one that stayed cold',
          },
        ],
      },
      {
        heading: 'Know when to stop using the microwave',
        paragraphs: [
          'The FDA advises against using a microwave with a door that will not close properly or has damaged hinges, latches or sealing surfaces. Stop using it if it appears to continue operating with the door open. Do not hold the door in a particular position, tape it shut, defeat a latch or try to adjust a safety interlock. Photograph accessible exterior damage only if that can be done safely, and explain the concern before arranging a visit.',
          'Smoke, persistent sparking, a burning smell or visibly damaged electrical equipment also calls for stopping use. If there is an active fire or immediate danger, seek emergency assistance rather than waiting for an appliance appointment. Do not reach into equipment, move a hot appliance or open its housing. Once an immediate hazard has been handled, a repair request can focus on whether the appliance is suitable for assessment.',
        ],
      },
      {
        heading: 'Why the cover should stay on even after unplugging',
        paragraphs: [
          'GE specifically warns that a microwave’s internal high-voltage capacitor can retain a dangerous charge after the appliance is unplugged. Disconnecting it is not a safe invitation to inspect internal wiring, test a fuse or replace a component. This guide therefore gives no internal testing, capacitor-discharge or component-replacement instructions. Keep any accessible model information and exterior photographs; leave the cabinet intact.',
          'That distinction also applies to online repair videos. A video may show a familiar-looking microwave while omitting the product’s construction, required equipment and safety checks. It cannot establish that the same fault exists in your home. Buying an internal part first can make a service conversation harder, especially if the model or actual diagnosis differs. 5VA provides repair service and does not sell spare parts over the counter.',
        ],
      },
      {
        heading: 'Countertop, over-the-range and built-in units need different planning',
        paragraphs: [
          'Tell us how the microwave is installed before discussing an appointment. A countertop appliance, an over-the-range unit and a built-in model can have very different access requirements. An over-the-range microwave may also provide a light and exhaust fan; explain whether those functions changed too. For a built-in unit, mention the trim surround or whether it is part of a wall-oven combination. A clear photograph of the whole installation can communicate more than a close-up of the display.',
          'Do not lift an over-the-range appliance down, remove a trim kit or pull a built-in unit out to prepare for a visit. State whether cabinetry, a narrow kitchen, stairs or a high mounting position affects access. If the appliance is in a rental, confirm who can authorize the assessment and proposed repair. These details help discuss the job realistically; they do not guarantee that every installation or model can be serviced.',
        ],
        table: {
          caption: 'Information that helps plan a microwave repair visit',
          headings: ['Installation', 'Tell us before booking', 'Leave in place'],
          rows: [
            [
              'Countertop',
              'Model, accessible condition and where it is used',
              'Housing, cord and internal components',
            ],
            [
              'Over the range',
              'Mounting height, cabinet access, fan or light symptoms',
              'Mounting hardware and the appliance itself',
            ],
            [
              'Built in or combination',
              'Full model details, trim and connected oven arrangement',
              'Trim panels, surrounding cabinetry and connections',
            ],
          ],
        },
      },
      {
        heading: 'Compare a repair assessment with the full replacement decision',
        paragraphs: [
          'A no-heat symptom alone does not tell you whether repair makes financial sense. Consider the appliance’s condition, installation, past performance and the role it serves in your kitchen. If you are comparing replacement, include the practical work around it: dimensions, fit, delivery, removal and any installation requirements. A low advertised appliance price is not automatically the complete cost of returning the kitchen to use.',
          'For repair, ask how any visit or diagnostic charge is explained, what the assessment will cover and how the proposed work will be presented. The initial phone conversation with 5VA is free and carries no obligation to book. On-site diagnosis, parts and repair charges are separate. The repair price follows an on-site inspection. Review the proposal before authorizing the work.',
        ],
        links: [
          {
            label: 'Compare appliance repair with replacement',
            href: '/blog/appliance-repair-or-replace/',
          },
          {
            label: 'See residential microwave repair service',
            href: '/services/microwave-repair/',
          },
        ],
      },
      {
        heading: 'Prepare a useful call or text',
        paragraphs: [
          'Have four details ready: the appliance model if safely accessible, what it does, when the problem started and your ZIP code. Add the installation style and any display message. If the model label is not accessible without moving the appliance, say so; do not dismantle anything to find it. A photograph of the exterior and a photograph of an accessible label are usually easier to understand than a long list of possible failed parts.',
          'For example, a concise request could be: “Household over-the-range microwave in 19090. It starts and counts down but did not heat during the last normal use. No cover has been removed. Here is the model label and installation photo.” Keep personal documents, payment details and unrelated household information out of the message. The conversation helps confirm service suitability and access; it is not a remote diagnosis or a promise that a part will be available immediately.',
        ],
        links: [
          {
            label: 'Prepare for an appliance repair visit',
            href: '/blog/appliance-repair-visit-checklist/',
          },
        ],
      },
      {
        heading: 'At-home microwave repair in the confirmed service area',
        paragraphs: [
          'Check the Pennsylvania service ZIP list, then confirm your address and microwave type before booking an in-home visit.',
          'Mention whether the microwave sits on a counter, over the stove or behind trim. A technician can use that information to confirm access and whether the model is suitable for an in-home visit.',
        ],
        links: [
          {
            label: 'Check all service ZIP codes',
            href: '/service-areas/',
          },
          {
            label: 'Plan a Pennsylvania home visit',
            href: '/service-areas/pennsylvania/',
          },
          {
            label: 'Montgomery County at-home appliance repair',
            href: '/service-areas/montgomery-county/',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can the turntable work when the microwave is not heating?',
        a: 'Yes. Describe the light, countdown and turntable separately from the heating complaint. Their operation does not identify a failed component; normal controls and model information should be checked before discussing service.',
      },
      {
        q: 'Should I open an unplugged microwave to check a fuse?',
        a: 'No. Internal high-voltage components can remain dangerous after unplugging. Keep the housing closed and leave internal testing and repair to an appropriately qualified professional.',
      },
      {
        q: 'Can I request service for an over-the-range or built-in microwave?',
        a: 'Call or text with the model, installation photo and ZIP code so 5VA can discuss that specific appliance and access. Do not remove the appliance or trim before the visit.',
      },
      {
        q: 'Can I send a photo if I cannot read the model label?',
        a: 'Yes. A picture of the front and the surrounding installation can be useful from a normal, safe position. If the label is hidden behind the unit, leave the microwave in place and check the manual or receipt.',
      },
    ],
    sources: [
      {
        title: 'GE Appliances: microwave runs but does not heat',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=110',
      },
      {
        title: 'Panasonic: no heat or low heat troubleshooting',
        url: 'https://help.na.panasonic.com/answers/troubleshooting-no-cooking-no-heating-step-by-step-microwave/',
      },
      {
        title: 'FDA: microwave oven safety and damaged doors',
        url: 'https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens',
      },
    ],
  },
  {
    slug: 'washer-not-spinning-philadelphia',
    title: 'Washer Not Spinning? A Home Repair Guide',
    category: 'Laundry care',
    description:
      'Washer leaves clothes soaking wet or stops before spinning? Separate spin and drainage symptoms, record safe observations, and plan residential washer repair with 5VA.',
    primaryKeyword: 'washer not spinning near Philadelphia',
    relatedServices: ['washer-repair', 'dryer-repair'],
    publishedOn: '2026-10-26',
    updatedOn: '2026-12-23',
    takeaway:
      'Wet clothes do not identify a failed part. Note whether water remains in the drum, which cycle and spin setting were selected, and whether the machine shook or showed a message. Stop a leaking or violently moving washer and keep doors, panels and connections intact.',
    sections: [
      {
        heading: 'See whether draining finished before spin stopped',
        paragraphs: [
          'A washer can leave clothes wetter than usual for several reasons, and the phrase “will not spin” does not describe all of them equally well. Start with what you can already see: is there standing water, or has water left the drum while the clothing remains heavy? Did the machine finish the program, pause with time remaining or display a message? These details help distinguish the complaint without assuming a pump, belt or control has failed.',
          'Do not force a locked front-load door to inspect the water level. Look through the glass if possible or describe the last stage you observed. On a top-loader, wait for the machine to stop and follow its normal lid instructions. A useful report can be as simple as “The wash and rinse seemed normal, but the final spin did not happen; there is no visible water left.” If water remains or the washer leaks, mention that before discussing another cycle.',
        ],
        table: {
          caption: 'Describe the washer’s final stage before choosing a next step',
          headings: ['What you noticed', 'Record for the technician', 'Useful next step'],
          rows: [
            [
              'Clothes wet; no visible standing water',
              'Cycle, spin setting, load type and whether the program ended',
              'Compare normal settings with the exact owner’s manual',
            ],
            [
              'Water still visible in the drum',
              'Last completed stage, message and whether draining was heard',
              'Follow the drainage guide first; a washer may withhold high-speed spin while water is still inside',
            ],
            [
              'Drum turns slowly but stops before the fast spin',
              'Whether this happened once or with several ordinary loads',
              'Compare a one-off bulky or uneven load with repeated failures on ordinary loads',
            ],
            [
              'Washer bangs, walks or leaks',
              'When it happened and any safely visible damage',
              'Stop use; do not hold or push a running machine',
            ],
          ],
        },
        links: [
          {
            label: 'If water remains, compare drain and spin symptoms',
            href: '/blog/washer-not-draining/#section-0',
          },
          {
            label: 'If water reaches the floor, read the washer leak guide',
            href: '/blog/washer-leaking-water-philadelphia/',
          },
        ],
      },
      {
        anchor: 'example',
        heading: 'One wet blanket can hide two different failures',
        paragraphs: [
          'A duvet can hold a surprising amount of water even after the machine empties. If the cycle ended with a balance message, note whether a fitted cover wrapped the rest of the load inside it. When the door releases normally, follow the manual for bulky items and check whether that item is suitable for the machine at all.',
          'A visible water line and a drain message change the priority. Keep the door closed and resolve the retained water before changing the spin setting. Do not lift a heavy, waterlogged item out of a full drum to see whether the machine will accelerate.',
        ],
        links: [
          { href: '/blog/lg-washer-oe-code/', label: 'LG OE and water trapped behind the door' },
        ],
      },
      {
        heading: 'Read the selected cycle and spin setting',
        paragraphs: [
          'A slower spin is not always a malfunction. Whirlpool explains that Low Spin, No Spin and gentle cycles can leave more water in a load by design. Check the setting you actually used against the garment instructions and your washer’s manual. If a cycle was interrupted by a power outage, record that too. Avoid changing several options at once and then trying to remember which behavior belonged to the original problem.',
          'The goal is to establish whether this is a new change under familiar conditions. Compare today’s result with similar loads on the same program, not with a different machine or a video. A setting explanation may resolve a one-time concern; it does not explain every repeated failure. If an appropriate program repeatedly ends with much wetter laundry than before, that is a useful reason to discuss an assessment even when the display shows no error.',
          'Follow the manual for any permitted recovery or drain-and-spin instruction. Do not use repeated test cycles when there is leaking, abnormal movement, a burning smell or an unresolved electrical concern. If you are unsure whether another cycle is appropriate, describe the situation first and leave the appliance stopped.',
        ],
      },
      {
        heading: 'Consider the load without treating it as a diagnosis',
        paragraphs: [
          'A tightly packed load or a single heavy item can affect spinning. Whirlpool’s model guidance also notes that excessive suds can reduce spin performance. Share whether the problem appeared with a bulky blanket, mixed small and heavy items, a new detergent or a different detergent amount. These are relevant clues, but they do not prove that loading or detergent caused the problem in your machine.',
          'Wait for a normal safe unlock before touching laundry. Do not reach into a moving drum, defeat the lid lock or add more items to a machine that is already leaking or moving violently. If a routine load has been safely removed, note whether the same failure has happened before. You do not need to recreate it with another basket of clothes for a technician to understand the request.',
          'For future use, follow the product’s loading and detergent directions rather than a universal number of towels or capfuls. Washer sizes, fabrics and detergent concentrations vary. A repeatable problem with suitable ordinary loads deserves inspection; repeatedly changing soap or redistributing clothes is not a substitute for finding the cause.',
        ],
        links: [
          {
            label:
              'For an LG washer that displays UE, compare load balance and repeated spin failures',
            href: '/blog/lg-washer-ue-code/',
          },
        ],
      },
      {
        heading: 'Door messages and error codes need the exact model',
        paragraphs: [
          'Write down the full message and model number before clearing the display. Samsung’s support information illustrates why this matters: a code used for an unbalanced load on one model can indicate a door issue on another. A search result for a similar-looking washer cannot settle the meaning. Photograph the message if it is accessible during normal use, and say whether the door or lid seemed to lock normally.',
          'A locked door can be a normal safety response while a washer contains water or is still in a cycle. Samsung advises waiting for the appropriate safe unlock rather than forcing it. This guide does not give emergency-drain, latch-bypass or panel-removal instructions. If the door stays locked, describe the remaining water, cycle state and display message so the next step can be discussed for that product.',
          'Leave the lock, wiring and control assembly intact. An intermittent message still deserves an accurate description even if it disappears later. A technician will need to compare the reported behavior with the appliance’s actual condition; an error label by itself does not establish which part needs replacing.',
        ],
      },
      {
        heading: 'Stop a violently shaking or leaking washer',
        paragraphs: [
          'A machine that walks across the floor, strikes surrounding cabinetry or leaks should not be held in place while it runs. If normal controls can be reached safely, stop the cycle and keep people clear. Do not push it back during spinning or place weight on the lid. If water is near a plug, outlet or electrical equipment, avoid approaching through the water and arrange suitable urgent help before an ordinary repair visit.',
          'For the service request, say whether the washer was recently moved or installed and whether it is freestanding, stacked or in a tight closet. Take an exterior photo from a dry, safe position if useful. Do not tilt a heavy washer, remove transportation hardware based on a generic guide, disconnect a hose or open a drain filter to investigate. Installation, drainage and internal appliance concerns require different assessments; describing access helps avoid assumptions.',
        ],
      },
      {
        heading: 'Send a short record that makes the appointment easier to plan',
        paragraphs: [
          'Gather the brand and model if the label is accessible without moving the washer, the last selected program and what happened before the missed spin. Include whether water remained, an error appeared, unusual movement occurred or the issue affected several ordinary loads. If a short video already captures an intermittent sound, it can help describe the complaint. Do not run a risky cycle just to make a recording.',
          'A practical text could say: “Residential front-load washer in 19001. The final spin has not completed on two ordinary loads. Clothes are wet, there is no visible water in the drum, and the display showed this message. Here is the accessible model label.” If you cannot see the model, say that. Avoid sending payment details, personal documents or guesses about the replacement part.',
          'For a rental or shared household, confirm who can authorize the visit and approve work. Mention an upper-floor laundry, stairs, stacked dryer, narrow doorway or cabinet surround. You do not have to move the appliance or disconnect it in advance. Discuss access with the business so the visit can be planned around the actual installation.',
        ],
        links: [
          {
            label: 'Use the appliance repair visit checklist',
            href: '/blog/appliance-repair-visit-checklist/',
          },
          {
            label: 'See household washing machine repair service',
            href: '/services/washer-repair/',
          },
        ],
      },
      {
        heading: 'Ask the right questions about diagnosis and repair cost',
        paragraphs: [
          'A wet load cannot produce a reliable fixed repair quote. Ask what a visit or diagnostic fee covers, how findings will be explained and when you can review the proposed work. A useful assessment distinguishes the complaint from the cause and considers the appliance’s condition and installation. It may show that a repair is unsuitable or that another issue needs attention first. Do not buy a pump or belt simply because another household had a similar symptom.',
          'The first call to 5VA is free, with no obligation to book. Any on-site diagnosis, parts and repair charges are separate and discussed for the specific job. Ask which charges and repair terms apply to your appliance. If you are considering replacement, compare the proposed repair with the complete alternative, including delivery, installation, removal and fit. 5VA repairs appliances and does not sell replacement machines or retail spare parts.',
        ],
        links: [
          {
            label: 'Review the repair-or-replace decision guide',
            href: '/blog/appliance-repair-or-replace/',
          },
        ],
      },
      {
        heading: 'Avoid making the dryer solve the washer problem',
        paragraphs: [
          'Very wet laundry can make it hard to judge a dryer complaint. Tell the technician whether clothes entered the dryer wetter than usual or whether drying performance changed even after normal washer loads. Keep the two observations separate: a washer spin concern does not establish a dryer fault, and a heating concern does not establish why the washer failed to extract water.',
          'Follow the dryer’s loading and use instructions rather than compensating with overloaded or repeated long cycles. If both appliances appear affected, describe both during the first conversation. That helps clarify the requested work without assuming a single shared cause or booking the wrong appliance service.',
        ],
        links: [
          {
            label: 'If heat has changed, read the dryer-not-heating guide',
            href: '/blog/dryer-not-heating-philadelphia/',
          },
        ],
      },
      {
        heading: 'Arrange residential washer repair in the covered area',
        paragraphs: [
          'For an in-home assessment, check the service ZIP for the home where the washer is installed. Share the original spin setting and tell 5VA whether the same program works on some loads.',
          'If there is also a dryer problem, explain which machine showed symptoms first. For example, clothes leaving the washer wetter than usual can make an otherwise normal dryer take longer.',
        ],
        links: [
          {
            label: 'Check the complete Pennsylvania ZIP list',
            href: '/service-areas/',
          },
          {
            label: 'Plan access for a washer visit',
            href: '/service-areas/pennsylvania/#access',
          },
          {
            label: 'See Montgomery County coverage',
            href: '/service-areas/montgomery-county/',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a washer that will not spin always need a new motor?',
        a: 'No. A symptom does not identify a failed component. Settings, loading, water remaining in the drum and the actual appliance condition all matter. Record the behavior and discuss an inspection before buying parts.',
      },
      {
        q: 'Should I keep running drain-and-spin cycles?',
        a: 'Follow only the normal recovery instructions for your exact model. Do not repeat cycles on a leaking, violently shaking or electrically suspect machine. If the problem persists, leave it stopped and discuss service.',
      },
      {
        q: 'What if the door is locked and clothes are still inside?',
        a: 'Do not force the door or bypass the lock. State whether water remains and which message is displayed. A safe unlock or recovery procedure depends on the model and condition.',
      },
      {
        q: 'Do you repair apartment washers and stacked laundry?',
        a: 'Describe the household appliance, installation, model and ZIP code when contacting 5VA. Discuss access and who can authorize work before booking. Commercial laundry equipment is outside the service.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool: washer not draining or spinning',
        url: 'https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Product_Assistance/Washer_Not_Draining_or_Spinning%253F_Troubleshooting_Guide',
      },
      {
        title: 'Samsung: washing machine information and error codes',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10000997/',
      },
      {
        title: 'Samsung: a washer door that remains locked',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10007180/',
      },
    ],
  },
];
const inputs: JournalInput[] = [
  ...lgLaundryGuides,
  ...lgCoolingGuide,
  ...whirlpoolDrainGuide,
  ...frigidaireIceGuide,
  ...brandCodeGuides,
  ...brandModelGuides,
  ...novemberColdGuides,
  novemberDryerVentGuide,
  ...novemberLaundryGuides,
  ...novemberDishwasherGuides,
  dryerSqueakingGuide,
  washerOdorGuide,
  ...repairSymptomGuides,
  ...symptomGuides,
  ...costGuides,
  ...newGuides,
  ...localGuides,
  ...existingArticles.map((article) => ({
    ...article,
    ...metadata[article.slug],
    faqs: article.faqs || [],
  })),
];
export const articles: JournalArticle[] = inputs.map((article) => {
  const words = [
    article.title,
    article.description,
    article.takeaway,
    ...article.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.questions || []),
      ...(s.table ? [s.table.caption, ...s.table.headings, ...s.table.rows.flat()] : []),
    ]),
    ...article.faqs.flatMap((f) => [f.q, f.a]),
  ]
    .join(' ')
    .trim()
    .split(/\s+/).length;
  return {
    ...article,

    seoTitle: titles[article.slug],
    wordCount: words,
    readTime: `${Math.max(1, Math.ceil(words / 200))} min read`,
    icon: services.find((s) => s.slug === article.relatedServices[0])?.icon || 'tools',
    group:
      article.category === 'Laundry care'
        ? 'laundry'
        : ['Repair planning', 'Home decisions'].includes(article.category)
          ? 'planning'
          : 'kitchen',
    image: `/images/blog/${article.slug}-1200.webp`,
    imageAlt: imageDescriptions[article.slug],
  };
});
// Prioritize what a reader of each guide can do next: narrow the symptom,
// understand a quote or prepare for an assessment.
const nextGuideSlugs: Readonly<Record<string, readonly string[]>> = {
  'lg-dryer-d80-code': ['dryer-repair-cost', 'dryer-wont-start', 'dryer-not-spinning'],
  'lg-washer-oe-code': [
    'washer-making-loud-noise',
    'washing-machine-smells',
    'appliance-repair-visit-checklist',
  ],
  'frigidaire-refrigerator-ice-maker-not-working': [
    'ice-maker-not-working',
    'refrigerator-repair-cost',
    'appliance-repair-visit-checklist',
  ],
  'whirlpool-dishwasher-not-draining': [
    'dishwasher-not-draining',
    'dishwasher-repair-cost',
    'appliance-repair-visit-checklist',
  ],
  'lg-refrigerator-not-cooling': [
    'refrigerator-not-cooling',
    'refrigerator-repair-cost',
    'appliance-repair-visit-checklist',
  ],
  'samsung-dryer-not-heating': [
    'dryer-not-heating-philadelphia',
    'dryer-not-drying',
    'dryer-repair-cost',
  ],
  'lg-washer-ue-code': [
    'washer-not-spinning-philadelphia',
    'washer-making-loud-noise',
    'washer-not-draining',
  ],
  'whirlpool-ice-maker-not-working': [
    'ice-maker-not-working',
    'fridge-water-filter-replacement',
    'freezer-not-freezing',
  ],
  'samsung-washer-sc-code': [
    'washer-not-draining',
    'washer-not-spinning-philadelphia',
    'washer-leaking-water-philadelphia',
  ],
  'samsung-dishwasher-lc-code': [
    'dishwasher-leaking',
    'dishwasher-not-draining',
    'dishwasher-repair-cost',
  ],
  'samsung-refrigerator-not-cooling': [
    'refrigerator-not-cooling',
    'freezer-not-freezing',
    'refrigerator-repair-cost',
  ],
  'bosch-dishwasher-e15': ['dishwasher-leaking', 'bosch-dishwasher-e24', 'dishwasher-repair-cost'],
  'bosch-dishwasher-e24': [
    'dishwasher-not-draining',
    'bosch-dishwasher-e15',
    'dishwasher-repair-cost',
  ],
  'refrigerator-freezing-food': [
    'refrigerator-not-cooling',
    'refrigerator-making-noise-philadelphia',
    'refrigerator-repair-cost',
  ],
  'dishwasher-not-getting-water': [
    'dishwasher-wont-turn-on',
    'dishwasher-not-cleaning',
    'dishwasher-not-draining',
  ],
  'fridge-water-filter-replacement': [
    'ice-maker-not-working',
    'samsung-ice-maker-not-working',
    'refrigerator-leaking-water',
  ],
  'samsung-ice-maker-not-working': [
    'ice-maker-not-working',
    'fridge-water-filter-replacement',
    'freezer-not-freezing',
  ],
  'how-to-defrost-a-freezer': [
    'freezer-not-freezing',
    'refrigerator-not-cooling',
    'refrigerator-repair-cost',
  ],
  'dishwasher-smells': ['dishwasher-not-draining', 'dishwasher-not-cleaning', 'dishwasher-leaking'],
  'dishwasher-not-drying': [
    'dishwasher-not-cleaning',
    'dishwasher-not-draining',
    'dishwasher-repair-cost',
  ],
  'dishwasher-wont-turn-on': [
    'dishwasher-not-getting-water',
    'dishwasher-not-draining',
    'dishwasher-leaking',
    'dishwasher-repair-cost',
  ],
  'dryer-not-spinning': ['dryer-wont-start', 'dryer-squeaking', 'dryer-repair-cost'],
  'dryer-smells-like-burning': ['how-to-clean-dryer-vent', 'dryer-not-drying', 'dryer-squeaking'],
  'washing-machine-not-filling-with-water': [
    'washer-not-draining',
    'washer-not-spinning-philadelphia',
    'washing-machine-repair-cost',
  ],
  'how-to-clean-dryer-vent': [
    'dryer-not-drying',
    'dryer-smells-like-burning',
    'dryer-not-heating-philadelphia',
  ],
  'dryer-squeaking': ['dryer-repair-cost', 'dryer-not-heating-philadelphia', 'dryer-wont-start'],
  'washing-machine-smells': [
    'washer-not-draining',
    'washer-leaking-water-philadelphia',
    'washing-machine-repair-cost',
  ],
  'dryer-not-drying': [
    'dryer-not-heating-philadelphia',
    'how-to-clean-dryer-vent',
    'dryer-repair-cost',
  ],
  'dishwasher-leaking': [
    'samsung-dishwasher-lc-code',
    'dishwasher-not-draining',
    'dishwasher-not-cleaning',
    'dishwasher-repair-cost',
  ],
  'ice-maker-not-working': [
    'whirlpool-ice-maker-not-working',
    'samsung-ice-maker-not-working',
    'fridge-water-filter-replacement',
    'freezer-not-freezing',
  ],
  'washer-making-loud-noise': [
    'washer-not-spinning-philadelphia',
    'washing-machine-repair-cost',
    'washer-leaking-water-philadelphia',
  ],
  'dishwasher-not-cleaning': [
    'dishwasher-not-draining',
    'dishwasher-leaking',
    'dishwasher-repair-cost',
  ],
  'dryer-wont-start': ['dryer-repair-cost', 'dryer-not-spinning', 'dryer-not-heating-philadelphia'],
  'refrigerator-repair-cost': [
    'refrigerator-compressor-replacement-cost',
    'refrigerator-not-cooling',
    'appliance-repair-or-replace',
  ],
  'washing-machine-repair-cost': [
    'washer-not-draining',
    'washer-making-loud-noise',
    'appliance-repair-or-replace',
  ],
  'dryer-repair-cost': ['dryer-not-drying', 'dryer-wont-start', 'dryer-squeaking'],
  'dishwasher-repair-cost': [
    'dishwasher-leaking',
    'dishwasher-not-cleaning',
    'appliance-repair-or-replace',
  ],
  'refrigerator-compressor-replacement-cost': [
    'refrigerator-repair-cost',
    'refrigerator-not-cooling',
    'appliance-repair-or-replace',
  ],
  'microwave-not-heating-philadelphia': [
    'appliance-repair-or-replace',
    'appliance-repair-visit-checklist',
    'appliance-repair-philadelphia',
  ],
  'washer-not-spinning-philadelphia': [
    'lg-washer-ue-code',
    'washer-making-loud-noise',
    'washer-not-draining',
    'washer-leaking-water-philadelphia',
  ],
  'washer-leaking-water-philadelphia': [
    'washer-not-draining',
    'washing-machine-repair-cost',
    'appliance-repair-visit-checklist',
  ],
  'refrigerator-making-noise-philadelphia': [
    'refrigerator-freezing-food',
    'refrigerator-not-cooling',
    'refrigerator-repair-cost',
    'appliance-repair-visit-checklist',
  ],
  'appliance-repair-philadelphia': [
    'appliance-repair-visit-checklist',
    'appliance-repair-or-replace',
    'washing-machine-repair-cost',
  ],
  'dryer-not-heating-philadelphia': [
    'samsung-dryer-not-heating',
    'dryer-not-drying',
    'dryer-repair-cost',
    'appliance-repair-visit-checklist',
  ],
  'dishwasher-not-draining': [
    'bosch-dishwasher-e24',
    'dishwasher-leaking',
    'dishwasher-repair-cost',
    'appliance-repair-visit-checklist',
  ],
  'oven-not-heating': [
    'appliance-repair-visit-checklist',
    'appliance-repair-or-replace',
    'appliance-repair-philadelphia',
  ],
  'refrigerator-leaking-water': [
    'ice-maker-not-working',
    'refrigerator-repair-cost',
    'appliance-repair-visit-checklist',
  ],
  'freezer-not-freezing': [
    'how-to-defrost-a-freezer',
    'ice-maker-not-working',
    'refrigerator-not-cooling',
  ],
  'appliance-repair-visit-checklist': [
    'appliance-repair-philadelphia',
    'appliance-repair-or-replace',
    'washing-machine-repair-cost',
  ],
  'refrigerator-not-cooling': [
    'samsung-refrigerator-not-cooling',
    'refrigerator-repair-cost',
    'freezer-not-freezing',
    'refrigerator-making-noise-philadelphia',
  ],
  'washer-not-draining': [
    'washing-machine-repair-cost',
    'samsung-washer-sc-code',
    'washing-machine-smells',
    'washer-not-spinning-philadelphia',
    'washer-leaking-water-philadelphia',
  ],
  'appliance-repair-or-replace': [
    'appliance-repair-visit-checklist',
    'washing-machine-repair-cost',
    'refrigerator-repair-cost',
  ],
};

export function relatedArticles(slug: string, limit = 3): JournalArticle[] {
  const priority = nextGuideSlugs[slug] || [];
  const current = articles.find((article) => article.slug === slug);
  const rank = (article: JournalArticle) => {
    const curatedPosition = priority.indexOf(article.slug);
    return curatedPosition === -1 ? priority.length : curatedPosition;
  };
  const relevance = (article: JournalArticle) =>
    article.relatedServices.filter((service) => current?.relatedServices.includes(service)).length *
      2 +
    Number(article.group === current?.group);

  return articles
    .filter((article) => article.slug !== slug)
    .sort((a, b) => rank(a) - rank(b) || relevance(b) - relevance(a))
    .slice(0, Math.max(0, limit));
}
