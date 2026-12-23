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

export const novemberDishwasherGuides: Guide[] = [
  {
    slug: 'dishwasher-smells',
    title: 'Dishwasher Smells? Find Where the Odor Starts',
    category: 'Kitchen care',
    description:
      'Trace dishwasher odors to the filter, lingering water, or the sink cabinet. Learn what you can check safely and when cleaning alone is unlikely to help.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'dishwasher smells',
    relatedServices: ['dishwasher-repair'],
    takeaway:
      'An odor inside a dry tub and a sewer-like smell near the sink need different checks. Start with where you first noticed the smell and whether dirty water returns after the dishwasher has finished. Stop using it for a strong electrical or burning odor.',
    sections: [
      {
        heading: 'Identify the first place you notice the odor',
        paragraphs: [
          'Before adding a product or running a cycle, notice whether you smell it when opening the dishwasher, while standing at the sink, or only after a cycle. If you remember the first load it affected, write down whether dishes were stored in the machine for a few days, whether they felt gritty, and whether the display showed that the cycle finished. There is no need to lean over the drain or deliberately recreate a strong smell.',
          'A smell on dishes does not automatically mean the dishwasher is holding dirty water. Food residue can stay in the filter or collect around accessible edges even when the tub looks mostly clean. On the other hand, a machine that smells worse whenever the sink empties may need a different kind of inspection. Keep those two observations separate if they both apply.',
        ],
        table: {
          caption: 'Use the odor location and water behavior to choose a first check',
          headings: ['What you noticed', 'Look for', 'Next step'],
          rows: [
            [
              'Sour smell when you open a dry tub',
              'Food particles or greasy film around accessible surfaces',
              'Clean only the surfaces and filter allowed by your manual',
            ],
            [
              'Odor returns with cloudy water on the tub floor',
              'Whether water remained at the end or appeared later',
              'Follow the standing-water guide and describe the timing',
            ],
            [
              'Smell strongest at the sink or under the cabinet',
              'Slow sink drainage or odor with the dishwasher off',
              'Discuss a possible sink or household drain issue with a plumber',
            ],
            [
              'Burning odor, smoke, or visible damage',
              'What happened before you stopped the cycle',
              'Leave the appliance off and get appropriate help',
            ],
          ],
        },
      },
      {
        anchor: 'example',
        heading: 'The dishwasher smells fine until someone uses the sink',
        paragraphs: [
          'Think back to unloading. If the machine smelled clean and the odor came back after dinner dishes were rinsed in the sink, check whether dirty water has reappeared on the dishwasher floor. Compare the smell near the sink with the smell inside the cool machine. A photo taken before any cleaning preserves the water level.',
          'Tell a plumber or property manager if the sink also gurgles or backs up. If the dishwasher itself retains food residue in one area, take the filter instructions from the model manual. Do not pour drain opener into the appliance or mix cleaning products to mask the odor.',
        ],
        links: [
          {
            href: '/blog/whirlpool-dishwasher-not-draining/',
            label: 'When water returns to a Whirlpool dishwasher',
          },
        ],
      },
      {
        heading: 'Check accessible food and detergent residue',
        paragraphs: [
          'Let the machine cool and look at the lower rack area and visible door-edge surfaces. Some models have a filter you can remove and wash, while others use a different design. Use the instructions for your model. If your manual permits removal, rinse the filter as directed, reinstall it securely, and leave fasteners, pumps, and access panels alone. Stop if you see glass shards or a sharp object you cannot safely remove.',
          'Use only cleaning products and cycles approved for the model. Avoid mixing cleaners, adding regular hand dish soap, or pouring drain opener into the dishwasher. Those shortcuts can add a new problem without addressing the odor. After a routine cleaning, note whether the smell disappeared for several loads or came back immediately. That comparison helps distinguish repeated residue from a persistent water issue.',
        ],
      },
      {
        heading: 'Separate water that stayed from water that came back',
        paragraphs: [
          'On some models, a small amount of water down inside the filter well is normal. That is different from a broad pool across the tub floor or dirty water touching dishes in the lower rack. If you safely notice a pool, remember whether it was there as soon as the finished load was opened or appeared hours later. A quick photo from above, if you already have one, can show how much water is involved.',
          'A backed-up sink, gurgling after sink use, or a recurring wet cabinet may involve the installation or household plumbing. Keep hoses and fittings in place. If you see water escaping or approaching an outlet, stop using the appliance and get the appropriate help before cleaning or running a test load.',
        ],
        links: [
          {
            label: 'Dishwasher water left in the tub or returning later',
            href: '/blog/dishwasher-not-draining/',
          },
          { label: 'Find where dishwasher water is leaking', href: '/blog/dishwasher-leaking/' },
        ],
      },
      {
        heading: 'Know when to arrange a dishwasher assessment',
        paragraphs: [
          'An odor that persists after approved cleaning, especially with grit, poor drainage, leaks, or repeat errors, is worth describing to a technician. Tell us the model if the label is easy to reach, the cycle you ran, where the odor is strongest, and whether it happens with the dishwasher off. Mention a recent dishwasher, disposal, or sink installation without moving anything under the counter.',
          '5VA assesses household dishwashers in the Pennsylvania ZIP codes listed in our service directory. We repair appliances at your home. Sink and household drain repairs fall outside that service, as do commercial machines and retail parts sales. Call or text to confirm coverage and any diagnostic charge before booking.',
        ],
        links: [
          { label: 'In-home dishwasher repair', href: '/services/dishwasher-repair/' },
          { label: 'Check the 5VA service area', href: '/service-areas/' },
          {
            label: 'What different racks can tell you about poor cleaning',
            href: '/blog/dishwasher-not-cleaning/',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my dishwasher smell even when it looks clean?',
        a: 'Check the accessible filter and door edges for trapped food or film. If the smell is stronger at the sink or returns with water in the tub, note that pattern before using another cleaner.',
      },
      {
        q: 'Is a little water under the dishwasher filter always a problem?',
        a: 'Some models retain a small amount in the well. Compare with your manual. A persistent pool across the tub floor, especially if it is cloudy or appears later, is a different concern.',
      },
      {
        q: 'Should I run a cleaning cycle to get rid of a burning smell?',
        a: 'Leave the dishwasher off. A strong electrical smell, smoke, or damage needs attention before any further cycles. If there is smoke or fire, seek emergency help from a safe location.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool: causes of dishwasher odor',
        url: 'https://producthelp.whirlpool.com/Dishwashers/Product_Info/Dishwasher_Cleaning_and_Care/Removing_Odors_in_your_Dishwasher',
      },
      {
        title: 'Whirlpool: water left in the filter area',
        url: 'https://producthelp.whirlpool.com/Dishwashers/Dishwasher/Operation/Not_Draining%2F%2FWater_Remains/Water_Remains_In_Filter_Area_-_Dishwasher',
      },
      {
        title: 'Whirlpool: dishwasher filter types and cleaning',
        url: 'https://producthelp.whirlpool.com/Dishwashers/Product_Info/Dishwasher_Cleaning_and_Care/How_to_Clean_the_Dishwasher_Filters',
      },
    ],
  },
  {
    slug: 'dishwasher-not-drying',
    title: 'Dishwasher Not Drying? Compare Plastics, Glass, and the Tub',
    category: 'Kitchen care',
    description:
      'Learn what damp plastic, water on glassware, and a wet tub can each tell you. Compare your model’s drying options before arranging dishwasher repair.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'dishwasher not drying',
    relatedServices: ['dishwasher-repair'],
    takeaway:
      'First check what remained wet after a completed cycle. Plastic can hold droplets while glass dries normally. If glass and ceramic now come out wet on the same cycle that previously dried them, note the selected dry option, rinse aid, and any errors.',
    sections: [
      {
        heading: 'Use the last load as a comparison',
        paragraphs: [
          'When a dishwasher suddenly seems to dry poorly, take a few seconds before reaching for a towel. Were only lightweight lids and plastic containers wet? Was moisture limited to the recessed base of upside-down mugs? Or were the flat surfaces of glasses and ceramic plates still covered in droplets? Which surfaces stayed wet is often a better starting point than how damp the machine looked as a whole.',
          'Also check what finished. Opening the door before the full cycle ends, selecting rinse-only, or changing to a short program can change the result. Compare against a load the machine used to dry successfully. If you recently switched detergent, changed the rack height, or started washing more plastics, write down that difference rather than assuming a part failed.',
        ],
        table: {
          caption: 'What the wet items can tell you',
          headings: ['After the cycle', 'What to compare', 'What to do'],
          rows: [
            [
              'Glass and ceramic dry, plastics wet',
              'Whether plastic-heavy loads behaved this way before',
              'Use the loading and dry options approved for your model',
            ],
            [
              'Water stays only in mug bases or lids',
              'Whether the recess can be angled downward',
              'Position items so water can drain off',
            ],
            [
              'Inside walls wet, dishes mostly dry',
              'Whether your model uses condensation drying',
              'Check the manual for the expected tub appearance',
            ],
            [
              'Flat glass and ceramic surfaces wet on both racks',
              'Final cycle status, dry setting, and rinse-aid level',
              'Arrange assessment if the same normal setup keeps failing',
            ],
          ],
        },
      },
      {
        anchor: 'example',
        heading: 'The top rack drips onto a dry bottom rack',
        paragraphs: [
          'Check the order in which you unload. Water can collect in the concave base of an upside-down mug. Pulling out the upper rack first tips that water onto plates that may have dried perfectly. A line of droplets directly below one cup is a useful clue.',
          'After a completed cycle has cooled, unload the bottom rack first. At the next normal loading, angle cups so the bases drain and secure light containers as the manual recommends. If glassware is still uniformly wet and the cycle never finished, save the exact display. Standing water across the floor of the tub is a separate issue.',
        ],
        links: [
          {
            href: '/blog/dishwasher-wont-turn-on/',
            label: 'When the dishwasher stopped before finishing',
          },
        ],
      },
      {
        heading: 'Check cycle settings before taking anything apart',
        paragraphs: [
          'Read the manual for the exact model, including which options the selected cycle supports. Drying systems vary. Some machines use a heated or fan-assisted phase. Others rely in part on moisture condensing on a cooler tub surface, which can leave droplets on the walls even when the dishes dried. Some open the door automatically near the end. A visible heating coil or a manual door-opening step is not universal.',
          'Check whether the cycle and drying option you intended were actually selected. Some models remember settings while others apply different defaults by cycle. Check the rinse-aid indicator and the manual’s directions for filling or adjusting that dispenser. Rinse aid helps droplets move off dishes. Pouring extra detergent into the wash compartment does not serve the same purpose.',
        ],
      },
      {
        heading: 'Give the water somewhere to go',
        paragraphs: [
          'Where the rack supports it, tilt mugs, bowls, and containers so water can run out of their recesses. Leave gaps around flat food-storage lids and utensils that tend to nest. Follow the model guide for the placement of dishwasher-safe plastics. When you unload, starting with the bottom rack can help you avoid dripping water from the upper rack onto plates that were already dry.',
          'If there are no safety concerns and you run another normal load, change one routine setting at a time and compare similar items. That way you can tell whether the change mattered. If the old cycle now leaves a wet film on glasses and plates, report the before-and-after difference. Leave vents, panels, door hardware, and internal electrical work to a qualified technician.',
        ],
      },
      {
        heading: 'Report other symptoms with the drying problem',
        paragraphs: [
          'A large pool above the filter after the cycle, detergent left in the dispenser, or plates that are still dirty tells a different story from clean plates that dry poorly. Note those symptoms together. If a fault code or an unexpected shutdown is involved, photograph the display if safe. Stop using the dishwasher if it leaks, trips power, or smells strongly of burning.',
          '5VA assesses residential dishwashers at homes in the Pennsylvania ZIP codes listed in our service directory. Share the model, cycle name, and which dishes stay wet. Ask about coverage and visit charges before booking. Household plumbing work, commercial machines, and parts-only purchases are outside our repair service.',
        ],
        links: [
          {
            label: 'Household dishwasher repair at your home',
            href: '/services/dishwasher-repair/',
          },
          {
            label: 'What to do if the dishwasher leaves standing water',
            href: '/blog/dishwasher-not-draining/',
          },
          {
            label: 'Check a dishwasher that leaves dishes dirty',
            href: '/blog/dishwasher-not-cleaning/',
          },
          { label: 'Check 5VA’s home-visit coverage', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why are plastic containers wet while plates are dry?',
        a: 'Plastic retains less heat than heavier dishware, and lids can trap water in their edges. Check placement and the options your model supports before treating damp plastic alone as a fault.',
      },
      {
        q: 'Should the inside of my dishwasher be completely dry?',
        a: 'That depends on the drying system. Condensation-drying models can have droplets on the tub walls. Compare the appearance with your manual and how well the dishes themselves dried.',
      },
      {
        q: 'Do wet dishes mean I need a heating element?',
        a: 'No single part can be identified from that symptom. Finishing the cycle, drying technology, settings, rinse aid, and the loading pattern all affect the result.',
      },
    ],
    sources: [
      {
        title: 'Bosch: dishwasher drying options, spacing, and rinse aid',
        url: 'https://www.bosch-home.com/us/owner-support/get-support/support-selfhelp-dishwasher-not-drying',
      },
      {
        title: 'Bosch: condensation drying and normal moisture in a model’s use and care manual',
        url: 'https://media3.bosch-home.com/Documents/9001799087_A.pdf',
      },
      {
        title: 'GE Appliances: dry cycle behavior by dish material and shape',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=18926',
      },
    ],
  },
  {
    slug: 'dishwasher-wont-turn-on',
    title: 'Dishwasher Won’t Turn On? Check What the Controls Still Do',
    category: 'Kitchen care',
    description:
      'Distinguish a blank dishwasher panel from a locked, delayed, or unlatched machine. Learn what to record for safe diagnosis before arranging repair.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'dishwasher wont turn on',
    relatedServices: ['dishwasher-repair'],
    takeaway:
      'A blank panel calls for different checks than lights or beeps with no start. Use normal controls and the model manual to check standby, control lock, delay, and door closure. Leave the unit off for leaks, smoke, overheating, or repeated power loss.',
    sections: [
      {
        heading: 'Decide whether the dishwasher is dark or refusing to start',
        paragraphs: [
          'Think of the last time you pressed a button. Did you see a clock or lock icon, get a beep, or watch a light flash when you closed the door? On some models the controls are hidden along the top of the door. A dark panel when the appliance is idle is different from a panel that remains blank after you use the waking step in the model manual.',
          'Record any recent installation, outage, or change in how the door closes. If the controls accepted Start but the tub stayed dry, note how far the displayed program advanced. Check your manual for what the model does before the initial fill. A tub left full after an interrupted wash is a different report. Save the last observed stage and code instead of pressing Start again to recreate either symptom.',
        ],
        table: {
          caption: 'Sort starting symptoms by the appliance’s response',
          headings: ['What you noticed', 'Check or record', 'Next step'],
          rows: [
            [
              'No lights and no response to the normal wake control',
              'Recent outage, routine wall switch, or known power interruption',
              'Ask about appliance versus supply diagnosis',
            ],
            [
              'Lock, clock, or countdown on the display',
              'The symbol and the exact model’s instructions',
              'Check control lock, standby, or delayed start',
            ],
            [
              'Start flashes or beeps when you close the door',
              'Whether a rack or utensil blocks closure',
              'Follow the model’s latch and Start sequence',
            ],
            [
              'Cycle started, then stopped with water inside',
              'Last stage that completed and any saved error',
              'Use the cycle and drainage guide to describe the interruption',
            ],
          ],
        },
        links: [
          {
            label: 'Dishwasher starts but does not appear to fill',
            href: '/blog/dishwasher-not-getting-water/',
          },
          {
            label: 'Dishwasher stops mid-cycle or leaves water behind',
            href: '/blog/dishwasher-not-draining/',
          },
        ],
      },
      {
        heading: 'Check the normal wake, lock, and delay controls',
        paragraphs: [
          'Check the manual for the buttons and indicators on your model. Some controls sleep between cycles. A lock icon or several flashes after a button press can indicate the control lock is on. A remaining time shown beside a clock symbol can be a delayed start rather than a failed timer. If the indicator is unfamiliar, note it first so you can look it up without changing several settings at once.',
          'On hidden-control models, the order of selecting the cycle, pressing Start, and closing the door can matter. Use the sequence your manufacturer describes. Do not assume that a button combination from a different dishwasher works on yours. If the controls respond but every valid start attempt ends at the same beep or flash, record that response for the service call.',
        ],
      },
      {
        anchor: 'example',
        heading: 'It starts with the door open, then nothing happens',
        paragraphs: [
          'On some top-control dishwashers you select the cycle while the buttons are visible, press Start and then close the door within a model-specific interval. A light or beep while the door is open can mean the controls accepted a selection. It does not establish that washing began.',
          'Check the start sequence and any delay indicator in the manual. A utensil sticking out behind the rack can keep the door from seating. Once the machine is off and cool, look for an obvious obstruction without forcing the latch. If pressing on the door is the only way to make the machine respond, stop using it and report that behavior.',
        ],
        links: [
          {
            href: '/blog/samsung-dishwasher-lc-code/',
            label: 'If the apparent start is a Samsung leak alert',
          },
        ],
      },
      {
        heading: 'Inspect visible door obstructions without forcing the latch',
        paragraphs: [
          'With the dishwasher off, check whether a pan handle, tall utensil, or shifted rack keeps the door from closing normally. Move the obstruction and return the rack to its usual position. Close the door normally. If it closes at an odd angle or will not engage with normal pressure, leave it alone. Avoid slamming the door or reaching into the latch, which is part of the safety system.',
          'A latch symptom on a recently installed unit may matter even when the racks look clear. Note any new cabinet interference or door alignment issue, and report the installation change. Leave the dishwasher in place rather than loosening brackets, altering the leveling, or pulling the appliance forward.',
        ],
      },
      {
        heading: 'Treat a blank display and a power hazard separately',
        paragraphs: [
          'Check whether the appliance has a normal accessible wall switch you recognize and whether the manual describes a safe check for a power interruption. If you see a tripped breaker, note it. Leave electrical covers, hardwired connections, appliance panels, and plugs behind installed cabinetry alone. An electrician can assess the household circuit if other equipment is also affected or there is an obvious supply problem.',
          'A leak, scorch mark, strong electrical smell, unusual heat, or repeated breaker trip is a reason to stop. Do not keep restoring power or running a cycle as a test. Keep clear of water around electrical connections. For smoke or fire, get to safety and seek emergency help. For a repeating start fault with no safety warning, share the model and exact response with an appliance technician.',
        ],
      },
      {
        heading: 'Prepare a short description for a repair visit',
        paragraphs: [
          'State whether the machine is fully dark or responds but will not start. Include the last cycle that completed, any symbol or beep, and whether the work follows a move, outage, or cabinet change. Bring along a photo of the model label only if accessible without moving the dishwasher.',
          '5VA visits homes in the Pennsylvania ZIP codes listed in our service directory. We assess residential dishwashers and explain the proposed repair and price after inspection. Call or text to confirm coverage and any diagnostic charge. Household wiring, plumbing, commercial equipment, and retail parts purchases are outside the service.',
        ],
        links: [
          {
            label: 'Discuss a non-starting dishwasher with 5VA',
            href: '/services/dishwasher-repair/',
          },
          { label: 'See residential service areas and ZIP codes', href: '/service-areas/' },
          {
            label: 'Learn how dishwasher repair quotes are explained',
            href: '/blog/dishwasher-repair-cost/',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my dishwasher beep but not start?',
        a: 'Look for a control-lock or delay indicator and check the door and Start sequence in your manual. Note the beep pattern if those user controls are set correctly.',
      },
      {
        q: 'Does a blank dishwasher display mean the control board failed?',
        a: 'A blank panel has several possible causes, including power supply, sleep mode, and the appliance itself. Record what still responds and have the appropriate supply or appliance assessment before buying parts.',
      },
      {
        q: 'Should I keep resetting a dishwasher that went dark mid-cycle?',
        a: 'Avoid repeated resets. Record the stage, whether water remains, and any unusual smell, noise, or breaker trip. Leave the machine off if there is a leak or electrical warning.',
      },
    ],
    sources: [
      {
        title: 'GE Appliances: dishwasher with no power or response',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=17396',
      },
      {
        title: 'GE Appliances: dishwasher lights or sounds but will not start',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=38984',
      },
      {
        title: 'Whirlpool: door latching, control lock, standby, and delayed start',
        url: 'https://producthelp.whirlpool.com/Dishwashers/Dishwasher/Operation/Not_Starting%2F%2FNo_Operation/Not_Starting_or_Operating_-_Dishwasher',
      },
    ],
  },
];
