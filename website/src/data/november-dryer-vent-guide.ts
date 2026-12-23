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

export const novemberDryerVentGuide: Guide = {
  slug: 'how-to-clean-dryer-vent',
  title: 'How to Clean a Dryer Vent Safely and Know When to Call a Pro',
  category: 'Laundry care',
  description:
    'Learn what you can safely clear at the lint screen and a ground-level vent hood, when the duct needs professional cleaning, and when to seek dryer repair.',
  publishedOn: '2026-11-22',
  updatedOn: '2026-12-23',
  primaryKeyword: 'how to clean dryer vent',
  relatedServices: ['dryer-repair'],
  takeaway:
    'With the dryer off and cool, clean the removable lint screen and clear loose lint from the accessible face of a ground-level vent hood. The duct between them needs a separate check. If reaching it involves moving an appliance, disconnecting anything, or climbing, arrange professional vent service.',
  sections: [
    {
      heading: 'Start by identifying what needs to be cleaned',
      paragraphs: [
        'A vented dryer has a lint screen that you remove during normal use, an exhaust path that carries moist air out of the building, and a hood at the outside end of that path. Emptying the screen helps keep lint out of the exhaust. Wiping the outside hood removes what you can see at the outlet. Neither tells you whether the duct is clear through a wall, an elbow, or another floor.',
        'Check your manual or accessible model label if you are unsure whether the machine vents outside. Some condenser and heat-pump dryers collect moisture and use filters with their own maintenance schedule. A ventless dryer has no outdoor flap to clean. Find the instructions for its filters and condensate tank, if equipped, even if there is an old dryer hood on the house.',
      ],
      table: {
        caption: 'Match the location of buildup to the safe next step',
        headings: ['What you can see', 'What you can do', 'When to hand it off'],
        rows: [
          [
            'Lint on the removable screen',
            'Lift it out as directed and roll the loose lint off.',
            'Replace or have the screen checked if it is torn, warped, or no longer seats firmly.',
          ],
          [
            'Loose lint on the face of a ground-level outlet',
            'With the dryer off and cool, clear what you can reach from a stable surface.',
            'Leave stuck flaps, damaged covers, nests, and lint deeper inside the duct to a professional.',
          ],
          [
            'Exhaust duct behind the appliance or inside a wall',
            'Note visible damage or a sharp bend without moving anything.',
            'Arrange duct inspection or cleaning if a restriction is suspected.',
          ],
          [
            'Long dry times after the duct has been checked',
            'Record the cycle, load size, heat, and any warning.',
            'Ask an appliance technician to assess the dryer itself.',
          ],
        ],
      },
    },
    {
      anchor: 'example',
      heading: 'What did the last vent cleaning actually cover?',
      paragraphs: [
        'Read the service note before booking another visit. A line about cleaning the hood describes one end of the route. A line about a new connector describes the other. Neither tells you whether the concealed section was reached. Ask for the entry point, the exit point and any stretch the technician could not inspect.',
        'A useful follow-up is whether the outlet was checked with the dryer back in its usual position. A tight closet can change the shape of the connector when the machine goes back. If a Flow Sense warning persists, leave the appliance off and share the original work order with the person investigating it.',
      ],
      links: [{ href: '/blog/lg-dryer-d80-code/', label: 'When an LG dryer still shows d80' }],
    },
    {
      heading: 'Clean the lint screen and check the outside outlet',
      paragraphs: [
        'Turn the dryer off and let it cool. Take out the screen using the normal handle and lift the lint off the screen. Check it between loads. If laundry products leave a film on the mesh, follow the wash and drying instructions in your model manual. Let a washed screen dry completely and put it back the way the manual shows. Keep the dryer off if the screen does not fit securely.',
        'Outside, stand on level ground and look for loose lint, leaves, or plants covering the hood. If you can reach the face without leaning or climbing, gently clear only the loose material on the outside. Skip this step if you cannot identify the hood, there is a nest, or the cover is damaged. Leave the flap and hardware installed. Forcing a flap or putting a brush through it can damage the hood without clearing the run.',
        'If you previously saw that the flap stayed closed during an ordinary cycle or noticed a repeated vent warning, write it down. Keep the dryer off instead of starting a cycle to see whether airflow is better. Any smoke, unexpected burning smell, or unusual heat takes priority over cleaning. Follow the safety steps for that symptom first.',
      ],
      links: [
        {
          label: 'Safety steps when a dryer smells like burning',
          href: '/blog/dryer-smells-like-burning/',
        },
      ],
    },
    {
      heading: 'Ask the vent professional to check the entire run',
      paragraphs: [
        'A short, straight connection on an outside wall and a long duct through a ceiling need different access and tools. If you rent or share exterior access, ask the property manager who handles the duct and where it ends. A roof outlet, concealed duct, or connection behind a stacked machine is a good reason to call a vent professional. Leave gas lines, power connections, and appliance panels in place.',
        'Ask the professional which sections they can reach, whether the outlet and flap will be checked, and how they verify airflow afterward. A crushed connector, disconnected section, or damaged hood can need correction rather than simply brushing out lint. Share your model’s warning and how long the dryer has been taking to dry a familiar load. Manufacturer guidance on cleaning frequency depends on the installation and how heavily you use the dryer.',
      ],
    },
    {
      heading: 'When the dryer itself needs an assessment',
      paragraphs: [
        'If the exhaust path checks out and towels are still damp, record whether the drum tumbles, whether the heat changed, and what the controls display. A sensor cycle that ends early, a drum that stalls, and a cycle with no heat each give an appliance technician a different starting point. Report what happened on the last ordinary load and mention any duct work already completed.',
        '5VA assesses and repairs household dryers at customers’ homes. For building duct cleaning or vent installation, contact a vent specialist. For an appliance assessment, call or text to confirm coverage in the Pennsylvania ZIP codes listed in our service directory.',
      ],
      links: [
        { label: 'What to record when clothes stay damp', href: '/blog/dryer-not-drying/' },
        {
          label: 'Compare causes when a dryer has no heat',
          href: '/blog/dryer-not-heating-philadelphia/',
        },
        {
          label: 'If a Samsung dryer stayed cold or displayed a vent code',
          href: '/blog/samsung-dryer-not-heating/',
        },
        { label: 'Arrange an in-home dryer assessment', href: '/services/dryer-repair/' },
        { label: 'Check the home-visit ZIP codes', href: '/service-areas/' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is emptying the lint screen the same as cleaning the dryer vent?',
      a: 'No. The lint screen catches debris at the dryer. The exhaust duct runs from the appliance to the exterior on a vented installation. Both need attention.',
    },
    {
      q: 'Can I use the dryer while a vent warning keeps coming back?',
      a: 'Keep it off until the exhaust path has been checked. Record the exact message. Smoke, a burning smell, or unusual heat calls for a different response than routine upkeep.',
    },
    {
      q: 'Who should I call if the vent exits on the roof?',
      a: 'Ask the owner or property manager to arrange a professional duct inspection from safe access points. Avoid ladders and roof work for a visual check.',
    },
  ],
  sources: [
    {
      title: 'U.S. Fire Administration: clothes dryer fire safety',
      url: 'https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf',
    },
    {
      title: 'Whirlpool Product Help: lint screens, exhaust hoods, and vent paths',
      url: 'https://producthelp.whirlpool.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/How_to_Check_Venting',
    },
    {
      title: 'Whirlpool Product Help: what a Check Vent warning means',
      url: 'https://producthelp.whirlpool.com/Laundry/Dryers/Product_Info/Dryer_Product_Assistance/Check_Vent_Light_on_Dryer',
    },
  ],
};
