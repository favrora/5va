import { postalCodes } from './territory.ts';

export const services = [
  {
    slug: 'refrigerator-repair',
    title: 'Refrigerator Repair',
    shortTitle: 'Refrigerators',
    icon: 'fridge',
    description:
      'Is your fridge getting warm, leaking or making a new noise? Tell us what changed and arrange an in-home assessment.',
    overviewTitle: 'Cooling, leaks and ice problems',
    intro:
      'We assess household refrigerators with cooling, leaking, noise and frost problems. Tell us which compartment is affected and when you first noticed the change. If you have a thermometer reading, tell us when you took it and whether it came from the compartment or the control display.',
    symptoms: [
      'Refrigerator compartment feels warmer than usual',
      'Water collecting inside or beneath the appliance',
      'Unusual buzzing, clicking, or rattling',
      'Heavy frost or an ice maker that has stopped working',
      'Door seals that do not seem to close properly',
    ],
    details: [
      {
        title: 'One compartment warms up or both',
        text: 'If the freezer still holds its temperature but the refrigerator feels warm, note any visible frost and whether the refrigerator door closes normally. If both compartments are warming, say that first. The technician can use those observations to decide where to begin checking the cooling system and airflow. Keep door openings brief and deal with perishable food before waiting for a visit.',
      },
      {
        title: 'Water in a drawer, at the dispenser or on the floor',
        text: 'Tell us where the water first appears and whether it follows dispensing, a filter change or ordinary use. A picture of the visible puddle or frost helps the technician distinguish where to check first. Leave the refrigerator installed, with its water line and interior covers in place.',
      },
      {
        title: 'New clicking, rattling or buzzing',
        text: 'If the sound returns, note when it happens and whether the refrigerator is still cooling. A short recording from where you normally hear it can help if the noise stops before the visit. Mention any temperature change alongside the noise.',
      },
      {
        title: 'What happens at a refrigerator visit',
        text: 'Share the model number if the label is easy to reach. Mention an under-counter or built-in installation, a narrow opening or a connected water dispenser when booking. The technician checks the symptom at your home and explains the proposed work and price if repair is suitable. You decide whether to approve the work.',
      },
    ],
    faqs: [
      {
        q: 'Can you help if the freezer works but the fridge is warm?',
        a: 'Yes, describe that exact symptom when you call. It helps narrow the assessment, but a diagnosis still requires checking the appliance.',
      },
      {
        q: 'Should I empty the refrigerator before the visit?',
        a: 'Ask when scheduling. Protect perishable food if temperatures are unsafe, and avoid moving a heavy appliance yourself.',
      },
      {
        q: 'Do you repair my refrigerator brand?',
        a: 'Share the brand, model, and symptoms when you call. We will confirm the appliance details and the next step before booking.',
      },
    ],
  },
  {
    slug: 'washer-repair',
    title: 'Washing Machine Repair',
    shortTitle: 'Washers',
    icon: 'washer',
    description:
      'For a washer that will not drain, spin, finish its cycle, or keep water where it belongs.',
    overviewTitle: 'Drainage, spinning and leak problems',
    intro:
      'A washer that leaves water in the drum needs a different assessment from one that drains but leaves clothes soaking wet. Tell us the last completed stage of the cycle, any error code and whether water is leaking outside the machine. We assess front-load, top-load and stacked household installations at your home.',
    symptoms: [
      'Standing water after the cycle',
      'Clothes coming out unusually wet',
      'Leaks around the door or underneath',
      'Shaking, banging, or a drum that will not spin',
      'Repeated error messages or interrupted cycles',
    ],
    details: [
      {
        title: 'Identify where the cycle stops',
        text: 'Does the washer fill, wash, drain and then spin, or stop before one of those stages? Note whether the door stays locked and whether the same error returns. Do not run more test cycles on a leaking machine or force a locked door.',
      },
      {
        title: 'Wet clothes are not a diagnosis',
        text: 'A single unbalanced load, a drainage problem and a drum that will not turn can leave similar results. Describe the load and the water level after the cycle. Tell us whether this happened once or now happens with ordinary loads, without opening panels to investigate.',
      },
      {
        title: 'Prepare a stacked or tight installation',
        text: 'Mention a dryer stacked above the washer, a drain pan, stairs or a narrow closet when booking. Leave the installation in place and clear a path. If water is near an outlet or other electrical equipment, stay clear and seek appropriate help.',
      },
    ],
    faqs: [
      {
        q: 'Can I keep running a washer that is leaking?',
        a: 'Stop the cycle and avoid further use until the cause is assessed. If water is near electrical equipment, stay clear and get appropriate help.',
      },
      {
        q: 'Do I need an error code to request service?',
        a: 'No. Describe what the washer does and when it stops. A photo of an error code is helpful if one appears.',
      },
      {
        q: 'Can you help with a washer in a rental property?',
        a: 'Yes. Share the location and appliance details, and arrange access and approval with the landlord or property manager before the visit.',
      },
    ],
  },
  {
    slug: 'dryer-repair',
    title: 'Dryer Repair',
    shortTitle: 'Dryers',
    icon: 'dryer',
    description:
      'Get help with a dryer that will not heat, tumble, start, or dry clothes as expected.',
    overviewTitle: 'No heat, long cycles or a drum that will not turn',
    intro:
      'Describe whether the dryer starts, tumbles, produces heat and completes its cycle. Clothes that remain damp can involve the appliance, the load or restricted airflow, so repeated long cycles are not a reliable test. Share the model and whether it is gas or electric before arranging an in-home assessment.',
    symptoms: [
      'Drum turns but clothes stay damp',
      'Dryer does not start or stops mid-cycle',
      'New squeaking, thumping, or scraping',
      'Drum will not turn',
      'Unusual heat or a burning smell',
    ],
    details: [
      {
        title: 'No heat and slow drying are different clues',
        text: 'A drum that turns without heat is a different observation from a dryer that heats but takes too long. Tell us which occurs and whether clothes are already unusually wet when they leave the washer. This helps distinguish the appliance symptom from the rest of the laundry process.',
      },
      {
        title: 'Appliance repair and the exhaust route',
        text: 'Mention a recent move, installation or vent change. Do not pull out a connected gas dryer or dismantle the duct yourself. A blocked building exhaust or a separate vent-cleaning need may require a different service; describe the setup before booking.',
      },
      {
        title: 'Know when to stop',
        text: 'Stop using a dryer with a burning smell, smoke, or unusual heat. For a suspected gas leak, leave the area and contact emergency services or the gas utility from a safe location.',
      },
    ],
    faqs: [
      {
        q: 'Is a dryer repair the same as vent cleaning?',
        a: 'They are different tasks. Tell us about the installation and symptoms so we can confirm what is covered and whether another service is needed.',
      },
      {
        q: 'What should I tell you about my dryer?',
        a: 'Share the brand, model, and whether it is gas or electric. Describe any change in heat, drying time, or noise so we can plan the assessment.',
      },
      {
        q: 'What should I check before calling?',
        a: 'With the dryer off and cool, check the accessible lint screen according to the owner’s manual. Leave internal parts and duct disassembly to an appropriate professional.',
      },
    ],
  },
  {
    slug: 'oven-stove-repair',
    title: 'Oven, Stove & Cooktop Repair',
    shortTitle: 'Ovens & Stoves',
    icon: 'oven',
    description:
      'Help with heating problems, unreliable controls, and cooking appliances that have stopped working properly.',
    overviewTitle: 'Oven and burner problems, assessed separately',
    intro:
      'We assess household ranges, wall ovens, stoves and cooktops with heating, control or door problems. Tell us whether one burner, one oven mode or the whole appliance is affected. Include the fuel type and any displayed code; the same symptom can have different causes on gas, electric and induction models.',
    symptoms: [
      'Oven will not heat or takes much longer than usual',
      'Cooking results are unexpectedly uneven',
      'An element or burner does not work',
      'Display errors or controls that do not respond',
      'Door does not close as expected',
    ],
    details: [
      {
        title: 'Which part stopped working?',
        text: 'Describe whether bake, broil, a particular burner or the display is affected. Mention whether the problem followed a power interruption, spill or cleaning cycle. These observations help plan the visit without repeatedly operating a faulty appliance.',
      },
      {
        title: 'Built-in and freestanding access',
        text: 'Send an overview photo and accessible model label. Tell us about a wall installation, a double oven or restricted access. Leave the appliance secured in place and let it cool before the visit; no self-cleaning cycle or removal is needed.',
      },
      {
        title: 'Keep safety first',
        text: 'Do not keep testing an appliance that smells of gas, sparks, or smokes. For suspected gas leaks, leave the area and call the utility or emergency services from a safe location.',
      },
    ],
    faqs: [
      {
        q: 'Should I run the self-clean cycle before a visit?',
        a: 'No preparation cycle is needed. Let the appliance cool completely and ask for any specific preparation instructions when scheduling.',
      },
      {
        q: 'Can you diagnose an oven over the phone?',
        a: 'Your description helps us plan, but similar symptoms can have different causes. A reliable diagnosis requires assessing the appliance.',
      },
      {
        q: 'What information should I have ready?',
        a: 'The brand, model, and fuel type are useful. Add any displayed error code and tell us whether the issue affects the oven, burners, or both.',
      },
    ],
  },
  {
    slug: 'dishwasher-repair',
    title: 'Dishwasher Repair',
    shortTitle: 'Dishwashers',
    icon: 'dishwasher',
    description:
      'For standing water, unexpected leaks, poor cleaning, and wash cycles that will not finish.',
    overviewTitle: 'Standing water, leaks and poor cleaning',
    intro:
      'Tell us whether your dishwasher fails to fill, wash, drain or finish the cycle, and whether water is reaching the floor. Include any code and recent changes to detergent, installation or nearby plumbing. Leave the dishwasher installed so its connections and the actual symptom can be assessed safely.',
    symptoms: [
      'Water remains above the normal sump area',
      'Dishes come out dirty or unusually wet',
      'Leaks at the door or under the cabinet',
      'Machine does not start or complete a cycle',
      'New noises, error codes, or control problems',
    ],
    details: [
      {
        title: 'Describe where the water remains',
        text: 'A small amount in a model’s sump is different from water covering the tub floor or escaping onto the kitchen floor. Describe the level and when it appears. Avoid reaching into standing water or repeatedly restarting a machine that is leaking.',
      },
      {
        title: 'Poor cleaning without a drainage problem',
        text: 'Note detergent changes, unusual residue and whether the issue affects one rack or every load. Follow only the routine loading and accessible-filter care described in your model’s manual. A wash-quality problem alone does not establish that a pump or heater needs replacement.',
      },
      {
        title: 'Prepare the kitchen',
        text: 'Clear dishes and loose items from the work area when safe. Avoid running repeated cycles on a leaking dishwasher or reaching into water to investigate internal components.',
      },
    ],
    faqs: [
      {
        q: 'Is any water at the bottom normal?',
        a: 'Some models retain a small amount in the sump. Water above the usual level, poor draining, or a new odor is worth describing when you call.',
      },
      {
        q: 'Should I pull the dishwasher out first?',
        a: 'No. Leave it installed and clear access to the kitchen. Moving it can disturb water connections or wiring.',
      },
      {
        q: 'What if the problem started after a new installation?',
        a: 'Mention that when scheduling and keep the installation paperwork available. Check whether the installer or manufacturer already provides relevant coverage.',
      },
    ],
  },
  {
    slug: 'freezer-repair',
    title: 'Freezer Repair',
    shortTitle: 'Freezers',
    icon: 'freezer',
    description:
      'A freezer that is warming up, icing over, or running unusually? Tell us what changed.',
    overviewTitle: 'Warming, heavy frost and door-seal problems',
    intro:
      'We assess household upright freezers, chest freezers and refrigerator-freezer combinations. Note when food began softening, any temperature reading and where frost is building. Protect stored food while arranging service; repairing the appliance cannot establish whether food that has already thawed is safe.',
    symptoms: [
      'Food is softening or temperatures are rising',
      'Heavy frost or ice around the door',
      'New clicking, rattling, or continuous running',
      'A door or seal that does not close properly',
    ],
    details: [
      {
        title: 'Keep the food decision separate',
        text: 'Follow official food-safety guidance and avoid repeated door openings. Note when you first noticed the temperature change.',
      },
      {
        title: 'Frost location is a useful clue',
        text: 'Photograph visible frost around the lid, door or interior surfaces without removing covers. Mention a door left ajar, recent loading or a power interruption. Do not use sharp tools or added heat to remove ice, and leave built-in units installed.',
      },
      {
        title: 'Upright, chest or refrigerator-freezer',
        text: 'The installation and model affect access and available parts. For a refrigerator-freezer, report whether the refrigerator compartment is also warm. For a chest freezer, mention whether the lid closes normally and whether the temperature change followed a specific event.',
      },
    ],
    faqs: [
      {
        q: 'Do you repair commercial walk-in freezers?',
        a: 'No. Our service is for household appliances only. We do not repair commercial refrigeration or restaurant equipment.',
      },
      {
        q: 'Should I chip away the ice?',
        a: 'No. Do not use sharp tools or heat on frozen components. Keep the appliance in place and describe the frost pattern.',
      },
      {
        q: 'Do you sell replacement freezers?',
        a: 'No. 5VA provides appliance repair, not appliance or retail parts sales.',
      },
    ],
  },
  {
    slug: 'microwave-repair',
    title: 'Microwave Repair',
    shortTitle: 'Microwaves',
    icon: 'microwave',
    description:
      'For household microwaves that will not heat, stop unexpectedly, or have control and door problems.',
    overviewTitle: 'Confirm the model before booking a microwave visit',
    intro:
      'A countertop microwave, a built-in unit and an over-the-range installation have different access and replacement considerations. Send the model and describe whether it runs without heat, will not start or stops during use. We discuss whether an assessment makes sense for that appliance before arranging a visit.',
    symptoms: [
      'Runs but does not heat',
      'Controls do not respond or display an error',
      'Stops during normal operation',
      'Door does not close as expected',
    ],
    details: [
      {
        title: 'Running without heat does not identify a part',
        text: 'Note whether the display, fan or turntable operates and whether an error appears. Check only the ordinary controls described in your model’s manual. Do not open the cabinet, test internal components or continue trial runs to identify a failed part.',
      },
      {
        title: 'Compare the whole installation',
        text: 'Before booking, consider the appliance’s age, any existing coverage and the cost of a suitable replacement installed in the same space. Trim, mounting and access can matter for a built-in model. We provide repair service and do not sell replacement microwaves.',
      },
      {
        title: 'Leave the cabinet closed',
        text: 'Microwave internals can be hazardous even after disconnection. Never remove covers, bypass door switches, or continue using an appliance with sparks or door damage.',
      },
    ],
    faqs: [
      {
        q: 'Can you confirm my microwave before a visit?',
        a: 'Yes. Call or text the model and installation type so suitability and access can be discussed before booking.',
      },
      {
        q: 'Can I open the case to check a part?',
        a: 'No. Leave internal inspection to an appropriate technician. Unplugging does not make microwave internals safe to handle.',
      },
      {
        q: 'Do you sell microwave parts?',
        a: 'No. We do not operate a parts shop. Parts needed for an agreed repair are discussed as part of that service.',
      },
    ],
  },
  {
    slug: 'ice-maker-repair',
    title: 'Ice Maker Repair',
    shortTitle: 'Ice Makers',
    icon: 'ice',
    description:
      'In-home repair for refrigerator ice makers and suitable household ice-making units. Tell us the model and whether the ice bin is empty, cubes are small or water is leaking.',
    overviewTitle: 'No ice, small cubes or water leaks',
    intro:
      'We assess refrigerator ice makers and suitable household ice-making units. Describe whether there is no ice, slow production, unusually small cubes or a visible leak. Tell us whether the freezer is cooling normally and whether a filter or water-supply change happened recently. Restaurant and commercial ice machines are excluded.',
    symptoms: [
      'Ice production has stopped or slowed',
      'Cubes are unusually small or clumped',
      'Water leaks around the ice maker',
      'Unusual noise or an error message',
    ],
    details: [
      {
        title: 'Describe ice and cooling together',
        text: 'Let us know whether the refrigerator and freezer are cooling normally. An ice symptom alone does not identify the failed component.',
      },
      {
        title: 'Ice production or ice dispensing?',
        text: 'If the dispenser still gives water but the bin stays empty, tell us when ice production stopped. If there is already ice in the bin and only the door dispenser has stopped, mention that separately. Share any displayed message and leave the mechanism and water connections in place.',
      },
      {
        title: 'Confirm the scope',
        text: 'Residential models are assessed individually. We do not service restaurant ice machines or sell ice makers and spare parts.',
      },
    ],
    faqs: [
      {
        q: 'Do you repair restaurant ice machines?',
        a: 'No. We only handle residential appliance repair. Commercial ice machines and refrigeration are excluded.',
      },
      {
        q: 'Should I disconnect the water line?',
        a: 'No. Avoid disturbing the installation. If there is an active leak, stop using the appliance and arrange appropriate help.',
      },
      {
        q: 'Can I buy a part from you?',
        a: 'No. There are no retail parts sales. Any part required for a confirmed repair is discussed with that repair.',
      },
    ],
  },
];

