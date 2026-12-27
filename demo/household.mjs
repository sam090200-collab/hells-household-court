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

// The whole contest week, for the live demo, with something going on between any two hearings.
// The seeder only puts in Box what has already happened by the time it runs.
export const WEEK = {
  ...NIGHT_2,
  'fridge-log.csv': NIGHT_2['fridge-log.csv'].replace('2026-12-26 07:58', `2026-12-21 20:40,Leftover fried noodles,put in fridge under cling film
2026-12-24 08:10,Leftover fried noodles,moved behind the jam
2026-12-26 07:55,Leftover fried noodles,something green on top
2026-12-26 07:58`) + `2026-12-27 12:15,Lemon half,put in fridge without a wrap
2026-12-28 07:20,Lemon half,starting to dry out
2026-12-28 13:10,Leftover fried noodles,still behind the jam
2026-12-28 18:40,Milk 1 carton,new carton put in fridge
2026-12-29 07:35,Milk 1 carton,opened
2026-12-29 07:36,Leftover fried noodles,thrown away and bowl washed
2026-12-29 13:05,Fridge door,left open for 11 min
2026-12-30 12:50,Lemon half,now hard enough to roll
2026-12-30 21:10,Leftover hotpot,put in fridge without a lid
2026-12-31 08:05,Leftover hotpot,still without a lid
2026-12-31 12:30,Lemon half,thrown away
2027-01-01 12:20,Leftover hotpot,eaten and pot washed
2027-01-01 18:45,Milk 1 carton,finished and carton rinsed
`,
  'kitchen-log.csv': `when,place,what the kitchen camera saw
2026-12-18 20:15,Counter,1 bottle of red wine opened and 1 spoonful used for sauce
2026-12-22 23:10,Sofa,1 bag of crisps opened
2026-12-22 23:55,Counter,same bag of crisps still open and no clip
2026-12-23 19:30,Stove,1 soup pot in use
2026-12-23 21:40,Sink,1 soup pot left to soak
2026-12-24 21:00,Sink,1 soup pot still soaking
2026-12-25 09:30,Drawer,6 bag clips never used
2026-12-26 08:20,Sink,1 soup pot still soaking and the water is cold
2026-12-26 21:30,Sink,1 soup pot and 1 mug and 2 plates
2026-12-27 07:45,Sink,1 soup pot and 3 mugs and 2 plates
2026-12-27 09:20,Sink,1 soup pot still soaking and 3 mugs and 2 plates
2026-12-27 13:10,Counter,1 bottle of red wine with 9 days of dust
2026-12-27 22:05,Sink,soup pot scrubbed and sink empty
2026-12-28 07:30,Counter,crisps still open and now soft
2026-12-28 13:20,Counter,1 cereal box open and no clip
2026-12-28 21:30,Counter,crisps thrown away
2026-12-29 07:40,Counter,1 cereal box still open
2026-12-29 21:15,Sink,1 frying pan left to soak
2026-12-30 07:30,Sink,1 frying pan still soaking
2026-12-30 13:30,Sink,1 frying pan still soaking and the water is cold
2026-12-30 21:20,Counter,1 bag of peanuts opened and no clip
2026-12-31 07:50,Sink,1 frying pan washed and hung up
2026-12-31 13:05,Counter,empty wine bottle taken out for recycling
2026-12-31 13:15,Counter,1 cereal box closed with a clip
2027-01-01 13:40,Sink,6 cups and 1 cake plate
2027-01-01 21:30,Sink,empty
`,
  'chores.csv': NIGHT_2['chores.csv'] + `2026-12-27 13:30,Hallway,1 wet umbrella left open on the floor
2026-12-28 08:20,Treadmill,0 items on it
2026-12-28 13:45,Hallway,1 umbrella still open and now dry
2026-12-29 07:55,Hallway,3 empty delivery boxes by the door
2026-12-29 22:15,Treadmill,1 towel placed on handle
2026-12-30 13:05,Hallway,5 empty delivery boxes by the door
2026-12-30 19:40,Treadmill,1 towel and 3 socks on it
2026-12-31 13:40,Hallway,0 boxes and umbrella folded
2026-12-31 19:30,Treadmill,1 towel and 3 socks still on it
2027-01-01 07:40,Hallway,1 string of lights still blinking
2027-01-01 10:05,Treadmill,0 items on it
`,
  'plants.csv': `when,plant,what the soil sensor said
2026-12-12 09:00,Fern on the windowsill,watered
2026-12-26 09:00,Fern on the windowsill,dry for 6 days
2026-12-28 09:00,Fern on the windowsill,dry for 8 days
2026-12-30 09:00,Fern on the windowsill,dry for 10 days
2026-12-31 18:05,Fern on the windowsill,watered
`,
  'phone-stats.csv': `when,what,count
2026-12-26 09:00,Browser tabs open,63
2026-12-27 12:30,Browser tabs open,71
2026-12-27 21:10,Reminder: change the hallway light bulb,snoozed 9 times
2026-12-28 12:30,Screenshots never looked at again,412
2026-12-29 12:30,Browser tabs open,88
2026-12-30 21:10,Reminder: change the hallway light bulb,snoozed 14 times
2026-12-31 12:30,Browser tabs open,4
2027-01-01 12:30,Reminder: change the hallway light bulb,marked done
`,
  'calendar.txt': NIGHT_2['calendar.txt'] + `2026-12-28 Mon  12:30-12:40  Find the lid for the hotpot (moved 2 times)
2026-12-29 Tue  Pick up parcel (moved 3 times)
2026-12-30 Wed  20:30-23:00  Rename the spice rack
2026-12-31 Thu  18:00-18:10  Water the fern (moved 5 times)
2027-01-01 Fri  15:00-17:00  Rank all the mugs
`,
  'messages.csv': NIGHT_2['messages.csv'] + `2026-12-25 09:00,Building office,me,"Your parcel is at the front desk."
2026-12-27 11:05,Library,me,"Your book 'Finishing Things' is due back on 30 December."
2026-12-28 09:00,Building office,me,"Your parcel is still at the front desk. It has started to feel like staff."
2026-12-28 12:36,Mom,me,"So good to hear you! Sending the scarf tomorrow."
2026-12-29 18:22,Building office,me,"Parcel collected. The front desk misses it already."
2026-12-30 10:00,Library,me,"Your book 'Finishing Things' is due back today."
2026-12-31 10:00,Library,me,"Your book 'Finishing Things' is one day late. No fine. Just disappointment."
2027-01-01 10:20,Mom,me,"Did the scarf arrive? Send a picture!"
`,
  'calls.csv': `when,who,direction,length
2026-11-30 19:05,Mom,incoming,4 min
2026-12-28 12:10,Mom,outgoing,23 min
`,
};
