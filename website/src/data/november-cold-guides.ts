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

export const novemberColdGuides = [
  {
    slug: 'fridge-water-filter-replacement',
    title: 'Fridge Water Filter Replacement: Find the Right Filter and Restore Flow',
    category: 'Kitchen care',
    description:
      'Match a fridge water filter to your refrigerator model, follow the correct flush procedure, and troubleshoot weak flow, drips, or errors after replacement.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'fridge water filter replacement',
    relatedServices: ['refrigerator-repair'],
    takeaway:
      'Match the filter to your full refrigerator model number. Use its instructions to seat the cartridge and flush the water line. If flow disappears after the change, check the exact filter code and displayed message before buying another cartridge. Stop using the dispenser if water leaks inside or below the refrigerator.',
    sections: [
      {
        heading: 'Match the filter to the refrigerator model',
        paragraphs: [
          'Photograph the appliance model label and the code on the old cartridge. Use the refrigerator model to look up the approved cartridge in the manufacturer’s manual or compatibility list. Copy the complete number, including any letters at the end. The number on the existing filter is a useful clue, especially if the water had been flowing normally, but someone may have previously installed the wrong filter.',
          'A similar shape and matching color do not establish compatibility. Some cartridges lock at the same angle but have different water connections or an electronic identifier. For example, GE Appliances says the XWFE can fit older XWF applications while newer refrigerators designed to recognize XWFE cannot necessarily use XWF. That distinction belongs to those models. Use the manufacturer’s instructions rather than applying it to every GE refrigerator.',
        ],
      },
      {
        heading: 'Know what to check before opening the filter housing',
        paragraphs: [
          'Find the filter location and release method in your manual before turning anything. A push-button release in a base grille works differently from a cartridge behind a door in the top of the refrigerator. Follow the model’s instructions for water shutoff and any steps to relieve pressure. Keep a dry cloth nearby for a few drops. A cracked housing, a stuck cartridge, or water pouring from the opening is a reason to stop.',
          'Compare the old and new cartridges against the model-specific diagrams. Remove only the shipping caps or seals identified by the instructions. Inspect the new cartridge for visible damage. Line up the guide marks, seat it with the specified motion, and close the cover gently. If it stops early, remove it as directed and recheck alignment. Tools or extra force can damage the mount and turn a routine replacement into a leak.',
        ],
      },
      {
        anchor: 'example',
        heading: 'A new cartridge fits, but the dispenser slows to a trickle',
        paragraphs: [
          'Save the old and new part numbers, including their last letters. Two cartridges can look alike from the front yet have different fittings. Match the replacement to the refrigerator’s full model number and check the manufacturer’s installation and flushing instructions. Do not force a cartridge that will not seat.',
          'If the first glass flowed normally and the stream slowed later, mention that sequence. If flow dropped immediately after the change, give the installer the exact part number. A filter reminder that has been reset says nothing about the actual flow. Stop dispensing if you see a leak at the housing.',
        ],
        links: [
          {
            href: '/blog/samsung-ice-maker-not-working/',
            label: 'Compare Samsung ice production and water flow',
          },
        ],
      },
      {
        heading: 'Flush the line and reset the indicator',
        paragraphs: [
          'Follow the manual’s flush volume and dispensing pattern. Some models use alternating presses with pauses. Others have a model-specific volume or tell you to discard early ice batches. The correct procedure clears air and prepares the new cartridge, so look up the instructions even if an older fridge used a different amount of water.',
          'Catch the flush water in a jug and discard it as directed. Brief sputtering can follow a cartridge change. After the prescribed flush, look for a steady stream and check the filter housing and floor for fresh drops. Reset the filter reminder only after the physical replacement and flush are complete. Resetting a reminder alone does not clear a restriction.',
        ],
        table: {
          caption: 'What changed after you installed the filter?',
          headings: ['New observation', 'What to verify', 'When to get help'],
          rows: [
            [
              'Water spurts at first',
              'Complete the manual’s flush pattern',
              'Spurting or drips continue after the flush',
            ],
            [
              'Flow became weak immediately',
              'Check cartridge code, seating, and any indicator',
              'Correctly installed filters still restrict flow',
            ],
            [
              'Display shows a filter error',
              'Record the exact code and verify the approved cartridge',
              'The code remains with a correctly seated compatible filter',
            ],
            [
              'Water appears around the housing or below the fridge',
              'Stop dispensing and note where water first appeared',
              'Find help before using the dispenser again',
            ],
          ],
        },
      },
      {
        heading: 'Separate an installation problem from a refrigerator fault',
        paragraphs: [
          'Use the old behavior as a baseline. Slow water and small ice cubes before the replacement can point to a restriction shared by both systems. A good stream that stopped immediately after installation makes the cartridge and its seating the first things to verify. If ice continues normally and only the door dispenser stops, the symptom may sit on the dispenser side. Tell the service provider which functions worked before and after the change.',
          'Use a bypass only if the refrigerator manual specifies the fitted part and directs you to use it. Keep the appliance in place and leave water tubing, valves, and wiring alone. For active leakage, stop dispensing. Close the clearly identified supply valve only if you can reach it safely without moving the refrigerator or crossing standing water. Otherwise leave the unit in place and get help.',
        ],
        links: [
          {
            label: 'Water dispenses but the ice maker still fails',
            href: '/blog/ice-maker-not-working/',
          },
          {
            label: 'If a Whirlpool ice maker stopped after a filter change',
            href: '/blog/whirlpool-ice-maker-not-working/',
          },
          {
            label: 'Locate a refrigerator leak by where water collects',
            href: '/blog/refrigerator-leaking-water/',
          },
        ],
      },
      {
        heading: 'Prepare for a refrigerator repair visit',
        paragraphs: [
          'A useful repair request includes the refrigerator model, the filter number, when it went in, whether the flush completed, and whether ice production changed. Mention any display error or leak. 5VA assesses residential refrigerators at customers’ homes in the Pennsylvania ZIP codes listed in our service directory. Call or text to confirm model, coverage, and the visit. 5VA repairs appliances and does not sell retail cartridges.',
        ],
        links: [
          { label: 'In-home refrigerator repair', href: '/services/refrigerator-repair/' },
          { label: 'Check the home-visit service area', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'How much water should I run after replacing a refrigerator filter?',
        a: 'Follow the amount and dispensing pattern in the manual for your exact refrigerator and cartridge. The flush volume varies by model.',
      },
      {
        q: 'Why is my new refrigerator filter dispensing no water?',
        a: 'Check whether the cartridge is fully seated and approved for your exact model, and note any filter error. If it was already slow before replacement, describe the earlier symptom too.',
      },
      {
        q: 'Does a filter light mean the dispenser is broken?',
        a: 'A routine replacement reminder can appear while the dispenser still works. A separate error, no flow, or a leak needs its own check. Use the manual to identify what the display is reporting.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool: refrigerator water filter identification and replacement',
        url: 'https://www.whirlpool.com/blog/kitchen/how-to-replace-refrigerator-water-filters.html',
      },
      {
        title: 'GE Appliances: XWFE filter compatibility and messages',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=000060638',
      },
      {
        title: 'GE Appliances: no water from the refrigerator dispenser',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=34232',
      },
    ],
  },
  {
    slug: 'samsung-ice-maker-not-working',
    title: 'Samsung Ice Maker Not Working? Check the Display, Bucket and Ice Type',
    category: 'Kitchen care',
    description:
      'Compare Samsung Ice Off settings, one-sided Ice Bites failures, frozen buckets, and ice maker error codes to find the right next step for your model.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'samsung ice maker not working',
    relatedServices: ['ice-maker-repair', 'refrigerator-repair'],
    takeaway:
      'Identify your Samsung refrigerator model and the affected ice compartment. Note the Ice Off indicator, which ice type stopped, and whether the bucket is empty or frozen in place. Photograph any existing code before changing settings. Keep a stuck bucket in place and avoid forced defrosts or repeated test cycles.',
    sections: [
      {
        heading: 'Start with the model and the affected ice compartment',
        paragraphs: [
          'Find the full refrigerator model on its appliance label and note where ice is made. Samsung sells refrigerators with an ice compartment in the fresh-food section, ice makers in the freezer, and dual systems that make cubed ice and Ice Bites. The controls and bucket positions differ. If only one side is affected, write down which ice type used to fill the bin and when you last saw fresh ice there.',
          'Look at the bucket rather than judging only by what comes out of the door. An empty bucket means ice production is the issue you can observe. A bucket with loose cubes but nothing dispensed points to a different process after production. A mass of clumped ice or a bucket that will not slide out is a useful third observation. Leave it in place if normal removal is not easy.',
        ],
        table: {
          caption: 'Samsung ice symptoms to record before service',
          headings: ['What you see', 'What to verify', 'What to share'],
          rows: [
            [
              'Ice Off illuminated steadily',
              'Which ice maker or setting the indicator controls',
              'Model and the setting shown in its manual',
            ],
            [
              'Ice Off blinking',
              'Whether the bucket is present and fully seated',
              'Whether it started after the bucket was removed',
            ],
            [
              'Only Ice Bites or only cubes stopped',
              'Which output failed and which still makes fresh ice',
              'Status of both sides and any recent change',
            ],
            [
              'Frost around a stuck bucket',
              'Location and extent without pulling on it',
              'Photo and whether frost is returning',
            ],
            [
              '39C or 39E shown',
              'Copy the code exactly before changing controls',
              'Code, model, and the affected ice compartment',
            ],
          ],
        },
      },
      {
        anchor: 'example',
        heading: 'One ice maker works and the other bin stays empty',
        paragraphs: [
          'For a Samsung refrigerator with two ice makers, use the names in the manual. Mark which bin is in the door and which is in the freezer. Record whether fresh ice is appearing in each, whether the dispenser works and whether the control screen shows one maker or both turned off.',
          'A working freezer bin does not establish that the door unit receives water or stays cold enough. If a bin will not slide freely, do not pull harder or apply heat. Photograph the frost pattern from outside the opening if safe. Include any water that collects below the ice compartment when asking for service.',
        ],
        links: [
          {
            href: '/blog/refrigerator-leaking-water/',
            label: 'If you also see water under the drawers',
          },
        ],
      },
      {
        heading: 'Read Ice Off and dual-maker controls for your exact model',
        paragraphs: [
          'A steady Ice Off light generally means the feature is turned off on models that use that indicator. Some Samsung models instead show Ice On, while supported Family Hub models surface the setting in Fridge Manager. Dual models can present different settings for their two ice makers. Follow the instructions for the serial family shown in your model documentation rather than treating the same button sequence as universal.',
          'On some Samsung refrigerators a blinking Ice Off indicator points to a missing or incorrectly inserted bin. If the bucket slides out normally and the manual identifies it as removable, check which direction it should face and seat it as shown. On dual systems, the scoop holder or bucket orientation can matter. An indicator change after reseating is worth recording, as is any condition that prevents the bucket from closing normally.',
        ],
      },
      {
        heading: 'Treat a frozen bin and a fault code differently',
        paragraphs: [
          'A bucket stuck behind a layer of frost is different from a normal removable bucket that needs to be reseated. Samsung warns against forcing it or using a hair dryer to thaw it. Do not pry it out, enter hidden service modes, or try a forced defrost. Note where the frost forms, when it returns, and whether the compartment door or bin ever failed to seat. A clear photo can help a technician know where to begin.',
          'Samsung lists 39C and 39E as ice maker function errors and 40C and 40E as ice room fan errors. Those descriptions identify the system involved without establishing which part needs replacing. Copy the whole code, including the letter. Keep that history and follow the specific model’s official direction. Do not repeatedly clear it or keep pressing a Test button to make the error disappear.',
        ],
      },
      {
        heading: 'Compare the ice problem with any change in water flow',
        paragraphs: [
          'If the water stream weakened when ice production slowed, mention whether the filter was replaced recently or whether work was done on the water supply. If the water stream is normal, say whether both ice types stopped or only one. Some models have no door water dispenser, so record what you can observe without trying to test a feature the refrigerator does not have.',
          'A test button, where provided, is a model-specific diagnostic step. Samsung has separate instructions for certain dual models and warns that cycling a tray repeatedly can overflow it or jam ice. Use the manufacturer’s sequence only if the manual calls for it and the area is accessible. For recurring frost, an unreadable or repeating fault, or a stuck bucket, request an assessment rather than resetting the refrigerator again.',
        ],
        links: [
          {
            label: 'If water still dispenses but the refrigerator makes no ice',
            href: '/blog/ice-maker-not-working/',
          },
          {
            label: 'Check a recent refrigerator filter replacement',
            href: '/blog/fridge-water-filter-replacement/',
          },
          {
            label: 'If food is warming as ice production stops',
            href: '/blog/samsung-refrigerator-not-cooling/',
          },
        ],
      },
      {
        heading: 'What to send before an in-home ice maker assessment',
        paragraphs: [
          'Share the model, affected ice type, indicator or error code, and whether the bucket moves freely. Mention a new filter, a change to the plumbing, or frost that returned after an earlier visit. 5VA assesses household refrigerator ice makers at customer homes in the Pennsylvania ZIP codes listed in our service directory. Call or text to confirm the model and address. For a unit under warranty, start with the manufacturer’s service terms.',
        ],
        links: [
          { label: 'In-home refrigerator ice maker repair', href: '/services/ice-maker-repair/' },
          { label: 'Check 5VA home-visit coverage', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Why is Ice Off blinking on my Samsung refrigerator?',
        a: 'Samsung lists a missing or incorrectly inserted bucket as one explanation. Check your model’s instructions and reseat only a bin that slides out normally.',
      },
      {
        q: 'What if Samsung Ice Bites stop but larger cubes still work?',
        a: 'Record the model, the status of each ice maker, and whether the working side is producing fresh ice. Dual systems can have separate controls and hardware that need different checks.',
      },
      {
        q: 'Can I thaw a stuck Samsung ice bucket with a hair dryer?',
        a: 'Leave a stuck or frosted bucket in place. Samsung warns against using a hair dryer or forcing the bin out. Photograph the frost and arrange an inspection.',
      },
    ],
    sources: [
      {
        title: 'Samsung: ice maker production, frost and bucket troubleshooting',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10002387/',
      },
      {
        title: 'Samsung: separate tests for cubed ice and Ice Bites',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10007228/',
      },
      {
        title: 'Samsung: refrigerator display and ice maker codes',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10007315/',
      },
    ],
  },
  {
    slug: 'how-to-defrost-a-freezer',
    title: 'How to Defrost a Freezer Safely and Spot Frost That Needs Repair',
    category: 'Kitchen care',
    description:
      'Identify a manual-defrost freezer, protect frozen food, contain meltwater, and decide when recurring frost points to a door or cooling problem.',
    publishedOn: '2026-11-22',
    updatedOn: '2026-12-23',
    primaryKeyword: 'how to defrost a freezer',
    relatedServices: ['freezer-repair', 'refrigerator-repair'],
    takeaway:
      'Look up whether your freezer requires manual defrosting before switching it off. Set up cold food storage and a plan for meltwater. Use only the procedure approved for your model. Photograph recurring frost in a frost-free freezer before it melts so a technician can see where it started.',
    sections: [
      {
        heading: 'Identify whether manual defrosting is normal for your model',
        paragraphs: [
          'Look up the make and model on the appliance label. The owner’s manual will identify a manual-defrost or frost-free freezer and tell you whether it has a defrost drain. A chest or upright shape alone does not answer that question. On a manual-defrost unit, an even layer that builds slowly can be routine. The manual gives the thickness or conditions at which it is time to defrost.',
          'Heavy or repeated frost in a frost-free compartment deserves more context. Before changing anything, take one photo of the whole compartment and one of the first heavy patch. Frost near a lid or door edge and frost that keeps covering a rear inner panel are different patterns. If packages are already softening, the temperature and food come first.',
        ],
        table: {
          caption: 'Choose the next step by where and how frost appears',
          headings: ['What you see', 'What to note', 'First priority'],
          rows: [
            [
              'Even frost on a manual-defrost model',
              'How long it took to build and the manual’s threshold',
              'Plan an approved routine defrost',
            ],
            [
              'Frost around the door edge after heavy use',
              'Whether packaging prevents a full close',
              'Clear obstructions and check whether frost returns',
            ],
            [
              'Thick frost comes back in the same place',
              'Days between episodes, temperature, and a photo',
              'Arrange an assessment rather than repeating defrosts',
            ],
            [
              'Soft food, rising temperature, or an alarm',
              'Measured temperature and when it changed',
              'Protect food and get help with the cooling problem',
            ],
          ],
        },
      },
      {
        heading: 'Arrange cold storage and protect the floor beforehand',
        paragraphs: [
          'Use a working freezer when one is available. If you use an insulated cooler for the transfer, prepare enough frozen gel packs or ice and keep it closed. A thermometer helps you verify the temperature instead of judging by how cold the package feels. Keep raw meat packages sealed and separated so their juices cannot contaminate other food. The normal target for freezer storage is 0°F or below.',
          'If food has partially thawed, USDA’s guidance says it may be safely refrozen if it still has ice crystals or is 40°F or below, provided it has been handled safely. Check individual items. Avoid tasting food to judge safety, and use official discard guidance if you cannot tell how long perishables stayed warm. For a fridge-freezer combination, also plan where to store food from the refrigerator compartment if the appliance must be off.',
        ],
      },
      {
        anchor: 'example',
        heading: 'Where will the meltwater go in a finished basement?',
        paragraphs: [
          'Before turning off a manual-defrost freezer, trace the path from its drain outlet to the container described in the manual. A tray that fits under the opening may be too shallow to hold all the meltwater. Check that it can slide out to be emptied without tipping, and have a second container ready. Keep water clear of cords and outlets.',
          'Plan a separate route for the food. A chest freezer full of food can take more cooler space than its outside dimensions suggest once you add ice. If you cannot keep perishables safely cold throughout defrosting and recovery, arrange cold storage first. Wait for a verified safe temperature before reloading.',
        ],
        links: [
          {
            href: '/blog/refrigerator-leaking-water/',
            label: 'Distinguish meltwater from a recurring refrigerator leak',
          },
        ],
      },
      {
        heading: 'Follow the manual’s power and drain instructions',
        paragraphs: [
          'With the food moved, use the manual’s shutdown instructions and open the door or lid as directed. Put towels and a shallow pan where water is meant to go. Some freezers have a drain plug and a specific outlet for routing meltwater. Others require you to collect meltwater inside the compartment. Watch for overflow, especially on flooring that can trap water underneath the appliance.',
          'Allow frost to release without digging at the liner. Use a supplied scraper only if the manufacturer approves it for the model. Do not use a knife, screwdriver, heat gun, or hair dryer. Hard tools can puncture the liner or refrigeration tubing. Heated devices also add a hazard near meltwater. Leave covers and rear panels in place, and stop if water reaches electrical parts or you cannot contain it safely.',
        ],
      },
      {
        heading: 'Dry the compartment and verify temperature before reloading',
        paragraphs: [
          'When the ice has melted, clean and dry the interior as the manual directs. Refit any model-specific drain cap before restarting. Confirm that the door closes completely and reset the control to the specified normal setting. Track the return to normal temperature with an appliance thermometer and follow the manufacturer’s startup guidance before reloading.',
          'Write down the restart time and temperature and mark the spot that frosted first. If you need to call later, “frost covered the back wall again within three days and a thermometer showed 14°F” is more useful than “it iced up.” Give the actual readings and timing you observe. If the target temperature cannot be reached, keep your food in reliable cold storage and request service.',
        ],
        links: [
          {
            label: 'What to do when a freezer will not stay cold',
            href: '/blog/freezer-not-freezing/',
          },
          {
            label: 'How to separate refrigerator and freezer cooling symptoms',
            href: '/blog/refrigerator-not-cooling/',
          },
          {
            label: 'If food is freezing on the fresh-food side instead',
            href: '/blog/refrigerator-freezing-food/',
          },
        ],
      },
      {
        heading: 'Decide when recurring frost needs service',
        paragraphs: [
          'A package holding the door open can let humid air in. Clear the obstruction and see whether the door meets the gasket all around. For frost that soon returns in a frost-free unit, a door that will not close correctly, an alarm, or water collecting outside the appliance, preserve your notes and arrange diagnostics. 5VA assesses residential freezers at customer homes in the Pennsylvania ZIP codes listed in our service directory. Call or text to confirm model and coverage.',
        ],
        links: [
          { label: 'In-home freezer repair', href: '/services/freezer-repair/' },
          { label: 'Check 5VA’s service area', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does a manual freezer defrost take?',
        a: 'The time varies with ice thickness, room conditions, and freezer design. Plan cold storage for the food through both defrosting and the unit’s return to normal storage temperature.',
      },
      {
        q: 'How do I defrost a freezer without making a mess?',
        a: 'Locate the model’s drain, if present, and set out a shallow pan and towels before shutting down. Monitor meltwater and replace the drain cap as instructed before restarting.',
      },
      {
        q: 'Why does a frost-free freezer ice up after defrosting?',
        a: 'Check whether the door closes fully and record where frost first returns. Persistent thick frost or rising temperature needs diagnosis because a temporary thaw does not establish what caused it.',
      },
    ],
    sources: [
      {
        title: 'GE Appliances: manual defrosting instructions for upright freezers',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=19298',
      },
      {
        title: 'GE Appliances: manual defrosting instructions for chest freezers',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=19299',
      },
      {
        title: 'GE Appliances: frost and ice crystals in a refrigerator freezer',
        url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=17809',
      },
      {
        title: 'FDA: appliance temperatures and food safety',
        url: 'https://www.fda.gov/food/buy-store-serve-safe-food/food-and-water-safety-during-power-outages-and-floods',
      },
      {
        title: 'USDA: when partially thawed food can be refrozen',
        url: 'https://ask.fsis.usda.gov/article/May-I-refreeze-the-food-in-the-freezer-if-it-thawed-or-partially-thawed',
      },
    ],
  },
] satisfies Guide[];
