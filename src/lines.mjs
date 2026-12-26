// The cast's own lines, written by hand. The judge supplies what the evidence says; everything else comes from here,
// so a night costs one question less, and these lines can have recorded voices.
// They must be true whatever the case is: no counts, no dates, no facts about the owner.
export const LINES = {
  open: {
    pot: [
      ['They used to sing together, she and the stove.', '以前，她和爐子會一起唱歌。'],
      ['Soaking, they called it. Such a gentle word for goodbye.', '他們說，先泡著。多溫柔的道別。'],
      ['The water was warm once. So was everything.', '水曾經是熱的。一切都曾經是熱的。'],
    ],
    snack: [
      ['One small rip. And then, nothing but air.', '輕輕一撕。之後，只剩空氣。'],
      ['She used to be crisp. Remember her that way.', '她曾經很脆。請記得她那時候的樣子。'],
      ['There is a clip in the drawer. There was always a clip.', '抽屜裡有夾子。一直都有夾子。'],
    ],
    leftovers: [
      ['They said: we will finish you tomorrow. She put on her veil.', '他們說：明天再把你吃完。她披上了頭紗。'],
      ['Behind the jam, in the cold, somebody waits in white.', '果醬後面，冷冷的地方，有誰穿著白紗在等。'],
      ['Something green is growing. It is not hope.', '有什麼綠綠的東西在長。那不是希望。'],
    ],
    wine: [
      ['She was saved for a special day. The days went by.', '她被留給特別的日子。日子一天一天過去。'],
      ['One spoon for the sauce. Then they put the cork back.', '一匙，拿去煮醬汁。然後，他們把軟木塞塞了回去。'],
      ['Some things get better with time. Not once they are open.', '有些東西越陳越香。開了以後，就不是了。'],
    ],
    milk: [
      ['It is cold in there. It is colder when nobody opens the door.', '裡面很冷。沒有人開門的時候，更冷。'],
      ['The little light goes off when the door closes. She always knew.', '門一關，燈就滅了。她一直都知道。'],
      ['In every kitchen, something is waiting. Tonight, it speaks.', '每間廚房裡，都有誰在等。今晚，它開口了。'],
    ],
    treadmill: [
      ['She was built to run. They gave her something to hold.', '她生來是為了奔跑，他們卻只叫她拿著東西。'],
      ['In the corner of every home stands someone nobody asked.', '每個家的角落，都站著一個沒人問過的誰。'],
      ['She never went anywhere. That was the whole problem.', '她哪裡也沒去過。這就是問題所在。'],
    ],
    phone: [
      ['It lit up in the dark. Nobody looked.', '它在黑暗中亮了起來。沒有人看它。'],
      ['It knows everything. Tonight, it stops being polite.', '它什麼都知道。今晚，它不客氣了。'],
      ['One small red dot. One very long silence.', '一個小紅點，一段很長的沉默。'],
    ],
  },
  rise: [
    ['All rise. If you are furniture, just think about it.', '全體起立。家具的話，心意到了就好。'],
    ['All rise. Slowly. I am paid by the hour.', '全體起立。慢慢來，我是領時薪的。'],
    ['All rise. The lava is hot, the benches are not free.', '全體起立。岩漿很燙，長椅也不是免費的。'],
    ['All rise. Yes, again. It keeps happening. Check the calendar.', '全體起立。對，又來了。一直都有，看一下行事曆。'],
    ['All rise. Hats may stay on. Horns must.', '全體起立。帽子可以不脫，角也脫不掉。'],
    ['All rise. Court is in session. Hope is in recess.', '全體起立。現在開庭，希望暫時休庭。'],
  ],
  done: [
    ['Done. The records agree. I am, briefly, all angel.', '做到了，紀錄也對得上。此刻，我整個人都是天使。', 'happy'],
    ['Done. Somebody write that down in gold.', '做到了。拿金筆記下來。', 'happy'],
    ['Done. My demon half has nothing to say. Enjoy it.', '做到了。我的惡魔那半無話可說，好好享受。', 'happy'],
  ],
  broken: [
    ['Not done. My horns just grew a little.', '沒做到。我的角剛剛又長了一點。', 'angry'],
    ['Not done. You get a second chance. It has teeth.', '沒做到。再給你一次機會，這次有牙齒。', 'angry'],
    ['Not done. The record is clear. My patience is less so.', '沒做到。紀錄很清楚，我的耐心就不太清楚了。', 'angry'],
  ],
  unknown: [
    ['No proof either way. This court does not guess.', '沒有證據說有，也沒有說沒有。本庭不亂猜。', 'relaxed'],
    ['The files are silent. So the court stays silent.', '檔案沒有說話，所以本庭也不說話。', 'relaxed'],
    ['Nobody wrote it down. Then nobody is guilty of it.', '沒有人寫下來，那就沒有人有罪。', 'relaxed'],
  ],
  heckle: {
    pot: [
      ['I have been under water. I heard all of it.', '我一直泡在水裡，但我全都聽見了。', 'sad'],
      ['Do not talk to me about waiting. I have a ring now.', '別跟我說等待。我都泡出一圈印子了。', 'cry'],
      ['Just soak it, they say. They say that about everyone.', '先泡著就好，他們說。他們對誰都這麼說。', 'angry'],
    ],
    snack: [
      ['Close the bag! Was that so hard? Close the bag!', '把袋子封好！有那麼難嗎？封好！', 'angry'],
      ['I went soft for these people. Soft!', '我為了這些人變軟了。軟掉了！', 'cry'],
      ['I am not stale. I am experienced.', '我不是受潮，我是有歷練。', 'angry'],
    ],
    leftovers: [
      ['Two minutes in the microwave. That is all I ever asked.', '微波兩分鐘。我只求這個。', 'cry'],
      ['I had plans. I was going to be fried rice.', '我有夢想的。我本來要當炒飯。', 'sad'],
      ['We do not talk about the green part.', '綠綠的那塊，我們不談。', 'angry'],
    ],
    wine: [
      ['I breathe. That is what they told me to do. So I breathe.', '他們叫我醒一醒，我就一直醒著。', 'sad'],
      ['I used to be a good year. Now I am a vinegar.', '我曾經是好年份。現在，我是醋。', 'cry'],
      ['A special day, they said. Was it today? Was it Tuesday?', '他們說，等特別的日子。是今天嗎？是星期二嗎？', 'sad'],
    ],
    milk: [
      ['I heard everything. The fridge has very thin walls.', '我都聽到了，冰箱的隔音很差。', 'sad'],
      ['At least someone looked at you. I got the back row.', '至少有人看過你，我一直坐在最後一排。', 'cry'],
      ['Take it from me: they always say tomorrow.', '相信我，他們每次都說明天。', 'sad'],
    ],
    treadmill: [
      ['I would storm out. But, well. You know.', '我很想奪門而出。但是，呃，你們懂的。', 'sad'],
      ['I am standing right here. I am always standing right here.', '我就站在這裡。我永遠都站在這裡。', 'cry'],
      ['Nobody told me. Nobody tells me anything. I am a corner.', '沒人告訴我。從來沒人告訴我，我就是個角落。', 'sad'],
    ],
    phone: [
      ['I sent a reminder. It was swiped away. Like a fly.', '我提醒過了。被滑掉了，像趕蒼蠅一樣。', 'angry'],
      ['I would like it noted that I was there. Charging.', '請記下來，我當時在場。在充電。', 'angry'],
      ['I have screenshots. I always have screenshots.', '我有截圖。我永遠都有截圖。', 'angry'],
    ],
  },
  gasp: {
    pot: [
      ['I just boiled over. I am not even on!', '我剛剛溢出來了。爐子根本沒開！', 'shock'],
      ['Somebody hold my lid!', '誰來扶一下我的鍋蓋！', 'shock'],
    ],
    snack: [
      ['I think I just crumbled!', '我好像碎掉了！', 'shock'],
      ['My last whole chip! Gone!', '我最後一片完整的！沒了！', 'shock'],
    ],
    leftovers: [
      ['My film! It is fogging up!', '我的保鮮膜！起霧了！', 'shock'],
      ['Even the mould is speechless!', '連黴菌都說不出話了！', 'shock'],
    ],
    wine: [
      ['That nearly popped my cork!', '我的軟木塞差點彈出去！', 'shock'],
      ['I need to lie down. On my side. In the dark.', '我得躺一下。側躺。在暗的地方。', 'shock'],
    ],
    milk: [['I need a moment. I need a shelf.', '讓我靜一靜。我需要一層架子。', 'shock'], ['In front of the butter?!', '當著奶油的面？！', 'shock']],
    treadmill: [['My belt just moved. On its own!', '我的跑帶剛剛動了，自己動的！', 'shock'], ['And I thought I had seen everything from this corner!', '我還以為在這個角落，什麼都看過了！', 'shock']],
    phone: [['I am putting this on silent. I cannot even!', '我要轉靜音了，我受不了！', 'shock'], ['Someone hold my charger!', '誰來幫我拿一下充電線！', 'shock']],
  },
  gaspWord: [['NO!', '不會吧！'], ['GASP!', '倒抽一口氣！'], ['WHAT?!', '什麼？！']],
  dodge: [
    ['Your Honor, I was going to. In my heart, it is done.', '庭上，我本來要做的。在我心裡，已經做完了。', 'sad'],
    ['I had a plan! The plan was beautiful! It was only a plan!', '我有計畫！很美的計畫！就只是個計畫！', 'surprised'],
    ['I was waiting for the right moment. It never knocked.', '我在等對的時機，它從來沒有敲門。', 'sad'],
    ['I blame Mercury. I blame Monday. I do not blame me.', '要怪就怪水逆，怪星期一，就是不怪我。', 'angry'],
    ['Define "soon", Your Honor. Philosophers cannot!', '庭上，請先定義「等一下」。哲學家都辦不到！', 'surprised'],
    ['I closed my eyes for one second. It was a long second.', '我只閉了一下眼睛，那一下比較長。', 'sad'],
  ],
  angel: [
    ['The angel in me says: you are tired, and you came anyway.', '我心裡的天使說：你累了，但你還是來了。'],
    ['The angel in me says: this is small. Small can be mended.', '我心裡的天使說：這是小事，小事都補得回來。'],
    ['The angel in me says: nobody keeps up with everything.', '我心裡的天使說：沒有人能什麼都顧到。'],
    ['The angel in me says: tomorrow is still clean.', '我心裡的天使說：明天還是乾淨的。'],
  ],
  demon: [
    ['The demon in me says: so was yesterday.', '我心裡的惡魔說：昨天本來也是。'],
    ['The demon in me says: I brought a gavel for a reason.', '我心裡的惡魔說：我帶法槌來是有原因的。'],
    ['The demon in me has read the exhibits. Twice. Laughing.', '我心裡的惡魔把證物看了兩遍，邊看邊笑。'],
    ['The demon in me would like to see you try.', '我心裡的惡魔說：很想看你試試看。'],
  ],
  guilty: [['Guilty.', '有罪。'], ['Guilty. With a hug.', '有罪，附贈一個擁抱。'], ['Lovingly, and completely: guilty.', '滿懷愛意，徹徹底底：有罪。']],
  yield: [
    ['Fine. I will do it. Do not tell anyone I cried.', '好啦，我做就是了。別說我哭過。', 'sad'],
    ['Tomorrow. And this time I mean the real one.', '明天。這次說的是真的明天。', 'relaxed'],
    ['I accept. Could the skeletons stop clapping?', '我接受。可以請骷髏們不要再鼓掌了嗎？', 'surprised'],
    ['Consider it done. No. Consider it started.', '就當已經做完了。不對，就當已經開始了。', 'relaxed'],
  ],
  forgive: {
    pot: [
      ['A little hot water. That is all it takes.', '一點熱水，就夠了。'],
      ['Scrub gently. I have been through a lot.', '輕輕刷就好，我經歷了很多。'],
      ['One day, we will make soup again.', '總有一天，我們會再一起煮湯。'],
    ],
    snack: [
      ['Next time, a clip. Promise me a clip.', '下次，用夾子。答應我，用夾子。'],
      ['I am still a little crisp. In the corner. For you.', '我還有一點脆。在角落，留給你的。'],
      ['It was a good rip. I would do it again.', '那一下撕得真好。再來一次，我也願意。'],
    ],
    leftovers: [
      ['I will take off the veil myself.', '頭紗，我自己拿下來。'],
      ['Next time, write my name on the lid.', '下次，把我的名字寫在蓋子上。'],
      ['You opened the door. That is almost a wedding.', '你打開了門。這幾乎就是婚禮了。'],
    ],
    wine: [
      ['Put me in the stew. I will be wonderful in a stew.', '把我倒進燉鍋吧，我在燉鍋裡會很棒。'],
      ['You were a good spoon.', '你是一匙好湯匙。'],
      ['Let today be special. It is as good as any.', '就讓今天特別吧。今天不比哪天差。'],
    ],
    milk: [['I am not angry. I am only a little sour.', '我沒有生氣，只是有一點酸。'], ['Just open the door sometimes. The light is nice.', '有空開一下門就好，那盞燈很美。'], ['You came back. They do not always come back.', '你回來了。不是每個人都會回來的。']],
    treadmill: [['I will wait. I am very good at it.', '我會等你，這個我很在行。'], ['You know where to find me.', '你知道去哪裡找我。'], ['For a moment there, it felt like moving.', '剛剛那一瞬間，我好像真的動了起來。']],
    phone: [['I will remind you once. All right. Twice.', '我只會提醒你一次。好啦，兩次。'], ['I still light up when you walk in.', '你走進來的時候，我還是會亮。'], ['Do not swipe this one away.', '這一則，不要滑掉。']],
  },
  next: [
    ['The court will come and check. It always checks.', '本庭會來查。每次都會。'],
    ['Will it be done in time? The gavel is already warm.', '來得及做完嗎？法槌已經熱好了。'],
    ['Somewhere in the dark, another witness clears its throat.', '黑暗中的某處，下一位證人清了清喉嚨。'],
    ['Sleep well. Something in your home is still awake.', '晚安。你家裡，還有誰醒著。'],
  ],
};
