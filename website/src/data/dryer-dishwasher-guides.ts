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

export const dryerAndDishwasherGuides: Guide[] = [
  {
    slug: 'dryer-not-drying',
    title: 'Dryer Not Drying Clothes? What Warm, Damp Laundry Can Tell You',
    category: 'Laundry care',
    description:
      'Dryer heats but clothes stay damp? Use load patterns, cycle timing, and airflow clues to decide whether you need dryer repair or an exhaust inspection.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'dryer not drying',
    relatedServices: ['dryer-repair'],
    takeaway:
      'Warm, damp clothes after a full cycle point to a different problem than a dryer that runs cold or quits early. Check how wet the load came out of the washer, what cycle ran, and the accessible lint filter. Stop using the dryer if you notice unusual heat, smoke, a burning smell, or signs of restricted exhaust.',
    sections: [
      {
        heading: 'Check how the cycle ended and what stayed wet',
        paragraphs: [
          'Think about the last ordinary load that failed. Did the cycle finish close to its usual time, end much sooner, or keep adding time? Were the clothes warm and damp throughout, or wet only at waistbands, cuffs, and thick seams? Record what you remember. A test cycle is unnecessary if you suspect a blocked exhaust or a safety problem.',
          'One thick towel folded inside a duvet cover can stay wet while the exposed fabric dries. A sensor cycle that ends early on a few lightweight pieces is a different pattern. When ordinary mixed loads begin coming out uniformly damp, especially after months of drying normally, the change is worth investigating even if the drum turns and produces some heat.',
        ],
        table: {
          caption: 'Drying symptoms and the best clue to check first',
          headings: ['What happened', 'What to check or record', 'Who can help if it repeats'],
          rows: [
            [
              'One bulky item is wet inside folds',
              'Whether the rest of the load dried normally',
              'Use the model’s bedding or bulky-load instructions',
            ],
            [
              'Warm load is damp after a full cycle',
              'Lint filter condition, vent warning, and installation changes',
              'Appliance repair or an exhaust specialist, depending on the source',
            ],
            [
              'Sensor cycle ends early with damp items',
              'Load size, cycle selection, and recent changes in laundry products',
              'A dryer technician if the pattern continues with normal loads',
            ],
            [
              'Clothes were dripping before going in',
              'Washer spin setting, error codes, and water left in the washer',
              'Washer repair if the washer repeatedly leaves loads saturated',
            ],
            [
              'Drum turns but clothes stay cold',
              'Heat setting, fuel type, and whether this happens on normal cycles',
              'Dryer repair for a heat assessment',
            ],
          ],
        },
        links: [
          {
            label: 'What to do when the dryer turns but has no heat',
            href: '/blog/dryer-not-heating-philadelphia/',
          },
        ],
      },
      {
        anchor: 'example',
        heading: 'One wet waistband or a whole load of damp towels?',
        paragraphs: [
          'Take the last mixed load apart in your head. Dry shirts with one wet waistband can point to different fabric thicknesses or a cycle that ended before the heaviest piece was dry. If the model manual permits, sort by weight when doing the next normal load. Do not use a longer, hotter setting to override an airflow warning.',
          'If even a uniform load now takes twice as long as it used to, compare the washer’s final spin and any recent change to the exhaust route. When the dryer displays a restriction warning, stop using it and have the air path checked. Extra drying time cannot clear a blocked duct.',
        ],
        links: [{ href: '/blog/lg-dryer-d80-code/', label: 'Read the LG Flow Sense warning' }],
      },
      {
        heading: 'Follow the water back to the washer',
        paragraphs: [
          'A dryer starts with whatever water the washer spin left behind. If you can wring water from several pieces right after a normal wash, write that down before treating the dryer as the only suspect. A delicate cycle may deliberately use a slower spin. A heavy item bunched up on one side can also interrupt a high-speed spin. Check the washer display and cycle settings against its manual.',
          'Look for water at the bottom of the washer after the cycle. Standing water suggests a drainage question, while clothes left too wet with an otherwise empty tub can point toward incomplete spin. Note whether this affects every load or only a single blanket or bath mat. Start a service request with the first appliance that showed an abnormal result.',
        ],
        links: [
          {
            label: 'What to record when a washer leaves clothes wet',
            href: '/blog/washer-not-spinning-philadelphia/',
          },
          {
            label: 'Check a washer that leaves standing water',
            href: '/blog/washer-not-draining/',
          },
        ],
      },
      {
        heading: 'Review the filter, load, and drying mode',
        paragraphs: [
          'With the dryer off and cool, remove and clear the normal lint screen as your manual describes. Some screens develop a coating from laundry products even after visible lint is removed. If the manufacturer recommends washing the screen, follow the model instructions and let it dry fully before reinstalling it. Always reinstall it before using the dryer.',
          'Then review the cycle you used. Air-only and low-temperature settings produce different results from a regular heated cycle. A single lightweight item may also make inconsistent contact with some moisture sensors. For a load that was mostly dry except for heavy pieces, check the care labels and the machine’s instructions for separating fabrics and sizing loads. If the manual describes a user-cleanable moisture sensor, follow its method and leave the wiring and panels alone.',
        ],
      },
      {
        heading: 'Identify whether your dryer uses a building exhaust',
        paragraphs: [
          'On vented dryers, warm air has to carry moisture out through a duct. A clean lint screen tells you little about the rest of that path. Report any vent warning, visible crushed duct without moving the appliance, new heat or humidity around the dryer, or a reminder that the problem began after installation. If you already observed a reachable outdoor flap staying shut while the dryer was running normally, mention that too. Keep exhaust observations to accessible locations and off ladders.',
          'A dryer in a stacked closet or a building with a long concealed run has venting beyond what you can see from the room. Avoid pulling the unit out, disconnecting its exhaust to run a comparison cycle, or moving a gas connection. Stop using the dryer if restricted exhaust seems possible. A vent specialist or building manager can address the building duct. An appliance technician can assess drying performance inside the dryer.',
          'A ventless condenser or heat-pump dryer uses a different setup. Check the model manual for the accessible filters, the condensate tank or drain, and normal drying times. Compare with the machine’s previous performance on the same settings. If it suddenly takes much longer after those routine checks, report the model and any warning before booking service.',
        ],
      },
      {
        heading: 'Stop using a dryer that overheats or smells unusual',
        paragraphs: [
          'Leave the dryer off if you notice a burning smell, unusual cabinet heat, damaged wiring, or repeated loss of power. Seek emergency help from a safe location for smoke or fire. If you suspect a gas leak, leave the area, avoid operating switches, and call your gas utility or emergency services from outside. Repeated drying cycles can make an airflow or overheating problem worse.',
        ],
      },
      {
        heading: 'What to tell a dryer repair technician',
        paragraphs: [
          'Give the model if the label is accessible, the gas, electric, or ventless setup if known, and one specific example. “A normal towel load remained warm and damp after a full cycle, the lint screen was clear, and the vent warning came on” gives a technician more to work with than a part name. Mention whether the dryer is stacked or installed in a tight closet and whether a building manager controls exhaust access.',
          '5VA provides in-home household dryer assessments in the Pennsylvania ZIP codes listed in our service directory. Call or text to confirm coverage and explain the symptom. The initial call is free. Ask about the visit and diagnostic terms before booking, then review the proposed price after inspection before you approve repair.',
        ],
        links: [
          { label: 'Book an in-home dryer assessment', href: '/services/dryer-repair/' },
          {
            label: 'Compare the details in a dryer repair estimate',
            href: '/blog/dryer-repair-cost/',
          },
          { label: 'See which ZIP codes 5VA visits', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my dryer heat but leave clothes damp?',
        a: 'Look at how wet the clothes came out of the washer, how large the load was, and whether the dryer completed the expected cycle. On a vented dryer, restricted airflow can leave clothes warm and damp. An ordinary load that fails repeatedly deserves an assessment.',
      },
      {
        q: 'Why does my dryer stop before the clothes are dry?',
        a: 'A small load may make poor contact with a moisture sensor, or a setting may end sooner than expected. Report whether the prompt was a normal end-of-cycle signal, a warning, or a full shutdown. Leave the appliance off if it overheats or loses power unexpectedly.',
      },
      {
        q: 'Does a clean lint screen mean the full dryer vent is clear?',
        a: 'The screen is one part of the airflow path. A restriction can be farther along the duct or at the outlet. Mention any airflow warning or change after installation and arrange the right inspection before continuing to use a possibly restricted dryer.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool Product Help: poor drying and long dry times',
        url: 'https://producthelp.whirlpool.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Dryer_is_not_Drying_or_Experiencing_Long_Dry_Times',
      },
      {
        title: 'U.S. Fire Administration: clothes dryer fire safety',
        url: 'https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf',
      },
    ],
  },
  {
    slug: 'dishwasher-leaking',
    title: 'Dishwasher Leaking? What the Location and Timing Tell You',
    category: 'Kitchen care',
    description:
      'Dishwasher leaking from the door, underneath, or by the sink? Stop the leak safely and use where and when water appears to get the right help.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'dishwasher leaking',
    relatedServices: ['dishwasher-repair'],
    takeaway:
      'Stop using the dishwasher and remember where the water first appeared. A spill from the door during washing, water at the sink during draining, and a puddle that grows while the machine is off need different kinds of help. Leave it installed and use dry, safe access only to shut off its water or power.',
    sections: [
      {
        heading: 'Stop the cycle and act safely around the water',
        paragraphs: [
          'Keep people and pets out of the wet area and stop using the dishwasher. If you can reach the correct breaker from a dry location, turn off its power. If the dishwasher’s water shutoff is clearly identified and accessible from a dry area, close it. For a continuing leak, unclear shutoff, or water near electrical wiring, leave wet controls and plugs alone and call for the appropriate help. Do not stand in water to reach a switch or valve.',
          'Once conditions are safe, move items from nearby dry cabinets to protect them. Note if water ran under flooring, into another cabinet, or downstairs. In a rental or multiunit building, tell the property manager about water spreading beyond the appliance. Photos of the visible first wet spot and any display alert are useful if already available. Leave the dishwasher off and avoid restarting it to make a video.',
        ],
      },
      {
        anchor: 'example',
        heading: 'The floor is wet only after you open the door',
        paragraphs: [
          'A few drops that land directly below a cup as the rack slides forward have a different history from a puddle already on the floor before unloading. Think about which surface was wet first. A wet cabinet edge, a damp toe kick or swelling in adjacent wood is worth reporting even if the visible puddle was small.',
          'If the source is uncertain, stop using the appliance. Do not start another cycle with a towel across the front to see how much water escapes. Tell the technician whether the door was still closed when you noticed the water, and whether anyone had just used the sink.',
        ],
        links: [
          {
            href: '/blog/samsung-dishwasher-lc-code/',
            label: 'Samsung LC alert with a dry or wet floor',
          },
        ],
      },
      {
        heading: 'Match the first wet spot to the cycle stage',
        paragraphs: [
          'The biggest puddle is usually where water collected rather than where it began. Think back to the first wet edge you saw. Was it directly below one door corner, inside the sink cabinet, or along the bottom trim? The timing helps distinguish water entering the machine from spray during washing or water leaving through the drain.',
          'Use the table to describe the last incident to a technician. The same wet spot can have several causes, so report what you observed before buying a seal or deciding which hose must be at fault.',
        ],
        table: {
          caption: 'Dishwasher leak patterns and what to report',
          headings: ['Where and when', 'Useful details', 'Likely starting point for help'],
          rows: [
            [
              'Door corner during washing',
              'Foam, newly loaded tall items, door rubbing cabinet, or visible seal damage',
              'Appliance assessment if the door-area leak repeats',
            ],
            [
              'Below the front trim during fill or wash',
              'First visible puddle, error code, and whether the water was still rising',
              'Appliance assessment without removing trim',
            ],
            [
              'Under the sink or at the air gap during draining',
              'Sink backup, a recent disposal change, or water at the fitting',
              'Discuss the drain connection with a plumber or installer',
            ],
            [
              'Water keeps appearing after the cycle ends',
              'Whether the cabinet or dishwasher area got wet first and whether fresh water returns',
              'Leave the water off if safely reachable and seek help for the active leak',
            ],
            [
              'Leak alert and no visible puddle',
              'Exact wording, model, and whether it followed an installation or normal cycle',
              'Appliance assessment before resetting or restarting',
            ],
          ],
        },
      },
      {
        heading: 'Look for visible clues at the door',
        paragraphs: [
          'With the dishwasher off and cool and the area dry, look along the exposed gasket for trapped food, a torn section, or a spot where the door appears to rub. Check for a rack, baking sheet, or utensil that blocks the door or spray arm. A door can latch even when a cabinet edge interferes with how it closes. Report a bent hinge, loose door, or new gap after installation without forcing the latch.',
          'Suds at the door are another clue. Hand dish soap, residue from prewashing, too much automatic dishwasher detergent, and a spilled rinse aid can all create foam. Note what went into that load and check the manual for cleanup guidance. Keep a dishwasher with a floor puddle, a leak alert, or unexplained water underneath out of service until the source is identified.',
        ],
        links: [
          {
            label: 'Check rack and detergent patterns when dishes stay dirty',
            href: '/blog/dishwasher-not-cleaning/',
          },
        ],
      },
      {
        heading: 'Separate a drain backup from a leak under the tub',
        paragraphs: [
          'A sink-side air gap, where installed, may discharge water near the faucet when the drain path is obstructed. A slow kitchen sink, recent disposer replacement, or wet cabinet around sink plumbing belongs in the service request. Water appearing there can require a plumber or the original installer. A puddle under the appliance with the surrounding sink plumbing dry calls for an appliance inspection. Mention the timing in either case.',
          'Standing water inside the tub is another observation to record. An amount confined to the filter sump can be normal on some models, while water above the filter area after the program finishes suggests a drainage issue. Both a leak and a drainage complaint can occur during the same cycle. Keep the model instructions close and leave hose, pump, and electrical checks to the proper service provider.',
        ],
        links: [
          {
            label: 'What to report when the dishwasher leaves standing water',
            href: '/blog/dishwasher-not-draining/',
          },
        ],
      },
      {
        heading: 'Explain whether the leak followed installation or a normal cycle',
        paragraphs: [
          'The first leak after a new installation, cabinet adjustment, flooring change, or sink repair gives the installer or technician a useful timeline. Note the last cycle you remember finishing without water on the floor. On a dishwasher that ran normally for years, repeated water beneath the unit, changes in fill or drain sounds, and a new leak code give a better starting point than guessing between a pump and a seal.',
          'Leave the machine in place. An installed unit preserves the door fit, mounting position, and connection layout the technician needs to see. A leak under the tub or a moisture alarm can require inspection even after the floor dries. Have any previously captured photo and your model number available if you can reach the label safely.',
        ],
      },
      {
        heading: 'Arrange an in-home dishwasher repair assessment',
        paragraphs: [
          'Tell the provider your ZIP code, the model if known, where water first appeared, which part of the cycle was underway, and whether the leak continued after shutdown. For example, “water appeared below the left door corner halfway through a normal wash, inside the sink cabinet was dry, and there was no foam” is enough to start the conversation.',
          '5VA assesses household dishwashers in the Pennsylvania ZIP codes listed in our service directory. Call or text to confirm coverage and ask about the diagnostic visit. The initial call is free. If a repair is suitable, the proposed work and price are provided after inspection for you to review before approving it.',
        ],
        links: [
          { label: 'Schedule household dishwasher repair', href: '/services/dishwasher-repair/' },
          {
            label: 'Understand a dishwasher repair estimate',
            href: '/blog/dishwasher-repair-cost/',
          },
          { label: 'See ZIP codes for in-home visits', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is it a bad door gasket if water leaks from the bottom of the dishwasher door?',
        a: 'A damaged gasket is one possibility. Foam, items blocking the spray arm or closure, a door that rubs the cabinet, and water spreading forward from beneath the unit can look similar. Check visible clues with the appliance off and cool and report if the leak repeats.',
      },
      {
        q: 'Why is my dishwasher leaking when it is off?',
        a: 'Check from a dry location whether new water is appearing or an earlier puddle is spreading. A supply connection, inlet fault, or nearby sink plumbing may need attention. Keep the appliance off and shut off its water if the valve is accessible safely.',
      },
      {
        q: 'Can I keep using a dishwasher with a small leak?',
        a: 'Leave it off until you identify the source. A little water at the front can come from a larger leak beneath the floor or cabinet. Note the first wet spot and the timing, then arrange the appropriate inspection.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool Product Help: dishwasher leak locations and causes',
        url: 'https://producthelp.whirlpool.com/Dishwashers/Product_Info/Dishwasher_Product_Assistance/Dishwasher_Leaking_Troubleshooting_Guide',
      },
      {
        title: 'GE Appliances: dishwasher leak prevention and drain clues',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=18954',
      },
      {
        title: 'GE Appliances: water below the dishwasher and leak alerts',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=16828',
      },
    ],
  },
];
