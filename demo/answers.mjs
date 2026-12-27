// Written answers for the demo household, in the exact shape Claude returns, so the demo runs with no account and costs nothing.
const says = o => Object.fromEntries(Object.entries(o).map(([k, [en, zh]]) => [k, { en, zh }]));
const row = (left, right, damning, file, quote) => ({ left, right, right_zh: '', damning, source: { file, quote } });

export const NIGHTS = [[
  { files: ['fridge-log.csv', 'chores.csv', 'calendar.txt', 'messages.csv'], reason: 'The first three cover the open orders and the laundry; messages may show whether Mom was called.' },
  {
    adjourn: false, note_en: '', note_zh: '',
    checks: [
      { order_id: '1-1', status: 'done', file: 'fridge-log.csv', quote: '2026-12-27 08:41,Milk 1 carton,poured out and carton rinsed' },
      { order_id: '1-2', status: 'unknown', file: '', quote: '' },
      { order_id: '1-3', status: 'broken', file: 'chores.csv', quote: '2026-12-27 19:30,Treadmill,14 items still on it' },
    ],
    title_en: 'The Treadmill Kept the Laundry', title_zh: '跑步機都留著', accuser: 'treadmill',
    charge_en: 'Using a treadmill as a wardrobe for nine months.', charge_zh: '把跑步機當衣櫃，用了九個月。',
    exhibits: [
      { heading_zh: '證物一號：走廊監視紀錄（示範資料）', rows: [
        row('10 Mar', '1 shirt', false, 'chores.csv', '2026-03-10 08:02,Treadmill,1 shirt placed on handle'),
        row('19 Aug', '11 items', true, 'chores.csv', '2026-08-19 22:40,Treadmill,11 items on it'),
        row('24 Dec', '14 items, 1 string of lights', true, 'chores.csv', '2026-12-24 19:05,Treadmill,14 items on it and one string of lights')] },
      { heading_zh: '證物二號：行事曆（示範資料）', rows: [
        row('Sun 10:00', 'Fold laundry (moved 6 times)', true, 'calendar.txt', '2026-12-27 Sun  10:00-10:15  Fold laundry (moved 6 times)'),
        row('Sun 15:00', 'Alphabetize the spice rack', false, 'calendar.txt', '2026-12-27 Sun  15:00-17:30  Alphabetize the spice rack')] },
    ],
    orders: [
      { en: 'Move the 14 things from the treadmill to the bed', zh: '把跑步機上的十四件東西搬到床上', due: '2026-12-28T09:00', proof: 'chores.csv' },
      { en: 'Call Mom, and let the call log see it', zh: '打給媽媽，讓通話紀錄也看到', due: '2026-12-28T13:00', proof: 'calls.csv' },
    ],
    says: says({
      hope: ['In March you said, just this one shirt.', '三月的時候你說，就這一件襯衫。'],
      hurt: ['At Christmas you hung lights on me. I thought it was a date!', '聖誕節你在我身上掛燈，我還以為是約會！'],
      shout: ['A DATE!', '約會！'],
      exhibit_a: ['Exhibit A. By August, one shirt had ten friends.', '證物一號。到了八月，一件襯衫有了十個朋友。'],
      excuse: ['It was a very lonely shirt!', '那件襯衫很寂寞啊！'],
      exhibit_b: ['Exhibit B. Fold laundry, fifteen minutes. Moved six times.', '證物二號。摺衣服，十五分鐘。改期六次。'],
      plea: ['You can leave the lights.', '燈……可以留著。'],
      sentence: ['Fourteen things off by nine. And call your mother by one.', '十四件，九點前搬走。一點前，打給媽媽。'],
    }),
  },
], [
  { files: ['chores.csv', 'calls.csv', 'messages.csv'], reason: 'Both open orders, and the parcel.' },
  {
    adjourn: false, note_en: '', note_zh: '',
    checks: [
      { order_id: '2-1', status: 'done', file: 'chores.csv', quote: '2026-12-28 08:20,Treadmill,0 items on it' },
      { order_id: '2-2', status: 'done', file: 'calls.csv', quote: '2026-12-28 12:10,Mom,outgoing,23 min' },
    ],
    title_en: 'The Parcel at Reception', title_zh: '櫃台的包裹', accuser: 'phone',
    charge_en: 'Leaving a parcel at the front desk until it joined the staff.', charge_zh: '把包裹丟在櫃台，丟到它變成員工。',
    exhibits: [
      { heading_zh: '證物一號：大樓訊息（示範資料）', rows: [
        row('25 Dec', 'At the front desk', false, 'messages.csv', 'Your parcel is at the front desk.'),
        row('28 Dec', 'Still at the front desk', true, 'messages.csv', 'Your parcel is still at the front desk.')] },
      { heading_zh: '證物二號：通話紀錄（示範資料）', rows: [
        row('Mom', '23 min', false, 'calls.csv', '2026-12-28 12:10,Mom,outgoing,23 min'),
        row('Front desk', 'Started to feel like staff', true, 'messages.csv', 'It has started to feel like staff.')] },
    ],
    orders: [{ en: 'Pick up the parcel on your way in', zh: '回家時順路把包裹領走', due: '2026-12-29T19:30', proof: 'messages.csv' }],
    says: says({
      hope: ['On Christmas Day they wrote: your parcel is here.', '聖誕節那天他們寫：你的包裹到了。'],
      hurt: ['Three days later they wrote again. It is still there!', '三天後他們又寫了一次。它還在那裡！'],
      shout: ['STILL!', '還在！'],
      exhibit_a: ['Exhibit A. Two messages from the front desk. Same parcel.', '證物一號。櫃台傳了兩則訊息，同一個包裹。'],
      excuse: ['I was building the suspense!', '我是在醞釀驚喜！'],
      exhibit_b: ['Exhibit B. It has started to feel like staff.', '證物二號。它開始覺得自己是員工了。'],
      plea: ['It came for Christmas. Nobody came for it.', '它為聖誕節而來，卻沒有人來接它。'],
      sentence: ['Bring it home tomorrow by seven thirty. It has waited long enough.', '明晚七點半前帶它回家。它等夠久了。'],
    }),
  },
]];
