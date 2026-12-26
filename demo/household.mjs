// A made-up household. Nobody lives here.
export const NIGHT_2 = {
  'groceries-december.txt': `CORNER MART  2026-12-08 18:22
Eggs, 10            95
Milk, 1 carton      98
Cereal, 1 box      159
Bag, 1               2
TOTAL              354
`,
  'fridge-log.csv': `when,item,event
2026-12-08 18:50,Milk 1 carton,put in fridge
2026-12-17 00:00,Milk 1 carton,best before date passed
2026-12-26 07:58,Milk 1 carton,still unopened
2026-12-27 08:41,Milk 1 carton,poured out and carton rinsed
`,
  'chores.csv': `when,place,what the hallway camera saw
2026-03-09 21:14,Treadmill,last run ended
2026-03-10 08:02,Treadmill,1 shirt placed on handle
2026-08-19 22:40,Treadmill,11 items on it
2026-12-24 19:05,Treadmill,14 items on it and one string of lights
2026-12-27 19:30,Treadmill,14 items still on it
`,
  'calendar.txt': `2026-12-21 Mon  Buy groceries
2026-12-22 Tue  14:00-17:00  Sort fridge magnets by mood
2026-12-23 Wed  Admire magnets
2026-12-27 Sun  10:00-10:15  Fold laundry (moved 6 times)
2026-12-27 Sun  15:00-17:30  Alphabetize the spice rack
`,
  'messages.csv': `when,from,to,text
2026-12-20 20:11,Mom,me,"Are you eating well? The neighbour's cat had kittens. I kept your blue scarf. Call when you can, no rush."
2026-12-20 23:52,me,Mom,"(thumbs up)"
`,
};
// What changed by the next evening.
export const NIGHT_3 = {
  ...NIGHT_2,
  'chores.csv': NIGHT_2['chores.csv'] + '2026-12-28 08:20,Treadmill,0 items on it\n',
  'calls.csv': `when,who,direction,length
2026-12-28 12:10,Mom,outgoing,23 min
`,
  'messages.csv': NIGHT_2['messages.csv'] + `2026-12-28 12:36,Mom,me,"So good to hear you! Sending the scarf tomorrow."
2026-12-25 09:00,Building office,me,"Your parcel is at the front desk."
2026-12-28 09:00,Building office,me,"Your parcel is still at the front desk. It has started to feel like staff."
`,
};
// Episode 1 was written by hand; this is what it left in the docket.
export const DOCKET = {
  episodes: [{ n: 1, held: '2026-12-26 20:00', title: 'The Milk Waited', accuser: 'milk' }],
  orders: [
    { id: '1-1', en: 'Pour out the milk and rinse the carton', zh: '倒掉牛奶，洗好紙盒', due: '2026-12-27T09:00', proof: 'fridge-log.csv', status: 'open' },
    { id: '1-2', en: 'Call Mom. With your voice', zh: '打電話給媽媽，要用講的', due: '2026-12-27T12:00', proof: 'calls.csv', status: 'open' },
    { id: '1-3', en: 'Take the laundry off the treadmill', zh: '把跑步機上的衣服收走', due: '2026-12-27T19:00', proof: 'chores.csv', status: 'open' },
  ],
};

// The whole week, for the live demo. The seeder only puts in Box what has already happened by the time it runs.
export const WEEK = {
  ...NIGHT_2,
  'fridge-log.csv': NIGHT_2['fridge-log.csv'] + `2026-12-28 18:40,Milk 1 carton,new carton put in fridge
2026-12-29 07:35,Milk 1 carton,opened
2026-12-30 21:10,Leftover hotpot,put in fridge without a lid
2026-12-31 08:05,Leftover hotpot,still without a lid
2027-01-01 12:20,Leftover hotpot,eaten and pot washed
`,
  'chores.csv': NIGHT_2['chores.csv'] + `2026-12-28 08:20,Treadmill,0 items on it
2026-12-29 22:15,Treadmill,1 towel placed on handle
2026-12-30 19:40,Treadmill,1 towel and 3 socks on it
2026-12-31 19:30,Treadmill,1 towel and 3 socks still on it
2027-01-01 10:05,Treadmill,0 items on it
`,
  'calendar.txt': NIGHT_2['calendar.txt'] + `2026-12-29 Tue  Pick up parcel (moved 3 times)
2026-12-30 Wed  20:30-23:00  Rename the spice rack
2026-12-31 Thu  18:00-18:10  Water the fern
`,
  'messages.csv': NIGHT_2['messages.csv'] + `2026-12-25 09:00,Building office,me,"Your parcel is at the front desk."
2026-12-28 09:00,Building office,me,"Your parcel is still at the front desk. It has started to feel like staff."
2026-12-28 12:36,Mom,me,"So good to hear you! Sending the scarf tomorrow."
2026-12-29 18:22,Building office,me,"Parcel collected. The front desk misses it already."
`,
  'calls.csv': `when,who,direction,length
2026-11-30 19:05,Mom,incoming,4 min
2026-12-28 12:10,Mom,outgoing,23 min
`,
};
