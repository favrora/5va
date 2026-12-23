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

export const brandModelGuides = [
  {
    slug: 'samsung-dryer-not-heating',
    title: 'Samsung Dryer Not Heating? How to Check What Changed',
    category: 'Laundry care',
    description:
      'Separate a completely cold Samsung dryer from a delayed start or a slow-drying load. Compare vented, gas, and ventless models and know what to report.',
    publishedOn: '2026-11-26',
    primaryKeyword: 'samsung dryer not heating',
    relatedServices: ['dryer-repair'],
    takeaway:
      'First establish whether the dryer stays cold on a heated cycle or warms up but leaves clothes damp. Check the model, cycle options, and display before repeating a run or scheduling service.',
    updatedOn: '2026-12-23',
    sections: [
      {
        heading: 'Distinguish cold tumbling from slow drying',
        paragraphs: [
          'If the drum turns but a load comes out cold and wet, look at the selected cycle, its temperature, and any active options. An air-only cycle intentionally tumbles without heat. Steam or refresh settings also serve a different purpose from a normal drying cycle. Note the settings from the last unsuccessful load before changing anything. That gives you a useful comparison with the cycle that dried clothes normally.',
          'Samsung says Eco Dry can hold back heat early in some cycles on equipped models. A cool start by itself therefore tells you little. If your manual permits it and there is no warning sign, choose a heated cycle appropriate for a small, comparable load and turn off Eco Dry where the controls allow it. Use the normal pause control and check only after the drum stops. Notice whether the laundry feels warm rather than touching the drum or reaching inside while it moves.',
        ],
      },
      {
        anchor: 'example',
        heading: 'The timer ended in ten minutes and the seams are wet',
        paragraphs: [
          'A small load of shirts with one thick sweatshirt can feel like a heating failure. Think about the last load. If the shirts dried, the cuffs stayed damp and the cycle ended well before its usual time, record the program, dryness setting and mix of fabrics. Look up the load guidance for that Samsung cycle before assuming the heater failed.',
          'A full cycle that left every item cold is a different service request. If a vent warning appeared or the cabinet became unusually hot, leave the dryer off until checked. For a stacked pair, mention whether the washer left the towels much wetter than usual. The starting moisture matters as much as the cycle length.',
        ],
        links: [
          {
            href: '/blog/washer-not-spinning-philadelphia/',
            label: 'When the washer leaves a load too wet for the dryer',
          },
        ],
      },
      {
        heading: 'Identify the dryer before interpreting the symptom',
        paragraphs: [
          'Record the full model number from the accessible label near the door or copy it from the purchase paperwork. Use the model to identify a vented electric dryer, a gas dryer, or a ventless heat-pump dryer. The control names, operating sound, drum temperature, and maintenance directions can differ considerably. A description such as “Samsung front load” is too broad to choose the right checks.',
          'On a vented model, a clean lint screen still leaves the rest of the exhaust path unverified. A ventless model manages moisture differently. Compare its results against how it normally dries a similar load and follow its manual for the accessible filters, tank, or drain arrangement that applies to your unit. Leave covered components alone. On either type, a warning code or heat that has dropped sharply from the machine’s usual behavior is more informative than how hot a different dryer felt.',
        ],
        table: {
          caption: 'Identify the pattern before repeating a cycle',
          headings: ['What you observe', 'What to compare', 'Useful next step'],
          rows: [
            [
              'Cool only at the beginning',
              'An Eco Dry setting versus a comparable heated cycle',
              'Note when warmth first appears and whether the same fabrics dry',
            ],
            [
              'Cold through an appropriate heated run',
              'The cycle and model against the last successful load',
              'Save the settings and arrange assessment if the result repeats',
            ],
            [
              'Warm and damp at the end',
              'Load size, fabric mix, lint screen, and accessible airflow clues',
              'Note whether lighter items dry before towels and whether the cycle finishes early',
            ],
            [
              'Ventless dryer now takes much longer',
              'Usual performance on the same cycle and the model’s accessible filter or tank indicators',
              'Record any maintenance message and avoid vented-dryer troubleshooting',
            ],
            [
              'Symptom began with an install or move',
              'The first failed run against the installation date',
              'Ask the installer to verify the model’s setup requirements',
            ],
          ],
        },
      },
      {
        heading: 'Use the timeline and display to narrow the visit',
        paragraphs: [
          'If heat has been absent since installation, report that before calling it a failed heater. A vented electric dryer can tumble while its heating supply is unavailable. A gas dryer depends on a correctly installed gas supply. The installer or a qualified professional can check those requirements. Keep the machine in place and leave the outlet, breaker, and gas fittings untouched during this comparison.',
          'If heat stopped suddenly after months of normal drying, record what happened before and after the last successful load. Note any move, outage, new settings, unusual noise, or interrupted cycle. Photograph the exact code with its letters, digits, and screen labels. The same display segment can look like a letter or number. A code is useful evidence for the model manual and the service call. It rarely tells you which part to order on its own.',
        ],
      },
      {
        heading: 'When warmth points toward a different problem',
        paragraphs: [
          'With a warm load that stays damp, note whether the dryer shuts off early or keeps running. A mixed load can leave thick seams wet while thinner items already feel dry. Record whether a small load of similar fabrics behaves differently and whether the washer left the laundry noticeably wetter than usual. This comparison helps separate a drying complaint from excess starting moisture or a cycle ending too early.',
          'For a vented dryer, clean the readily removable lint screen as the manual describes. Check for obvious debris at an outdoor outlet only if it is accessible from ground level. Stop if you smell burning, see smoke, notice a gas odor, or find water around an electrical connection. Where there is a gas odor, leave the area and get emergency or gas utility help from a safe location. Skip test cycles for any of these signs.',
        ],
        links: [
          { label: 'Dryer warms up but clothes stay damp', href: '/blog/dryer-not-drying/' },
          {
            label: 'What to do if a dryer smells like burning',
            href: '/blog/dryer-smells-like-burning/',
          },
          {
            label: 'Compare other causes of a dryer that will not heat',
            href: '/blog/dryer-not-heating-philadelphia/',
          },
        ],
      },
      {
        heading: 'What to tell a residential dryer repair provider',
        paragraphs: [
          'A useful text gives the model number, fuel or dryer type if known, the cycle settings, and the exact display code. Add one sentence about the outcome. For example, “The dryer has worked for two years. On the same heated cycle, the drum turns but the towels are still cool at the end.” If the appliance is new, report the install date and first successful load, if there was one. Have the purchase information available if manufacturer warranty coverage may apply.',
          'For an in-home assessment, add your ZIP code. Note whether the dryer is stacked, under a counter, or in a tight closet, and leave it in place for the visit.',
        ],
        links: [
          { label: 'In-home dryer repair', href: '/services/dryer-repair/' },
          { label: 'See covered locations and ZIP codes', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I include a dryer error code if the display is clear now?',
        a: 'Yes. Keep a photo or write down the exact characters and whether they appeared before or after the heat stopped. The code history is still useful even when the current display looks normal.',
      },
      {
        q: 'Can the Samsung dryer spin normally and still have no heat?',
        a: 'Yes. Tumbling proves the drum is turning. The cycle selection, installation history, display, and whether the laundry eventually warms are better clues for narrowing the cause.',
      },
      {
        q: 'Can I use the same test on a ventless Samsung dryer?',
        a: 'Use the test and maintenance directions for your model. Compare performance against that machine’s normal cycle and follow its filter or water-management instructions.',
      },
    ],
    sources: [
      {
        title: 'Samsung US Support — dryer heat and drying troubleshooting',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10001001/',
      },
      {
        title: 'Samsung US Support — ventless heat-pump dryer troubleshooting',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10002107/',
      },
    ],
  },
  {
    slug: 'whirlpool-ice-maker-not-working',
    title: 'Whirlpool Ice Maker Not Working? Start With the Ice Bin',
    category: 'Kitchen care',
    description:
      'Find out whether a Whirlpool refrigerator stopped making ice or just stopped dispensing it. Compare ice-maker controls, water flow, and filter changes.',
    publishedOn: '2026-11-26',
    primaryKeyword: 'whirlpool ice maker not working',
    relatedServices: ['ice-maker-repair', 'refrigerator-repair'],
    takeaway:
      'Check whether fresh cubes are appearing in the ice bin. A full bin with an unresponsive door dispenser calls for different observations from a bin that stays empty.',
    updatedOn: '2026-12-23',
    sections: [
      {
        heading: 'Separate ice production from door dispensing',
        paragraphs: [
          'Open the refrigerator or freezer the usual way and look at the ice bin. A full bin means the refrigerator made ice at some point. Fresh cubes appearing at the next normal check show it still does. If cubes were already present when the problem began, note their level and appearance. A clump that sits unchanged for days could be old ice. Use the bin access and cleaning procedure specified for your model, and keep fingers and tools away from the dispensing chute and moving parts.',
          'Run the usual dispenser controls only when there is no active leak or grinding. Note what happens on a normal press. A display indication, a motor sound with no cubes, and a completely silent dispenser are each useful details. If there is a separate water dispenser, check its ordinary stream and record whether it changed at the same time. Water at the door does not establish that the ice maker is receiving its own fill.',
        ],
      },
      {
        heading: 'Match the Whirlpool control to your model',
        paragraphs: [
          'Whirlpool documents several ways to turn the ice maker on and off. Find the full model number from the appliance label or purchase paperwork, then use the control diagram for that model. Where an accessible wire arm senses a full bin, the bin needs to be seated in the position shown in the manual. A wire arm held up by a misaligned bin or a pile of ice can appear to be off. Leave an arm that resists gentle movement in place.',
          'A visible switch may be on the ice maker or in a location specific to the refrigerator design. On models with electronic controls, read the ice-maker status separately from the lock or dispenser setting. A button that switches between cubed and crushed ice does not tell you whether the machine is making fresh cubes. Avoid generic reset sequences that do not name the exact model.',
        ],
        table: {
          caption: 'Ice-maker controls and what each can tell you',
          headings: ['Control you recognize', 'Safe check', 'What to write down'],
          rows: [
            [
              'Wire shutoff arm',
              'Compare its position and bin seating with the model diagram',
              'Arm appears in the off position, is held up by ice, or will not move as described',
            ],
            [
              'Accessible on/off switch',
              'Read the position without reaching around covered components',
              'Switch position and whether it had recently been changed',
            ],
            [
              'Display or touch-panel setting',
              'Read ice-maker and dispenser lock indicators separately',
              'Exact indicator or message with the refrigerator model',
            ],
            [
              'Different or unfamiliar control',
              'Use the full model number to find the matching instructions',
              'A photo of the panel and what the ice bin was doing',
            ],
          ],
        },
      },
      {
        anchor: 'example',
        heading: 'There is ice in the bin, but is any of it new?',
        paragraphs: [
          'A half-full bin can hide the day production stopped. Use a photo you already have or remember the last time you emptied a scoop into a pitcher. The useful comparison is whether the supply recovered during a quiet period with little use. A busy dinner can empty a working bin faster than it refills.',
          'If fresh cubes are present but none come through the door, check the dispenser lock instructions for your Whirlpool model. If ice is fused in place, leave the bin and chute alone. Report clumps, a water drip or a change in freezer temperature along with the date of the last fresh batch.',
        ],
        links: [
          {
            href: '/blog/refrigerator-leaking-water/',
            label: 'Trace a drip below the refrigerator door',
          },
        ],
      },
      {
        heading: 'Trace the last fresh batch to what changed',
        paragraphs: [
          'After a new installation, the refrigerator needs time to cool before it can produce ice. Record the installation date, whether the water dispenser worked from the start, and whether the freezer has reached its normal temperature. Use the model manual for initial ice timing. Treat the first batch and a full bin as separate milestones. Ask the installer about a unit that never made ice after setup or a move.',
          'If trouble began immediately after a cartridge replacement, compare the exact filter number with the model instructions and check that the specified flush was completed. Record whether the dispenser stream was stronger before the change, and whether early ice cubes were small or hollow. Keep the filter installed as directed. A procedure for another refrigerator can damage your filter mount or leave the water supply in a different state.',
          'After normal service for months, a decline in production, misshapen cubes, or an interruption alongside warmer freezer food is worth noting. Measure the freezer where practical with an appliance thermometer and report where and when you read it. Ice production may slow when the freezer is warmer than intended. If there is a cooling issue too, addressing it is more useful than repeatedly cycling the ice maker.',
        ],
        links: [
          {
            label: 'Diagnose problems after replacing a fridge water filter',
            href: '/blog/fridge-water-filter-replacement/',
          },
          {
            label: 'Check a freezer that no longer freezes normally',
            href: '/blog/freezer-not-freezing/',
          },
          {
            label: 'Compare other ice maker production and dispenser problems',
            href: '/blog/ice-maker-not-working/',
          },
        ],
      },
      {
        heading: 'Build a quick ice-production record',
        paragraphs: [
          'Write a short entry with the date and last fresh batch you remember, the current bin level, usual dispenser flow, and the last change you made, if any. Take a second bin reading after the model’s normal production interval if the refrigerator is cooling, the floor is dry, and you can wait without risk. Use the same criteria each time so one old cube or a recent party does not look like an intermittent failure.',
          'Stop dispensing when you find fresh water around the refrigerator, the filter housing, or the dispenser opening. Keep the appliance in place. Leave water tubing, electrical connections, jammed parts, and frozen assemblies for a professional. A loose or frosted ice bin cannot be repaired safely by force or added heat.',
        ],
      },
      {
        heading: 'Get help with a Whirlpool ice maker',
        paragraphs: [
          'When you call or text, give the model, whether ice production or delivery stopped, the last known fresh batch, the current freezer temperature if available, and any filter or installation changes. A report such as “The door still dispenses water, but the bin has stayed empty since the freezer reached temperature” gives a technician a starting point. It also identifies which parts of the refrigerator have been observed working.',
          'For an in-home assessment, specify which ice compartment stopped working if your model has more than one. An accessible photo of the bin can help when it contains some ice but its level has stopped rising.',
        ],
        links: [
          { label: 'In-home ice maker repair', href: '/services/ice-maker-repair/' },
          { label: 'Find your location on the service area list', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I empty the ice bin to see if production returns?',
        a: 'You can note the current ice level and when you last saw fresh cubes. If your model’s instructions permit normal bin removal, note what was in the bin before emptying it. Leave a stuck bin in place.',
      },
      {
        q: 'How long should a new Whirlpool refrigerator take to make ice?',
        a: 'Follow the installation and ice timing guidance for your model. The refrigerator has to cool and begin making the first batch before it can fill the bin.',
      },
      {
        q: 'What if my Whirlpool ice bin is full but ice will not come out?',
        a: 'Check the dispenser mode and lock settings, then note whether the motor responds to a normal press and whether the ice is clumped. Follow only the manual’s bin access instructions.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool Product Help — ice maker troubleshooting',
        url: 'https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Product_Info/Product_Assistance/Ice_Maker_Not_Working_-_Troubleshooting',
      },
      {
        title: 'Whirlpool Product Help — ice maker controls by refrigerator design',
        url: 'https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Product_Info/Product_Assistance/How_to_Turn_the_Ice_Maker_On_and_Off',
      },
      {
        title: 'Whirlpool Product Help — side-by-side refrigerator ice production',
        url: 'https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Side_By_Side_Refrigerator/Ice_and_Water_Concerns/Ice_and_Dispenser_Concerns/Ice_Production/Not_Making_Ice/Not_Making_Ice_-_Side_by_Side_Refrigerator',
      },
    ],
  },
  {
    slug: 'samsung-refrigerator-not-cooling',
    title: 'Samsung Refrigerator Not Cooling? Check the Display and Compartments',
    category: 'Kitchen care',
    description:
      'Recognize Cooling Off mode on supported Samsung refrigerators, compare measured temperatures by compartment, and collect the details a repair provider needs.',
    publishedOn: '2026-11-26',
    primaryKeyword: 'samsung refrigerator not cooling',
    relatedServices: ['refrigerator-repair', 'freezer-repair'],
    takeaway:
      'Protect perishables first. Record the display before touching the controls, then measure the refrigerator and freezer separately to see which compartments are warming.',
    updatedOn: '2026-12-23',
    sections: [
      {
        heading: 'Protect food before checking the refrigerator',
        paragraphs: [
          'If food is getting warm, keep door openings brief and move perishables to a working refrigerator or an ice-filled cooler that can keep them at 40°F or below. Use an appliance thermometer to check conditions. The FDA recommends a refrigerator temperature of 40°F or below and a freezer at 0°F or below. If you are uncertain how long food has been too warm, use the FDA guidance for discard decisions. Appearance and smell do not establish safety.',
          'A displayed 37°F can be a target setting while the food compartment is warmer. Photograph the screen and write down the display reading, the thermometer reading, the time, and where you measured. Compare two places in the refrigerator if you can do so without unnecessary door openings. A single moment after loading groceries or leaving the door open is a weaker signal than a reading that remains high.',
        ],
      },
      {
        heading: 'Read the entire Samsung display',
        paragraphs: [
          'Samsung documents OF OF, O FF, OFF OFF, and scrolling bars as Cooling Off indicators on certain models. The lights and display can work in this mode while the appliance is not actively cooling. It is especially useful to look for this clue after a delivery, a move, or recent panel changes. Save the display first, then use the instructions and button labels for your exact model if they identify Cooling Off.',
          'Other messages carry different meanings. For example, Samsung identifies 21E as a freezer fan error and lists 22E and 22C as refrigerator fan errors. The manufacturer’s interpretation explains which subsystem reported an issue. It still takes an assessment to establish why the code appeared. Take a photo of the display, including blinking segments, instead of clearing it to see whether it returns.',
        ],
        table: {
          caption: 'Connect the display and compartment readings before seeking service',
          headings: ['Pattern', 'What it can indicate', 'Useful observation or next step'],
          rows: [
            [
              'OF OF, O FF, OFF OFF, or scrolling bars',
              'Cooling Off on compatible Samsung models',
              'Match the exact model and display in the manual before following its controls guidance',
            ],
            [
              '21E',
              'Samsung identifies a freezer fan error',
              'Save the screen and report the freezer reading and whether the fan area had unusual noise',
            ],
            [
              '22E or 22C',
              'Samsung identifies a refrigerator fan error',
              'Record the refrigerator and freezer readings separately and share when the error first appeared',
            ],
            [
              'No code, one section warming',
              'The affected compartment matters even when the display looks normal',
              'Locate where food started warming and check visible vents and door closure',
            ],
            [
              'No code, both sections warming',
              'A broader cooling issue or a recent interruption deserves prompt attention',
              'Protect food and report the last known good readings and any outage',
            ],
          ],
        },
      },
      {
        anchor: 'example',
        heading: 'The panel says 37°F, but the milk shelf is warmer',
        paragraphs: [
          'Write two separate lines, one for the selected temperature on the panel and one for a reading from an appliance thermometer. Include the compartment and time. A refrigerator set to 37°F with an actual shelf reading of 47°F needs a different response from a panel that briefly changed while you were adjusting the controls.',
          'Protect the food immediately when safe storage is in doubt. A reading taken now cannot reconstruct how long the milk was warm overnight. If your model has a convertible drawer, identify the drawer and mode separately. A cold drawer can hide a problem in the main fresh-food compartment.',
        ],
        links: [
          {
            href: '/blog/freezer-not-freezing/',
            label: 'If food in the freezer has also started to soften',
          },
        ],
      },
      {
        heading: 'Find out which compartments are affected',
        paragraphs: [
          'Measure the main refrigerator and freezer separately. If your model has a separate programmable drawer or convertible section, note the label and selected mode as a third reading. A drawer set for a particular type of food should be interpreted against that mode. Its reading cannot substitute for the main refrigerator reading.',
          'When the freezer is holding around 0°F but fresh food is warm, report that difference. Briefly check visible food packages for blocked vents and shelves or bins that keep a door from closing normally. Look for visible frost or moisture around that door without scraping anything. If the two main compartments warm together, report that timing. Repeated door openings and multiple setting changes make the pattern harder to reconstruct.',
        ],
        links: [
          {
            label: 'Triage a refrigerator that is not cooling',
            href: '/blog/refrigerator-not-cooling/',
          },
          {
            label: 'Compare separate Samsung ice maker problems',
            href: '/blog/samsung-ice-maker-not-working/',
          },
        ],
      },
      {
        heading: 'Tie cooling loss to the last time it worked',
        paragraphs: [
          'Think back to the last time the fridge and freezer were both visibly normal. Note a recent installation, swapped door orientation, outage, long door opening, control change, or grocery load. Those clues help separate a temporary temperature change from a failure on a previously stable refrigerator. Look at the accessible door seals and panel only. Leave the cabinet, fans, wiring, and refrigerant system covered.',
          'If the fridge was recently delivered or may still be under warranty, have the purchase date and model label handy when speaking with the seller or manufacturer. Seek service promptly if the actual temperature remains high after obvious door or loading problems are corrected, a code persists, or both sections continue warming. Keep the food protection steps in place while waiting.',
        ],
      },
      {
        heading: 'Describe the problem when you arrange service',
        paragraphs: [
          'Give the model number, first time you noticed the change, each compartment reading with its time, and the exact display text. For example, “The freezer measures 2°F and the fresh-food shelf measures 49°F. The screen showed 22C before I adjusted anything.” A description of that kind is easier to act on than “The panel says it is cold but food is warm.”',
          'For an in-home assessment, include your ZIP code and say whether the refrigerator is built in. Keep the time of the first warm reading separate from the time you discovered the issue. That gives the technician a clearer history.',
        ],
        links: [
          { label: 'In-home refrigerator repair', href: '/services/refrigerator-repair/' },
          { label: 'Find covered neighborhoods and ZIP codes', href: '/service-areas/' },
          {
            label: 'Understand what affects the price of refrigerator repair',
            href: '/blog/refrigerator-repair-cost/',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I rely on the panel temperature after a power interruption?',
        a: 'Use a separate appliance thermometer and note the time. The display may show a set temperature or a power recovery message while the two compartments are still warming or cooling.',
      },
      {
        q: 'What if the Samsung freezer is cold and only the fridge is warm?',
        a: 'Measure both compartments, note any door or vent obstruction, and save the display. The difference is useful to a repair provider even without a code.',
      },
      {
        q: 'Should I clear the error or buy a part based on it?',
        a: 'Photograph the code and model number before touching any controls. Use the code to explain the symptom and have the cause assessed before purchasing anything.',
      },
    ],
    sources: [
      {
        title: 'Samsung US Support — refrigerator and freezer cooling',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10003479/',
      },
      {
        title: 'Samsung US Support — Cooling Off display and controls',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10007337/',
      },
      {
        title: 'Samsung US Support — refrigerator error codes',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10007315/',
      },
      {
        title: 'US FDA — refrigerator thermometers and safe food temperatures',
        url: 'https://www.fda.gov/food/buy-store-serve-safe-food/refrigerator-thermometers-cold-facts-about-food-safety',
      },
    ],
  },
  {
    slug: 'refrigerator-freezing-food',
    title: 'Refrigerator Freezing Food? Map the Cold Spots Before Adjusting',
    category: 'Kitchen care',
    description:
      'Find out why food freezes in the fresh-food compartment. Use a shelf-by-shelf temperature log to separate airflow, drawer settings, and widespread overcooling.',
    publishedOn: '2026-11-26',
    primaryKeyword: 'refrigerator freezing food',
    relatedServices: ['refrigerator-repair'],
    takeaway:
      'Check whether food freezes near one vent, inside one drawer, or throughout the refrigerator. Measure the affected area and a middle shelf before changing a setting.',
    updatedOn: '2026-12-23',
    sections: [
      {
        heading: 'Map the frozen groceries before moving everything',
        paragraphs: [
          'Start by noting which groceries froze and where they sat. A frozen carton at the back with normal temperatures on the center shelf suggests a localized cold spot. Produce freezing in one drawer calls for checking its setting and what it was designed to hold. Food freezing near the center of several shelves suggests something more widespread. Record the pattern while it is still visible, then move food away from the cold spot and keep it at a food-safe temperature.',
          'Take a picture of the location, the shelf, and any visible air outlet. Ice crystals in leafy greens, a freezing water bottle, and a block of frozen yogurt are more informative when you know whether they all sat in the same air path. Also note what stayed normal. A single cold shelf can make the wrong adjustment look attractive if you never check the rest of the compartment.',
        ],
      },
      {
        anchor: 'example',
        heading: 'Frozen lettuce and warm milk in the same refrigerator',
        paragraphs: [
          'A bag of greens against a rear outlet may freeze while milk stored in the door is too warm. Turning the entire compartment warmer to save the lettuce could worsen the second problem. Move vulnerable produce away from the direct air stream without covering the outlet, and protect perishables if their temperature history is uncertain.',
          'Label the shelf positions in your notes. Compare readings taken under similar conditions with the door closed between checks. If only the rear corner is freezing, mention that location. If several shelves freeze on an ordinary setting, or one area remains too warm for safe storage, arrange an assessment of the whole compartment.',
        ],
        links: [
          {
            href: '/blog/samsung-refrigerator-not-cooling/',
            label: 'Read a Samsung display alongside actual temperatures',
          },
        ],
      },
      {
        heading: 'Compare the air vents and drawer settings',
        paragraphs: [
          'Look at where cold air enters the fresh-food compartment. Whirlpool’s guidance notes that food placed directly in an airflow path can freeze and that blocked vents interfere with circulation. Compare the layout with the diagram for your model. Leave air openings clear and move delicate groceries away from any cold outlet. If a large container or shopping bag was loaded just before the problem started, note its position and restore normal spacing.',
          'Some models offer a drawer with a separate temperature mode. The coldest setting can suit a purpose such as chilling meat and can be too cold for delicate produce. Check the drawer label and the owner’s guide. A humidity slider and a temperature selector control different things, so verify which one you are looking at. Correct just that drawer setting first if the rest of the refrigerator is holding normal temperatures.',
        ],
      },
      {
        heading: 'Use a two-location temperature log',
        paragraphs: [
          'An appliance thermometer lets you compare actual conditions with the setting on the panel. Follow the thermometer instructions and read it in the same places at each check. Place one at the affected shelf and another at the center if available. If you have one thermometer, take separate readings under comparable conditions and mark the time and location. Avoid placing it directly against a wall or vent unless you specifically want to compare that cold spot with the middle shelf.',
          'Keep the refrigerator within the FDA’s recommendation of 40°F or below. If the temperatures remain too cold across the compartment, consult the model instructions before changing the setting. Change one item at a time and note when it was done. Whirlpool advises waiting at least 24 hours between temperature adjustments on relevant models. Use your own guide for its stabilization interval and protect groceries elsewhere if they cannot be kept at safe temperatures while you wait.',
        ],
        table: {
          caption: 'Suggested refrigerator temperature notes to compare one change at a time',
          headings: ['Record', 'What to include', 'What it helps distinguish'],
          rows: [
            [
              'Before moving food',
              'Time, set point, which item froze, and its exact location',
              'Local cold spot versus several affected shelves',
            ],
            [
              'First comparable readings',
              'Temperature in the affected spot and on a middle shelf',
              'Airflow pattern versus cooling across the compartment',
            ],
            [
              'One change',
              'Food moved, clear air path, drawer mode, or model-approved setting adjustment',
              'Which action changed conditions',
            ],
            [
              'After stabilization',
              'Time, same two locations, and any newly frozen food',
              'A temporary improvement versus a recurring problem',
            ],
            [
              'Freezer reading',
              'Whether the freezer temperature has also changed',
              'Fresh-food-only issue versus a broader symptom',
            ],
          ],
        },
      },
      {
        heading: 'Recognize when a setting change is insufficient',
        paragraphs: [
          'Arrange service if food still freezes across several fresh-food shelves under the manufacturer’s normal settings, the problem returns after visible obstructions are cleared, or temperatures swing noticeably between checks without an obvious reason. Mention whether the refrigerator has recently moved, whether the door closes fully, and whether the freezer has changed too. A normal freezer reading alongside an overcold fridge is useful information.',
          'Observe frost, water, and any alert when you find them. Leave air baffles, internal sensors, and the cooling system in place. Scraping, forcing a stuck drawer, or heating internal parts can damage the appliance. Thick frost on freezer walls is a different observation from leafy greens freezing in a fresh-food drawer. Fresh-food shelves that are cold in some places and warm in others deserve a full log rather than another change to the thermostat.',
        ],
        links: [
          {
            label: 'Triage refrigerator shelves that are too warm',
            href: '/blog/refrigerator-not-cooling/',
          },
          {
            label: 'Distinguish freezer frost from a cooling problem',
            href: '/blog/how-to-defrost-a-freezer/',
          },
          {
            label: 'What affects a refrigerator repair quote',
            href: '/blog/refrigerator-repair-cost/',
          },
        ],
      },
      {
        heading: 'Bring the temperature map to a repair visit',
        paragraphs: [
          'Give the model number, locations of affected food, temperature readings, and last setting change. For example, “The milk froze at the back, but the middle shelf stayed at 37°F. It happened again after I moved another carton away from the vent.” If a drawer is the only section involved, include its selected mode. The location history helps decide what to inspect and whether the symptom spans more than one compartment.',
          'Keep your readings next to the selected setting. An unchanged setting followed by new freezing across several shelves is useful history, especially if the door, shelves and usual groceries have stayed the same.',
        ],
        links: [
          {
            label: 'In-home refrigerator troubleshooting and repair',
            href: '/services/refrigerator-repair/',
          },
          { label: 'See locations and ZIP codes served', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is my refrigerator freezing food on just one shelf?',
        a: 'Look for a nearby cold-air outlet and compare that shelf with the center of the compartment. Move susceptible food away from the direct air path while keeping the vent clear.',
      },
      {
        q: 'Why does lettuce freeze only in the refrigerator drawer?',
        a: 'Confirm whether the drawer has a temperature mode. Compare its selected mode with the intended storage use in your model manual and measure the drawer separately.',
      },
      {
        q: 'How soon can I tell whether a refrigerator adjustment worked?',
        a: 'Use the stabilization time in the manufacturer’s instructions. For models covered by Whirlpool’s general guidance, allow at least 24 hours between adjustments and compare like-for-like readings.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool Product Help — preventing food from freezing',
        url: 'https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/Product_Info/Tips_and_Tricks/Preventing_Food_from_Freezing_in_the_Refrigerator',
      },
      {
        title: 'Whirlpool Product Help — refrigerator temperature concerns',
        url: 'https://producthelp.whirlpool.com/Refrigeration/Full-Size_Refrigerators/All_Refrigerator/Operation/Temperature_Concerns/Too_Cold_in_Refrigerator',
      },
      {
        title: 'US FDA — refrigerator thermometers and safe food temperatures',
        url: 'https://www.fda.gov/food/buy-store-serve-safe-food/refrigerator-thermometers-cold-facts-about-food-safety',
      },
    ],
  },
  {
    slug: 'dishwasher-not-getting-water',
    title: 'Dishwasher Not Getting Water? Check What Happens at Startup',
    category: 'Kitchen care',
    description:
      'Distinguish a dishwasher that never starts, runs without filling, or fills and then fails to wash. Use safe checks for the controls and visible supply.',
    publishedOn: '2026-11-26',
    primaryKeyword: 'dishwasher not getting water',
    relatedServices: ['dishwasher-repair'],
    takeaway:
      'First confirm the dishwasher accepted the cycle. A brief drain at startup can be normal on some models. A machine that tries to wash without water has a different symptom from a machine that never starts.',
    updatedOn: '2026-12-23',
    sections: [
      {
        heading: 'Listen for the dishwasher’s first few steps',
        paragraphs: [
          'Start with the last failed cycle. Did the panel accept Start, did a light flash, or did you hear the machine begin? Some dishwashers run a short drain before filling. That sound alone does not mean the dishwasher has drawn water or that it is failing. Watch for the next step and note which part of the usual sequence is missing.',
          'On a dry, safe installation with no warning signs, you can watch one ordinary cycle begin and note the sequence without leaving the machine unattended. Observe through the controls and sound. Do not defeat the latch or reach inside while it runs. Use the model instructions for pausing or checking a cycle, and take care around steam or hot water. If the machine repeatedly runs without filling, cancel the cycle as directed by the manual and leave further checks to a professional.',
        ],
      },
      {
        anchor: 'example',
        heading: 'The detergent pod is intact and the dishes look dry',
        paragraphs: [
          'A pod still sealed inside a closed cup leaves several possibilities. A pan may have blocked the lid, the cycle may have ended early, or the machine may never have reached the detergent release stage. With the machine off and cool, look at the rack as it was loaded. A tall cutting board directly across the cup is worth noting.',
          'An open cup with dry powder and dry racks points to a different question. Was there any sustained wash sound after the opening drain? If the machine tried to run dry, stop. If the lower rack was wet and only the top rack stayed dirty, investigate water distribution before assuming the entire dishwasher failed to fill.',
        ],
        links: [
          {
            href: '/blog/dishwasher-not-drying/',
            label: 'If the problem is water left on clean dishes',
          },
        ],
      },
      {
        heading: 'Confirm it accepted the Start command',
        paragraphs: [
          'Look for control lock, a delayed start, or a flashing Start light. On some models, a specific door closing or button sequence is required after choosing the cycle. A rack or tall utensil can keep the door just far enough open that the latch cannot engage. Close the door normally and move only the item that is blocking it. Avoid slamming the door or holding it against a latch that will not catch.',
          'A blank panel or a door that never registers as closed can explain why the machine does not reach its fill step. A distinct drain sound followed by no fill points to a different part of the sequence. Record the panel behavior, including any time count, error code, beeps, or lock indicator. Those details help avoid treating a start or electrical issue as a water problem.',
        ],
        table: {
          caption: 'Separate a start, fill, and circulation problem',
          headings: ['What you observe', 'What to compare', 'Best next step'],
          rows: [
            [
              'Blank panel or ignored Start',
              'Power indicators, lock, delay, and normal latch closure',
              'Follow model start guidance or use the separate no-start guide',
            ],
            [
              'Brief drain followed by a usual fill sound',
              'Normal startup sequence for your model',
              'If dishes stay dirty, document whether washing sounds begin after water enters',
            ],
            [
              'Brief drain followed by silence or no sign of filling',
              'Any warning, supply work, or installation change',
              'Save the display and check only the visible water supply',
            ],
            [
              'Fill sound or wet interior, but little or no washing',
              'Whether spraying followed and whether a problem appeared at the end',
              'Report a possible circulation or drain symptom instead of a no-fill diagnosis',
            ],
            [
              'Humming with no fill, active leak, or burning smell',
              'The sound or warning already observed',
              'Stop the cycle if safe and arrange appropriate help',
            ],
          ],
        },
      },
      {
        heading: 'If the dishwasher never filled after installation',
        paragraphs: [
          'Ask whether the failure began after a new installation, a move, a kitchen plumbing job, or a water shutoff. A running kitchen faucet does not prove the dishwasher branch is open. If the dishwasher shutoff is both readily visible under the sink and clearly identified, note its position without forcing a stiff valve or disturbing fittings. Leave a hidden supply, kinked hose, or installation correction for the installer.',
          'Also tell the installer if the machine sounds as if it fills and then immediately loses water. Whirlpool lists the drain hose arrangement among possible causes in its consumer guide. A drain connection can matter even when water enters initially. Leave the machine fitted in place and report the timing so the installer can verify the hose configuration against the model requirements.',
        ],
      },
      {
        heading: 'If it stopped filling after normal use',
        paragraphs: [
          'Look up the model’s user-accessible features. Some machines have a visible overfill float or cover in the tub and others use a different design. When the dishwasher is off and cool, remove only loose, readily reachable debris that the manual allows you to remove. Leave covers, sensors, the float mechanism, valves, wiring, and hoses installed. There is no useful universal water-level test across these different designs.',
          'Compare the failed run with the last successful load. Did the house water get shut off? Was the start interrupted when someone opened the door? Did the cycle resume normally? A wet tub with dry or dirty upper dishes may indicate that water entered but did not circulate as expected. Standing water at the end shifts the question to drainage. Do not add water manually to force the machine to continue.',
        ],
        links: [
          {
            label: 'Troubleshoot a dishwasher that will not turn on',
            href: '/blog/dishwasher-wont-turn-on/',
          },
          {
            label: 'Find out why a dishwasher fills but dishes stay dirty',
            href: '/blog/dishwasher-not-cleaning/',
          },
          {
            label: 'Check why water remains after a dishwasher cycle',
            href: '/blog/dishwasher-not-draining/',
          },
          { label: 'Trace signs of an active dishwasher leak', href: '/blog/dishwasher-leaking/' },
        ],
      },
      {
        heading: 'Send the model and one useful timeline',
        paragraphs: [
          'Before calling, capture the exact model, cycle name, the first status light or code, and the last recognizable part of startup. Report recent plumbing work and whether water showed up under the machine. For example, “Normal accepted Start and drained briefly. It then went quiet and displayed an error. The kitchen supply was shut off earlier this week.” That helps separate a setup issue, a start problem, and an appliance fault.',
          'For a repair visit, mention when your dishwasher last completed a load. If it has never filled since installation, have the installer’s paperwork handy. The first visit may need to address the supply or installation.',
        ],
        links: [
          { label: 'In-home dishwasher repair', href: '/services/dishwasher-repair/' },
          { label: 'Find your service area and ZIP code', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why can I hear my dishwasher running without seeing water?',
        a: 'Your model may drain briefly before filling. Compare the full startup sequence and any alert against your manual to determine whether it ever enters the fill step.',
      },
      {
        q: 'Does a working kitchen faucet rule out the dishwasher water supply?',
        a: 'No. The dishwasher can have its own branch shutoff. Look only at an obvious accessible valve and ask the installer about the connection if the symptom followed plumbing work.',
      },
      {
        q: 'What if the dishwasher fills but the dishes remain dry or dirty?',
        a: 'Record whether you heard spray after the fill. A unit that takes in water and fails to circulate it needs a different assessment from one that never fills.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool — dishwasher water supply and fill troubleshooting',
        url: 'https://www.whirlpool.com/blog/kitchen/dishwasher-not-filling-with-water.html',
      },
      {
        title: 'GE Appliances — dishwasher not filling with water',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=17392',
      },
    ],
  },
] satisfies Guide[];
