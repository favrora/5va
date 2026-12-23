import { serviceLocations } from './territory.ts';

const compact = (value: string) => value.toLowerCase().replace(/[\s.-]+/g, '');

export function checkLocation(value: string) {
  const query = value.trim();
  if (!query) return { message: '', covered: false };
  // A partial ZIP or town can suggest possible matches, never confirm service.
  if (/^\d{5}(-\d{4})?$/.test(query)) {
    const location = serviceLocations.find(([zip]) => zip === query.slice(0, 5));
    return location
      ? {
          message:
            location[1] +
            ', PA ' +
            location[0] +
            ' is in our service area. Contact us to confirm your model and a visit.',
          covered: true,
        }
      : { message: 'That ZIP is outside our current service area.', covered: false };
  }
  if (/^\d/.test(query))
    return { message: 'Enter the five digits of your ZIP code.', covered: false };
  const term = compact(query.replace(/,?\s+(?:pa|pennsylvania)$/i, ''));
  if (term.length < 2) return { message: 'Enter a town name or a five-digit ZIP.', covered: false };
  const matches = serviceLocations.filter(([, town]) => compact(town).includes(term));
  if (matches.length > 4)
    return { message: 'Keep typing the town name or enter your ZIP.', covered: false };
  if (!matches.length)
    return {
      message: 'No matching town. Enter the ZIP for the home to check coverage.',
      covered: false,
    };
  return {
    message:
      matches.map(([zip, town]) => town + ' ' + zip).join(' · ') +
      '. Check that the home’s ZIP matches.',
    covered: false,
  };
}
