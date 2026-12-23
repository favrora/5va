import type { JournalArticle } from './journal.ts';

type Guide = Omit<
  JournalArticle,
  'seoTitle' | 'wordCount' | 'readTime' | 'icon' | 'group' | 'image' | 'imageAlt'
>;

export const lgCoolingGuide: Guide[] = [
  {
    slug: 'lg-refrigerator-not-cooling',
    title: 'LG Refrigerator Not Cooling? Read the Display and Check Both Compartments',
    category: 'Kitchen care',
    description:
      'Is your LG fridge warm while the freezer still works? Check for O FF, compare thermometer readings, protect your food and decide whom to call.',
    primaryKeyword: 'lg refrigerator not cooling',
    relatedServices: ['refrigerator-repair', 'freezer-repair'],
    publishedOn: '2026-12-23',
    takeaway:
      'Move perishable food to reliable cold storage first. Look for O FF on the LG panel, then compare the temperature inside each compartment with a separate appliance thermometer. A lit display and a steady hum can both occur while food warms up.',
    sections: [
      {
        heading: 'Start with the food and the clock',
        paragraphs: [
          'You reach for the milk and it feels warm. The LG panel says 37°F and the freezer still has solid ice. Which clue matters? The milk is a reason to check immediately. The number on the panel can be the selected temperature, and ice left over from yesterday tells you very little about conditions on the refrigerator shelf.',
          'Keep the doors closed while you arrange a working refrigerator or a cooler with enough ice. The FDA recommends keeping the refrigerator at 40°F or below and the freezer at 0°F. Use an appliance thermometer. Write down when you last knew the food was cold, when you noticed the change and any temperatures you can actually verify.',
          'If perishable foods such as milk, meat or leftovers have spent more than two hours above 40°F, discard them. If you cannot establish a safe history, take the cautious option and discard questionable perishables. Never taste food to test it. The federal food chart below distinguishes items such as milk, hard cheese and unopened condiments. A later cold reading cannot tell you how warm food got earlier.',
        ],
        links: [
          {
            label: 'Check your food against the federal safety chart',
            href: 'https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage',
          },
        ],
      },
      {
        heading: 'Read the letters before touching the buttons',
        paragraphs: [
          'On LG refrigerators that show O FF across the two display windows, the first character can look like a zero. LG calls this Display Mode or Demo Mode. The lights and controls can keep working while cooling is switched off in both compartments. A photograph of the entire panel is more useful than a close crop of the first character.',
          'Check the control names and model number before using LG’s Display Mode instructions. LG panels differ. A sequence meant for a refrigerator with an Ice Plus button may make no sense on yours. If the display shows an error instead, save the exact characters and use the error guide for that model. Avoid a string of resets that erases the clue you need.',
          'If the display returns to numbers, confirm that the inside actually cools before restocking. If only the refrigerator side is warm and the freezer is holding its normal measured temperature, a setting that stops both sections is a poor explanation.',
        ],
        links: [
          {
            label: 'Match your controls to LG’s Display Mode guide',
            href: 'https://www.lg.com/us/support/help-library/lg-refrigerator-how-to-disable-demo-mode-CT10000021-1337637756594',
          },
        ],
      },
      {
        heading: 'Compare the two compartments',
        paragraphs: [
          'Take readings with the doors closed between checks, following the thermometer instructions. Keep the sensor away from the direct blast of a vent and note where you put it. A reading by the door immediately after unloading groceries is a poor comparison with one taken at the back of a closed refrigerator overnight.',
          'If you have one thermometer, record the time for each compartment and allow the instrument to settle in each location. Leave the second value blank if you have not measured it. You can still request service.',
        ],
        table: {
          caption: 'What to do with the readings you have',
          headings: ['What you find', 'What to look at next', 'What to report'],
          rows: [
            [
              'Fridge above 40°F, freezer near 0°F',
              'Fresh-food vents, a shelf blocking closure, or frost near the rear panel',
              'Which shelf is warm and whether the freezer has stayed cold',
            ],
            [
              'Both compartments getting warmer',
              'O FF, a recent outage or installation, or a door that stayed open',
              'The last known cold time and both readings',
            ],
            [
              'Fridge near its usual temperature, frozen food softening',
              'A freezer drawer that stops short or packaging caught at the edge',
              'Drawer position, frost location and the freezer reading',
            ],
            [
              'Only one area seems warm',
              'Where the thermometer was placed and whether groceries block an air opening',
              'How the same shelf behaves with the door closed',
            ],
            [
              'Normal panel, warmer readings after an earlier recovery',
              'When the pattern repeats and whether an alert returns',
              'Times, temperatures and a photo of any code',
            ],
          ],
        },
        links: [{ label: 'If the freezer is warming first', href: '/blog/freezer-not-freezing/' }],
      },
      {
        heading: 'Look at the last thing that changed',
        paragraphs: [
          'After a large grocery trip, look for a tall container that pushes a shelf forward or a bag sitting against a vent. In a French-door model, check each edge of the doors after both have closed. Look along the freezer drawer for a corner of packaging caught between the gasket and cabinet. Move accessible food or packaging only. Never force a door or drawer.',
          'After a move or installation, note when the refrigerator was first powered and what the installer said about startup. Follow the model’s startup instructions while keeping food elsewhere. A new cabinet cooling for the first time and an established refrigerator losing temperature overnight call for different decisions.',
          'If there is a sheet of ice on the interior back wall, take a photo with the door open briefly. Leave covers in place. Do not chip the ice, apply a hair dryer or try to reach the fan. A picture of where the frost began can help if it disappears before the visit.',
        ],
      },
      {
        heading: 'Two examples with the same 37°F display',
        paragraphs: [
          'Example one. After rearranging groceries, the refrigerator thermometer reads 46°F. The freezer measures 0°F. A tall pitcher keeps a door shelf from clearing the interior shelf. Protect the food, move the pitcher and verify that the door closes normally. Watch the thermometer for recovery. If it stays warm or happens again, explain that the freezer stayed cold throughout.',
          'Example two. The refrigerator also measures 46°F, but the freezer is now 21°F and rising. There is no O FF message. A low hum comes and goes. Report the loss in both sections promptly. From the kitchen you cannot reliably separate fan noise from compressor operation, or diagnose a refrigerant problem by sound.',
          'These are examples of how to describe the fault. Neither gives the repair price. If a technician proposes a compressor replacement, ask which checks support that finding and what the written total includes.',
        ],
        links: [
          {
            label: 'Understand a compressor replacement estimate',
            href: '/blog/refrigerator-compressor-replacement-cost/',
          },
        ],
      },
      {
        heading: 'Decide whom to call before paying for a visit',
        paragraphs: [
          'If the refrigerator is new, under a service plan or possibly covered by LG, check the model and purchase date with LG or the plan administrator first. Ask who must perform the work, whether labor and parts are treated separately and whether you need authorization before scheduling. A warranty term printed on a door alone does not tell you the full cost of a visit.',
          'For an independent in-home assessment, a short description is enough. For example, “LG French door, fridge 46°F at noon, freezer 0°F, controls show 37 and 0, no error, started last night.” Add your ZIP and the model number if accessible. Keep a purchase receipt or serial number for a private warranty conversation.',
          '5VA Appliance Repair visits homes in selected Pennsylvania ZIP codes near Philadelphia. Call or text to confirm model eligibility, visit terms and an appointment. The initial conversation is free. Diagnosis, parts and work are separate.',
        ],
        links: [
          { label: 'Check your home’s service ZIP', href: '/service-areas/' },
          {
            label: 'Ask about in-home refrigerator repair',
            href: '/services/refrigerator-repair/',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my LG refrigerator show 37°F when it feels warm?',
        a: 'On many LG panels this is the target you selected. Check the inside with a separate appliance thermometer. LG’s usual starting settings are 37°F for fresh food and 0°F for the freezer. Follow your model manual if the controls differ.',
      },
      {
        q: 'Does a working ice dispenser mean the freezer is fine?',
        a: 'A dispenser can deliver cubes made before the cooling problem began. Check the current freezer temperature and whether the contents are softening. Old ice alone cannot confirm that the unit is still freezing.',
      },
      {
        q: 'Should I keep lowering the set temperature while I wait?',
        a: 'Record the current setting first. If it was accidentally changed, restore the model’s recommended setting. With a normal setting and rising temperatures, protect your food and arrange help. Repeated changes make it harder to tell whether the unit is recovering.',
      },
    ],
    sources: [
      {
        title: 'LG USA — How to disable Demo Mode',
        url: 'https://www.lg.com/us/support/help-library/lg-refrigerator-how-to-disable-demo-mode-CT10000021-1337637756594',
      },
      {
        title: 'LG USA — How to change the temperature setting',
        url: 'https://www.lg.com/us/support/help-library/lg-refrigerator-how-to-change-the-temperature-setting--20152285479167',
      },
      {
        title: 'LG USA — If your refrigerator is not cold enough',
        url: 'https://www.lg.com/us/support/help-library/if-your-lg-refrigerator-is-not-cold-enough--20155457094933',
      },
      {
        title: 'FDA — Refrigerator thermometers and safe storage',
        url: 'https://www.fda.gov/food/buy-store-serve-safe-food/refrigerator-thermometers-cold-facts-about-food-safety',
      },
      {
        title: 'FoodSafety.gov — Refrigerated and frozen food charts',
        url: 'https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage',
      },
    ],
  },
];
