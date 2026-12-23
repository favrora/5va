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

const detectorRecall =
  'https://www.cpsc.gov/Recalls/2022/Electrolux-Recalls-Frigidaire-and-Electrolux-Refrigerators-Due-to-Choking-Hazard-from-Ice-Maker';
const bucketRecall =
  'https://www.cpsc.gov/Recalls/2024/Electrolux-Group-Recalls-Frigidaire-Side-by-Side-Refrigerators-with-Slim-Ice-Buckets-Due-to-Choking-and-Laceration-Hazards';

export const frigidaireIceGuide = [
  {
    slug: 'frigidaire-refrigerator-ice-maker-not-working',
    title: 'Frigidaire Refrigerator Ice Maker Not Working? Check the Model and Bin',
    category: 'Kitchen care',
    description:
      'Check two Frigidaire ice maker recalls, identify which bin supplies the door, and tell a first-day delay from a water flow or dispensing problem.',
    publishedOn: '2026-12-23',
    primaryKeyword: 'frigidaire refrigerator ice maker not working',
    relatedServices: ['ice-maker-repair', 'refrigerator-repair'],
    takeaway:
      'Check your model and serial number against the two recall notices below before using the ice maker. Once you’ve ruled those out, look for fresh ice in the bin that feeds the dispenser. Fresh cubes there point to a dispensing problem. An empty bin calls for a different check.',
    sections: [
      {
        heading: 'First, check two Frigidaire ice maker recalls',
        paragraphs: [
          'Find the label inside the refrigerator compartment and copy the complete model and serial numbers. A photo helps you compare similar letters and numbers. The examples below cover only part of each list. Use the official notices to check your refrigerator, even if it still makes ice.',
          'The June 2022 recall covers certain refrigerators including Frigidaire FRSS2323AS, PRMC2285AF and FFHI1835VS. A piece of the ice level detector arm can fall into the bucket and create a choking hazard. Match the serial range for your exact model. If yours is covered, stop using the ice maker immediately, empty the bucket and contact Electrolux to arrange a free ice maker replacement.',
          'The February 2024 recall concerns certain Frigidaire side-by-side models with slim ice buckets, including FGSS2635TF and LFSC2324VF. A broken component can put plastic fragments in the ice, with a risk of choking or cuts. Check the serial number through the manufacturer link in the notice. If affected, stop using the ice maker immediately and contact Electrolux for the free replacement bucket component.',
          'If you find fragments, see broken plastic or can’t rule out a match, stop using the ice maker and don’t consume the ice. Ask Electrolux to verify the unit before continuing. The two recalls have different remedies.',
        ],
        links: [
          { label: 'Check the 2022 CPSC model and serial ranges', href: detectorRecall },
          { label: 'Check the 2024 CPSC slim ice bucket notice', href: bucketRecall },
        ],
      },
      {
        heading: 'Which ice bin feeds the door?',
        paragraphs: [
          'On some Frigidaire French-door refrigerators, an upper ice maker in the fresh food compartment supplies the door dispenser. A second ice maker drops cubes into a bin in the freezer drawer. The lower bin can be full while the door has no ice to dispense. Check the diagram for your model before drawing a conclusion from either bin.',
          'Look for what changed since the last time someone took ice. Old cubes can sit in a bin for days. If the level rose again after normal use, the machine produced at least some new ice. If you can’t see the bin easily, record that you’re unsure. Leave the mechanism and any stuck bucket in place.',
        ],
        table: {
          caption: 'Match the last change you noticed to the next check',
          headings: ['What changed', 'What it narrows down', 'What to check next'],
          rows: [
            [
              'Fresh ice in the upper bin, none from the door',
              'Ice production has occurred',
              'Look at the dispenser lock, ice selection and door closure',
            ],
            [
              'Lower bin refills, upper bin stays empty',
              'The two ice makers are behaving differently',
              'Find the upper ice maker setting in the model manual',
            ],
            [
              'Door dispenses ice, freezer drawer bin stays empty',
              'The dispenser can work independently of the second bin',
              'Confirm the freezer has its own ice maker and find its separate control',
            ],
            [
              'Ice production and water flow both slowed',
              'A shared water supply issue is possible',
              'Compare the timing with a filter change or recent installation',
            ],
            [
              'No new ice and frozen food is softening',
              'Cooling may be affected too',
              'Address food safety and freezer temperature first',
            ],
          ],
        },
        links: [
          {
            label: 'If food is softening, check freezer and food safety guidance',
            href: '/blog/freezer-not-freezing/',
          },
        ],
      },
      {
        heading: 'Read the words beside the light',
        paragraphs: [
          'An illuminated button can mean opposite things on different Frigidaire panels. In the French-door guide linked below, the light above “Ice Off” means the upper ice maker is disabled. Frigidaire’s new-installation instructions also describe panels with an “Ice Maker” light that comes on when production is enabled. Read the label before changing anything.',
          'A separate freezer ice maker may use a switch or a wire arm. Use the instructions for the compartment you’re checking. Don’t bend the arm, reach into the mechanism or try a button combination from another refrigerator.',
          'If fresh cubes are present, look at the dispenser’s control lock and confirm the doors close completely. On equipped models, a locked display can block both water and ice. If you hear the dispenser motor but nothing comes out, release the paddle. Leave any ice stuck around the moving parts alone.',
        ],
      },
      {
        heading: 'How long should the first batch take?',
        paragraphs: [
          'After installation, note when the refrigerator first had both power and a connected water supply. Frigidaire advises allowing about 24 hours for temperatures to stabilize. Air in a new line can also leave the first two or three cycles empty. Follow your model’s directions for priming the water system and discarding the first batches.',
          'A few cubes the next morning and a bin that never gets its first cube are different outcomes. One Frigidaire French-door manual allows about three days for the freezer bin to fill completely. Your model and household use affect that timing. If the unit was installed within the last 30 days and still produces no ice after setup, Frigidaire directs owners to the installer first.',
        ],
      },
      {
        heading: 'Did the problem start after a filter change?',
        paragraphs: [
          'Compare water flow before and after the change. If a glass took noticeably longer to fill right afterward, check the filter number on the package against your manual. Review the seating and flushing instructions for that cartridge. A filter reminder cleared on the display tells you little about how water is moving.',
          'If the door still delivers water normally, say so. Water reaching the dispenser doesn’t establish that it reached the ice tray. Leave the refrigerator in place and avoid disconnecting tubing. With an active leak, stop using the affected feature and arrange help instead of continuing to dispense water.',
        ],
        links: [
          {
            label: 'Compare filter compatibility, seating and flushing steps',
            href: '/blog/fridge-water-filter-replacement/',
          },
        ],
      },
      {
        heading: 'What to report if the bin stays empty',
        paragraphs: [
          'Compare these two descriptions. “The freezer drawer filled overnight, but the upper bin stayed empty. The water dispenser works.” That points the technician toward the upper ice maker. “The upper bin has fresh cubes, but pressing the paddle makes a noise and nothing comes through.” That puts the dispensing path first.',
          'For a non-recall issue, include the model, which bin last refilled, the last time you got ice and any filter or installation change. Keep your serial number handy for the manufacturer’s recall check. If the refrigerator has also stopped cooling, mention that before the ice problem.',
          'For a household refrigerator in a listed Pennsylvania ZIP code, call or text 5VA with the model and symptoms. Confirm that the model is suitable for a home visit and ask about any diagnostic charge before booking. Electrolux handles the recall remedies described above.',
        ],
        links: [
          {
            label: 'See what to send for an ice maker repair visit',
            href: '/services/ice-maker-repair/',
          },
          { label: 'Check whether 5VA visits your ZIP code', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a working water dispenser rule out a filter problem?',
        a: 'No. Compare the flow with what you had before the ice slowed down. A change right after a filter replacement is a useful clue. Normal water flow at the door still leaves the ice maker’s fill path unverified.',
      },
      {
        q: 'Should I reset my Frigidaire ice maker if the display is lit?',
        a: 'Read the exact control label first. An “Ice Off” indicator and an “Ice Maker” indicator can have different meanings. Check the model manual and recall status before changing any setting.',
      },
      {
        q: 'My fridge is making ice again. Do I still need to check the recall?',
        a: 'Yes. The recalled components can put fragments into the ice even if cubes are being made. Use the model and serial number to check eligibility and follow the applicable notice.',
      },
    ],
    sources: [
      {
        title: 'US Consumer Product Safety Commission, June 2022 ice level detector recall',
        url: detectorRecall,
      },
      {
        title: 'US Consumer Product Safety Commission, February 2024 slim ice bucket recall',
        url: bucketRecall,
      },
      {
        title: 'Frigidaire, no ice and troubleshooting after installation',
        url: 'https://owner.frigidaire.com/support-articles/article/1898308-refrigerators-no-ice',
      },
      {
        title: 'Frigidaire, first ice production and priming the water supply',
        url: 'https://owner.frigidaire.com/support-articles/article/1853032-my-refrigerator-was-just-installed-and-the-ice-maker-is-not-working-how-do-i-fix-it-',
      },
      {
        title: 'Frigidaire, when ice will not dispense through the door',
        url: 'https://owner.frigidaire.com/support-articles/article/1853038-what-should-i-do-if-the-dispenser-on-my-refrigerator-is-not-dispensing-ice-',
      },
      {
        title:
          'Frigidaire French-door use and care guide, controls and ice makers on pages 19 and 22–24',
        url: 'https://frigidaire.bynder.com/m/7d41e41f0b4ad6de/original/242134904en-pdf.pdf#page=19',
      },
      {
        title: 'Frigidaire three-door installation guide, freezer ice maker switch',
        url: 'https://frigidaire.bynder.com/asset/f0c2a1a2-90ca-4d8c-b581-c29036def49e/A22782801-pdf.pdf',
      },
    ],
  },
] satisfies Guide[];
