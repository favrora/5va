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

export const novemberLaundryGuides: Guide[] = [
  {
    slug: 'dryer-not-spinning',
    title: 'Dryer Not Spinning? What to Check When the Drum Stays Still',
    category: 'Laundry care',
    description:
      'A powered dryer can hum, count down, or heat while the drum stays still. Identify what happened, what to leave alone, and when to arrange dryer repair.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'dryer not spinning',
    relatedServices: ['dryer-repair'],
    takeaway:
      'If the drum stops tumbling during an active cycle, turn the dryer off and keep it off. Record whether the cycle counted down, whether you heard a hum, and whether the drum moved at first. A powered display or warm door cannot tell you which part failed.',
    sections: [
      {
        heading: 'Start with what happened before you stopped the cycle',
        paragraphs: [
          'A dryer that stopped tumbling after ten minutes gives a technician different information from one that beeped once and never entered a cycle. Recall the first thing you noticed. The countdown may have continued, the motor may have hummed, or everything may have gone dark. Those observations are useful even if you only caught the last few seconds. There is no need to start the dryer again to confirm them.',
          'Separate normal pauses from a real stall. Some dryers reverse the drum, pause at the end of a cycle, or tumble intermittently in a wrinkle-prevention setting. If the load remained in one place during the active part of a cycle, a strong noise developed, or the machine became unusually hot, leave it off. Consult your model’s description of the selected cycle so you can tell the service team how it normally behaves.',
        ],
        table: {
          caption: 'What a stationary dryer drum can tell you',
          headings: ['What you noticed', 'What to write down', 'Next step'],
          rows: [
            [
              'Display never responded',
              'Any outage, blank display, or breaker that tripped',
              'Use the no-start guide and avoid resetting a breaker that trips again.',
            ],
            [
              'Timer ran but laundry stayed in one place',
              'Any hum, change in heat, and when the drum stopped',
              'Keep the machine off and arrange an appliance assessment.',
            ],
            [
              'Drum turned before stopping',
              'Time into the cycle, load size, and any click or scrape',
              'Save those details for service. Do not repeat the cycle.',
            ],
            [
              'Door would not close normally',
              'Whether clothing was caught or a latch looked damaged',
              'With the dryer off and cool, inspect only what is visible. Never force the latch.',
            ],
            [
              'Burning odor, smoke, or unusual heat',
              'Whether you already noticed a hot plug, stalled drum, or gas odor',
              'Keep clear of unsafe equipment and follow emergency guidance for smoke, fire, or suspected gas.',
            ],
          ],
        },
        links: [
          { label: 'What to record if the dryer never starts', href: '/blog/dryer-wont-start/' },
          {
            label: 'What to do if the dryer smells like burning',
            href: '/blog/dryer-smells-like-burning/',
          },
        ],
      },
      {
        anchor: 'example',
        heading: 'When a stationary shelf inside the drum is intentional',
        paragraphs: [
          'Some dryers accept a removable drying rack for shoes or sweaters. On a rack cycle the item is supposed to stay put. The fact that a shoe stayed upright tells you very little about drum movement. Check the manual for the accessory and the cycle selected on your last load.',
          'If ordinary loose clothes stayed in the same position and the machine hummed, got unusually hot or stopped, leave it off. Avoid reaching through the door to push the drum or holding a door switch down to watch it run. Report whether the display counted down and whether the sound ended by itself.',
        ],
      },
      {
        heading: 'Check the load and door with the dryer off',
        paragraphs: [
          'Once the dryer is cool and there are no signs of smoke, gas, or electrical damage, look for fabric pinched in the door and any loose object you can safely pick up from the visible drum. Note if the load contained one wet bulky item or was heavier than usual. An overloaded dryer can struggle, and a door that never latched can stop a cycle from beginning, but neither observation proves the machine is safe to run again after an actual stall.',
          'Leave the drum, cabinet, and wiring intact. Trying to spin the drum by hand to identify a belt failure, jump-starting it from the door opening, or pressing an exposed switch bypasses the clues a technician needs and may put you near unsafe moving parts. If you already saw a code, photograph it from a safe spot with the dryer off. Mention a recent installation or move and whether the unit is stacked.',
        ],
      },
      {
        heading: 'Why a hum or warm door does not identify a bad belt',
        paragraphs: [
          'The parts that support and turn the drum vary by dryer. A belt, tension pulley, motor, or drum support can look like the same failure from the outside. Some models also interrupt operation when a drive component fails or a safety switch opens. A hum is consistent with a dryer that tried to start, but it doesn’t establish whether the motor itself failed or was prevented from turning.',
          'A dryer that became warm without tumbling needs to stay off. The heat observation matters because it helps describe the sequence, not because it proves the drive or heating components are working correctly. A technician can use the model, the original complaint, and an inspection of the drive and drum support system to narrow the cause before recommending parts.',
        ],
        links: [
          { label: 'Compare a squeak while the drum still turns', href: '/blog/dryer-squeaking/' },
          { label: 'Why a tumbling dryer can leave clothes damp', href: '/blog/dryer-not-drying/' },
        ],
      },
      {
        heading: 'Prepare a clear report for your repair visit',
        paragraphs: [
          'A useful call might start with “the dryer ran for ten minutes, then the drum stopped, the timer kept going, and I turned it off.” Add the model number if the label is accessible without moving the unit. Mention a smell, a new noise, a blocked door, or a problem that happened immediately after installation. If the appliance is still covered by a manufacturer plan, check its process before authorizing independent work.',
          '5VA assesses residential dryers in the Pennsylvania ZIP codes listed in our service directory. An initial call is free. Confirm coverage and the diagnostic visit before booking. You can review the work and price after inspection before approving a repair.',
        ],
        links: [
          { label: 'Arrange an in-home dryer assessment', href: '/services/dryer-repair/' },
          { label: 'Understand how dryer repair is quoted', href: '/blog/dryer-repair-cost/' },
          { label: 'Check 5VA’s home-visit coverage', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my dryer run but the drum does not spin?',
        a: 'The controls may respond even when the drum drive cannot turn. Record when the drum stopped and whether the startup sound or heat changed. The model and a technician’s inspection can separate the possible causes.',
      },
      {
        q: 'Can a dryer still get hot if the belt breaks?',
        a: 'Dryers react differently depending on their design and interlocks. Warmth with a stationary drum is enough reason to stop using the machine. It does not confirm a broken belt.',
      },
      {
        q: 'Should I remove the wet clothes?',
        a: 'If the dryer is off and has cooled normally, you can remove laundry through the normal door. Stay away if there is smoke, suspected gas, or an electrical hazard. Do not force a stuck door or move the appliance.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool Product Help: dryers that do not tumble or spin',
        url: 'https://producthelp.whirlpool.com/Laundry/Dryers/Dryer/Operation/Not_Starting/Not_Tumbling_or_Spinning_-_Dryer',
      },
      {
        title: 'Whirlpool: household dryer drive, support, and control symptoms',
        url: 'https://www.whirlpool.com/blog/washers-and-dryers/how-to-fix-dryer-not-spinning.html',
      },
    ],
  },
  {
    slug: 'dryer-smells-like-burning',
    title: 'Dryer Smells Like Burning? When to Leave and What to Tell a Technician',
    category: 'Laundry care',
    description:
      'Respond safely to a burning dryer smell. Separate smoke or suspected gas from an odor that stopped, and gather useful details before a repair visit.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'dryer smells like burning',
    relatedServices: ['dryer-repair'],
    takeaway:
      'If you see smoke or flames, get everyone out and call 911 from outside. If you suspect a gas leak, leave immediately without using switches or a phone inside, then call 911 or your gas utility from a safe location. For an unexpected burning smell with no smoke or suspected gas, stop the dryer if the controls are safe to reach and leave it off.',
    sections: [
      {
        heading: 'Choose the next action before looking for the cause',
        paragraphs: [
          'The first decision depends on what is happening now. An appliance assessment can wait when there is smoke, flame, suspected gas, or an unsafe electrical condition. Do not take a close sniff to identify a smell. If there is smoke or fire, get out, close doors behind you if safe, call 911 from outside, and follow responders’ instructions. Do not reopen the dryer to look for flames or collect laundry.',
          'If you suspect natural gas, leave without touching appliance controls, switches, outlets, or shutoff valves. Make the call after you reach a safe location. Philadelphia Gas Works gives this guidance for its service area. If your home uses a different utility, call its emergency line or 911 from outside. Do not go back in until emergency responders or the utility say it is safe.',
        ],
        table: {
          caption: 'Dryer odor scenarios and the safest next action',
          headings: ['What is happening now', 'Do this first', 'What follows'],
          rows: [
            [
              'Smoke or visible fire',
              'Evacuate and call 911 from outside.',
              'Stay out and follow the fire department’s instructions.',
            ],
            [
              'Possible gas odor',
              'Leave immediately without operating switches.',
              'Call the utility or 911 from a safe location.',
            ],
            [
              'Hot plug, scorch mark, or melted outlet',
              'Stay clear of the plug and outlet. Never touch damaged electrical parts.',
              'If there is active smoke or fire, evacuate and call 911. Have any supply damage checked by a qualified electrician.',
            ],
            [
              'Burning odor stopped after shutdown',
              'Leave the dryer off and allow the area to cool.',
              'Report what happened before testing the dryer or arranging a regular service visit.',
            ],
          ],
        },
      },
      {
        heading: 'Document the sequence from a safe location',
        paragraphs: [
          'Once everyone is safe, write down the cycle, approximate time into the load, and any change you noticed before the smell. Did the drum stall, did a scrape develop, or had a normal load already been taking much longer to dry? Did the odor seem to arrive with the laundry, or did you notice scorching near an outlet? Use observations you already have. Leave the machine off rather than running an empty cycle to demonstrate the problem.',
          'Note whether this was the first use after installation, an unfamiliar cycle, or a load containing a rubber-backed article, foam, or fabric exposed to oil. Manufacturers have model-specific instructions on what can go in the dryer. A first-use note is useful history, but an unexpected burning smell still calls for caution. Keep any photos you already took and leave disassembly to the appropriate professional.',
        ],
      },
      {
        anchor: 'example',
        heading: 'What to tell the building manager after an incident',
        paragraphs: [
          'Once everyone is safe and emergency responders have dealt with any immediate danger, let the building manager know which laundry room was involved and whether the dryer is in a stacked closet. Include any exhaust warning you remember and where smoke or odor was first noticed. Do not go back inside to collect a model number or photograph.',
          'Before the next use, establish who will inspect the appliance and who is responsible for the building exhaust. A clean lint screen says nothing about heat damage inside the dryer or further along the duct. Keep the machine out of use until it has been cleared by qualified professionals.',
        ],
        links: [
          { href: '/blog/how-to-clean-dryer-vent/', label: 'What a vent inspection should cover' },
        ],
      },
      {
        heading: 'Separate the appliance, exhaust path, and electrical supply',
        paragraphs: [
          'A vented dryer moves air past the clothes and out of the building. A restriction in the exhaust can slow drying and raise concern about heat buildup. Friction inside the cabinet and faults in an appliance’s wiring can also cause a burning smell. Those clues can occur together. A clean lint screen does not establish that the full duct is clear, and a smell near the machine does not explain whether the outlet or the dryer caused it.',
          'A technician can inspect the dryer when it is safe to do so and may point you to a qualified electrician for an outlet problem or to a vent specialist for a building duct issue. Leave panels, plugs with damage, and gas connections alone. If you rent, notify the property manager after emergency concerns have been addressed, especially when the outlet or exhaust is part of the building.',
        ],
        links: [
          {
            label: 'What airflow problems can look like before an odor develops',
            href: '/blog/dryer-not-drying/',
          },
          {
            label: 'What to record if the drum stopped turning',
            href: '/blog/dryer-not-spinning/',
          },
        ],
      },
      {
        heading: 'When an in-home dryer assessment makes sense',
        paragraphs: [
          'After a smoke or possible gas event, follow the responder’s clearance instructions before considering appliance service. If the odor was confined to the dryer and there is no active emergency, explain that the machine has been turned off. Give the model if you can obtain it without moving the dryer, mention whether the unit is electric or gas if known, and tell the service team when the odor appeared.',
          '5VA assesses residential dryers at customers’ homes in the Pennsylvania ZIP codes listed in our service directory. Confirm coverage and the diagnostic visit before booking. 5VA is an appliance repair service. Emergencies go to the fire department or appropriate utility.',
        ],
        links: [
          { label: 'Discuss a residential dryer assessment', href: '/services/dryer-repair/' },
          { label: 'See the home-visit service area', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I finish the load if the burning smell faded?',
        a: 'Leave the dryer off. A smell can disappear after the cycle ends even when its source remains. Report the original symptom and get appropriate help before using the dryer again.',
      },
      {
        q: 'Does a burning smell usually mean the dryer vent is clogged?',
        a: 'Restricted exhaust is one possibility, especially if familiar loads recently took longer. A stalled drum, friction, wiring, and the electrical supply can also be involved. Treat the smell as a reason to stop, then have the relevant equipment checked.',
      },
      {
        q: 'What if I smell gas but see no smoke?',
        a: 'Leave the area immediately without operating switches or using a phone indoors. Call your gas utility or 911 from safety outside. Wait for clearance before returning.',
      },
    ],
    sources: [
      {
        title: 'U.S. Fire Administration: appliance and electrical fire prevention',
        url: 'https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/appliance-and-electrical/',
      },
      {
        title: 'U.S. Fire Administration: escaping a home fire',
        url: 'https://www.usfa.fema.gov/gallery/pictographs/escape-planning.html',
      },
      {
        title: 'Philadelphia Gas Works: what to do if you smell gas',
        url: 'https://www.pgworks.com/emergency-safety',
      },
      {
        title: 'LG owner’s manual: dryer safety instructions',
        url: 'https://gscs-manual.lge.com/DFZ/MFL71996102/en-us/topics/topic_4.html',
      },
    ],
  },
  {
    slug: 'washing-machine-not-filling-with-water',
    title: 'Washing Machine Not Filling With Water? Compare No Fill, Slow Fill, and Low Water',
    category: 'Laundry care',
    description:
      'Find the clue that separates a washer that will not fill from a slow fill, a temperature-specific problem, or the normal low water level of an efficient washer.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'washing machine not filling with water',
    relatedServices: ['washer-repair'],
    takeaway:
      'Record whether the washer starts, whether the load gets wet, and whether the issue depends on the temperature or appears at rinse. Some washers use little visible water and briefly sense the load first. A dry load after a stalled cycle or a repeated fill error is a different concern.',
    sections: [
      {
        heading: 'First distinguish no fill from a low water level',
        paragraphs: [
          'If a high-efficiency washer looked emptier than an older machine, check what the load did. Did the cycle advance and wet the clothes evenly, or did it sit at the same stage with dry laundry? Some machines pause to sense load size and add water in stages. The model manual is the best reference for normal behavior. A dry load after an interrupted cycle, or a fill time that suddenly stretches on familiar settings, deserves a closer look.',
          'Also separate water entering too slowly from water entering and escaping. A washer may accept some water, then appear never to build a level. On a recently installed machine that pattern can point to the drain hose arrangement, which is different from a dead inlet. Notice what happened during the last ordinary cycle rather than running a series of tests to force a failure.',
        ],
        table: {
          caption: 'Fill patterns to share when you call about a washer',
          headings: ['What you observed', 'Clue to save', 'What to do next'],
          rows: [
            [
              'Whole cycle completed with little water visible',
              'Whether the load wetted and rinsed as usual',
              'Compare with normal sensing and water levels in the manual.',
            ],
            [
              'Cycle started but laundry stayed dry',
              'Display stage, fill code, and whether the door or lid latched',
              'Check visible supply conditions and arrange help if the issue repeats.',
            ],
            [
              'Cold washes work but warm or hot stalls',
              'Which settings worked, and whether a nearby tap has normal supply',
              'Mention the temperature pattern and follow your model’s installation instructions.',
            ],
            [
              'Wash fills but rinse stalls',
              'Whether it finishes washing before the error, and what the display says',
              'Record the stage. A rinse problem can reveal a supply or cycle issue.',
            ],
            [
              'Water enters but the level disappears',
              'Any recent move, new standpipe, or obvious hose change',
              'Use your model’s installation diagram as a reference and leave plumbing or hose changes to qualified help.',
            ],
          ],
        },
      },
      {
        anchor: 'example',
        heading: 'It took water for the wash, then stopped before rinsing',
        paragraphs: [
          'A machine that washed clothes for twenty minutes has already accepted some water. If it stopped with a full tub, the next fill may be waiting for the previous water to leave. If the tub emptied and a fill message appeared instead, keep the exact letters and the selected temperature with your notes.',
          'A recent plumbing visit is especially relevant if the last successful load used a different temperature. Ask the installer to verify both supply connections against the model instructions. Leave hoses attached. A call about “no water during rinse, tub empty, cold supply work yesterday” gives a much clearer starting point than “won’t wash.”',
        ],
        links: [
          {
            href: '/blog/lg-washer-oe-code/',
            label: 'If an LG display reads OE during the transition',
          },
        ],
      },
      {
        heading: 'Look for changes outside the washer',
        paragraphs: [
          'Think about timing. Was a supply valve recently shut after plumbing work, did the machine get pushed back into a laundry closet, or did a hose get moved during installation? If the hoses and valves are clearly visible from a safe position, note a crushed hose, an obvious shutoff, or a leak without pulling out the appliance. A stacked washer can be especially difficult to move without damaging fittings or compromising its support.',
          'When it’s safe, compare ordinary flow at a nearby faucet. Weak flow at multiple fixtures suggests the building supply may need attention first. Normal faucet flow does not prove that water reaches the washer’s particular shutoff or inlet. Some models also need both hot and cold supplies connected as specified even when you normally choose a cold wash. Mention any recent plumbing work during the service call.',
          'If water is leaking or keeps coming in after the washer stops, keep away from wet electrical equipment. Close only a clearly identified water shutoff you can safely reach from a dry location. Get qualified help for an active leak or uncontrolled fill.',
        ],
        links: [
          {
            label: 'What to check if the washer leaks water',
            href: '/blog/washer-leaking-water-philadelphia/',
          },
        ],
      },
      {
        heading: 'Record the exact stage and code rather than guessing the part',
        paragraphs: [
          'Use the words on the display or the code from the last completed attempt. A lid that never latched and a drain error at the end of washing call for different checks than a long fill. Do not force a latch or bypass a lid switch. If the model number is easy to read, write it down so the correct manual can be used for the code. Code meanings and maintenance procedures do not transfer cleanly between models.',
          'A technician may need to check the water reaching the washer, the sensing and control sequence, and the components that admit water. A slow fill alone is not a reliable diagnosis of a bad valve. Leave the inlet assembly, hose connections, and protected screens intact unless qualified to follow your model’s instructions safely.',
        ],
        links: [
          {
            label: 'If water stays in the drum at the end instead',
            href: '/blog/washer-not-draining/',
          },
          {
            label: 'If the load is wet but the washer will not spin',
            href: '/blog/washer-not-spinning-philadelphia/',
          },
        ],
      },
      {
        heading: 'Prepare for an in-home washer assessment',
        paragraphs: [
          'A helpful description is “cold wash completes, but the warm program stops during fill with this code, and the issue started after a move.” Add whether you saw water entering or draining away, where the unit is installed, and whether access is restricted. These details help separate a washer problem from a supply or drainage setup issue.',
          '5VA assesses household washers in the Pennsylvania ZIP codes listed in our service directory. Call or text to confirm coverage and ask what the diagnostic visit includes. The initial call is free, and you can review the proposed work and price after inspection.',
        ],
        links: [
          { label: 'Ask about in-home washing machine repair', href: '/services/washer-repair/' },
          {
            label: 'Compare washer repair estimate details',
            href: '/blog/washing-machine-repair-cost/',
          },
          { label: 'Check ZIP codes for in-home appointments', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my washer look like it has almost no water?',
        a: 'Some models use a low visible water level and add water while sensing and moving the load. Compare with the instructions for your model. Dry laundry, a stalled cycle, or a repeated fill error is a reason to investigate.',
      },
      {
        q: 'Can a washer fill on cold but not on hot?',
        a: 'Yes. A temperature-specific issue can involve the incoming supply, an installation detail, or an appliance fault. Report the working and failing settings and any changes at nearby fixtures.',
      },
      {
        q: 'Can poor drain hose placement make a washer look like it is not filling?',
        a: 'It can. If water seems to enter then disappear, compare the visible setup with the manufacturer’s installation diagram and note any recent move. Have a qualified person correct hose placement or building drain issues.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool Product Help: checking washer fill hoses and supplies',
        url: 'https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Installation_Support/Checking_the_Fill_Hoses_if_the_Washer_is_not_Filling',
      },
      {
        title: 'Whirlpool Product Help: slow fill on a top-load washer',
        url: 'https://producthelp.whirlpool.com/Laundry/Washers/Top_Load_Washer/Cycle_Concerns/Not_Filling_or_Long_Fill_-_Washer',
      },
      {
        title: 'Whirlpool Product Help: front-load washer fills slowly or not at all',
        url: 'https://producthelp.whirlpool.com/Laundry/Stacked_Laundry_Center/Laundry_Tower/Washer/Cycle_Concerns/Not_Filling_or_Takes_too_long_to_fill/Not_Filling_or_Filling_Slowly/Not_Filling_or_Filling_Slowly_-_Front_Load_Washer',
      },
    ],
  },
];
