// Written answers for the demo household, in the exact shape Claude returns, so the demo runs with no account and costs nothing.
const L = (who, en, zh, mood = 'neutral', move = 'none', word = '', word_zh = '', card = 'none') => ({ who, en, zh, mood, move, word, word_zh, card });
const row = (left, right, damning, file, quote) => ({ left, right, damning, source: { file, quote } });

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
  },
  { lines: [
    L('narrator', 'She was built to run. They gave her a shirt to hold.', '她生來是為了奔跑。他們卻只給她一件襯衫。'),
    L('shen', 'All rise. The treadmill is present. So is everything you own.', '全體起立。跑步機到了，你的全部家當也到了。'),
    L('luci', 'First, last night. The milk is gone, and the carton is clean.', '先看昨晚的判決。牛奶倒了，紙盒也洗了。', 'happy'),
    L('milk', 'You rinsed me. You used warm water.', '你把我洗乾淨了……還用了溫水。', 'hope', 'side', 'WARM!', '溫水！'),
    L('luci', 'Your call to Mom: no record. This court will not guess.', '打給媽媽那通：沒有紀錄。本庭不亂猜。', 'relaxed'),
    L('luci', 'And the laundry? Fourteen items. Still there.', '那衣服呢？十四件，還在。', 'angry', 'eyes', 'STILL?', '還在？'),
    L('treadmill', 'In March you said, just this one shirt.', '三月的時候你說，就這一件襯衫。', 'cry'),
    L('kro', 'It was a very lonely shirt!', '那件襯衫很寂寞啊！', 'surprised'),
    L('seth', 'Exhibit A. By August, it had ten friends.', '證物一號。到了八月，它有了十個朋友。', 'neutral', 'none', '', '', 'exhibit_a'),
    L('treadmill', 'At Christmas, you hung lights on me. I thought it was a date.', '聖誕節你在我身上掛燈。我還以為是約會。', 'shock', 'triple', 'A DATE?!', '約會？！'),
    L('phone', 'I would like it noted that I was also there. Charging.', '我要補充，我當時也在場。在充電。', 'angry'),
    L('seth', 'Exhibit B. Fold laundry, fifteen minutes. Moved six times.', '證物二號。摺衣服，十五分鐘。改期六次。', 'neutral', 'none', '', '', 'exhibit_b'),
    L('kro', 'The spices were in the wrong order. Lives were at stake.', '香料的順序錯了，人命關天。', 'angry', 'side', 'PAPRIKA!', '紅椒粉！'),
    L('luci', 'The angel in me says: you did save the milk.', '我心裡的天使說：你確實救了牛奶。', 'relaxed'),
    L('luci', 'The demon in me says: lovely spice rack. Guilty.', '我心裡的惡魔說：香料架真美。有罪。', 'angry', 'guilty'),
    L('luci', 'Fourteen things, off by nine. One trip will do.', '十四件，明早九點前搬走。一趟就夠。', 'relaxed', 'none', '', '', 'verdict'),
    L('treadmill', 'You can leave the lights.', '燈……可以留著。', 'hope'),
    L('narrator', 'Tomorrow: a parcel, a front desk, and a very patient box.', '明晚：一個包裹，一個櫃台，和一只很有耐心的紙箱。'),
  ], next_en: 'A parcel waits at the front desk.', next_zh: '有個包裹在櫃台等。' },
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
  },
  { lines: [
    L('narrator', 'It came for Christmas. Nobody came for it.', '它為聖誕節而來，卻沒有人來接它。'),
    L('shen', 'All rise. Yes, the treadmill can now rise too.', '全體起立。對，跑步機現在也站得起來了。'),
    L('luci', 'Zero items on the treadmill. I read it twice.', '跑步機上零件衣服。我看了兩遍。', 'surprised'),
    L('treadmill', 'I can feel my belt again.', '我又感覺得到我的跑帶了。', 'hope', 'side', 'FREE!', '自由了！'),
    L('luci', 'And you called Mom. Twenty-three minutes.', '而且你打給媽媽了。二十三分鐘。', 'happy'),
    L('phone', 'I was there. I am not crying. That is condensation.', '我在場。我沒哭，那是水氣。', 'cry'),
    L('phone', 'But now I must accuse. There is a parcel downstairs.', '但我現在必須提告。樓下有一個包裹。', 'angry', 'eyes', 'PARCEL!', '包裹！'),
    L('kro', 'I was building the suspense!', '我是在醞釀驚喜！', 'surprised'),
    L('seth', 'Exhibit A. Two messages from the front desk. Same parcel.', '證物一號。櫃台傳了兩則訊息，同一個包裹。', 'neutral', 'none', '', '', 'exhibit_a'),
    L('seth', 'Exhibit B. It has started to feel like staff.', '證物二號。它開始覺得自己是員工了。', 'neutral', 'none', '', '', 'exhibit_b'),
    L('milk', 'They gave it a desk? I got a shelf.', '它有一張桌子？我只有一層架子。', 'shock', 'triple', 'A DESK?!', '桌子？！'),
    L('luci', 'The angel in me says: two good deeds in one day.', '我心裡的天使說：一天做了兩件好事。', 'relaxed'),
    L('luci', 'The demon in me says: guilty. But only a little.', '我心裡的惡魔說：有罪。但只有一點點。', 'angry', 'guilty'),
    L('luci', 'Bring it home tomorrow. It has waited long enough.', '明天帶它回家。它等夠久了。', 'relaxed', 'none', '', '', 'verdict'),
    L('narrator', 'Tomorrow: what is in the box? Even the box wants to know.', '明晚：箱子裡是什麼？連箱子自己都想知道。'),
  ], next_en: 'What is in the box?', next_zh: '箱子裡是什麼？' },
]];