interface Area {
  slug: string;
  name: string;
  kind: 'City' | 'AdministrativeArea' | 'State';
  title: string;
  description: string;
  coverage: string;
  intro: string;
  localNote: string;
  zips: readonly string[];
  includesMontgomeryCounty?: boolean;
}

export const areas: Area[] = [
  {
    slug: 'philadelphia',
    name: 'Philadelphia',
    kind: 'City',
    title: 'In-Home Appliance Repair in Philadelphia, PA',
    description:
      'Book an in-home appliance repair visit in Philadelphia ZIPs 19115 and 19116. 5VA repairs refrigerators, washers, dryers and other household appliances.',
    coverage: 'Home visits in 19115 and 19116',
    intro:
      'Need a household appliance repaired at home in Philadelphia? 5VA serves ZIP codes 19115 and 19116. Choose your appliance below or call with the symptom to arrange a visit.',
    localNote:
      'When you call or text, tell us what stopped working and share the model if you can see it without moving the appliance. We confirm the appointment and discuss any visit fee before you book. After inspection you can review the proposed repair and price before deciding.',
    zips: ['19115', '19116'],
  },
  {
    slug: 'northeast-philadelphia',
    name: 'Northeast Philadelphia',
    kind: 'City',
    title: 'Prepare for an Appliance Repair Visit in Northeast Philadelphia',
    description:
      'Plan appliance repair access in Northeast Philadelphia ZIPs 19115 and 19116. See what to tell 5VA about rentals, stairs, shared entrances or stacked laundry.',
    coverage: 'Visit and building access in 19115 and 19116',
    intro:
      'A shared entrance, a rental approval or a tight laundry closet can affect an in-home repair visit. Use this guide to prepare access in Northeast Philadelphia ZIP codes 19115 and 19116.',
    localNote:
      'Tell us which entrance to use and who will be there to let us in. Leave the appliance installed and clear the route from the entrance to the appliance.',
    zips: ['19115', '19116'],
  },
  {
    slug: 'montgomery-county',
    name: 'Montgomery County',
    kind: 'AdministrativeArea',
    title: 'In-Home Appliance Repair in Montgomery County, PA',
    description:
      'In-home appliance repair throughout Montgomery County, PA, including Abington, Willow Grove addresses in the county and Bryn Athyn. Call or text 5VA.',
    coverage: 'All addresses in Montgomery County, PA',
    intro:
      'We come to homes throughout Montgomery County, Pennsylvania, for residential kitchen and laundry appliance repair. County addresses are covered even when their ZIP is not in our separate ZIP list.',
    localNote:
      'If you know your town but not your ZIP, start there. Share the appliance and symptom, then confirm the service address and any access details when arranging the visit. For a stacked washer or a built-in dishwasher, mention the installation so we can discuss access before booking.',
    includesMontgomeryCounty: true,
    zips: [],
  },
  {
    slug: 'levittown',
    name: 'Levittown',
    kind: 'City',
    title: 'In-Home Appliance Repair in Levittown, PA',
    description:
      'Need appliance repair in Levittown, PA? 5VA visits homes in ZIPs 19054 and 19056 for refrigerator, washer, dryer, dishwasher and other household repairs.',
    coverage: 'Home visits in 19054 and 19056',
    intro:
      '5VA provides appliance repair at home in Levittown, Pennsylvania, for service addresses in ZIP codes 19054 and 19056. Tell us which household appliance needs attention and what it is doing.',
    localNote:
      'Use the ZIP where the appliance is installed. If laundry is downstairs or the refrigerator sits in a tight cabinet opening, describe the access when you book. Leave the unit in place and share the model from a label you can reach.',
    zips: ['19054', '19056'],
  },
  {
    slug: 'feasterville-trevose',
    name: 'Feasterville-Trevose',
    kind: 'City',
    title: 'In-Home Appliance Repair in Feasterville-Trevose, PA',
    description:
      'In-home appliance repair in Feasterville-Trevose ZIP 19053. Call or text 5VA for refrigerator, washer, dryer and kitchen appliance service.',
    coverage: 'Home visits in 19053',
    intro:
      '5VA visits homes in Feasterville-Trevose ZIP code 19053 for household kitchen and laundry appliance repairs.',
    localNote:
      'Leave the appliance installed and share the model and symptom before booking. For a built-in dishwasher or a refrigerator with a water line, let us know about any tight clearances or access limitations.',
    zips: ['19053'],
  },
  {
    slug: 'pennsylvania',
    name: 'Pennsylvania',
    kind: 'State',
    title: 'Appliance Repair Coverage in Southeastern Pennsylvania',
    description:
      'Check where 5VA offers in-home appliance repair in southeastern PA. Coverage includes all of Montgomery County and 24 listed Pennsylvania ZIP codes.',
    coverage: 'Montgomery County and 24 listed Pennsylvania ZIPs',
    intro:
      'We visit homes throughout Montgomery County and in 24 listed Pennsylvania ZIP codes, including 19115 and 19116 in Philadelphia.',
    localNote:
      'If the address is outside Montgomery County, check the service ZIP against the list below. Include the appliance model and symptom when calling or texting so we can confirm coverage, the appointment and any visit fee.',
    includesMontgomeryCounty: true,
    zips: postalCodes.PA,
  },
  {
    slug: 'new-jersey',
    name: 'New Jersey',
    kind: 'State',
    title: 'Appliance Repair in 11 New Jersey ZIP Codes',
    description:
      'Check the 11 New Jersey ZIP codes where 5VA offers in-home household appliance repair. Call or text with your ZIP and appliance problem to confirm a visit.',
    coverage: '11 listed New Jersey ZIP codes',
    intro:
      'We provide residential kitchen and laundry appliance repair at home in the 11 New Jersey ZIP codes below.',
    localNote:
      'Check the ZIP on the service address, including the leading zero. Tell us the appliance model, symptom and any building-access restrictions so we can confirm a home visit.',
    zips: postalCodes.NJ,
  },
];

