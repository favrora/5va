export const timeZone = 'America/New_York';

export function businessDate(instant = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(instant);
}

export function copyrightYear(instant = new Date()) {
  return Number(businessDate(instant).slice(0, 4));
}
