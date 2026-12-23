import type { JournalArticle } from './journal.ts';

type Guide = Pick<
  JournalArticle,
  | 'slug'
  | 'title'
  | 'category'
  | 'description'
  | 'publishedOn'
  | 'updatedOn'
  | 'primaryKeyword'
  | 'relatedServices'
  | 'takeaway'
  | 'sections'
  | 'faqs'
  | 'sources'
>;

export const washerAndIceMakerGuides: Guide[] = [
  {
    slug: 'washer-making-loud-noise',
    title: 'Washer Making a Loud Noise? Match the Sound to the Cycle',
    category: 'Laundry care',
    description:
      'A washer that bangs on spin, rattles during wash, or grinds while draining needs different checks. Learn what to record before calling for repair.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'washer making loud noise',
    relatedServices: ['washer-repair'],
    takeaway:
      'Use the last cycle to identify when the noise began: while filling, while moving clothes, while draining, or as the drum sped up. Stop using the washer if it moves violently, scrapes loudly, leaks, or smells burnt. Check only what you can reach safely with the washer stopped.',
    sections: [
      {
        heading: 'Identify the first noisy part of the cycle',
        paragraphs: [
          'A washing machine can fill, move the load, pump water out, and start spinning within minutes. If you hear a harsh sound near the end, the drum may be picking up speed or the pump may still be draining. Look at the cycle display from a safe distance and remember whether the sound sped up with the basket. A short burble near the end of draining is different from a rough growl that rises every time the drum accelerates.',
          'Write down the first moment the sound occurred, the load you washed, and whether it was a one-off or a change from the washer’s usual sound. If you already have a recording, note where you were standing and what the display showed. Avoid running a troublesome washer solely to make a clip. Keep hands, phones, and clothing clear of the machine while it moves.',
        ],
        table: {
          caption: 'Washer noise by cycle stage',
          headings: ['When and what you hear', 'Clue you can record', 'What to do next'],
          rows: [
            [
              'Brief hiss or buzz while filling',
              'Whether water entered at the usual rate and the program advanced',
              'Look up normal fill sounds and note any fill error',
            ],
            [
              'Metallic tick during slow wash movement',
              'Whether it sounded once per turn or changed with different clothing',
              'Inspect pockets and the visible drum after it stops',
            ],
            [
              'Hum or chatter while pumping out',
              'Whether water remained after the cycle and whether the sound ended',
              'Use the drainage guide if the water stayed in the drum',
            ],
            [
              'Soft thumps with one heavy item on spin',
              'Whether the tub finished spinning and the machine stayed in place',
              'Check the manual for the right cycle and load size',
            ],
            [
              'Roar, grinding, or repeated hard impact on spin',
              'How fast it began, whether it repeated, and if the unit moved',
              'Leave the washer off and book an assessment',
            ],
          ],
        },
      },
      {
        anchor: 'example',
        heading: 'Why the loudest sound can come just before spin',
        paragraphs: [
          'A washer often removes water before it accelerates. If the sound began while the drum was nearly still, the time on the display may give the misleading impression that the basket caused it. Listen to an existing recording for the sound of water entering the laundry sink and the point at which the basket picked up speed.',
          'If a rattle stopped with the water flow and the basket then spun smoothly, report that order. If the cabinet began to move as the basket sped up, stop the machine if safe and leave it off. Never brace a moving washer. A recent move or a single waterlogged blanket belongs in the description.',
        ],
        links: [
          {
            href: '/blog/lg-washer-ue-code/',
            label: 'See how LG reports a load it cannot balance',
          },
        ],
      },
      {
        heading: 'Separate a ticking load from a noise that follows the drum',
        paragraphs: [
          'If the noise began after you put in jeans, a jacket, or a work apron, look for a loose coin, buckle, or zipper pull once the machine has stopped and the door unlocks on its own. Check the visible basket for loose items. If something is caught behind the edge of the basket or in a seam, leave it in place and describe where it is. An item that slips into a hidden area needs safe access, and a sharp edge can cut the door seal or your hand.',
          'If the same ticking or rubbing was audible with different ordinary loads, note whether the interval tracked the basket speed. Location matters too. Something touching the outside of the machine can rattle without a part inside it failing. With the washer idle, look for a loose item on top, a laundry basket against the cabinet, or a visible hose touching the wall. Leave the hookups and the washer in place.',
        ],
      },
      {
        heading: 'Know what a drain sound can tell you',
        paragraphs: [
          'A pump often hums while moving water and may gurgle near the end as air enters the line. If that familiar sound has become louder or has a grinding quality, describe how long it lasted and whether the tub emptied. Wet laundry with an empty tub can be a spin problem. A visible pool of water left behind points to drainage first.',
          'Avoid opening a covered pump area or trying to drain a full machine onto the floor. Some models have owner-accessible filters with specific drainage instructions, and some do not. Check your exact model’s manual before touching an access door. If the cycle stopped with a fault code, save the exact letters and digits for the technician.',
        ],
        links: [
          {
            label: 'Diagnose standing water after a wash cycle',
            href: '/blog/washer-not-draining/',
          },
          {
            label: 'Tell a spin problem from a drainage problem',
            href: '/blog/washer-not-spinning-philadelphia/',
          },
        ],
      },
      {
        heading: 'Treat a single heavy load differently from a repeatable roar',
        paragraphs: [
          'A saturated bath mat or a group of sheets that twists into one bundle can thump as it moves around. Wait until the program has safely stopped and unlocked before handling the load. If the sound was mild, the washer stayed still, and the manual allows the items, use the loading and cycle guidance for the next ordinary wash. Avoid redistributing a load while the basket is moving.',
          'A low rumble like a truck that gets louder as the drum speeds up across normal loads is an observation worth reporting. On some models, bearings, the drive mechanism, or other moving assemblies may need evaluation. A banging noise that appeared immediately after a move or installation can also point to setup or clearance. Tell the installer or technician about the move and the model. Keep stacked units and machines in tight closets installed until access can be assessed.',
        ],
      },
      {
        heading: 'Stop when the sound comes with movement, water, or heat',
        paragraphs: [
          'Stop using the washer if it walks across the floor, repeatedly bangs the cabinet, leaks, smokes, or gives off a burning smell. Use the normal controls only if you can safely reach them. Keep clear of moving equipment and wet electrical areas. A washer that inched forward may have pulled a hose even if the floor looks dry at first.',
          'Leave cabinet panels, lid locks, wiring, and hoses in place. For water appearing on the floor, note its location and whether the machine filled, washed, or drained shortly beforehand. Report any tingling or repeated loss of power and get appropriate electrical help before using the unit again.',
        ],
        links: [
          {
            label: 'Find the first sign of a washer leak',
            href: '/blog/washer-leaking-water-philadelphia/',
          },
        ],
      },
      {
        heading: 'Send a symptom description that helps the technician prepare',
        paragraphs: [
          'A useful description might be “front-load washer, sharp scrape on the last high-speed spin, normal drain, started last week, happened with two normal loads.” Include the model if the label is accessible, any saved code, and whether the stack or closet limits access. If it only thumped with one comforter and washed other items quietly, mention that too.',
          '5VA Appliance Repair makes home visits for residential washers. Call or text +1 (267) 704-8588 daily from 7 AM to 8 PM. We serve the Pennsylvania ZIP codes listed in our service directory. Share your ZIP and washer model to confirm fit and availability. The initial call is free, with no obligation to book. Diagnostic visits and repair work are charged separately.',
        ],
        links: [
          {
            label: 'Arrange an in-home washing machine assessment',
            href: '/services/washer-repair/',
          },
          {
            label: 'Compare washing machine repair estimates',
            href: '/blog/washing-machine-repair-cost/',
          },
          { label: 'See the home-visit service area', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is my washing machine loud only during spin?',
        a: 'A bulky load can make a rhythmic thump. A new roar or scraping that gets louder with drum speed across normal loads is a reason to stop using the washer and get it inspected. Tell the technician what was in the load and whether the unit moved.',
      },
      {
        q: 'How can I tell if the noise is coming from the pump?',
        a: 'Note whether it starts as water leaves, whether the drum is moving, and whether water remains afterward. Those clues point the inspection toward drainage. Sound alone cannot tell you which part needs repair.',
      },
      {
        q: 'Should I run the washer so a technician can hear the noise?',
        a: 'Describe what you already heard and share an existing clip if you have one. Leave the washer off if it scraped, moved violently, leaked, or smelled burnt. A technician can decide how to check it on site.',
      },
    ],
    sources: [
      {
        title: 'Samsung US Support: washing machine sounds by symptom',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10007169/',
      },
      {
        title: 'Whirlpool: washing machine noise, drain, and spin troubleshooting',
        url: 'https://www.whirlpool.com/blog/washers-and-dryers/how-to-fix-a-washing-machine.html',
      },
    ],
  },
  {
    slug: 'ice-maker-not-working',
    title: 'Refrigerator Not Making Ice but Water Works? Check These Clues',
    category: 'Kitchen care',
    description:
      'When the fridge dispenses water but the ice bin stays empty, check the controls, cooling, and recent changes before booking an ice maker repair.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'refrigerator not making ice but water works',
    relatedServices: ['ice-maker-repair', 'refrigerator-repair'],
    takeaway:
      'Check whether the bin contains cubes, whether the ice maker is enabled, and whether the freezer is keeping food solid. Normal water flow at the door leaves several possibilities open on the ice side. Leave water connections and frozen parts in place if the cause is unclear.',
    sections: [
      {
        heading: 'Look in the ice bin before assuming the ice maker failed',
        paragraphs: [
          'A refrigerator can give you a glass of water from the door while the ice bin stays empty. It can also make plenty of ice while nothing comes through the chute. Start with the ice bin. Open the compartment the usual way and look in the bucket or pull it out only if it slides out normally and the owner’s manual shows how. Note whether it is empty, full of loose cubes, or holding a solid clump.',
          'The ice maker fills and freezes a batch, then releases it into the bin. On models with ice through the door, a separate dispensing mechanism moves stored cubes toward the chute. Water at the door tells you the refrigerator can deliver water to that outlet. The ice maker still needs water at the mold, cold enough conditions, and a signal to complete its own cycle. Which components are shared varies by model.',
        ],
        table: {
          caption: 'What to record when water works but there is no ice',
          headings: ['What you see', 'What it helps distinguish', 'Next step'],
          rows: [
            [
              'Empty bin and normal water flow',
              'Ice production issue with at least some water supply to the fridge',
              'Check ice-making mode, bin position, and freezer temperature',
            ],
            [
              'Loose cubes in the bin but no cubes through the door',
              'The machine is making ice and the dispenser is the next question',
              'Note lock status, selected mode, and any dispenser sound',
            ],
            [
              'Sparse or unusually small cubes and slow water flow',
              'A change in how water reaches the refrigerator may affect both functions',
              'Record filter history and any recent plumbing or installation changes',
            ],
            [
              'Empty bin and freezer food is softening',
              'A cooling problem may be affecting ice as well as food',
              'Keep doors closed and prioritize the cooling issue',
            ],
            [
              'Bin stuck in place, recurring frost, or a new leak',
              'A blockage, temperature issue, or water problem needs a closer look',
              'Leave the bin in place and discuss service',
            ],
          ],
        },
      },
      {
        anchor: 'example',
        heading: 'How to tell old cubes from a fresh batch',
        paragraphs: [
          'A bin can look full after weeks of little use, even when the maker stopped producing ice days ago. Think about a recent occasion when you used ice. Did the level recover? If the machine is otherwise working safely, note the level after normal use and compare it after the production interval in your model manual. Avoid repeatedly opening the freezer.',
          'Fresh loose cubes in the bin and an empty glass at the door point toward the delivery side. A bin that never replenishes calls for a check of production, temperature and water supply. On a dual system, record the two bins separately.',
        ],
        links: [
          {
            href: '/blog/frigidaire-refrigerator-ice-maker-not-working/',
            label: 'Check which Frigidaire bin has stopped making ice',
          },
        ],
      },
      {
        heading: 'Confirm the ice maker is enabled and the bin can seat',
        paragraphs: [
          'Look up the exact model and check its ice settings. Depending on the refrigerator, ice production may be controlled by a display setting, a switch, or a shutoff arm. Some models have separate controls for different styles of ice. A dispenser lock can also affect what comes out of the door while production continues. Photograph the displayed status if the symbols are unclear, and follow the manual’s normal controls.',
          'If the bin is removable and can slide out freely, reinstall it as the manual shows. Note anything that may have shifted after you cleaned the freezer or took the bin out. If the bin seems frozen in place, leave it there. Forcing the bucket, pushing a wire into a line, or trying to melt ice with a hair dryer can damage parts. A packed bin or one fused block is an important detail for the service call.',
        ],
        links: [
          {
            label: 'Compare normal ice maker sounds with a new fridge noise',
            href: '/blog/refrigerator-making-noise-philadelphia/',
          },
        ],
      },
      {
        heading: 'Watch the freezer as carefully as the water dispenser',
        paragraphs: [
          'Check the freezer setting, then compare it with the actual condition of what is stored inside. The number on a control panel may be the target temperature. If you already use an appliance thermometer, report what it reads after the doors have been closed and the temperature has had time to stabilize. Mention softening food, a door that will not sit flush, or heavy frost that returns after clearing.',
          'If the freezer is warming, a repair visit needs to address cooling rather than starting with an ice maker part. Keep the doors shut as much as possible and use the food-storage guidance in the linked freezer guide when food starts to soften. If the rest of the freezer looks and feels normal, the ice-specific observations are still useful. One reading or a frozen food item is a clue, not a test of the full cooling system.',
        ],
        links: [
          {
            label: 'Prioritize food and cooling when the freezer warms up',
            href: '/blog/freezer-not-freezing/',
          },
          {
            label: 'Check a refrigerator that is also losing cooling',
            href: '/blog/refrigerator-not-cooling/',
          },
        ],
      },
      {
        heading: 'Put recent water and filter changes in order',
        paragraphs: [
          'Think back to the last normal batch. Did production stop after a filter replacement, an outage, a refrigerator move, or work on an under-sink filter? Compare today’s dispenser flow with what was typical before the change. A normal stream and an empty bin is a different description from a weak stream and unusually small cubes. Mention discolored ice, drips, or a new sound if it started at the same time.',
          'Check the owner manual for the correct filter and the steps after replacement, including any flushing directions for that model. After installation or a power interruption, use the manufacturer’s guidance for how long the refrigerator and ice maker need to settle. Avoid guessing at a universal wait or repeatedly running a reset. Leave plumbing and electrical connections in place and report any suspected supply issue to the appropriate service provider.',
        ],
      },
      {
        heading: 'Know when a continuing problem needs an inspection',
        paragraphs: [
          'If the bin stays empty after normal settings and adequate recovery time, describe that pattern along with whether the water flows as usual. A technician can then check the ice-making cycle and the path that fills it, along with the temperature where ice is made. Those checks can separate a fill, freezing, sensing, or release problem before a part is proposed.',
          'If you see active water leakage, stop dispensing and keep clear of wet electrical areas. If an accessible shutoff can be reached safely, follow the owner’s manual for the water supply and get help. Leave the refrigerator installed. If the unit is under a manufacturer warranty, check eligibility with the manufacturer before authorizing an independent repair.',
        ],
        links: [
          {
            label: 'Identify where refrigerator water is appearing',
            href: '/blog/refrigerator-leaking-water/',
          },
        ],
      },
      {
        heading: 'Book an assessment for a refrigerator ice maker at home',
        paragraphs: [
          'The details to send are the model, your ZIP code, which ice bin is affected, the usual dispenser flow, and when the last batch appeared. For example, “refrigerator freezer, no cubes since the filter was changed, normal water flow, frozen food still solid.” Include a photo of the control screen if it shows a warning. Keep the bin installed if it is stuck.',
          '5VA Appliance Repair assesses built-in refrigerator ice makers on residential home visits. Call or text +1 (267) 704-8588 daily from 7 AM to 8 PM. Coverage includes the Pennsylvania ZIP codes listed in our service directory. Confirm the appliance and your address before booking. The initial call is free, with no obligation. Diagnostic visits and repair work are separate charges.',
        ],
        links: [
          {
            label: 'See residential refrigerator ice maker repair options',
            href: '/services/ice-maker-repair/',
          },
          { label: 'See covered ZIP codes for a home visit', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my fridge dispense water but stop making ice?',
        a: 'The dispenser works even with ice production disabled or with a problem filling, freezing, or releasing cubes. Check the bin, ice-making controls, and freezer condition first. Report a weak or changed water stream too.',
      },
      {
        q: 'Is the ice maker broken if there are cubes in the bin?',
        a: 'Cubes in the bin show that ice has been produced. If nothing comes through the door, note whether those cubes move freely, which mode is selected, and whether you heard the dispenser motor. Share those clues before requesting a part.',
      },
      {
        q: 'How soon should ice return after I replace a water filter?',
        a: 'Follow the instructions for your model, including any priming or waiting period. If the bin remains empty past the manufacturer’s suggested time, report the filter change date and any change in dispenser flow. Avoid repeated resets.',
      },
    ],
    sources: [
      {
        title: 'Samsung US Support: ice production, water supply, and freezer checks',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10002387/',
      },
      {
        title: 'Samsung US Support: diagnose an ice dispenser with ice in the bin',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10007217/',
      },
      {
        title: 'Whirlpool Product Help: refrigerator is not making ice',
        url: 'https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/French_Door_Bottom_Freezer_Refrigerator/Ice_and_Water_Concerns/Ice_and_Dispenser_Concerns/Ice_Production/Not_Making_Ice_-_Refrigerator',
      },
    ],
  },
];
