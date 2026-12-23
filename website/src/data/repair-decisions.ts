// Keep these as homeowner questions. No fixed prices, fee credits or promises of coverage.
export const repairDecisions: Record<
  string,
  { title: string; distinction: string; ask: string; guide: string; link: string }
> = {
  'refrigerator-repair': {
    title: 'Does the quote cover one compartment or the whole refrigerator?',
    distinction:
      'A warm fresh-food section with a working freezer is a different visit from a refrigerator that has lost cooling throughout. Protect the food first. Give a reading from each compartment if available, and tell us whether a separate ice or water problem began at the same time.',
    ask: 'If the estimate includes a compressor, which labor and materials are included, and what should I check with the manufacturer first?',
    guide: 'refrigerator-compressor-replacement-cost',
    link: 'Understand a compressor estimate',
  },
  'washer-repair': {
    title: 'Will a stacked washer need extra access?',
    distinction:
      'A closet door, a dryer above the washer or a fixed drain pan can change the work needed to reach a component. Leave the pair installed. Send a full view of the closet if it is safe and mention whether the washer still contains water.',
    ask: 'Does the price include separating and reinstalling the stack if needed? What would I owe if the household drain is the problem?',
    guide: 'washing-machine-repair-cost',
    link: 'Compare two quotes for a stacked washer',
  },
  'dryer-repair': {
    title: 'Is the problem in the dryer or the building vent?',
    distinction:
      'A drum that tumbles without heat and a hot dryer that leaves clothes damp can need different help. If you see an airflow warning, pause use. Tell us whether the exhaust was inspected all the way to the outdoor outlet and whether the dryer is gas or electric.',
    ask: 'Which work is on the dryer itself? Should I arrange a separate inspection of the building duct before booking?',
    guide: 'dryer-repair-cost',
    link: 'Separate dryer and duct costs',
  },
  'dishwasher-repair': {
    title: 'Did the water stay in the machine or come back later?',
    distinction:
      'Water remaining after every wash points the visit toward the drain sequence. If the machine emptied and refilled when the sink was used, mention the sink and any recent disposal work. Either detail can change who should look first.',
    ask: 'If the dishwasher has to come out, does the quote cover removal, reinstallation and checking the connections afterward?',
    guide: 'dishwasher-repair-cost',
    link: 'Compare a repair with an installed replacement',
  },
  'oven-stove-repair': {
    title: 'Which part of the range stopped heating?',
    distinction:
      'Identify the affected burner, oven cavity or cooking mode from the last use. If a double wall oven shares a control panel, say which cavity was selected. Leave the appliance in place. For suspected gas leaks, leave immediately without touching switches and call 911 or the utility from a safe location.',
    ask: 'If the proposed work involves a shared control, how will the affected cooking functions be checked afterward?',
    guide: 'oven-not-heating',
    link: 'When the cooktop works but the oven stays cold',
  },
  'freezer-repair': {
    title: 'Is the freezer losing temperature or building frost?',
    distinction:
      'Move at-risk food to reliable cold storage. A chest freezer with frost near the lid and an upright freezer warming throughout give different clues. Share the model, a temperature reading if available and a photo of the frost before it disappears.',
    ask: 'Should the freezer be emptied before the visit, and how will I know when it is ready for food again?',
    guide: 'freezer-not-freezing',
    link: 'When only some packages have thawed',
  },
  'microwave-repair': {
    title: 'Is it a countertop unit or part of the cabinetry?',
    distinction:
      'A countertop microwave can be compared with a similar replacement. For an over-the-range model, account for mounting and ventilation. For a wall unit, include trim and the other oven cavity. Never remove the casing or lift a mounted unit down for the appointment.',
    ask: 'Can you assess my exact model in place, and what would the visit cost if a compatible replacement makes more sense?',
    guide: 'microwave-not-heating-philadelphia',
    link: 'Identify the fault in a combination oven',
  },
  'ice-maker-repair': {
    title: 'Do you need ice production or dispenser repair?',
    distinction:
      'Fresh cubes in a bin that will not dispense call for a different assessment from an empty bin that never refills. For a dual ice maker, identify which bin stopped and whether the freezer is warming. Confirm the model before booking. Commercial ice machines are outside our residential service.',
    ask: 'Which ice maker or dispenser does the estimate cover, and how can I verify the next batch after the visit?',
    guide: 'ice-maker-not-working',
    link: 'Check for fresh ice in the right bin',
  },
};