export const articles = [
  {
    slug: 'refrigerator-not-cooling',
    title: 'Refrigerator Not Cooling? Start Here',
    category: 'Kitchen care',
    description:
      'Refrigerator not cooling but the light works? Check safe food temperatures, compare both compartments, and see when to arrange home repair.',
    publishedOn: '2026-10-24',
    updatedOn: '2026-11-22',
    sections: [
      {
        heading: 'Protect the food before trying to diagnose the appliance',
        paragraphs: [
          'A working light or familiar running sound does not establish that food is cold enough. Normal refrigerated storage should be 40°F or below. If a suitable appliance thermometer is available, note the reading and time. A display may show a selected setting rather than the present temperature of the food compartment.',
          'Keep door openings brief and move perishables to reliable cold storage if possible. Note the last time you know the food was cold, when you noticed the problem, and any thermometer reading. Use the linked FoodSafety.gov chart to decide what to keep based on the food and its exposure. Do not taste it to test safety or wait for a repair before dealing with it.',
        ],
      },
      {
        heading: 'Describe whether one compartment or both have changed',
        paragraphs: [
          'For a refrigerator-freezer, say whether the freezer still appears to freeze normally, the fresh-food section is warm or both sections are affected. If the appliance is completely dark, mention that separately. Those distinctions help explain the complaint without guessing at a compressor, fan or thermostat.',
          'On many models, vents circulate cold air between the two compartments. If frozen items are still firm while milk and leftovers are warming, check whether food packages block a visible vent or prevent the refrigerator door from closing. If both compartments are warming, mention that first. This helps the technician decide whether to assess airflow between compartments or start with the broader cooling system.',
        ],
        table: {
          caption: 'Cooling patterns to describe before a service visit',
          headings: ['What you noticed', 'Information to record', 'Useful next step'],
          rows: [
            [
              'Fresh-food section warm; freezer seems normal',
              'When the change began and any visible frost',
              'Check normal door closure and visible interior vents',
            ],
            [
              'Both sections warming',
              'Temperature notes and any power interruption',
              'Protect the food and discuss assessment',
            ],
            [
              'Display or light works; no effective cooling',
              'Whether the displayed number is a setting or reading',
              'Compare the normal controls with the manual',
            ],
            [
              'Only some shelves are warm or food freezes near a vent',
              'Which shelves changed and whether packages cover vents',
              'Clear visible obstructions and describe persistent uneven cooling',
            ],
            [
              'Completely dark appliance',
              'Any outage or known supply problem',
              'Describe it; do not open wiring or keep resetting power',
            ],
          ],
        },
      },
      {
        heading: 'Review normal controls and visible airflow',
        paragraphs: [
          'GE advises checking temperature controls and recognizes that settings or model-specific modes can affect cooling. Read the exact manual before changing a control. Write down any message first. Instructions for another refrigerator can use a different dial direction or a different meaning for the same number.',
          'Look for packaging that prevents full door closure and items directly blocking visible interior air vents. You do not need to remove a shelf assembly, cover or rear panel for these observations. Avoid forcing a loaded door or pulling a heavy refrigerator out to inspect the back.',
          'On some models a cooling-off or showroom mode leaves the lights and display on while cooling is disabled. If the problem started after delivery or an interruption, compare the display message with the manual for the exact model. Save a photo before changing anything. If the guide describes a cooling mode, follow those instructions instead of using a reset sequence from a different brand.',
        ],
      },
      {
        heading: 'Keep recent changes and persistent faults separate',
        paragraphs: [
          'Tell us about a recent installation, large grocery load, appliance move or power interruption. Include whether cooling returned at any point or the problem continued. A recent event can help explain the history without establishing the cause.',
          'Recovery instructions depend on the model and circumstances. Do not wait through a continuing warming problem merely because a generic guide mentions a particular recovery time. Repeatedly unplugging the appliance or changing several settings can also make the original behavior harder to describe. Keep a simple timeline instead.',
        ],
      },
      {
        heading: 'Record noises, frost and leaking as additional symptoms',
        paragraphs: [
          'Photograph an existing message or visible frost from normal access. If a new sound was already recorded safely, keep the clip. Say whether water appeared on the floor, whether a dispenser changed and which symptom came first. These details are more useful than a list of suspected replacement parts.',
          'Note where the frost appears. A light dusting on an opened food package and a heavy layer that returns on the same interior surface are different observations. A frost photo, two compartment readings if available, and a note about recent door closure give a technician more to work with than a photo of the control panel alone.',
          'Do not chip ice, heat frozen components, remove panels or attempt refrigerant work. Stay clear of damaged electrical equipment or water near a cord or outlet and obtain appropriate urgent help for an immediate hazard. Keep the appliance installed for a normal repair assessment.',
        ],
        links: [
          {
            label: 'Describe a new refrigerator noise',
            href: '/blog/refrigerator-making-noise-philadelphia/',
          },
          {
            label: 'If water is also appearing, use the leak guide',
            href: '/blog/refrigerator-leaking-water/',
          },
          {
            label: 'If the freezer stays cold but the ice bin is empty',
            href: '/blog/ice-maker-not-working/',
          },
        ],
      },
      {
        heading: 'Plan an assessment and an informed repair decision',
        paragraphs: [
          'Have the accessible model, symptom timeline, ZIP code and installation overview ready. Mention built-in cabinetry, stairs or tight access. If the model label cannot be reached safely, say so. Confirm who can approve the visit and proposed work for a rental.',
          'A useful first message is “Fresh-food section warm since last night, freezer items still firm, light on, no error, ZIP 19115.” If you have a thermometer reading, include it and the time you took it. 5VA comes to homes in covered Philadelphia ZIPs, throughout Montgomery County and in selected areas of Pennsylvania and New Jersey.',
          'Ask what the visit includes and which charges apply before booking. After inspection, compare the proposed repair with the cost of replacing and installing an appliance that fits. 5VA repairs household refrigerators at home. Use the coverage page to confirm your address before arranging a visit.',
        ],
        links: [
          {
            label: 'Discuss in-home refrigerator repair',
            href: '/services/refrigerator-repair/',
          },
          {
            label: 'If the freezer is affected, use the freezer guide',
            href: '/blog/freezer-not-freezing/',
          },
          {
            label: 'Understand a refrigerator repair estimate',
            href: '/blog/refrigerator-repair-cost/',
          },
          {
            label: 'Check 5VA home-visit coverage',
            href: '/service-areas/',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can the refrigerator light work while cooling fails?',
        a: 'Yes. The light does not establish compartment temperature or identify the fault. Record which sections are affected and use an appliance thermometer if available.',
      },
      {
        q: 'Is the display setting the actual temperature?',
        a: 'Not necessarily. Displays vary by model. Check the manual and distinguish a selected target from an actual reading when reporting the problem.',
      },
      {
        q: 'Why is my refrigerator warm while the freezer is still cold?',
        a: 'On many models the refrigerator depends on airflow from the freezer. Check for packages covering visible vents or blocking the door. If the fresh-food section stays warm, record both compartment conditions and arrange an assessment.',
      },
      {
        q: 'How long can I wait for it to cool again?',
        a: 'There is no universal safe waiting period for an unknown fault. Protect food using its actual temperature history and discuss a continuing cooling problem rather than relying on another model’s recovery time.',
      },
    ],
    sources: [
      {
        title: 'GE Appliances: refrigerator cooling checks',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=21185',
      },
      {
        title: 'GE Appliances: refrigerator does not run or cool',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=21631',
      },
      {
        title: 'Whirlpool: where to look for blocked refrigerator vents',
        url: 'https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Product_Info/Tips_and_Tricks/How_to_Check_the_Air_Vents_for_Blockage_-_Ensuring_Proper_Air_Flow',
      },
      {
        title: 'USDA: safe refrigerator temperature',
        url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/refrigeration',
      },
      {
        title: 'FoodSafety.gov: food safety during an emergency',
        url: 'https://www.foodsafety.gov/keep-food-safe/food-safety-in-disaster-or-emergency',
      },
    ],
  },
  {
    slug: 'washer-not-draining',
    title: 'Washer Not Draining? What to Check Before You Call',
    category: 'Laundry care',
    description:
      'Washer not draining? Find out what standing water, a drain error, wet clothes or a backed-up standpipe can tell you before arranging repair.',
    publishedOn: '2026-10-24',
    updatedOn: '2026-11-26',
    sections: [
      {
        heading: 'When a washing machine won’t drain or spin',
        paragraphs: [
          'Look at the result without forcing a door or reaching into a moving drum. Is water visibly standing inside, or has most water left while the clothes remain heavy? Say whether the program finished, paused with time remaining or displayed a message. These are different complaints, even though all may be described as “not draining.”',
          'If the washer leaks, stop use. Stay out of water near electrical equipment and obtain suitable urgent help for an immediate hazard. Do not tilt a full washer, disconnect a hose or force a locked door to empty it. A short symptom description is enough to begin discussing the next step.',
        ],
        table: {
          caption: 'Choose the right description for a laundry problem',
          headings: ['What remains', 'Add this detail', 'Relevant follow-up'],
          rows: [
            [
              'Visible water in the drum',
              'Cycle stage, displayed message and whether draining was heard',
              'Start with the drainage problem; retained water may prevent the final spin',
            ],
            [
              'Water drains partway, then the same code returns',
              'How far the water level dropped and whether the pump kept sounding',
              'Record possible slow drainage before trying another load',
            ],
            [
              'Wet clothing; little visible water',
              'Spin setting and whether the program ended',
              'If the cycle ended, check the spin setting and whether the load was unusually bulky',
            ],
            [
              'Water outside the machine',
              'Whether the wall drain, sink or appliance appeared to overflow',
              'Explain the leak before another cycle',
            ],
            [
              'A locked door with water inside',
              'Front-load or top-load model and current display',
              'Use model-specific guidance; never force the lock',
            ],
          ],
        },
      },
      {
        heading: 'Keep the cycle and loading history',
        paragraphs: [
          'Whirlpool identifies cycle settings, load balance and excess detergent among reasons laundry can retain water. Record the selected program, whether it used low or no spin and whether the load was unusually bulky. This can help explain wet clothes without treating every result as a pump failure.',
          'Keep the detergent product and amount in your notes, especially after a change or when heavy foam appeared. Do not add a cleaner or keep running rinse cycles through an unexplained fault. If no water remains but spin repeatedly fails, the separate spin guide is the more focused starting point.',
          'Write down the exact code and brand. For example, LG describes OE on supported front-load models as a drain error. The machine detected a problem emptying the tub. A restricted hose, a clogged drain path or a backed-up household drain can cause the same complaint. A hum tells you what you heard during the cycle, but it does not tell you whether the water moved.',
        ],
        links: [
          {
            label: 'For wet clothes without standing water, read the spin guide',
            href: '/blog/washer-not-spinning-philadelphia/#section-0',
          },
          {
            label: 'If a Samsung washer shows SC or 5C, use the drain-code guide',
            href: '/blog/samsung-washer-sc-code/',
          },
        ],
      },
      {
        heading: 'Describe the drain installation without disturbing it',
        paragraphs: [
          'Say whether the washer drains to a wall standpipe or a laundry sink, if visible. Mention a recent installation or move and whether a nearby sink or drain also backed up. The washer and the building drain are different parts of the system; one service may not resolve both.',
          'From normal dry access, you may notice an external hose that looks sharply bent. Describe it rather than moving the washer or changing the routing. Required hose height and arrangement depend on the model. Do not use measurements copied from a different product or loosen a connection to test water flow.',
          'Where water appeared first can guide the next call. Water bubbling up over the rim of a visible standpipe or backing up into a laundry sink during the drain stage points toward a building drain problem. Water that stays in the drum while the surrounding floor and sink stay dry calls for a washer and drain-path assessment. If you saw a puddle only after the cycle, tell the technician where you first found it and whether the tub emptied.',
        ],
      },
      {
        heading: 'Do not assume a drain filter is an easy universal fix',
        paragraphs: [
          'Whirlpool explains that washer filter locations vary and some models do not have a user-accessible filter. Opening one can release retained or hot water. A small panel on the front is not, by itself, an instruction to open it while the drum is full.',
          'Use the exact manual for normal user maintenance. Some front-load manuals give a separate procedure for safely collecting residual water before a filter is removed. If the water is hot, the washer is full, floor access is tight or the model-specific procedure is unclear, stop and ask for help. Do not remove cabinet panels, reach under the appliance or bypass a door or lid lock.',
        ],
      },
      {
        heading: 'Decide when another cycle is inappropriate',
        paragraphs: [
          'Follow only the normal cancel or recovery directions for your exact model and situation. Do not repeat cycles when water leaks, the washer moves violently, a burning smell appears or a breaker repeatedly trips. A failed recovery is useful information; continuing to retry it does not make the appliance safer.',
          'Record what happened before you stopped: filling completed, the machine paused before spin, a drain sound was heard, or water remained after the program ended. You do not need to run another load for evidence. If water reached the floor, use the leak guide while arranging help.',
        ],
        links: [
          {
            label: 'If water reached the floor, use the washer leak guide',
            href: '/blog/washer-leaking-water-philadelphia/',
          },
        ],
      },
      {
        heading: 'Prepare for a household washer repair visit',
        paragraphs: [
          'Provide the model if safely accessible, symptom timeline, display photo and ZIP code. Mention stacked laundry, an upper floor, tight closet or retained water. For a rental, establish who can approve assessment and work. Leave the machine installed and clear loose belongings from the dry access route.',
          'A useful description is “Front load, water still visible after rinse, OE on the display, humming for a short time, no water on the floor.” If the same thing happens intermittently, report which cycles or loads were affected. For a home visit in a covered Philadelphia ZIP, Montgomery County or another listed area, call or text 5VA with those details and confirm the visit terms before booking.',
          'After inspection, ask what part of the drain path the repair would address and what is included in the quote. If a building drain needs separate work, clarify that before comparing appliance repair estimates.',
        ],
        links: [
          {
            label: 'See residential washer repair',
            href: '/services/washer-repair/',
          },
          {
            label: 'Use the appointment preparation checklist',
            href: '/blog/appliance-repair-visit-checklist/',
          },
          {
            label: 'Read how washer repair estimates are compared',
            href: '/blog/washing-machine-repair-cost/',
          },
          {
            label: 'Check 5VA home-visit coverage',
            href: '/service-areas/',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Does standing water prove the pump is broken?',
        a: 'No. The appliance, drain arrangement, controls and actual condition need assessment. Record the stage when the program stopped rather than ordering a pump from the symptom.',
      },
      {
        q: 'Can I force the door open to remove laundry?',
        a: 'No. A locked door can be a safety response while water remains. Use model-specific guidance and describe the display and water level before attempting recovery.',
      },
      {
        q: 'Should I open a front drain filter?',
        a: 'Not from a generic checklist. Access and drainage differ by model, and retained water can spill. Leave it closed when the correct procedure and safe collection are unclear.',
      },
      {
        q: 'Should I call an appliance technician or a plumber?',
        a: 'If water backs up out of a standpipe or laundry sink, describe the building-drain backup to a plumber. If water stays inside the drum with a drain error and no visible backup, start with the washer and its drain path.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool: why a washing machine may not drain',
        url: 'https://www.whirlpool.com/blog/washers-and-dryers/why-is-my-washing-machine-not-draining.html',
      },
      {
        title: 'Whirlpool: excessive suds in a front-load washer',
        url: 'https://producthelp.whirlpool.com/Laundry/Washers/Product_Info/Washer_Tips_and_Tricks/Excessive_Suds_in_a_Front_Load_Washer',
      },
      {
        title: 'LG: front-load washer OE errors and hot water precautions',
        url: 'https://www.lg.com/us/support/help-library/if-your-front-load-washer-is-not-draining-and-shows-an-oe-error-code-CT10000012-20155469526265',
      },
    ],
  },
  {
    slug: 'appliance-repair-or-replace',
    title: 'Repair or Replace? Make the Decision with Better Information',
    category: 'Home decisions',
    description:
      'Repair or replace a broken appliance? Compare the assessed fault, complete costs, installation, condition and timing with a practical decision worksheet.',
    publishedOn: '2026-10-24',
    updatedOn: '2026-10-26',
    sections: [
      {
        heading: 'Start with what an assessment has actually established',
        paragraphs: [
          'A warm refrigerator or wet washer load is a symptom, not a repair proposal. Before comparing prices, ask what fault was found, what the proposed work addresses and what remains uncertain. If several unrelated problems exist, include each in the conversation rather than treating a single part replacement as a cure for everything.',
          'There is no universal age or percentage rule that can account for every appliance, installation and household. A newer unit may have a serious problem; an older unit may have a specific repairable fault. Use the appliance’s actual condition and the proposal in front of you instead of a headline rule.',
        ],
      },
      {
        heading: 'Put complete costs in the same comparison',
        paragraphs: [
          'A replacement’s advertised price can omit the work needed to return the kitchen or laundry to use. Include the actual applicable charges for delivery, removal, installation and required connections. Check dimensions and access before assuming a new unit is a simple swap.',
          'For repair, clarify the visit or diagnostic charge, proposed parts and labor, possible return work and any other conditions that apply. Ask what you would owe if you decline the proposed repair. Use the actual charges and scope for your appliance before deciding.',
        ],
        table: {
          caption: 'Use the same scope on both sides of the decision',
          headings: ['Compare', 'Repair proposal', 'Replacement plan'],
          rows: [
            [
              'What is included',
              'Diagnosis, the identified fault and proposed work',
              'Appliance, delivery and installation',
            ],
            [
              'Access and fit',
              'Access needed for this installed model',
              'Cabinet dimensions, door route and connections',
            ],
            [
              'Timing',
              'Assessment, part availability and any return visit',
              'Stock, delivery and installation dates',
            ],
            [
              'Terms',
              'Actual terms offered for this repair',
              'Manufacturer and seller terms for the new product',
            ],
            [
              'Separate work',
              'Any building or installation issue outside the repair',
              'Any cabinetry, utility or removal work required',
            ],
          ],
        },
      },
      {
        heading: 'Review condition and repair history without overgeneralizing',
        paragraphs: [
          'Write down the approximate age, past repairs, normal performance and other known defects. Distinguish the same fault returning from unrelated issues over several years. A useful question is whether the proposed work resolves a specific problem on an otherwise satisfactory appliance, or leaves important concerns unresolved.',
          'Check existing purchase and manufacturer documents before authorizing work. Coverage can vary by product, component and terms, so a warranty label is not a guarantee that the current visit is covered. Confirm who must approve or perform covered work.',
        ],
      },
      {
        heading: 'Check dimensions and installation before choosing replacement',
        paragraphs: [
          'A built-in refrigerator, wall oven or stacked laundry arrangement may depend on a precise space and installation. Measure only safely accessible dimensions and obtain the proposed replacement’s installation requirements. Check the delivery route as well as the final opening. Do not move a heavy appliance or expose connections just to complete a comparison.',
          'Think about doors, trim, cabinetry and how the household will manage while the appliance is unavailable. A low purchase price may still lead to separate work or delays. If replacement is chosen, arrange the purchase and installation separately; 5VA provides repair service rather than appliance sales.',
        ],
      },
      {
        heading: 'Use energy information for the actual models',
        paragraphs: [
          'Energy use can matter for equipment that runs throughout the year, especially refrigeration. Compare the current model’s available information with the specific replacement rather than assuming a new machine will repay its purchase price through savings. Household usage and electricity costs also affect the comparison.',
          'ENERGY STAR provides refrigerator product information and an energy-savings calculator. Its estimate is one input, not a guarantee of a particular bill reduction. Avoid combining estimated energy savings with a guessed repair cost to create a precise-looking payback period.',
        ],
        links: [
          {
            label: 'Review refrigerator service and symptoms',
            href: '/services/refrigerator-repair/',
          },
          {
            label: 'If food is warming, handle that decision first',
            href: '/blog/refrigerator-not-cooling/',
          },
        ],
      },
      {
        heading: 'Make the choice around the household’s next step',
        paragraphs: [
          'Consider how urgently the appliance is needed, whether a temporary alternative is practical and who has authority to decide. For a rental, check the owner’s process before ordering a replacement or approving work. Your priorities may favor a prompt suitable repair, a planned replacement or taking time to compare both.',
          'Before agreeing, summarize the decision in plain language: what will be done, the agreed price or scope, what is excluded and what happens next. If you choose assessment with 5VA, the first call is free; on-site diagnosis and repair are separate. No retail parts, new or used appliance sales, or commercial equipment service are offered.',
        ],
        links: [
          {
            label: 'Prepare for an appliance assessment',
            href: '/blog/appliance-repair-visit-checklist/',
          },
          {
            label: 'Choose the relevant household service',
            href: '/services/',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there an age when every appliance should be replaced?',
        a: 'No universal age rule settles an individual job. Consider the assessed fault, condition, repair history, installation and complete replacement alternative.',
      },
      {
        q: 'Should I compare a repair with the sale price of a new unit?',
        a: 'Compare complete applicable costs on both sides. A replacement may also need delivery, removal, installation or changes for fit; a repair proposal should explain its own charges and scope.',
      },
      {
        q: 'Does 5VA sell a replacement if I decline the repair?',
        a: 'No. 5VA provides residential appliance repair only. A new or used appliance purchase, retail parts and commercial service must be arranged separately.',
      },
    ],
    sources: [
      {
        title: 'ENERGY STAR: refrigerator energy savings calculator',
        url: 'https://www.energystar.gov/products/refrigerators/flip-your-fridge',
      },
      {
        title: 'ENERGY STAR: refrigerator shopping and maintenance',
        url: 'https://www.energystar.gov/products/refrigerators',
      },
    ],
  },
];
