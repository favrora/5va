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

export const brandCodeGuides: Guide[] = [
  {
    slug: 'lg-washer-ue-code',
    title: 'LG Washer UE Code: Unbalanced Load or a Spin Problem?',
    category: 'Laundry care',
    description:
      'Find out what UE, uE, and Ub mean on an LG washer, how to recognize a one-load imbalance, and when repeated spin stops need an in-home assessment.',
    publishedOn: '2026-11-26',
    primaryKeyword: 'lg washer ue code',
    relatedServices: ['washer-repair'],
    takeaway:
      'An LG washer UE code usually means the machine could not balance the load enough to finish spinning. If it happened once with a bulky item, start with that load. If it happens with ordinary loads, or there is standing water, heavy banging, or a leak, stop and use those clues to guide the next step.',
    updatedOn: '2026-12-23',
    sections: [
      {
        heading: 'Read the exact letters and note what the washer was doing',
        paragraphs: [
          'On certain LG top-load models, a lower-case uE appears while the washer is trying to redistribute the load. It may add water, move the laundry around, and try again. On models covered by LG’s top-load guide, an upper-case UE that stays on the display means the washer could not finish balancing the load on its own. LG’s front-load guidance also groups UE and Ub as unbalance errors on applicable models. Your model’s manual is the best reference if its display or behavior is different.',
          'If the lid or door is locked, wait for the washer to release it normally. Note which cycle was running, how far it got, and whether the tub still held water. A washer that is quietly trying to rebalance calls for a different response from a washer that is hitting the cabinet, walking across the floor, or leaking. Stop using it if you notice any of those signs. There is no need to repeat a cycle just to get a video.',
        ],
      },
      {
        anchor: 'example',
        heading: 'The timer keeps adding minutes and the basket slows down',
        paragraphs: [
          'On some LG top loaders, a lowercase uE appears while the washer tries to redistribute the load. The timer may seem stuck as the machine adds water and moves the laundry again. If the load eventually finishes and the code clears, remember what was in it. A fitted sheet can wrap the other items into one heavy pocket.',
          'An uppercase UE that stops the cycle needs attention. Once the basket is still and the lid unlocks normally, separate any bundle and follow the cycle advice for that model. If the same stop happens with several ordinary loads, report that pattern. If the code starts with an O, check drainage before changing how you load the basket.',
        ],
        links: [{ href: '/blog/lg-washer-oe-code/', label: 'Read the LG OE drain guide' }],
      },
      {
        heading: 'Compare the load that stopped with a normal load',
        paragraphs: [
          'A single bath mat, comforter, robe, or other heavy wet item can bunch up on one side of the drum. A couple of small pieces can also be difficult to distribute. Another clue is a sheet wrapped around smaller items. Look at how the laundry is sitting once the door unlocks and the drum has stopped. If there is no pooled water or other warning sign, loosen clumps and redistribute only as your model’s manual directs.',
          'Check whether the item is machine washable and whether its label and your owner’s manual permit a bulky or bedding cycle. A cycle name alone does not make an oversized or waterproof item suitable. If one particular load caused the stop but a later, correctly loaded wash finished normally, the load itself is a reasonable explanation. A record of two different ordinary loads that stopped can be more useful than retrying the original item.',
        ],
        table: {
          caption:
            'Record the first and second load to see whether the problem follows the laundry',
          headings: [
            'First spin stop',
            'What the next ordinary load tells you',
            'What to do with that evidence',
          ],
          rows: [
            [
              'One absorbent mat or blanket',
              'A mixed, correctly sized load finished',
              'Treat the bulky item as a load clue and check its care label',
            ],
            [
              'A small load with one heavy garment',
              'Two evenly distributed ordinary loads also stopped',
              'Report the repeat pattern rather than attributing it to one garment',
            ],
            [
              'Wet clothes and water across the visible drum bottom',
              'A second test is unnecessary while water remains',
              'Report standing water and the cycle stage',
            ],
            [
              'Hard impacts, a moving cabinet, or a leak',
              'Do not run a comparison load',
              'Leave the washer out of use and arrange service',
            ],
          ],
        },
      },
      {
        heading: 'Tell damp laundry from a drain problem',
        paragraphs: [
          'Clothes can come out very wet when an unbalance error prevents a fast final spin. Look through the glass or through the open lid only when the machine is safe and the lid unlocks normally. Wet clothes with little visible water differ from a pool that covers the drum bottom. The comparison helps identify whether the next check should be about spin or drainage.',
          'If you saw OE, another code, or repeated standing water before the UE message, record both codes and the order in which they appeared. A pump sound by itself does not establish that water left the machine. If the load is hot, water is trapped at a front door, or the door remains locked, leave the contents in place and ask for model-specific help.',
        ],
        links: [
          { label: 'What to do when a washer will not drain', href: '/blog/washer-not-draining/' },
        ],
      },
      {
        heading: 'Note any change to the washer or the floor',
        paragraphs: [
          'Think back to when the problem started. Did the machine recently arrive, move to a new room, or get put on a pedestal? Did the noise start after a flooring or installation change? Tell the installer or technician if the cabinet visibly rocks or sits unevenly. You can note those details from outside without moving it, lifting a stacked unit, reaching around it, or adjusting feet under a heavy machine.',
          'An installer can check whether the setup matches the installation instructions for your model. If the washer had worked for months on the same floor with similar loads and now regularly stops, that history points to a different diagnostic priority. You can share it without guessing at a suspension, control, or drive part based on the code alone.',
        ],
      },
      {
        heading: 'Know when a repeat UE code needs an assessment',
        paragraphs: [
          'Arrange an assessment if the code returns with ordinary loads already sized and distributed under the manual, or if a model-supported check you already completed showed the same issue. Report grinding, hard thumps, water escaping, or a drum that appeared to stop turning. Leave the appliance out of use if continued operation could damage it or the surrounding floor.',
          'Send the full model and exact display letters to 5VA. Mention whether the drum drained and whether the cabinet moved. If the washer was installed or moved recently, tell us when it last spun normally before or after the move.',
        ],
        links: [
          { label: 'In-home washer repair', href: '/services/washer-repair/' },
          {
            label: 'What to tell a technician about a washer that will not spin',
            href: '/blog/washer-not-spinning-philadelphia/',
          },
          { label: '5VA service areas', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is uE the same thing as UE on an LG top-load washer?',
        a: 'On top-load models documented by LG, uE can appear during a balancing attempt, while a persistent UE means the washer could not balance the load. Check the manual for your exact model.',
      },
      {
        q: 'Can an LG washer show UE with very few clothes?',
        a: 'Yes. A small load with a single heavy item may distribute poorly. If the code returns with properly loaded ordinary laundry, report what you tried instead of continuing to repeat loads.',
      },
      {
        q: 'Does a UE code mean I need a new washer?',
        a: 'A one-time code can reflect the load. A repeat code, hard impacts, or leaks call for an assessment. The code alone does not identify a part or tell you whether replacement makes sense.',
      },
    ],
    sources: [
      {
        title: 'LG US Support: uE or UE on a top-load washer',
        url: 'https://www.lg.com/us/support/help-library/ue-error-code-top-load-washer--1394563702295',
      },
      {
        title: 'LG US Support: front-load washer UE and Ub error codes',
        url: 'https://www.lg.com/us/support/help-library/front-load-washer-troubleshooting-a-ueub-error-code-20151504643089',
      },
    ],
  },
  {
    slug: 'samsung-washer-sc-code',
    title: 'Samsung Washer SC Code: Where Did the Drain Stop?',
    category: 'Laundry care',
    description:
      'Decode SC, 5C, and related Samsung washer drain alerts. Learn what retained water, recent installation, and your model type mean for the next step.',
    publishedOn: '2026-11-26',
    updatedOn: '2026-12-23',
    primaryKeyword: 'samsung washer sc code',
    relatedServices: ['washer-repair'],
    takeaway:
      'A Samsung washer SC code means the machine did not drain as expected on applicable models. Photograph the display and note whether water remains. A recent installation, a backed-up laundry drain, and a repeat stop on an existing setup are different clues. Avoid opening a locked door or handling trapped hot water.',
    sections: [
      {
        heading: 'Check whether the display reads SC or 5C',
        paragraphs: [
          'An S can look like a 5 on a washer display. Samsung groups SC, 5C, 5E, SE, nd, and 1 5C among drain alerts on various U.S. models. The current owner’s manual for your full model number can tell you which label applies. Take a photo before the display changes, and write down the cycle or the point at which the washer stopped. If the time left jumped or the washer never reached the final spin, include that detail too.',
          'The alert describes what the machine detected while trying to drain. It cannot identify the failed part or establish that any part needs replacement. A laundry drain that backs up may look like a machine problem from across the room. Likewise, the washer can stop before spin because water remains. Categorize what you saw before trying to choose between those explanations.',
        ],
      },
      {
        anchor: 'example',
        heading: 'The display looks like SC, but the door glass is dry',
        paragraphs: [
          'On many Samsung displays, 5C can look like SC. The washer may have removed most of the water before it ran out of time. A clear door window therefore leaves two questions open. Did water leave slowly, and did the machine ever reach full spin?',
          'Take an example from a laundry closet. The towels are soaked, the display shows 5C and the sink beside the washer filled almost to the rim. Tell the building manager about the sink before trying another drain. If there was no overflow and the trouble began after installation, ask the installer to check the outlet height and hose routing against the exact model manual. Leave the hose connected.',
        ],
        links: [
          {
            href: '/blog/washer-leaking-water-philadelphia/',
            label: 'What to do if water reached the floor',
          },
        ],
      },
      {
        heading: 'Use the water level and the room to narrow the problem',
        paragraphs: [
          'Look from a dry area and through the glass if there is a window. Note whether water remains over the laundry, only at the bottom, or is no longer visible. If water rose or spilled from a utility sink or visible standpipe during the failed cycle, that is different from water remaining inside the washer. Tell the technician if both happened. Avoid approaching water near a plug, outlet, or other electrical equipment.',
          'Hot cycles can leave scalding water behind. Keep the door closed if it stays locked, and never try to release it to remove laundry while it holds water. Leave the washer stopped. A timestamped photo from a safe spot can show where the water was without having to run the machine again or stay next to an active leak.',
        ],
        table: {
          caption: 'Use the first visible location of water to write a clear service request',
          headings: ['Where you saw water', 'Additional clue', 'What to report'],
          rows: [
            [
              'In the drum before the spin',
              'SC appeared and spin did not start',
              'Cycle name and visible water level',
            ],
            [
              'In the utility sink or at the standpipe',
              'The sink was already draining slowly or water rose during discharge',
              'Timing and whether other fixtures are affected',
            ],
            [
              'Under the washer or outside the cabinet',
              'Water kept spreading or approached a plug',
              'Water location from a safe spot and that the machine is out of use',
            ],
            [
              'No water visible when you found the error',
              'Cycle stopped several minutes before discovery',
              'Display photo, time left, and whether clothes were wetter than usual',
            ],
          ],
        },
      },
      {
        heading: 'Describe any installation or plumbing change',
        paragraphs: [
          'If the alert began on the first wash after delivery, a move, or laundry plumbing work, start with that date. A visible kink or an altered hose route may matter, and Samsung lists improper installation among potential drainage issues. The installation guide for your exact model is the source for dimensions and how the hose is secured. Hoses and cabinets can look similar while their permitted placement differs.',
          'Do not pull a heavy washer out, detach a hose, or remove its retainer just to inspect. If you can see the drain from a dry position, note the apparent route and whether the laundry sink also backs up independently. Mention whether previous loads drained normally on the same setup. An installer can check the installation, and a plumber can investigate an affected household drain.',
        ],
      },
      {
        heading: 'Check your model before assuming it has a pump filter',
        paragraphs: [
          'Samsung’s guidance identifies a removable pump filter on its applicable front-load washers. Do not assume a Samsung top-loader has the same service door or a filter in the same place. The manual shows which maintenance parts owners can access and describes the precautions for water and drum temperature. Some washer layouts require different routing or access, even if they display the same alert.',
          'If your manual documents a filter you routinely maintain and the machine is fully cool, follow only its owner-maintenance procedure and stop if access or water control is uncertain. If the water is hot, the washer is locked, or you would need to remove a panel, stop and ask for service. Mention whether you already cleaned the filter. Wet laundry that sat through an interrupted cycle matters for handling, but it is not evidence that the washer is safe to open.',
        ],
        links: [
          { label: 'Compare washer drain and spin symptoms', href: '/blog/washer-not-draining/' },
        ],
      },
      {
        heading: 'Two SC reports that lead to different calls',
        paragraphs: [
          '“The display showed 5C after the rinse. Water rose at the wall drain and the utility sink was slow earlier.” Mention the shared drainage issue when arranging help. A plumber or the building manager may need to address the drain before a washer visit can resolve anything. Leave the washer off while a backup is unresolved.',
          '“The display showed SC after the rinse. Water stayed inside the drum, the floor was dry and I did not see water backing up.” This is a useful starting point for a washer assessment. The missing observation is important too. A dry floor alone cannot establish that the drain hose or pump is clear.',
        ],
      },
      {
        heading: 'Know what to send when the SC alert comes back',
        paragraphs: [
          'Keep the display photo, model number, cycle name, an estimate of the retained water, and the timing of any recent installation or sink backup. If you heard a drain sound, say when it started and whether the visible level changed. A quiet machine and a running pump that failed to clear water are different observations, even though both could leave the same alert.',
          'Before booking washer repair, mention any sink or standpipe overflow. If water backed up at the sink even when the washer was idle, put that detail first when speaking with a plumber.',
        ],
        links: [
          { label: 'In-home washer repair', href: '/services/washer-repair/' },
          {
            label: 'A washer that drained but still will not spin',
            href: '/blog/washer-not-spinning-philadelphia/',
          },
          { label: '5VA service areas', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I try to open the washer while SC is displayed?',
        a: 'Leave the door or lid alone if it is locked or you can still see water in the drum. Use the recovery directions for your exact model, or ask for help if you cannot reach the recommended access safely.',
      },
      {
        q: 'Why are the clothes wet if I no longer see water in the drum?',
        a: 'The cycle may have stopped before the final spin, or the tub may have drained slowly after the alert appeared. Record the stage and any earlier standing water instead of using clothing wetness alone to diagnose it.',
      },
      {
        q: 'Could a laundry sink backup cause a Samsung washer to stop?',
        a: 'A restricted household drain can interfere with washer drainage. If you saw the sink or standpipe back up, tell the installer, technician, or plumber where the water appeared and when it happened.',
      },
    ],
    sources: [
      {
        title: 'Samsung US Support: washing machine information and error codes',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10000997/',
      },
      {
        title: 'Samsung US Support: washing machine will not drain',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10007110/',
      },
    ],
  },
  {
    slug: 'samsung-dishwasher-lc-code',
    title: 'Samsung Dishwasher LC Code: Moisture Alert With or Without a Puddle',
    category: 'Kitchen care',
    description:
      'Understand a Samsung dishwasher LC or LE code, why the pump may keep running, and which details to note safely before calling for service.',
    publishedOn: '2026-11-26',
    primaryKeyword: 'samsung dishwasher lc code',
    relatedServices: ['dishwasher-repair'],
    takeaway:
      'The Samsung dishwasher LC code usually means the machine detected moisture where it should not be. A dry kitchen floor can still go with LC or LE. Stop using the dishwasher, note the code, timing, and any visible water, and leave the machine in place. Some WaterWall models need a separate model-specific check.',
    updatedOn: '2026-12-23',
    sections: [
      {
        heading: 'Understand what the dishwasher is reporting',
        paragraphs: [
          'Samsung groups LC and LE as leakage alerts in its U.S. dishwasher guidance. The control can react to moisture where you cannot see it by looking at the floor. Samsung also says the pump may run while the alert is active as the appliance tries to drain. That sound does not prove that a leak has ended or that the sensor is defective.',
          'Write down what the machine did before the alert. An interruption during the wash, a code noticed after a completed load, and a pump already running when you walked into the kitchen are different timelines. If all you know is when you discovered it, write that. You can give a technician a useful report without trying to recover the precise moment the code first appeared.',
        ],
      },
      {
        anchor: 'example',
        heading: 'LC on a dry floor after the kitchen sink overflowed',
        paragraphs: [
          'Picture a sink backup in the afternoon and a dishwasher that starts draining by itself that evening. The floor is dry by then. Tell the person handling the problem about both events, including which came first. A leak alert can persist after visible water has disappeared.',
          'If the kitchen drain still backs up, arrange help with that first. For a recurring LC alert, keep the appliance out of use even if the sink has cleared. Leave the kick plate in place. A photo of the area around the sink cabinet, taken from a safe dry spot, can help establish where water was visible without disturbing the dishwasher.',
        ],
        links: [
          { href: '/blog/dishwasher-smells/', label: 'When an odor also comes from the sink' },
        ],
      },
      {
        heading: 'Map where water or suds first appeared',
        paragraphs: [
          'From a dry spot, look at the two front corners of the dishwasher, the floor along the cabinet, and any sink-cabinet area you can safely see without reaching. Note whether visible water is clear or sudsy and whether it was first inside or outside the dishwasher. If water is spreading or is near wiring, an outlet, or a plug, keep away from the area and get help from a safe location.',
          'Stop using the appliance. If there is an active leak and a dedicated water shutoff is dry, readily accessible, and clearly identified, close it if you can do so safely. Leave valves, electrical connections, and fittings alone when they are in a wet area or you cannot identify the right control. Do not run a cycle to investigate a puddle. An exterior photo from a safe position is enough.',
        ],
        table: {
          caption: 'Pair the LC alert with a location and a recent change',
          headings: ['What you observed', 'What to note for service', 'Safe response'],
          rows: [
            [
              'LC and a puddle at the front corner',
              'First wet corner and whether water was clear or foamy',
              'Leave the dishwasher out of use and arrange an assessment',
            ],
            [
              'LC, a dry floor, and a steady drain sound',
              'Time you heard the pump and whether water was visible inside the tub',
              'Report the code and sound without restarting',
            ],
            [
              'LC after a detergent change or a very foamy load',
              'Detergent name and whether any hand dish soap was used',
              'Stop using it and record the product rather than adding cleaners',
            ],
            [
              'LC immediately after delivery or cabinet work',
              'Date of the work and what was moved or connected',
              'Ask the installer or repair provider to check the installation',
            ],
          ],
        },
      },
      {
        heading: 'Separate a detergent clue from a confirmed leak',
        paragraphs: [
          'Think back to the last load. Hand dish soap, a detergent spill, or dishes still coated in soap can produce unexpected foam. If you saw suds along the door or inside the tub, give that detail with the exact product used. An alert can also occur without obvious foam, and quiet hours between use and discovery can make it impossible to tell where moisture started.',
          'Record a recent sink, countertop, dishwasher, or plumbing installation even if it seems unrelated. Water on the floor could originate elsewhere in the kitchen. An alert that appeared only after a nearby spill is a useful clue, but do not assume that resolves the issue. Share the location and sequence and keep the dishwasher out of use if the code recurs or moisture is still present.',
        ],
        links: [
          {
            label: 'How to describe the first visible spot of a dishwasher leak',
            href: '/blog/dishwasher-leaking/',
          },
        ],
      },
      {
        heading: 'Check which model you have before interpreting a WaterWall alert',
        paragraphs: [
          'Samsung’s error reference gives a separate possibility on certain WaterWall models involving the reflector. Many Samsung dishwashers do not use that design. Look up the full model number in your paperwork or on a dry, accessible label. If you have installation or service paperwork, you can use that without opening the machine at all.',
          'Tell the repair provider whether Samsung’s code page for your model mentions a WaterWall reflector and whether there was any moisture. Model information helps someone choose the right instructions. Avoid moving a built-in cabinet unit, tipping the machine, opening access panels, or trying to dry out internal parts. Removing a symptom would make it harder to tell what happened without fixing a possible source of water.',
        ],
      },
      {
        heading: 'Send a short description with the model and timing',
        paragraphs: [
          'A useful service request has the model number, LC or LE as shown, the approximate stage of the cycle, where you first noticed water, and whether the pump kept running. Include recent installation, unusual detergent, and any floor or cabinet damage you can see safely. If you remember which rack held a notably foamy item or what detergent you used, add that short detail.',
          'If an installer or technician already checked the dishwasher, send that finding with your model and ZIP code. For active water spreading beyond the machine, seek prompt help for the leak itself before arranging a routine appliance visit.',
        ],
        links: [
          { label: 'In-home dishwasher repair', href: '/services/dishwasher-repair/' },
          {
            label: 'Distinguish a leak alert from water that stays in the tub',
            href: '/blog/dishwasher-not-draining/',
          },
          { label: '5VA service areas', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I use the sink while the dishwasher shows LC?',
        a: 'Avoid using the sink if it also backs up or you saw water near its cabinet. Tell the person handling the leak whether water appeared during sink use, dishwasher use, or both.',
      },
      {
        q: 'Why does the dishwasher keep draining after LC appears?',
        a: 'Samsung says the drain pump may continue to run when the appliance detects the condition. The sound can be part of the appliance response. It does not tell you where the moisture came from.',
      },
      {
        q: 'Can I keep washing dishes if the LC code disappears?',
        a: 'If there is visible moisture, a repeat code, or evidence of water spreading, keep the dishwasher out of use and arrange help. A code disappearing does not confirm the source is resolved.',
      },
    ],
    sources: [
      {
        title: 'Samsung US Support: dishwasher leaks and leakage codes',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10010593/',
      },
      {
        title: 'Samsung US Support: dishwasher error codes and WaterWall models',
        url: 'https://www.samsung.com/us/support/troubleshoot/TSG10004499/',
      },
    ],
  },
  {
    slug: 'bosch-dishwasher-e15',
    title: 'Bosch Dishwasher E15: Water in the Base and What to Do Next',
    category: 'Kitchen care',
    description:
      'Know what Bosch dishwasher E15 means, why the floor may still look dry, and which details you can safely gather without moving the dishwasher.',
    publishedOn: '2026-11-26',
    primaryKeyword: 'bosch dishwasher e15',
    relatedServices: ['dishwasher-repair'],
    takeaway:
      'Bosch describes E15 as a safety alert for water detected in the base of the dishwasher. Stop using the machine. Bosch advises shutting off its water supply and contacting support. Close the supply only if you can safely reach and identify a dry shutoff. The wash tub and the base are separate areas.',
    updatedOn: '2026-12-23',
    sections: [
      {
        heading: 'Understand the difference between the wash tub and the base',
        paragraphs: [
          'The wash tub is the part you see when you open the door to load dishes. The lower base is below it, behind the cabinet and access areas occupants should leave in place. Bosch says E15 means the water protection system detected water in that lower area and its safety switch activated. You can have an E15 alert while the visible tub floor and the surrounding kitchen floor appear dry.',
          'It is also possible to see water in the tub and an E15 alert at the same time. That combination is worth reporting. Looking into the wash chamber cannot tell you where the water in the base came from or which part needs attention. Keep the exact code because E15, E:15, and a drainage alert such as E:24 take you to different parts of the Bosch documentation.',
        ],
        links: [
          { label: 'What Bosch E24 tells you about drainage', href: '/blog/bosch-dishwasher-e24/' },
        ],
      },
      {
        heading: 'Stop using the dishwasher and keep clear of active water',
        paragraphs: [
          'Bosch’s guidance for E15 is to shut off the water supply and seek support. If you know which dry, readily accessible valve supplies the dishwasher, you can shut it off from a dry spot. If the valve area is wet, blocked, or ambiguous, leave it alone and seek help from a safe position. Keep away from any water approaching a plug or outlet. Do not move cabinetry or appliances to get to a valve.',
          'Skip another wash, another drain attempt, and tricks that involve tipping the unit or drying inside the base. They can move water, hide clues, or damage the installation. If water is spreading into flooring or an adjoining room, tell the person you call how quickly it is moving and where it reached. A wet or damaged kitchen can need plumbing or other urgent help in addition to appliance service.',
        ],
      },
      {
        anchor: 'example',
        heading: 'E15 after a kitchen remodel or a new installation',
        paragraphs: [
          'If the first alert came just after a counter replacement, disposal installation or dishwasher move, save the installer’s paperwork. Note whether the alert appeared before the first wash, during filling or after the sink was used. A new connection and a fault inside the machine can both leave water out of sight.',
          'Leave the dishwasher off and follow Bosch’s water shutoff guidance. Before someone removes a cabinet panel, ask who is responsible for checking the recent connection and who can service the appliance. In a rental, send the code and the work date to maintenance together. A disappearing display is no reason to run a test wash.',
        ],
        links: [
          {
            href: '/blog/appliance-repair-visit-checklist/',
            label: 'Prepare access for a built-in appliance visit',
          },
        ],
      },
      {
        heading: 'Use three observations to describe the problem',
        paragraphs: [
          'Think about when you first noticed the code, what you could see from the dry part of the room, and what changed before the alert. For example, a dry floor with a steady motor sound is one description. An alert during the first load after installation with moisture at the right cabinet edge is another. Neither requires you to locate the leak yourself.',
        ],
        table: {
          caption: 'Describe the E15 alert with its timing, visible location, and preceding change',
          headings: ['Alert timing', 'What was visible from a dry position', 'What to relay'],
          rows: [
            [
              'Mid-cycle on an established installation',
              'Dry kitchen floor and no visible tub pool',
              'Exact code and cycle stage even without a puddle',
            ],
            [
              'First wash after installation or service',
              'Moist cabinet edge or water near recent work',
              'What was installed or repaired and where the water first appeared',
            ],
            [
              'Found the display after the machine sat idle',
              'No exterior moisture, but a steady sound',
              'When you discovered it and whether the last cycle finished',
            ],
            [
              'Water collecting beyond the dishwasher',
              'Water spreading toward flooring or electrical equipment',
              'Leave the area and describe the extent promptly from a safe location',
            ],
          ],
        },
      },
      {
        heading: 'Find the full Bosch model and document any recent work',
        paragraphs: [
          'Bosch uses an E-Nr to identify a dishwasher model and its relevant instructions. Use your receipt, manual, or an accessible dry label. Include the suffix if shown. Do not open a hot or actively leaking appliance to reach a label. A cropped picture of the display can help establish whether there is a colon or an additional alert. You can send the model or label privately to the repair provider.',
          'Mention detergent changes, unusual foam, sink or cabinet work, and whether the dishwasher previously finished comparable cycles. If water showed up near the sink independently of the dishwasher, put that in the message too. These are clues to check during an assessment. Even a dry floor or a code that disappears cannot establish that the water protection system has nothing left to detect.',
        ],
        links: [
          {
            label: 'How to report water around a built-in dishwasher',
            href: '/blog/dishwasher-leaking/',
          },
        ],
      },
      {
        heading: 'Keep the first alert distinct from later observations',
        paragraphs: [
          'Put dates or approximate times next to the facts you remember. “E15 during Tuesday’s wash, floor dry when I checked, damp cabinet corner Wednesday morning” is clearer than “dishwasher leaks all the time.” Mark details you did not see as unknown. If another household member found water first, ask where it was before cleanup. An existing photo of the display or affected cabinet can help the installer or technician trace an intermittent source.',
          'When scheduling, say whether the water supply is off and whether the appliance is still under warranty or recently installed. If you are waiting for help, keep the area dry and clear when this can be done safely. Leave any cabinet trim, hoses, and electrical connections as they were.',
        ],
      },
      {
        heading: 'Arrange the right kind of help for the installation',
        paragraphs: [
          'If the dishwasher is new or was just serviced, share the install date and what work was performed with the installer or Bosch support. If you suspect a separate sink or household water line, mention it when you contact a service provider. For a machine that has been in use for some time, report repeated alerts, sounds, and any floor or cabinet moisture before booking.',
          'For a 5VA home visit, give the dishwasher’s E-Nr and your ZIP code. Say if the appliance sits on flooring that looks swollen or if cabinetry shifted, so the technician knows to assess access before moving anything.',
        ],
        links: [
          { label: 'In-home dishwasher repair', href: '/services/dishwasher-repair/' },
          { label: '5VA service areas', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can Bosch E15 appear with no water on the kitchen floor?',
        a: 'Yes. Bosch says the protection switch responds to water in the base of the appliance. That area is separate from the visible floor and wash tub.',
      },
      {
        q: 'Will cleaning the filter fix E15?',
        a: 'A filter cleaning does not establish why water reached the base. Bosch recommends shutting off the water supply when safe and contacting support for E15.',
      },
      {
        q: 'Is it safe to run a wash after an E15 alert clears?',
        a: 'Keep the dishwasher out of use until the source of the alert has been addressed. The display alone cannot confirm that earlier water in the base will stay gone.',
      },
    ],
    sources: [
      {
        title: 'Bosch US Support: dishwasher E15 error code',
        url: 'https://www.bosch-home.com/us/owner-support/get-support/support-selfhelp-dishwasher-error-e15',
      },
      {
        title: 'Bosch US Support: dishwasher error code reference',
        url: 'https://www.bosch-home.com/us/owner-support/dishwashers/error-codes',
      },
    ],
  },
  {
    slug: 'bosch-dishwasher-e24',
    title: 'Bosch Dishwasher E24: Filter, Drain Route, or Recent Installation?',
    category: 'Kitchen care',
    description:
      'Understand Bosch E24 drainage alerts and compare retained water, an accessible filter, and recent sink or disposal changes before booking service.',
    publishedOn: '2026-11-26',
    primaryKeyword: 'bosch dishwasher e24',
    relatedServices: ['dishwasher-repair'],
    takeaway:
      'Bosch dishwasher E24 means the machine is not draining properly on applicable models. Start with your model’s filter instructions and the timing of the alert. Standing water after every load, a first failure after disposal work, and water that returns when the sink drains point to different checks.',
    updatedOn: '2026-12-23',
    sections: [
      {
        heading: 'Read the exact code and record when it appeared',
        paragraphs: [
          'Bosch’s E24 support page highlights a blocked drain filter. Bosch model manuals can also list other restrictions or installation issues along the drain path. Use the full E-Nr, including its suffix, to find the correct instructions. Preserve the exact display before opening the door or using any controls. Record whether the code was present before the main wash, during a drain with time still showing, or when you opened an apparently finished load.',
          'If you also saw E15, or water was escaping outside the dishwasher, include that in your request and stop using the machine. Bosch identifies E15 as a different alert involving water in the appliance base. Water visible in the wash tub after a cycle is a drainage clue and does not by itself establish that the base is wet.',
        ],
        links: [
          {
            label: 'What to do if the Bosch display reads E15',
            href: '/blog/bosch-dishwasher-e15/',
          },
        ],
      },
      {
        heading: 'Distinguish standing water from water that returns later',
        paragraphs: [
          'A small amount down in a filter well can be difficult to interpret without your manual. A broad pool across the tub floor after the dishwasher should have drained is more useful to document. If the machine is fully cooled and there is no active leak, use a photo from above to show how much water remains. Cloudy water that appears later is useful to mention, even if you first found the machine dry.',
          'Sometimes the most important event happened at the sink. If the tub appeared empty immediately after the cycle and filled again while the sink or disposal was in use, tell the installer or technician about that sequence. Do not recreate a backup to confirm it. A photo and your best estimate of when the water appeared give the repair provider something specific to check.',
        ],
        table: {
          caption: 'Use the order of events to explain a Bosch E24 drainage problem',
          headings: ['First clue', 'What changed or happened next', 'Where to start'],
          rows: [
            [
              'Pool left in the tub when the wash stopped',
              'No recent work and no sign of water elsewhere',
              'Review the exact model’s owner-accessible filter instructions',
            ],
            [
              'First E24 after a disposal or sink replacement',
              'The dishwasher had drained normally before the work',
              'Tell the installer and ask them to verify the dishwasher drain connection',
            ],
            [
              'Tub looked empty after the wash',
              'Cloudy water appeared later during normal sink use',
              'Describe both events and ask about a possible drain-path or plumbing issue',
            ],
            [
              'E24 with water spreading around the cabinet',
              'The amount outside the dishwasher is growing',
              'Keep the machine out of use and get appropriate help',
            ],
          ],
        },
        links: [
          {
            label: 'Compare retained water and dishwasher backflow',
            href: '/blog/dishwasher-not-draining/',
          },
        ],
      },
      {
        anchor: 'example',
        heading: 'Which code came first, E24 or E15?',
        paragraphs: [
          'If E24 appeared during a drain and E15 followed later, keep both codes in your notes. The second alert changes what is safe to do. Bosch identifies E15 with water detected in the appliance base. Stop using the dishwasher and follow the manufacturer’s water shutoff and service guidance. Do not tip the machine to clear the message.',
          'A useful timeline can be as short as “E24 after dinner, water in the tub, E15 the next morning before anyone started it.” Include whether water was also visible on the floor. Avoid a new drain test just to find out which code comes back.',
        ],
        links: [
          {
            href: '/blog/dishwasher-leaking/',
            label: 'Where a dishwasher leak first becomes visible',
          },
        ],
      },
      {
        heading: 'Use only the filter access your manual shows',
        paragraphs: [
          'If your dishwasher is cool and your manual describes a user-removable filter, inspect only that filter as directed. Food scraps, a detached label, or debris on the accessible surface are useful findings. Follow the manual for how the filter fits back into place. Do not reach into pooled water if you can see or suspect broken glass, sharp metal, or other debris you cannot safely remove.',
          'A clean filter leaves other possibilities open. Bosch documentation for some models includes the hose, household connection, or installation setup among causes. Leave pumps, covers, clamps, and hoses alone if they require moving the machine, reaching into a wet area, or removing parts outside routine filter care. Note exactly what you looked at so a technician does not mistake a filter inspection for an entire drain-system inspection.',
        ],
      },
      {
        heading: 'Ask about the sink or disposal when the code follows new work',
        paragraphs: [
          'A recent garbage disposal installation is particularly relevant. Bosch specifically calls out the plug in a new disposer’s dishwasher connection as something an installer may need to verify. This applies when the dishwasher hose connects to that fitting. Some homes route the drain differently or have a visible countertop air gap. Report what is present without taking the connection apart.',
          'Tell the installer whether the dishwasher failed during the first cycle after the work and whether the sink drains normally on its own. If there is a visible kink in the exposed drain route, describe or photograph it from a dry position. Leave the built-in unit and hose in place. A household drain that also affects the sink may need a plumber.',
        ],
      },
      {
        heading: 'Book an assessment when E24 keeps returning',
        paragraphs: [
          'Keep the E-Nr, exact code, cycle timing, where you saw water, and any recent sink or installation changes in one note. If you already followed approved filter care and the issue returned, report how long the improvement lasted. If you heard the machine try to drain, record the sound and whether you saw the water level drop without running another load just to find out.',
          'When requesting a visit, say if the kitchen sink was used between the cycle and the moment you found the water. That detail helps distinguish water the machine left behind from water that may have returned through the drain.',
        ],
        links: [
          { label: 'In-home dishwasher repair', href: '/services/dishwasher-repair/' },
          { label: '5VA service areas', href: '/service-areas/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a Bosch E24 code always mean the filter is blocked?',
        a: 'Bosch highlights the filter in its E24 guidance. Manuals for some models also identify restrictions in the drain path or connection. Follow the manual for the complete model number.',
      },
      {
        q: 'Can a new garbage disposal cause Bosch E24?',
        a: 'If the dishwasher drains through the new disposer, Bosch identifies its dishwasher-connection plug as something the installer should verify. Mention if the first failure followed the disposal replacement.',
      },
      {
        q: 'Why can Bosch E24 show when I do not see water now?',
        a: 'The machine may have detected slow drainage before the tub emptied. Note when the alert appeared, whether the cycle finished, and whether any water later returned.',
      },
    ],
    sources: [
      {
        title: 'Bosch US Support: dishwasher E24 error code',
        url: 'https://www.bosch-home.com/us/owner-support/get-support/support-selfhelp-dishwasher-error-e24',
      },
      {
        title: 'Bosch US Support: dishwasher not draining',
        url: 'https://www.bosch-home.com/us/owner-support/get-support/support-selfhelp-dishwasher-not-drain',
      },
      {
        title: 'Bosch US model manual example: E24 troubleshooting and drain hose',
        url: 'https://media3.bosch-home.com/Documents/9001411731_D.pdf',
      },
    ],
  },
];
