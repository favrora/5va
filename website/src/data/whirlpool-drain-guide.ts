import type { JournalArticle } from './journal.ts';

type Guide = Pick<
  JournalArticle,
  | 'slug'
  | 'title'
  | 'category'
  | 'description'
  | 'publishedOn'
  | 'primaryKeyword'
  | 'relatedServices'
  | 'takeaway'
  | 'sections'
  | 'faqs'
  | 'sources'
>;

export const whirlpoolDrainGuide = [
  {
    slug: 'whirlpool-dishwasher-not-draining',
    title: 'Whirlpool Dishwasher Not Draining? What Cancel/Drain Can Tell You',
    category: 'Kitchen care',
    description:
      'Compare two Whirlpool Cancel/Drain controls, spot normal water around the filter and decide who to call if water stays in the tub or comes back.',
    publishedOn: '2026-12-23',
    primaryKeyword: 'whirlpool dishwasher not draining',
    relatedServices: ['dishwasher-repair'],
    takeaway:
      'A little water inside the filter well can be normal. If a pool covers the tub floor, check whether the cycle finished. If Cancel/Drain cleared the pool, the next clue is whether the water stayed gone or returned after someone used the sink.',
    sections: [
      {
        heading: 'Check the lights before touching the controls',
        paragraphs: [
          'If you find water at the bottom of your Whirlpool, take a picture of the display before pressing Cancel. Include the light next to the cycle name, any flashing button and the exact letters or numbers on the screen. Cancel can clear the very clue that explains why the dishes are sitting in water.',
          'On models covered by Whirlpool cycle guide W11538005 Rev B, the Clean light indicates a finished cycle. A flashing Start light can mean someone opened the door or the power went out. Imagine opening the machine to add a glass, closing it and coming back to find a quiet kitchen. The wash may still be waiting for you to resume it. On top-control models covered by that guide, closing the door more than four seconds after selecting Start can leave the cycle paused.',
          'If the water is near the door opening, leaking onto the floor or backing up from the sink, skip the controls and stop using the dishwasher. Keep clear of wet electrical connections. Do not reach through cloudy water, open a running machine to watch it drain or run another wash to reproduce a fault.',
        ],
        links: [
          { label: 'What to do if water has reached the floor', href: '/blog/dishwasher-leaking/' },
        ],
      },
      {
        heading: 'Where the water sits matters more than how much you can scoop out',
        paragraphs: [
          'Once the dishwasher has stopped and cooled, look at the flat floor around the filter. Whirlpool shows a small amount of water partway up the recessed filter area as normal. Picture a cup set into a countertop. Water inside the cup can sit well below a dry counter. In the dishwasher, that counter is the flat surface under the lower rack.',
          'You may only notice the water during routine filter cleaning. Leave the filter in place if there is standing water across the tub, broken glass or any uncertainty about access. A photograph from the door showing the edge of the pool relative to the filter is more useful than an estimate in cups.',
        ],
        table: {
          caption: 'Match the last cycle to the next useful check',
          headings: ['What you saw', 'Key detail', 'Next step'],
          rows: [
            [
              'Water confined to the well',
              'The surrounding tub floor is clear',
              'Compare with the filter illustration for your model',
            ],
            [
              'Water in the tub and Start flashing',
              'Someone opened the door or power was interrupted',
              'Look up the resume instructions before canceling',
            ],
            [
              'A pool after Clean lit up',
              'Cancel/Drain cleared it',
              'Report the difference between automatic and manual draining',
            ],
            [
              'The pool stayed put',
              'The disposal was just replaced',
              'Ask the installer to check the dishwasher inlet',
            ],
            [
              'The tub was clear, then filled again',
              'The sink drained slowly in between',
              'Ask about the shared kitchen drain',
            ],
          ],
        },
      },
      {
        heading: 'Does Cancel/Drain take one press or a three-second hold?',
        paragraphs: [
          'Whirlpool publishes both sequences. Look up the full model number from the paperwork or an accessible label and find the control guide that came with that dishwasher. The document codes below identify two sets of instructions. Your appliance has its own model number.',
          'In Whirlpool guide W11772511 Rev A, page 2, the cancellation procedure uses a press of Cancel/Drain followed by closing the door. The indicator comes on. The guide allows two minutes for draining if needed and says the light goes out after three minutes. A lit button at the two-minute mark alone is a poor reason to press it again.',
          'In guide W11538005 Rev B, page 3, the sequence is different. The door closes first and Cancel/Drain takes a three-second hold. A quick tap can give the impression that the dishwasher ignored the command. This guide also describes a two-minute drain when needed.',
          'Use only the procedure in your own manual, and only if the machine is safe to operate and you intend to end the wash. Let the drain finish with the door closed. If you already tried it, use that result. There is no need to try both sequences or keep restarting the pump.',
        ],
      },
      {
        heading: 'When the tub empties only on Cancel',
        paragraphs: [
          'Suppose you saw the Clean light, found water across the floor of the tub and used the matching Cancel/Drain command. The pool disappeared and the floor stayed clear overnight. Water could travel through the drain path at least once. That leaves an important question for service. Did the original cycle reach its final drain, and how much water moved then?',
          'Write down whether it happened on Normal, Heavy or another cycle. If it only happens after a heated wash and drains once the machine cools, include the wait between those events. A technician may need that timing to see what you saw. Avoid a test wash just to compare temperatures.',
          'If the water level barely dropped, say so even if you heard a familiar hum. Sound alone cannot establish how much water left. Buying a pump or a control board based on the sound can leave you with exactly the same pool.',
        ],
      },
      {
        heading: 'The first load after a garbage disposal replacement',
        paragraphs: [
          'A new disposal has a separate inlet where the dishwasher hose connects. A knockout plug can block that inlet while the kitchen sink still drains normally. If the last successful wash was before the new disposal went in, call the installer first and ask whether they opened the dishwasher inlet and checked the hose routing.',
          'If the tub actually emptied and water reappeared after you drained a sink full of dishes, describe that sequence instead. An installer or plumber can check the shared drain, the hose loop and the air gap where fitted. Mention any water you saw spilling out of the small air-gap fitting beside the faucet. Leave the hoses and disposal connected. Never put a hand into the disposal or pour drain cleaner into the dishwasher.',
        ],
        links: [
          {
            label: 'Other ways to tell standing water from backflow',
            href: '/blog/dishwasher-not-draining/',
          },
        ],
      },
      {
        heading: 'What to tell a repair technician',
        paragraphs: [
          'A useful first message might read, “Our built-in Whirlpool finished Normal with Clean on. Water covered the filter screen. Cancel/Drain cleared it after the machine cooled. The sink drains normally and we have had no recent plumbing work.” Include the model, a photo of any code and whether a previous repair changed the symptom.',
          'For a home visit from 5VA, check your Pennsylvania ZIP code and call to confirm the model and access. If a pump was already replaced, have the previous work order handy. Tell the technician whether the tub ever drained successfully after that repair. That detail helps distinguish a problem that never went away from one that came back later.',
        ],
        links: [
          { label: 'Discuss in-home dishwasher repair', href: '/services/dishwasher-repair/' },
          { label: 'Check the Pennsylvania service ZIP list', href: '/service-areas/' },
          {
            label: 'Compare a dishwasher repair estimate with replacement',
            href: '/blog/dishwasher-repair-cost/',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I press Cancel/Drain to finish a paused wash?',
        a: 'Cancel ends the program. To finish the dishes, follow the Start/Resume directions for your model if the interruption was harmless and the dishwasher is safe to use. A successful drain alone does not mean the dishes finished washing.',
      },
      {
        q: 'Why did the Lock light flash when I pressed Cancel?',
        a: 'On models covered by guide W11538005 Rev B, three flashes of the lock indicator after a button press can mean Control Lock is on. Check your control guide for the correct unlock button. Whirlpool uses different buttons across models.',
      },
      {
        q: 'What if I found water the next morning and never saw the end of the cycle?',
        a: 'Report the time you found it and whether the sink or disposal was used overnight. If you never saw the tub empty, keep that detail open. A morning photo alone cannot tell whether the water stayed in the tub or came back.',
      },
    ],
    sources: [
      {
        title: 'Whirlpool Manuals & Literature — find the cycle guide for your model',
        url: 'https://www.whirlpool.com/services/manuals.html',
      },
      {
        title: 'Whirlpool cycle guide W11772511 Rev A, page 2 — Cancel/Drain light and timing',
        url: 'https://www.whirlpool.com/content/dam/global/documents/202504/cycle-guide-w11772511-reva.pdf#page=2',
      },
      {
        title:
          'Whirlpool cycle guide W11538005 Rev B, pages 2–3 — Control Lock, Start and Cancel/Drain',
        url: 'https://www.whirlpool.com/content/dam/global/documents/202603/cycle-guide-w11538005-revb.pdf#page=3',
      },
      {
        title: 'Whirlpool Product Help — water in the filter well and disposal connection',
        url: 'https://producthelp.whirlpool.com/Dishwashers/Dishwasher/Operation/Not_Draining%2F%2FWater_Remains/Not_Draining_-_Water_Remain_at_End_of_Cycle_-_Dishwasher',
      },
      {
        title: 'Whirlpool Product Help — drain routing, air gaps and backflow',
        url: 'https://producthelp.whirlpool.com/Dishwashers/Product_Info/Dishwasher_Product_Assistance/Dishwasher_Not_Draining',
      },
    ],
  },
] satisfies Guide[];
