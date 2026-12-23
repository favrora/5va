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

export const dryerSqueakingGuide: Guide = {
  slug: 'dryer-squeaking',
  title: 'Dryer Squeaking? What the Timing of the Sound Can Tell You',
  category: 'Laundry care',
  description:
    'Compare a brief startup squeak with a repeated chirp, scrape, or squeal after warm-up. Learn safe checks and when to call for dryer repair.',
  publishedOn: '2026-11-22',
  updatedOn: '2026-12-23',
  primaryKeyword: 'dryer squeaking',
  relatedServices: ['dryer-repair'],
  takeaway:
    'A brief startup squeak can be normal on some models. A new squeal that repeats, grows louder as the dryer warms, or becomes a scrape deserves an inspection. Turn the dryer off and keep it off if there is grinding, smoke, a burning smell, unusual heat, or a drum that stops turning.',
  sections: [
    {
      heading: 'Match the squeak to the part of the cycle',
      paragraphs: [
        'Think back to the last load. Did the sound disappear right after the drum started, continue at regular intervals, or only begin several minutes into the cycle? Write down what you remember while it is fresh. A few seconds at startup and a high squeal that starts as the machine warms are different reports, even if both sound like rubber rubbing.',
        'Note whether the noise first appeared after moving the dryer, washing a load with metal fasteners, or changing what sits beside the appliance. If you already have a short recording, keep it with those details. A clip on its own can be misleading because a laundry closet reflects sound and a phone can make a quiet chirp sound much louder.',
      ],
      table: {
        caption: 'Dryer squeak patterns and what to do next',
        headings: ['When you heard it', 'Clue to record', 'Next step'],
        rows: [
          [
            'Only in the first few seconds',
            'Whether it completely fades and the cycle runs normally',
            'Compare with your model’s normal sounds. Arrange service if it persists or gets louder.',
          ],
          [
            'Once per turn or every few seconds',
            'Whether it has happened with different loads',
            'Check the accessible drum once cool. Schedule an assessment if the sound recurs.',
          ],
          [
            'After the dryer warms up',
            'Approximate time from Start to the squeal',
            'Keep it off and share the timing with an appliance technician.',
          ],
          [
            'During one load with metal hardware',
            'Loose items in pockets, the basket, or the accessible drum',
            'Remove only loose objects you can pick up safely with the machine off and cool.',
          ],
          [
            'With grinding, burning odor, or a stalled drum',
            'What changed immediately before you stopped the cycle',
            'Leave the machine off and get help. Seek emergency help from a safe location for smoke or fire.',
          ],
        ],
      },
    },
    {
      anchor: 'example',
      heading: 'Why does the squeak come and go?',
      paragraphs: [
        'Separate three versions of “sometimes.” A short chirp at the first turn, a repeated squeak that disappears when the load shifts, and a squeal that begins well into every warm cycle have different timing. Use an existing phone clip to listen for gaps. A zipper strike often changes rhythm as a garment tumbles. A sound that keeps time with each turn deserves a closer look.',
        'If your last few loads were quiet except for one zippered jacket, examine the garment once the dryer is cool. If the same squeal followed several unrelated loads or became a scrape, stop using the dryer and arrange an inspection. Do not run an empty heated cycle to make a recording.',
      ],
      links: [
        {
          href: '/blog/dryer-not-spinning/',
          label: 'If the drum stopped turning when the sound changed',
        },
      ],
    },
    {
      heading: 'Make a few checks with the dryer off and cool',
      paragraphs: [
        'Look inside the visible drum for loose coins, clips, or other objects. A zipper or buckle can produce a sound that follows the load rather than the machine. If you see something caught in a seal or through a narrow opening, leave it behind for a technician. The edges can be sharp, and forcing a trapped item can tear a seal.',
        'Look for a basket, shelf, or loose item in contact with the cabinet. Clear items away from the outside without shifting the appliance. A new sound after installation is worth reporting even when no contact is visible. If the dryer is stacked or attached to a gas line, leave it in place and tell the service team about the setup.',
        'Skip the temptation to run a test load when the machine has already made a strong or worsening noise. Keep the last cycle setting and its duration in your notes so that a technician can plan an appropriate check without asking you to recreate the problem.',
      ],
    },
    {
      heading: 'Understand what the sound can and cannot identify',
      paragraphs: [
        'Inside a dryer, the drum rotates on supports that vary by model. An assembly may use rollers, glides, or a bearing. A belt and a tension pulley may also be involved in turning the drum. Several of those parts can produce a similar chirp or squeal. A sound that repeats at the same interval is useful history, but a guessed location does not identify the failed part.',
        'A scrape may come from something touching the edge of the drum. A recurring squeal can involve a rotating support or drive component. A noise that appears only after several minutes adds a different clue because the parts have warmed up. A technician can match that pattern to the dryer’s design and inspect the relevant surfaces before quoting work.',
        'Leave appliance panels, wiring, internal belts, and gas connections alone. Spraying lubricant into a dryer can leave residue and obscure the original noise. Share the symptom and model before buying a part so you can decide whether diagnosis or a repair estimate is the next step.',
      ],
    },
    {
      heading: 'Mention any change in heat, drying time, or drum movement',
      paragraphs: [
        'Tell the technician whether the clothes came out warm or cold and how long a familiar load took. A dryer that squeaks and then stops tumbling needs a different assessment from one that tumbles quietly but leaves everything damp. Record any warning code, repeated shutdown, or change in the drum’s movement from that same load.',
        'If you suspect a gas leak, leave the area, avoid switches, and contact your gas utility or emergency services from a safe location. If the cabinet gets unusually hot or you smell burning, leave the dryer off. Those symptoms matter more than identifying the exact pitch or source of the sound.',
      ],
      links: [
        {
          label: 'What to check when a dryer runs but leaves clothes damp',
          href: '/blog/dryer-not-drying/',
        },
        {
          label: 'What to record when a dryer will not start',
          href: '/blog/dryer-wont-start/',
        },
      ],
    },
    {
      heading: 'What a useful sound recording captures',
      paragraphs: [
        'If you already have a recording, send a short section that includes the quiet interval between squeaks. A clip cut down to the loudest second loses the rhythm. Add the cycle, elapsed time and load type in the message. Keep the machine off if there is a warning sign. There is no need to restart it for a recording.',
        'For example, “One chirp every few seconds from the start, still there ten minutes later, drying time unchanged” tells a different story from “Quiet at first, then a continuous squeal as the towels warmed, load still damp at the end.” The second description gives the technician a reason to consider the drying change alongside the sound. Both descriptions are more useful than guessing a part from an online recording.',
      ],
    },
    {
      heading: 'Prepare for a dryer repair visit',
      paragraphs: [
        'A useful description is “electric dryer, a chirp every few seconds after about ten minutes, a regular towel load, heat seemed normal.” Add the model if the label is accessible and mention a stacked installation, a tight closet, or limited access to the front of the dryer. Give your ZIP code or town so the service team can confirm the address.',
        '5VA assesses residential dryers at customers’ homes in the Pennsylvania ZIP codes listed in our service directory. Call or text to confirm your model, coverage, and the diagnostic visit. The initial call is free. Review the proposed work and price after inspection before authorizing a repair.',
      ],
      links: [
        { label: 'Arrange an in-home dryer assessment', href: '/services/dryer-repair/' },
        { label: 'Compare what a dryer repair quote covers', href: '/blog/dryer-repair-cost/' },
        { label: 'Check 5VA’s home-visit area', href: '/service-areas/' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is a dryer squeak at startup normal?',
      a: 'On some models, a short squeak that fades within a few seconds can be normal. A new squeak that lasts, repeats throughout the cycle, or starts after warm-up calls for a closer look.',
    },
    {
      q: 'Does the squeak mean the dryer belt is bad?',
      a: 'The belt is one possible source. A pulley, drum support, or trapped item can make a similar sound. Use the timing and model to guide an inspection rather than ordering a belt based on the noise alone.',
    },
    {
      q: 'Can I keep drying one more load if the drum still turns?',
      a: 'Stop if the dryer grinds, squeals persistently, runs unusually hot, or has a burning odor. Record what happened on the last load and get the dryer checked before continuing to use it.',
    },
  ],
  sources: [
    {
      title: 'GE Appliances: normal and abnormal dryer noises',
      url: 'https://products.geappliances.com/appliance/gea-support-search-content?contentId=17411',
    },
    {
      title: 'Whirlpool Product Help: dryer squeaking and squealing',
      url: 'https://producthelp.whirlpool.com/Laundry/Dryers/Dryer/Noise/Squealing_or_Squeaking_Sound_-_Dryer',
    },
    {
      title: 'GE Appliances Factory Service: possible causes of a squeaking dryer',
      url: 'https://repair.geappliances.com/resources/faq/article/why-is-my-dryer-squeaking',
    },
  ],
};
