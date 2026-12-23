import type { JournalArticle } from './journal.ts';
type LaundryGuide = Omit<
  JournalArticle,
  'seoTitle' | 'wordCount' | 'readTime' | 'icon' | 'group' | 'image' | 'imageAlt'
>;

export const lgLaundryGuides: LaundryGuide[] = [
  {
    slug: 'lg-dryer-d80-code',
    title: 'LG Dryer d80 Code After Cleaning the Vent? What to Check Next',
    primaryKeyword: 'lg dryer d80 code',
    category: 'Laundry care',
    relatedServices: ['dryer-repair'],
    publishedOn: '2026-12-23',
    description:
      'LG dryer still showing d80? Trace what was actually cleaned, separate the lint reminder from a Flow Sense warning and decide who should check the exhaust.',
    takeaway:
      'On a vented LG dryer, d80 means Flow Sense detected restricted exhaust airflow. Pause use. A clean lint screen leaves several feet of the air path unaccounted for. Find out which sections were checked before you restart the dryer or pay for a second cleaning.',
    sections: [
      {
        heading: 'What d80 tells you, even when the clothes are dry',
        paragraphs: [
          'A load of shirts came out dry, the machine played its usual tune, and d80 appeared on the display. The shirts tell you what happened to one load. The warning concerns how easily warm, moist air could get out of the house. Treat the warning seriously even if the cycle finished.',
          'If there is smoke or fire, get everyone out and call 911 from outside. If you suspect a gas leak, leave immediately without using switches or a phone indoors. Call 911 or the gas utility from a safe location. For a burning smell or unusual heat, stop the dryer if safe, leave it off and get help. Do not start another load to see whether the smell returns.',
          'With no immediate danger, save the exact display and the model from your records. LG groups several messages under exhaust restrictions. The digits alone cannot tell you where an obstruction sits, how much lint is present or which part to buy.',
        ],
        table: {
          caption: 'Three displays that lead to different actions',
          headings: ['Display', 'What it refers to', 'Next step'],
          rows: [
            [
              'Check Filter at startup',
              'A routine lint reminder on many LG dryers',
              'Follow the lint screen instructions for your model before each load.',
            ],
            [
              'd80, d90, d95 or a Flow Sense warning',
              'Airflow through a vented dryer and its exhaust path',
              'Leave drying on hold while the cause is checked.',
            ],
            [
              'dE',
              'A door issue on applicable LG models',
              'Check the exact letters and look up the door instructions. A duct cleaning will not address a door warning.',
            ],
          ],
        },
        links: [
          { href: '/blog/dryer-smells-like-burning/', label: 'What to do about a burning smell' },
        ],
      },
      {
        heading: 'Follow the air from the laundry room to the outside',
        paragraphs: [
          'The removable screen inside the dryer catches lint. Behind the machine, a short connector usually leads into a wall. A separate duct may turn through a ceiling or cross a basement before ending at a hood outside. Someone can clean the first or last of these and never see the bend behind the appliance.',
          'With the machine off and cool, clean the accessible lint screen according to the owner’s manual. From a normal standing position, look for a flattened connector if it is visible. Outside, see whether the correct outlet is visibly covered by leaves, snow or debris from a safe spot on the ground. A closed flap on an idle dryer tells you very little.',
          'Leave the dryer, gas line, panels and duct connections in place. Avoid climbing to a roof outlet, reaching into a duct or operating the machine with the hose disconnected. If a stacked pair fills the closet, “connector out of sight” is a useful detail to give the person coming out.',
        ],
        links: [
          {
            href: '/blog/how-to-clean-dryer-vent/',
            label: 'Which vent maintenance needs a professional?',
          },
        ],
      },
      {
        heading: 'If d80 came back after a vent cleaning',
        paragraphs: [
          'Look at the receipt before making another appointment. “Cleaned dryer vent” could mean the exterior hood was cleared, the fixed duct was brushed, or the full route was checked with the dryer back in its normal position. Those jobs answer different questions.',
          'Imagine a dryer that sat in the middle of the laundry room during the cleaning. Once it went back into a shallow closet, the short connector had to fit into the space behind it again. A clear wall duct and a restricted connection can coexist. Ask whether the final check included that connection with the machine in place.',
          'LG notes that a Flow Sense indication may persist after a restriction has been corrected. Follow the instructions for the exact model once a qualified person has confirmed a safe exhaust path. Do not run repeated heated cycles to force a warning off. If it returns, report both the warning and the findings from the visit.',
        ],
        questions: [
          'Did the work cover the connector, the entire fixed duct and the outside hood?',
          'Was any crushed section, loose connection or damaged hood found?',
          'How was airflow verified after the machine was put back?',
          'Which sections could the person doing the work actually reach?',
        ],
      },
      {
        heading: 'New dryer, same warning in the same laundry room',
        paragraphs: [
          'If the previous dryer also took longer to dry towels, give the installer that history. Both machines used the same building exhaust. Ask the installer to compare the route, connector, number of bends and termination with the installation manual for the new model. A long straight run and a short route with several elbows can have different installation limits.',
          'If the trouble began immediately after flooring or cabinet work, explain which appliance was moved and when. If d80 first appeared during installation, save the installation test result for the installer. Test controls vary by model, so avoid trying a button combination for a different panel.',
          'In a condo, the duct may cross space you cannot enter. Ask management who maintains the section beyond the unit and whether the outlet is on a roof or a side wall. Find out who can grant access before paying someone to inspect only the laundry closet.',
        ],
      },
      {
        heading: 'Vent specialist, installer or appliance technician?',
        paragraphs: [
          'When the fixed duct or outside outlet has not been checked, start with the person responsible for that route. For a new installation, involve the installer. For a rental, report the warning to the property manager and ask who may authorize work.',
          'If the full exhaust path has been verified and the dryer still reports d80, an appliance assessment is a reasonable next step. Include the model, gas or electric configuration, where the outlet terminates, what the vent specialist found and when the code appeared. A note such as “d80 at the end of two earlier loads, connector and wall duct checked yesterday, roof outlet inaccessible” identifies the remaining uncertainty.',
          'For a household dryer in the Philadelphia suburbs, confirm the home’s ZIP and the scope of the visit with 5VA. An appliance assessment does not establish that a roof outlet or concealed building duct will be serviced. Discuss the diagnostic charge before booking.',
        ],
        links: [
          { label: 'Home dryer repair and visit details', href: '/services/dryer-repair/' },
          { label: 'Check whether your ZIP is covered', href: '/service-areas/#coverage' },
        ],
      },
      {
        heading: 'When the code and the drying problem part ways',
        paragraphs: [
          'Once the exhaust has been addressed and the machine cleared for use, a remaining drying complaint needs its own description. A cycle that ends early with one damp item in a mixed load is different from a full heated cycle that leaves every towel wet. A washer that recently stopped spinning can also change how much water reaches the dryer.',
          'Use the last completed load you remember. Record whether everything felt cold, whether seams alone stayed damp, and whether the washer left water in the drum. Those details will help narrow the next question without asking you to repeat an unsafe cycle.',
        ],
        links: [
          { href: '/blog/dryer-not-drying/', label: 'Compare damp seams with a whole wet load' },
          {
            href: '/blog/dryer-not-heating-philadelphia/',
            label: 'When the dryer tumbles without heat',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Does d80 mean my duct is exactly 80 percent full of lint?',
        a: 'No. It is an airflow warning. A crushed connector or restrictive installation can trigger a warning even if very little lint is recovered.',
      },
      {
        q: 'Should I reset Flow Sense to get through one more load?',
        a: 'Leave the dryer off while a possible restriction is unresolved. Clearing a message cannot clear the exhaust.',
      },
      {
        q: 'What if my LG dryer has no outside vent?',
        a: 'Check the model and the exact display. This guide covers vented dryers. A ventless heat pump or condensing model has different maintenance and diagnostic instructions.',
      },
    ],
    sources: [
      {
        title: 'LG USA · Dryer error codes and Flow Sense',
        url: 'https://www.lg.com/us/support/help-library/lg-dryer-error-code-list-CT10000011-20152310891742',
      },
      {
        title: 'LG · Understanding a d80 notification after a restriction is cleared',
        url: 'https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT20098071-20151229836375/',
      },
      {
        title: 'US Fire Administration · Clothes dryer fire safety',
        url: 'https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf',
      },
    ],
  },
  {
    slug: 'lg-washer-oe-code',
    title: 'LG Washer OE Code With Water in the Drum or Wet Clothes',
    primaryKeyword: 'lg washer oe code',
    description:
      'Your LG washer stopped with OE or 0E. Compare front- and top-load drain checks, a locked door, a laundry sink backup and water that returns after draining.',
    category: 'Laundry care',
    relatedServices: ['washer-repair'],
    publishedOn: '2026-12-23',
    takeaway:
      'OE on an LG washer means the machine had trouble draining. Look for standing water in the drum and any overflow at the household drain. Keep a locked door closed. A front-load pump filter procedure may be wrong for a top loader.',
    sections: [
      {
        heading: 'Before opening anything, find the water',
        paragraphs: [
          'On a segmented display, the O in OE can look like a zero. Save a photo if doing so is safe. If the code is actually UE or Ub, LG is pointing you toward load balance. If it is OE, start with where the water went, even when the washer stopped on the spin part of the cycle.',
          'If water is on the floor near electrical equipment, keep clear. Do not wade in, touch the controls or reach for a plug. For an active overflow, keep people away and arrange immediate building or plumbing help. Do not restart a machine that is leaking.',
          'With a dry floor and a stopped washer, use what you can see through the glass or what you noticed when the lid unlocked normally. Heavy wet towels alone cannot tell you whether water remains below them. If the lid stays locked and you cannot see inside, leave the water level unknown.',
        ],
        table: {
          caption: 'What the water location changes',
          headings: ['What you see', 'First question', 'What to do'],
          rows: [
            [
              'Water against the door glass',
              'Was this a hot wash?',
              'Keep the door and filter cap closed. Identify the model and allow hot water to cool.',
            ],
            [
              'Wet laundry with no visible pool',
              'Did the washer ever reach a fast spin?',
              'Save the exact code. Check the selected spin option and the last point the cycle reached.',
            ],
            [
              'An overflowing laundry sink or wall drain',
              'Did the level rise as the washer emptied?',
              'Stop using the washer and have the receiving drain checked before another discharge.',
            ],
            [
              'An empty tub that filled again later',
              'When did the water reappear?',
              'Record both times and arrange service. A pump replacement is premature.',
            ],
          ],
        },
        links: [
          { href: '/blog/lg-washer-ue-code/', label: 'If the display says UE or Ub instead' },
        ],
      },
      {
        heading: 'Front loader or top loader? Start with the right instructions',
        paragraphs: [
          'LG publishes separate OE procedures. On many front loaders a small lower service door gives access to a residual water hose and a pump filter. The small hose is there to manage water before the filter is removed. Unscrewing the large cap first can release the contents of the machine onto the floor.',
          'If your exact manual identifies an owner-accessible filter, read the entire drain and reassembly procedure before beginning. The washer must be off and safely disconnected from power, the water cool and the work area dry. Make sure you can contain the water. If you cannot safely meet those conditions, leave the cap closed and ask for help.',
          'For a top loader, begin with the top-load instructions for that model. A front-loader video showing a small hatch at floor level is a poor match for a washer without one. Do not remove a cabinet panel to find a filter. LG describes different controls for machines with and without a separate Spin Only option.',
          'For a stacked laundry center, identify the washer controls as well as the complete unit. Tell the person coming out whether a dryer sits above it, whether the closet doors limit access and whether a drain pan covers the lower edge. Leave the stack in place.',
        ],
      },
      {
        heading: 'What changed just before the first OE code?',
        paragraphs: [
          'Picture two machines that stopped with a blanket still soaking wet. One was reinstalled after a flooring job yesterday. The other has worked in the same spot for years, but the laundry sink has been slow for a week. The code is the same. The first call may be different.',
          'For a recent move, ask the installer to check the hose route against the model’s installation diagram. A hose may be pinched behind the machine, or its height and placement at the wall may need correction. Photograph only what is already visible from a dry, accessible position. Avoid pulling out the washer or lifting the hose free.',
          'For the slow sink, explain whether water rose there when the washer discharged. A building drain can accept a small trickle yet back up during a larger discharge. Let the property manager or plumber assess an overflow. A successful sink repair still leaves a separate question if OE returns.',
        ],
        links: [
          {
            href: '/blog/washer-leaking-water-philadelphia/',
            label: 'Distinguish a drain overflow from a washer leak',
          },
        ],
      },
      {
        heading: 'The filter is clean but the washer still shows OE',
        paragraphs: [
          'Make a short timeline from what already happened. If the water left through a small emergency drain hose, the washer was emptied by hand. That tells you nothing about whether the pump moved water through the normal discharge hose. Include the word “manually” when describing it.',
          'If the water level dropped during a normal drain and OE appeared anyway, explain whether the tub emptied slowly or stopped at a particular level. A hum, a brief rush of water or a few coins in the filter are clues. None of those observations, on its own, proves the pump needs replacing.',
          'If water appeared again after the machine was idle, note whether it coincided with use of a nearby fixture. If the level continues to rise, treat it as an overflow risk. Do not run a series of rinse cycles to catch the problem on video.',
        ],
        links: [
          {
            href: '/blog/washer-not-draining/',
            label: 'How the drain hose and household drain interact',
          },
        ],
      },
      {
        heading: 'Can I get the laundry out?',
        paragraphs: [
          'Wait for all movement to stop and the door to release normally. Do not pry the latch, use a cord to bypass it or open a door against a visible water line. Even a low-looking water level can spill when the seal opens. A hot cycle adds a scald risk.',
          'If there is no leak, electrical concern or backing-up drain, follow the exact LG instructions for your model to determine whether a controlled drain is appropriate. A full new wash adds water. If the approved procedure fails, the lock stays engaged or OE repeats, stop and arrange assistance.',
          'Once the washer unlocks normally, separate the laundry issue from the appliance issue. A dripping load can be too wet to move straight into a dryer. If the tub emptied and the machine never accelerated, mention that sequence alongside the original OE display.',
        ],
        links: [
          {
            href: '/blog/washer-not-spinning-philadelphia/',
            label: 'Why clothes can be soaked after the tub empties',
          },
        ],
      },
      {
        heading: 'What to share before a washer repair visit',
        paragraphs: [
          'A useful example is “LG front loader, OE after rinse, water halfway up the glass, no water at the sink, last load drained by hand.” Compare that with “LG top loader, OE since it was moved, water rising in the laundry sink.” Both are more informative than ordering a drain pump based on the display.',
          'Have the model number from the purchase record if the door is locked. Ask what the visit covers, what is due if the cause lies in the building drain and whether a return trip would be separate. For a home in the Philadelphia suburbs, 5VA can confirm the service ZIP, installation and model before scheduling.',
        ],
        links: [
          { href: '/services/washer-repair/', label: 'Arrange an in-home washer assessment' },
          {
            href: '/blog/washing-machine-repair-cost/',
            label: 'Compare washer repair quotes before authorizing work',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can OE appear before the final spin?',
        a: 'Yes. The washer needs to remove water during the cycle. An interruption before fast spin can leave laundry soaked even when the original problem is drainage.',
      },
      {
        q: 'Is the door lock the reason for the code?',
        a: 'A locked door with water still inside can be a consequence of the interrupted cycle. Tell the technician if it stays locked after the washer has emptied normally.',
      },
      {
        q: 'Does every LG washer have a small drain hose at the front?',
        a: 'No. Only use an access point shown in the owner instructions for the exact model. Top loaders and some other installations require a different approach.',
      },
    ],
    sources: [
      {
        title: 'LG USA · Front-load washer OE error',
        url: 'https://www.lg.com/us/support/help-library/lg-washer-what-is-a-front-load-washing-machine-oe-error-code--1337714738535',
      },
      {
        title: 'LG USA · Top-load washer OE error',
        url: 'https://www.lg.com/us/support/help-library/lg-top-load-washer-troubleshooting-an-oe-error-code--1425330996723',
      },
      {
        title: 'LG USA · Drain hose and pump filter',
        url: 'https://www.lg.com/us/support/help-library/lg-washing-machine-water-not-draining--20154726902590',
      },
      {
        title: 'LG USA · Top-load balance codes',
        url: 'https://www.lg.com/us/support/help-library/ue-error-code-top-load-washer--1394563702295',
      },
    ],
  },
];
