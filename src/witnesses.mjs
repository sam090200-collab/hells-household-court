// Everything in the house that may take you to court. The first five share one witness stand, so only one of them is in a hearing.
export const STAND = ['milk', 'pot', 'snack', 'leftovers', 'wine'];
export const WITNESSES = {
  milk: 'milk and other drinks or fresh things in the fridge',
  pot: 'pots, pans, dishes, the sink',
  snack: 'open packets, crumbs, the cupboard; only that they were left open, never how much anyone eats',
  leftovers: 'cooked food kept in the fridge and forgotten',
  wine: 'opened bottles and good things saved for a special day; only that they stand there forgotten, never how much or how often anyone drinks',
  treadmill: 'laundry, clutter, unused things',
  phone: 'messages, calls, calendar, reminders',
};
// The other two who have a say, whoever leads.
export const beside = (lead, n) => {
  const two = STAND.includes(lead) ? ['treadmill', 'phone'] : [lead === 'phone' ? 'treadmill' : 'phone', STAND[n % STAND.length]];
  return n % 2 ? two : two.reverse();
};
