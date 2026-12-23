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

export const washerOdorGuide = {
  slug: 'washing-machine-smells',
  title: 'Washing Machine Smells? Find Where the Odor Starts',
  category: 'Laundry care',
  primaryKeyword: 'washing machine smells',
  description:
    'A musty washer, a sewer smell near the drain and a burning odor each call for a different response. Find safe checks and when to book washer repair.',
  publishedOn: '2026-11-22',
  updatedOn: '2026-12-23',
  relatedServices: ['washer-repair'],
  takeaway:
    'A musty smell from an empty washer can come from trapped moisture or residue. Water left in the drum points to a drainage problem. A sewer smell strongest near the wall drain may come from the plumbing. Stop using the washer if you smell burning or see smoke.',
  sections: [
    {
      heading: 'Work out when and where the smell appears',
      paragraphs: [
        'Notice where the odor is strongest during ordinary use. Is it inside the empty drum, on the damp laundry, or in the room by the drain? Record when it appeared: when you opened the door, while the machine pumped water out, or hours after the last load. A drain smell that hangs around when the washer is off tells a different story from mustiness every time you open the door.',
        'One load left wet overnight can smell even if the next load washes normally. If each freshly washed load smells and the empty washer does too, follow your model’s cleaning guidance. If clothes smell only after drying, note how long they sat damp and whether they actually dried through. The moment the smell appears is more useful than guessing from the description alone.',
      ],
      table: {
        caption: 'Use the strongest odor and its timing to choose a next step',
        headings: ['What you notice', 'What to check or record', 'What to do next'],
        rows: [
          [
            'Musty drum, gasket or detergent drawer',
            'Visible residue, damp surfaces or wet laundry left inside',
            'Start with model-approved washer care',
          ],
          [
            'Stale odor with water left in the drum',
            'Finished or interrupted cycle, water level and error code',
            'Address the drainage problem before using a cleaning cycle',
          ],
          [
            'Sewer odor strongest at the standpipe or sink',
            'Whether it appears during draining or affects other fixtures',
            'Describe the drain setup and ask a plumber if the odor appears to come from building plumbing',
          ],
          [
            'Burnt rubber, hot electrical smell, smoke or sparks',
            'When it began and whether power tripped, if already known',
            'Stop using the washer and get appropriate help',
          ],
        ],
      },
    },
    {
      anchor: 'example',
      heading: 'Clean clothes smell musty only after they dry',
      paragraphs: [
        'Compare a towel straight out of the washer with one from the same load after drying and cooling. If the first smelled fresh, consider the time the load spent damp in the basket, whether thick hems were dry before folding and whether the cabinet where the towels are stored is damp. A second dose of washer cleaner may miss the source entirely.',
        'If the odor is strongest when opening the empty washer after a day, note whether moisture is collecting in a dispenser or a door fold. Treat standing water or a drain message as a separate problem before using a maintenance cycle.',
      ],
      links: [
        {
          href: '/blog/dryer-not-drying/',
          label: 'When towels stay damp through a full dryer cycle',
        },
      ],
    },
    {
      heading: 'Clean a musty washer in this order',
      paragraphs: [
        'Start with an empty, stopped washer. Check the accessible surfaces your manual identifies, such as the front-load door gasket, drum opening and detergent drawer. For a top-loader, check the accessible tub rim and dispenser area. Follow the manual for wiping the seal and cleaning any removable dispenser. Keep the gasket, hoses and cabinet panels in place.',
        'Use the maintenance program and product specified for your exact model. Names such as Tub Clean, Self Clean and Clean Washer do not imply identical instructions. Follow the manual for the product, amount and where it goes, and leave the drum empty during the cycle. Never mix cleaning products, including bleach with vinegar, ammonia or other cleaners. If you already added something, check its label and the manufacturer’s guidance before adding anything else.',
        'After normal loads, take wet laundry out promptly. Wipe accessible moisture as directed. If the manufacturer recommends leaving the door or drawer ajar to dry, do so only where children and pets cannot access the washer. Use the detergent type and dose called for by the instructions. For a high-efficiency washer, follow the HE detergent directions and adjust for your actual load instead of filling the cup by habit.',
      ],
    },
    {
      heading: 'Deal with retained water before treating the smell',
      paragraphs: [
        'If a pool remains in the drum after the program ended, write down the water level, display code and whether the laundry is unusually wet. A fully drained washer with very wet clothes can have a spin problem. Both conditions can leave laundry sour, but they give a technician different starting points. A cleaning cycle is for normal maintenance after the machine can drain.',
        'Some models have an owner-accessible filter with a specific drainage procedure. Check your exact manual. Leave the filter and any locked door alone when the drum is full, the water may be hot, access is unclear or the appliance is leaking. A technician can check the appliance once you describe when it stopped and how much water remained. Do not start another wash just to recreate the odor.',
      ],
      links: [
        {
          label: 'What to do when a washer leaves standing water',
          href: '/blog/washer-not-draining/',
        },
        {
          label: 'If the washer drains but the clothes are still soaking',
          href: '/blog/washer-not-spinning-philadelphia/',
        },
      ],
    },
    {
      heading: 'Separate a sewer smell from residue inside the washer',
      paragraphs: [
        'A standpipe is the wall drain into which many washers discharge. If the smell is strongest there, the sink gurgles, or nearby drains smell even with the washer off, mention all of that before booking. A hose setup that lets wastewater return can also produce an odor inside the drum. Leave the hose in place and ask an installer or plumber about the drain setup if the problem began after plumbing or installation work.',
        'For a repair request, say whether the drum had actually emptied before water returned. Include whether someone used a nearby sink in between. That sequence can help distinguish residue from a drain or installation issue. 5VA assesses the appliance itself. Work on the building’s standpipe, sink drain or sewer line calls for a plumber.',
      ],
    },
    {
      heading: 'Stop using a washer that smells burnt',
      paragraphs: [
        'A burnt or electrical smell needs a different response from a musty drum. Stop the washer using its normal controls only if you can reach them safely, and leave it off. Keep clear of smoke, sparks, a damaged outlet or wet electrical areas. Get emergency help from a safe location if there is active smoke, fire or immediate danger. Do not run a cleaning cycle or another load to identify the source.',
        'When arranging help, say whether the smell appeared while filling, draining or spinning, and report a new scrape, loss of power or repeated breaker trip if you noticed one. If the smell seems to come from the wall outlet or wiring, tell an electrician. Do not move a heavy or stacked washer to find the source.',
      ],
      links: [
        {
          label: 'Identify when a loud washer sound occurs',
          href: '/blog/washer-making-loud-noise/',
        },
      ],
    },
    {
      heading: 'What to share before booking a washer visit',
      paragraphs: [
        'Have the model number, type of odor and the last cycle ready. A useful description is “Front-load washer, the empty drum smells musty after every cycle, and a pool of water stays under the laundry after the display says Done.” Mention which care steps you already tried, along with any visible leak, error message or access issue.',
        '5VA assesses household washers at homes in the Pennsylvania ZIP codes listed in our service directory. Call or text to confirm coverage and discuss the diagnostic visit. If the issue is with the washer and repair is suitable, you can review the proposed work and price after inspection.',
      ],
      links: [
        { label: 'In-home washing machine repair', href: '/services/washer-repair/' },
        { label: 'Find your area for a home visit', href: '/service-areas/' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Why do my clothes smell musty after I wash them?',
      a: 'Start by noting whether the laundry was left wet, whether the empty drum also smells, and whether the spin left the load wetter than normal. Those clues help separate damp laundry from an appliance cleaning or drainage issue.',
    },
    {
      q: 'Can I use vinegar and bleach to get rid of washer smells?',
      a: 'Never mix vinegar and bleach or combine cleaning products. Use only the washer care product and procedure specified for your exact model, and run its cleaning cycle with the drum empty.',
    },
    {
      q: 'Why does my washer smell like sewage when it drains?',
      a: 'The smell may come from the sink, standpipe or drain hose setup. Report where it is strongest and whether other drains also smell or gurgle. A plumber can assess the building drain when the evidence points there.',
    },
  ],
  sources: [
    {
      title: 'Samsung Support: washer odors, drainage and routine care',
      url: 'https://www.samsung.com/us/support/troubleshoot/TSG10007246/',
    },
    {
      title: 'LG Support: washer odor and buildup troubleshooting',
      url: 'https://www.lg.com/us/support/help-library/odor-buildup-front-load-washer-CT00000305-1337716047757',
    },
    {
      title: 'Whirlpool Product Help: removing odors from a front-load washer',
      url: 'https://producthelp.whirlpool.com/Laundry/Washers/Front_Load_Washers/Wash_Performance_or_Clothing_Results/Cleaning_and_Maintenance/Removing_Odors_or_Smells_-_Front_Load_Washer',
    },
  ],
} satisfies Guide;
