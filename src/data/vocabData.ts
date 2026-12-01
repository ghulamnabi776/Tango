export interface WordTranslation {
  urduMeaning: string;
  sindhiMeaning: string;
}

export interface KanjiDetails {
  kanji: string;
  onyomi: string;
  kunyomi: string;
  englishMeaning: string;
  urduMeaning: string;
  sindhiMeaning: string;
}

export const RAW_VOCAB_TEXT = `2000 core
1. それ (それ) - that, that one
2. 一つ (ひとつ) - one (thing)
3. 一 (いち) - one
4. 二 (に) - two
5. 二つ (ふたつ) - two (things)
6. 三 (さん) - three
7. 三つ (みっつ) - three (things)
8. 四つ (よっつ) - four (things)
9. 四 (し) - four
10. これ (これ) - this, this one
11. 四 (よん) - four
12. 五つ (いつつ) - five (things)
13. 五 (ご) - five
14. 六つ (むっつ) - six (things)
15. 六 (ろく) - six
16. 七 (なな) - seven
17. 七つ (ななつ) - seven (things)
18. 八 (はち) - eight
19. 八つ (やっつ) - eight (things)
20. なる (なる) - become
21. 九 (きゅう) - nine
22. 九つ (ここのつ) - nine (things)
23. 十 (じゅう) - ten
24. 百 (ひゃく) - hundred
25. 千 (せん) - thousand
26. 万 (まん) - ten thousand
27. 円 (えん) - circle
28. 円 (えん) - yen
29. 時 (とき) - time
30. する (する) - do, make
31. 時々 (ときどき) - sometimes
32. 日 (にち) - day
33. 六日 (むいか) - six days, 6th of the month
34. 三日 (みっか) - three days, 3rd of the month
35. 五日 (いつか) - five days, 5th of the month
36. 八日 (ようか) - eight days, 8th of the month
37. 二十日 (はつか) - 20 days, 20th of the month
38. 二日 (ふつか) - two days, 2nd of the month
39. 九日 (ここのか) - nine days, 9th of the month
40. ところ (ところ) - place
41. 一日 (ついたち) - 1st of the month
42. 十日 (とおか) - ten days, 10th of the month
43. 七日 (なのか) - seven days, 7th of the month
44. 四日 (よっか) - four days, 4th of the month
45. 月 (つき) - moon
46. 水 (みず) - water
47. 金 (かね) - money
48. 日曜日 (にちようび) - Sunday
49. 土曜日 (どようび) - Saturday
50. やる (やる) - do
51. 金曜日 (きんようび) - Friday
52. 月曜日 (げつようび) - Monday
53. 木曜日 (もくようび) - Thursday
54. 曜日 (ようび) - day of the week
55. 火曜日 (かようび) - Tuesday
56. 水曜日 (すいようび) - Wednesday
57. 週 (しゅう) - week
58. 年 (とし) - year, age
59. 分かる (わかる) - understand
60. そう (そう) - in such manner, that way
61. 何 (なに) - what, which
62. 先 (さき) - ahead, first
63. 今年 (ことし) - this year
64. 今 (いま) - now
65. 今日 (きょう) - today
66. 今月 (こんげつ) - this month
67. 今週 (こんしゅう) - this week
68. 来る (くる) - come
69. 来年 (らいねん) - next year
70. もう (もう) - already, yet
71. 行く (いく) - go
72. 帰る (かえる) - return, go back
73. 大きい (おおきい) - big
74. 小さい (ちいさい) - small
75. 少ない (すくない) - few, little
76. 少し (すこし) - a little, a little while (polite)
77. 多い (おおい) - lots of
78. 多分 (たぶん) - probably, perhaps
79. 上げる (あげる) - raise, improve
80. よく (よく) - often
81. 上る (のぼる) - go up, climb up
82. 上 (うえ) - up, above
83. 下 (した) - under, below
84. 右 (みぎ) - right
85. 左 (ひだり) - left
86. 方 (ほう) - direction, side
87. 大人 (おとな) - adult
88. 人 (ひと) - person
89. 一人 (ひとり) - one, one person
90. どう (どう) - how, what
91. 入れる (いれる) - put in
92. 入る (はいる) - enter
93. 出る (でる) - go out, leave
94. できる (できる) - can do, be good at
95. 出す (だす) - take out, turn in
96. 本 (ほん) - book, volume
97. 休む (やすむ) - take a day off, take a break
98. 体 (からだ) - body, health
99. 目 (め) - eye
100. どこ (どこ) - where
101. 口 (くち) - mouth
102. 耳 (みみ) - ear, hearing
103. 上手 (じょうず) - skilled, good
104. 手 (て) - hand
105. 足 (あし) - leg, foot
106. 空く (すく) - become empty, become less crowded
107. 男 (おとこ) - man, male
108. 女 (おんな) - woman, girl
109. 子供 (こども) - child, kid
110. あげる (あげる) - give
111. 好き (すき) - favorite, liked
112. 大好き (だいすき) - love
113. 私 (わたし) - I
114. 友達 (ともだち) - friend, companion
115. 家 (うち) - house, home, my family
116. 気 (き) - spirit, temperament
117. 元気 (げんき) - healthy, energetic
118. 天気 (てんき) - weather
119. 晴れる (はれる) - be sunny, clear up
120. こう (こう) - like this, this kind of
121. 昨日 (きのう) - yesterday
122. 開ける (あける) - open, unlock
123. 開く (ひらく) - open を/が
124. 閉じる (とじる) - close (book, eyes, etc.)
125. 閉める (しめる) - shut, close
126. 閉まる (しまる) - be shut, be closed
127. 聞く (きく) - hear, ask
128. 時間 (じかん) - time, hour
129. 高い (たかい) - high, tall
130. くれる (くれる) - give (to me)
131. 安い (やすい) - inexpensive, cheap
132. 低い (ひくい) - low, short
133. 前 (まえ) - front, before
134. 後 (あと) - after
135. 後ろ (うしろ) - back, behind
136. 午後 (ごご) - afternoon, p.m.
137. 午前 (ごぜん) - morning, a.m.
138. 朝 (あさ) - morning
139. 昼 (ひる) - daytime, midday, lunch
140. かなり (かなり) - fairly, rather
141. 晩 (ばん) - evening (usually from sunset to bedtime)
142. 今晩 (こんばん) - this evening, tonight
143. 夜 (よる) - night (from sunset to sunrise)
144. 食べる (たべる) - eat
145. 飲む (のむ) - drink
146. ご飯 (ごはん) - cooked rice, meal
147. 買う (かう) - buy
148. 見る (みる) - see, look at
149. 見せる (みせる) - show
150. もっと (もっと) - more
151. 見つける (みつける) - find (something)
152. 見える (みえる) - be visible
153. 見つかる (みつかる) - be found, be caught
154. 言う (いう) - say, tell
155. 話す (はなす) - speak, tell
156. 読む (よむ) - read
157. 漢字 (かんじ) - Chinese character
158. 書く (かく) - write
159. 覚える (おぼえる) - memorize, learn
160. そこ (そこ) - there
161. 会う (あう) - meet
162. 仕事 (しごと) - work, job
163. 場合 (ばあい) - situation, case
164. 車 (くるま) - car, automobile
165. 電車 (でんしゃ) - train
166. 駅 (えき) - railway station
167. 道 (みち) - way, road, street
168. 他 (ほか) - other
169. 止める (やめる) - stop, give up, abolish
170. ここ (ここ) - here
171. 歩く (あるく) - walk, go on foot
172. 走る (はしる) - run
173. 近く (ちかく) - near, close to
174. 近い (ちかい) - near, close
175. 近く (ちかく) - vicinity, nearby
176. 遠い (とおい) - far, distant
177. 長い (ながい) - long
178. 短い (みじかい) - short, brief
179. 広い (ひろい) - wide, big
180. もらう (もらう) - receive
181. 全部 (ぜんぶ) - all, wholly
182. 国 (くに) - country
183. 白い (しろい) - white, blank (for paper)
184. 赤い (あかい) - red
185. 部屋 (へや) - room
186. 米 (こめ) - rice (grain)
187. まだ (まだ) - (not) yet, still
188. ある (ある) - exist, possess
189. 無い (ない) - to not be
190. とても (とても) - very
191. 作る (つくる) - make, create
192. 使う (つかう) - use
193. 消す (けす) - erase, turn off
194. 売る (うる) - sell を
195. 店 (みせ) - shop, store
196. 春 (はる) - spring
197. 夏 (なつ) - summer
198. 秋 (あき) - autumn, fall
199. 冬 (ふゆ) - winter
200. みんな (みんな) - all, everybody
201. 暑い (あつい) - hot (temperature of the air)
202. 熱い (あつい) - hot (things, touch)
203. 寒い (さむい) - cold (temperature of the air)
204. 暖かい (あたたかい) - warm
205. 新しい (あたらしい) - new
206. 古い (ふるい) - old
207. 良い (いい) - good
208. 悪い (わるい) - bad
209. 思う (おもう) - think
210. いつも (いつも) - always
211. 忘れる (わすれる) - forget, leave behind
212. 考える (かんがえる) - think, consider
213. 決める (きめる) - decide, agree upon
214. 決まる (きまる) - be decided
215. 知る (しる) - (get to) know, realize
216. 一番 (いちばん) - most
217. 住む (すむ) - live, reside
218. 名前 (なまえ) - name
219. 食べ物 (たべもの) - food
220. いつ (いつ) - when
221. 飲み物 (のみもの) - beverage, drink
222. 重い (おもい) - heavy, serious (illness)
223. 軽い (かるい) - light, light weight
224. 送る (おくる) - send
225. 取る (とる) - take, get
226. 待つ (まつ) - wait, wait for
227. 持つ (もつ) - have, possess
228. 気持ち (きもち) - feeling (about something, emotion)
229. 生きる (いきる) - live (one's life)
230. どちら (どちら) - which
231. 先生 (せんせい) - teacher (respectful title)
232. 大学 (だいがく) - university, college
233. 学生 (がくせい) - student
234. 大学生 (だいがくせい) - university student
235. 学校 (がっこう) - school
236. 高校生 (こうこうせい) - high school student
237. 教える (おしえる) - teach, tell
238. 勉強 (べんきょう) - study
239. 強い (つよい) - strong
240. どれ (どれ) - what, which
241. 弱い (よわい) - weak
242. 引く (ひく) - pull, draw
243. 質問 (しつもん) - question
244. 難しい (むずかしい) - difficult
245. 数 (かず) - (the) number
246. 勝つ (かつ) - win
247. 負ける (まける) - lose, be defeated
248. 本当に (ほんとうに) - really, truly
249. 要る (いる) - need, require
250. ドア (ドア) - door
251. 時計 (とけい) - clock, watch
252. 払う (はらう) - pay
253. 切る (きる) - cut
254. 変える (かえる) - to change (st)
255. 乗る (のる) - ride, take
256. 着る (きる) - wear, put on
257. 立つ (たつ) - stand, rise
258. 座る (すわる) - sit, sit down
259. 次 (つぎ) - next
260. 喋る (しゃべる) - chat, talk
261. 動く (うごく) - move (が)
262. 働く (はたらく) - to work
263. 早い (はやい) - early
264. 速い (はやい) - fast
265. 遅い (おそい) - slow, late
266. 始める (はじめる) - begin, start を
267. 始まる (はじまる) - begin が
268. 終わる (おわる) - finish, end
269. 終わり (おわり) - end, conclusion
270. テーブル (テーブル) - table
271. 去年 (きょねん) - last year
272. 紙 (かみ) - paper
273. 楽しむ (たのしむ) - enjoy
274. 楽しい (たのしい) - fun, enjoyable
275. 歌う (うたう) - sing
276. 欲しい (ほしい) - want, desire
277. 色 (いろ) - color
278. 茶色 (ちゃいろ) - light brown
279. すぐ (すぐ) - at once, soon
280. ゲーム (ゲーム) - game
281. 書き直す (かきなおす) - rewrite
282. 直る (なおる) - be repaired, return to normal
283. 線 (せん) - line, route (trainなど)
284. 曲がる (まがる) - turn
285. 同じ (おなじ) - same, identical
286. 違う (ちがう) - differ, be wrong
287. 図書館 (としょかん) - library
288. 泊まる (とまる) - stay overnight
289. 遊ぶ (あそぶ) - have a good time, play
290. どうして (どうして) - why
291. 服 (ふく) - clothes
292. お父さん (おとうさん) - father
293. 父 (ちち) - (speaker's)father
294. お母さん (おかあさん) - mother
295. 母 (はは) - (speaker's) mother
296. 親 (おや) - parent
297. 姉 (あね) - older sister
298. お姉さん (おねえさん) - older sister
299. 妹 (いもうと) - younger sister
300. おなか (おなか) - stomach
301. 兄 (あに) - older brother
302. お兄さん (おにいさん) - older brother
303. 弟 (おとうと) - younger brother
304. 娘 (むすめ) - daughter, girl
305. 息子 (むすこ) - son
306. 若い (わかい) - young
307. 彼女 (かのじょ) - she, one's girlfriend
308. 彼 (かれ) - he, one's boyfriend
309. 結婚 (けっこん) - marriage
310. ミーティング (ミーティング) - meeting
311. 自転車 (じてんしゃ) - bicycle
312. 自分 (じぶん) - self, oneself
313. ご主人 (ごしゅじん) - (your) husband
314. 答える (こたえる) - answer, reply
315. 別 (べつ) - another, different
316. 病気 (びょうき) - illness
317. 死ぬ (しぬ) - die
318. 痛い (いたい) - painful
319. 酒 (さけ) - alcoholic drink, Japanese rice wine
320. つける (つける) - switch on
321. 一杯 (いっぱい) - full
322. 飛ぶ (とぶ) - fly
323. 飛行機 (ひこうき) - airplane
324. お願い (おねがい) - request, wish
325. 続く (つづく) - continue, follow が
326. 日記 (にっき) - diary
327. 首 (くび) - neck
328. 頭 (あたま) - head
329. 顔 (かお) - face
330. あれ (あれ) - that over there
331. 感じる (かんじる) - feel, sense
332. 探す (さがす) - search for, look for
333. 落ちる (おちる) - fall, go down
334. お手洗い (おてあらい) - bathroom (polite)
335. 冷たい (つめたい) - cold (things, touch)
336. 汚い (きたない) - dirty
337. 太い (ふとい) - thick, fat
338. 曇る (くもる) - become cloudy
339. 神 (かみ) - god, spirit
340. まずい (まずい) - bad-tasting, bad
341. 建てる (たてる) - build, erect
342. 置く (おく) - put, leave
343. 辺 (へん) - vicinity, part
344. 黄色い (きいろい) - yellow
345. 一緒に (いっしょに) - together, at the same time
346. 緑 (みどり) - green, foliage
347. 易しい (やさしい) - easy, simple
348. 留学生 (りゅうがくせい) - student studying abroad
349. 戻る (もどる) - return, turn back
350. そば (そば) - side, vicinity
351. 起きる (おきる) - get up, get out of bed
352. 起こる (おこる) - happen
353. 起こす (おこす) - wake up (someone)
354. 起きる (おきる) - occur
355. 寝る (ねる) - sleep, go to sleep
356. 細い (ほそい) - thin, slender, narrow
357. 載せる (のせる) - place, put on
358. 締める (しめる) - tighten, fasten
359. 甘い (あまい) - sweet
360. こっち (こっち) - here
361. 辛い (からい) - spicy, salty
362. 優しい (やさしい) - gentle, kind
363. 夫 (おっと) - husband
364. 妻 (つま) - wife
365. 誰 (だれ) - who, whom
366. 愛する (あいする) - love, care for
367. 笑う (わらう) - laugh, smile
368. 酸っぱい (すっぱい) - sour
369. 言葉 (ことば) - word, language
370. よう (よう) - way, like, kind [the state of something]
371. 呼ぶ (よぶ) - call, name
372. 胸 (むね) - chest
373. 腰 (こし) - hip, lower back
374. 背 (せ) - height, stature
375. 片仮名 (かたかな) - katakana
376. 平仮名 (ひらがな) - hiragana
377. 悲しい (かなしい) - sad
378. 美しい (うつくしい) - beautiful
379. 授業 (じゅぎょう) - class, lesson
380. あそこ (あそこ) - over there
381. 手伝う (てつだう) - help, assist
382. 狭い (せまい) - narrow, restricted
383. 触る (さわる) - touch, feel
384. 嫌い (きらい) - dislike
385. 浴びる (あびる) - take a shower
386. 渇く (かわく) - become thirsty
387. 髪の毛 (かみのけ) - hair
388. 肩 (かた) - shoulder
389. 鼻 (はな) - nose
390. おいしい (おいしい) - tasty
391. 腕 (うで) - arm
392. 掛ける (かける) - hang, put on
393. 僕 (ぼく) - I (young male)
394. だめ (だめ) - no good
395. 大丈夫 (だいじょうぶ) - alright, okay
396. 風邪 (かぜ) - cold (illness)
397. きれい (きれい) - pretty
398. 嬉しい (うれしい) - happy, glad
399. なる (生る) (なる) - produce fruit, grow (on a tree)
400. ため (ため) - sake, purpose
401. より (より) - more, further
402. 七 (しち) - seven
403. 九 (く) - nine
404. 億 (おく) - hundred million
405. 寺 (てら) - buddhist temple
406. ドル (ドル) - dollar
407. 日 (ひ) - sun, sunlight, day
408. 火 (ひ) - fire
409. 木 (き) - tree, wood
410. 金 (きん) - gold, sum of money, Friday
411. システム (システム) - system
412. 十分 (じゅうぶん) - enough, plenty
413. 分 (ぶん) - amount, part, share
414. 分ける (わける) - divide into parts, sort, share
415. 分かれる (わかれる) - be divided, disperse, branch off
416. コンピュータ (コンピュータ) - computer
417. 何か (なにか) - something, some
418. 何 (なん) - what, which
419. まず (まず) - first (of all)
420. 先月 (せんげつ) - last month
421. やる (やる) - give (to animals, plants, etc.)
422. 先週 (せんしゅう) - last week
423. 今まで (いままで) - until now, so far
424. 来月 (らいげつ) - next month
425. 来週 (らいしゅう) - next week
426. ロボット (ロボット) - robot
427. 行う (おこなう) - do, carry out
428. 行き (いき) - going
429. 行き (ゆき) - going
430. 帰り (かえり) - return trip, going home
431. ほとんど (ほとんど) - almost, hardly
432. 大きさ (おおきさ) - size, dimensions
433. 大分 (だいぶ) - very, greatly
434. 中 (なか) - in, inside, middle
435. 少年 (しょうねん) - boy
436. パソコン (パソコン) - personal computer
437. 少しも (すこしも) - (not) one bit
438. 少々 (しょうしょう) - a little, a few (formal)
439. 多く (おおく) - many, much
440. 上がる (あがる) - go up, rise
441. もう (もう) - another, again
442. 上がる (あがる) - get nervous, get stage fright
443. 年上 (としうえ) - older, senior
444. 上り (のぼり) - going up, ascent
445. 下げる (さげる) - lower, turn down
446. プログラム (プログラム) - program
447. 下がる (さがる) - come down, hang (down), fall
448. 下りる (おりる) - go down, climb down
449. 下ろす (おろす) - bring down, take down, withdraw (money)
450. 下り (くだり) - downhill, going down
451. よく (よく) - well
452. 年下 (としした) - junior, younger person
453. 下る (くだる) - go down, go downward
454. 一方 (いっぽう) - one way
455. 方 (かた) - person (polite)
456. まま (まま) - as is, still (in the current state)
457. 二人 (ふたり) - two persons
458. 大人しい (おとなしい) - gentle, quiet, subdued
459. 人々 (ひとびと) - people (polite)
460. 一人で (ひとりで) - by oneself
461. テレビ (テレビ) - television
462. 外人 (がいじん) - foreigner, alien (less polite)
463. 外 (そと) - outside, open air
464. 休日 (きゅうじつ) - holiday, day off
465. 休み (やすみ) - rest, holiday, absence
466. ソフト (ソフト) - software, programme
467. 力 (ちから) - strength, power
468. 協力 (きょうりょく) - cooperation, collaboration
469. 人口 (じんこう) - population
470. 出口 (でぐち) - exit, exit ramp
471. ただ (ただ) - free
472. 入り口 (いりぐち) - entrance
473. 右手 (みぎて) - right hand
474. 左手 (ひだりて) - left hand
475. 下手 (へた) - not good at
476. これら (これら) - these
477. 足りる (たりる) - be enough, be sufficient
478. 足す (たす) - add, supplement (the same kind of thing)
479. 山 (やま) - mountain
480. 川 (かわ) - river, stream
481. いずれ (いずれ) - eventually, sometime
482. 空く (あく) - become available or vacant
483. 空手 (からて) - karate, empty hand
484. 空 (そら) - sky, weather
485. 海外 (かいがい) - overseas, abroad
486. あまり (あまり) - (not) really, (not) very
487. 海 (うみ) - sea, ocean
488. 毎日 (まいにち) - every day
489. 毎年 (まいとし) - every year (less formal)
490. 毎年 (まいねん) - every year (more formal)
491. なお (なお) - still, in addition
492. 毎週 (まいしゅう) - every week
493. 毎月 (まいつき) - every month
494. 石 (いし) - stone, small rock
495. 田んぼ (たんぼ) - rice field
496. ほぼ (ほぼ) - roughly, nearly
497. 花 (はな) - flower
498. 林 (はやし) - woods, grove
499. 森 (もり) - thick woods, forest
500. 子 (こ) - child, kid
501. サービス (サービス) - service, on the house
502. 女の子 (おんなのこ) - girl, baby girl
503. 男の子 (おとこのこ) - boy, baby boy
504. 私たち (わたしたち) - we
505. 達する (たっする) - attain, reach
506. グループ (グループ) - group
507. 家 (いえ) - house, home
508. 家内 (かない) - my wife
509. 客 (きゃく) - visitor, customer
510. 空気 (くうき) - air, atmosphere
511. ホテル (ホテル) - hotel
512. 気に入る (きにいる) - like, be pleased with
513. 人気 (にんき) - popularity
514. 雨 (あめ) - rain
515. 雪 (ゆき) - snow, snowfall
516. まとめる (まとめる) - gather together, summarize
517. 青い (あおい) - blue
518. 青 (あお) - blue, green, green light
519. 晴れ (はれ) - fine weather, clear sky
520. 明らか (あきらか) - clear, obvious
521. やはり (やはり) - as expected, also, still
522. 明るい (あかるい) - bright, cheerful
523. 明日 (あした) - tomorrow
524. 暗い (くらい) - dark, dreary, shadowy
525. 昨年 (さくねん) - last year (polite)
526. はっきり (はっきり) - clearly, distinctly
527. 一昨年 (おととし) - the year before last
528. 一昨日 (おととい) - day before yesterday
529. 東 (ひがし) - east, eastern
530. 西 (にし) - west, western
531. つまり (つまり) - in short, basically
532. 南 (みなみ) - south
533. 北 (きた) - north
534. 方向 (ほうこう) - direction, course
535. 向かう (むかう) - face, head toward, confront
536. ビル (ビル) - building (ローマ字)
537. 向こう (むこう) - the other side, the other party, opponent
538. 向く (むく) - turn, face, look
539. 開く (あく) - open が
540. 聞こえる (きこえる) - be heard, be audible
541. もちろん (もちろん) - of course, needless to say
542. 年間 (ねんかん) - period of one year
543. この間 (このあいだ) - the other day, recently
544. 間 (あいだ) - interval, space between
545. 人間 (にんげん) - human being, people
546. かつて (かつて) - once, formerly
547. 高さ (たかさ) - height
548. 最大 (さいだい) - biggest, largest
549. 初めて (はじめて) - first, for the first time
550. 最初 (さいしょ) - the beginning, first
551. スポーツ (スポーツ) - sport
552. 初め (はじめ) - beginning, start
553. 今後 (こんご) - after this, in the future (formal)
554. 後[のち] (のち) - after, afterwards (formal)
555. 最後 (さいご) - last, final
556. なぜ (なぜ) - why, for what reason
557. 明後日 (あさって) - day after tomorrow
558. 牛 (うし) - cattle, cow
559. 半分 (はんぶん) - half
560. 半年 (はんとし) - half a year
561. そのまま (そのまま) - like that, unchanged
562. 半月 (はんつき) - half a month
563. 半日 (はんにち) - half a day
564. 毎朝 (まいあさ) - every morning
565. 今朝 (けさ) - this morning
566. もし (もし) - if, in case of
567. 昼休み (ひるやすみ) - noon recess, lunch break
568. 昼前 (ひるまえ) - in the morning, before noon
569. 昼間 (ひるま) - daytime, day
570. 毎晩 (まいばん) - every evening
571. つもり (つもり) - intention, plan
572. 今夜 (こんや) - tonight, this evening
573. 昨夜 (ゆうべ) - last night, last evening
574. 夜中 (よなか) - midnight, dead of night
575. 夕方 (ゆうがた) - evening
576. やっと (やっと) - at last, finally (exclamation)
577. 昼食 (ちゅうしょく) - lunch (formal)
578. 朝食 (ちょうしょく) - breakfast (formal)
579. 夕食 (ゆうしょく) - supper (polite)
580. 夕飯 (ゆうはん) - evening meal, supper (かたい)
581. ニュース (ニュース) - news
582. 見方 (みかた) - view, way of looking
583. 花見 (はなみ) - cherry blossom viewing
584. 言い方 (いいかた) - way of speaking, expression
585. 話 (はなし) - talk, story
586. ずっと (ずっと) - the whole time, from start to finish
587. 読み (よみ) - reading, judgment, foresight
588. 読み方 (よみかた) - way to read, reading
589. 語る (かたる) - tell (a story), talk about
590. 言語 (げんご) - language, speech
591. ビデオ (ビデオ) - video
592. 英語 (えいご) - English
593. 文字 (もじ) - character, letter
594. ローマ字 (ろーまじ) - Roman alphabet
595. 字 (じ) - character, letter, handwriting
596. マンション (マンション) - (modern) apartment complex
597. 書き方 (かきかた) - how to write, way of writing
598. 覚める (さめる) - awake, wake up (目が)
599. 覚ます (さます) - awaken, wake up 目を
600. 大会 (たいかい) - mass meeting, tournament
601. しばらく (しばらく) - a short while, long time, for the time being
602. 会話 (かいわ) - conversation
603. 話し合う (はなしあう) - discuss, talk about
604. 合う (あう) - fit
605. 間に合う (まにあう) - be in time, serve (my) purpose なくても〜 do without
606. ガス (ガス) - gas
607. 会社 (かいしゃ) - company, corporation
608. 社会 (しゃかい) - society
609. 社員 (しゃいん) - staff member, employee
610. 仕方 (しかた) - way, method
611. うまい (うまい) - good at (informal)
612. 食事 (しょくじ) - meal, dinner (formal)
613. 火事 (かじ) - fire (emergency)
614. 大事 (だいじ) - important (thing)
615. 事故 (じこ) - accident, incident
616. サラリーマン (サラリーマン) - office worker, salaried worker, company employee
617. 工事 (こうじ) - construction work
618. 工場 (こうじょう) - factory, plant
619. 電話 (でんわ) - telephone, phone call
620. 電気 (でんき) - electricity, electric light
621. バス (バス) - bus
622. 車 (くるま) - car
623. 駅員 (えきいん) - station attendant
624. 通り (とおり) - boulevard, street
625. 通る (とおる) - pass, take (a road), go through
626. クラス (クラス) - class (ローマ字)
627. 通う (かよう) - go (a place) often, go to and from
628. 交通事故 (こうつうじこ) - traffic accident
629. 水道 (すいどう) - tap water, water supply
630. 車道 (しゃどう) - road, roadway (for vehicles)
631. トラック (トラック) - truck, lorry
632. 道路 (どうろ) - road, street
633. 土地 (とち) - land
634. 地図 (ちず) - map, atlas
635. 他 (た) - others, other things
636. パーティー (パーティー) - party
637. 止める (とめる) - stop (sth), turn off
638. 止まる (とまる) - come to a stop, cease
639. 止む (やむ) - cease, stop, let up
640. 歩道 (ほどう) - sidewalk, footpath
641. うまい (うまい) - delicious, tasty (informal)
642. 渡す (わたす) - hand over, carry across
643. 渡る (わたる) - cross, ford, go across
644. 年度 (ねんど) - fiscal year, school year
645. 今度 (こんど) - this time, next time
646. ガラス (ガラス) - glass (the material)
647. 何度 (なんど) - how many degrees, how many times
648. 最近 (さいきん) - lately, recent
649. 遠く (とおく) - great distance
650. 社長 (しゃちょう) - president (of a company)
651. コース (コース) - course, class, route
652. 会長 (かいちょう) - chairman, president
653. 長さ (ながさ) - length
654. 長男 (ちょうなん) - eldest son
655. 長女 (ちょうじょ) - eldest daughter
656. アパート (アパート) - apartment, flat
657. 広がる (ひろがる) - spread out, reach が
658. 広さ (ひろさ) - area, extent
659. 全体 (ぜんたい) - whole, total
660. 全く (まったく) - entirely, truly, indeed
661. レコード (レコード) - record
662. 安全 (あんぜん) - safety, security
663. 一部 (いちぶ) - part
664. 部分 (ぶぶん) - part, section
665. 国内 (こくない) - domestic, internal
666. どんどん (どんどん) - knock (sound)
667. 全国 (ぜんこく) - the whole country
668. 外国 (がいこく) - foreign country
669. 国会 (こっかい) - National Diet, parliament
670. 帰国 (きこく) - return to one's country
671. カメラ (カメラ) - camera
672. 外国人 (がいこくじん) - foreigner (polite)
673. 外国語 (がいこくご) - foreign language
674. 世界 (せかい) - world
675. 白 (しろ) - white
676. テープ (テープ) - tape, cassette
677. 黒い (くろい) - black
678. 黒 (くろ) - black
679. 赤ちゃん (あかちゃん) - baby
680. 赤 (あか) - red
681. ビール (ビール) - beer, lager
682. 銀行 (ぎんこう) - bank
683. 銀 (ぎん) - silver
684. 地下鉄 (ちかてつ) - subway
685. 牛肉 (ぎゅうにく) - beef
686. ページ (ページ) - page
687. 肉 (にく) - meat, flesh
688. 魚 (さかな) - fish
689. 分野 (ぶんや) - field, sphere
690. 野菜 (やさい) - vegetable
691. グラフ (グラフ) - graph, chart
692. 本屋 (ほんや) - bookstore, bookseller
693. 八百屋 (やおや) - vegetable store, greengrocer
694. そば屋 (そばや) - soba restaurant
695. たばこ屋 (たばこや) - cigarette shop, tobacco store
696. ポスト (ポスト) - mailbox
697. 茶 (ちゃ) - tea (plain form)
698. お茶 (おちゃ) - tea (polite)
699. 茶わん (ちゃわん) - rice bowl, tea cup
700. 味 (あじ) - taste, flavor
701. テスト (テスト) - test
702. 未来 (みらい) - future
703. 週末 (しゅうまつ) - weekend
704. 料理 (りょうり) - cooking; handling, management
705. 無理 (むり) - unreasonable, impossible, forced
706. あちこち (あちこち) - all over, here and there
707. なくす (なくす) - lose, get rid of
708. 無くなる (なくなる) - disappear, run short, get lost
709. 作文 (さくぶん) - composition, essay
710. 用いる (もちいる) - use, make use of
711. ゴルフ (ゴルフ) - golf
712. 用事 (ようじ) - things to do, errand, business
713. 交通費 (こうつうひ) - traveling expense, transportation cost
714. 消える (きえる) - be extinguished, disappear
715. 消しゴム (けしごむ) - (rubber) eraser
716. ラジオ (ラジオ) - radio
717. 売れる (うれる) - be sold, be in demand
718. 売り場 (うりば) - sales floor, department
719. 店員 (てんいん) - clerk, salesperson
720. 売店 (ばいてん) - kiosk, store
721. タクシー (タクシー) - taxi, cab
722. 商品 (しょうひん) - goods, commodities
723. 作品 (さくひん) - work of art, piece
724. 販売 (はんばい) - sale, selling
725. 二階 (にかい) - second floor, upstairs
726. ゆっくり (ゆっくり) - slowly
727. 段階 (だんかい) - stage, step
728. 階段 (かいだん) - steps, flight of stairs
729. 段々 (だんだん) - gradually, one after another
730. 値段 (ねだん) - price
731. レストラン (レストラン) - restaurant
732. 価格 (かかく) - price, cost (formal)
733. 合格 (ごうかく) - passing an examination, eligibility
734. 夏休み (なつやすみ) - summer vacation
735. 冬休み (ふゆやすみ) - winter vacation
736. カード (カード) - card, credit card
737. 四季 (しき) - the four seasons
738. 暑さ (あつさ) - heat, summer heat
739. 熱 (ねつ) - fever, heat
740. 寒さ (さむさ) - coldness, cold
741. アルバイト (アルバイト) - casual job, student job, part-time job
742. 暖める (あたためる) - warm up (something), heat up を
743. 暖まる (あたたまる) - get warm が
744. 温度 (おんど) - temperature
745. 気温 (きおん) - atmospheric temperature
746. コピー (コピー) - copy, photocopy
747. 台 (だい) - stand, platform
748. 風 (かぜ) - wind
749. 台風 (たいふう) - typhoon
750. 事情 (じじょう) - circumstances, conditions
751. ぶつかる (ぶつかる) - hit, bump into に
752. 情報 (じょうほう) - information
753. 報告 (ほうこく) - report
754. 新聞 (しんぶん) - newspaper
755. 新年 (しんねん) - New Year
756. フィルム (フィルム) - film (外来語)
757. 良い (よい) - good
758. 中心 (ちゅうしん) - center, middle, core
759. 安心 (あんしん) - peace of mind, relief
760. 思い出す (おもいだす) - recollect, recall
761. デパート (デパート) - department store, department
762. 思い出 (おもいで) - recollections, memory
763. 考え (かんがえ) - thought, view, idea
764. 解決 (かいけつ) - solution, settlement
765. 知らせる (しらせる) - let know, inform
766. ベッド (ベッド) - bed
767. 能力 (のうりょく) - ability, capacity
768. 可能 (かのう) - possible, potential
769. 可 (か) - permitted, OK
770. 郵便 (ゆうびん) - mail
771. コート (コート) - coat, jacket
772. 不便 (ふべん) - inconvenient
773. 郵便屋さん (ゆうびんやさん) - mailman
774. 郵便局 (ゆうびんきょく) - post office
775. 交番 (こうばん) - police box
776. ノート (ノート) - notebook, laptop
777. 番地 (ばんち) - house number, address
778. 番号 (ばんごう) - number
779. 場所 (ばしょ) - place, space
780. 近所 (きんじょ) - neighborhood
781. ワイン (ワイン) - wine
782. 台所 (だいどころ) - kitchen
783. 住所 (じゅうしょ) - address, one's dwelling
784. 便所 (べんじょ) - bathroom, lavatory
785. 有名 (ゆうめい) - famous
786. おかしい (おかしい) - strange, peculiar, suspicious
787. 名字 (みょうじ) - surname, family name
788. 氏名 (しめい) - full name
789. 各国 (かっこく) - every country
790. 町 (まち) - town, city quarter
791. トイレ (トイレ) - toilet
792. 都市 (とし) - city, urban community
793. 都合 (つごう) - circumstances
794. 朝ご飯 (あさごはん) - breakfast
795. 買い物 (かいもの) - shopping, purchase
796. キャンプ (キャンプ) - camping, camp
797. 荷物 (にもつ) - baggage, package
798. 品物 (しなもの) - article, thing
799. 見物 (けんぶつ) - sightseeing, looking around
800. 物 (もの) - thing, object
801. プラスチック (プラスチック) - plastic
802. 忘れ物 (わすれもの) - something left behind, lost item
803. 重さ (おもさ) - weight
804. 配る (くばる) - hand out, distribute
805. 配達 (はいたつ) - delivery
806. カラー (カラー) - color, collar
807. 心配 (しんぱい) - anxiety, worry, assistance
808. 見送る (みおくる) - see (someone) off
809. 見送り (みおくり) - seeing someone off
810. 受ける (うける) - receive, accept
811. ピアノ (ピアノ) - piano
812. 受け取る (うけとる) - get (st from so), receive take (as in take as an insult)
813. 取れる (とれる) - come off, be removed
814. 書き取る (かきとる) - write down, note down
815. 届く (とどく) - reach, be delivered
816. スキー (スキー) - ski, skiing
817. 届ける (とどける) - deliver, notify
818. 持つ (もつ) - last long, keep well
819. 金持ち (かねもち) - wealthy person
820. 持って行く (もっていく) - take (somewhere)
821. なかなか (なかなか) - not easily, not readily, by no means
822. 持って来る (もってくる) - bring (something)
823. 打つ (うつ) - hit, strike
824. 投げる (なげる) - throw, give up
825. 生まれる (うまれる) - be born, come into existence
826. プール (プール) - pool
827. 生む (うむ) - give birth
828. 女性 (じょせい) - female, woman (formal)
829. 生産 (せいさん) - production
830. お土産 (おみやげ) - souvenir
831. ホーム (ホーム) - (train) platform
832. 生活 (せいかつ) - life, living
833. 生徒 (せいと) - pupil, student
834. 中学 (ちゅうがく) - middle school (abbrev.)
835. 入学 (にゅうがく) - admission to a school, starting school
836. エレベーター (エレベーター) - elevator
837. 中学生 (ちゅうがくせい) - middle school sudent
838. 小学生 (しょうがくせい) - elementary school student
839. 見学 (けんがく) - field trip
840. 通学 (つうがく) - going to school
841. メモ (メモ) - memo
842. 高校 (こうこう) - high school
843. 小学校 (しょうがっこう) - elementary school
844. 中学校 (ちゅうがっこう) - middle school
845. 校長 (こうちょう) - principal
846. パン (パン) - bread
847. 休校 (きゅうこう) - temporary school closure
848. 教会 (きょうかい) - church
849. 教育 (きょういく) - education
850. 育てる (そだてる) - raise, bring up
851. びっくりする (びっくりする) - be surprised
852. 育つ (そだつ) - grow, be raised
853. 制度 (せいど) - system, organization
854. 強さ (つよさ) - strength, power
855. 取引 (とりひき) - transaction, dealings
856. ズボン (ズボン) - trousers, pants
857. 引き出し (ひきだし) - drawer, withdrawal
858. 押さえる (おさえる) - hold down, hold back
859. 押し入れ (おしいれ) - closet
860. 練習 (れんしゅう) - practice, training
861. おもちゃ (おもちゃ) - toy, plaything
862. 習う (ならう) - learn, practice
863. 慣れる (なれる) - grow accustomed to
864. 習慣 (しゅうかん) - custom, habit
865. 研究 (けんきゅう) - research, study
866. グラム (グラム) - gram
867. 試験 (しけん) - exam, test
868. 問題 (もんだい) - problem, question
869. 簡単 (かんたん) - simple, easy
870. 複雑 (ふくざつ) - complicated, intricate
871. コーヒー (コーヒー) - coffee
872. 数字 (すうじ) - figure, numeral
873. 数学 (すうがく) - mathematics
874. 数える (かぞえる) - to count
875. 今回 (こんかい) - this time
876. テント (テント) - tent
877. 回る (まわる) - turn round, go round, detour
878. 回す (まわす) - turn, rotate
879. 個人 (こじん) - individual, personal
880. 担当 (たんとう) - in charge (of something)
881. ボート (ボート) - row boat, boat
882. 当たる (あたる) - hit, strike
883. 当時 (とうじ) - at that time
884. 本当 (ほんとう) - truth, reality, genuine
885. 当然 (とうぜん) - naturally, of course
886. ボール (ボール) - ball
887. 全然 (ぜんぜん) - (not) at all, totally (not)
888. 方法 (ほうほう) - way, method, procedure
889. 法律 (ほうりつ) - law
890. 規則 (きそく) - rule, regulation
891. オートバイ (オートバイ) - motorbike, motorcycle
892. 経験 (けいけん) - experience
893. 経つ (たつ) - pass, elapse
894. 経済 (けいざい) - economy, economics
895. 経営 (けいえい) - management, operation
896. ひどい (ひどい) - terrible, cruel
897. 株 (かぶ) - stocks, shares
898. 企業 (きぎょう) - business, corporation
899. 作業 (さぎょう) - work, operation
900. 産業 (さんぎょう) - industry
901. あなた (あなた) - you
902. 工業 (こうぎょう) - manufacturing industry
903. 商業 (しょうぎょう) - business, commerce
904. 利用 (りよう) - utilization, usage
905. 便利 (べんり) - convenience, handiness
906. スイッチ (スイッチ) - switch
907. 技術 (ぎじゅつ) - skill, technology
908. 手術 (しゅじゅつ) - surgical operation
909. 製造 (せいぞう) - production, manufacture
910. 必ず (かならず) - without fail, certainly
911. プレゼント (プレゼント) - present, gift
912. 必要 (ひつよう) - need, necessity
913. 重要 (じゅうよう) - important, essential
914. 要求 (ようきゅう) - requirement, demand
915. 目覚まし時計 (めざましどけい) - alarm clock
916. いつでも (いつでも) - at any time, always
917. 計算 (けいさん) - calculation
918. 引き算 (ひきざん) - subtraction
919. 足し算 (たしざん) - addition
920. 交差点 (こうさてん) - intersection, crossing
921. テニス (テニス) - tennis
922. 割る (わる) - divide (st), crack, split
923. 割れる (われる) - (st) cracks, splits, breaks (が)
924. 割り算 (わりざん) - division
925. 残る (のこる) - remain, be left over
926. こちら (こちら) - here, this way
927. 残す (のこす) - leave, reserve, leave undone
928. 返す (かえす) - return, repay
929. 返事 (へんじ) - answer, reply
930. 借りる (かりる) - borrow
931. ボタン (ボタン) - button
932. 貸す (かす) - lend, rent
933. 貸し出す (かしだす) - lend out (used for businesses/banks)
934. 申し込む (もうしこむ) - apply for, make a proposal
935. 期待 (きたい) - expectation, anticipation
936. おかしい (おかしい) - funny, amusing, comical
937. 期間 (きかん) - period (of time)
938. 時期 (じき) - time, period, season
939. 限る (かぎる) - be limited to
940. 急ぐ (いそぐ) - hurry, hasten
941. コート (コート) - (tennis) court
942. 急に (きゅうに) - suddenly, unexpectedly
943. 急 (きゅう) - urgent, sudden, steep
944. 急行 (きゅうこう) - express train, going in a hurry
945. 切れる (きれる) - run out, expire
946. ドラマ (ドラマ) - drama, theater, soap opera
947. 切手 (きって) - postage stamp
948. 売り切れる (うりきれる) - be sold out, go out of stock
949. 売り切れ (うりきれ) - sold out
950. 大切 (たいせつ) - important, valuable
951. ビザ (ビザ) - visa
952. 切符 (きっぷ) - ticket
953. 入場券 (にゅうじょうけん) - entrance ticket
954. 家賃 (やちん) - rent (money)
955. 時代 (じだい) - age, era, antiquity
956. ポケット (ポケット) - pocket
957. 代わる (かわる) - take (st/sb's) place, substitute for
958. 代える (かえる) - replace (O1を) with (O2に), substitute
959. 指 (ゆび) - finger, toe
960. 決定 (けってい) - decision
961. そろそろ (そろそろ) - soon, slowly, gingerly
962. 一定 (いってい) - constant, fixed
963. 定期券 (ていきけん) - commuter pass
964. 予定 (よてい) - schedule, plan
965. 天気予報 (てんきよほう) - weather forecast
966. ぶどう (ぶどう) - grapes
967. 予習 (よしゅう) - preparation for class
968. 予約 (よやく) - reservation, subscription, appointment
969. 約束 (やくそく) - promise, vow
970. 変わる (かわる) - change が
971. めったに (めったに) - rarely
972. 大変 (たいへん) - awful, serious
973. 変 (へん) - strange, weird, funny
974. 変化 (へんか) - change
975. 強化 (きょうか) - strengthening
976. クリスマス (クリスマス) - Christmas
977. 文化 (ぶんか) - culture
978. 増える (ふえる) - increase, accrue が
979. 増やす (ふやす) - increase (something), add を
980. 減る (へる) - decrease, diminish が
981. ネクタイ (ネクタイ) - tie, necktie
982. 減らす (へらす) - decrease (something), reduce を
983. 乗り物 (のりもの) - vehicle, means of transportation
984. 降りる (おりる) - get off, land
985. 降ろす (おろす) - unload, lower
986. バイオリン (バイオリン) - violin
987. 降る (ふる) - fall, come down, rain
988. 着く (つく) - arrive, touch, take one's place
989. 着物 (きもの) - kimono, clothes
990. 下着 (したぎ) - underwear
991. パスポート (パスポート) - passport
992. 上着 (うわぎ) - outerwear
993. 着せる (きせる) - dress (sb), put clothes on (sb)
994. 脱ぐ (ぬぐ) - remove clothes, take off
995. 立場 (たちば) - standpoint, position
996. バッグ (バッグ) - bag
997. 目立つ (めだつ) - stand out, be conspicuous
998. 立てる (たてる) - stand (sth) up, set (sth) up, establish
999. 役に立つ (やくにたつ) - be useful, be helpful
1000. 出席 (しゅっせき) - attendance, presence
1001. ゴム (ゴム) - rubber, elastic
1002. 席 (せき) - seat, one's place
1003. 欠席 (けっせき) - absence, non-attendance
1004. 次男 (じなん) - second son
1005. 次女 (じじょ) - second daughter
1006. ギター (ギター) - guitar
1007. 運ぶ (はこぶ) - carry, transport
1008. 運転 (うんてん) - drive
1009. 運転手 (うんてんしゅ) - driver
1010. 転ぶ (ころぶ) - tumble down, fall over
1011. セーター (セーター) - sweater, pullover
1012. 移る (うつる) - move, shift
1013. 移す (うつす) - move (something), shift, transfer
1014. 動き (うごき) - movement, motion
1015. 運動 (うんどう) - exercise, movement
1016. やっぱり (やっぱり) - just as I thought, after all
1017. 活動 (かつどう) - activity
1018. 動物 (どうぶつ) - animal
1019. 動かす (うごかす) - move (something), operate
1020. 不動産屋 (ふどうさんや) - real estate agent, realtor
1021. カーテン (カーテン) - curtain
1022. 早く (はやく) - early, soon
1023. 早口 (はやくち) - fast talking
1024. 速さ (はやさ) - speed
1025. 速達 (そくたつ) - express mail
1026. シャツ (シャツ) - shirt
1027. 遅れる (おくれる) - be late
1028. 開始 (かいし) - beginning
1029. 始めに (はじめに) - in the beginning
1030. 現在 (げんざい) - the present, present time
1031. ナイフ (ナイフ) - knife
1032. 実現 (じつげん) - realization, fulfillment
1033. 実施 (じっし) - being in effect, implementation
1034. 事実 (じじつ) - fact, truth
1035. 実行 (じっこう) - (putting into) practice, execution
1036. バイク (バイク) - motorcycle
1037. 実験 (じっけん) - experiment
1038. 通過 (つうか) - passing, passage
1039. 過ぎる (すぎる) - pass by, exceed
1040. 昼過ぎ (ひるすぎ) - just past noon
1041. いつか (いつか) - some time, some day
1042. 過去 (かこ) - the past
1043. 開発 (かいはつ) - development
1044. 発生 (はっせい) - occurrence, happening
1045. 発言 (はつげん) - statement, remark
1046. オレンジ (オレンジ) - orange
1047. 発見 (はっけん) - discovery, revelation
1048. 出発 (しゅっぱつ) - departure, starting
1049. 発車 (はっしゃ) - depart, leave (for vehicles)
1050. 発表 (はっぴょう) - announcement
1051. きつい (きつい) - tight, difficult
1052. 表現 (ひょうげん) - expression (of views, feelings, etc.)
1053. 代表 (だいひょう) - representative
1054. 表 (おもて) - front side, face, outside
1055. 表 (ひょう) - list, table
1056. さっき (さっき) - some time ago, only a moment ago
1057. 手紙 (てがみ) - letter
1058. 絵 (え) - picture, painting, drawing
1059. 雑誌 (ざっし) - magazine, journal
1060. 音 (おと) - sound, noise
1061. テキスト (テキスト) - textbook, text file
1062. 音 (おと) - sound
1063. 音楽 (おんがく) - music
1064. 薬 (くすり) - drug, remedy, chemical
1065. 歌 (うた) - song
1066. ビニール袋 (ビニールぶくろ) - plastic bag
1067. 歌手 (かしゅ) - singer
1068. 欲しがる (ほしがる) - want (describing sb else)
1069. 計画 (けいかく) - plan, project
1070. 映画 (えいが) - movie
1071. りんご (りんご) - apple
1072. 面白い (おもしろい) - interesting, amusing
1073. 写る (うつる) - to appear in a photo, (picture) to come out well
1074. 写す (うつす) - copy, photograph
1075. 写真 (しゃしん) - photograph
1076. アルバム (アルバム) - album
1077. 真っ赤 (まっか) - deep red
1078. 真面目 (まじめ) - serious, sober, earnest
1079. 真ん中 (まんなか) - center, middle
1080. 真っ白 (まっしろ) - pure-white
1081. スカート (スカート) - skirt
1082. 真っ暗 (まっくら) - pitch-dark
1083. 真っ黒 (まっくろ) - deep-black, jet-black
1084. 真っ青 (まっさお) - deep-blue, pale (skin)
1085. 色々 (いろいろ) - various
1086. ペン (ペン) - pen
1087. 人形 (にんぎょう) - doll
1088. 形 (かたち) - shape, form
1089. 大型 (おおがた) - large, large scale
1090. 種類 (しゅるい) - kind, variety, species
1091. おしゃべり (おしゃべり) - chatter, talkative
1092. 直す (なおす) - repair, cure, alter
1093. 真っ直ぐ (まっすぐ) - dead straight, honestly
1094. 直接 (ちょくせつ) - directly
1095. 角 (かど) - corner, edge, angle
1096. きっと (きっと) - surely, certainly
1097. 三角 (さんかく) - triangle
1098. 四角 (しかく) - square, quadrilateral
1099. 四角い (しかくい) - square, four-sided
1100. 四つ角 (よつかど) - street corner, intersection
1101. メニュー (メニュー) - menu, bill of fare
1102. 曲 (きょく) - song, melody, tune
1103. 曲げる (まげる) - bend, curve
1104. 曲がり角 (まがりかど) - street corner
1105. 同様 (どうよう) - similar, same
1106. アイスクリーム (アイスクリーム) - ice cream
1107. 間違い (まちがい) - mistake, error
1108. 間違える (まちがえる) - make a mistake (in something), confuse
1109. 間違う (まちがう) - be mistaken, be incorrect
1110. 似ている (にている) - look like, resemble
1111. おしゃれ (おしゃれ) - dressing up, trendy
1112. 以上 (いじょう) - more than, not less than
1113. 旅行 (りょこう) - travel, trip
1114. 大使館 (たいしかん) - embassy
1115. 旅館 (りょかん) - Japanese inn
1116. ジュース (ジュース) - juice, soft drink
1117. 映画館 (えいがかん) - movie theater
1118. 宿題 (しゅくだい) - homework
1119. 泊める (とめる) - lodge, give shelter
1120. 遊び (あそび) - play, amusement
1121. ゼロ (ゼロ) - zero
1122. 洋服 (ようふく) - clothes
1123. 教室 (きょうしつ) - classroom, class
1124. 図書室 (としょしつ) - library room
1125. 窓 (まど) - window, windowpane
1126. ピンク (ピンク) - pink
1127. 親しい (したしい) - intimate, close
1128. 親切 (しんせつ) - kind, friendly
1129. 不親切 (ふしんせつ) - unkind, inattentive
1130. 家族 (かぞく) - family, household
1131. グラス (グラス) - glass
1132. 万歳 (ばんざい) - Banzai! Hurrah! Long live...!
1133. 二十歳 (はたち) - 20 years old
1134. 姉さん (ねえさん) - older sister, girl, miss
1135. 兄さん (にいさん) - older brother
1136. ダンス (ダンス) - dance, dancing
1137. 兄弟 (きょうだい) - siblings
1138. 業者 (ぎょうしゃ) - business man
1139. 若者 (わかもの) - young person, youth
1140. 彼ら (かれら) - they
1141. おじ (おじ) - uncle
1142. 結合 (けつごう) - combination, joining
1143. 結果 (けっか) - result, outcome
1144. 果物 (くだもの) - fruit
1145. 課題 (かだい) - task, problem
1146. サッカー (サッカー) - soccer, football
1147. 課 (か) - section, division, lesson
1148. 効果 (こうか) - effect, result
1149. 自動車 (じどうしゃ) - automobile
1150. 自然 (しぜん) - nature
1151. スープ (スープ) - soup, broth
1152. 自然 (しぜん) - natural, naturally
1153. 自習 (じしゅう) - self-study, self-teaching
1154. 理由 (りゆう) - reason, cause
1155. 自由 (じゆう) - freedom, free
1156. バナナ (バナナ) - banana
1157. 信じる (しんじる) - believe, trust, have faith in
1158. 信号 (しんごう) - signal, traffic light
1159. 頼む (たのむ) - ask, request
1160. 市民 (しみん) - citizens, townsmen
1161. うるさい (うるさい) - noisy, annoying, pesky
1162. 住民 (じゅうみん) - residents, inhabitants
1163. 主人 (しゅじん) - husband, the head of the house
1164. 議員 (ぎいん) - legislator
1165. 会議 (かいぎ) - conference, meeting
1166. パトカー (パトカー) - police car, patrol car
1167. 対する (たいする) - in response to, face
1168. 対立 (たいりつ) - opposition, antagonism
1169. 反対 (はんたい) - oppose, the opposite
1170. 答え (こたえ) - answer, solution
1171. ハンバーガー (ハンバーガー) - hamburger
1172. 特に (とくに) - specially, particularly
1173. 特急 (とっきゅう) - limited express (train)
1174. 特別 (とくべつ) - special, extraordinary
1175. 別々 (べつべつ) - separately
1176. エスカレーター (エスカレーター) - escalator
1177. 別れる (わかれる) - separate, part from
1178. 一般 (いっぱん) - general, common
1179. 目的 (もくてき) - objective, purpose
1180. 普通 (ふつう) - normal, regular
1181. タオル (タオル) - towel
1182. 並ぶ (ならぶ) - line up, be parallel
1183. 並べる (ならべる) - line up, display, set up
1184. 平和 (へいわ) - peace, harmony
1185. 高等学校 (こうとうがっこう) - senior high school
1186. パチンコ (パチンコ) - pachinko (vertical pinball)
1187. 病院 (びょういん) - hospital
1188. 入院 (にゅういん) - be hospitalized
1189. 大学院 (だいがくいん) - graduate school
1190. 医者 (いしゃ) - doctor
1191. みかん (みかん) - tangerine, mandarin orange
1192. お医者さん (おいしゃさん) - doctor
1193. 歯医者 (はいしゃ) - dentist
1194. 歯 (は) - tooth, cog
1195. 歯ブラシ (はぶらし) - toothbrush
1196. ケーキ (ケーキ) - cake
1197. 科学 (かがく) - science
1198. 教科書 (きょうかしょ) - textbook, schoolbook
1199. 理科 (りか) - science
1200. 亡くなる (なくなる) - die, pass away
1201. コップ (コップ) - cup, glass
1202. 忙しい (いそがしい) - busy, occupied
1203. 疲れる (つかれる) - get tired, become fatigued
1204. 禁煙 (きんえん) - no smoking, giving up smoking
1205. 酔っ払い (よっぱらい) - drunk person
1206. ナイロン (ナイロン) - nylon
1207. 酔っ払う (よっぱらう) - get drunk
1208. 危ない (あぶない) - dangerous, uncertain
1209. 危険 (きけん) - danger, dangerous
1210. 存在 (そんざい) - existence, being
1211. スーツ (スーツ) - suit
1212. 注目 (ちゅうもく) - attention, notice
1213. 注文 (ちゅうもん) - order, request
1214. 意味 (いみ) - meaning, significance
1215. 意見 (いけん) - opinion
1216. チケット (チケット) - ticket
1217. 注意 (ちゅうい) - attention, care, watch out
1218. 用意 (ようい) - prepare, ready oneself
1219. 確か (たしか) - for sure, for certain
1220. 確認 (かくにん) - confirmation
1221. チョコレート (チョコレート) - chocolate
1222. 機能 (きのう) - function, feature
1223. ジェット機 (ジェットき) - jet (plane)
1224. 機械 (きかい) - machine
1225. 材料 (ざいりょう) - ingredients, material
1226. チャンネル (チャンネル) - channel
1227. 具体的 (ぐたいてき) - specific, concrete
1228. 基づく (もとづく) - be based on
1229. 基本 (きほん) - basis, foundation
1230. 基準 (きじゅん) - standard, criteria
1231. つまらない (つまらない) - boring, dull
1232. 備える (そなえる) - prepare for (disaster), equip with
1233. 準備 (じゅんび) - prepare for, ready for
1234. 設計 (せっけい) - design, plan
1235. 施設 (しせつ) - facilities, institution
1236. マッチ (マッチ) - match, matchbox
1237. 設ける (もうける) - set up, establish, prepare
1238. 説明 (せつめい) - explanation, description
1239. 小説 (しょうせつ) - novel, story
1240. 公開 (こうかい) - opening (to the public)
1241. いとこ (いとこ) - cousin
1242. 公園 (こうえん) - park, public garden
1243. 動物園 (どうぶつえん) - zoo
1244. 祭り (まつり) - festival
1245. 国際 (こくさい) - international
1246. ストーブ (ストーブ) - paraffin heater, stove
1247. 実際 (じっさい) - reality, truth, the actual situation
1248. 飛行場 (ひこうじょう) - airport, airfield
1249. 航空便 (こうくうびん) - airmail
1250. 船便 (ふなびん) - surface mail (ship)
1251. ガソリンスタンド (ガソリンスタンド) - gas station
1252. 船 (ふね) - ship, boat, vessel
1253. 空港 (くうこう) - airport
1254. 港 (みなと) - port, harbor
1255. 島 (しま) - island, isle
1256. デート (デート) - date
1257. 完成 (かんせい) - completion, finish
1258. 平成 (へいせい) - Heisei era
1259. 成功 (せいこう) - success
1260. 原因 (げんいん) - cause, origin
1261. ふすま (ふすま) - sliding door, fusuma
1262. 資金 (しきん) - funds, a fund
1263. 投資 (とうし) - investment
1264. 願う (ねがう) - wish, ask a favor, apply for
1265. 正確 (せいかく) - accurate, precise
1266. レモン (レモン) - lemon
1267. 正しい (ただしい) - correct, righteous, lawful
1268. 正月 (しょうがつ) - New Year
1269. 正直 (しょうじき) - honest, upright
1270. 異なる (ことなる) - differ
1271. チーズ (チーズ) - cheese
1272. 通常 (つうじょう) - common, ordinary
1273. 非常に (ひじょうに) - very, extremely
1274. 調べる (しらべる) - search (for), examine
1275. 強調 (きょうちょう) - emphasis, stress
1276. ドライブ (ドライブ) - drive
1277. 季節 (きせつ) - season
1278. 調査 (ちょうさ) - investigation, examination
1279. 提供 (ていきょう) - offer, provide
1280. 提案 (ていあん) - proposition, proposal
1281. ラケット (ラケット) - racket
1282. 案内 (あんない) - guide, inform
1283. 示す (しめす) - show, indicate
1284. 連れて行く (つれていく) - take (a person) along
1285. 連れて来る (つれてくる) - bring (a person)
1286. スチュワーデス (スチュワーデス) - flight attendant
1287. 続ける (つづける) - continue, keep up
1288. 相手 (あいて) - opponent, partner
1289. 会談 (かいだん) - conference, talk
1290. 相談 (そうだん) - consultation, advice
1291. テープレコーダー (テープレコーダー) - tape recorder, cassette recorder
1292. 記者 (きしゃ) - journalist, reporter
1293. 記録 (きろく) - record, documentation
1294. 録音 (ろくおん) - audio recording
1295. 登る (のぼる) - climb, mount, go up
1296. ひげ (ひげ) - moustache, beard
1297. 関する (かんする) - concern, relate to
1298. 関連 (かんれん) - connection, relation
1299. 関係 (かんけい) - relation, relationship
1300. 状況 (じょうきょう) - situation, conditions
1301. ぐっすり (ぐっすり) - soundly (asleep)
1302. 状態 (じょうたい) - state, appearance (of a thing)
1303. 治る (なおる) - get better, be cured
1304. 政治 (せいじ) - politics
1305. 治す (なおす) - cure, heal
1306. ソース (ソース) - sauce, Worcestershire sauce
1307. 政府 (せいふ) - government, administration
1308. 党 (とう) - political party
1309. 対策 (たいさく) - measure, countermeasure
1310. 政策 (せいさく) - policy, political measures
1311. タイプライター (タイプライター) - typewriter
1312. 選ぶ (えらぶ) - choose, elect
1313. 選手 (せんしゅ) - player (in a game); team member
1314. 選挙 (せんきょ) - election
1315. 候補 (こうほ) - candidate, candidacy
1316. トマト (トマト) - tomato
1317. 首相 (しゅしょう) - prime minister
1318. 首都 (しゅと) - capital
1319. 改革 (かいかく) - reform
1320. 革 (かわ) - leather
1321. バター (バター) - butter
1322. 命令 (めいれい) - command, order
1323. 番組 (ばんぐみ) - program (TV, radio)
1324. 組み立てる (くみたてる) - put together, assemble, construct
1325. 組織 (そしき) - organization, structure, tissue
1326. バレーボール (バレーボール) - volleyball
1327. 進める (すすめる) - advance, promote, speed up
1328. 進む (すすむ) - advance, move forward
1329. 進学 (しんがく) - entering the next level of school
1330. 拡大 (かくだい) - magnification, enlargement
1331. おかず (おかず) - side dish
1332. 責任 (せきにん) - responsibility, liability
1333. 辞める (やめる) - resign, retire
1334. 辞書 (じしょ) - dictionary
1335. 通勤 (つうきん) - commute
1336. カレンダー (カレンダー) - calendar
1337. 勤める (つとめる) - to work for
1338. 事務所 (じむしょ) - office, one's place of business
1339. 事務室 (じむしつ) - office
1340. 従来 (じゅうらい) - former, old
1341. ハンドバッグ (ハンドバッグ) - handbag
1342. 成績 (せいせき) - grade (school), results, record
1343. 集める (あつめる) - collect, gather
1344. 集まる (あつまる) - gather, be collected
1345. 採用 (さいよう) - employment
1346. ベル (ベル) - bell
1347. 給料 (きゅうりょう) - salary, pay
1348. 卒業 (そつぎょう) - graduation
1349. 就職 (しゅうしょく) - finding employment
1350. 退院 (たいいん) - discharge from a hospital
1351. インク (インク) - ink
1352. 契約 (けいやく) - contract, agreement
1353. 交渉 (こうしょう) - negotiation, bargaining
1354. 事件 (じけん) - event, incident, case
1355. 条件 (じょうけん) - condition, terms
1356. クーラー (クーラー) - air conditioning, cooler
1357. 参加 (さんか) - participation, taking part in
1358. 増加 (ぞうか) - increase, gain
1359. 加える (くわえる) - add (one thing to another)
1360. 加工 (かこう) - processing, manufacturing
1361. ミルク (ミルク) - milk, baby milk
1362. 比べる (くらべる) - compare, contrast
1363. 批判 (ひはん) - criticism, comment
1364. 評価 (ひょうか) - evaluation, rating
1365. 対象 (たいしょう) - target, subject
1366. サラダ (サラダ) - salad
1367. 故障 (こしょう) - malfunction, fault, breakdown
1368. 修理 (しゅうり) - repair, mending
1369. 乗り換える (のりかえる) - change, transfer (train, etc.)
1370. 乗り換え (のりかえ) - change (train, etc.), transfer
1371. おじさん (おじさん) - uncle
1372. 換える (かえる) - swap, convert
1373. 着替える (きがえる) - change clothes
1374. 被る (かぶる) - put on (a hat)
1375. 破る (やぶる) - tear, break (through)
1376. ベルト (ベルト) - belt
1377. 破れる (やぶれる) - rips, gets torn
1378. 壊す (こわす) - break, destroy, smash
1379. 壊れる (こわれる) - break, break down, get out of order
1380. 救急車 (きゅうきゅうしゃ) - ambulance
1381. ラーメン (ラーメン) - ramen (Chinese noodles)
1382. 助ける (たすける) - help, save
1383. 立派 (りっぱ) - fine, excellent
1384. 警察 (けいさつ) - police
1385. 管理 (かんり) - management, administration
1386. ライター (ライター) - lighter
1387. 盗む (ぬすむ) - steal, rob
1388. 殺す (ころす) - kill, smother
1389. 逮捕 (たいほ) - arrest, capture
1390. 逃げる (にげる) - escape, run away
1391. ワイシャツ (ワイシャツ) - (business) shirt, (white) shirt
1392. 戦争 (せんそう) - war, battle
1393. 競争 (きょうそう) - competition
1394. 混む (こむ) - be crowded, be congested
1395. 大統領 (だいとうりょう) - president (of a country)
1396. シャワー (シャワー) - shower
1397. 捨てる (すてる) - throw away, abandon
1398. 拾う (ひろう) - pick up, find
1399. 池 (いけ) - pond
1400. 電池 (でんち) - electric cell, battery
1401. うどん (うどん) - noodles, Japanese wheat noodles
1402. 深い (ふかい) - deep, profound, intimate
1403. 深さ (ふかさ) - depth, profundity
1404. 浅い (あさい) - shallow, superficial
1405. 落とす (おとす) - drop, omit
1406. ごみ (ごみ) - rubbish, trash
1407. 泳ぐ (およぐ) - swim
1408. 水泳 (すいえい) - swimming
1409. 流れる (ながれる) - flow, drift away
1410. 流行る (はやる) - be in fashion, be popular
1411. スーパーマーケット (スーパーマーケット) - supermarket
1412. 洗う (あらう) - wash
1413. 洗面所 (せんめんじょ) - washroom, bathroom
1414. 油 (あぶら) - oil
1415. 沈む (しずむ) - sink, set
1416. ハンカチ (ハンカチ) - handkerchief
1417. 久しぶり (ひさしぶり) - after a long time
1418. 氷 (こおり) - ice
1419. 冷える (ひえる) - get cold, get chilly
1420. 冷やす (ひやす) - cool, chill
1421. ビデオテープ (ビデオテープ) - videotape
1422. 冷める (さめる) - cool down (from hot to room temp), subside
1423. 凍る (こおる) - freeze
1424. 冷蔵庫 (れいぞうこ) - refrigerator
1425. 涼しい (すずしい) - cool, refreshing
1426. ぶらぶら (ぶらぶら) - wander aimlessly, hang about
1427. 汚す (よごす) - make dirty, soil
1428. 汚れ (よごれ) - dirt, filth
1429. 汚れる (よごれる) - become dirty, become defiled
1430. 景色 (けしき) - scene, landscape
1431. アナウンサー (アナウンサー) - news reader, announcer
1432. 影響 (えいきょう) - influence, effect
1433. 光る (ひかる) - shine, emit light
1434. 太る (ふとる) - grow fat, fatten
1435. 太陽 (たいよう) - sun
1436. スプーン (スプーン) - spoon
1437. 星 (ほし) - star, planet, spot
1438. 地球 (ちきゅう) - the Earth
1439. 野球 (やきゅう) - baseball
1440. 雲 (くも) - cloud
1441. ブラウス (ブラウス) - blouse
1442. 曇り (くもり) - cloudiness, cloudy weather
1443. 地震 (じしん) - earthquake
1444. 震える (ふるえる) - tremble, quiver, shake
1445. 振る (ふる) - wave, shake, swing
1446. リボン (リボン) - ribbon
1447. 揺れる (ゆれる) - shake, sway, rock
1448. 神社 (じんじゃ) - Shinto shrine
1449. 秘密 (ひみつ) - secret, privacy
1450. 厳しい (きびしい) - strict, severe, intense
1451. いかが (いかが) - how, what (polite)
1452. 年寄り (としより) - old person, a senior
1453. 歴史 (れきし) - history
1454. 世紀 (せいき) - century
1455. 建設 (けんせつ) - construction, establishment
1456. ステレオ (ステレオ) - stereo
1457. 建物 (たてもの) - building, structure
1458. 建つ (たつ) - be built, be erected
1459. 構成 (こうせい) - organization, makeup
1460. 構造 (こうぞう) - structure, the construction
1461. フォーク (フォーク) - fork
1462. 橋 (はし) - bridge
1463. 柱 (はしら) - pillar, column
1464. 位置 (いち) - position, location
1465. 離婚 (りこん) - divorce
1466. おば (おば) - aunt
1467. 停車 (ていしゃ) - a stop (train), stopping
1468. バス停 (ばすてい) - bus stop
1469. 周辺 (しゅうへん) - surrounding area, outskirts
1470. 隣 (となり) - neighboring house, next seat
1471. きらきら (きらきら) - shining, sparkling
1472. 黄色 (きいろ) - yellow
1473. 横 (よこ) - side, width across
1474. 横書き (よこがき) - horizontal writing
1475. 判断 (はんだん) - judgment, decision
1476. どうぞ (どうぞ) - please, by all means, here you are
1477. 断る (ことわる) - refuse, turn down
1478. 横断歩道 (おうだんほどう) - crosswalk
1479. 大幅 (おおはば) - drastically, substantially
1480. 訪れる (おとずれる) - visit, go to see
1481. ネックレス (ネックレス) - necklace
1482. 訪ねる (たずねる) - visit (place or person), drop in
1483. 冷房 (れいぼう) - air conditioning
1484. 暖房 (だんぼう) - heating
1485. 文房具 (ぶんぼうぐ) - stationery, writing materials
1486. パジャマ (パジャマ) - pajamas
1487. 諸国 (しょこく) - various countries
1488. 緑色 (みどりいろ) - green
1489. 貿易 (ぼうえき) - (foreign) trade, import/export business
1490. 輸入 (ゆにゅう) - import
1491. ボールペン (ボールペン) - ballpoint pen
1492. 輸出 (ゆしゅつ) - export
1493. 指輪 (ゆびわ) - ring
1494. 往復 (おうふく) - round trip, going and returning
1495. 復習 (ふくしゅう) - review
1496. すいか (すいか) - watermelon
1497. 繰り返す (くりかえす) - repeat
1498. 留学 (りゅうがく) - studying abroad
1499. 停留所 (ていりゅうじょ) - stop, station
1500. 書留 (かきとめ) - registered mail
1501. そちら (そちら) - there, that way (polite)
1502. 守る (まもる) - protect, observe
1503. 留守 (るす) - not at home
1504. 住宅 (じゅうたく) - housing, residence
1505. 自宅 (じたく) - one's house, one's home
1506. そば (そば) - buckwheat noodles, soba
1507. お宅 (おたく) - your home (honorific)
1508. 早起き (はやおき) - early rising
1509. 昼寝 (ひるね) - nap
1510. 静か (しずか) - quiet, tranquil
1511. どっち (どっち) - which one (casual)
1512. 暇 (ひま) - free time, spare time
1513. 趣味 (しゅみ) - hobby, interest
1514. 両方 (りょうほう) - both
1515. 両替 (りょうがえ) - exchanging currency, break (a bill)
1516. バスケットボール (バスケットボール) - basketball
1517. 両親 (りょうしん) - parents
1518. 片道 (かたみち) - one-way
1519. 内側 (うちがわ) - inside, interior
1520. 向こう側 (むこうがわ) - other side
1521. サンドイッチ (サンドイッチ) - sandwich
1522. 外側 (そとがわ) - exterior, outside
1523. 左側 (ひだりがわ) - left side
1524. 右側 (みぎがわ) - right side
1525. 裏 (うら) - rear, reverse (side), inside
1526. にこにこ (にこにこ) - smile
1527. 裏返す (うらがえす) - turn over, turn inside out
1528. 週刊誌 (しゅうかんし) - weekly magazine
1529. 朝刊 (ちょうかん) - morning edition
1530. 夕刊 (ゆうかん) - evening edition
1531. ウール (ウール) - wool
1532. 詳しい (くわしい) - detailed, complete
1533. 細かい (こまかい) - minute, elaborate
1534. 細か (こまか) - minute, elaborate
1535. 積もる (つもる) - accumulate (snow, dust, etc.)
1536. コーラ (コーラ) - cola, coke
1537. 訳 (やく) - translation
1538. 訳す (やくす) - translate
1539. 検討 (けんとう) - consideration, examination
1540. 塗る (ぬる) - spread on, paint
1541. トイレットペーパー (トイレットペーパー) - toilet paper
1542. 付く (つく) - stick to, be attached to, accompany
1543. 付ける (つける) - attach, apply, add
1544. 受け付ける (うけつける) - accept, receive
1545. 片付ける (かたづける) - put in order, clear away, put back
1546. どなた (どなた) - who (polite)
1547. 受付 (うけつけ) - receptionist, front desk
1548. 近付く (ちかづく) - approach, get acquainted
1549. 片付く (かたづく) - be in order, be settled
1550. 気を付ける (きをつける) - take care of, pay attention to
1551. ハイキング (ハイキング) - hiking
1552. 貼る (はる) - stick, paste
1553. 記念日 (きねんび) - memorial day, anniversary
1554. 残念 (ざんねん) - regretful, disappointing
1555. 例えば (たとえば) - for example
1556. ハム (ハム) - ham
1557. 例文 (れいぶん) - example sentence
1558. 例 (れい) - example, precedent
1559. 余る (あまる) - remain over, be too much
1560. 除く (のぞく) - exclude, get rid of
1561. ボーイフレンド (ボーイフレンド) - boyfriend
1562. 削る (けずる) - grind down, trim, scale back
1563. 遅刻 (ちこく) - tardiness, lateness
1564. 緩い (ゆるい) - slack, loose
1565. 苦しい (くるしい) - painful, difficult
1566. アイロン (アイロン) - iron
1567. 苦い (にがい) - bitter, sour
1568. 苦手 (にがて) - weak point, hard to deal with
1569. 困る (こまる) - be in trouble, have difficulty
1570. 貧乏 (びんぼう) - poor, poverty
1571. カレーライス (カレーライス) - curry rice
1572. 不幸 (ふこう) - unhappiness, misfortune, a death
1573. 幸せ (しあわせ) - happiness, good fortune
1574. 塩 (しお) - salt
1575. 塩辛い (しおからい) - salty
1576. キャッシュカード (キャッシュカード) - ATM card
1577. 砂糖 (さとう) - sugar
1578. 規模 (きぼ) - scale, scope
1579. 農業 (のうぎょう) - agriculture
1580. 濃い (こい) - thick, concentrated, dark-colored
1581. イヤリング (イヤリング) - earrings
1582. 薄い (うすい) - thin, weak, pale
1583. 厚い (あつい) - thick, bulky
1584. 厚さ (あつさ) - thickness
1585. 迫る (せまる) - approach, draw near, press
1586. ガールフレンド (ガールフレンド) - girlfriend
1587. 伸びる (のびる) - get longer, grow, stretch
1588. 引っ越す (ひっこす) - move (houses)
1589. 越える (こえる) - go over, go across, go beyond
1590. 引っ越し (ひっこし) - moving (houses)
1591. カセットテープ (カセットテープ) - cassette tape
1592. 追い越す (おいこす) - pass, outdo
1593. 上昇 (じょうしょう) - a rise, an increase
1594. 改札口 (かいさつぐち) - ticket barrier
1595. 失礼 (しつれい) - impoliteness, bad manners, goodbye
1596. かゆい (かゆい) - itchy
1597. お礼 (おれい) - thanks, reward, return present
1598. 謝る (あやまる) - apologize
1599. 注射 (ちゅうしゃ) - shot, injection
1600. 程度 (ていど) - degree, extent
1601. ぐらぐら (ぐらぐら) - wobble
1602. 誘う (さそう) - invite, ask out
1603. 導入 (どうにゅう) - introduction, bringing in
1604. 努力 (どりょく) - effort, endeavor
1605. 怒る (おこる) - get angry, scold
1606. ジャム (ジャム) - jam
1607. 独身 (どくしん) - single, unmarried
1608. 占める (しめる) - occupy, hold
1609. 処理 (しょり) - processing, management
1610. 紹介 (しょうかい) - introduction, presentation
1611. スリッパ (スリッパ) - slippers
1612. 招く (まねく) - invite, beckon
1613. 招待 (しょうたい) - invitation
1614. 夫婦 (ふうふ) - husband and wife, married couple
1615. 奥 (おく) - inner part, the back, inner chamber
1616. トランプ (トランプ) - (a pack of) cards, (playing) cards
1617. 奥さん (おくさん) - wife, married lady
1618. 皆さん (みなさん) - everybody (polite)
1619. 皆様 (みなさま) - everyone (honorific)
1620. 誰か (だれか) - someone
1621. よろしい (よろしい) - all right (formal)
1622. 国籍 (こくせき) - citizenship, nationality
1623. 愛 (あい) - love
1624. 可愛い (かわいい) - cute, charming, sweet
1625. 恋人 (こいびと) - boyfriend/girlfriend, lover
1626. ラッシュアワー (ラッシュアワー) - rush hour
1627. 誕生日 (たんじょうび) - birthday
1628. 祝日 (しゅくじつ) - holiday, festival day
1629. お祝い (おいわい) - celebrate
1630. 夢 (ゆめ) - dream
1631. カップ (カップ) - cup, cup (measurement)
1632. 泣く (なく) - cry, weep
1633. 涙 (なみだ) - tear
1634. 喜ぶ (よろこぶ) - be happy, be delighted
1635. 恥ずかしい (はずかしい) - embarrassed, ashamed, embarrassing
1636. スケート (スケート) - skate, skates
1637. 弁当 (べんとう) - box lunch, picnic lunch
1638. 看護師 (かんごし) - nurse
1639. 患者 (かんじゃ) - patient
1640. 述べる (のべる) - express (opinion), state, mention
1641. たくさん (たくさん) - in large quantity, plenty
1642. 訴える (うったえる) - sue
1643. 迷う (まよう) - hesitate, get lost, be unable to decide
1644. 迷惑 (めいわく) - trouble, annoyance
1645. 地域 (ちいき) - region, area
1646. ピクニック (ピクニック) - picnic
1647. 政権 (せいけん) - political power, government, administration
1648. 贈る (おくる) - offer, give (present, etc.)
1649. 贈り物 (おくりもの) - present, gift
1650. 与える (あたえる) - present, give (damage/shock), give
1651. あちら (あちら) - way over there
1652. 貯金 (ちょきん) - savings, deposit
1653. 預ける (あずける) - deposit, entrust
1654. 預かる (あずかる) - keep for someone, take care of
1655. 得意 (とくい) - one's forte, pride, frequent customer
1656. どきどき (どきどき) - feel excited, feel nervous
1657. 燃える (もえる) - burn
1658. 焼ける (やける) - burn, be grilled, be baked
1659. すき焼き (すきやき) - sukiyaki
1660. 焼く (やく) - burn, grill, bake
1661. まあまあ (まあまあ) - OK, not bad, average
1662. 乾く (かわく) - dry, gets dry
1663. 乾杯 (かんぱい) - a toast
1664. 乾かす (かわかす) - dry
1665. 新幹線 (しんかんせん) - Shinkansen, Bullet Train
1666. マフラー (マフラー) - scarf, muffler
1667. 素晴らしい (すばらしい) - splendid, excellent
1668. 海岸 (かいがん) - coast, seashore
1669. 家庭 (かてい) - home, family
1670. 庭 (にわ) - garden, court
1671. アクセサリー (アクセサリー) - accessories, jewelry
1672. 桜 (さくら) - cherry tree, cherry blossom
1673. 咲く (さく) - bloom, blossom
1674. 吹く (ふく) - blow, play on a wind instrument
1675. 散歩 (さんぽ) - walk, stroll
1676. あくび (あくび) - yawn
1677. 植える (うえる) - plant (a plant), embed
1678. 屋根 (やね) - roof
1679. 黒板 (こくばん) - blackboard
1680. 掲示板 (けいじばん) - notice board, bulletin board
1681. からから (からから) - thirsty, dry
1682. 草 (くさ) - grass, weed
1683. 葉 (は) - leaf
1684. 絵葉書 (えはがき) - picture postcard
1685. はがき (はがき) - postcard
1686. ふらふら (ふらふら) - dizzy, weak
1687. 吸う (すう) - inhale, suck
1688. 普及 (ふきゅう) - spreading, becoming popular
1689. 胃 (い) - stomach
1690. 皿 (さら) - plate, counter for plates or servings
1691. こぼす (こぼす) - spill
1692. 血 (ち) - blood
1693. 内容 (ないよう) - contents
1694. 背景 (はいけい) - background, scenery, setting
1695. 骨 (ほね) - bone, frame
1696. ランチ (ランチ) - lunch
1697. 滑る (すべる) - slide, slip, flunk an examination
1698. 折れる (おれる) - snap/break, be folded, give in
1699. 折る (おる) - break off, fold, bend
1700. 健康 (けんこう) - healthy
1701. レシート (レシート) - receipt
1702. 珍しい (めずらしい) - unusual, rare, strange
1703. 撮る (とる) - take (a picture), film (a video)
1704. 再び (ふたたび) - again, a second time
1705. 再来年 (さらいねん) - the year after next
1706. チョーク (チョーク) - chalk
1707. 再来月 (さらいげつ) - the month after next
1708. 再来週 (さらいしゅう) - the week after next
1709. 放送 (ほうそう) - broadcasting
1710. 装置 (そうち) - equipment, device
1711. ティッシュ (ティッシュ) - tissue
1712. 仮名 (かな) - kana, Japanese syllabary
1713. 送り仮名 (おくりがな) - kana suffix
1714. 鏡 (かがみ) - mirror
1715. 悲しむ (かなしむ) - feel sad, lament
1716. ノック (ノック) - knock
1717. 固い (かたい) - firm, unchanging, unbreakable
1718. 美術館 (びじゅつかん) - art museum
1719. 美人 (びじん) - beautiful woman
1720. 美容院 (びよういん) - hair salon
1721. よろしく (よろしく) - properly, one's regards
1722. 博物館 (はくぶつかん) - museum
1723. 開催 (かいさい) - holding (of an event), opening
1724. 特徴 (とくちょう) - distinguishing characteristic
1725. 許す (ゆるす) - forgive, permit
1726. がらがら (がらがら) - empty
1727. 免許証 (めんきょしょう) - license
1728. 教師 (きょうし) - teacher, instructor
1729. 教授 (きょうじゅ) - professor
1730. 伝える (つたえる) - convey, tell that, let know
1731. ぎらぎら (ぎらぎら) - dazzling, glaring, blinding
1732. 鳥 (とり) - bird, poultry
1733. 鳴る (なる) - sound, ring, thunder
1734. 鳴く (なく) - make sound (animal); chirp, meow, etc.
1735. 声 (こえ) - voice, sound
1736. そっち (そっち) - there, that way (casual)
1737. 卵 (たまご) - egg
1738. 犬 (いぬ) - dog
1739. 馬 (うま) - horse
1740. 駐車場 (ちゅうしゃじょう) - parking area
1741. ピンポン (ピンポン) - table tennis, ping pong
1742. 騒ぐ (さわぐ) - make a racket, mess around, make a fuss
1743. 刺す (さす) - stab, prick, sting
1744. 刺身 (さしみ) - sashimi, sliced raw meat
1745. 激しい (はげしい) - violent, intense
1746. ぺこぺこ (ぺこぺこ) - very hungry, starving
1747. 驚く (おどろく) - be surprised, be startled
1748. 倒れる (たおれる) - fall down, succumb (to)
1749. 倒す (たおす) - knock down, overthrow, defeat
1750. 傾向 (けいこう) - tendency, inclination
1751. ぺらぺら (ぺらぺら) - fluently
1752. 柔道 (じゅうどう) - judo
1753. 柔らかい (やわらかい) - soft
1754. 柔らか (やわらか) - soft, tender, gentle
1755. 主張 (しゅちょう) - argument, case, one's point
1756. レインコート (レインコート) - raincoat
1757. 引っ張る (ひっぱる) - pull, drag
1758. 突き当たる (つきあたる) - come to the end of (street), run into
1759. 突き当たり (つきあたり) - end of a street
1760. 壁 (かべ) - wall, partition
1761. アイス (アイス) - popsicle, ice lolly
1762. 弾く (ひく) - play (a stringed instrument)
1763. 丸い (まるい) - round
1764. 丸 (まる) - circle, wholeness
1765. 攻撃 (こうげき) - attack, criticism
1766. いつごろ (いつごろ) - about when, about what time
1767. 絶対に (ぜったいに) - absolutely, unconditionally
1768. 消防車 (しょうぼうしゃ) - fire truck
1769. 嫌 (いや) - dislike, have a dislike for
1770. 大嫌い (だいきらい) - hate
1771. ウィスキー (ウィスキー) - whisky
1772. 大抵 (たいてい) - generally, mostly
1773. 大勢 (おおぜい) - many (people), a crowd
1774. 姿 (すがた) - figure, appearance
1775. 姿勢 (しせい) - posture, attitude
1776. エアメール (エアメール) - airmail
1777. 恐ろしい (おそろしい) - terrible, frightening
1778. 怖い (こわい) - scary
1779. 糸 (いと) - thread, yarn
1780. 孫 (まご) - grandchild
1781. シャープペンシル (シャープペンシル) - mechanical pencil
1782. 木綿 (もめん) - cotton
1783. 偉い (えらい) - great, famous, eminent
1784. 爪 (つめ) - nail, claw
1785. 机 (つくえ) - desk
1786. セロテープ (セロテープ) - Scotch tape
1787. 棚 (たな) - shelf, rack
1788. 本棚 (ほんだな) - bookshelf
1789. 方針 (ほうしん) - course, policy
1790. 釣る (つる) - to fish, to catch (a fish)
1791. やけど (やけど) - burn
1792. お釣り (おつり) - change
1793. 鍵 (かぎ) - key, lock
1794. 鍋 (なべ) - pan, pot
1795. 寿司 (すし) - sushi
1796. アイスコーヒー (アイスコーヒー) - iced coffee
1797. 泥棒 (どろぼう) - thief, crook
1798. 湯 (ゆ) - hot water, hot bath, bathhouse
1799. 沸く (わく) - boil, be excited
1800. 沸かす (わかす) - boil, excite
1801. あっち (あっち) - other side, over there (informal)
1802. 洗濯機 (せんたくき) - washing machine
1803. 洗濯 (せんたく) - laundering, washing
1804. 濡れる (ぬれる) - get wet
1805. 喫茶店 (きっさてん) - coffee shop, tea house, café
1806. あんなに (あんなに) - like that
1807. 怠ける (なまける) - be lazy, neglect
1808. 一生懸命 (いっしょうけんめい) - as hard as one can, with all one's might
1809. 休憩 (きゅうけい) - break (from work, study, etc.)
1810. 天井 (てんじょう) - ceiling
1811. いたずら (いたずら) - mischief, prank
1812. 納豆 (なっとう) - natto (fermented soybeans)
1813. 化粧 (けしょう) - makeup, put on makeup
1814. 畑 (はたけ) - field, farm, garden
1815. 炊く (たく) - cook (by boiling)
1816. ウェートレス (ウェートレス) - waitress
1817. 自炊 (じすい) - cooking for oneself
1818. 灰皿 (はいざら) - ashtray
1819. 灰 (はい) - ashes
1820. 灰色 (はいいろ) - ash color, gray
1821. おばさん (おばさん) - aunt
1822. 西暦 (せいれき) - CE, AD (year)
1823. 毛 (け) - hair, wool
1824. 髪 (かみ) - hair, hairstyle
1825. 舌 (した) - tongue
1826. くし (くし) - comb
1827. 臭い (くさい) - ill-smelling, stinking
1828. 匂い (におい) - smell, odor
1829. 居る (いる) - be present
1830. 履く (はく) - put on (footwear, lower body clothing)
1831. クリーニング (クリーニング) - cleaning, laundry
1832. 戸 (と) - door (esp. Japanese style), shutter
1833. 扇風機 (せんぷうき) - electric fan
1834. 豚 (ぶた) - pig, pork
1835. 豚肉 (ぶたにく) - pork, hog meat
1836. ごちそう (ごちそう) - feast, treat
1837. 鶏 (にわとり) - chicken, hen
1838. 腕時計 (うでどけい) - wrist watch
1839. お菓子 (おかし) - sweets, snacks
1840. お辞儀 (おじぎ) - bow, bowing
1841. ごちそうする (ごちそうする) - treat
1842. 寝坊 (ねぼう) - oversleeping, late riser
1843. 旗 (はた) - flag, banner
1844. 鉛筆 (えんぴつ) - pencil
1845. 万年筆 (まんねんひつ) - fountain pen
1846. こぼれる (こぼれる) - spills, overflows
1847. 箱 (はこ) - box, case
1848. 本箱 (ほんばこ) - bookcase
1849. 手袋 (てぶくろ) - gloves
1850. 袋 (ふくろ) - bag, sack
1851. こんなに (こんなに) - as this, so, such
1852. 財布 (さいふ) - purse, wallet
1853. 毛布 (もうふ) - blanket
1854. 布団 (ふとん) - futon, bedquilt
1855. 小包 (こづつみ) - parcel, package
1856. ざあざあ (ざあざあ) - (sound of pouring rain) heavily, pouring
1857. 包む (つつむ) - wrap, pack
1858. 飾る (かざる) - decorate, exhibit
1859. 手帳 (てちょう) - pocketbook, memo
1860. 電話帳 (でんわちょう) - telephone book
1861. ジャガイモ (ジャガイモ) - potato
1862. 牛乳 (ぎゅうにゅう) - milk
1863. 玄関 (げんかん) - entrance, doorway
1864. 眼鏡 (めがね) - glasses, judgment
1865. 眠い (ねむい) - sleepy
1866. ソファ (ソファ) - sofa, sofa bed
1867. 眠る (ねむる) - sleep
1868. 封筒 (ふうとう) - envelope
1869. 出かける (でかける) - go out, be about to go out
1870. かかる (かかる) - hang, splash, take (time, etc.)
1871. 煙草 (たばこ) - tobacco, cigarette
1872. 掛け算 (かけざん) - multiplication
1873. 拍手 (はくしゅ) - applause, clapping
1874. 掃除 (そうじ) - cleaning
1875. 掃く (はく) - sweep, brush
1876. ちょうど (ちょうど) - exactly, as if
1877. 掃除機 (そうじき) - vacuum cleaner
1878. 握る (にぎる) - grasp, to press into shape (onigiri, sushi)
1879. 握手 (あくしゅ) - handshake, handshaking
1880. 迎える (むかえる) - welcome, go to meet
1881. ちょっと (ちょっと) - just a moment, just a little, easily
1882. お巡りさん (おまわりさん) - policeman
1883. いくつ (いくつ) - how many, how old
1884. 幾ら (いくら) - how much
1885. 冗談 (じょうだん) - joke
1886. つく (つく) - be on, switched on
1887. 穴 (あな) - hole, cavity
1888. 寂しい (さびしい) - lonely, desolate, sad
1889. 丁寧 (ていねい) - polite, courteous, careful
1890. かわいそう (かわいそう) - poor, pitiable
1891. てんぷら (てんぷら) - tempura, Japanese deep-fried breaded food
1892. 怪我 (けが) - injury
1893. 我慢 (がまん) - patience, self-restraint
1894. 幼稚園 (ようちえん) - kindergarten
1895. 隠れる (かくれる) - hide, disappear
1896. とんとん (とんとん) - tapping
1897. 日陰 (ひかげ) - the shade
1898. 随分 (ずいぶん) - extremely, considerably
1899. 頑張る (がんばる) - persist, be tenacious
1900. 頃 (ころ) - when~, about~, time
1901. 人参 (にんじん) - carrot
1902. この頃 (このごろ) - these days, recently
1903. 消防署 (しょうぼうしょ) - fire station
1904. 尋ねる (たずねる) - inquire, search for
1905. 缶詰 (かんづめ) - canned goods
1906. ぬるい (ぬるい) - lukewarm
1907. 缶 (かん) - can, tin
1908. 腐る (くさる) - rot, corrode
1909. 豆腐 (とうふ) - tofu
1910. 床 (ゆか) - floor
1911. パーセント (パーセント) - percent
1912. 床屋 (とこや) - barber, barbershop
1913. 畳 (たたみ) - tatami, mat
1914. 畳む (たたむ) - fold up, shut (umbrella)
1915. 干す (ほす) - dry (by airing out), air out
1916. ひざ (ひざ) - knee
1917. 帽子 (ぼうし) - hat
1918. ぜひ (ぜひ) - by all means, at any cost
1919. 敬語 (けいご) - honorific language, polite speech
1920. 尊敬 (そんけい) - respect, honor
1921. ひじ (ひじ) - elbow
1922. 敷く (しく) - lay out, spread
1923. 雷 (かみなり) - thunder, lightning
1924. 零 (れい) - zero, naught
1925. 仕舞う (しまう) - put away
1926. ひも (ひも) - laces, string, rope
1927. 踊る (おどる) - dance
1928. 踊り (おどり) - dance, dancing
1929. 踏む (ふむ) - step on, tread on
1930. 踏切 (ふみきり) - railroad crossing
1931. まく (まく) - scatter, sow seeds
1932. 蹴る (ける) - kick
1933. 食堂 (しょくどう) - dining hall, restaurant
1934. 猫 (ねこ) - cat, feline
1935. 文章 (ぶんしょう) - writing, prose
1936. やかん (やかん) - kettle
1937. 丈夫 (じょうぶ) - healthy, stout
1938. また (また) - again, also, or
1939. お祖父さん (おじいさん) - grandfather
1940. お祖母さん (おばあさん) - grandmother
1941. ようこそ (ようこそ) - welcome
1942. 祖父 (そふ) - grandfather
1943. 祖母 (そぼ) - grandmother
1944. 邪魔 (じゃま) - obstacle, interruption
1945. 風邪薬 (かぜぐすり) - remedy for a cold
1946. ウェーター (ウェーター) - waiter
1947. 風呂屋 (ふろや) - bathhouse, public bath
1948. 風呂 (ふろ) - bath
1949. 昭和 (しょうわ) - Showa era
1950. 紫 (むらさき) - purple
1951. そんなに (そんなに) - like that, so
1952. 紅茶 (こうちゃ) - black tea
1953. 梅雨 (つゆ) - rainy season
1954. 桃 (もも) - peach, peach tree
1955. 遭う (あう) - encounter something (unexpected)
1956. 枕 (まくら) - pillow
1957. 嘘 (うそ) - lie
1958. 遠慮 (えんりょ) - reserve, hesitation, forethought
1959. 叱る (しかる) - scold, tell off, reprimand
1960. 傘 (かさ) - umbrella, parasol
1961. おじょうさん (おじょうさん) - young lady, your daughter
1962. 年賀状 (ねんがじょう) - New Year's card
1963. 賑やか (にぎやか) - lively, exciting
1964. 蚊 (か) - mosquito
1965. 拭く (ふく) - wipe, dry
1966. 挨拶 (あいさつ) - greet, greeting
1967. 伴う (ともなう) - accompany, go with
1968. 巻く (まく) - roll up, wind, wrap
1969. 靴 (くつ) - shoes, boots
1970. 靴下 (くつした) - socks, stockings
1971. 磨く (みがく) - polish, grind
1972. 歯磨き (はみがき) - toothpaste, brushing one's teeth
1973. 廊下 (ろうか) - hallway, corridor
1974. 瓶 (びん) - bottle, flask
1975. 褒める (ほめる) - praise, commend
1976. 元旦 (がんたん) - New Year's Day
1977. 袖 (そで) - sleeve
1978. 長袖 (ながそで) - clothes with long sleeves
1979. 半袖 (はんそで) - short-sleeved shirt
1980. 馬鹿 (ばか) - fool, nonsense
1981. 凄い (すごい) - wonderful, terrible
1982. 剃る (そる) - shave
1983. 喧嘩 (けんか) - fight, quarrel, argument
1984. 叩く (たたく) - tap, hit, play (drums)
1985. 噛む (かむ) - bite, chew
1986. 味噌汁 (みそしる) - miso soup
1987. 姪 (めい) - niece
1988. 苺 (いちご) - strawberry
1989. 茄子 (なす) - eggplant
1990. 逢う (あう) - meet (esp. sb of the opposite sex)
1991. 椅子 (いす) - chair
1992. 痩せる (やせる) - lose weight, become thin
1993. 箸 (はし) - chopsticks
1994. 糊 (のり) - glue, (clothing) starch
1995. 醤油 (しょうゆ) - soy sauce
1996. 鋏 (はさみ) - scissors
1997. 鞄 (かばん) - bag, handbag, briefcase
1998. 顎 (あご) - jaw, chin
1999. 飴 (あめ) - candy, sweets
2000. 石鹸 (せっけん) - soap
2001. 差 (さ) - difference (Card #2459)
2002. 失う (うしなう) - lose, miss (Card #2870)
2003. 外れる (はずれる) - come off (Card #4066)
2004. 測る (はかる) - measure, gauge (Card #5182)
2005. 含める (ふくめる) - include (Card #5314)
2006. 含む (ふくむ) - contain, include (Card #5315)
2007. 頂戴 (ちょうだい) - getting, receiving (Card #5994)`;

export const EMBEDDED_TRANSLATIONS: Record<string, WordTranslation> = {
  "1": {
    "urduMeaning": "وہ",
    "sindhiMeaning": "اهو"
  },
  "2": {
    "urduMeaning": "ایک چیز",
    "sindhiMeaning": "هڪ شيءِ"
  },
  "3": {
    "urduMeaning": "ایک",
    "sindhiMeaning": "هڪ"
  },
  "4": {
    "urduMeaning": "دو",
    "sindhiMeaning": "ٻه"
  },
  "5": {
    "urduMeaning": "دو چیزیں",
    "sindhiMeaning": "ٻه شيون"
  },
  "6": {
    "urduMeaning": "تین",
    "sindhiMeaning": "ٽي"
  },
  "7": {
    "urduMeaning": "تین چیزیں",
    "sindhiMeaning": "ٽي شيون"
  },
  "8": {
    "urduMeaning": "چار چیزیں",
    "sindhiMeaning": "چار شيون"
  },
  "9": {
    "urduMeaning": "چار",
    "sindhiMeaning": "چار"
  },
  "10": {
    "urduMeaning": "یہ",
    "sindhiMeaning": "هي"
  },
  "11": {
    "urduMeaning": "چار",
    "sindhiMeaning": "چار"
  },
  "12": {
    "urduMeaning": "پانچ چیزیں",
    "sindhiMeaning": "پنج شيون"
  },
  "13": {
    "urduMeaning": "پانچ",
    "sindhiMeaning": "پنج"
  },
  "14": {
    "urduMeaning": "چھ چیزیں",
    "sindhiMeaning": "ڇھ شيون"
  },
  "15": {
    "urduMeaning": "چھ",
    "sindhiMeaning": "ڇھ"
  },
  "16": {
    "urduMeaning": "سات",
    "sindhiMeaning": "ست"
  },
  "17": {
    "urduMeaning": "سات چیزیں",
    "sindhiMeaning": "ست شيون"
  },
  "18": {
    "urduMeaning": "آٹھ",
    "sindhiMeaning": "اٺ"
  },
  "19": {
    "urduMeaning": "آٹھ چیزیں",
    "sindhiMeaning": "اٺ شيون"
  },
  "20": {
    "urduMeaning": "بننا، ہونا",
    "sindhiMeaning": "ٿيڻ، بڻجڻ"
  },
  "21": {
    "urduMeaning": "نو",
    "sindhiMeaning": "نو"
  },
  "22": {
    "urduMeaning": "نو عدد",
    "sindhiMeaning": "نو شيون"
  },
  "23": {
    "urduMeaning": "دس",
    "sindhiMeaning": "ڏهه"
  },
  "24": {
    "urduMeaning": "سو",
    "sindhiMeaning": "سو"
  },
  "25": {
    "urduMeaning": "ایک ہزار",
    "sindhiMeaning": "هڪ هزار"
  },
  "26": {
    "urduMeaning": "دس ہزار",
    "sindhiMeaning": "ڏهه هزار"
  },
  "27": {
    "urduMeaning": "دائرہ",
    "sindhiMeaning": "دايرو"
  },
  "28": {
    "urduMeaning": "ین (جاپانی کرنسی)",
    "sindhiMeaning": "ين (جاپاني ڪرنسي)"
  },
  "29": {
    "urduMeaning": "وقت، زمانہ",
    "sindhiMeaning": "وقت، زمانو"
  },
  "30": {
    "urduMeaning": "کرنا",
    "sindhiMeaning": "ڪرڻ"
  },
  "31": {
    "urduMeaning": "کبھی کبھار",
    "sindhiMeaning": "ڪڏهن ڪڏهن"
  },
  "32": {
    "urduMeaning": "دن، سورج",
    "sindhiMeaning": "ڏينهن، سج"
  },
  "33": {
    "urduMeaning": "چھ دن، چھ تاریخ",
    "sindhiMeaning": "ڇهه ڏينهن، ڇهين تاريخ"
  },
  "34": {
    "urduMeaning": "تین دن، تین تاریخ",
    "sindhiMeaning": "ٽي ڏينهن، ٽين تاريخ"
  },
  "35": {
    "urduMeaning": "پانچ دن، پانچ تاریخ",
    "sindhiMeaning": "پنج ڏينهن، پنجين تاريخ"
  },
  "36": {
    "urduMeaning": "آٹھ دن، آٹھ تاریخ",
    "sindhiMeaning": "اٺ ڏينهن، اٺين تاريخ"
  },
  "37": {
    "urduMeaning": "بیس دن، بیس تاریخ",
    "sindhiMeaning": "ويهه ڏينهن، ويهين تاريخ"
  },
  "38": {
    "urduMeaning": "دو دن، دو تاریخ",
    "sindhiMeaning": "ٻه ڏينهن، ٻين تاريخ"
  },
  "39": {
    "urduMeaning": "نو دن، نو تاریخ",
    "sindhiMeaning": "نَو ڏينهن، نائين تاريخ"
  },
  "40": {
    "urduMeaning": "جگہ، مقام",
    "sindhiMeaning": "جڳهه، هنڌ"
  },
  "41": {
    "urduMeaning": "مہینے کی پہلی تاریخ",
    "sindhiMeaning": "مهيني جي پهرين تاريخ"
  },
  "42": {
    "urduMeaning": "دس دن، دس تاریخ",
    "sindhiMeaning": "ڏهه ڏينهن، ڏهين تاريخ"
  },
  "43": {
    "urduMeaning": "سات دن، سات تاریخ",
    "sindhiMeaning": "ست ڏينهن، ستين تاريخ"
  },
  "44": {
    "urduMeaning": "چار دن؛ مہینے کی چوتھی تاریخ",
    "sindhiMeaning": "چار ڏينهن؛ مهيني جي چوٿين تاريخ"
  },
  "45": {
    "urduMeaning": "چاند",
    "sindhiMeaning": "چنڊ"
  },
  "46": {
    "urduMeaning": "پانی",
    "sindhiMeaning": "پاڻي"
  },
  "47": {
    "urduMeaning": "پیسہ، دھات",
    "sindhiMeaning": "پئسا، ڌاتو"
  },
  "48": {
    "urduMeaning": "اتوار",
    "sindhiMeaning": "آچر"
  },
  "49": {
    "urduMeaning": "ہفتہ",
    "sindhiMeaning": "ڇنڇر"
  },
  "50": {
    "urduMeaning": "کرنا",
    "sindhiMeaning": "ڪرڻ"
  },
  "51": {
    "urduMeaning": "جمعہ",
    "sindhiMeaning": "جمعو"
  },
  "52": {
    "urduMeaning": "پیر",
    "sindhiMeaning": "سومر"
  },
  "53": {
    "urduMeaning": "جمعرات",
    "sindhiMeaning": "خميس"
  },
  "54": {
    "urduMeaning": "ہفتے کا دن",
    "sindhiMeaning": "هفتي جو ڏينهن"
  },
  "55": {
    "urduMeaning": "منگل",
    "sindhiMeaning": "اڱارو"
  },
  "56": {
    "urduMeaning": "بدھ",
    "sindhiMeaning": "اربع"
  },
  "57": {
    "urduMeaning": "ہفتہ",
    "sindhiMeaning": "هفتو"
  },
  "58": {
    "urduMeaning": "سال، عمر",
    "sindhiMeaning": "سال، عمر"
  },
  "59": {
    "urduMeaning": "سمجھنا",
    "sindhiMeaning": "سمجهڻ"
  },
  "60": {
    "urduMeaning": "اس طرح",
    "sindhiMeaning": "ان طرح"
  },
  "61": {
    "urduMeaning": "کیا",
    "sindhiMeaning": "ڇا"
  },
  "62": {
    "urduMeaning": "آگے، پہلے",
    "sindhiMeaning": "اڳتي، پهريان"
  },
  "63": {
    "urduMeaning": "اس سال",
    "sindhiMeaning": "هن سال"
  },
  "64": {
    "urduMeaning": "ابھی",
    "sindhiMeaning": "هاڻي"
  },
  "65": {
    "urduMeaning": "آج",
    "sindhiMeaning": "اڄ"
  },
  "66": {
    "urduMeaning": "اس مہینے",
    "sindhiMeaning": "هن مهيني"
  },
  "67": {
    "urduMeaning": "اس ہفتے",
    "sindhiMeaning": "هن هفتي"
  },
  "68": {
    "urduMeaning": "آنا",
    "sindhiMeaning": "اچڻ"
  },
  "69": {
    "urduMeaning": "اگلا سال، آئندہ سال",
    "sindhiMeaning": "ايندڙ سال"
  },
  "70": {
    "urduMeaning": "پہلے ہی، اب تک",
    "sindhiMeaning": "اڳ ئي، هاڻي تائين"
  },
  "71": {
    "urduMeaning": "جانا",
    "sindhiMeaning": "وڃڻ"
  },
  "72": {
    "urduMeaning": "واپس جانا، لوٹنا",
    "sindhiMeaning": "واپس وڃڻ، موٽڻ"
  },
  "73": {
    "urduMeaning": "بڑا",
    "sindhiMeaning": "وڏو"
  },
  "74": {
    "urduMeaning": "چھوٹا",
    "sindhiMeaning": "ننڍو"
  },
  "75": {
    "urduMeaning": "کم، تھوڑا",
    "sindhiMeaning": "گهٽ، ٿورو"
  },
  "76": {
    "urduMeaning": "تھوڑا، ذرا",
    "sindhiMeaning": "ٿورو، ذرو"
  },
  "77": {
    "urduMeaning": "زیادہ، بہت",
    "sindhiMeaning": "گهڻو، تمام گهڻو"
  },
  "78": {
    "urduMeaning": "شاید، غالباً",
    "sindhiMeaning": "شايد، غالباً"
  },
  "79": {
    "urduMeaning": "اٹھانا، بلند کرنا",
    "sindhiMeaning": "مٿي کڻڻ، وڌائڻ"
  },
  "80": {
    "urduMeaning": "اکثر، بار بار",
    "sindhiMeaning": "اڪثر، گهڻو ڪري"
  },
  "81": {
    "urduMeaning": "چڑھنا، اوپر جانا",
    "sindhiMeaning": "چڙهڻ، مٿي وڃڻ"
  },
  "82": {
    "urduMeaning": "اوپر، بالا",
    "sindhiMeaning": "مٿي، مٿان"
  },
  "83": {
    "urduMeaning": "نیچے، تلے",
    "sindhiMeaning": "هيٺ، هيٺان"
  },
  "84": {
    "urduMeaning": "دایاں، دائیں",
    "sindhiMeaning": "ساڄو، ساڄي"
  },
  "85": {
    "urduMeaning": "بایاں، بائیں",
    "sindhiMeaning": "کاٻو، کاٻي"
  },
  "86": {
    "urduMeaning": "سمت، طرف",
    "sindhiMeaning": "طرف، پاسو"
  },
  "87": {
    "urduMeaning": "بالغ، بڑا",
    "sindhiMeaning": "بالغ، وڏو"
  },
  "88": {
    "urduMeaning": "شخص، آدمی",
    "sindhiMeaning": "ماڻهو، شخص"
  },
  "89": {
    "urduMeaning": "ایک شخص، اکیلا",
    "sindhiMeaning": "هڪ ماڻهو، اڪيلو"
  },
  "90": {
    "urduMeaning": "کیسے، کیا",
    "sindhiMeaning": "ڪيئن، ڇا"
  },
  "91": {
    "urduMeaning": "ڈالنا، اندر رکھنا",
    "sindhiMeaning": "وجهڻ، اندر رکڻ"
  },
  "92": {
    "urduMeaning": "داخل ہونا، اندر آنا",
    "sindhiMeaning": "داخل ٿيڻ، اندر اچڻ"
  },
  "93": {
    "urduMeaning": "باہر جانا، نکلنا",
    "sindhiMeaning": "ٻاهر وڃڻ، نڪرڻ"
  },
  "94": {
    "urduMeaning": "کر سکنا، ماہر ہونا",
    "sindhiMeaning": "ڪري سگھڻ، مهارت هئڻ"
  },
  "95": {
    "urduMeaning": "باہر نکالنا، جمع کرانا",
    "sindhiMeaning": "ٻاهر ڪڍڻ، جمع ڪرائڻ"
  },
  "96": {
    "urduMeaning": "کتاب، جلد",
    "sindhiMeaning": "ڪتاب، جلد"
  },
  "97": {
    "urduMeaning": "چھٹی لینا، آرام کرنا",
    "sindhiMeaning": "موڪل وٺڻ، آرام ڪرڻ"
  },
  "98": {
    "urduMeaning": "جسم، صحت",
    "sindhiMeaning": "جسم، صحت"
  },
  "99": {
    "urduMeaning": "آنکھ",
    "sindhiMeaning": "اک"
  },
  "100": {
    "urduMeaning": "کہاں",
    "sindhiMeaning": "ڪٿي"
  },
  "101": {
    "urduMeaning": "منہ",
    "sindhiMeaning": "وات"
  },
  "102": {
    "urduMeaning": "کان، سماعت",
    "sindhiMeaning": "ڪن، ٻڌڻ"
  },
  "103": {
    "urduMeaning": "ماہر، عمدہ",
    "sindhiMeaning": "ماهر، سٺو"
  },
  "104": {
    "urduMeaning": "ہاتھ",
    "sindhiMeaning": "هٿ"
  },
  "105": {
    "urduMeaning": "ٹانگ، پاؤں",
    "sindhiMeaning": "ٽنگ، پير"
  },
  "106": {
    "urduMeaning": "خالی ہونا، بھیڑ کم ہونا",
    "sindhiMeaning": "خالي ٿيڻ، رش گهٽجڻ"
  },
  "107": {
    "urduMeaning": "مرد، نر",
    "sindhiMeaning": "مرد، نر"
  },
  "108": {
    "urduMeaning": "عورت، لڑکی",
    "sindhiMeaning": "عورت، ڇوڪري"
  },
  "109": {
    "urduMeaning": "بچہ",
    "sindhiMeaning": "ٻار"
  },
  "110": {
    "urduMeaning": "دینا",
    "sindhiMeaning": "ڏيڻ"
  },
  "111": {
    "urduMeaning": "پسندیدہ، پسند",
    "sindhiMeaning": "پسنديده، پسند"
  },
  "112": {
    "urduMeaning": "بہت پسند، محبت",
    "sindhiMeaning": "تمام گهڻو پسند، محبت"
  },
  "113": {
    "urduMeaning": "میں",
    "sindhiMeaning": "مان، آئون"
  },
  "114": {
    "urduMeaning": "دوست، ساتھی",
    "sindhiMeaning": "دوست، ساٿي"
  },
  "115": {
    "urduMeaning": "گھر، خاندان",
    "sindhiMeaning": "گهر، خاندان"
  },
  "116": {
    "urduMeaning": "مزاج، روح، دل",
    "sindhiMeaning": "مزاج، روح، دل"
  },
  "117": {
    "urduMeaning": "صحت مند، چست",
    "sindhiMeaning": "صحتمند، چست"
  },
  "118": {
    "urduMeaning": "موسم",
    "sindhiMeaning": "موسم"
  },
  "119": {
    "urduMeaning": "دھوپ نکلنا، مطلع صاف ہونا",
    "sindhiMeaning": "اس نڪرڻ، موسم صاف ٿيڻ"
  },
  "120": {
    "urduMeaning": "اس طرح، ایسا",
    "sindhiMeaning": "هن طرح، اهڙو"
  },
  "121": {
    "urduMeaning": "کل (گزرا ہوا)",
    "sindhiMeaning": "ڪالهه"
  },
  "122": {
    "urduMeaning": "کھولنا",
    "sindhiMeaning": "کولڻ"
  },
  "123": {
    "urduMeaning": "کھلنا، کھولنا",
    "sindhiMeaning": "کلڻ، کولڻ"
  },
  "124": {
    "urduMeaning": "بند کرنا، موندنا",
    "sindhiMeaning": "بند ڪرڻ، ٻوٽڻ"
  },
  "125": {
    "urduMeaning": "بند کرنا",
    "sindhiMeaning": "بند ڪرڻ"
  },
  "126": {
    "urduMeaning": "بند ہونا",
    "sindhiMeaning": "بند ٿيڻ"
  },
  "127": {
    "urduMeaning": "سننا، پوچھنا",
    "sindhiMeaning": "ٻڌڻ، پڇڻ"
  },
  "128": {
    "urduMeaning": "وقت، گھنٹہ",
    "sindhiMeaning": "وقت، ڪلاڪ"
  },
  "129": {
    "urduMeaning": "اونچا، لمبا",
    "sindhiMeaning": "اوچو، ڊگهو"
  },
  "130": {
    "urduMeaning": "دینا (مجھے )",
    "sindhiMeaning": "ڏيڻ (مون کي)"
  },
  "131": {
    "urduMeaning": "سستا",
    "sindhiMeaning": "سستو"
  },
  "132": {
    "urduMeaning": "نیچا، پست",
    "sindhiMeaning": "هيٺانهون، ننڍو"
  },
  "133": {
    "urduMeaning": "سامنے، پہلے",
    "sindhiMeaning": "اڳيان، اڳ"
  },
  "134": {
    "urduMeaning": "بعد میں",
    "sindhiMeaning": "پوءِ"
  },
  "135": {
    "urduMeaning": "پیچھے",
    "sindhiMeaning": "پٺيان"
  },
  "136": {
    "urduMeaning": "دوپہر کے بعد، سہ پہر",
    "sindhiMeaning": "منجهند کان پوءِ، ٽپهري"
  },
  "137": {
    "urduMeaning": "صبح، دوپہر سے پہلے",
    "sindhiMeaning": "صبح، منجهند کان اڳ"
  },
  "138": {
    "urduMeaning": "صبح",
    "sindhiMeaning": "صبح"
  },
  "139": {
    "urduMeaning": "دن، دوپہر، دوپہر کا کھانا",
    "sindhiMeaning": "ڏينهن، منجهند، منجهند جي ماني"
  },
  "140": {
    "urduMeaning": "کافی، خاصا",
    "sindhiMeaning": "ڪافي، چڱو خاصو"
  },
  "141": {
    "urduMeaning": "شام",
    "sindhiMeaning": "شام"
  },
  "142": {
    "urduMeaning": "آج شام، آج رات",
    "sindhiMeaning": "اڄ شام، اڄ رات"
  },
  "143": {
    "urduMeaning": "رات",
    "sindhiMeaning": "رات"
  },
  "144": {
    "urduMeaning": "کھانا",
    "sindhiMeaning": "کائڻ"
  },
  "145": {
    "urduMeaning": "پینا",
    "sindhiMeaning": "پيئڻ"
  },
  "146": {
    "urduMeaning": "پکے ہوئے چاول، کھانا",
    "sindhiMeaning": "رڌل چانور، ماني"
  },
  "147": {
    "urduMeaning": "خریدنا",
    "sindhiMeaning": "خريد ڪرڻ، وٺڻ"
  },
  "148": {
    "urduMeaning": "دیکھنا",
    "sindhiMeaning": "ڏسڻ"
  },
  "149": {
    "urduMeaning": "دکھانا",
    "sindhiMeaning": "ڏيکارڻ"
  },
  "150": {
    "urduMeaning": "مزید، زیادہ",
    "sindhiMeaning": "وڌيڪ"
  },
  "151": {
    "urduMeaning": "ڈھونڈنا، پانا",
    "sindhiMeaning": "ڳولڻ، لهڻ"
  },
  "152": {
    "urduMeaning": "نظر آنا، دکھائی دینا",
    "sindhiMeaning": "نظر اچڻ، ڏسجڻ"
  },
  "153": {
    "urduMeaning": "مل جانا، پکڑا جانا",
    "sindhiMeaning": "لڀڻ، پڪڙجڻ"
  },
  "154": {
    "urduMeaning": "کہنا، بتانا",
    "sindhiMeaning": "چوڻ، ٻڌائڻ"
  },
  "155": {
    "urduMeaning": "بولنا، بات کرنا",
    "sindhiMeaning": "ڳالهائڻ، ٻڌائڻ"
  },
  "156": {
    "urduMeaning": "پڑھنا",
    "sindhiMeaning": "پڙهڻ"
  },
  "157": {
    "urduMeaning": "چینی حروف",
    "sindhiMeaning": "چيني اکر"
  },
  "158": {
    "urduMeaning": "لکھنا",
    "sindhiMeaning": "لکڻ"
  },
  "159": {
    "urduMeaning": "یاد کرنا، سیکھنا",
    "sindhiMeaning": "ياد ڪرڻ، سکڻ"
  },
  "160": {
    "urduMeaning": "وہاں",
    "sindhiMeaning": "اتي"
  },
  "161": {
    "urduMeaning": "ملنا",
    "sindhiMeaning": "ملڻ"
  },
  "162": {
    "urduMeaning": "کام",
    "sindhiMeaning": "ڪم"
  },
  "163": {
    "urduMeaning": "صورتحال",
    "sindhiMeaning": "صورتحال"
  },
  "164": {
    "urduMeaning": "کار",
    "sindhiMeaning": "ڪار"
  },
  "165": {
    "urduMeaning": "ٹرین",
    "sindhiMeaning": "ٽرين"
  },
  "166": {
    "urduMeaning": "ریلوے اسٹیشن",
    "sindhiMeaning": "ريلوي اسٽيشن"
  },
  "167": {
    "urduMeaning": "راستہ، سڑک، گلی",
    "sindhiMeaning": "رستو، سڙڪ، گهٽي"
  },
  "168": {
    "urduMeaning": "دوسرا، دیگر",
    "sindhiMeaning": "ٻيو"
  },
  "169": {
    "urduMeaning": "روکنا، چھوڑنا، ختم کرنا",
    "sindhiMeaning": "روڪڻ، ڇڏي ڏيڻ، ختم ڪرڻ"
  },
  "170": {
    "urduMeaning": "یہاں",
    "sindhiMeaning": "هتي"
  },
  "171": {
    "urduMeaning": "چلنا، پیدل چلنا",
    "sindhiMeaning": "هلڻ، پيادل هلڻ"
  },
  "172": {
    "urduMeaning": "دوڑنا",
    "sindhiMeaning": "ڊوڙڻ"
  },
  "173": {
    "urduMeaning": "قریب، نزدیک",
    "sindhiMeaning": "ويجهو، قريب"
  },
  "174": {
    "urduMeaning": "قریب، نزدیک",
    "sindhiMeaning": "ويجهو، قريب"
  },
  "175": {
    "urduMeaning": "آس پاس، قرب و جوار",
    "sindhiMeaning": "آسپاس، ويجهڙائي"
  },
  "176": {
    "urduMeaning": "دور",
    "sindhiMeaning": "پري"
  },
  "177": {
    "urduMeaning": "لمبا",
    "sindhiMeaning": "ڊگهو"
  },
  "178": {
    "urduMeaning": "چھوٹا، مختصر",
    "sindhiMeaning": "ننڍو، مختصر"
  },
  "179": {
    "urduMeaning": "چوڑا، وسیع",
    "sindhiMeaning": "ويڪرو، وسيع"
  },
  "180": {
    "urduMeaning": "حاصل کرنا، پانا",
    "sindhiMeaning": "حاصل ڪرڻ، وٺڻ"
  },
  "181": {
    "urduMeaning": "سب، تمام، مکمل",
    "sindhiMeaning": "سڀ، سمورو، مڪمل"
  },
  "182": {
    "urduMeaning": "ملک، وطن",
    "sindhiMeaning": "ملڪ، وطن، ديس"
  },
  "183": {
    "urduMeaning": "سفید، کورا",
    "sindhiMeaning": "اڇو، خالي"
  },
  "184": {
    "urduMeaning": "سرخ، لال",
    "sindhiMeaning": "ڳاڙهو، لال"
  },
  "185": {
    "urduMeaning": "کمرہ",
    "sindhiMeaning": "ڪمرو"
  },
  "186": {
    "urduMeaning": "چاول",
    "sindhiMeaning": "چانور"
  },
  "187": {
    "urduMeaning": "ابھی تک، ابھی",
    "sindhiMeaning": "اڃا تائين، اڃا"
  },
  "188": {
    "urduMeaning": "ہونا، موجود ہونا",
    "sindhiMeaning": "هجڻ، موجود هجڻ"
  },
  "189": {
    "urduMeaning": "نہ ہونا، غائب ہونا",
    "sindhiMeaning": "نه هجڻ، ناهي"
  },
  "190": {
    "urduMeaning": "بہت، نہایت",
    "sindhiMeaning": "تمام گهڻو، ڏاڍو"
  },
  "191": {
    "urduMeaning": "بنانا، تخلیق کرنا",
    "sindhiMeaning": "ٺاهڻ، پيدا ڪرڻ"
  },
  "192": {
    "urduMeaning": "استعمال کرنا",
    "sindhiMeaning": "استعمال ڪرڻ، ڪتب آڻڻ"
  },
  "193": {
    "urduMeaning": "مٹانا، بند کرنا، بجھانا",
    "sindhiMeaning": "مٽائڻ، بند ڪرڻ، وسائڻ"
  },
  "194": {
    "urduMeaning": "بیچنا، فروخت کرنا",
    "sindhiMeaning": "وڪڻڻ، فروخت ڪرڻ"
  },
  "195": {
    "urduMeaning": "دکان",
    "sindhiMeaning": "دڪان"
  },
  "196": {
    "urduMeaning": "بہار، موسمِ بہار",
    "sindhiMeaning": "بهار، بهار جي مند"
  },
  "197": {
    "urduMeaning": "گرمی، موسمِ گرما",
    "sindhiMeaning": "اونهارو، گرميءَ جي مند"
  },
  "198": {
    "urduMeaning": "خزاں، موسمِ خزاں",
    "sindhiMeaning": "سرءُ، خزان"
  },
  "199": {
    "urduMeaning": "سردی، موسمِ سرما",
    "sindhiMeaning": "سيارو، سرديءَ جي مند"
  },
  "200": {
    "urduMeaning": "سب، ہر کوئی",
    "sindhiMeaning": "سڀ، هر ڪو"
  },
  "201": {
    "urduMeaning": "گرم (موسم کے لیے )",
    "sindhiMeaning": "گرم (موسم لاءِ)"
  },
  "202": {
    "urduMeaning": "گرم (چیز کے لیے )",
    "sindhiMeaning": "گرم، تتل (شئي لاءِ)"
  },
  "203": {
    "urduMeaning": "ٹھنڈا، سرد (موسم کے لیے )",
    "sindhiMeaning": "ٿڌو، سرد (موسم لاءِ)"
  },
  "204": {
    "urduMeaning": "گرم، نیم گرم، خوشگوار",
    "sindhiMeaning": "گرم، هلڪو گرم"
  },
  "205": {
    "urduMeaning": "نیا",
    "sindhiMeaning": "نئون"
  },
  "206": {
    "urduMeaning": "پرانا",
    "sindhiMeaning": "پراڻو"
  },
  "207": {
    "urduMeaning": "اچھا، بہتر",
    "sindhiMeaning": "سٺو، چڱو"
  },
  "208": {
    "urduMeaning": "برا، خراب",
    "sindhiMeaning": "خراب، برو"
  },
  "209": {
    "urduMeaning": "سوچنا، خیال کرنا",
    "sindhiMeaning": "سوچڻ، خيال ڪرڻ"
  },
  "210": {
    "urduMeaning": "ہمیشہ",
    "sindhiMeaning": "هميشه"
  },
  "211": {
    "urduMeaning": "بھولنا، بھول جانا",
    "sindhiMeaning": "وسارڻ، ڀلجي وڃڻ"
  },
  "212": {
    "urduMeaning": "سوچنا، غور کرنا",
    "sindhiMeaning": "سوچڻ، غور ڪرڻ"
  },
  "213": {
    "urduMeaning": "فیصلہ کرنا، طے کرنا",
    "sindhiMeaning": "فيصلو ڪرڻ، طئي ڪرڻ"
  },
  "214": {
    "urduMeaning": "طے ہونا، فیصلہ ہونا",
    "sindhiMeaning": "طئي ٿيڻ، فيصلو ٿيڻ"
  },
  "215": {
    "urduMeaning": "جاننا، معلوم ہونا",
    "sindhiMeaning": "ڄاڻڻ، معلوم ٿيڻ"
  },
  "216": {
    "urduMeaning": "سب سے زیادہ، پہلا",
    "sindhiMeaning": "سڀ کان وڌيڪ، پهريون"
  },
  "217": {
    "urduMeaning": "رہنا، سکونت اختیار کرنا",
    "sindhiMeaning": "رهڻ، رهائش رکڻ"
  },
  "218": {
    "urduMeaning": "نام",
    "sindhiMeaning": "نالو"
  },
  "219": {
    "urduMeaning": "کھانا، خوراک",
    "sindhiMeaning": "کاڌو، خوراڪ"
  },
  "220": {
    "urduMeaning": "کب",
    "sindhiMeaning": "ڪڏهن"
  },
  "221": {
    "urduMeaning": "مشروب، پینے کی چیز",
    "sindhiMeaning": "پيئڻ جي شئي، شربت"
  },
  "222": {
    "urduMeaning": "بھاری، سنگین",
    "sindhiMeaning": "ڳرو، سنگين"
  },
  "223": {
    "urduMeaning": "ہلکا",
    "sindhiMeaning": "هلڪو"
  },
  "224": {
    "urduMeaning": "بھیجنا، روانہ کرنا",
    "sindhiMeaning": "موڪلڻ، روانو ڪرڻ"
  },
  "225": {
    "urduMeaning": "لینا، حاصل کرنا",
    "sindhiMeaning": "وٺڻ، حاصل ڪرڻ"
  },
  "226": {
    "urduMeaning": "انتظار کرنا",
    "sindhiMeaning": "انتظار ڪرڻ"
  },
  "227": {
    "urduMeaning": "رکھنا، پاس ہونا",
    "sindhiMeaning": "رکڻ، وٽ هجڻ"
  },
  "228": {
    "urduMeaning": "احساس، جذبہ",
    "sindhiMeaning": "احساس، جذبو"
  },
  "229": {
    "urduMeaning": "جینا، زندہ رہنا",
    "sindhiMeaning": "جيئڻ، زنده رهڻ"
  },
  "230": {
    "urduMeaning": "کون سا، کس طرف",
    "sindhiMeaning": "ڪهڙو، ڪهڙي پاسي"
  },
  "231": {
    "urduMeaning": "استاد، معلم",
    "sindhiMeaning": "استاد، معلم"
  },
  "232": {
    "urduMeaning": "یونیورسٹی، کالج",
    "sindhiMeaning": "يونيورسٽي، ڪاليج"
  },
  "233": {
    "urduMeaning": "طالب علم",
    "sindhiMeaning": "شاگرد"
  },
  "234": {
    "urduMeaning": "یونیورسٹی کا طالب علم",
    "sindhiMeaning": "يونيورسٽي جو شاگرد"
  },
  "235": {
    "urduMeaning": "اسکول",
    "sindhiMeaning": "اسڪول"
  },
  "236": {
    "urduMeaning": "ہائی اسکول کا طالب علم",
    "sindhiMeaning": "هاءِ اسڪول جو شاگرد"
  },
  "237": {
    "urduMeaning": "پڑھانا، سکھانا، بتانا",
    "sindhiMeaning": "پڙهائڻ، سيکارڻ، ٻڌائڻ"
  },
  "238": {
    "urduMeaning": "مطالعہ، پڑھائی",
    "sindhiMeaning": "مطالعو، پڙهائي"
  },
  "239": {
    "urduMeaning": "مضبوط، طاقتور",
    "sindhiMeaning": "مضبوط، طاقتور"
  },
  "240": {
    "urduMeaning": "کون سا، کیا",
    "sindhiMeaning": "ڪهڙو، ڇا"
  },
  "241": {
    "urduMeaning": "کمزور",
    "sindhiMeaning": "ڪمزور"
  },
  "242": {
    "urduMeaning": "کھینچنا",
    "sindhiMeaning": "ڇڪڻ"
  },
  "243": {
    "urduMeaning": "سوال",
    "sindhiMeaning": "سوال"
  },
  "244": {
    "urduMeaning": "مشکل",
    "sindhiMeaning": "مشڪل"
  },
  "245": {
    "urduMeaning": "تعداد، عدد",
    "sindhiMeaning": "تعداد، انگ"
  },
  "246": {
    "urduMeaning": "جیتنا",
    "sindhiMeaning": "کٽڻ"
  },
  "247": {
    "urduMeaning": "ہارنا، شکست کھانا",
    "sindhiMeaning": "هارائڻ، شڪست کائڻ"
  },
  "248": {
    "urduMeaning": "واقعی، سچ مچ",
    "sindhiMeaning": "حقيقت ۾، سچ پچ"
  },
  "249": {
    "urduMeaning": "ضرورت ہونا، درکار ہونا",
    "sindhiMeaning": "ضرورت هجڻ، گهرج هجڻ"
  },
  "250": {
    "urduMeaning": "دروازہ",
    "sindhiMeaning": "دروازو"
  },
  "251": {
    "urduMeaning": "گھڑی",
    "sindhiMeaning": "گهڙيال"
  },
  "252": {
    "urduMeaning": "ادا کرنا",
    "sindhiMeaning": "ادا ڪرڻ"
  },
  "253": {
    "urduMeaning": "کاٹنا",
    "sindhiMeaning": "ڪٽڻ"
  },
  "254": {
    "urduMeaning": "تبدیل کرنا، بدلنا",
    "sindhiMeaning": "تبديل ڪرڻ، مٽائڻ"
  },
  "255": {
    "urduMeaning": "سوار ہونا، چڑھنا",
    "sindhiMeaning": "سوار ٿيڻ، چڙهڻ"
  },
  "256": {
    "urduMeaning": "پہننا",
    "sindhiMeaning": "پائڻ"
  },
  "257": {
    "urduMeaning": "کھڑا ہونا",
    "sindhiMeaning": "اُڀو ٿيڻ"
  },
  "258": {
    "urduMeaning": "بیٹھنا",
    "sindhiMeaning": "ويهڻ"
  },
  "259": {
    "urduMeaning": "اگلا",
    "sindhiMeaning": "ايندڙ"
  },
  "260": {
    "urduMeaning": "بات چیت کرنا",
    "sindhiMeaning": "ڳالهائڻ"
  },
  "261": {
    "urduMeaning": "حرکت کرنا",
    "sindhiMeaning": "حرڪت ڪرڻ"
  },
  "262": {
    "urduMeaning": "کام کرنا",
    "sindhiMeaning": "ڪم ڪرڻ"
  },
  "263": {
    "urduMeaning": "جلدی",
    "sindhiMeaning": "جلدي"
  },
  "264": {
    "urduMeaning": "تیز",
    "sindhiMeaning": "تيز"
  },
  "265": {
    "urduMeaning": "دیر سے، سست",
    "sindhiMeaning": "دير سان، سست"
  },
  "266": {
    "urduMeaning": "شروع کرنا",
    "sindhiMeaning": "شروع ڪرڻ"
  },
  "267": {
    "urduMeaning": "شروع ہونا",
    "sindhiMeaning": "شروع ٿيڻ"
  },
  "268": {
    "urduMeaning": "ختم کرنا",
    "sindhiMeaning": "ختم ڪرڻ"
  },
  "269": {
    "urduMeaning": "اختتام",
    "sindhiMeaning": "آخر، پڄاڻي"
  },
  "270": {
    "urduMeaning": "میز",
    "sindhiMeaning": "ميز"
  },
  "271": {
    "urduMeaning": "گزشتہ سال",
    "sindhiMeaning": "گزريل سال"
  },
  "272": {
    "urduMeaning": "کاغذ",
    "sindhiMeaning": "ڪاغذ"
  },
  "273": {
    "urduMeaning": "لطف اٹھانا",
    "sindhiMeaning": "مزو وٺڻ"
  },
  "274": {
    "urduMeaning": "مزیدار، خوشگوار",
    "sindhiMeaning": "مزويدار، خوشگوار"
  },
  "275": {
    "urduMeaning": "گانا گانا",
    "sindhiMeaning": "ڳائڻ"
  },
  "276": {
    "urduMeaning": "خواہشمند ہونا",
    "sindhiMeaning": "گهرڻ"
  },
  "277": {
    "urduMeaning": "رنگ",
    "sindhiMeaning": "رنگ"
  },
  "278": {
    "urduMeaning": "بھورا رنگ",
    "sindhiMeaning": "ناسي رنگ"
  },
  "279": {
    "urduMeaning": "فوری، جلد",
    "sindhiMeaning": "فوري، جلد"
  },
  "280": {
    "urduMeaning": "کھیل",
    "sindhiMeaning": "گيم، راند"
  },
  "281": {
    "urduMeaning": "دوبارہ لکھنا",
    "sindhiMeaning": "ٻيهر لکڻ"
  },
  "282": {
    "urduMeaning": "درست ہونا",
    "sindhiMeaning": "درست ٿيڻ"
  },
  "283": {
    "urduMeaning": "لائن، راستہ",
    "sindhiMeaning": "لڪير، رستو"
  },
  "284": {
    "urduMeaning": "مڑنا",
    "sindhiMeaning": "مڙڻ"
  },
  "285": {
    "urduMeaning": "ایک جیسا",
    "sindhiMeaning": "هڪ جهڙو"
  },
  "286": {
    "urduMeaning": "الگ، غلط",
    "sindhiMeaning": "الڳ، غلط"
  },
  "287": {
    "urduMeaning": "لائبریری",
    "sindhiMeaning": "لائبريري، ڪتب خانو"
  },
  "288": {
    "urduMeaning": "قیام کرنا",
    "sindhiMeaning": "رهڻ"
  },
  "289": {
    "urduMeaning": "کھیلنا، سیر کرنا",
    "sindhiMeaning": "راند ڪرڻ، گهمڻ"
  },
  "290": {
    "urduMeaning": "کیوں",
    "sindhiMeaning": "ڇو"
  },
  "291": {
    "urduMeaning": "کپڑے",
    "sindhiMeaning": "ڪپڙا"
  },
  "292": {
    "urduMeaning": "والد، ابا",
    "sindhiMeaning": "والد، بابا"
  },
  "293": {
    "urduMeaning": "والد (اپنا)",
    "sindhiMeaning": "والد (پنهنجو)"
  },
  "294": {
    "urduMeaning": "والدہ، امی",
    "sindhiMeaning": "والده، امڙ"
  },
  "295": {
    "urduMeaning": "والدہ (اپنی)",
    "sindhiMeaning": "والده (پنهنجي)"
  },
  "296": {
    "urduMeaning": "والدین",
    "sindhiMeaning": "والدين"
  },
  "297": {
    "urduMeaning": "بڑی بہن",
    "sindhiMeaning": "وڏي ڀيڻ"
  },
  "298": {
    "urduMeaning": "بڑی بہن",
    "sindhiMeaning": "وڏي ڀيڻ"
  },
  "299": {
    "urduMeaning": "چھوٹی بہن",
    "sindhiMeaning": "ننڍي ڀيڻ"
  },
  "300": {
    "urduMeaning": "پیٹ",
    "sindhiMeaning": "پيٽ"
  },
  "301": {
    "urduMeaning": "بڑا بھائی",
    "sindhiMeaning": "وڏو ڀاءُ"
  },
  "302": {
    "urduMeaning": "بڑا بھائی",
    "sindhiMeaning": "وڏو ڀاءُ"
  },
  "303": {
    "urduMeaning": "چھوٹا بھائی",
    "sindhiMeaning": "ننڍو ڀاءُ"
  },
  "304": {
    "urduMeaning": "بیٹی، لڑکی",
    "sindhiMeaning": "ڌيءَ، ڇوڪري"
  },
  "305": {
    "urduMeaning": "بیٹا",
    "sindhiMeaning": "پٽ"
  },
  "306": {
    "urduMeaning": "نوجوان",
    "sindhiMeaning": "نوجوان"
  },
  "307": {
    "urduMeaning": "وہ (مؤنث)، گرل فرینڈ",
    "sindhiMeaning": "هوءَ، گرل فرينڊ"
  },
  "308": {
    "urduMeaning": "وہ (مذکر)، بوائے فرینڈ",
    "sindhiMeaning": "هو، بوائي فرينڊ"
  },
  "309": {
    "urduMeaning": "شادی",
    "sindhiMeaning": "شادي"
  },
  "310": {
    "urduMeaning": "ملاقات، میٹنگ",
    "sindhiMeaning": "ملاقات، ميٽنگ"
  },
  "311": {
    "urduMeaning": "سائیکل",
    "sindhiMeaning": "سائيڪل"
  },
  "312": {
    "urduMeaning": "خود، اپنا آپ",
    "sindhiMeaning": "پاڻ، پنهنجو پاڻ"
  },
  "313": {
    "urduMeaning": "شوہر",
    "sindhiMeaning": "مڙس"
  },
  "314": {
    "urduMeaning": "جواب دینا",
    "sindhiMeaning": "جواب ڏيڻ"
  },
  "315": {
    "urduMeaning": "دوسرا، الگ",
    "sindhiMeaning": "ٻيو، الڳ"
  },
  "316": {
    "urduMeaning": "بیماری",
    "sindhiMeaning": "بيماري"
  },
  "317": {
    "urduMeaning": "مرنا",
    "sindhiMeaning": "مرڻ"
  },
  "318": {
    "urduMeaning": "دردناک، تکلیف دہ",
    "sindhiMeaning": "دردناڪ، تڪليف ده"
  },
  "319": {
    "urduMeaning": "شراب",
    "sindhiMeaning": "مئي، شراب"
  },
  "320": {
    "urduMeaning": "آن کرنا",
    "sindhiMeaning": "آن ڪرڻ"
  },
  "321": {
    "urduMeaning": "پورا، بھرا ہوا",
    "sindhiMeaning": "پورو، ڀريل"
  },
  "322": {
    "urduMeaning": "اڑنا",
    "sindhiMeaning": "اڏامڻ"
  },
  "323": {
    "urduMeaning": "ہوائی جہاز",
    "sindhiMeaning": "هوائي جهاز"
  },
  "324": {
    "urduMeaning": "درخواست، گزارش",
    "sindhiMeaning": "درخواست، گذارش"
  },
  "325": {
    "urduMeaning": "جاری رہنا",
    "sindhiMeaning": "جاري رهڻ"
  },
  "326": {
    "urduMeaning": "ڈائری",
    "sindhiMeaning": "ڊائري"
  },
  "327": {
    "urduMeaning": "گردن",
    "sindhiMeaning": "ڳچي"
  },
  "328": {
    "urduMeaning": "سر",
    "sindhiMeaning": "سر، مٿو"
  },
  "329": {
    "urduMeaning": "چہرہ",
    "sindhiMeaning": "چهرو"
  },
  "330": {
    "urduMeaning": "وہ (دور کی چیز)",
    "sindhiMeaning": "اهو (پرانهون)"
  },
  "331": {
    "urduMeaning": "محسوس کرنا",
    "sindhiMeaning": "محسوس ڪرڻ"
  },
  "332": {
    "urduMeaning": "تلاش کرنا",
    "sindhiMeaning": "ڳولڻ"
  },
  "333": {
    "urduMeaning": "گرنا",
    "sindhiMeaning": "ڪِرڻ"
  },
  "334": {
    "urduMeaning": "باتھ روم",
    "sindhiMeaning": "باتھ روم"
  },
  "335": {
    "urduMeaning": "ٹھنڈا",
    "sindhiMeaning": "ٿڌو"
  },
  "336": {
    "urduMeaning": "گندا",
    "sindhiMeaning": "گندو"
  },
  "337": {
    "urduMeaning": "موٹا",
    "sindhiMeaning": "ٿلهو"
  },
  "338": {
    "urduMeaning": "بادل چھانا",
    "sindhiMeaning": "بادل ڇائجي وڃڻ"
  },
  "339": {
    "urduMeaning": "خدا، دیوتا",
    "sindhiMeaning": "خدا، ديوتا"
  },
  "340": {
    "urduMeaning": "بدذائقہ، خراب",
    "sindhiMeaning": "بدذائقو، خراب"
  },
  "341": {
    "urduMeaning": "تعمیر کرنا",
    "sindhiMeaning": "تعمير ڪرڻ"
  },
  "342": {
    "urduMeaning": "رکھنا",
    "sindhiMeaning": "رکڻ"
  },
  "343": {
    "urduMeaning": "اطراف، حصہ",
    "sindhiMeaning": "اطراف، پاسو"
  },
  "344": {
    "urduMeaning": "پیلے رنگ کا",
    "sindhiMeaning": "پيلو"
  },
  "345": {
    "urduMeaning": "ساتھ ساتھ",
    "sindhiMeaning": "گڏ، گڏوگڏ"
  },
  "346": {
    "urduMeaning": "سبز، ہرا",
    "sindhiMeaning": "سائو"
  },
  "347": {
    "urduMeaning": "آسان",
    "sindhiMeaning": "آسان"
  },
  "348": {
    "urduMeaning": "بیرون ملک طالب علم",
    "sindhiMeaning": "پرڏيهي شاگرد"
  },
  "349": {
    "urduMeaning": "واپس آنا",
    "sindhiMeaning": "واپس اچڻ"
  },
  "350": {
    "urduMeaning": "پاس، قریب",
    "sindhiMeaning": "پاسيرو، ويجهو"
  },
  "351": {
    "urduMeaning": "اٹھنا، جاگنا",
    "sindhiMeaning": "اٿڻ"
  },
  "352": {
    "urduMeaning": "واقع ہونا",
    "sindhiMeaning": "واقع ٿيڻ"
  },
  "353": {
    "urduMeaning": "جگانا",
    "sindhiMeaning": "جڳائڻ"
  },
  "354": {
    "urduMeaning": "پیدا ہونا، واقع ہونا",
    "sindhiMeaning": "پيدا ٿيڻ، واقع ٿيڻ"
  },
  "355": {
    "urduMeaning": "سونا",
    "sindhiMeaning": "سمهڻ"
  },
  "356": {
    "urduMeaning": "پتلا، باریک",
    "sindhiMeaning": "سُڪو، سنهڙو"
  },
  "357": {
    "urduMeaning": "رکھنا، لادنا",
    "sindhiMeaning": "رکڻ، کڻڻ"
  },
  "358": {
    "urduMeaning": "باندھنا، کسنا",
    "sindhiMeaning": "ٻڌڻ، ڪسڻ"
  },
  "359": {
    "urduMeaning": "میٹھا",
    "sindhiMeaning": "مٺو"
  },
  "360": {
    "urduMeaning": "ادھر",
    "sindhiMeaning": "هڏانهن، هيڏانهن"
  },
  "361": {
    "urduMeaning": "تیز، مرچ والا",
    "sindhiMeaning": "تِکو"
  },
  "362": {
    "urduMeaning": "مہربان، شریف",
    "sindhiMeaning": "رحمدل، مهربان"
  },
  "363": {
    "urduMeaning": "شوہر",
    "sindhiMeaning": "مڙس"
  },
  "364": {
    "urduMeaning": "بیوی",
    "sindhiMeaning": "زال"
  },
  "365": {
    "urduMeaning": "کون",
    "sindhiMeaning": "ڪير"
  },
  "366": {
    "urduMeaning": "محبت کرنا",
    "sindhiMeaning": "محبت ڪرڻ"
  },
  "367": {
    "urduMeaning": "ہنسنا",
    "sindhiMeaning": "کلڻ"
  },
  "368": {
    "urduMeaning": "کھٹا",
    "sindhiMeaning": "کٽو"
  },
  "369": {
    "urduMeaning": "لفظ، زبان",
    "sindhiMeaning": "لفظ، ٻولي"
  },
  "370": {
    "urduMeaning": "طریقہ، جیسا",
    "sindhiMeaning": "طريقو، جيئن"
  },
  "371": {
    "urduMeaning": "بلانا، نام دینا",
    "sindhiMeaning": "سڏڻ، نالو رکڻ"
  },
  "372": {
    "urduMeaning": "چھاتی",
    "sindhiMeaning": "ڇاتي"
  },
  "373": {
    "urduMeaning": "کمر، کولہا",
    "sindhiMeaning": "ڪمر، پاسو"
  },
  "374": {
    "urduMeaning": "قد",
    "sindhiMeaning": "قد"
  },
  "375": {
    "urduMeaning": "کاتاکانا",
    "sindhiMeaning": "ڪاتاکانا"
  },
  "376": {
    "urduMeaning": "ہیراگانا",
    "sindhiMeaning": "هيراگانا"
  },
  "377": {
    "urduMeaning": "اداس",
    "sindhiMeaning": "اداس"
  },
  "378": {
    "urduMeaning": "خوبصورت",
    "sindhiMeaning": "سهڻو، خوبصورت"
  },
  "379": {
    "urduMeaning": "کلاس، سبق",
    "sindhiMeaning": "ڪلاس، سبق"
  },
  "380": {
    "urduMeaning": "وہاں دور",
    "sindhiMeaning": "اتان پري"
  },
  "381": {
    "urduMeaning": "مدد کرنا",
    "sindhiMeaning": "مدد ڪرڻ"
  },
  "382": {
    "urduMeaning": "تنگ",
    "sindhiMeaning": "تنگ"
  },
  "383": {
    "urduMeaning": "چھونا",
    "sindhiMeaning": "چوڻ، هٿ لڳائڻ"
  },
  "384": {
    "urduMeaning": "ناپسند",
    "sindhiMeaning": "ناپسند"
  },
  "385": {
    "urduMeaning": "نہانا",
    "sindhiMeaning": "نهاڻ"
  },
  "386": {
    "urduMeaning": "پیاسا ہونا",
    "sindhiMeaning": "اڃايل ٿيڻ"
  },
  "387": {
    "urduMeaning": "بال",
    "sindhiMeaning": "وار"
  },
  "388": {
    "urduMeaning": "کندھا",
    "sindhiMeaning": "ڪلهو"
  },
  "389": {
    "urduMeaning": "ناک",
    "sindhiMeaning": "نڪ"
  },
  "390": {
    "urduMeaning": "مزیدار",
    "sindhiMeaning": "مزيدار"
  },
  "391": {
    "urduMeaning": "بازو",
    "sindhiMeaning": "ٻانهن"
  },
  "392": {
    "urduMeaning": "لٹکانا، پہننا",
    "sindhiMeaning": "ٽنگڻ، پائڻ"
  },
  "393": {
    "urduMeaning": "میں (نوجوان لڑکا)",
    "sindhiMeaning": "مان (نوجوان ڇوڪرو)"
  },
  "394": {
    "urduMeaning": "برا، نہیں",
    "sindhiMeaning": "خراب، نه"
  },
  "395": {
    "urduMeaning": "ٹھیک",
    "sindhiMeaning": "ٺيڪ"
  },
  "396": {
    "urduMeaning": "نزلہ، زکام",
    "sindhiMeaning": "زڪام، نزلہ"
  },
  "397": {
    "urduMeaning": "صاف، خوبصورت",
    "sindhiMeaning": "صاف، سهڻو"
  },
  "398": {
    "urduMeaning": "خوش",
    "sindhiMeaning": "خوش"
  },
  "399": {
    "urduMeaning": "پھل لگنا",
    "sindhiMeaning": "ميوو لڳڻ"
  },
  "400": {
    "urduMeaning": "وجہ، مقصد، خاطر",
    "sindhiMeaning": "سبب، مقصد، واسطو"
  },
  "401": {
    "urduMeaning": "مزید",
    "sindhiMeaning": "وڌيڪ"
  },
  "402": {
    "urduMeaning": "سات",
    "sindhiMeaning": "ست"
  },
  "403": {
    "urduMeaning": "نو",
    "sindhiMeaning": "نئون"
  },
  "404": {
    "urduMeaning": "سو ملین",
    "sindhiMeaning": "سو ملين"
  },
  "405": {
    "urduMeaning": "بدھ مندر",
    "sindhiMeaning": "ٻڌ مندر"
  },
  "406": {
    "urduMeaning": "ڈالر",
    "sindhiMeaning": "ڊالر"
  },
  "407": {
    "urduMeaning": "سورج، دن",
    "sindhiMeaning": "سج، ڏينهن"
  },
  "408": {
    "urduMeaning": "آگ",
    "sindhiMeaning": "باھ"
  },
  "409": {
    "urduMeaning": "درخت، لکڑی",
    "sindhiMeaning": "وڻ، ڪاٺ"
  },
  "410": {
    "urduMeaning": "سونا، رقم، جمعہ",
    "sindhiMeaning": "سونا، رقم، جمعو"
  },
  "411": {
    "urduMeaning": "سسٹم",
    "sindhiMeaning": "سسٽم"
  },
  "412": {
    "urduMeaning": "کافی، وافر",
    "sindhiMeaning": "ڪافي، گهڻو"
  },
  "413": {
    "urduMeaning": "مقدار، حصہ",
    "sindhiMeaning": "مقدار، حصو"
  },
  "414": {
    "urduMeaning": "بانٹنا، تقسیم کرنا",
    "sindhiMeaning": "ونڊڻ، حصو ڪرڻ"
  },
  "415": {
    "urduMeaning": "تقسیم ہونا، الگ ہونا",
    "sindhiMeaning": "تقسيم ٿيڻ، الڳ ٿيڻ"
  },
  "416": {
    "urduMeaning": "کمپیوٹر",
    "sindhiMeaning": "ڪمپيوٽر"
  },
  "417": {
    "urduMeaning": "کچھ",
    "sindhiMeaning": "ڪجهه"
  },
  "418": {
    "urduMeaning": "کیا",
    "sindhiMeaning": "ڇا"
  },
  "419": {
    "urduMeaning": "پہلے",
    "sindhiMeaning": "پهريان"
  },
  "420": {
    "urduMeaning": "پچھلا مہینہ",
    "sindhiMeaning": "گذريل مهينو"
  },
  "421": {
    "urduMeaning": "دینا (جانوروں، پودوں کو)",
    "sindhiMeaning": "ڏيڻ (جانورن، ٻوٽن کي)"
  },
  "422": {
    "urduMeaning": "پچھلا ہفتہ",
    "sindhiMeaning": "گذريل هفتو"
  },
  "423": {
    "urduMeaning": "اب تک",
    "sindhiMeaning": "هينئر تائين"
  },
  "424": {
    "urduMeaning": "اگلا مہینہ",
    "sindhiMeaning": "ايندڙ مهينو"
  },
  "425": {
    "urduMeaning": "اگلا ہفتہ",
    "sindhiMeaning": "ايندڙ هفتو"
  },
  "426": {
    "urduMeaning": "روبوٹ",
    "sindhiMeaning": "روبوٽ"
  },
  "427": {
    "urduMeaning": "کرنا، انجام دینا",
    "sindhiMeaning": "ڪرڻ، سرانجام ڏيڻ"
  },
  "428": {
    "urduMeaning": "جانا",
    "sindhiMeaning": "وڃڻ"
  },
  "429": {
    "urduMeaning": "جانا",
    "sindhiMeaning": "وڃڻ"
  },
  "430": {
    "urduMeaning": "واپسی",
    "sindhiMeaning": "واپسي"
  },
  "431": {
    "urduMeaning": "تقریباً، مشکل سے",
    "sindhiMeaning": "تقريبن، مشڪل سان"
  },
  "432": {
    "urduMeaning": "سائز",
    "sindhiMeaning": "سائيز، قد ڪاٺ"
  },
  "433": {
    "urduMeaning": "بہت زیادہ",
    "sindhiMeaning": "گهڻو، تمام گهڻو"
  },
  "434": {
    "urduMeaning": "اندر، درمیان",
    "sindhiMeaning": "اندر، وچ ۾"
  },
  "435": {
    "urduMeaning": "لڑکا",
    "sindhiMeaning": "ڇوڪرو"
  },
  "436": {
    "urduMeaning": "ذاتی کمپیوٹر",
    "sindhiMeaning": "ذاتي ڪمپيوٹر"
  },
  "437": {
    "urduMeaning": "ذرا بھی نہیں",
    "sindhiMeaning": "ذرو به نه"
  },
  "438": {
    "urduMeaning": "تھوڑا",
    "sindhiMeaning": "ٿورو"
  },
  "439": {
    "urduMeaning": "بہت سارے",
    "sindhiMeaning": "گهڻا"
  },
  "440": {
    "urduMeaning": "اوپر جانا، بڑھنا",
    "sindhiMeaning": "مٿي وڃڻ، وڌڻ"
  },
  "441": {
    "urduMeaning": "ایک اور، دوبارہ",
    "sindhiMeaning": "هڪ ٻيو، ٻيهر"
  },
  "442": {
    "urduMeaning": "گھبرانا",
    "sindhiMeaning": "گهٻرائڻ"
  },
  "443": {
    "urduMeaning": "بڑا",
    "sindhiMeaning": "وڏو"
  },
  "444": {
    "urduMeaning": "چڑھائی",
    "sindhiMeaning": "چڙهائي"
  },
  "445": {
    "urduMeaning": "نیچے کرنا، کم کرنا",
    "sindhiMeaning": "هيٺ ڪرڻ، گهٽائڻ"
  },
  "446": {
    "urduMeaning": "پروگرام",
    "sindhiMeaning": "پروگرام"
  },
  "447": {
    "urduMeaning": "نیچے آنا، لٹکنا",
    "sindhiMeaning": "هيٺ اچڻ، ٽنگجڻ"
  },
  "448": {
    "urduMeaning": "اترنا",
    "sindhiMeaning": "لهڻ"
  },
  "449": {
    "urduMeaning": "اتارنا، نکالنا (رقم)",
    "sindhiMeaning": "لاهڻ، ڪڍڻ (رقم)"
  },
  "450": {
    "urduMeaning": "ڈھلان، اترائی",
    "sindhiMeaning": "لهوارو"
  },
  "451": {
    "urduMeaning": "اچھی طرح",
    "sindhiMeaning": "سٺي نموني"
  },
  "452": {
    "urduMeaning": "چھوٹا",
    "sindhiMeaning": "ننڍو"
  },
  "453": {
    "urduMeaning": "نیچے جانا",
    "sindhiMeaning": "هيٺ وڃڻ"
  },
  "454": {
    "urduMeaning": "ایک طرف",
    "sindhiMeaning": "هڪ طرف"
  },
  "455": {
    "urduMeaning": "شخص (ادب)",
    "sindhiMeaning": "شخص (ادب)"
  },
  "456": {
    "urduMeaning": "جیسا ہے، اسی حالت میں",
    "sindhiMeaning": "جيئن آهي، ساڳي حالت ۾"
  },
  "457": {
    "urduMeaning": "دو افراد",
    "sindhiMeaning": "ٻه ماڻهو"
  },
  "458": {
    "urduMeaning": "نرم، خاموش مزاج",
    "sindhiMeaning": "نرم، خاموش"
  },
  "459": {
    "urduMeaning": "لوگ",
    "sindhiMeaning": "ماڻهو"
  },
  "460": {
    "urduMeaning": "اکیلا",
    "sindhiMeaning": "اڪيلو"
  },
  "461": {
    "urduMeaning": "ٹیلی ویژن",
    "sindhiMeaning": "ٽيليويزن"
  },
  "462": {
    "urduMeaning": "غیر ملکی",
    "sindhiMeaning": "پرڏيهي"
  },
  "463": {
    "urduMeaning": "باہر",
    "sindhiMeaning": "ٻاهر"
  },
  "464": {
    "urduMeaning": "تعطیل، چھٹی کا دن",
    "sindhiMeaning": "موڪل جو ڏينهن"
  },
  "465": {
    "urduMeaning": "آرام، چھٹی",
    "sindhiMeaning": "آرام، موڪل"
  },
  "466": {
    "urduMeaning": "سافٹ ویئر",
    "sindhiMeaning": "سافٽ ويئر"
  },
  "467": {
    "urduMeaning": "طاقت",
    "sindhiMeaning": "طاقت"
  },
  "468": {
    "urduMeaning": "تعاون",
    "sindhiMeaning": "سهڪار"
  },
  "469": {
    "urduMeaning": "آبادی",
    "sindhiMeaning": "آبادي"
  },
  "470": {
    "urduMeaning": "خارجی راستہ",
    "sindhiMeaning": "ٻاهر نڪرڻ جو رستو"
  },
  "471": {
    "urduMeaning": "مفت",
    "sindhiMeaning": "مفت"
  },
  "472": {
    "urduMeaning": "داخلہ",
    "sindhiMeaning": "داخلا"
  },
  "473": {
    "urduMeaning": "دایاں ہاتھ",
    "sindhiMeaning": "ساڄو هٿ"
  },
  "474": {
    "urduMeaning": "بایاں ہاتھ",
    "sindhiMeaning": "کٻو هٿ"
  },
  "475": {
    "urduMeaning": "نااہل، کمزور",
    "sindhiMeaning": "ناقابل، ڪمزور"
  },
  "476": {
    "urduMeaning": "یہ سب",
    "sindhiMeaning": "اهي سڀ"
  },
  "477": {
    "urduMeaning": "کافی ہونا",
    "sindhiMeaning": "ڪافي هئڻ"
  },
  "478": {
    "urduMeaning": "جمع کرنا، بڑھانا",
    "sindhiMeaning": "جمع ڪرڻ، وڌائڻ"
  },
  "479": {
    "urduMeaning": "پہاڑ",
    "sindhiMeaning": "پهاڙ"
  },
  "480": {
    "urduMeaning": "دریا",
    "sindhiMeaning": "درياهه"
  },
  "481": {
    "urduMeaning": "بالآخر، کسی وقت",
    "sindhiMeaning": "آخرڪار، ڪنهن وقت"
  },
  "482": {
    "urduMeaning": "خالی ہونا",
    "sindhiMeaning": "خالي ٿيڻ"
  },
  "483": {
    "urduMeaning": "کراٹے",
    "sindhiMeaning": "ڪراٽي"
  },
  "484": {
    "urduMeaning": "آسمان",
    "sindhiMeaning": "آسمان"
  },
  "485": {
    "urduMeaning": "بیرون ملک",
    "sindhiMeaning": "پرڏيهه"
  },
  "486": {
    "urduMeaning": "زیادہ نہیں",
    "sindhiMeaning": "گهڻو نه"
  },
  "487": {
    "urduMeaning": "سمندر",
    "sindhiMeaning": "سمنڊ"
  },
  "488": {
    "urduMeaning": "ہر روز",
    "sindhiMeaning": "هر روز"
  },
  "489": {
    "urduMeaning": "ہر سال",
    "sindhiMeaning": "هر سال"
  },
  "490": {
    "urduMeaning": "ہر سال",
    "sindhiMeaning": "هر سال"
  },
  "491": {
    "urduMeaning": "مزید، اب بھی",
    "sindhiMeaning": "وڌيڪ، اڃا"
  },
  "492": {
    "urduMeaning": "ہر ہفتے",
    "sindhiMeaning": "هر هفتي"
  },
  "493": {
    "urduMeaning": "ہر مہینے",
    "sindhiMeaning": "هر مهيني"
  },
  "494": {
    "urduMeaning": "پتھر",
    "sindhiMeaning": "پٿر"
  },
  "495": {
    "urduMeaning": "چاول کا کھیت",
    "sindhiMeaning": "ارينءَ جو ٻني"
  },
  "496": {
    "urduMeaning": "تقریباً",
    "sindhiMeaning": "تقريبن"
  },
  "497": {
    "urduMeaning": "پھول",
    "sindhiMeaning": "گل"
  },
  "498": {
    "urduMeaning": "جنگل، جھاڑی",
    "sindhiMeaning": "جهنگ، ننڍو ٻيلو"
  },
  "499": {
    "urduMeaning": "گھنا جنگل",
    "sindhiMeaning": "ٻيلو"
  },
  "500": {
    "urduMeaning": "بچہ",
    "sindhiMeaning": "ٻار"
  },
  "501": {
    "urduMeaning": "خدمت، مفت پیشکش",
    "sindhiMeaning": "خدمت، مفت پيشڪش"
  },
  "502": {
    "urduMeaning": "لڑکی",
    "sindhiMeaning": "ڇوڪري"
  },
  "503": {
    "urduMeaning": "لڑکا",
    "sindhiMeaning": "ڇوڪرو"
  },
  "504": {
    "urduMeaning": "ہم",
    "sindhiMeaning": "اسان"
  },
  "505": {
    "urduMeaning": "حاصل کرنا، پہنچنا",
    "sindhiMeaning": "حاصل ڪرڻ، پهچڻ"
  },
  "506": {
    "urduMeaning": "گروہ، گروپ",
    "sindhiMeaning": "گروپ"
  },
  "507": {
    "urduMeaning": "گھر",
    "sindhiMeaning": "گھر"
  },
  "508": {
    "urduMeaning": "میری بیوی",
    "sindhiMeaning": "منهنجي زال"
  },
  "509": {
    "urduMeaning": "مہمان، گاہک",
    "sindhiMeaning": "مهمان، گراهڪ"
  },
  "510": {
    "urduMeaning": "ہوا، فضا",
    "sindhiMeaning": "هوا، فضا"
  },
  "511": {
    "urduMeaning": "ہوٹل",
    "sindhiMeaning": "هوٽل"
  },
  "512": {
    "urduMeaning": "پسند آنا",
    "sindhiMeaning": "پسند اچڻ"
  },
  "513": {
    "urduMeaning": "مقبولیت",
    "sindhiMeaning": "مقبوليت"
  },
  "514": {
    "urduMeaning": "بارش",
    "sindhiMeaning": "برسات"
  },
  "515": {
    "urduMeaning": "برف",
    "sindhiMeaning": "برف"
  },
  "516": {
    "urduMeaning": "اکٹھا کرنا، خلاصہ کرنا",
    "sindhiMeaning": "گڏ ڪرڻ، خلاصو ڪرڻ"
  },
  "517": {
    "urduMeaning": "نیلا",
    "sindhiMeaning": "نيرو"
  },
  "518": {
    "urduMeaning": "نیلا، سبز",
    "sindhiMeaning": "نيرو، ساوا"
  },
  "519": {
    "urduMeaning": "صاف موسم",
    "sindhiMeaning": "صاف موسم"
  },
  "520": {
    "urduMeaning": "واضح",
    "sindhiMeaning": "واضح"
  },
  "521": {
    "urduMeaning": "حسب توقع، پھر بھی",
    "sindhiMeaning": "اميد مطابق، اڃا به"
  },
  "522": {
    "urduMeaning": "روشن، خوش مزاج",
    "sindhiMeaning": "روشن، خوش مزاج"
  },
  "523": {
    "urduMeaning": "کل",
    "sindhiMeaning": "سڀاڻي"
  },
  "524": {
    "urduMeaning": "اندھیرا، اداس",
    "sindhiMeaning": "اونداهو، اداس"
  },
  "525": {
    "urduMeaning": "گزشتہ سال",
    "sindhiMeaning": "گزريل سال"
  },
  "526": {
    "urduMeaning": "واضح طور پر",
    "sindhiMeaning": "واضح طور تي"
  },
  "527": {
    "urduMeaning": "گزشتہ سال سے پچھلا",
    "sindhiMeaning": "پوئين سال کان اڳ وارو سال"
  },
  "528": {
    "urduMeaning": "پرسوں",
    "sindhiMeaning": "پرينهن"
  },
  "529": {
    "urduMeaning": "مشرق",
    "sindhiMeaning": "اوڀر"
  },
  "530": {
    "urduMeaning": "مغرب",
    "sindhiMeaning": "اولهه"
  },
  "531": {
    "urduMeaning": "مختصر یہ کہ",
    "sindhiMeaning": "مختصر طور تي"
  },
  "532": {
    "urduMeaning": "جنوب",
    "sindhiMeaning": "ڏکڻ"
  },
  "533": {
    "urduMeaning": "شمال",
    "sindhiMeaning": "اتر"
  },
  "534": {
    "urduMeaning": "سمت، راستہ",
    "sindhiMeaning": "سمت، طرف"
  },
  "535": {
    "urduMeaning": "رخ کرنا، آگے بڑھنا",
    "sindhiMeaning": "رخ ڪرڻ، اڳتي وڌڻ"
  },
  "536": {
    "urduMeaning": "عمارت",
    "sindhiMeaning": "عمارت"
  },
  "537": {
    "urduMeaning": "دوسری طرف، مخالف",
    "sindhiMeaning": "ٻئي پاسي، مخالف"
  },
  "538": {
    "urduMeaning": "مڑنا، رخ کرنا",
    "sindhiMeaning": "مڙڻ، رخ ڪرڻ"
  },
  "539": {
    "urduMeaning": "کھلنا",
    "sindhiMeaning": "کلڻ"
  },
  "540": {
    "urduMeaning": "سنائی دینا",
    "sindhiMeaning": "ٻڌڻ ۾ اچڻ"
  },
  "541": {
    "urduMeaning": "بلاشبہ، یقینا",
    "sindhiMeaning": "بيشڪ، يقينن"
  },
  "542": {
    "urduMeaning": "ایک سال کا عرصہ",
    "sindhiMeaning": "هڪ سال جو عرصو"
  },
  "543": {
    "urduMeaning": "حال ہی میں",
    "sindhiMeaning": "تازو"
  },
  "544": {
    "urduMeaning": "درمیانی وقفہ",
    "sindhiMeaning": "وچ، وقفيرو"
  },
  "545": {
    "urduMeaning": "انسان",
    "sindhiMeaning": "انسان"
  },
  "546": {
    "urduMeaning": "کبھی، ماضی میں",
    "sindhiMeaning": "ڪڏهن، ماضي ۾"
  },
  "547": {
    "urduMeaning": "اونچائی",
    "sindhiMeaning": "اوچائي"
  },
  "548": {
    "urduMeaning": "سب سے بڑا",
    "sindhiMeaning": "سڀ کان وڏو"
  },
  "549": {
    "urduMeaning": "پہلی بار",
    "sindhiMeaning": "پهرين دفعو"
  },
  "550": {
    "urduMeaning": "آغاز، پہلا",
    "sindhiMeaning": "شروعات، پهريون"
  },
  "551": {
    "urduMeaning": "کھیل",
    "sindhiMeaning": "راند"
  },
  "552": {
    "urduMeaning": "شروعات، ابتدا",
    "sindhiMeaning": "شروعات، ابتداء"
  },
  "553": {
    "urduMeaning": "مستقبل میں، اس کے بعد",
    "sindhiMeaning": "مستقبل ۾، ان کان پوءِ"
  },
  "554": {
    "urduMeaning": "بعد میں",
    "sindhiMeaning": "پوءِ، بعد ۾"
  },
  "555": {
    "urduMeaning": "آخری",
    "sindhiMeaning": "آخري"
  },
  "556": {
    "urduMeaning": "کیوں",
    "sindhiMeaning": "ڇو"
  },
  "557": {
    "urduMeaning": "پرسوں",
    "sindhiMeaning": "سڀان کان ٻئي ڏينهن"
  },
  "558": {
    "urduMeaning": "گائے، مویشی",
    "sindhiMeaning": "ڳئون، مال"
  },
  "559": {
    "urduMeaning": "آدھا",
    "sindhiMeaning": "اڌ"
  },
  "560": {
    "urduMeaning": "چھ ماہ",
    "sindhiMeaning": "ڇهه مهينا"
  },
  "561": {
    "urduMeaning": "ویسا ہی، بدستور",
    "sindhiMeaning": "ساڳيو ئي، جيئن جو تيئن"
  },
  "562": {
    "urduMeaning": "آدھا مہینہ",
    "sindhiMeaning": "اڌ مهينو"
  },
  "563": {
    "urduMeaning": "آدھا دن",
    "sindhiMeaning": "اڌ ڏينهن"
  },
  "564": {
    "urduMeaning": "ہر صبح",
    "sindhiMeaning": "هر صبح"
  },
  "565": {
    "urduMeaning": "آج صبح",
    "sindhiMeaning": "اڄ صبح"
  },
  "566": {
    "urduMeaning": "اگر، فرض کریں",
    "sindhiMeaning": "جيڪڏهن"
  },
  "567": {
    "urduMeaning": "دوپہر کا وقفہ",
    "sindhiMeaning": "منجهند جو وقفو"
  },
  "568": {
    "urduMeaning": "دوپہر سے پہلے",
    "sindhiMeaning": "منجهند کان اڳ"
  },
  "569": {
    "urduMeaning": "دن کا وقت",
    "sindhiMeaning": "ڏينهن جو وقت"
  },
  "570": {
    "urduMeaning": "ہر شام",
    "sindhiMeaning": "هر شام"
  },
  "571": {
    "urduMeaning": "ارادہ، منصوبہ",
    "sindhiMeaning": "ارادو، منصوبو"
  },
  "572": {
    "urduMeaning": "آج رات",
    "sindhiMeaning": "اڄ رات"
  },
  "573": {
    "urduMeaning": "کل رات",
    "sindhiMeaning": "ڪالهه رات"
  },
  "574": {
    "urduMeaning": "ادھی رات",
    "sindhiMeaning": "اڌ رات"
  },
  "575": {
    "urduMeaning": "شام",
    "sindhiMeaning": "شام"
  },
  "576": {
    "urduMeaning": "آخرکار",
    "sindhiMeaning": "آخرڪار"
  },
  "577": {
    "urduMeaning": "دوپہر کا کھانا",
    "sindhiMeaning": "منجهند جي ماني"
  },
  "578": {
    "urduMeaning": "ناشتہ",
    "sindhiMeaning": "ناشتو"
  },
  "579": {
    "urduMeaning": "رات کا کھانا",
    "sindhiMeaning": "رات جي ماني"
  },
  "580": {
    "urduMeaning": "رات کا کھانا",
    "sindhiMeaning": "رات جي ماني"
  },
  "581": {
    "urduMeaning": "خبریں",
    "sindhiMeaning": "خبرون"
  },
  "582": {
    "urduMeaning": "نقطہ نظر",
    "sindhiMeaning": "نظريو"
  },
  "583": {
    "urduMeaning": "پھول دیکھنا",
    "sindhiMeaning": "گلن جو نظارو"
  },
  "584": {
    "urduMeaning": "بولنے کا انداز",
    "sindhiMeaning": "ڳالهائڻ جو انداز"
  },
  "585": {
    "urduMeaning": "بات، کہانی",
    "sindhiMeaning": "ڳالهه، ڪهاڻي"
  },
  "586": {
    "urduMeaning": "مسلسل، سارا وقت",
    "sindhiMeaning": "سڄو وقت، مسلسل"
  },
  "587": {
    "urduMeaning": "مطالعہ، اندازہ",
    "sindhiMeaning": "پڙهڻ، اندازو"
  },
  "588": {
    "urduMeaning": "پڑھنے کا طریقہ",
    "sindhiMeaning": "پڙهڻ جو طريقو"
  },
  "589": {
    "urduMeaning": "بیان کرنا، بتانا",
    "sindhiMeaning": "ٻڌائڻ، بيان ڪرڻ"
  },
  "590": {
    "urduMeaning": "زبان",
    "sindhiMeaning": "ٻولي"
  },
  "591": {
    "urduMeaning": "ویڈیو",
    "sindhiMeaning": "ويڊيو"
  },
  "592": {
    "urduMeaning": "انگریزی زبان",
    "sindhiMeaning": "انگريزي ٻولي"
  },
  "593": {
    "urduMeaning": "حرف، لکائی",
    "sindhiMeaning": "اکر، لکت"
  },
  "594": {
    "urduMeaning": "رومن رسم الخط",
    "sindhiMeaning": "رومن رسم الخط"
  },
  "595": {
    "urduMeaning": "حرف، خط",
    "sindhiMeaning": "اکر، لکت"
  },
  "596": {
    "urduMeaning": "اپارٹمنٹ بلڈنگ",
    "sindhiMeaning": "فليٽ"
  },
  "597": {
    "urduMeaning": "لکھنے کا طریقہ",
    "sindhiMeaning": "لکڻ جو طريقو"
  },
  "598": {
    "urduMeaning": "جاگنا",
    "sindhiMeaning": "جاڳڻ"
  },
  "599": {
    "urduMeaning": "جگانا",
    "sindhiMeaning": "جاڳائڻ"
  },
  "600": {
    "urduMeaning": "اجلاس، ٹورنامنٹ",
    "sindhiMeaning": "اجلاس، مقابلو"
  },
  "601": {
    "urduMeaning": "کچھ دیر، کچھ عرصہ",
    "sindhiMeaning": "ڪجهه دير، ڪجهه وقت"
  },
  "602": {
    "urduMeaning": "گفتگو",
    "sindhiMeaning": "ڳالهه ٻولهه"
  },
  "603": {
    "urduMeaning": "تبادلہ خیال کرنا",
    "sindhiMeaning": "مشورو ڪرڻ"
  },
  "604": {
    "urduMeaning": "فٹ ہونا، مناسب ہونا",
    "sindhiMeaning": "مناسب هجڻ"
  },
  "605": {
    "urduMeaning": "وقت پر پہنچنا",
    "sindhiMeaning": "وقت تي پهچڻ"
  },
  "606": {
    "urduMeaning": "گیس",
    "sindhiMeaning": "گيس"
  },
  "607": {
    "urduMeaning": "کمپنی",
    "sindhiMeaning": "ڪمپني"
  },
  "608": {
    "urduMeaning": "معاشرہ",
    "sindhiMeaning": "معاشرو"
  },
  "609": {
    "urduMeaning": "ملازم",
    "sindhiMeaning": "ملازم"
  },
  "610": {
    "urduMeaning": "طریقہ، ڈھنگ",
    "sindhiMeaning": "طريقو"
  },
  "611": {
    "urduMeaning": "ماہر، اچھا",
    "sindhiMeaning": "ماهر، سٺو"
  },
  "612": {
    "urduMeaning": "کھانا",
    "sindhiMeaning": "ماني، کاڌو"
  },
  "613": {
    "urduMeaning": "آگ لگنا",
    "sindhiMeaning": "باھ"
  },
  "614": {
    "urduMeaning": "اہم",
    "sindhiMeaning": "اهم"
  },
  "615": {
    "urduMeaning": "حادثہ",
    "sindhiMeaning": "حادثو"
  },
  "616": {
    "urduMeaning": "دفتر کا ملازم",
    "sindhiMeaning": "آفيس جو ملازم"
  },
  "617": {
    "urduMeaning": "تعمیراتی کام",
    "sindhiMeaning": "تعميري ڪم"
  },
  "618": {
    "urduMeaning": "کارخانہ",
    "sindhiMeaning": "ڪارخانو"
  },
  "619": {
    "urduMeaning": "ٹیلی فون",
    "sindhiMeaning": "ٽيليفون"
  },
  "620": {
    "urduMeaning": "بجلی",
    "sindhiMeaning": "بجلي"
  },
  "621": {
    "urduMeaning": "بس",
    "sindhiMeaning": "بس"
  },
  "622": {
    "urduMeaning": "گاڑی",
    "sindhiMeaning": "گاڏي"
  },
  "623": {
    "urduMeaning": "اسٹیشن کا عملہ",
    "sindhiMeaning": "اسٽيشن جو ملازم"
  },
  "624": {
    "urduMeaning": "گلی، راستہ",
    "sindhiMeaning": "رستو، گلي"
  },
  "625": {
    "urduMeaning": "گزرنا",
    "sindhiMeaning": "گذرڻ"
  },
  "626": {
    "urduMeaning": "کلاس",
    "sindhiMeaning": "ڪلاس"
  },
  "627": {
    "urduMeaning": "آنا جانا",
    "sindhiMeaning": "اچڻ وڃڻ"
  },
  "628": {
    "urduMeaning": "ٹریفک حادثہ",
    "sindhiMeaning": "ٽريفڪ حادثو"
  },
  "629": {
    "urduMeaning": "نل کا پانی، پانی کی فراہمی",
    "sindhiMeaning": "نل جو پاڻي، پاڻي جي فراهمي"
  },
  "630": {
    "urduMeaning": "سڑک، گاڑیوں کا راستہ",
    "sindhiMeaning": "رستو، گاڏين جو لنگھ"
  },
  "631": {
    "urduMeaning": "ٹرک",
    "sindhiMeaning": "ٽرڪ"
  },
  "632": {
    "urduMeaning": "سڑک، راستہ",
    "sindhiMeaning": "رستو، واٽ"
  },
  "633": {
    "urduMeaning": "زمین",
    "sindhiMeaning": "زمين"
  },
  "634": {
    "urduMeaning": "نقشہ",
    "sindhiMeaning": "نقشو"
  },
  "635": {
    "urduMeaning": "دوسرے، دیگر چیزیں",
    "sindhiMeaning": "ٻيا، ٻيون شيون"
  },
  "636": {
    "urduMeaning": "پارٹی",
    "sindhiMeaning": "پارٽي"
  },
  "637": {
    "urduMeaning": "روکنا، بند کرنا",
    "sindhiMeaning": "روڪڻ، بند ڪرڻ"
  },
  "638": {
    "urduMeaning": "رک جانا، تھم جانا",
    "sindhiMeaning": "بيهي وڃڻ، ترسڻ"
  },
  "639": {
    "urduMeaning": "تھمنا، رک جانا",
    "sindhiMeaning": "ٿمي پوڻ، بيهي وڃڻ"
  },
  "640": {
    "urduMeaning": "فٹ پاتھ، پیدل چلنے کا راستہ",
    "sindhiMeaning": "پيادل رستو، پٽڙي"
  },
  "641": {
    "urduMeaning": "مزیدار، لذیذ",
    "sindhiMeaning": "مزيدار، سوادج"
  },
  "642": {
    "urduMeaning": "پکڑانا، پار کروانا",
    "sindhiMeaning": "هٿ ۾ ڏيڻ، پار ڪرائڻ"
  },
  "643": {
    "urduMeaning": "عبور کرنا، پار کرنا",
    "sindhiMeaning": "اڪرڻ، پار ڪرڻ"
  },
  "644": {
    "urduMeaning": "مالی سال، تعلیمی سال",
    "sindhiMeaning": "مالي سال، تعليمي سال"
  },
  "645": {
    "urduMeaning": "اس بار، اگلی بار",
    "sindhiMeaning": "هن ڀيري، ايندڙ ڀيري"
  },
  "646": {
    "urduMeaning": "کانچ، شیشہ",
    "sindhiMeaning": "ڪچ، شيشو"
  },
  "647": {
    "urduMeaning": "کتنے درجے، کتنی بار",
    "sindhiMeaning": "ڪيترا درجا، ڪيترا ڀيرا"
  },
  "648": {
    "urduMeaning": "حالیہ، حال ہی میں",
    "sindhiMeaning": "تازو، هن وقت"
  },
  "649": {
    "urduMeaning": "دور دراز، بہت دور",
    "sindhiMeaning": "تمام پري، ٻاراهه"
  },
  "650": {
    "urduMeaning": "صدر، سربراہ (کمپنی)",
    "sindhiMeaning": "صدر، سربراهه"
  },
  "651": {
    "urduMeaning": "کورس، راستہ",
    "sindhiMeaning": "ڪورس، رستو"
  },
  "652": {
    "urduMeaning": "چیئرمین، صدر",
    "sindhiMeaning": "چيئرمين، صدر"
  },
  "653": {
    "urduMeaning": "لمبائی",
    "sindhiMeaning": "ڊيگهه"
  },
  "654": {
    "urduMeaning": "بڑا بیٹا",
    "sindhiMeaning": "وڏو پٽ"
  },
  "655": {
    "urduMeaning": "بڑی بیٹی",
    "sindhiMeaning": "وڏي ڌيءَ"
  },
  "656": {
    "urduMeaning": "اپارٹمنٹ",
    "sindhiMeaning": "اپارٽمينٽ"
  },
  "657": {
    "urduMeaning": "پھیلنا",
    "sindhiMeaning": "پکڙجڻ، ڦهلجڻ"
  },
  "658": {
    "urduMeaning": "رقبہ، وسعت",
    "sindhiMeaning": "ايراضي، وسعت"
  },
  "659": {
    "urduMeaning": "مکمل، پوری",
    "sindhiMeaning": "سڄو، مڪمل"
  },
  "660": {
    "urduMeaning": "بالکل، مکمل طور پر",
    "sindhiMeaning": "بلڪل، مڪمل طرح"
  },
  "661": {
    "urduMeaning": "ریکارڈ",
    "sindhiMeaning": "ريڪارڊ"
  },
  "662": {
    "urduMeaning": "حفاظت، سلامتی",
    "sindhiMeaning": "حفاظت، سلامتي"
  },
  "663": {
    "urduMeaning": "ایک حصہ",
    "sindhiMeaning": "هڪ حصو"
  },
  "664": {
    "urduMeaning": "حصہ، سیکشن",
    "sindhiMeaning": "حصو، سيڪشن"
  },
  "665": {
    "urduMeaning": "ملکی، اندرونی",
    "sindhiMeaning": "ملڪي، اندروني"
  },
  "666": {
    "urduMeaning": "دھمک، دستک",
    "sindhiMeaning": "ڌٻڻ، کڙڪو"
  },
  "667": {
    "urduMeaning": "پورا ملک",
    "sindhiMeaning": "سڄو ملڪ"
  },
  "668": {
    "urduMeaning": "غیر ملک، پردیس",
    "sindhiMeaning": "ٻيو ملڪ، پرڏيهه"
  },
  "669": {
    "urduMeaning": "پارلیمنٹ، قومی اسمبلی",
    "sindhiMeaning": "پارليامينٽ، قومي اسيمبلي"
  },
  "670": {
    "urduMeaning": "وطن واپسی",
    "sindhiMeaning": "وطن واپسي"
  },
  "671": {
    "urduMeaning": "کیمرہ",
    "sindhiMeaning": "ڪئميرا"
  },
  "672": {
    "urduMeaning": "غیر ملکی",
    "sindhiMeaning": "پرڏيهي"
  },
  "673": {
    "urduMeaning": "غیر ملکی زبان",
    "sindhiMeaning": "پرڏيهي ٻولي"
  },
  "674": {
    "urduMeaning": "دنیا",
    "sindhiMeaning": "دنيا"
  },
  "675": {
    "urduMeaning": "سفید",
    "sindhiMeaning": "اڇو"
  },
  "676": {
    "urduMeaning": "ٹیپ، کیسٹ",
    "sindhiMeaning": "ٽيپ، ڪيسٽ"
  },
  "677": {
    "urduMeaning": "کالا",
    "sindhiMeaning": "ڪارو"
  },
  "678": {
    "urduMeaning": "سیاہی، کالا رنگ",
    "sindhiMeaning": "ڪارو رنگ"
  },
  "679": {
    "urduMeaning": "بچہ",
    "sindhiMeaning": "ٻار"
  },
  "680": {
    "urduMeaning": "سرخ، لال",
    "sindhiMeaning": "ڳاڙهو"
  },
  "681": {
    "urduMeaning": "بیئر",
    "sindhiMeaning": "بيئر"
  },
  "682": {
    "urduMeaning": "بینک",
    "sindhiMeaning": "بئنڪ"
  },
  "683": {
    "urduMeaning": "چاندی",
    "sindhiMeaning": "چاندي"
  },
  "684": {
    "urduMeaning": "انڈر گراؤنڈ ٹرین",
    "sindhiMeaning": "زير زمين ريل گاڏي"
  },
  "685": {
    "urduMeaning": "گائے کا گوشت",
    "sindhiMeaning": "ڳائو گوشت"
  },
  "686": {
    "urduMeaning": "صفحہ",
    "sindhiMeaning": "صفحو"
  },
  "687": {
    "urduMeaning": "گوشت",
    "sindhiMeaning": "گوشت"
  },
  "688": {
    "urduMeaning": "مچھلی",
    "sindhiMeaning": "مڇي"
  },
  "689": {
    "urduMeaning": "شعبہ، میدان",
    "sindhiMeaning": "شعبو، ميدان"
  },
  "690": {
    "urduMeaning": "سبزی",
    "sindhiMeaning": "سبزي"
  },
  "691": {
    "urduMeaning": "گراف",
    "sindhiMeaning": "گراف"
  },
  "692": {
    "urduMeaning": "کتابوں کی دکان",
    "sindhiMeaning": "ڪتابن جي دڪان"
  },
  "693": {
    "urduMeaning": "سبزی کی دکان",
    "sindhiMeaning": "سبزين جو دڪان"
  },
  "694": {
    "urduMeaning": "سوبا ریستوران",
    "sindhiMeaning": "سوبا ريسٽورنٽ"
  },
  "695": {
    "urduMeaning": "تمباکو کی دکان",
    "sindhiMeaning": "تنباکو جو دڪان"
  },
  "696": {
    "urduMeaning": "میل باکس",
    "sindhiMeaning": "ٽپال دٻو"
  },
  "697": {
    "urduMeaning": "چائے",
    "sindhiMeaning": "چانهه"
  },
  "698": {
    "urduMeaning": "چائے (تمیز سے)",
    "sindhiMeaning": "چانهه (ادب سان)"
  },
  "699": {
    "urduMeaning": "چائے کا کپ، پیالی",
    "sindhiMeaning": "چانهه جو پيالو"
  },
  "700": {
    "urduMeaning": "ذائقہ",
    "sindhiMeaning": "ذائقو"
  },
  "701": {
    "urduMeaning": "ٹیسٹ، امتحان",
    "sindhiMeaning": "ٽيسٽ، امتحان"
  },
  "702": {
    "urduMeaning": "مستقبل",
    "sindhiMeaning": "مستقبل"
  },
  "703": {
    "urduMeaning": "ہفتہ وار چھٹی",
    "sindhiMeaning": "هفتيوار موڪل"
  },
  "704": {
    "urduMeaning": "کھانا پکانا، انتظام",
    "sindhiMeaning": "کاڌو رڌڻ، انتظام"
  },
  "705": {
    "urduMeaning": "ناممکن، غیر مناسب",
    "sindhiMeaning": "ناممڪن، غير مناسب"
  },
  "706": {
    "urduMeaning": "ادھر ادھر، ہر جگہ",
    "sindhiMeaning": "هتي هتي، هر هنڌ"
  },
  "707": {
    "urduMeaning": "کھونا، ختم کرنا",
    "sindhiMeaning": "گم ڪرڻ، وڃائڻ"
  },
  "708": {
    "urduMeaning": "غائب ہونا، ختم ہونا",
    "sindhiMeaning": "غائب ٿيڻ، ختم ٿيڻ"
  },
  "709": {
    "urduMeaning": "مضمون نویسی، تحریر",
    "sindhiMeaning": "مضمون نگاري، لکڻي"
  },
  "710": {
    "urduMeaning": "استعمال کرنا",
    "sindhiMeaning": "استعمال ڪرڻ"
  },
  "711": {
    "urduMeaning": "گولف (کھیل)",
    "sindhiMeaning": "گولف (کيل)"
  },
  "712": {
    "urduMeaning": "کام، ضرورت، مصروفیت",
    "sindhiMeaning": "ڪم، ضرورت"
  },
  "713": {
    "urduMeaning": "سفری اخراجات",
    "sindhiMeaning": "سفري خرچ"
  },
  "714": {
    "urduMeaning": "بجھنا، غائب ہونا",
    "sindhiMeaning": "اجهامڻ، غائب ٿيڻ"
  },
  "715": {
    "urduMeaning": "ربڑ، مٹانے والا",
    "sindhiMeaning": "رٻڙ، مٽائڻ وارو"
  },
  "716": {
    "urduMeaning": "ریڈیو",
    "sindhiMeaning": "ريڊيو"
  },
  "717": {
    "urduMeaning": "بکنا، فروخت ہونا",
    "sindhiMeaning": "ويڪجڻ، وڪرو ٿيڻ"
  },
  "718": {
    "urduMeaning": "سیلز کاؤنٹر، سیلز فلور",
    "sindhiMeaning": "وڪري جو هنڌ"
  },
  "719": {
    "urduMeaning": "دکاندار، سیلز مین",
    "sindhiMeaning": "دڪاندار، وڪرو ڪندڙ"
  },
  "720": {
    "urduMeaning": "کوشک، چھوٹا اسٹور",
    "sindhiMeaning": "ننڍو دڪان، ڪيوسڪ"
  },
  "721": {
    "urduMeaning": "ٹیکسی",
    "sindhiMeaning": "ٽيڪسي"
  },
  "722": {
    "urduMeaning": "سامان، جنس",
    "sindhiMeaning": "مال، سامان"
  },
  "723": {
    "urduMeaning": "فن پارہ، تخلیق",
    "sindhiMeaning": "تخليق، فن پارو"
  },
  "724": {
    "urduMeaning": "فروخت، سیل",
    "sindhiMeaning": "وڪرو"
  },
  "725": {
    "urduMeaning": "دوسری منزل، اوپر",
    "sindhiMeaning": "ٻي ماڙي، مٿي"
  },
  "726": {
    "urduMeaning": "آہستہ",
    "sindhiMeaning": "هوريان، آهستي"
  },
  "727": {
    "urduMeaning": "مرحلہ، درجہ",
    "sindhiMeaning": "مرحلو، درجو"
  },
  "728": {
    "urduMeaning": "سیڑھیاں",
    "sindhiMeaning": "سِڙهيون"
  },
  "729": {
    "urduMeaning": "آہستہ آہستہ",
    "sindhiMeaning": "هوريان هوريان"
  },
  "730": {
    "urduMeaning": "قیمت",
    "sindhiMeaning": "قيمت"
  },
  "731": {
    "urduMeaning": "ریستوران",
    "sindhiMeaning": "ريسٽورنٽ"
  },
  "732": {
    "urduMeaning": "قیمت، لاگت",
    "sindhiMeaning": "قيمت، خرچ"
  },
  "733": {
    "urduMeaning": "کامیابی، پاس ہونا",
    "sindhiMeaning": "ڪاميابي، پاس ٿيڻ"
  },
  "734": {
    "urduMeaning": "گرمیوں کی چھٹیاں",
    "sindhiMeaning": "اونهاري جون موڪلون"
  },
  "735": {
    "urduMeaning": "سردیوں کی چھٹیاں",
    "sindhiMeaning": "سياري جون موڪلون"
  },
  "736": {
    "urduMeaning": "کارڈ",
    "sindhiMeaning": "ڪارڊ"
  },
  "737": {
    "urduMeaning": "چار موسم",
    "sindhiMeaning": "چار موسم"
  },
  "738": {
    "urduMeaning": "گرمی",
    "sindhiMeaning": "گرمي"
  },
  "739": {
    "urduMeaning": "بخار، حرارت",
    "sindhiMeaning": "بخار، حرارت"
  },
  "740": {
    "urduMeaning": "سردی",
    "sindhiMeaning": "سردي"
  },
  "741": {
    "urduMeaning": "پارٹ ٹائم جاب",
    "sindhiMeaning": "جزوي نوڪري"
  },
  "742": {
    "urduMeaning": "گرم کرنا",
    "sindhiMeaning": "گرم ڪرڻ"
  },
  "743": {
    "urduMeaning": "گرم ہونا",
    "sindhiMeaning": "گرم ٿيڻ"
  },
  "744": {
    "urduMeaning": "درجہ حرارت",
    "sindhiMeaning": "درجه حرارت"
  },
  "745": {
    "urduMeaning": "موسمی درجہ حرارت",
    "sindhiMeaning": "موسمي گرمي پد"
  },
  "746": {
    "urduMeaning": "فوٹو کاپی",
    "sindhiMeaning": "فوٽو ڪاپي"
  },
  "747": {
    "urduMeaning": "اسٹینڈ، پلیٹ فارم",
    "sindhiMeaning": "اسٽينڊ، پليٽ فارم"
  },
  "748": {
    "urduMeaning": "ہوا",
    "sindhiMeaning": "هوا"
  },
  "749": {
    "urduMeaning": "طوفان",
    "sindhiMeaning": "طوفان"
  },
  "750": {
    "urduMeaning": "حالات، صورتحال",
    "sindhiMeaning": "حالات، صورتحال"
  },
  "751": {
    "urduMeaning": "ٹکرانا",
    "sindhiMeaning": "ٽڪرائڻ"
  },
  "752": {
    "urduMeaning": "معلومات",
    "sindhiMeaning": "ڄاڻ، معلومات"
  },
  "753": {
    "urduMeaning": "رپورٹ",
    "sindhiMeaning": "رپورٽ"
  },
  "754": {
    "urduMeaning": "اخبار",
    "sindhiMeaning": "اخبار"
  },
  "755": {
    "urduMeaning": "نیا سال",
    "sindhiMeaning": "نئون سال"
  },
  "756": {
    "urduMeaning": "فلم",
    "sindhiMeaning": "فلم"
  },
  "757": {
    "urduMeaning": "اچھا",
    "sindhiMeaning": "سٺو، چڱو"
  },
  "758": {
    "urduMeaning": "مرکز، درمیانی",
    "sindhiMeaning": "مرڪز، وچيون"
  },
  "759": {
    "urduMeaning": "اطمینان، سکون",
    "sindhiMeaning": "اطمينان، سڪون"
  },
  "760": {
    "urduMeaning": "یاد کرنا",
    "sindhiMeaning": "ياد ڪرڻ"
  },
  "761": {
    "urduMeaning": "ڈیپارٹمنٹ اسٹور",
    "sindhiMeaning": "ڊپارٽمينٽ اسٽور"
  },
  "762": {
    "urduMeaning": "یادیں",
    "sindhiMeaning": "يادگيريون"
  },
  "763": {
    "urduMeaning": "سوچ، خیال",
    "sindhiMeaning": "سوچ، خيال"
  },
  "764": {
    "urduMeaning": "حل",
    "sindhiMeaning": "حل"
  },
  "765": {
    "urduMeaning": "بتانا، مطلع کرنا",
    "sindhiMeaning": "ٻڌائڻ، اطلاع ڏيڻ"
  },
  "766": {
    "urduMeaning": "بستر",
    "sindhiMeaning": "بسترو"
  },
  "767": {
    "urduMeaning": "صلاحیت",
    "sindhiMeaning": "قابليت، صلاحيت"
  },
  "768": {
    "urduMeaning": "ممکن",
    "sindhiMeaning": "ممڪن"
  },
  "769": {
    "urduMeaning": "اجازت، درست",
    "sindhiMeaning": "اجازت، درست"
  },
  "770": {
    "urduMeaning": "ڈاک، خط و کتابت",
    "sindhiMeaning": "ٽپال، ڊاڪ"
  },
  "771": {
    "urduMeaning": "کوٹ",
    "sindhiMeaning": "ڪوٽ"
  },
  "772": {
    "urduMeaning": "ناگوار، مشکل",
    "sindhiMeaning": "اوکو، غير آسان"
  },
  "773": {
    "urduMeaning": "ڈاکیاب",
    "sindhiMeaning": "ٽپالي"
  },
  "774": {
    "urduMeaning": "ڈاک خانہ",
    "sindhiMeaning": "ڊاڪ خانو"
  },
  "775": {
    "urduMeaning": "پولیس چوکی",
    "sindhiMeaning": "پوليس چوڪي"
  },
  "776": {
    "urduMeaning": "نوٹ بک، لیپ ٹاپ",
    "sindhiMeaning": "نوٽ بڪ، ليپ ٽاپ"
  },
  "777": {
    "urduMeaning": "پتہ نمبر",
    "sindhiMeaning": "پتو نمبر"
  },
  "778": {
    "urduMeaning": "نمبر",
    "sindhiMeaning": "نمبر"
  },
  "779": {
    "urduMeaning": "جگہ، مقام",
    "sindhiMeaning": "جڳهه، هنڌ"
  },
  "780": {
    "urduMeaning": "پڑوس",
    "sindhiMeaning": "پاڙو"
  },
  "781": {
    "urduMeaning": "وائن، شراب",
    "sindhiMeaning": "وائن، شراب"
  },
  "782": {
    "urduMeaning": "کچن، باورچی خانہ",
    "sindhiMeaning": "رڌڻو"
  },
  "783": {
    "urduMeaning": "رہائش، پتہ",
    "sindhiMeaning": "رهائش، پتو"
  },
  "784": {
    "urduMeaning": "ٹوائلٹ، باتھ روم",
    "sindhiMeaning": "واش روم، رفع حاجت جو هنڌ"
  },
  "785": {
    "urduMeaning": "مشہور",
    "sindhiMeaning": "مشهور"
  },
  "786": {
    "urduMeaning": "عجیب، مشکوک",
    "sindhiMeaning": "عجيب، شڪي"
  },
  "787": {
    "urduMeaning": "خاندانی نام، کنیت",
    "sindhiMeaning": "ذات، خانداني نالو"
  },
  "788": {
    "urduMeaning": "پورا نام",
    "sindhiMeaning": "پورو نالو"
  },
  "789": {
    "urduMeaning": "ہر ملک",
    "sindhiMeaning": "هر ملڪ"
  },
  "790": {
    "urduMeaning": "قصبہ، شہر کا محلہ",
    "sindhiMeaning": "شھر، محلو"
  },
  "791": {
    "urduMeaning": "ٹوائلٹ، بیت الخلاء",
    "sindhiMeaning": "بیت الخلا، ٹوائلٹ"
  },
  "792": {
    "urduMeaning": "شہر، شہری علاقہ",
    "sindhiMeaning": "شھر، شہری علائقو"
  },
  "793": {
    "urduMeaning": "حالات، وجوہات",
    "sindhiMeaning": "حالات، سبب"
  },
  "794": {
    "urduMeaning": "ناشتہ",
    "sindhiMeaning": "ناشتو"
  },
  "795": {
    "urduMeaning": "خریداری",
    "sindhiMeaning": "خريداري"
  },
  "796": {
    "urduMeaning": "کیمپنگ، کیمپ",
    "sindhiMeaning": "ڪيمپنگ، ڪيمپ"
  },
  "797": {
    "urduMeaning": "سامان، بسترا",
    "sindhiMeaning": "سامان، ٻوچڙو"
  },
  "798": {
    "urduMeaning": "چیز، مال",
    "sindhiMeaning": "چيز، مال"
  },
  "799": {
    "urduMeaning": "سیاحت، سیر",
    "sindhiMeaning": "سياحت، سير"
  },
  "800": {
    "urduMeaning": "چیز",
    "sindhiMeaning": "چيز"
  },
  "801": {
    "urduMeaning": "پلاسٹک",
    "sindhiMeaning": "پلاسٽڪ"
  },
  "802": {
    "urduMeaning": "بھولی ہوئی چیز",
    "sindhiMeaning": "وساريل چيز"
  },
  "803": {
    "urduMeaning": "وزن",
    "sindhiMeaning": "وزن"
  },
  "804": {
    "urduMeaning": "بانٹنا، تقسیم کرنا",
    "sindhiMeaning": "ونڊڻ، تقسيم ڪرڻ"
  },
  "805": {
    "urduMeaning": "ترسیل",
    "sindhiMeaning": "پهچائڻ، ترسيل"
  },
  "806": {
    "urduMeaning": "رنگ، کالر",
    "sindhiMeaning": "رنگ، ڪالر"
  },
  "807": {
    "urduMeaning": "تشویش، فکر",
    "sindhiMeaning": "فڪر، پريشاني"
  },
  "808": {
    "urduMeaning": "رخصت کرنا",
    "sindhiMeaning": "ودائي ڏيڻ"
  },
  "809": {
    "urduMeaning": "رخصت",
    "sindhiMeaning": "ودائي"
  },
  "810": {
    "urduMeaning": "حاصل کرنا، قبول کرنا",
    "sindhiMeaning": "حاصل ڪرڻ، قبول ڪرڻ"
  },
  "811": {
    "urduMeaning": "پیانو",
    "sindhiMeaning": "پيانو"
  },
  "812": {
    "urduMeaning": "وصول کرنا",
    "sindhiMeaning": "وصول ڪرڻ"
  },
  "813": {
    "urduMeaning": "اتر جانا، الگ ہونا",
    "sindhiMeaning": "لهڻ، نڪري وڃڻ"
  },
  "814": {
    "urduMeaning": "لکھ لینا، نوٹ کرنا",
    "sindhiMeaning": "لکي وٺڻ، نوٽ ڪرڻ"
  },
  "815": {
    "urduMeaning": "پہنچنا",
    "sindhiMeaning": "پهچڻ"
  },
  "816": {
    "urduMeaning": "سکی",
    "sindhiMeaning": "اسڪي"
  },
  "817": {
    "urduMeaning": "پہنچانا، مطلع کرنا",
    "sindhiMeaning": "پهچائڻ، اطلاع ڏيڻ"
  },
  "818": {
    "urduMeaning": "ٹکنا، قائم رہنا",
    "sindhiMeaning": "ٽڪڻ، قائم رهڻ"
  },
  "819": {
    "urduMeaning": "امیر آدمی",
    "sindhiMeaning": "امير ماڻهو"
  },
  "820": {
    "urduMeaning": "ساتھ لے جانا",
    "sindhiMeaning": "پاڻ سان کڻي وڃڻ"
  },
  "821": {
    "urduMeaning": "آسانی سے نہیں، مشکل سے",
    "sindhiMeaning": "مشڪل سان، آساني سان نه"
  },
  "822": {
    "urduMeaning": "ساتھ لانا",
    "sindhiMeaning": "پاڻ سان کڻي اچڻ"
  },
  "823": {
    "urduMeaning": "مارنا، پیٹنا",
    "sindhiMeaning": "مارڻ، هڻڻ"
  },
  "824": {
    "urduMeaning": "پھینکنا، ہمت ہارنا",
    "sindhiMeaning": "اڇلڻ، همت هارڻ"
  },
  "825": {
    "urduMeaning": "پیدا ہونا",
    "sindhiMeaning": "پيدا ٿيڻ"
  },
  "826": {
    "urduMeaning": "پول",
    "sindhiMeaning": "پول"
  },
  "827": {
    "urduMeaning": "جنم دینا",
    "sindhiMeaning": "جنم ڏيڻ"
  },
  "828": {
    "urduMeaning": "خاتون",
    "sindhiMeaning": "عورت"
  },
  "829": {
    "urduMeaning": "پیداوار",
    "sindhiMeaning": "پيداوار"
  },
  "830": {
    "urduMeaning": "تحفہ",
    "sindhiMeaning": "تحفو"
  },
  "831": {
    "urduMeaning": "پلیٹ فارم",
    "sindhiMeaning": "پليٽ فارم"
  },
  "832": {
    "urduMeaning": "زندگی، بود و باش",
    "sindhiMeaning": "زندگي، رهڻي ڪهڻي"
  },
  "833": {
    "urduMeaning": "طالب علم",
    "sindhiMeaning": "شاگرد"
  },
  "834": {
    "urduMeaning": "مڈل اسکول",
    "sindhiMeaning": "مڊل اسڪول"
  },
  "835": {
    "urduMeaning": "داخلہ",
    "sindhiMeaning": "داخلا"
  },
  "836": {
    "urduMeaning": "لفٹ",
    "sindhiMeaning": "لفٽ"
  },
  "837": {
    "urduMeaning": "مڈل اسکول کا طالب علم",
    "sindhiMeaning": "مڊل اسڪول جو شاگرد"
  },
  "838": {
    "urduMeaning": "پرائمری اسکول کا طالب علم",
    "sindhiMeaning": "پرائمري اسڪول جو شاگرد"
  },
  "839": {
    "urduMeaning": "تعلیمی دورہ",
    "sindhiMeaning": "تعليمی دورو"
  },
  "840": {
    "urduMeaning": "اسکول جانا",
    "sindhiMeaning": "اسڪول وڃڻ"
  },
  "841": {
    "urduMeaning": "نوٹ، میمو",
    "sindhiMeaning": "نوٽ، ميمو"
  },
  "842": {
    "urduMeaning": "ہائی اسکول",
    "sindhiMeaning": "هاءِ اسڪول"
  },
  "843": {
    "urduMeaning": "پرائمری اسکول",
    "sindhiMeaning": "پرائمري اسڪول"
  },
  "844": {
    "urduMeaning": "مڈل اسکول",
    "sindhiMeaning": "مڊل اسڪول"
  },
  "845": {
    "urduMeaning": "پرنسپل",
    "sindhiMeaning": "پرنسپال"
  },
  "846": {
    "urduMeaning": "ڈبل روٹی",
    "sindhiMeaning": "ڊبل روٽي"
  },
  "847": {
    "urduMeaning": "اسکول کی عارضی بندش",
    "sindhiMeaning": "اسڪول جي عارضي بندش"
  },
  "848": {
    "urduMeaning": "چرچ، کلیسا",
    "sindhiMeaning": "چرچ"
  },
  "849": {
    "urduMeaning": "تعلیم",
    "sindhiMeaning": "تعليم"
  },
  "850": {
    "urduMeaning": "پالنا، پرورش کرنا",
    "sindhiMeaning": "پالڻ، پرورش ڪرڻ"
  },
  "851": {
    "urduMeaning": "حیران ہونا",
    "sindhiMeaning": "حيران ٿيڻ"
  },
  "852": {
    "urduMeaning": "بڑھنا، پلنا",
    "sindhiMeaning": "وڌڻ، پلجڻ"
  },
  "853": {
    "urduMeaning": "نظام، سسٹم",
    "sindhiMeaning": "نظام، سسٽم"
  },
  "854": {
    "urduMeaning": "طاقت، مضبوطی",
    "sindhiMeaning": "طاقت، مضبوطي"
  },
  "855": {
    "urduMeaning": "لین دین، سودا",
    "sindhiMeaning": "لين دين، واپار"
  },
  "856": {
    "urduMeaning": "پتلون",
    "sindhiMeaning": "پتلون"
  },
  "857": {
    "urduMeaning": "دراز، رقم نکالنا",
    "sindhiMeaning": "درازي، رقم ڪڍڻ"
  },
  "858": {
    "urduMeaning": "دبانا، قابو میں رکھنا",
    "sindhiMeaning": "دٻائڻ، قبضي ۾ رکڻ"
  },
  "859": {
    "urduMeaning": "الماری",
    "sindhiMeaning": "الماري"
  },
  "860": {
    "urduMeaning": "مشق، پریکٹس",
    "sindhiMeaning": "مشق، پريڪٽس"
  },
  "861": {
    "urduMeaning": "کھلونے",
    "sindhiMeaning": "رانديڪا"
  },
  "862": {
    "urduMeaning": "سیکھنا",
    "sindhiMeaning": "سکڻ"
  },
  "863": {
    "urduMeaning": "عادی ہونا",
    "sindhiMeaning": "عادي ٿيڻ"
  },
  "864": {
    "urduMeaning": "عادت، رواج",
    "sindhiMeaning": "عادت، رواج"
  },
  "865": {
    "urduMeaning": "تحقیق",
    "sindhiMeaning": "تحقيق"
  },
  "866": {
    "urduMeaning": "گرام",
    "sindhiMeaning": "گرام"
  },
  "867": {
    "urduMeaning": "امتحان",
    "sindhiMeaning": "امتحان"
  },
  "868": {
    "urduMeaning": "مسئلہ، سوال",
    "sindhiMeaning": "مسئلو، سوال"
  },
  "869": {
    "urduMeaning": "آسان، سادہ",
    "sindhiMeaning": "آسان، سادو"
  },
  "870": {
    "urduMeaning": "پیچیدہ",
    "sindhiMeaning": "پيچيدو"
  },
  "871": {
    "urduMeaning": "کافی",
    "sindhiMeaning": "ڪافي"
  },
  "872": {
    "urduMeaning": "عدد، ہندسہ",
    "sindhiMeaning": "عدد، انگ"
  },
  "873": {
    "urduMeaning": "ریاضی",
    "sindhiMeaning": "رياضي"
  },
  "874": {
    "urduMeaning": "گننا",
    "sindhiMeaning": "ڳڻڻ"
  },
  "875": {
    "urduMeaning": "اس مرتبہ، اس بار",
    "sindhiMeaning": "هن ڀيري"
  },
  "876": {
    "urduMeaning": "خیمہ",
    "sindhiMeaning": "خيمو"
  },
  "877": {
    "urduMeaning": "گھومنا، چکر لگانا",
    "sindhiMeaning": "گهمڻ، چڪر هڻڻ"
  },
  "878": {
    "urduMeaning": "گھمانا، موڑنا",
    "sindhiMeaning": "گهمائڻ"
  },
  "879": {
    "urduMeaning": "انفرادی، ذاتی",
    "sindhiMeaning": "انفرادي، ذاتي"
  },
  "880": {
    "urduMeaning": "ذمہ دار، نگران",
    "sindhiMeaning": "ذميوار، سنڀاليندڙ"
  },
  "881": {
    "urduMeaning": "کشتی",
    "sindhiMeaning": "ٻيڙي"
  },
  "882": {
    "urduMeaning": "لگنا، ٹکرانا",
    "sindhiMeaning": "لڳڻ، ڌڪ لڳڻ"
  },
  "883": {
    "urduMeaning": "اس وقت",
    "sindhiMeaning": "ان وقت"
  },
  "884": {
    "urduMeaning": "سچ، حقیقت",
    "sindhiMeaning": "سچ، حقيقت"
  },
  "885": {
    "urduMeaning": "فطری طور پر، یقیناً",
    "sindhiMeaning": "قدرتي طور، يقيناً"
  },
  "886": {
    "urduMeaning": "گیند",
    "sindhiMeaning": "بال، گولي"
  },
  "887": {
    "urduMeaning": "بالکل نہیں",
    "sindhiMeaning": "بلڪل نه"
  },
  "888": {
    "urduMeaning": "طریقہ، ڈھنگ",
    "sindhiMeaning": "طريقو، سِٽ"
  },
  "889": {
    "urduMeaning": "قانون",
    "sindhiMeaning": "قانون"
  },
  "890": {
    "urduMeaning": "اصول، قاعدہ",
    "sindhiMeaning": "اصول، قاعدو"
  },
  "891": {
    "urduMeaning": "موٹر سائیکل",
    "sindhiMeaning": "موٽر سائيڪل"
  },
  "892": {
    "urduMeaning": "تجربہ",
    "sindhiMeaning": "تجرِبو"
  },
  "893": {
    "urduMeaning": "گزرنا",
    "sindhiMeaning": "گذرڻ"
  },
  "894": {
    "urduMeaning": "معیشت",
    "sindhiMeaning": "معيشت"
  },
  "895": {
    "urduMeaning": "انتظام، انتظام کاری",
    "sindhiMeaning": "انتظام، هلائڻ"
  },
  "896": {
    "urduMeaning": "خوفناک، ظالم",
    "sindhiMeaning": "خوفناڪ، ظالم"
  },
  "897": {
    "urduMeaning": "حصص، شیئرز",
    "sindhiMeaning": "اسٽاڪ، حصص"
  },
  "898": {
    "urduMeaning": "کاروبار، ادارہ",
    "sindhiMeaning": "ڪاروبار، ڪمپني"
  },
  "899": {
    "urduMeaning": "کام، عمل",
    "sindhiMeaning": "ڪم، آپريشن"
  },
  "900": {
    "urduMeaning": "صنعت",
    "sindhiMeaning": "صنعت"
  },
  "901": {
    "urduMeaning": "آپ، تم",
    "sindhiMeaning": "توهان"
  },
  "902": {
    "urduMeaning": "صنعتی صنعت",
    "sindhiMeaning": "صنعتي ڪاروبار"
  },
  "903": {
    "urduMeaning": "تجارت",
    "sindhiMeaning": "تجارت"
  },
  "904": {
    "urduMeaning": "استعمال",
    "sindhiMeaning": "استعمال"
  },
  "905": {
    "urduMeaning": "سہولت",
    "sindhiMeaning": "سہولت، فائديمند"
  },
  "906": {
    "urduMeaning": "سوئچ",
    "sindhiMeaning": "سوئچ"
  },
  "907": {
    "urduMeaning": "مہارت، ٹیکنالوجی",
    "sindhiMeaning": "مهارت، ٽيڪنالاجي"
  },
  "908": {
    "urduMeaning": "جراحی کا آپریشن",
    "sindhiMeaning": "آپريشن، جراحي"
  },
  "909": {
    "urduMeaning": "پیداوار، تیاری",
    "sindhiMeaning": "پيداوار، تيار ڪرڻ"
  },
  "910": {
    "urduMeaning": "ضرور، بلا شبہ",
    "sindhiMeaning": "ضرور، بلاتامل"
  },
  "911": {
    "urduMeaning": "تحفہ",
    "sindhiMeaning": "تحفو"
  },
  "912": {
    "urduMeaning": "ضرورت",
    "sindhiMeaning": "ضرورت"
  },
  "913": {
    "urduMeaning": "اہم",
    "sindhiMeaning": "اهم"
  },
  "914": {
    "urduMeaning": "مطالبہ، تقاضا",
    "sindhiMeaning": "مطالبو، گهرج"
  },
  "915": {
    "urduMeaning": "الارم گھڑی",
    "sindhiMeaning": "الارم واري گهڙي"
  },
  "916": {
    "urduMeaning": "کسی بھی وقت",
    "sindhiMeaning": "ڪنهن به وقت"
  },
  "917": {
    "urduMeaning": "حساب",
    "sindhiMeaning": "حساب"
  },
  "918": {
    "urduMeaning": "تفریق",
    "sindhiMeaning": "تفريق، وڍڻ"
  },
  "919": {
    "urduMeaning": "جمع",
    "sindhiMeaning": "جمع"
  },
  "920": {
    "urduMeaning": "چوراہا",
    "sindhiMeaning": "چوراهو"
  },
  "921": {
    "urduMeaning": "ٹینس",
    "sindhiMeaning": "ٽينس"
  },
  "922": {
    "urduMeaning": "تقسیم کرنا، توڑنا",
    "sindhiMeaning": "ونڊڻ، ڀڃڻ"
  },
  "923": {
    "urduMeaning": "ٹوٹنا",
    "sindhiMeaning": "ڀڃڻ، ٽٽڻ"
  },
  "924": {
    "urduMeaning": "تقسیم",
    "sindhiMeaning": "تقسيم"
  },
  "925": {
    "urduMeaning": "بچنا، باقی رہنا",
    "sindhiMeaning": "بچڻ، رهجي وڃڻ"
  },
  "926": {
    "urduMeaning": "ادھر، یہاں",
    "sindhiMeaning": "هتي، هيڏانهن"
  },
  "927": {
    "urduMeaning": "چھوڑنا، باقی رکھنا",
    "sindhiMeaning": "ڇڏڻ، باقي رکڻ"
  },
  "928": {
    "urduMeaning": "واپس کرنا",
    "sindhiMeaning": "واپس ڪرڻ"
  },
  "929": {
    "urduMeaning": "جواب",
    "sindhiMeaning": "جواب"
  },
  "930": {
    "urduMeaning": "ادھار لینا",
    "sindhiMeaning": "اڌارو وٺڻ"
  },
  "931": {
    "urduMeaning": "بٹن",
    "sindhiMeaning": "بٽڻ"
  },
  "932": {
    "urduMeaning": "ادھار دینا",
    "sindhiMeaning": "اڌارو ڏيڻ"
  },
  "933": {
    "urduMeaning": "کرائے پر دینا",
    "sindhiMeaning": "ڪرائي تي ڏيڻ"
  },
  "934": {
    "urduMeaning": "درخواست دینا",
    "sindhiMeaning": "درخواست ڏيڻ"
  },
  "935": {
    "urduMeaning": "توقع، امید",
    "sindhiMeaning": "توقع، اميد"
  },
  "936": {
    "urduMeaning": "عجیب، مضحکہ خیز",
    "sindhiMeaning": "عجيب، کلڻ جهڙو"
  },
  "937": {
    "urduMeaning": "عرصہ، مدت",
    "sindhiMeaning": "مدت، عرصو"
  },
  "938": {
    "urduMeaning": "وقت، دور",
    "sindhiMeaning": "وقت، دور"
  },
  "939": {
    "urduMeaning": "محدود ہونا",
    "sindhiMeaning": "محدود هجڻ"
  },
  "940": {
    "urduMeaning": "جلدی کرنا",
    "sindhiMeaning": "جلدي ڪرڻ"
  },
  "941": {
    "urduMeaning": "ٹینس کورٹ",
    "sindhiMeaning": "ٽينس ڪورٽ"
  },
  "942": {
    "urduMeaning": "اچانک",
    "sindhiMeaning": "اوچتو"
  },
  "943": {
    "urduMeaning": "فوری، ہنگامی",
    "sindhiMeaning": "فوري، ايمرجنسي"
  },
  "944": {
    "urduMeaning": "ایکسپریس ٹرین",
    "sindhiMeaning": "ايڪسپريس ٽرين"
  },
  "945": {
    "urduMeaning": "ختم ہونا",
    "sindhiMeaning": "ختم ٿيڻ"
  },
  "946": {
    "urduMeaning": "ڈرامہ",
    "sindhiMeaning": "ڊرامو"
  },
  "947": {
    "urduMeaning": "ڈاک ٹکٹ",
    "sindhiMeaning": "ڊاڪ ٽڪيٽ"
  },
  "948": {
    "urduMeaning": "بک جانا، ختم ہو جانا",
    "sindhiMeaning": "وڪجي وڃڻ، ختم ٿيڻ"
  },
  "949": {
    "urduMeaning": "فروخت شدہ",
    "sindhiMeaning": "وڪامي ويو"
  },
  "950": {
    "urduMeaning": "اہم، قیمتی",
    "sindhiMeaning": "اهم، قيمتي"
  },
  "951": {
    "urduMeaning": "ویزا",
    "sindhiMeaning": "ويزا"
  },
  "952": {
    "urduMeaning": "ٹکٹ",
    "sindhiMeaning": "ٽڪيٽ"
  },
  "953": {
    "urduMeaning": "داخلہ ٹکٹ",
    "sindhiMeaning": "داخلا ٽڪيٽ"
  },
  "954": {
    "urduMeaning": "کرایہ",
    "sindhiMeaning": "ڪرايو"
  },
  "955": {
    "urduMeaning": "دور، زمانہ",
    "sindhiMeaning": "دؤر، زمانو"
  },
  "956": {
    "urduMeaning": "جیب",
    "sindhiMeaning": "جيب"
  },
  "957": {
    "urduMeaning": "متبادل بننا، جگہ لینا",
    "sindhiMeaning": "متبادل ٿيڻ، جاءِ وٺڻ"
  },
  "958": {
    "urduMeaning": "تبدیل کرنا، بدلنا",
    "sindhiMeaning": "تبديل ڪرڻ، مٽائڻ"
  },
  "959": {
    "urduMeaning": "انگلی",
    "sindhiMeaning": "آڱر"
  },
  "960": {
    "urduMeaning": "فیصلہ",
    "sindhiMeaning": "فيصلو"
  },
  "961": {
    "urduMeaning": "جلد، آہستہ آہستہ",
    "sindhiMeaning": "جلد، آهستي آهستي"
  },
  "962": {
    "urduMeaning": "مستقل، مقرر",
    "sindhiMeaning": "مستقل، مقرر"
  },
  "963": {
    "urduMeaning": "کمیوٹر پاس",
    "sindhiMeaning": "ڪمييوٽر پاس"
  },
  "964": {
    "urduMeaning": "منصوبہ، شیڈول",
    "sindhiMeaning": "منصوبو، شيڊول"
  },
  "965": {
    "urduMeaning": "موسم کی پیش گوئی",
    "sindhiMeaning": "موسم جي اڳڪٿي"
  },
  "966": {
    "urduMeaning": "انگور",
    "sindhiMeaning": "انگوڙ"
  },
  "967": {
    "urduMeaning": "پڑھائی کی تیاری",
    "sindhiMeaning": "پڙهائيءَ جي تياري"
  },
  "968": {
    "urduMeaning": "ریزرویشن، ملاقات کا وقت",
    "sindhiMeaning": "رزرويشن، ملاقات جو وقت"
  },
  "969": {
    "urduMeaning": "وعدہ",
    "sindhiMeaning": "واعدو"
  },
  "970": {
    "urduMeaning": "تبدیل ہونا",
    "sindhiMeaning": "تبديل ٿيڻ"
  },
  "971": {
    "urduMeaning": "شاذ و نادر",
    "sindhiMeaning": "ڪڏهن ڪڏهن، تمام گهٽ"
  },
  "972": {
    "urduMeaning": "سنگین، بہت مشکل",
    "sindhiMeaning": "سنگين، تمام مشڪل"
  },
  "973": {
    "urduMeaning": "عجیب",
    "sindhiMeaning": "عجيب"
  },
  "974": {
    "urduMeaning": "تبدیلی",
    "sindhiMeaning": "تبديلي"
  },
  "975": {
    "urduMeaning": "مضبوطی",
    "sindhiMeaning": "مضبوطي"
  },
  "976": {
    "urduMeaning": "کرسمس",
    "sindhiMeaning": "ڪرسمس"
  },
  "977": {
    "urduMeaning": "ثقافت",
    "sindhiMeaning": "ثقافت"
  },
  "978": {
    "urduMeaning": "بڑھنا، اضافہ ہونا",
    "sindhiMeaning": "وڌڻ، اضافو ٿيڻ"
  },
  "979": {
    "urduMeaning": "بڑھانا، اضافہ کرنا",
    "sindhiMeaning": "وڌائڻ، اضافو ڪرڻ"
  },
  "980": {
    "urduMeaning": "کم ہونا",
    "sindhiMeaning": "گهٽجڻ"
  },
  "981": {
    "urduMeaning": "ٹائی",
    "sindhiMeaning": "ٽائي"
  },
  "982": {
    "urduMeaning": "کم کرنا، گھٹانا",
    "sindhiMeaning": "گهٽائڻ"
  },
  "983": {
    "urduMeaning": "سواری، گاڑی",
    "sindhiMeaning": "سواري، گاڏي"
  },
  "984": {
    "urduMeaning": "اترنا",
    "sindhiMeaning": "لٿڻ"
  },
  "985": {
    "urduMeaning": "نیچے اتارنا، اتارنا",
    "sindhiMeaning": "هيٺ لاهڻ"
  },
  "986": {
    "urduMeaning": "وائلن",
    "sindhiMeaning": "وائلن"
  },
  "987": {
    "urduMeaning": "گرنا، بارش ہونا",
    "sindhiMeaning": "گرڻ، وسڻ"
  },
  "988": {
    "urduMeaning": "پہنچنا",
    "sindhiMeaning": "پهچڻ"
  },
  "989": {
    "urduMeaning": "کیمونو، لباس",
    "sindhiMeaning": "ڪيمونو، لباس"
  },
  "990": {
    "urduMeaning": "انڈرویئر",
    "sindhiMeaning": "انڊرويئر"
  },
  "991": {
    "urduMeaning": "پاسپورٹ",
    "sindhiMeaning": "پاسپورٽ"
  },
  "992": {
    "urduMeaning": "بیرونی لباس",
    "sindhiMeaning": "مٿيون لباس"
  },
  "993": {
    "urduMeaning": "کپڑے پہنانا",
    "sindhiMeaning": "ڪپڙا پارائڻ"
  },
  "994": {
    "urduMeaning": "کپڑے اتارنا",
    "sindhiMeaning": "ڪپڙا لاهڻ"
  },
  "995": {
    "urduMeaning": "موقف، پوزیشن",
    "sindhiMeaning": "موقف، حيثيت"
  },
  "996": {
    "urduMeaning": "بیگ",
    "sindhiMeaning": "بيگ"
  },
  "997": {
    "urduMeaning": "نمایاں ہونا",
    "sindhiMeaning": "نمايان ٿيڻ"
  },
  "998": {
    "urduMeaning": "کھڑا کرنا، قائم کرنا",
    "sindhiMeaning": "کڙو ڪرڻ، قائم ڪرڻ"
  },
  "999": {
    "urduMeaning": "کارآمد ہونا، مددگار ہونا",
    "sindhiMeaning": "ڪارآمد ٿيڻ، مددگار ٿيڻ"
  },
  "1000": {
    "urduMeaning": "حاضری",
    "sindhiMeaning": "حاضري"
  },
  "1001": {
    "urduMeaning": "ربڑ",
    "sindhiMeaning": "رٻڙ"
  },
  "1002": {
    "urduMeaning": "نشست",
    "sindhiMeaning": "سيٽ"
  },
  "1003": {
    "urduMeaning": "غیر حاضری",
    "sindhiMeaning": "غير حاضري"
  },
  "1004": {
    "urduMeaning": "دوسرا بیٹا",
    "sindhiMeaning": "ٻيو پٽ"
  },
  "1005": {
    "urduMeaning": "دوسری بیٹی",
    "sindhiMeaning": "ٻي ڌيءَ"
  },
  "1006": {
    "urduMeaning": "گٹار",
    "sindhiMeaning": "گٽار"
  },
  "1007": {
    "urduMeaning": "اٹھانا، لانا",
    "sindhiMeaning": "کڻڻ، پهچائڻ"
  },
  "1008": {
    "urduMeaning": "ڈرائیونگ",
    "sindhiMeaning": "ڊرائيونگ"
  },
  "1009": {
    "urduMeaning": "ڈرائیور",
    "sindhiMeaning": "ڊرائيور"
  },
  "1010": {
    "urduMeaning": "گرنا",
    "sindhiMeaning": "ڪِرڻ"
  },
  "1011": {
    "urduMeaning": "سویٹر",
    "sindhiMeaning": "سوئيٽر"
  },
  "1012": {
    "urduMeaning": "منتقل ہونا",
    "sindhiMeaning": "منتقل ٿيڻ"
  },
  "1013": {
    "urduMeaning": "منتقل کرنا، ہٹانا",
    "sindhiMeaning": "منتقل ڪرڻ، هٽائڻ"
  },
  "1014": {
    "urduMeaning": "حرکت، نقل و حرکت",
    "sindhiMeaning": "حرڪت، لڏپلاڻ"
  },
  "1015": {
    "urduMeaning": "ورزش، حرکت",
    "sindhiMeaning": "ورزش، حرڪت"
  },
  "1016": {
    "urduMeaning": "آخرکار، جیسا سوچا تھا",
    "sindhiMeaning": "آخرڪار، جيئن سوچيو هئم"
  },
  "1017": {
    "urduMeaning": "سرگرمی",
    "sindhiMeaning": "سرگرمي"
  },
  "1018": {
    "urduMeaning": "جانور",
    "sindhiMeaning": "جانور"
  },
  "1019": {
    "urduMeaning": "حرکت دینا، چلانا",
    "sindhiMeaning": "حرڪت ڏيڻ، هلائڻ"
  },
  "1020": {
    "urduMeaning": "رئیل اسٹیٹ ایجنٹ",
    "sindhiMeaning": "رئيل اسٽيٽ ايجنٽ"
  },
  "1021": {
    "urduMeaning": "پردہ",
    "sindhiMeaning": "پردو"
  },
  "1022": {
    "urduMeaning": "جلدی",
    "sindhiMeaning": "جلدي"
  },
  "1023": {
    "urduMeaning": "تیز بولنا",
    "sindhiMeaning": "تيز ڳالهائڻ"
  },
  "1024": {
    "urduMeaning": "رفتار",
    "sindhiMeaning": "رفتار"
  },
  "1025": {
    "urduMeaning": "ایکسپریس میل",
    "sindhiMeaning": "ايڪسپريس ميل"
  },
  "1026": {
    "urduMeaning": "شرٹ",
    "sindhiMeaning": "شرٽ"
  },
  "1027": {
    "urduMeaning": "دیر ہونا",
    "sindhiMeaning": "دير ٿيڻ"
  },
  "1028": {
    "urduMeaning": "آغاز، شروعات",
    "sindhiMeaning": "آغاز، شروعات"
  },
  "1029": {
    "urduMeaning": "شروع میں",
    "sindhiMeaning": "شروعات ۾"
  },
  "1030": {
    "urduMeaning": "حال، موجودہ وقت",
    "sindhiMeaning": "حال، موجوده وقت"
  },
  "1031": {
    "urduMeaning": "چاقو",
    "sindhiMeaning": "چاقو"
  },
  "1032": {
    "urduMeaning": "حقیقت بنانا، تکمیل",
    "sindhiMeaning": "حقيقت بڻائڻ، تڪميل"
  },
  "1033": {
    "urduMeaning": "نفاذ، عمل درآمد",
    "sindhiMeaning": "نفاذ، عمل درآمد"
  },
  "1034": {
    "urduMeaning": "حقیقت، سچ",
    "sindhiMeaning": "حقيقت، سچ"
  },
  "1035": {
    "urduMeaning": "عمل، کارکردگی",
    "sindhiMeaning": "عمل، ڪارڪردگي"
  },
  "1036": {
    "urduMeaning": "موٹر سائیکل",
    "sindhiMeaning": "موٽر سائيڪل"
  },
  "1037": {
    "urduMeaning": "تجربہ",
    "sindhiMeaning": "تجربو"
  },
  "1038": {
    "urduMeaning": "گزرنا، عبور کرنا",
    "sindhiMeaning": "گذرڻ، عبور ڪرڻ"
  },
  "1039": {
    "urduMeaning": "گزرنا، حد سے بڑھنا",
    "sindhiMeaning": "گذرڻ، حد کان وڌڻ"
  },
  "1040": {
    "urduMeaning": "دوپہر کے بعد",
    "sindhiMeaning": "منجهند کان پوءِ"
  },
  "1041": {
    "urduMeaning": "کبھی نہ کبھی",
    "sindhiMeaning": "ڪنهن ڏينهن، ڪڏهن نه ڪڏهن"
  },
  "1042": {
    "urduMeaning": "ماضی، گزرا ہوا وقت",
    "sindhiMeaning": "ماضي، گذريل وقت"
  },
  "1043": {
    "urduMeaning": "ترقی، تعمیر",
    "sindhiMeaning": "ترقي، تعمير"
  },
  "1044": {
    "urduMeaning": "وقوع، پیدائش",
    "sindhiMeaning": "وقوع، ٿيڻ"
  },
  "1045": {
    "urduMeaning": "بیان، اظہار",
    "sindhiMeaning": "بيان، اظهار"
  },
  "1046": {
    "urduMeaning": "مالٹا",
    "sindhiMeaning": "مالٽو"
  },
  "1047": {
    "urduMeaning": "دریافت، انکشاف",
    "sindhiMeaning": "دريافت، انڪشاف"
  },
  "1048": {
    "urduMeaning": "روانگی، شروعات",
    "sindhiMeaning": "روانگي، شروعات"
  },
  "1049": {
    "urduMeaning": "گاڑی کا روانہ ہونا",
    "sindhiMeaning": "گاڏيءَ جو روانو ٿيڻ"
  },
  "1050": {
    "urduMeaning": "اعلان",
    "sindhiMeaning": "اعلان"
  },
  "1051": {
    "urduMeaning": "تنگ، مشکل",
    "sindhiMeaning": "تنگ، ڏکيو"
  },
  "1052": {
    "urduMeaning": "اظہار، ترجمانی",
    "sindhiMeaning": "اظهار، ترجماني"
  },
  "1053": {
    "urduMeaning": "نمائندہ",
    "sindhiMeaning": "نمائندو"
  },
  "1054": {
    "urduMeaning": "سامنے کا حصہ، سطح",
    "sindhiMeaning": "سامهون وارو حصو، سطح"
  },
  "1055": {
    "urduMeaning": "فہرست، جدول",
    "sindhiMeaning": "فهرست، جدول"
  },
  "1056": {
    "urduMeaning": "تھوڑی دیر پہلے",
    "sindhiMeaning": "ٿوري دير اڳ"
  },
  "1057": {
    "urduMeaning": "خط، چٹھی",
    "sindhiMeaning": "خط، چٺي"
  },
  "1058": {
    "urduMeaning": "تصویر، نقاشی",
    "sindhiMeaning": "تصوير، چٽ"
  },
  "1059": {
    "urduMeaning": "رسالہ، جریدہ",
    "sindhiMeaning": "رسالو، جريدو"
  },
  "1060": {
    "urduMeaning": "آواز، شور",
    "sindhiMeaning": "آواز، شور"
  },
  "1061": {
    "urduMeaning": "درسی کتاب، ٹیکسٹ",
    "sindhiMeaning": "درسي ڪتاب، ٽيڪسٽ"
  },
  "1062": {
    "urduMeaning": "آواز",
    "sindhiMeaning": "آواز"
  },
  "1063": {
    "urduMeaning": "موسیقی",
    "sindhiMeaning": "موسيقي"
  },
  "1064": {
    "urduMeaning": "دوا",
    "sindhiMeaning": "دوا"
  },
  "1065": {
    "urduMeaning": "گیت، گانا",
    "sindhiMeaning": "گيت، گانو"
  },
  "1066": {
    "urduMeaning": "پلاسٹک کا تھیلا",
    "sindhiMeaning": "پلاسٽڪ جي ٿيلهي"
  },
  "1067": {
    "urduMeaning": "گلوکار",
    "sindhiMeaning": "گائڪ"
  },
  "1068": {
    "urduMeaning": "خواہش کرنا",
    "sindhiMeaning": "خواهش ڪرڻ"
  },
  "1069": {
    "urduMeaning": "منصوبہ، پروگرام",
    "sindhiMeaning": "منصوبو، پروگرام"
  },
  "1070": {
    "urduMeaning": "فلم",
    "sindhiMeaning": "فلم"
  },
  "1071": {
    "urduMeaning": "سیب",
    "sindhiMeaning": "سيب"
  },
  "1072": {
    "urduMeaning": "دلچسپ",
    "sindhiMeaning": "دلچسپ"
  },
  "1073": {
    "urduMeaning": "تصویر میں آنا",
    "sindhiMeaning": "تصوير ۾ اچڻ"
  },
  "1074": {
    "urduMeaning": "نقل کرنا، تصویر کھینچنا",
    "sindhiMeaning": "نقل ڪرڻ، تصوير ڪڍڻ"
  },
  "1075": {
    "urduMeaning": "تصویر، فوٹو",
    "sindhiMeaning": "تصوير، فوٽو"
  },
  "1076": {
    "urduMeaning": "ایلبم",
    "sindhiMeaning": "البم"
  },
  "1077": {
    "urduMeaning": "گہرا سرخ",
    "sindhiMeaning": "گهرو ڳاڙهو"
  },
  "1078": {
    "urduMeaning": "سنجیدہ، ایماندار",
    "sindhiMeaning": "سنجيده، ايماندار"
  },
  "1079": {
    "urduMeaning": "درمیان، مرکز",
    "sindhiMeaning": "وچ، مرڪز"
  },
  "1080": {
    "urduMeaning": "سفید",
    "sindhiMeaning": "اڇو"
  },
  "1081": {
    "urduMeaning": "اسکرٹ",
    "sindhiMeaning": "اسڪرٽ"
  },
  "1082": {
    "urduMeaning": "گھپ اندھیرا",
    "sindhiMeaning": "اوندهه"
  },
  "1083": {
    "urduMeaning": "گہرا سیاہ",
    "sindhiMeaning": "گهرو ڪارو"
  },
  "1084": {
    "urduMeaning": "گہرا نیلا، پیلا پڑ جانا",
    "sindhiMeaning": "گهرو نيرو، پيلو"
  },
  "1085": {
    "urduMeaning": "مختلف، کئی طرح کے",
    "sindhiMeaning": "مختلف، ڪيترائي"
  },
  "1086": {
    "urduMeaning": "قلم، پین",
    "sindhiMeaning": "قلم، پين"
  },
  "1087": {
    "urduMeaning": "گڑیا",
    "sindhiMeaning": "گڏي"
  },
  "1088": {
    "urduMeaning": "شکل، ہیئت",
    "sindhiMeaning": "شڪل، هيئت"
  },
  "1089": {
    "urduMeaning": "بڑے پیمانے کا",
    "sindhiMeaning": "وڏي پيماني جو"
  },
  "1090": {
    "urduMeaning": "قسم، نوع",
    "sindhiMeaning": "قسم، نوع"
  },
  "1091": {
    "urduMeaning": "باتونی",
    "sindhiMeaning": "ڳالهائڻو"
  },
  "1092": {
    "urduMeaning": "مرمت کرنا، ٹھیک کرنا",
    "sindhiMeaning": "مرمت ڪرڻ، صحيح ڪرڻ"
  },
  "1093": {
    "urduMeaning": "سیدھا",
    "sindhiMeaning": "سڌو"
  },
  "1094": {
    "urduMeaning": "براہ راست",
    "sindhiMeaning": "سڌو سنئون"
  },
  "1095": {
    "urduMeaning": "کونا",
    "sindhiMeaning": "ڪنڊ"
  },
  "1096": {
    "urduMeaning": "یقیناً",
    "sindhiMeaning": "يقينن"
  },
  "1097": {
    "urduMeaning": "تکون",
    "sindhiMeaning": "ٽڪنڊو"
  },
  "1098": {
    "urduMeaning": "مربع، چار گوشہ",
    "sindhiMeaning": "مربع، چار ڪنڊو"
  },
  "1099": {
    "urduMeaning": "مربع شکل کا",
    "sindhiMeaning": "مربع شڪل جو"
  },
  "1100": {
    "urduMeaning": "چوراہا، گلی کا کونا",
    "sindhiMeaning": "چوراهو، گهٽيءَ جو ڪنڊو"
  },
  "1101": {
    "urduMeaning": "مینیو، فہرست طعام",
    "sindhiMeaning": "مينيو، طعام جي فهرست"
  },
  "1102": {
    "urduMeaning": "دھن، نغمہ",
    "sindhiMeaning": "سر، گيت"
  },
  "1103": {
    "urduMeaning": "موڑنا، خم دینا",
    "sindhiMeaning": "موڙڻ، خم ڏيڻ"
  },
  "1104": {
    "urduMeaning": "گلی کا موڑ",
    "sindhiMeaning": "گلي جو موڙ"
  },
  "1105": {
    "urduMeaning": "ایک جیسا، مماثل",
    "sindhiMeaning": "هڪ جهڙو، مماثل"
  },
  "1106": {
    "urduMeaning": "آئس کریم",
    "sindhiMeaning": "آئس ڪريم"
  },
  "1107": {
    "urduMeaning": "غلطی",
    "sindhiMeaning": "غلطي"
  },
  "1108": {
    "urduMeaning": "غلطی کرنا، الجھانا",
    "sindhiMeaning": "غلطي ڪرڻ، منجهائڻ"
  },
  "1109": {
    "urduMeaning": "غلط ہونا",
    "sindhiMeaning": "غلط هئڻ"
  },
  "1110": {
    "urduMeaning": "مشابہ ہونا، ملنا جلنا",
    "sindhiMeaning": "مشابه هئڻ، ملڻ"
  },
  "1111": {
    "urduMeaning": "فیشن ایبل",
    "sindhiMeaning": "فيشن ايبل"
  },
  "1112": {
    "urduMeaning": "سے زیادہ",
    "sindhiMeaning": "کان وڌيڪ"
  },
  "1113": {
    "urduMeaning": "سفر",
    "sindhiMeaning": "سفر"
  },
  "1114": {
    "urduMeaning": "سفارت خانہ",
    "sindhiMeaning": "سفارتخانو"
  },
  "1115": {
    "urduMeaning": "جاپانی سرائے",
    "sindhiMeaning": "جاپاني سرائي"
  },
  "1116": {
    "urduMeaning": "جوس",
    "sindhiMeaning": "جوس"
  },
  "1117": {
    "urduMeaning": "سنیما",
    "sindhiMeaning": "سينيما"
  },
  "1118": {
    "urduMeaning": "گھر کا کام",
    "sindhiMeaning": "گهر جو ڪم"
  },
  "1119": {
    "urduMeaning": "ٹھہرانا، قیام کرانا",
    "sindhiMeaning": "ٺهرائڻ، قيام ڪرائڻ"
  },
  "1120": {
    "urduMeaning": "کھیل، تفریح",
    "sindhiMeaning": "کيل، تفريح"
  },
  "1121": {
    "urduMeaning": "صفر",
    "sindhiMeaning": "صفر"
  },
  "1122": {
    "urduMeaning": "مغربی لباس",
    "sindhiMeaning": "مغربي لباس"
  },
  "1123": {
    "urduMeaning": "کلاس روم",
    "sindhiMeaning": "ڪلاس روم"
  },
  "1124": {
    "urduMeaning": "کتب خانہ",
    "sindhiMeaning": "ڪتب خانو"
  },
  "1125": {
    "urduMeaning": "کھڑکی",
    "sindhiMeaning": "ٻاري، ونڊو"
  },
  "1126": {
    "urduMeaning": "گلابی",
    "sindhiMeaning": "گلابي"
  },
  "1127": {
    "urduMeaning": "قریبی، گہرا دوست",
    "sindhiMeaning": "گهاٽو، ويجهو"
  },
  "1128": {
    "urduMeaning": "مہربان، نیک",
    "sindhiMeaning": "مهربان، خيرخواه"
  },
  "1129": {
    "urduMeaning": "بے مروت، لاپرواہ",
    "sindhiMeaning": "غير مهربان، لاپرواهه"
  },
  "1130": {
    "urduMeaning": "خاندان، گھرانہ",
    "sindhiMeaning": "خاندان، ڪٽنب"
  },
  "1131": {
    "urduMeaning": "گلاس",
    "sindhiMeaning": "گلاس"
  },
  "1132": {
    "urduMeaning": "زندہ باد",
    "sindhiMeaning": "زنده باد"
  },
  "1133": {
    "urduMeaning": "بیس سالہ",
    "sindhiMeaning": "ويهن سالن جو"
  },
  "1134": {
    "urduMeaning": "بڑی بہن",
    "sindhiMeaning": "وڏي ڀيڻ"
  },
  "1135": {
    "urduMeaning": "بڑا بھائی",
    "sindhiMeaning": "وڏو ڀاءُ"
  },
  "1136": {
    "urduMeaning": "رقص، ڈانس",
    "sindhiMeaning": "ناچ، رقص"
  },
  "1137": {
    "urduMeaning": "بہن بھائی",
    "sindhiMeaning": "ڀينر ڀائر"
  },
  "1138": {
    "urduMeaning": "کاروباری شخص",
    "sindhiMeaning": "ڪاروباري ماڻهو"
  },
  "1139": {
    "urduMeaning": "نوجوان",
    "sindhiMeaning": "نوجوان"
  },
  "1140": {
    "urduMeaning": "وہ سب",
    "sindhiMeaning": "هو (جمع)"
  },
  "1141": {
    "urduMeaning": "چچا، ماموں",
    "sindhiMeaning": "چاچو، مامي"
  },
  "1142": {
    "urduMeaning": "جوڑ، ملاپ",
    "sindhiMeaning": "جوڙ، ملاپ"
  },
  "1143": {
    "urduMeaning": "نتیجہ",
    "sindhiMeaning": "نتيجو"
  },
  "1144": {
    "urduMeaning": "پھل",
    "sindhiMeaning": "ڦر، ميوو"
  },
  "1145": {
    "urduMeaning": "کام، مسئلہ",
    "sindhiMeaning": "ڪم، مسئلو"
  },
  "1146": {
    "urduMeaning": "فٹ بال",
    "sindhiMeaning": "فٽ بال"
  },
  "1147": {
    "urduMeaning": "حصہ، سبق",
    "sindhiMeaning": "حصو، سبق"
  },
  "1148": {
    "urduMeaning": "اثر",
    "sindhiMeaning": "اثر"
  },
  "1149": {
    "urduMeaning": "گاڑی، موٹر کار",
    "sindhiMeaning": "گاڏي، موٽر ڪار"
  },
  "1150": {
    "urduMeaning": "فطرت",
    "sindhiMeaning": "فطرت، قدرت"
  },
  "1151": {
    "urduMeaning": "سوپ",
    "sindhiMeaning": "سوپ"
  },
  "1152": {
    "urduMeaning": "فطری، قدرتی",
    "sindhiMeaning": "قدرتي"
  },
  "1153": {
    "urduMeaning": "خود مطالعہ",
    "sindhiMeaning": "خود اڀياس"
  },
  "1154": {
    "urduMeaning": "وجہ، سبب",
    "sindhiMeaning": "وجهه، سبب"
  },
  "1155": {
    "urduMeaning": "آزادی، آزاد",
    "sindhiMeaning": "آزادي، آزاد"
  },
  "1156": {
    "urduMeaning": "کیلا",
    "sindhiMeaning": "ڪيلو"
  },
  "1157": {
    "urduMeaning": "یقین کرنا، ماننا",
    "sindhiMeaning": "يقين ڪرڻ، مڃڻ"
  },
  "1158": {
    "urduMeaning": "سگنل، اشارہ",
    "sindhiMeaning": "سگنل، اشارو"
  },
  "1159": {
    "urduMeaning": "درخواست کرنا، مانگنا",
    "sindhiMeaning": "درخواست ڪرڻ، گهرڻ"
  },
  "1160": {
    "urduMeaning": "شہری",
    "sindhiMeaning": "شهري"
  },
  "1161": {
    "urduMeaning": "شور، تنگ کرنے والا",
    "sindhiMeaning": "شور مچائيندڙ، تنگ ڪندڙ"
  },
  "1162": {
    "urduMeaning": "رہائشی",
    "sindhiMeaning": "رهواسي"
  },
  "1163": {
    "urduMeaning": "شوہر، مالک",
    "sindhiMeaning": "مڙس، مالڪ"
  },
  "1164": {
    "urduMeaning": "رکن اسمبلی",
    "sindhiMeaning": "اسمبلي ميمبر"
  },
  "1165": {
    "urduMeaning": "اجلاس، میٹنگ",
    "sindhiMeaning": "اجلاس، ميٽنگ"
  },
  "1166": {
    "urduMeaning": "پولیس کار",
    "sindhiMeaning": "پوليس ڪار"
  },
  "1167": {
    "urduMeaning": "سامنا کرنا، کے مقابل",
    "sindhiMeaning": "سامهون ٿيڻ، جي مقابلي ۾"
  },
  "1168": {
    "urduMeaning": "اختلاف، مخالفت",
    "sindhiMeaning": "اختلاف، مخالفت"
  },
  "1169": {
    "urduMeaning": "مخالفت، الٹا",
    "sindhiMeaning": "مخالفت، ابتڙ"
  },
  "1170": {
    "urduMeaning": "جواب، حل",
    "sindhiMeaning": "جواب، حل"
  },
  "1171": {
    "urduMeaning": "ہیمبرگر",
    "sindhiMeaning": "هيمبرگر"
  },
  "1172": {
    "urduMeaning": "خاص طور پر",
    "sindhiMeaning": "خاص طور تي"
  },
  "1173": {
    "urduMeaning": "لمیٹڈ ایکسپریس",
    "sindhiMeaning": "لميٽڊ ايڪسپريس (ٽرين)"
  },
  "1174": {
    "urduMeaning": "خاص",
    "sindhiMeaning": "خاص"
  },
  "1175": {
    "urduMeaning": "علیحدہ",
    "sindhiMeaning": "الڳ الڳ"
  },
  "1176": {
    "urduMeaning": "ایسکلیٹر",
    "sindhiMeaning": "ايسڪيليٽر"
  },
  "1177": {
    "urduMeaning": "الگ ہونا",
    "sindhiMeaning": "الڳ ٿيڻ"
  },
  "1178": {
    "urduMeaning": "عام",
    "sindhiMeaning": "عام"
  },
  "1179": {
    "urduMeaning": "مقصد",
    "sindhiMeaning": "مقصد"
  },
  "1180": {
    "urduMeaning": "عام، معمول",
    "sindhiMeaning": "عام، معمولي"
  },
  "1181": {
    "urduMeaning": "تولیہ",
    "sindhiMeaning": "توليو"
  },
  "1182": {
    "urduMeaning": "قطار میں کھڑا ہونا",
    "sindhiMeaning": "قطار ۾ بيهڻ"
  },
  "1183": {
    "urduMeaning": "قطار میں لگانا",
    "sindhiMeaning": "قطار ۾ رکڻ"
  },
  "1184": {
    "urduMeaning": "امن",
    "sindhiMeaning": "امن"
  },
  "1185": {
    "urduMeaning": "ہائی اسکول",
    "sindhiMeaning": "هاءِ اسڪول"
  },
  "1186": {
    "urduMeaning": "پاچینکو",
    "sindhiMeaning": "پاچنڪو"
  },
  "1187": {
    "urduMeaning": "ہسپتال",
    "sindhiMeaning": "اسپتال"
  },
  "1188": {
    "urduMeaning": "داخلہ ہسپتال",
    "sindhiMeaning": "اسپتال ۾ داخل ٿيڻ"
  },
  "1189": {
    "urduMeaning": "گریجویٹ اسکول",
    "sindhiMeaning": "گريجوئيٽ اسڪول"
  },
  "1190": {
    "urduMeaning": "ڈاکٹر",
    "sindhiMeaning": "ڊاڪٽر"
  },
  "1191": {
    "urduMeaning": "مالٹا",
    "sindhiMeaning": "مٺو، مالٽو"
  },
  "1192": {
    "urduMeaning": "ڈاکٹر صاحب",
    "sindhiMeaning": "ڊاڪٽر صاحب"
  },
  "1193": {
    "urduMeaning": "ڈینٹسٹ",
    "sindhiMeaning": "ڏندن جو ڊاڪٽر"
  },
  "1194": {
    "urduMeaning": "دانت",
    "sindhiMeaning": "ڏند"
  },
  "1195": {
    "urduMeaning": "ٹوتھ برش",
    "sindhiMeaning": "ڏندن جو برش"
  },
  "1196": {
    "urduMeaning": "کیک",
    "sindhiMeaning": "ڪيڪ"
  },
  "1197": {
    "urduMeaning": "سائنس",
    "sindhiMeaning": "سائنس"
  },
  "1198": {
    "urduMeaning": "درسی کتاب",
    "sindhiMeaning": "درسي ڪتاب"
  },
  "1199": {
    "urduMeaning": "سائنس",
    "sindhiMeaning": "سائنس"
  },
  "1200": {
    "urduMeaning": "فوت ہونا",
    "sindhiMeaning": "وفات ڪرڻ"
  },
  "1201": {
    "urduMeaning": "کپ، گلاس",
    "sindhiMeaning": "ڪپ، گلاس"
  },
  "1202": {
    "urduMeaning": "مصروف",
    "sindhiMeaning": "مصروف"
  },
  "1203": {
    "urduMeaning": "تھک جانا",
    "sindhiMeaning": "ٿڪجي پوڻ"
  },
  "1204": {
    "urduMeaning": "سگریٹ نوشی منع ہے",
    "sindhiMeaning": "سگريٽ نوشي منع آهي"
  },
  "1205": {
    "urduMeaning": "نشے میں دھت شخص",
    "sindhiMeaning": "مست ماڻهو"
  },
  "1206": {
    "urduMeaning": "نائلون",
    "sindhiMeaning": "نائلون"
  },
  "1207": {
    "urduMeaning": "نشے میں ہونا",
    "sindhiMeaning": "مست ٿيڻ"
  },
  "1208": {
    "urduMeaning": "خطرناک",
    "sindhiMeaning": "خطرناڪ"
  },
  "1209": {
    "urduMeaning": "خطرہ",
    "sindhiMeaning": "خطر"
  },
  "1210": {
    "urduMeaning": "وجود",
    "sindhiMeaning": "وجود"
  },
  "1211": {
    "urduMeaning": "سوٹ",
    "sindhiMeaning": "سوٽ"
  },
  "1212": {
    "urduMeaning": "توجہ",
    "sindhiMeaning": "توجھ"
  },
  "1213": {
    "urduMeaning": "آرڈر، فرمائش",
    "sindhiMeaning": "آرڊر، فرمائش"
  },
  "1214": {
    "urduMeaning": "مطلب",
    "sindhiMeaning": "مطلب"
  },
  "1215": {
    "urduMeaning": "رائے",
    "sindhiMeaning": "راءِ"
  },
  "1216": {
    "urduMeaning": "ٹکٹ",
    "sindhiMeaning": "ٽڪيٽ"
  },
  "1217": {
    "urduMeaning": "احتیاط، توجہ",
    "sindhiMeaning": "احتياط، توجھ"
  },
  "1218": {
    "urduMeaning": "تیاری",
    "sindhiMeaning": "تياري"
  },
  "1219": {
    "urduMeaning": "یقیناً",
    "sindhiMeaning": "يقينن"
  },
  "1220": {
    "urduMeaning": "تصدیق",
    "sindhiMeaning": "تصديق"
  },
  "1221": {
    "urduMeaning": "چاکلیٹ",
    "sindhiMeaning": "چاڪليٽ"
  },
  "1222": {
    "urduMeaning": "کام، فعل",
    "sindhiMeaning": "ڪم، فعل"
  },
  "1223": {
    "urduMeaning": "جیٹ طیارہ",
    "sindhiMeaning": "جيٽ جهاز"
  },
  "1224": {
    "urduMeaning": "مشین",
    "sindhiMeaning": "مشين"
  },
  "1225": {
    "urduMeaning": "مواد، اجزاء",
    "sindhiMeaning": "مواد، جز"
  },
  "1226": {
    "urduMeaning": "چینل",
    "sindhiMeaning": "چينل"
  },
  "1227": {
    "urduMeaning": "ٹھوس، مخصوص",
    "sindhiMeaning": "ٺوس، مخصوص"
  },
  "1228": {
    "urduMeaning": "مبنی ہونا",
    "sindhiMeaning": "مبني هجڻ"
  },
  "1229": {
    "urduMeaning": "بنیاد",
    "sindhiMeaning": "بنياد"
  },
  "1230": {
    "urduMeaning": "معیار",
    "sindhiMeaning": "معيار"
  },
  "1231": {
    "urduMeaning": "اکتا دینے والا",
    "sindhiMeaning": "بور، اڪتاو"
  },
  "1232": {
    "urduMeaning": "تیاری کرنا، لیس ہونا",
    "sindhiMeaning": "تياري ڪرڻ، ليس هجڻ"
  },
  "1233": {
    "urduMeaning": "تیاری",
    "sindhiMeaning": "تياري"
  },
  "1234": {
    "urduMeaning": "ڈیزائن، منصوبہ",
    "sindhiMeaning": "ڊيزائن، منصوبو"
  },
  "1235": {
    "urduMeaning": "سہولیات",
    "sindhiMeaning": "سھولتون"
  },
  "1236": {
    "urduMeaning": "ماچس",
    "sindhiMeaning": "ماچس"
  },
  "1237": {
    "urduMeaning": "قائم کرنا، مہیا کرنا",
    "sindhiMeaning": "قائم ڪرڻ، مھيا ڪرڻ"
  },
  "1238": {
    "urduMeaning": "وضاحت",
    "sindhiMeaning": "وضاحت"
  },
  "1239": {
    "urduMeaning": "ناول، کہانی",
    "sindhiMeaning": "ناول، ڪھاڻي"
  },
  "1240": {
    "urduMeaning": "عوامی سطح پر جاری",
    "sindhiMeaning": "عوامي سطح تي جاري"
  },
  "1241": {
    "urduMeaning": "کزن",
    "sindhiMeaning": "ڪزن"
  },
  "1242": {
    "urduMeaning": "پارک",
    "sindhiMeaning": "پارڪ"
  },
  "1243": {
    "urduMeaning": "چڑیا گھر",
    "sindhiMeaning": "چڙيا گھر"
  },
  "1244": {
    "urduMeaning": "تہوار",
    "sindhiMeaning": "تھوار"
  },
  "1245": {
    "urduMeaning": "بین الاقوامی",
    "sindhiMeaning": "بين الاقوامي"
  },
  "1246": {
    "urduMeaning": "اسٹوو، ہیٹر",
    "sindhiMeaning": "اسٽوو، ھيٽر"
  },
  "1247": {
    "urduMeaning": "حقیقت، اصل صورتحال",
    "sindhiMeaning": "حقيقت، اصل صورتحال"
  },
  "1248": {
    "urduMeaning": "ہوائی اڈہ",
    "sindhiMeaning": "هوائي اڏو"
  },
  "1249": {
    "urduMeaning": "ہوائی ڈاک",
    "sindhiMeaning": "هوائي ٽپال"
  },
  "1250": {
    "urduMeaning": "سمندری ڈاک",
    "sindhiMeaning": "سامونڊي ٽپال"
  },
  "1251": {
    "urduMeaning": "پٹرول پمپ",
    "sindhiMeaning": "پيٽرول پمپ"
  },
  "1252": {
    "urduMeaning": "بحری جہاز",
    "sindhiMeaning": "ٻيڙو"
  },
  "1253": {
    "urduMeaning": "ہوائی اڈہ",
    "sindhiMeaning": "هوائي اڏو"
  },
  "1254": {
    "urduMeaning": "بندرگاہ",
    "sindhiMeaning": "بندرگاھ"
  },
  "1255": {
    "urduMeaning": "جزیرہ",
    "sindhiMeaning": "ٻيٽ"
  },
  "1256": {
    "urduMeaning": "ڈیٹ",
    "sindhiMeaning": "ڊيٽ"
  },
  "1257": {
    "urduMeaning": "تکمیل",
    "sindhiMeaning": "تڪميل"
  },
  "1258": {
    "urduMeaning": "ہیسی دور",
    "sindhiMeaning": "ھيسي دور"
  },
  "1259": {
    "urduMeaning": "کامیابی",
    "sindhiMeaning": "ڪاميابي"
  },
  "1260": {
    "urduMeaning": "وجہ",
    "sindhiMeaning": "وجھ"
  },
  "1261": {
    "urduMeaning": "سلائیڈنگ دروازہ",
    "sindhiMeaning": "سلائيڊنگ دروازو"
  },
  "1262": {
    "urduMeaning": "فنڈز، سرمایہ",
    "sindhiMeaning": "فنڊز، سرميو"
  },
  "1263": {
    "urduMeaning": "سرمایہ کاری",
    "sindhiMeaning": "سرمائڪاري"
  },
  "1264": {
    "urduMeaning": "خواہش کرنا، درخواست کرنا",
    "sindhiMeaning": "خواھش ڪرڻ، درخواست ڪرڻ"
  },
  "1265": {
    "urduMeaning": "درست",
    "sindhiMeaning": "درست"
  },
  "1266": {
    "urduMeaning": "لیموں",
    "sindhiMeaning": "ليمن"
  },
  "1267": {
    "urduMeaning": "صحیح، درست",
    "sindhiMeaning": "صحيح، درست"
  },
  "1268": {
    "urduMeaning": "نیا سال",
    "sindhiMeaning": "نئون سال"
  },
  "1269": {
    "urduMeaning": "ایماندار",
    "sindhiMeaning": "ايماندار"
  },
  "1270": {
    "urduMeaning": "مختلف ہونا",
    "sindhiMeaning": "مختلف ھجڻ"
  },
  "1271": {
    "urduMeaning": "پنیر",
    "sindhiMeaning": "پنير"
  },
  "1272": {
    "urduMeaning": "عام",
    "sindhiMeaning": "عام"
  },
  "1273": {
    "urduMeaning": "انتہائی",
    "sindhiMeaning": "انتھائي"
  },
  "1274": {
    "urduMeaning": "تحقیق کرنا، جانچنا",
    "sindhiMeaning": "تحقيق ڪرڻ، جانچڻ"
  },
  "1275": {
    "urduMeaning": "توجہ دلانا، زور دینا",
    "sindhiMeaning": "توجھ ڏيارڻ، زور ڏيڻ"
  },
  "1276": {
    "urduMeaning": "ڈرائیو",
    "sindhiMeaning": "ڊرائيو"
  },
  "1277": {
    "urduMeaning": "موسم",
    "sindhiMeaning": "موسم"
  },
  "1278": {
    "urduMeaning": "تحقیقات",
    "sindhiMeaning": "تحقيقات"
  },
  "1279": {
    "urduMeaning": "فراہم کرنا",
    "sindhiMeaning": "فراهم ڪرڻ"
  },
  "1280": {
    "urduMeaning": "تجویز",
    "sindhiMeaning": "تجويز"
  },
  "1281": {
    "urduMeaning": "ریکٹ",
    "sindhiMeaning": "ريڪيٽ"
  },
  "1282": {
    "urduMeaning": "رہنمائی",
    "sindhiMeaning": "رھنمائي"
  },
  "1283": {
    "urduMeaning": "دکھانا، نشاندہی کرنا",
    "sindhiMeaning": "ڏيکارڻ، نشاندهي ڪرڻ"
  },
  "1284": {
    "urduMeaning": "ساتھ لے جانا",
    "sindhiMeaning": "ساڻ کڻي وڃڻ"
  },
  "1285": {
    "urduMeaning": "ساتھ لانا",
    "sindhiMeaning": "سان گڏ آڻڻ"
  },
  "1286": {
    "urduMeaning": "فلائٹ اٹینڈنٹ",
    "sindhiMeaning": "اڏام جي ٻانھ ٻيلي"
  },
  "1287": {
    "urduMeaning": "جاری رکھنا",
    "sindhiMeaning": "جاري رکڻ"
  },
  "1288": {
    "urduMeaning": "مخالف، ساتھی",
    "sindhiMeaning": "مخالف، ساٿي"
  },
  "1289": {
    "urduMeaning": "مذاکرات، بات چیت",
    "sindhiMeaning": "مذاڪرات، ڳالهه ٻولهه"
  },
  "1290": {
    "urduMeaning": "مشورہ",
    "sindhiMeaning": "مشورو"
  },
  "1291": {
    "urduMeaning": "ٹیپ ریکارڈر",
    "sindhiMeaning": "ٽيپ ريڪارڊر"
  },
  "1292": {
    "urduMeaning": "صحافی، رپورٹر",
    "sindhiMeaning": "صحافي، رپورٽر"
  },
  "1293": {
    "urduMeaning": "ریکارڈ، دستاویز",
    "sindhiMeaning": "ريڪارڊ، دستاويز"
  },
  "1294": {
    "urduMeaning": "آڈیو ریکارڈنگ",
    "sindhiMeaning": "آڊيو ريڪارڊنگ"
  },
  "1295": {
    "urduMeaning": "چڑھنا",
    "sindhiMeaning": "چڙهڻ"
  },
  "1296": {
    "urduMeaning": "مونچھیں، داڑھی",
    "sindhiMeaning": "مڇون، ڏاڙهي"
  },
  "1297": {
    "urduMeaning": "متعلق ہونا",
    "sindhiMeaning": "متعلق هجڻ"
  },
  "1298": {
    "urduMeaning": "تعلق، رابطہ",
    "sindhiMeaning": "تعلق، واسطو"
  },
  "1299": {
    "urduMeaning": "تعلق، رشتہ",
    "sindhiMeaning": "تعلق، واسطو"
  },
  "1300": {
    "urduMeaning": "صورتحال",
    "sindhiMeaning": "صورتحال"
  },
  "1301": {
    "urduMeaning": "گہری نیند",
    "sindhiMeaning": "گهڻي ننڊ"
  },
  "1302": {
    "urduMeaning": "حالت",
    "sindhiMeaning": "حالت"
  },
  "1303": {
    "urduMeaning": "ٹھیک ہونا",
    "sindhiMeaning": "ٺيڪ ٿيڻ"
  },
  "1304": {
    "urduMeaning": "سیاست",
    "sindhiMeaning": "سياست"
  },
  "1305": {
    "urduMeaning": "علاج کرنا، ٹھیک کرنا",
    "sindhiMeaning": "علاج ڪرڻ، ٺيڪ ڪرڻ"
  },
  "1306": {
    "urduMeaning": "سوس",
    "sindhiMeaning": "سوس"
  },
  "1307": {
    "urduMeaning": "حکومت",
    "sindhiMeaning": "حڪومت"
  },
  "1308": {
    "urduMeaning": "سیاسی جماعت",
    "sindhiMeaning": "سياسي پارٽي"
  },
  "1309": {
    "urduMeaning": "اقدام، حفاظتی تدبیر",
    "sindhiMeaning": "قدم، بچاءُ جو اپاءُ"
  },
  "1310": {
    "urduMeaning": "پالیسی",
    "sindhiMeaning": "پاليسي"
  },
  "1311": {
    "urduMeaning": "ٹائپ رائٹر",
    "sindhiMeaning": "ٽائيپ رائيٽر"
  },
  "1312": {
    "urduMeaning": "منتخب کرنا",
    "sindhiMeaning": "چونڊڻ"
  },
  "1313": {
    "urduMeaning": "کھلاڑی",
    "sindhiMeaning": "رانديگر"
  },
  "1314": {
    "urduMeaning": "انتخابات",
    "sindhiMeaning": "چونڊون"
  },
  "1315": {
    "urduMeaning": "امیدوار",
    "sindhiMeaning": "اميدوار"
  },
  "1316": {
    "urduMeaning": "ٹماٹر",
    "sindhiMeaning": "ٽماٽر"
  },
  "1317": {
    "urduMeaning": "وزیراعظم",
    "sindhiMeaning": "وزير اعظم"
  },
  "1318": {
    "urduMeaning": "دارالحکومت",
    "sindhiMeaning": "گاديءَ جو هنڌ"
  },
  "1319": {
    "urduMeaning": "اصلاحات",
    "sindhiMeaning": "اصلاح"
  },
  "1320": {
    "urduMeaning": "چمڑا",
    "sindhiMeaning": "چمڙو"
  },
  "1321": {
    "urduMeaning": "مکھن",
    "sindhiMeaning": "مکڻ"
  },
  "1322": {
    "urduMeaning": "حکم",
    "sindhiMeaning": "حڪم"
  },
  "1323": {
    "urduMeaning": "پروگرام",
    "sindhiMeaning": "پروگرام"
  },
  "1324": {
    "urduMeaning": "جوڑنا، تعمیر کرنا",
    "sindhiMeaning": "جوڙڻ، تعمير ڪرڻ"
  },
  "1325": {
    "urduMeaning": "تنظیم، ڈھانچہ",
    "sindhiMeaning": "تنظيم، ڍانچو"
  },
  "1326": {
    "urduMeaning": "والی بال",
    "sindhiMeaning": "والي بال"
  },
  "1327": {
    "urduMeaning": "آگے بڑھانا، ترقی دینا",
    "sindhiMeaning": "اڳتي وڌائڻ"
  },
  "1328": {
    "urduMeaning": "آگے بڑھنا",
    "sindhiMeaning": "اڳتي وڌڻ"
  },
  "1329": {
    "urduMeaning": "اعلیٰ تعلیم حاصل کرنا",
    "sindhiMeaning": "اعليٰ تعليم حاصل ڪرڻ"
  },
  "1330": {
    "urduMeaning": "توسیع، پھیلاؤ",
    "sindhiMeaning": "وسعت، واڌ"
  },
  "1331": {
    "urduMeaning": "سالن",
    "sindhiMeaning": "سالڻ"
  },
  "1332": {
    "urduMeaning": "ذمہ داری",
    "sindhiMeaning": "ذميواري"
  },
  "1333": {
    "urduMeaning": "استعفیٰ دینا، چھوڑنا",
    "sindhiMeaning": "استعيفيٰ ڏيڻ، ڇڏڻ"
  },
  "1334": {
    "urduMeaning": "لغت",
    "sindhiMeaning": "لغت"
  },
  "1335": {
    "urduMeaning": "دفتر آنا جانا",
    "sindhiMeaning": "نوڪريءَ تي وڃڻ اچڻ"
  },
  "1336": {
    "urduMeaning": "کیلنڈر",
    "sindhiMeaning": "ڪئلينڊر"
  },
  "1337": {
    "urduMeaning": "ملازمت کرنا",
    "sindhiMeaning": "ملازمت ڪرڻ"
  },
  "1338": {
    "urduMeaning": "دفتر",
    "sindhiMeaning": "آفيس"
  },
  "1339": {
    "urduMeaning": "دفتر کا کمرہ",
    "sindhiMeaning": "آفيس جو ڪمرو"
  },
  "1340": {
    "urduMeaning": "سابقہ، پرانا",
    "sindhiMeaning": "اڳوڻو، پراڻو"
  },
  "1341": {
    "urduMeaning": "ہینڈ بیگ",
    "sindhiMeaning": "هينڊ بيگ"
  },
  "1342": {
    "urduMeaning": "گریڈ، نتائج",
    "sindhiMeaning": "گريڊ، نتيجا"
  },
  "1343": {
    "urduMeaning": "اکٹھا کرنا",
    "sindhiMeaning": "گڏ ڪرڻ"
  },
  "1344": {
    "urduMeaning": "جمع ہونا",
    "sindhiMeaning": "گڏ ٿيڻ"
  },
  "1345": {
    "urduMeaning": "ملازمت، تقرری",
    "sindhiMeaning": "ملازمت، ڀرتي"
  },
  "1346": {
    "urduMeaning": "گھنٹی",
    "sindhiMeaning": "گهنٽي"
  },
  "1347": {
    "urduMeaning": "تنخواہ",
    "sindhiMeaning": "پگهار"
  },
  "1348": {
    "urduMeaning": "گریجویشن",
    "sindhiMeaning": "گريجوئيشن"
  },
  "1349": {
    "urduMeaning": "ملازمت ملنا",
    "sindhiMeaning": "ملازمت حاصل ڪرڻ"
  },
  "1350": {
    "urduMeaning": "ہسپتال سے چھٹی",
    "sindhiMeaning": "اسپتال مان موڪل"
  },
  "1351": {
    "urduMeaning": "سیاہی",
    "sindhiMeaning": "سياهي"
  },
  "1352": {
    "urduMeaning": "معاہدہ",
    "sindhiMeaning": "معاهدو"
  },
  "1353": {
    "urduMeaning": "مذاکرات",
    "sindhiMeaning": "ڳالهه ٻولهه"
  },
  "1354": {
    "urduMeaning": "واقعہ، کیس",
    "sindhiMeaning": "واقعو، ڪيس"
  },
  "1355": {
    "urduMeaning": "شرط",
    "sindhiMeaning": "شرط"
  },
  "1356": {
    "urduMeaning": "ایئر کنڈیشنر",
    "sindhiMeaning": "ايئر ڪنڊيشنر"
  },
  "1357": {
    "urduMeaning": "شمولیت",
    "sindhiMeaning": "شرڪت"
  },
  "1358": {
    "urduMeaning": "اضافہ",
    "sindhiMeaning": "واڌ"
  },
  "1359": {
    "urduMeaning": "شامل کرنا",
    "sindhiMeaning": "شامل ڪرڻ"
  },
  "1360": {
    "urduMeaning": "پروسیسنگ",
    "sindhiMeaning": "پروسيسنگ"
  },
  "1361": {
    "urduMeaning": "دودھ",
    "sindhiMeaning": "کير"
  },
  "1362": {
    "urduMeaning": "موازنہ کرنا",
    "sindhiMeaning": "موازنو ڪرڻ"
  },
  "1363": {
    "urduMeaning": "تنقید",
    "sindhiMeaning": "تنقيد"
  },
  "1364": {
    "urduMeaning": "تشخیص، اندازہ",
    "sindhiMeaning": "تشخيص، اندازو"
  },
  "1365": {
    "urduMeaning": "نشانہ، موضوع",
    "sindhiMeaning": "نشانو، موضوع"
  },
  "1366": {
    "urduMeaning": "سلاد",
    "sindhiMeaning": "سلاد"
  },
  "1367": {
    "urduMeaning": "خرابی، نقص",
    "sindhiMeaning": "خرابي، نقص"
  },
  "1368": {
    "urduMeaning": "مرمت",
    "sindhiMeaning": "مرمت"
  },
  "1369": {
    "urduMeaning": "گاڑی بدلنا",
    "sindhiMeaning": "گاڏي مٽائڻ"
  },
  "1370": {
    "urduMeaning": "تبدیلی، تبدیلیِ سواری",
    "sindhiMeaning": "مٽاسٽا، تبديلي"
  },
  "1371": {
    "urduMeaning": "چچا",
    "sindhiMeaning": "چاچو"
  },
  "1372": {
    "urduMeaning": "تبدیل کرنا",
    "sindhiMeaning": "مٽائڻ"
  },
  "1373": {
    "urduMeaning": "کپڑے بدلنا",
    "sindhiMeaning": "ڪپڙا مٽائڻ"
  },
  "1374": {
    "urduMeaning": "پہننا (ٹوپی)",
    "sindhiMeaning": "پائڻ (ٽوپي)"
  },
  "1375": {
    "urduMeaning": "پھاڑنا، توڑنا",
    "sindhiMeaning": "ڦاڙڻ، ڀڃڻ"
  },
  "1376": {
    "urduMeaning": "بیلٹ، پٹی",
    "sindhiMeaning": "بيلٽ، پٽو"
  },
  "1377": {
    "urduMeaning": "پھٹنا",
    "sindhiMeaning": "ڦاٽڻ"
  },
  "1378": {
    "urduMeaning": "توڑنا، تباہ کرنا",
    "sindhiMeaning": "ڀڃڻ، تباهه ڪرڻ"
  },
  "1379": {
    "urduMeaning": "ٹوٹ جانا، خراب ہونا",
    "sindhiMeaning": "ڀڄڻ، خراب ٿيڻ"
  },
  "1380": {
    "urduMeaning": "ایمبولینس",
    "sindhiMeaning": "ايمبولينس"
  },
  "1381": {
    "urduMeaning": "رامن (نوڈلز)",
    "sindhiMeaning": "رامن (نودلز)"
  },
  "1382": {
    "urduMeaning": "مدد کرنا، بچانا",
    "sindhiMeaning": "مدد ڪرڻ، بچائڻ"
  },
  "1383": {
    "urduMeaning": "عمدہ، شاندار",
    "sindhiMeaning": "بهترين، شاندار"
  },
  "1384": {
    "urduMeaning": "پولیس",
    "sindhiMeaning": "پوليس"
  },
  "1385": {
    "urduMeaning": "انتظام",
    "sindhiMeaning": "انتظام"
  },
  "1386": {
    "urduMeaning": "لائٹر",
    "sindhiMeaning": "لائٽر"
  },
  "1387": {
    "urduMeaning": "چوری کرنا",
    "sindhiMeaning": "چوري ڪرڻ"
  },
  "1388": {
    "urduMeaning": "قتل کرنا",
    "sindhiMeaning": "قتل ڪرڻ"
  },
  "1389": {
    "urduMeaning": "گرفتاری",
    "sindhiMeaning": "گرفتاري"
  },
  "1390": {
    "urduMeaning": "بھاگنا، فرار ہونا",
    "sindhiMeaning": "ڀڄڻ، فرار ٿيڻ"
  },
  "1391": {
    "urduMeaning": "قمیص",
    "sindhiMeaning": "قَميص"
  },
  "1392": {
    "urduMeaning": "جنگ",
    "sindhiMeaning": "جنگ"
  },
  "1393": {
    "urduMeaning": "مقابلہ",
    "sindhiMeaning": "مقابلو"
  },
  "1394": {
    "urduMeaning": "بھیڑ ہونا",
    "sindhiMeaning": "ڀيڙ ٿيڻ"
  },
  "1395": {
    "urduMeaning": "صدر",
    "sindhiMeaning": "صدر"
  },
  "1396": {
    "urduMeaning": "شاور",
    "sindhiMeaning": "شاور"
  },
  "1397": {
    "urduMeaning": "پھینکنا، ترک کرنا",
    "sindhiMeaning": "اڇلائڻ، ڇڏي ڏيڻ"
  },
  "1398": {
    "urduMeaning": "اٹھانا، ڈھونڈنا",
    "sindhiMeaning": "کڻڻ، ڳولڻ"
  },
  "1399": {
    "urduMeaning": "تالاب",
    "sindhiMeaning": "تلاءُ"
  },
  "1400": {
    "urduMeaning": "بیٹری",
    "sindhiMeaning": "بيٽري"
  },
  "1401": {
    "urduMeaning": "نوڈلز (اوڈون)",
    "sindhiMeaning": "نودلز (اوڊون)"
  },
  "1402": {
    "urduMeaning": "گہرا",
    "sindhiMeaning": "گهرو"
  },
  "1403": {
    "urduMeaning": "گہرائی",
    "sindhiMeaning": "گهراڻ"
  },
  "1404": {
    "urduMeaning": "اتھلا، کم گہرا",
    "sindhiMeaning": "اٿلو، گهٽ گهرو"
  },
  "1405": {
    "urduMeaning": "گرانا، چھوڑنا",
    "sindhiMeaning": "ڪيرائڻ، ڇڏڻ"
  },
  "1406": {
    "urduMeaning": "کچرا",
    "sindhiMeaning": "ڪچرو"
  },
  "1407": {
    "urduMeaning": "تیرنا",
    "sindhiMeaning": "ترڻ"
  },
  "1408": {
    "urduMeaning": "تیراکی",
    "sindhiMeaning": "تڙڻ"
  },
  "1409": {
    "urduMeaning": "بہنا",
    "sindhiMeaning": "وهڻ"
  },
  "1410": {
    "urduMeaning": "فیشن میں ہونا",
    "sindhiMeaning": "فئشن ۾ هجڻ"
  },
  "1411": {
    "urduMeaning": "سپر مارکیٹ",
    "sindhiMeaning": "سپر مارڪيٽ"
  },
  "1412": {
    "urduMeaning": "دھونا",
    "sindhiMeaning": "ڌوئڻ"
  },
  "1413": {
    "urduMeaning": "واش روم",
    "sindhiMeaning": "واش روم"
  },
  "1414": {
    "urduMeaning": "تیل",
    "sindhiMeaning": "تيل"
  },
  "1415": {
    "urduMeaning": "ڈوبنا، غروب ہونا",
    "sindhiMeaning": "ٻڏڻ، غروب ٿيڻ"
  },
  "1416": {
    "urduMeaning": "رومال",
    "sindhiMeaning": "رومال"
  },
  "1417": {
    "urduMeaning": "کافی عرصے بعد",
    "sindhiMeaning": "ڪافي عرصي بعد"
  },
  "1418": {
    "urduMeaning": "برف",
    "sindhiMeaning": "برف"
  },
  "1419": {
    "urduMeaning": "ٹھنڈا ہونا",
    "sindhiMeaning": "ٿڌو ٿيڻ"
  },
  "1420": {
    "urduMeaning": "ٹھنڈا کرنا",
    "sindhiMeaning": "ٿڌو ڪرڻ"
  },
  "1421": {
    "urduMeaning": "ویڈیو ٹیپ",
    "sindhiMeaning": "ويڊيو ٽيپ"
  },
  "1422": {
    "urduMeaning": "ٹھنڈا ہونا (گرم سے)",
    "sindhiMeaning": "ٿڌو ٿيڻ (گرم مان)"
  },
  "1423": {
    "urduMeaning": "جم جانا",
    "sindhiMeaning": "ڄمڻ"
  },
  "1424": {
    "urduMeaning": "فریج",
    "sindhiMeaning": "فريج"
  },
  "1425": {
    "urduMeaning": "ٹھنڈا، خوشگوار",
    "sindhiMeaning": "ٿڌو، فرحت بخش"
  },
  "1426": {
    "urduMeaning": "آوارہ پھرنا",
    "sindhiMeaning": "گهُمڻ ڦِرڻ"
  },
  "1427": {
    "urduMeaning": "گندا کرنا",
    "sindhiMeaning": "گندو ڪرڻ"
  },
  "1428": {
    "urduMeaning": "گندگی",
    "sindhiMeaning": "گندگي"
  },
  "1429": {
    "urduMeaning": "گندا ہونا",
    "sindhiMeaning": "گندو ٿيڻ"
  },
  "1430": {
    "urduMeaning": "منظر",
    "sindhiMeaning": "منظر"
  },
  "1431": {
    "urduMeaning": "اناؤنسر",
    "sindhiMeaning": "انائونسر"
  },
  "1432": {
    "urduMeaning": "اثر",
    "sindhiMeaning": "اثر"
  },
  "1433": {
    "urduMeaning": "چمکنا",
    "sindhiMeaning": "چمڪڻ"
  },
  "1434": {
    "urduMeaning": "موٹا ہونا",
    "sindhiMeaning": "ٿلهو ٿيڻ"
  },
  "1435": {
    "urduMeaning": "سورج",
    "sindhiMeaning": "سج"
  },
  "1436": {
    "urduMeaning": "چمچ",
    "sindhiMeaning": "چمچو"
  },
  "1437": {
    "urduMeaning": "ستارہ، تارہ",
    "sindhiMeaning": "تارو"
  },
  "1438": {
    "urduMeaning": "زمین",
    "sindhiMeaning": "زمين"
  },
  "1439": {
    "urduMeaning": "بیس بال",
    "sindhiMeaning": "بيس بال"
  },
  "1440": {
    "urduMeaning": "بادل",
    "sindhiMeaning": "ٻاڙ"
  },
  "1441": {
    "urduMeaning": "بلاؤز",
    "sindhiMeaning": "بلاؤز"
  },
  "1442": {
    "urduMeaning": "ابر آلود",
    "sindhiMeaning": "بادلن وارو"
  },
  "1443": {
    "urduMeaning": "زلزلہ",
    "sindhiMeaning": "زلزلو"
  },
  "1444": {
    "urduMeaning": "کانپنا",
    "sindhiMeaning": "ڪنبڻ"
  },
  "1445": {
    "urduMeaning": "ہلانا، لہرانا",
    "sindhiMeaning": "هلائڻ، لوڏڻ"
  },
  "1446": {
    "urduMeaning": "ربن",
    "sindhiMeaning": "ربن"
  },
  "1447": {
    "urduMeaning": "ہلنا، ڈولنا",
    "sindhiMeaning": "هلڻ، لوڏا کائڻ"
  },
  "1448": {
    "urduMeaning": "شنٹو مندر",
    "sindhiMeaning": "شنٽو مندر"
  },
  "1449": {
    "urduMeaning": "راز، خفیہ",
    "sindhiMeaning": "راز، ڳجهو"
  },
  "1450": {
    "urduMeaning": "سخت، شدید",
    "sindhiMeaning": "سخت، شديد"
  },
  "1451": {
    "urduMeaning": "کیسا، کیسا ہے",
    "sindhiMeaning": "ڪيئن"
  },
  "1452": {
    "urduMeaning": "بزرگ، بوڑھا",
    "sindhiMeaning": "ٻڍڙو، بزرگ"
  },
  "1453": {
    "urduMeaning": "تاریخ",
    "sindhiMeaning": "تاريخ"
  },
  "1454": {
    "urduMeaning": "صدی",
    "sindhiMeaning": "صدي"
  },
  "1455": {
    "urduMeaning": "تعمیر، قیام",
    "sindhiMeaning": "تعمير، اڏاوت"
  },
  "1456": {
    "urduMeaning": "اسٹیریو",
    "sindhiMeaning": "اسٽيريو"
  },
  "1457": {
    "urduMeaning": "عمارت",
    "sindhiMeaning": "عمارت"
  },
  "1458": {
    "urduMeaning": "تعمیر ہونا",
    "sindhiMeaning": "اڏجڻ، تعمير ٿيڻ"
  },
  "1459": {
    "urduMeaning": "بناوٹ، تنظیم",
    "sindhiMeaning": "بناوت، جوڙجڪ"
  },
  "1460": {
    "urduMeaning": "ڈھانچہ، ساخت",
    "sindhiMeaning": "ڍانچو، بناوت"
  },
  "1461": {
    "urduMeaning": "کانٹا، کانٹا چمچ",
    "sindhiMeaning": "ڪانٽو"
  },
  "1462": {
    "urduMeaning": "پل",
    "sindhiMeaning": "پل"
  },
  "1463": {
    "urduMeaning": "کھمبا، ستون",
    "sindhiMeaning": "ٿنڀو، ستون"
  },
  "1464": {
    "urduMeaning": "مقام، پوزیشن",
    "sindhiMeaning": "مقام، هنڌ"
  },
  "1465": {
    "urduMeaning": "طلاق",
    "sindhiMeaning": "طلاق"
  },
  "1466": {
    "urduMeaning": "پھوپھی، خالہ",
    "sindhiMeaning": "ڦڦي، ماسي"
  },
  "1467": {
    "urduMeaning": "رکنا، اسٹاپ",
    "sindhiMeaning": "رڪڻ، اسٽاپ"
  },
  "1468": {
    "urduMeaning": "بس اسٹاپ",
    "sindhiMeaning": "بس اسٽاپ"
  },
  "1469": {
    "urduMeaning": "ارد گرد، نواح",
    "sindhiMeaning": "آسپاس، پسگردائي"
  },
  "1470": {
    "urduMeaning": "پڑوسی، ساتھ والا",
    "sindhiMeaning": "پاڙيسري، ڀر وارو"
  },
  "1471": {
    "urduMeaning": "چمکیلا، جھلمل",
    "sindhiMeaning": "چمڪندڙ"
  },
  "1472": {
    "urduMeaning": "پیلا رنگ",
    "sindhiMeaning": "پيلو رنگ"
  },
  "1473": {
    "urduMeaning": "سائیڈ، پہلو",
    "sindhiMeaning": "پاسو"
  },
  "1474": {
    "urduMeaning": "افقی تحریر",
    "sindhiMeaning": "آڏو لکڻ"
  },
  "1475": {
    "urduMeaning": "فیصلہ، ججمنٹ",
    "sindhiMeaning": "فيصلو"
  },
  "1476": {
    "urduMeaning": "جی ضرور، تشریف رکھیں",
    "sindhiMeaning": "مهرباني، ضرور"
  },
  "1477": {
    "urduMeaning": "انکار کرنا",
    "sindhiMeaning": "انڪار ڪرڻ"
  },
  "1478": {
    "urduMeaning": "زیبرا کراسنگ",
    "sindhiMeaning": "رستو لتاڙڻ جي جاءِ"
  },
  "1479": {
    "urduMeaning": "بڑے پیمانے پر",
    "sindhiMeaning": "وڏي پيماني تي"
  },
  "1480": {
    "urduMeaning": "دورہ کرنا، ملنا",
    "sindhiMeaning": "زيارت ڪرڻ، اچڻ"
  },
  "1481": {
    "urduMeaning": "ہار",
    "sindhiMeaning": "هار"
  },
  "1482": {
    "urduMeaning": "ملاقات کرنا",
    "sindhiMeaning": "ملڻ، پڇڻ"
  },
  "1483": {
    "urduMeaning": "ائیر کنڈیشننگ",
    "sindhiMeaning": "ايئر ڪنڊيشننگ"
  },
  "1484": {
    "urduMeaning": "ہیٹنگ",
    "sindhiMeaning": "گرائش"
  },
  "1485": {
    "urduMeaning": "اسٹیشنری",
    "sindhiMeaning": "ليکڻ جو سامان"
  },
  "1486": {
    "urduMeaning": "پاجامہ",
    "sindhiMeaning": "پاجامو"
  },
  "1487": {
    "urduMeaning": "مختلف ممالک",
    "sindhiMeaning": "مختلف ملڪ"
  },
  "1488": {
    "urduMeaning": "سبز رنگ",
    "sindhiMeaning": "سائو رنگ"
  },
  "1489": {
    "urduMeaning": "تجارت",
    "sindhiMeaning": "تجارت"
  },
  "1490": {
    "urduMeaning": "درآمد",
    "sindhiMeaning": "درآمد"
  },
  "1491": {
    "urduMeaning": "بال پوائنٹ",
    "sindhiMeaning": "بال پين"
  },
  "1492": {
    "urduMeaning": "برآمد",
    "sindhiMeaning": "برآمد"
  },
  "1493": {
    "urduMeaning": "انگوٹھی",
    "sindhiMeaning": "واڌو، منڊي"
  },
  "1494": {
    "urduMeaning": "آنا جانا، راؤنڈ ٹرپ",
    "sindhiMeaning": "اچ وڃ"
  },
  "1495": {
    "urduMeaning": "دہرانا، ریویژن",
    "sindhiMeaning": "ورجاءُ"
  },
  "1496": {
    "urduMeaning": "تربوز",
    "sindhiMeaning": "تَرڀُز"
  },
  "1497": {
    "urduMeaning": "دہرانا",
    "sindhiMeaning": "ورجائڻ"
  },
  "1498": {
    "urduMeaning": "بیرون ملک تعلیم",
    "sindhiMeaning": "ٻاهرين ملڪ تعليم"
  },
  "1499": {
    "urduMeaning": "اسٹاپ، اسٹیشن",
    "sindhiMeaning": "بس اسٽاپ، اسٽيشن"
  },
  "1500": {
    "urduMeaning": "رجسٹرڈ ڈاک",
    "sindhiMeaning": "رجسٽرڊ ٽپال"
  },
  "1501": {
    "urduMeaning": "ادھر، وہاں",
    "sindhiMeaning": "اُتي، اُهو طرف"
  },
  "1502": {
    "urduMeaning": "حفاظت کرنا، پابندی کرنا",
    "sindhiMeaning": "حفاظت ڪرڻ، پاسداري ڪرڻ"
  },
  "1503": {
    "urduMeaning": "غیر موجودگی",
    "sindhiMeaning": "غير موجودگي"
  },
  "1504": {
    "urduMeaning": "رہائش، مکان",
    "sindhiMeaning": "رهائش"
  },
  "1505": {
    "urduMeaning": "اپنا گھر",
    "sindhiMeaning": "گھر"
  },
  "1506": {
    "urduMeaning": "سوبا نوڈلز",
    "sindhiMeaning": "سوبا نوڊلس"
  },
  "1507": {
    "urduMeaning": "آپ کا گھر",
    "sindhiMeaning": "توهان جو گھر"
  },
  "1508": {
    "urduMeaning": "جلدی جاگنا",
    "sindhiMeaning": "سوير اٿڻ"
  },
  "1509": {
    "urduMeaning": "قہیلہ، دوپہر کی نیند",
    "sindhiMeaning": "ٻن پهري جي ننڊ"
  },
  "1510": {
    "urduMeaning": "پرسکون، خاموش",
    "sindhiMeaning": "خاموش، پرسکون"
  },
  "1511": {
    "urduMeaning": "کون سا",
    "sindhiMeaning": "ڪهڙو"
  },
  "1512": {
    "urduMeaning": "فارغ وقت",
    "sindhiMeaning": "فارغ وقت"
  },
  "1513": {
    "urduMeaning": "مشغلہ",
    "sindhiMeaning": "مشغلو"
  },
  "1514": {
    "urduMeaning": "دونوں",
    "sindhiMeaning": "ٻئي"
  },
  "1515": {
    "urduMeaning": "کرنسی کی تبدیلی",
    "sindhiMeaning": "مٽاسٽا"
  },
  "1516": {
    "urduMeaning": "باسکٹ بال",
    "sindhiMeaning": "باسڪيٽ بال"
  },
  "1517": {
    "urduMeaning": "والدین",
    "sindhiMeaning": "والدين"
  },
  "1518": {
    "urduMeaning": "ایک طرف کا سفر",
    "sindhiMeaning": "هڪ طرفو سفر"
  },
  "1519": {
    "urduMeaning": "اندرونی حصہ",
    "sindhiMeaning": "اندروني پاسو"
  },
  "1520": {
    "urduMeaning": "دوسری طرف",
    "sindhiMeaning": "ٻيو پاسو"
  },
  "1521": {
    "urduMeaning": "سینڈوچ",
    "sindhiMeaning": "سينڊوچ"
  },
  "1522": {
    "urduMeaning": "بیرونی حصہ",
    "sindhiMeaning": "ٻاهريون پاسو"
  },
  "1523": {
    "urduMeaning": "بایاں طرف",
    "sindhiMeaning": "کاٻو پاسو"
  },
  "1524": {
    "urduMeaning": "دایاں طرف",
    "sindhiMeaning": "ساڄو پاسو"
  },
  "1525": {
    "urduMeaning": "پیچھے، الٹا رخ، اندرونی حصہ",
    "sindhiMeaning": "پٺيان، ٻيو پاسو، اندروني حصو"
  },
  "1526": {
    "urduMeaning": "مسکرانا، ہنسنا",
    "sindhiMeaning": "مُسڪرائڻ، مرڪڻ"
  },
  "1527": {
    "urduMeaning": "الٹنا، پلٹنا",
    "sindhiMeaning": "اونڌو ڪرڻ، اٿلائڻ"
  },
  "1528": {
    "urduMeaning": "ہفتہ وار رسالہ",
    "sindhiMeaning": "هفتيوار رسالو"
  },
  "1529": {
    "urduMeaning": "صبح کا اخبار",
    "sindhiMeaning": "صبح جو اخبار"
  },
  "1530": {
    "urduMeaning": "شام کا اخبار",
    "sindhiMeaning": "شام جو اخبار"
  },
  "1531": {
    "urduMeaning": "اون",
    "sindhiMeaning": "اُون"
  },
  "1532": {
    "urduMeaning": "تفصیلی، مکمل",
    "sindhiMeaning": "تفصيلي، مڪمل"
  },
  "1533": {
    "urduMeaning": "باریک، مفصل",
    "sindhiMeaning": "بارڪ، تفصيلي"
  },
  "1534": {
    "urduMeaning": "باریک، مفصل",
    "sindhiMeaning": "بارڪ، تفصيلي"
  },
  "1535": {
    "urduMeaning": "جمع ہونا (برف وغیرہ)",
    "sindhiMeaning": "جمع ٿيڻ (برف وغيره)"
  },
  "1536": {
    "urduMeaning": "کولڈ ڈرنک",
    "sindhiMeaning": "ڪولا (مشروب)"
  },
  "1537": {
    "urduMeaning": "ترجمہ",
    "sindhiMeaning": "ترجمو"
  },
  "1538": {
    "urduMeaning": "ترجمہ کرنا",
    "sindhiMeaning": "ترجمو ڪرڻ"
  },
  "1539": {
    "urduMeaning": "غور و فکر، جانچ",
    "sindhiMeaning": "غور ويچار، جاچ"
  },
  "1540": {
    "urduMeaning": "لگانا، رنگنا",
    "sindhiMeaning": "ملڻ، رنگڻ"
  },
  "1541": {
    "urduMeaning": "ٹوائلٹ پیپر",
    "sindhiMeaning": "ٽوائلٽ پيپر"
  },
  "1542": {
    "urduMeaning": "جڑنا، ساتھ ہونا",
    "sindhiMeaning": "لڳڻ، ساڻ هئڻ"
  },
  "1543": {
    "urduMeaning": "لگانا، شامل کرنا",
    "sindhiMeaning": "لڳائڻ، شامل ڪرڻ"
  },
  "1544": {
    "urduMeaning": "قبول کرنا",
    "sindhiMeaning": "قبول ڪرڻ"
  },
  "1545": {
    "urduMeaning": "ترتیب دینا، صاف کرنا",
    "sindhiMeaning": "ترتيب ڏيڻ، صاف ڪرڻ"
  },
  "1546": {
    "urduMeaning": "کون (مودبانہ)",
    "sindhiMeaning": "ڪير (مودباڻو)"
  },
  "1547": {
    "urduMeaning": "استقبالیہ",
    "sindhiMeaning": "استقباليا"
  },
  "1548": {
    "urduMeaning": "قریب آنا",
    "sindhiMeaning": "ويجهو اچڻ"
  },
  "1549": {
    "urduMeaning": "ترتیب میں ہونا، نمٹ جانا",
    "sindhiMeaning": "ترتيب ۾ هئڻ، نبري وڃڻ"
  },
  "1550": {
    "urduMeaning": "خیال رکھنا، توجہ دینا",
    "sindhiMeaning": "خيالي رکڻ، ڌيان ڏيڻ"
  },
  "1551": {
    "urduMeaning": "ہائیکنگ",
    "sindhiMeaning": "هاءِ ڪنگ"
  },
  "1552": {
    "urduMeaning": "چپکانا",
    "sindhiMeaning": "چنبڙائڻ، هڻڻ"
  },
  "1553": {
    "urduMeaning": "یادگاری دن، سالگرہ",
    "sindhiMeaning": "يادگاري ڏينهن، سالگره"
  },
  "1554": {
    "urduMeaning": "افسوسناک، مایوس کن",
    "sindhiMeaning": "افسوسناڪ، مايوس ڪندڙ"
  },
  "1555": {
    "urduMeaning": "مثال کے طور پر",
    "sindhiMeaning": "مثال طور"
  },
  "1556": {
    "urduMeaning": "ہیم (گوشت)",
    "sindhiMeaning": "هيم (گوشت)"
  },
  "1557": {
    "urduMeaning": "مثالی جملہ",
    "sindhiMeaning": "مثالي جملو"
  },
  "1558": {
    "urduMeaning": "مثال",
    "sindhiMeaning": "مثال"
  },
  "1559": {
    "urduMeaning": "بچ جانا، زائد ہونا",
    "sindhiMeaning": "بچڻ، وڌيڪ هئڻ"
  },
  "1560": {
    "urduMeaning": "خارج کرنا، دور کرنا",
    "sindhiMeaning": "خارج ڪرڻ، پري ڪرڻ"
  },
  "1561": {
    "urduMeaning": "بوائے فرینڈ",
    "sindhiMeaning": "بوائي فرينڊ"
  },
  "1562": {
    "urduMeaning": "تراشنا، کم کرنا",
    "sindhiMeaning": "تراشڻ، گهٽائڻ"
  },
  "1563": {
    "urduMeaning": "تاخیر",
    "sindhiMeaning": "دير ٿيڻ"
  },
  "1564": {
    "urduMeaning": "ڈھیلا",
    "sindhiMeaning": "ڍرو"
  },
  "1565": {
    "urduMeaning": "تکلیف دہ، مشکل",
    "sindhiMeaning": "تڪليفده، ڏکيو"
  },
  "1566": {
    "urduMeaning": "استری",
    "sindhiMeaning": "استري"
  },
  "1567": {
    "urduMeaning": "کڑوا",
    "sindhiMeaning": "ڪڙو"
  },
  "1568": {
    "urduMeaning": "کمزوری، مشکل کام",
    "sindhiMeaning": "ڪمزوري، ڏکيو ڪم"
  },
  "1569": {
    "urduMeaning": "پریشان ہونا",
    "sindhiMeaning": "پريشان ٿيڻ"
  },
  "1570": {
    "urduMeaning": "غریب",
    "sindhiMeaning": "غريب، غربت"
  },
  "1571": {
    "urduMeaning": "کری رائس",
    "sindhiMeaning": "ڪري رائس"
  },
  "1572": {
    "urduMeaning": "بدقسمتی، دکھ",
    "sindhiMeaning": "بدقسمتي، ڏک"
  },
  "1573": {
    "urduMeaning": "خوشی، خوش قسمتی",
    "sindhiMeaning": "خوشي، خوش قسمتي"
  },
  "1574": {
    "urduMeaning": "نمک",
    "sindhiMeaning": "لوڻ"
  },
  "1575": {
    "urduMeaning": "نمکین",
    "sindhiMeaning": "لوڻاٺو"
  },
  "1576": {
    "urduMeaning": "اے ٹی ایم کارڈ",
    "sindhiMeaning": "اي ٽي ايم ڪارڊ"
  },
  "1577": {
    "urduMeaning": "چینی",
    "sindhiMeaning": "کنڊ"
  },
  "1578": {
    "urduMeaning": "پیمانہ، وسعت",
    "sindhiMeaning": "پيمانو، دائرو"
  },
  "1579": {
    "urduMeaning": "زراعت",
    "sindhiMeaning": "زراعت"
  },
  "1580": {
    "urduMeaning": "گاڑھا، گہرا",
    "sindhiMeaning": "گهاٽو، ڳوڙهو"
  },
  "1581": {
    "urduMeaning": "بالیاں",
    "sindhiMeaning": "ڪن پُرا"
  },
  "1582": {
    "urduMeaning": "پتلا، ہلکا",
    "sindhiMeaning": "سُڪو، هلڪو"
  },
  "1583": {
    "urduMeaning": "موٹا",
    "sindhiMeaning": "ٿلهو"
  },
  "1584": {
    "urduMeaning": "موٹائی",
    "sindhiMeaning": "ٿولهه"
  },
  "1585": {
    "urduMeaning": "قریب آنا، دباؤ ڈالنا",
    "sindhiMeaning": "ويجهو اچڻ، دٻاءُ وجهڻ"
  },
  "1586": {
    "urduMeaning": "گرل فرینڈ",
    "sindhiMeaning": "گرل فرينڊ"
  },
  "1587": {
    "urduMeaning": "بڑھنا، لمبا ہونا",
    "sindhiMeaning": "وڌڻ، ڊگهو ٿيڻ"
  },
  "1588": {
    "urduMeaning": "گھر تبدیل کرنا",
    "sindhiMeaning": "گهر مٽائڻ"
  },
  "1589": {
    "urduMeaning": "پار کرنا، تجاوز کرنا",
    "sindhiMeaning": "اڪرڻ، پار ڪرڻ"
  },
  "1590": {
    "urduMeaning": "گھر کی منتقلی",
    "sindhiMeaning": "گهر جي منتقلي"
  },
  "1591": {
    "urduMeaning": "کیسیٹ ٹیپ",
    "sindhiMeaning": "ڪيسيٽ ٽيپ"
  },
  "1592": {
    "urduMeaning": "سبقت لے جانا",
    "sindhiMeaning": "اڳتي نڪرڻ"
  },
  "1593": {
    "urduMeaning": "اضافہ، چڑھاؤ",
    "sindhiMeaning": "اضافو، چڙهاوَ"
  },
  "1594": {
    "urduMeaning": "ٹکٹ گیٹ",
    "sindhiMeaning": "ٽڪيٽ گيٽ"
  },
  "1595": {
    "urduMeaning": "بدتمیزی، معذرت",
    "sindhiMeaning": "بي ادبي، معذرت"
  },
  "1596": {
    "urduMeaning": "خارش زدہ",
    "sindhiMeaning": "کتڪتي، خارش"
  },
  "1597": {
    "urduMeaning": "شکریہ، تحفہ",
    "sindhiMeaning": "شڪريو، تحفو"
  },
  "1598": {
    "urduMeaning": "معافی مانگنا",
    "sindhiMeaning": "معافي گهرڻ"
  },
  "1599": {
    "urduMeaning": "انجیکشن",
    "sindhiMeaning": "انجڪشن"
  },
  "1600": {
    "urduMeaning": "درجہ، حد",
    "sindhiMeaning": "درجو، حد"
  },
  "1601": {
    "urduMeaning": "ڈگمگانا",
    "sindhiMeaning": "هلڻ، ڏولائتو ٿيڻ"
  },
  "1602": {
    "urduMeaning": "مدعو کرنا",
    "sindhiMeaning": "دعوت ڏيڻ"
  },
  "1603": {
    "urduMeaning": "تعارف، داخلہ",
    "sindhiMeaning": "تعارف، آڻڻ"
  },
  "1604": {
    "urduMeaning": "کوشش، محنت",
    "sindhiMeaning": "ڪوشش، محنت"
  },
  "1605": {
    "urduMeaning": "غصہ کرنا، ڈانٹنا",
    "sindhiMeaning": "غصو ڪرڻ، ڇڙڻ"
  },
  "1606": {
    "urduMeaning": "جیم",
    "sindhiMeaning": "جام"
  },
  "1607": {
    "urduMeaning": "کنوارا، غیر شادی شدہ",
    "sindhiMeaning": "ڪنوارو، اڻ شادي شده"
  },
  "1608": {
    "urduMeaning": "قابض ہونا، جگہ گھیرنا",
    "sindhiMeaning": "قبضو ڪرڻ، جاءِ والارڻ"
  },
  "1609": {
    "urduMeaning": "عمل کاری، انتظام",
    "sindhiMeaning": "پروسيسنگ، انتظام"
  },
  "1610": {
    "urduMeaning": "تعارف",
    "sindhiMeaning": "تعارف"
  },
  "1611": {
    "urduMeaning": "سلیپر، چپل",
    "sindhiMeaning": "سليپر، چپل"
  },
  "1612": {
    "urduMeaning": "مدعو کرنا، بلانا",
    "sindhiMeaning": "سڏڻ، دعوت ڏيڻ"
  },
  "1613": {
    "urduMeaning": "دعوت",
    "sindhiMeaning": "دعوت"
  },
  "1614": {
    "urduMeaning": "میاں بیوی، جوڑا",
    "sindhiMeaning": "مڙس زال، جوڙو"
  },
  "1615": {
    "urduMeaning": "اندرونی حصہ، پچھلا حصہ",
    "sindhiMeaning": "اندروني حصو، پوئين پاسو"
  },
  "1616": {
    "urduMeaning": "تاش کے پتے",
    "sindhiMeaning": "تاش"
  },
  "1617": {
    "urduMeaning": "بیوی، صاحبہ",
    "sindhiMeaning": "زال، صاحبا"
  },
  "1618": {
    "urduMeaning": "سب لوگ",
    "sindhiMeaning": "سڀ ماڻهو"
  },
  "1619": {
    "urduMeaning": "آپ سب",
    "sindhiMeaning": "توهان سڀ"
  },
  "1620": {
    "urduMeaning": "کوئی",
    "sindhiMeaning": "ڪو"
  },
  "1621": {
    "urduMeaning": "ٹھیک، مناسب",
    "sindhiMeaning": "ٺيڪ، مناسب"
  },
  "1622": {
    "urduMeaning": "شہریت، قومیت",
    "sindhiMeaning": "شهريت، قوميت"
  },
  "1623": {
    "urduMeaning": "محبت",
    "sindhiMeaning": "پيار، محبت"
  },
  "1624": {
    "urduMeaning": "پیارا، خوبصورت",
    "sindhiMeaning": "پيارو، سهڻو"
  },
  "1625": {
    "urduMeaning": "محبوب، دوست",
    "sindhiMeaning": "محبوب، دوست"
  },
  "1626": {
    "urduMeaning": "رش کا وقت",
    "sindhiMeaning": "رش جو وقت"
  },
  "1627": {
    "urduMeaning": "سالگرہ",
    "sindhiMeaning": "سالگره"
  },
  "1628": {
    "urduMeaning": "چھٹی کا دن، تہوار",
    "sindhiMeaning": "موڪل جو ڏينهن، عيد"
  },
  "1629": {
    "urduMeaning": "جشن منانا، مبارکباد",
    "sindhiMeaning": "مبارڪباد، جشن ملهائڻ"
  },
  "1630": {
    "urduMeaning": "خواب",
    "sindhiMeaning": "سپنو، خواب"
  },
  "1631": {
    "urduMeaning": "کپ (پیالہ)",
    "sindhiMeaning": "ڪپ، پيالو"
  },
  "1632": {
    "urduMeaning": "رونا",
    "sindhiMeaning": "رئڻ"
  },
  "1633": {
    "urduMeaning": "آنسو",
    "sindhiMeaning": "لڙڪ"
  },
  "1634": {
    "urduMeaning": "خوش ہونا",
    "sindhiMeaning": "خوش ٿيڻ"
  },
  "1635": {
    "urduMeaning": "شرمندہ، شرمناک",
    "sindhiMeaning": "شرمنده، شرمناڪ"
  },
  "1636": {
    "urduMeaning": "سکیٹنگ",
    "sindhiMeaning": "اسڪيٽنگ"
  },
  "1637": {
    "urduMeaning": "لنچ باکس",
    "sindhiMeaning": "لنچ باڪس"
  },
  "1638": {
    "urduMeaning": "نرس",
    "sindhiMeaning": "نرس"
  },
  "1639": {
    "urduMeaning": "مریض",
    "sindhiMeaning": "مريض"
  },
  "1640": {
    "urduMeaning": "اظہار کرنا، بیان کرنا",
    "sindhiMeaning": "اظهار ڪرڻ، بيان ڪرڻ"
  },
  "1641": {
    "urduMeaning": "بہت سارا",
    "sindhiMeaning": "گهڻو، گهڻائي"
  },
  "1642": {
    "urduMeaning": "مقدمہ کرنا، شکایت کرنا",
    "sindhiMeaning": "ڪيس ڪرڻ، شڪايت ڪرڻ"
  },
  "1643": {
    "urduMeaning": "بھٹکنا، ہچکچانا، فیصلہ نہ کر پانا",
    "sindhiMeaning": "ڀٽڪڻ، هٻڪڻ، فيصلو نه ڪري سگهڻ"
  },
  "1644": {
    "urduMeaning": "تکلیف، پریشانی",
    "sindhiMeaning": "تڪليف، پريشاني"
  },
  "1645": {
    "urduMeaning": "علاقہ، خطہ",
    "sindhiMeaning": "علاقو، خطو"
  },
  "1646": {
    "urduMeaning": "پکینک",
    "sindhiMeaning": "پڪنڪ"
  },
  "1647": {
    "urduMeaning": "حکومت، اقتدار",
    "sindhiMeaning": "حڪومت، اقتدار"
  },
  "1648": {
    "urduMeaning": "تحفہ دینا",
    "sindhiMeaning": "تحفو ڏيڻ"
  },
  "1649": {
    "urduMeaning": "تحفہ",
    "sindhiMeaning": "تحفو"
  },
  "1650": {
    "urduMeaning": "دینا، پہنچانا",
    "sindhiMeaning": "ڏيڻ، پهچائڻ"
  },
  "1651": {
    "urduMeaning": "ادھر، وہاں",
    "sindhiMeaning": "اُڏي، اتي"
  },
  "1652": {
    "urduMeaning": "بچت، جمع پونجی",
    "sindhiMeaning": "بچت، جمع پونجي"
  },
  "1653": {
    "urduMeaning": "جمع کرانا، سونپنا",
    "sindhiMeaning": "جمع ڪرائڻ، حوالي ڪرڻ"
  },
  "1654": {
    "urduMeaning": "حفاظت کرنا، سنبھالنا",
    "sindhiMeaning": "سنڀالڻ، حفاظت ڪرڻ"
  },
  "1655": {
    "urduMeaning": "مہارت، فخر",
    "sindhiMeaning": "مهارت، فخر"
  },
  "1656": {
    "urduMeaning": "جوش یا گھبراہٹ میں دھڑکنا",
    "sindhiMeaning": "جوش يا پريشاني ۾ ڌڙڪڻ"
  },
  "1657": {
    "urduMeaning": "جلنا",
    "sindhiMeaning": "ٻرڻ"
  },
  "1658": {
    "urduMeaning": "جلنا، پکنا",
    "sindhiMeaning": "سڙڻ، پچڻ"
  },
  "1659": {
    "urduMeaning": "سکی یاکی (جاپانی ڈش)",
    "sindhiMeaning": "سڪياڪي"
  },
  "1660": {
    "urduMeaning": "جلانا، بھوننا، پکانا",
    "sindhiMeaning": "سارڻ، ٻرڻ، پچائڻ"
  },
  "1661": {
    "urduMeaning": "ٹھیک ٹھاک، درمیانہ",
    "sindhiMeaning": "ٺيڪ ٺاڪ، وچٿرو"
  },
  "1662": {
    "urduMeaning": "سوکھنا",
    "sindhiMeaning": "سڪڻ"
  },
  "1663": {
    "urduMeaning": "جامِ صحت، چیئرز",
    "sindhiMeaning": "جامِ صحت، چيئرس"
  },
  "1664": {
    "urduMeaning": "سکھانا",
    "sindhiMeaning": "سڪائڻ"
  },
  "1665": {
    "urduMeaning": "شنکانسن، بلٹ ٹرین",
    "sindhiMeaning": "شنڪانسن، بلٽ ٽرين"
  },
  "1666": {
    "urduMeaning": "مفلر، اسکارف",
    "sindhiMeaning": "مفلر، اسڪارف"
  },
  "1667": {
    "urduMeaning": "شاندار، بہترین",
    "sindhiMeaning": "شاندار، بهترين"
  },
  "1668": {
    "urduMeaning": "ساحل",
    "sindhiMeaning": "ساحل"
  },
  "1669": {
    "urduMeaning": "گھر، خاندان",
    "sindhiMeaning": "گهر، خاندان"
  },
  "1670": {
    "urduMeaning": "باغ، صحن",
    "sindhiMeaning": "باغ، صحن"
  },
  "1671": {
    "urduMeaning": "لوازمات، زیور",
    "sindhiMeaning": "لوازمات، زيور"
  },
  "1672": {
    "urduMeaning": "چیری کا پھول",
    "sindhiMeaning": "چيري گل"
  },
  "1673": {
    "urduMeaning": "کھلنا (پھول)",
    "sindhiMeaning": "ٻوٽڻ، گل ٿيڻ"
  },
  "1674": {
    "urduMeaning": "ہوا چلنا، بجانا (ساز)",
    "sindhiMeaning": "هوا لڳڻ، وڄائڻ"
  },
  "1675": {
    "urduMeaning": "چہل قدمی، سیر",
    "sindhiMeaning": "گهُمڻ، سير"
  },
  "1676": {
    "urduMeaning": "جمائی",
    "sindhiMeaning": "ٻنڀي"
  },
  "1677": {
    "urduMeaning": "پودا لگانا",
    "sindhiMeaning": "ٻوٽو لڳائڻ"
  },
  "1678": {
    "urduMeaning": "چھت",
    "sindhiMeaning": "ڇت"
  },
  "1679": {
    "urduMeaning": "سیاہ تختہ، بلیک بورڈ",
    "sindhiMeaning": "ڪارو تختو، بليڪ بورڊ"
  },
  "1680": {
    "urduMeaning": "نوٹس بورڈ",
    "sindhiMeaning": "نوٽيس بورڊ"
  },
  "1681": {
    "urduMeaning": "پیاسا، خشک",
    "sindhiMeaning": "اڃايل، خشڪ"
  },
  "1682": {
    "urduMeaning": "گھاس، جڑی بوٹی",
    "sindhiMeaning": "گاهه، جڙي ٻوٽي"
  },
  "1683": {
    "urduMeaning": "پتہ",
    "sindhiMeaning": "پن"
  },
  "1684": {
    "urduMeaning": "تصویری پوسٹ کارڈ",
    "sindhiMeaning": "تصويري پوسٽ ڪارڊ"
  },
  "1685": {
    "urduMeaning": "پوسٹ کارڈ",
    "sindhiMeaning": "پوسٽ ڪارڊ"
  },
  "1686": {
    "urduMeaning": "چکر آنا، کمزور",
    "sindhiMeaning": "چڪر اچڻ، ڪمزور"
  },
  "1687": {
    "urduMeaning": "سانس لینا، چوسنا",
    "sindhiMeaning": "ساھ کڻڻ، چُوسڻ"
  },
  "1688": {
    "urduMeaning": "پھیلاؤ، مقبولیت",
    "sindhiMeaning": "پھیلاءُ، مقبوليت"
  },
  "1689": {
    "urduMeaning": "معدہ",
    "sindhiMeaning": "معدو"
  },
  "1690": {
    "urduMeaning": "تھالی، پلیٹ",
    "sindhiMeaning": "ٿالهي، پليٽ"
  },
  "1691": {
    "urduMeaning": "گرانا، چھلکانا",
    "sindhiMeaning": "ڪيرائڻ، چھلڪائڻ"
  },
  "1692": {
    "urduMeaning": "خون",
    "sindhiMeaning": "رت"
  },
  "1693": {
    "urduMeaning": "مندرجات، مواد",
    "sindhiMeaning": "مواد، اندروني شيون"
  },
  "1694": {
    "urduMeaning": "پس منظر",
    "sindhiMeaning": "پس منظر"
  },
  "1695": {
    "urduMeaning": "ہڈی",
    "sindhiMeaning": "ھڏو"
  },
  "1696": {
    "urduMeaning": "دوپہر کا کھانا",
    "sindhiMeaning": "منجھند جو ماني"
  },
  "1697": {
    "urduMeaning": "پھسلنا، گرنا",
    "sindhiMeaning": "ٿڙڪڻ، پسڻ"
  },
  "1698": {
    "urduMeaning": "ٹوٹنا، مڑنا",
    "sindhiMeaning": "ٽٽڻ، وِڙڻ"
  },
  "1699": {
    "urduMeaning": "توڑنا، موڑنا",
    "sindhiMeaning": "ٽوڙڻ، وراڻڻ"
  },
  "1700": {
    "urduMeaning": "صحت مند",
    "sindhiMeaning": "صحت مند"
  },
  "1701": {
    "urduMeaning": "رسید",
    "sindhiMeaning": "رسيد"
  },
  "1702": {
    "urduMeaning": "نادر، عجیب",
    "sindhiMeaning": "نادر، عجيب"
  },
  "1703": {
    "urduMeaning": "تصویر کھینچنا",
    "sindhiMeaning": "تصوير ڪڍڻ"
  },
  "1704": {
    "urduMeaning": "دوبارہ",
    "sindhiMeaning": "ٻيهر"
  },
  "1705": {
    "urduMeaning": "اگلے سال کے بعد کا سال",
    "sindhiMeaning": "ساليانءِ (ٻئي سال)"
  },
  "1706": {
    "urduMeaning": "چاک",
    "sindhiMeaning": "چِڪ"
  },
  "1707": {
    "urduMeaning": "اگلے مہینے کے بعد کا مہینہ",
    "sindhiMeaning": "سامهون مهينو (ٻئي مهيني)"
  },
  "1708": {
    "urduMeaning": "اگلے ہفتے کے بعد کا ہفتہ",
    "sindhiMeaning": "سامهون هفتو (ٻئي هفتي)"
  },
  "1709": {
    "urduMeaning": "نشریات، براڈکاسٹنگ",
    "sindhiMeaning": "نشر، براڊڪاسٽنگ"
  },
  "1710": {
    "urduMeaning": "آلہ، سامان",
    "sindhiMeaning": "آلو، سامان"
  },
  "1711": {
    "urduMeaning": "ٹشو",
    "sindhiMeaning": "ٽشو"
  },
  "1712": {
    "urduMeaning": "کانا (جاپانی رسم الخط)",
    "sindhiMeaning": "ڪانا (جاپاني لکت)"
  },
  "1713": {
    "urduMeaning": "کانا لاحقہ",
    "sindhiMeaning": "ڪانا لاحقو"
  },
  "1714": {
    "urduMeaning": "آئینہ",
    "sindhiMeaning": "آئڻو"
  },
  "1715": {
    "urduMeaning": "غمگین ہونا",
    "sindhiMeaning": "غمگين ٿيڻ"
  },
  "1716": {
    "urduMeaning": "دستک",
    "sindhiMeaning": "در کڙڪائڻ"
  },
  "1717": {
    "urduMeaning": "سخت، مضبوط",
    "sindhiMeaning": "سخت، مضبوط"
  },
  "1718": {
    "urduMeaning": "آرٹ میوزیم",
    "sindhiMeaning": "آرٽ ميوزيم"
  },
  "1719": {
    "urduMeaning": "خوبصورت عورت",
    "sindhiMeaning": "حسين عورت"
  },
  "1720": {
    "urduMeaning": "ہیئر سیلون",
    "sindhiMeaning": "هيئر سيلون"
  },
  "1721": {
    "urduMeaning": "مناسب، نیک خواہشات",
    "sindhiMeaning": "مناسب، نيڪ خواهشون"
  },
  "1722": {
    "urduMeaning": "عجائب گھر",
    "sindhiMeaning": "عجائب گهر"
  },
  "1723": {
    "urduMeaning": "انعقاد",
    "sindhiMeaning": "انعقاد"
  },
  "1724": {
    "urduMeaning": "خصوصیت",
    "sindhiMeaning": "خصوصيت"
  },
  "1725": {
    "urduMeaning": "معاف کرنا، اجازت دینا",
    "sindhiMeaning": "معاف ڪرڻ، اجازت ڏيڻ"
  },
  "1726": {
    "urduMeaning": "خالی",
    "sindhiMeaning": "خالي"
  },
  "1727": {
    "urduMeaning": "لائسنس",
    "sindhiMeaning": "لائسنس"
  },
  "1728": {
    "urduMeaning": "استاد",
    "sindhiMeaning": "استاد"
  },
  "1729": {
    "urduMeaning": "پروفیسر",
    "sindhiMeaning": "پروفيسر"
  },
  "1730": {
    "urduMeaning": "بتانا، پہنچانا",
    "sindhiMeaning": "ٻڌائڻ، پهچائڻ"
  },
  "1731": {
    "urduMeaning": "چمکدار",
    "sindhiMeaning": "چمڪدار"
  },
  "1732": {
    "urduMeaning": "پرندہ",
    "sindhiMeaning": "پکي"
  },
  "1733": {
    "urduMeaning": "بجنا، آواز دینا",
    "sindhiMeaning": "واڄو، گهنڊ وڄڻ"
  },
  "1734": {
    "urduMeaning": "جانور کی آواز",
    "sindhiMeaning": "جانورن جي ٻولي"
  },
  "1735": {
    "urduMeaning": "آواز",
    "sindhiMeaning": "آواز"
  },
  "1736": {
    "urduMeaning": "وہاں",
    "sindhiMeaning": "اتان"
  },
  "1737": {
    "urduMeaning": "انڈا",
    "sindhiMeaning": "آنو"
  },
  "1738": {
    "urduMeaning": "کتا",
    "sindhiMeaning": "ڪتو"
  },
  "1739": {
    "urduMeaning": "گھوڑا",
    "sindhiMeaning": "گهوڙو"
  },
  "1740": {
    "urduMeaning": "پارکنگ کی جگہ",
    "sindhiMeaning": "پارڪنگ جي جاءِ"
  },
  "1741": {
    "urduMeaning": "ٹیبل ٹینس",
    "sindhiMeaning": "ٽيبل ٽينس"
  },
  "1742": {
    "urduMeaning": "شور مچانا",
    "sindhiMeaning": "شور ڪرڻ"
  },
  "1743": {
    "urduMeaning": "چبھونا، ڈنک مارنا",
    "sindhiMeaning": "چڀڻ، ڏنگڻ"
  },
  "1744": {
    "urduMeaning": "ساشیمی (کچا گوشت)",
    "sindhiMeaning": "ساشيمي (ڪچو گوشت)"
  },
  "1745": {
    "urduMeaning": "شدید، پرتشدد",
    "sindhiMeaning": "شديد، سخت"
  },
  "1746": {
    "urduMeaning": "بہت بھوکا",
    "sindhiMeaning": "تمام بکايل"
  },
  "1747": {
    "urduMeaning": "حیران ہونا",
    "sindhiMeaning": "حيران ٿيڻ"
  },
  "1748": {
    "urduMeaning": "گرنا",
    "sindhiMeaning": "ڪرڻ"
  },
  "1749": {
    "urduMeaning": "گرانا، شکست دینا",
    "sindhiMeaning": "ڪيرائڻ، شڪست ڏيڻ"
  },
  "1750": {
    "urduMeaning": "رجحان",
    "sindhiMeaning": "رجحان"
  },
  "1751": {
    "urduMeaning": "روانی سے",
    "sindhiMeaning": "روانيءَ سان"
  },
  "1752": {
    "urduMeaning": "جوڈو",
    "sindhiMeaning": "جوڊو"
  },
  "1753": {
    "urduMeaning": "نرم",
    "sindhiMeaning": "نرم"
  },
  "1754": {
    "urduMeaning": "نرم، ملائم",
    "sindhiMeaning": "نرم، ملايم"
  },
  "1755": {
    "urduMeaning": "دعویٰ، دلیل",
    "sindhiMeaning": "دعوٰي، دليل"
  },
  "1756": {
    "urduMeaning": "برسات کا کوٹ",
    "sindhiMeaning": "رين ڪوٽ"
  },
  "1757": {
    "urduMeaning": "کھینچنا",
    "sindhiMeaning": "ڇڪڻ"
  },
  "1758": {
    "urduMeaning": "اختتام پر پہنچنا",
    "sindhiMeaning": "آخر تي پهچڻ"
  },
  "1759": {
    "urduMeaning": "راستے کا اختتام",
    "sindhiMeaning": "رستي جو پڇاڙڪو حصو"
  },
  "1760": {
    "urduMeaning": "دیوار",
    "sindhiMeaning": "ڀت"
  },
  "1761": {
    "urduMeaning": "آئس کریم، آئس لولی",
    "sindhiMeaning": "آئس ڪريم"
  },
  "1762": {
    "urduMeaning": "بجانا (ساز)",
    "sindhiMeaning": "ساز وڄائڻ"
  },
  "1763": {
    "urduMeaning": "گول",
    "sindhiMeaning": "گول"
  },
  "1764": {
    "urduMeaning": "دائرہ",
    "sindhiMeaning": "ڳولائي"
  },
  "1765": {
    "urduMeaning": "حملہ، تنقید",
    "sindhiMeaning": "حملو، تنقيد"
  },
  "1766": {
    "urduMeaning": "کب تک، کس وقت",
    "sindhiMeaning": "ڪڏهن، ڪهڙي وقت"
  },
  "1767": {
    "urduMeaning": "بالکل، حتمی طور پر",
    "sindhiMeaning": "بلڪل، يقيني طور تي"
  },
  "1768": {
    "urduMeaning": "فائر بریگیڈ کی گاڑی",
    "sindhiMeaning": "فائر برگيڊ گاڏي"
  },
  "1769": {
    "urduMeaning": "ناپسند",
    "sindhiMeaning": "ناپسند"
  },
  "1770": {
    "urduMeaning": "نفرت",
    "sindhiMeaning": "نفرت"
  },
  "1771": {
    "urduMeaning": "وسکی",
    "sindhiMeaning": "وسڪي"
  },
  "1772": {
    "urduMeaning": "عام طور پر، زیادہ تر",
    "sindhiMeaning": "عام طور تي، گهڻو ڪري"
  },
  "1773": {
    "urduMeaning": "بہت سے لوگ، ہجوم",
    "sindhiMeaning": "گهڻا ماڻهو، هجوم"
  },
  "1774": {
    "urduMeaning": "شکل، ہیئت",
    "sindhiMeaning": "شڪل، بناوت"
  },
  "1775": {
    "urduMeaning": "جسمانی انداز، رویہ",
    "sindhiMeaning": "جسماني انداز، رويو"
  },
  "1776": {
    "urduMeaning": "ایئر میل",
    "sindhiMeaning": "ايئر ميل"
  },
  "1777": {
    "urduMeaning": "خوفناک",
    "sindhiMeaning": "خوفناڪ"
  },
  "1778": {
    "urduMeaning": "ڈراؤنا",
    "sindhiMeaning": "ڊڄڻو، خوفناڪ"
  },
  "1779": {
    "urduMeaning": "دھاگا",
    "sindhiMeaning": "ڌاڳو"
  },
  "1780": {
    "urduMeaning": "پوتا، نواسا",
    "sindhiMeaning": "پوٽو، نينگر"
  },
  "1781": {
    "urduMeaning": "مکینیکل پنسل",
    "sindhiMeaning": "ميڪنيڪل پينسل"
  },
  "1782": {
    "urduMeaning": "سوتی کپڑا",
    "sindhiMeaning": "سوٽي ڪپڙو"
  },
  "1783": {
    "urduMeaning": "عظیم، نامور",
    "sindhiMeaning": "عظيم، ناميارو"
  },
  "1784": {
    "urduMeaning": "ناخن، پنجہ",
    "sindhiMeaning": "ننهن، پنجو"
  },
  "1785": {
    "urduMeaning": "میز",
    "sindhiMeaning": "ميز"
  },
  "1786": {
    "urduMeaning": "سیلو ٹیپ",
    "sindhiMeaning": "سيلو ٽيپ"
  },
  "1787": {
    "urduMeaning": "طاق، شیلف",
    "sindhiMeaning": "تندور، شيلف"
  },
  "1788": {
    "urduMeaning": "کتابوں کی الماری",
    "sindhiMeaning": "ڪتابن جي الماري"
  },
  "1789": {
    "urduMeaning": "طریقہ کار، پالیسی",
    "sindhiMeaning": "طريقو، پاليسي"
  },
  "1790": {
    "urduMeaning": "مچھلی پکڑنا",
    "sindhiMeaning": "مڇي مارڻ"
  },
  "1791": {
    "urduMeaning": "جلنا",
    "sindhiMeaning": "سڙڻ"
  },
  "1792": {
    "urduMeaning": "باقی پیسے، ریزگاری",
    "sindhiMeaning": "ٻيا پيسا، ريزگاري"
  },
  "1793": {
    "urduMeaning": "چابی، تالا",
    "sindhiMeaning": "ڪنجي، تالو"
  },
  "1794": {
    "urduMeaning": "دیگچی، برتن",
    "sindhiMeaning": "ديڳڙي، ٿانو"
  },
  "1795": {
    "urduMeaning": "سوشی",
    "sindhiMeaning": "سوشي"
  },
  "1796": {
    "urduMeaning": "آئس کافی",
    "sindhiMeaning": "آئس ڪافي"
  },
  "1797": {
    "urduMeaning": "چور",
    "sindhiMeaning": "چور"
  },
  "1798": {
    "urduMeaning": "گرم پانی، غسل",
    "sindhiMeaning": "گرم پاڻي، غسل"
  },
  "1799": {
    "urduMeaning": "ابلنا، جوش میں آنا",
    "sindhiMeaning": "اوٻرڻ، جوش ۾ اچڻ"
  },
  "1800": {
    "urduMeaning": "ابالنا، گرم کرنا",
    "sindhiMeaning": "اوٻارڻ، گرم ڪرڻ"
  },
  "1801": {
    "urduMeaning": "اس طرف، ادھر",
    "sindhiMeaning": "ان پاسي، پري"
  },
  "1802": {
    "urduMeaning": "واشنگ مشین",
    "sindhiMeaning": "واشنگ مشين"
  },
  "1803": {
    "urduMeaning": "دھلائی",
    "sindhiMeaning": "ڌوئڻ"
  },
  "1804": {
    "urduMeaning": "گیلا ہونا",
    "sindhiMeaning": "اُلي ٿيڻ"
  },
  "1805": {
    "urduMeaning": "کافی شاپ",
    "sindhiMeaning": "ڪافي شاپ"
  },
  "1806": {
    "urduMeaning": "اتنا زیادہ",
    "sindhiMeaning": "ايترو گهڻو"
  },
  "1807": {
    "urduMeaning": "سستی کرنا، غفلت برتنا",
    "sindhiMeaning": "سستي ڪرڻ، غفلت ڪرڻ"
  },
  "1808": {
    "urduMeaning": "پوری کوشش سے",
    "sindhiMeaning": "پوري ڪوشش سان"
  },
  "1809": {
    "urduMeaning": "وقفہ، آرام",
    "sindhiMeaning": "وقفو، آرام"
  },
  "1810": {
    "urduMeaning": "چھت",
    "sindhiMeaning": "ڇت"
  },
  "1811": {
    "urduMeaning": "شرارت",
    "sindhiMeaning": "شرارت"
  },
  "1812": {
    "urduMeaning": "ناٹو (خمیر شدہ سویا بین)",
    "sindhiMeaning": "ناٽو (کمر ٿيل سويابين)"
  },
  "1813": {
    "urduMeaning": "میک اپ کرنا",
    "sindhiMeaning": "مڃڻ، سينگار ڪرڻ"
  },
  "1814": {
    "urduMeaning": "کھیت، باغیچہ",
    "sindhiMeaning": "کيڙ، ٻارِي"
  },
  "1815": {
    "urduMeaning": "پکانا (چاول وغیرہ)",
    "sindhiMeaning": "پچائڻ"
  },
  "1816": {
    "urduMeaning": "ویٹریس",
    "sindhiMeaning": "ويٽريس"
  },
  "1817": {
    "urduMeaning": "اپنا کھانا خود پکانا",
    "sindhiMeaning": "پنهنجو کاڌو پاڻ پچائڻ"
  },
  "1818": {
    "urduMeaning": "راکھ دانی",
    "sindhiMeaning": "راھ داني"
  },
  "1819": {
    "urduMeaning": "راکھ",
    "sindhiMeaning": "راھ"
  },
  "1820": {
    "urduMeaning": "سرمئی رنگ",
    "sindhiMeaning": "سرمائي رنگ"
  },
  "1821": {
    "urduMeaning": "آنٹی، خالہ، پھوپھی",
    "sindhiMeaning": "آنٽي، ماسي، ڦڦي"
  },
  "1822": {
    "urduMeaning": "عیسوی سال",
    "sindhiMeaning": "عيسوي سال"
  },
  "1823": {
    "urduMeaning": "بال، اون",
    "sindhiMeaning": "وار، اُن"
  },
  "1824": {
    "urduMeaning": "سر کے بال",
    "sindhiMeaning": "وار"
  },
  "1825": {
    "urduMeaning": "زبان",
    "sindhiMeaning": "ٻولي"
  },
  "1826": {
    "urduMeaning": "کنگھی",
    "sindhiMeaning": "ڪنگهي"
  },
  "1827": {
    "urduMeaning": "بدبودار",
    "sindhiMeaning": "ٻوساٽيل، بدبودار"
  },
  "1828": {
    "urduMeaning": "بو، مہک",
    "sindhiMeaning": "واس، ٻاس"
  },
  "1829": {
    "urduMeaning": "موجود ہونا",
    "sindhiMeaning": "موجود هئڻ"
  },
  "1830": {
    "urduMeaning": "پہننا (جوتیاں، پتلون)",
    "sindhiMeaning": "پائڻ (جوتا، پتلون)"
  },
  "1831": {
    "urduMeaning": "ڈرائی کلیننگ",
    "sindhiMeaning": "ڪليننگ، ڌوٻي"
  },
  "1832": {
    "urduMeaning": "دروازہ",
    "sindhiMeaning": "دروازو"
  },
  "1833": {
    "urduMeaning": "پنکھا",
    "sindhiMeaning": "پنکو"
  },
  "1834": {
    "urduMeaning": "سور",
    "sindhiMeaning": "سُور"
  },
  "1835": {
    "urduMeaning": "سور کا گوشت",
    "sindhiMeaning": "سُور جو گوشت"
  },
  "1836": {
    "urduMeaning": "دعوت، ضیافت",
    "sindhiMeaning": "دعوت، ضيافت"
  },
  "1837": {
    "urduMeaning": "مرغی",
    "sindhiMeaning": "ڪڪڙ"
  },
  "1838": {
    "urduMeaning": "کلائی والی گھڑی",
    "sindhiMeaning": "ڪلا جي گھڙي"
  },
  "1839": {
    "urduMeaning": "مٹھائی، اسنیکس",
    "sindhiMeaning": "مٺائي، سواد"
  },
  "1840": {
    "urduMeaning": "جھک کر سلام کرنا",
    "sindhiMeaning": "جهڪي سلام ڪرڻ"
  },
  "1841": {
    "urduMeaning": "دعوت دینا، کھانا کھلانا",
    "sindhiMeaning": "دعوت ڏيڻ، کارائڻ"
  },
  "1842": {
    "urduMeaning": "دیر سے اٹھنا",
    "sindhiMeaning": "دير سان اٿڻ"
  },
  "1843": {
    "urduMeaning": "جھنڈا",
    "sindhiMeaning": "جهنڊو"
  },
  "1844": {
    "urduMeaning": "پنسل",
    "sindhiMeaning": "پينسل"
  },
  "1845": {
    "urduMeaning": "فاؤنٹین پین، روشنائی والا قلم",
    "sindhiMeaning": "فائونٽين پين، مس وارو قلم"
  },
  "1846": {
    "urduMeaning": "گرنا، بہہ جانا",
    "sindhiMeaning": "ڪِرڻ، وهي وڃڻ"
  },
  "1847": {
    "urduMeaning": "ڈبہ، صندوق",
    "sindhiMeaning": "ٻڪس، دٻو"
  },
  "1848": {
    "urduMeaning": "کتابوں کا الماری/بکس",
    "sindhiMeaning": "ڪتابن جي الماري"
  },
  "1849": {
    "urduMeaning": "دستانے",
    "sindhiMeaning": "دستانا"
  },
  "1850": {
    "urduMeaning": "تھیلا، بستہ",
    "sindhiMeaning": "ٿيلهو، ٻوري"
  },
  "1851": {
    "urduMeaning": "اتنا زیادہ، ایسا",
    "sindhiMeaning": "اهڙو، ايترو سارو"
  },
  "1852": {
    "urduMeaning": "بٹوا، پرس",
    "sindhiMeaning": "پرس، ٻٽئون"
  },
  "1853": {
    "urduMeaning": "کمبل",
    "sindhiMeaning": "ڪمبل"
  },
  "1854": {
    "urduMeaning": "بستر، لحاف",
    "sindhiMeaning": "بسترو، رلي"
  },
  "1855": {
    "urduMeaning": "پارشل، پارسل",
    "sindhiMeaning": "پارسل، ٿلهو"
  },
  "1856": {
    "urduMeaning": "موسلا دھار بارش",
    "sindhiMeaning": "زوردار برسات جو آواز"
  },
  "1857": {
    "urduMeaning": "لپیٹنا، بند کرنا",
    "sindhiMeaning": "ويڙهڻ، ٻڌڻ"
  },
  "1858": {
    "urduMeaning": "سجانا، نمائش کرنا",
    "sindhiMeaning": "سينگارڻ، سينگار ڪرڻ"
  },
  "1859": {
    "urduMeaning": "ڈائری، نوٹ بک",
    "sindhiMeaning": "ڊائري، نوٽ بڪ"
  },
  "1860": {
    "urduMeaning": "ٹیلی فون بک، فون ڈائریکٹری",
    "sindhiMeaning": "ٽيليفون ڪتاب، فون جي ڊائريڪٽري"
  },
  "1861": {
    "urduMeaning": "آلو",
    "sindhiMeaning": "آلو"
  },
  "1862": {
    "urduMeaning": "دودھ",
    "sindhiMeaning": "کير"
  },
  "1863": {
    "urduMeaning": "داخلی دروازہ، صدر دروازہ",
    "sindhiMeaning": "داخلی دروازو، ٻاهرئين در"
  },
  "1864": {
    "urduMeaning": "عینک",
    "sindhiMeaning": "عینک"
  },
  "1865": {
    "urduMeaning": "نیند آلود",
    "sindhiMeaning": "ننڊاس"
  },
  "1866": {
    "urduMeaning": "صوفہ",
    "sindhiMeaning": "صوفو"
  },
  "1867": {
    "urduMeaning": "سونا",
    "sindhiMeaning": "سمهڻ"
  },
  "1868": {
    "urduMeaning": "لفافہ",
    "sindhiMeaning": "لفافو"
  },
  "1869": {
    "urduMeaning": "باہر نکلنا، روانہ ہونا",
    "sindhiMeaning": "ٻاهر وڃڻ، روانو ٿيڻ"
  },
  "1870": {
    "urduMeaning": "لٹکنا، وقت لگنا",
    "sindhiMeaning": "لٽڪڻ، وقت لڳڻ"
  },
  "1871": {
    "urduMeaning": "تمباکو، سگریٹ",
    "sindhiMeaning": "تمباکو، سگريٽ"
  },
  "1872": {
    "urduMeaning": "ضرب (ریاضی)",
    "sindhiMeaning": "ضرب"
  },
  "1873": {
    "urduMeaning": "تالیاں بجانا",
    "sindhiMeaning": "تاڙيون وڄائڻ"
  },
  "1874": {
    "urduMeaning": "صفائی",
    "sindhiMeaning": "صفائي"
  },
  "1875": {
    "urduMeaning": "جھاڑو دینا",
    "sindhiMeaning": "ٻُوهڻ، جھاڙو ڏيڻ"
  },
  "1876": {
    "urduMeaning": "بالکل، عین",
    "sindhiMeaning": "بالڪل، بلڪل درست"
  },
  "1877": {
    "urduMeaning": "ویکیوم کلینر",
    "sindhiMeaning": "ويڪيوم ڪلينر"
  },
  "1878": {
    "urduMeaning": "پکڑنا، مٹھی میں لینا",
    "sindhiMeaning": "پڪڙڻ، مٺ ۾ وٺڻ"
  },
  "1879": {
    "urduMeaning": "مصافحہ، ہاتھ ملانا",
    "sindhiMeaning": "هٿ ملائڻ"
  },
  "1880": {
    "urduMeaning": "استقبال کرنا، لینے جانا",
    "sindhiMeaning": "استقبال ڪرڻ، آجيان ڪرڻ"
  },
  "1881": {
    "urduMeaning": "تھوڑا، ذرا",
    "sindhiMeaning": "ٿورو، ذرا"
  },
  "1882": {
    "urduMeaning": "پولیس والا",
    "sindhiMeaning": "پوليس وارو"
  },
  "1883": {
    "urduMeaning": "کتنے (تعداد)",
    "sindhiMeaning": "ڪيترا"
  },
  "1884": {
    "urduMeaning": "کتنی قیمت",
    "sindhiMeaning": "ڪيتري قيمت"
  },
  "1885": {
    "urduMeaning": "مذاق",
    "sindhiMeaning": "مذاق"
  },
  "1886": {
    "urduMeaning": "آن ہونا، لگنا",
    "sindhiMeaning": "آن ٿيڻ، لڳڻ"
  },
  "1887": {
    "urduMeaning": "سوراخ",
    "sindhiMeaning": "سوراخ"
  },
  "1888": {
    "urduMeaning": "اکیلا، اداس",
    "sindhiMeaning": "اڪيلو، اداس"
  },
  "1889": {
    "urduMeaning": "شائستہ، محتاط",
    "sindhiMeaning": "شائسته، مؤدب"
  },
  "1890": {
    "urduMeaning": "قابلِ رحم، بیچارہ",
    "sindhiMeaning": "رحم جوڳو، ويچارو"
  },
  "1891": {
    "urduMeaning": "ٹمپورا (جاپانی تلی ہوئی ڈش)",
    "sindhiMeaning": "ٽيمپورا"
  },
  "1892": {
    "urduMeaning": "چوٹ، زخم",
    "sindhiMeaning": "چوٽ، زخم"
  },
  "1893": {
    "urduMeaning": "صبر، برداشت",
    "sindhiMeaning": "صبر، برداشت"
  },
  "1894": {
    "urduMeaning": "کنڈرگارٹن، نرسری اسکول",
    "sindhiMeaning": "ڪنڊرگارٽن"
  },
  "1895": {
    "urduMeaning": "چھپ جانا",
    "sindhiMeaning": "لڪڻ"
  },
  "1896": {
    "urduMeaning": "دستک، ہلکی ٹھک ٹھک",
    "sindhiMeaning": "ٽيپ ٽيپ (آواز)"
  },
  "1897": {
    "urduMeaning": "سایہ",
    "sindhiMeaning": "ڇانو"
  },
  "1898": {
    "urduMeaning": "کافی حد تک، بہت",
    "sindhiMeaning": "ڪافي حد تائين، گهڻو"
  },
  "1899": {
    "urduMeaning": "کوشش کرنا، ثابت قدم رہنا",
    "sindhiMeaning": "ڪوشش ڪرڻ، ثابت قدم رهڻ"
  },
  "1900": {
    "urduMeaning": "وقت، زمانہ",
    "sindhiMeaning": "وقت، زمانو"
  },
  "1901": {
    "urduMeaning": "گاجر",
    "sindhiMeaning": "گاجر"
  },
  "1902": {
    "urduMeaning": "ان دنوں، حال ہی میں",
    "sindhiMeaning": "اڄ ڪلهه، تازو"
  },
  "1903": {
    "urduMeaning": "فائر اسٹیشن",
    "sindhiMeaning": "فائر اسٽيشن"
  },
  "1904": {
    "urduMeaning": "دریافت کرنا، پوچھنا",
    "sindhiMeaning": "پڇڻ، ڳولڻ"
  },
  "1905": {
    "urduMeaning": "ڈبے میں بند خوراک",
    "sindhiMeaning": "ڊبي ۾ بند خوراڪ"
  },
  "1906": {
    "urduMeaning": "نیم گرم",
    "sindhiMeaning": "نيم گرم"
  },
  "1907": {
    "urduMeaning": "ڈبہ، ٹین",
    "sindhiMeaning": "ڊٻو، ٽين"
  },
  "1908": {
    "urduMeaning": "سڑنا، خراب ہونا",
    "sindhiMeaning": "سڙڻ، خراب ٿيڻ"
  },
  "1909": {
    "urduMeaning": "توفو (سویا بین پنیر)",
    "sindhiMeaning": "توفو"
  },
  "1910": {
    "urduMeaning": "فرش",
    "sindhiMeaning": "فرش"
  },
  "1911": {
    "urduMeaning": "فیصد",
    "sindhiMeaning": "سيڪڙو"
  },
  "1912": {
    "urduMeaning": "حجام",
    "sindhiMeaning": "حجام"
  },
  "1913": {
    "urduMeaning": "تاتامی (چٹائی)",
    "sindhiMeaning": "تاتامي (چٽائي)"
  },
  "1914": {
    "urduMeaning": "تہہ کرنا",
    "sindhiMeaning": "تَهه ڪرڻ"
  },
  "1915": {
    "urduMeaning": "سکھانا، ہوا لگانا",
    "sindhiMeaning": "سڪائڻ، هوا لڳائڻ"
  },
  "1916": {
    "urduMeaning": "گھٹنا",
    "sindhiMeaning": "गुडو"
  },
  "1917": {
    "urduMeaning": "ٹوپی",
    "sindhiMeaning": "ٽوپي"
  },
  "1918": {
    "urduMeaning": "ضرور، ہر حال میں",
    "sindhiMeaning": "ضرور، هر حال ۾"
  },
  "1919": {
    "urduMeaning": "ادب والی زبان",
    "sindhiMeaning": "ادبي ٻولي، عزت واري ٻولي"
  },
  "1920": {
    "urduMeaning": "عزت، احترام",
    "sindhiMeaning": "عزت، احترام"
  },
  "1921": {
    "urduMeaning": "کہنی",
    "sindhiMeaning": "کُهڻ"
  },
  "1922": {
    "urduMeaning": "بچھانا",
    "sindhiMeaning": "وڇائڻ"
  },
  "1923": {
    "urduMeaning": "بجلی، کڑک",
    "sindhiMeaning": "بجلي، ڪڙڪ"
  },
  "1924": {
    "urduMeaning": "صفر",
    "sindhiMeaning": "صفر"
  },
  "1925": {
    "urduMeaning": "سنبھال کر رکھنا",
    "sindhiMeaning": "سنڀالي رکڻ"
  },
  "1926": {
    "urduMeaning": "ڈوری، تسمہ",
    "sindhiMeaning": "ڊوري، تڇو"
  },
  "1927": {
    "urduMeaning": "ناچنا",
    "sindhiMeaning": "نچڻ"
  },
  "1928": {
    "urduMeaning": "رقص، ناچ",
    "sindhiMeaning": "رقص، ناچ"
  },
  "1929": {
    "urduMeaning": "پاؤں رکھنا، روندنا",
    "sindhiMeaning": "پير رکڻ، مٿان اچڻ"
  },
  "1930": {
    "urduMeaning": "ریلوے کراسنگ",
    "sindhiMeaning": "ريلوي ڪراسنگ"
  },
  "1931": {
    "urduMeaning": "بکھیرنا، بیج بونا",
    "sindhiMeaning": "ڇٽڻ، ٻج پوکڻ"
  },
  "1932": {
    "urduMeaning": "ٹھوکر مارنا",
    "sindhiMeaning": "ٺوڪر هڻڻ"
  },
  "1933": {
    "urduMeaning": "ڈائننگ ہال، ریستوران",
    "sindhiMeaning": "کاڌي جو ڪمرو، ريسٽورنٽ"
  },
  "1934": {
    "urduMeaning": "بلی",
    "sindhiMeaning": "ٻلي"
  },
  "1935": {
    "urduMeaning": "تحریر، مضمون",
    "sindhiMeaning": "تحرير، مضمون"
  },
  "1936": {
    "urduMeaning": "کیتلی",
    "sindhiMeaning": "ڪيتلي"
  },
  "1937": {
    "urduMeaning": "مضبوط، تندرست",
    "sindhiMeaning": "مضبوط، سگهارو"
  },
  "1938": {
    "urduMeaning": "دوبارہ، مزید، یا",
    "sindhiMeaning": "ٻيهر، وري، يا"
  },
  "1939": {
    "urduMeaning": "دادا، نانا",
    "sindhiMeaning": "ڏاڏو، نانو"
  },
  "1940": {
    "urduMeaning": "دادی، نانی",
    "sindhiMeaning": "ڏاڏي، ناني"
  },
  "1941": {
    "urduMeaning": "خوش آمدید",
    "sindhiMeaning": "خوش آمديد"
  },
  "1942": {
    "urduMeaning": "دادا، نانا",
    "sindhiMeaning": "ڏاڏو، نانو"
  },
  "1943": {
    "urduMeaning": "دادی، نانی",
    "sindhiMeaning": "ڏاڏي، ناني"
  },
  "1944": {
    "urduMeaning": "رکاوٹ، خلل",
    "sindhiMeaning": "روڪ، خلل"
  },
  "1945": {
    "urduMeaning": "نزلہ زکام کی دوا",
    "sindhiMeaning": "نزلن جي دوا"
  },
  "1946": {
    "urduMeaning": "ویٹر",
    "sindhiMeaning": "ويٽر"
  },
  "1947": {
    "urduMeaning": "عوامی حمام",
    "sindhiMeaning": "عوامي غسل خانو"
  },
  "1948": {
    "urduMeaning": "غسل",
    "sindhiMeaning": "غسل"
  },
  "1949": {
    "urduMeaning": "شووا عہد",
    "sindhiMeaning": "شووا دؤر"
  },
  "1950": {
    "urduMeaning": "جامنی",
    "sindhiMeaning": "جامڻو"
  },
  "1951": {
    "urduMeaning": "اتنا، اس طرح",
    "sindhiMeaning": "اترو، ان طرح"
  },
  "1952": {
    "urduMeaning": "کالی چائے",
    "sindhiMeaning": "ڪاري چانهه"
  },
  "1953": {
    "urduMeaning": "برسات کا موسم",
    "sindhiMeaning": "برسات جي مند"
  },
  "1954": {
    "urduMeaning": "آڑو",
    "sindhiMeaning": "آڙو"
  },
  "1955": {
    "urduMeaning": "سامنا ہونا",
    "sindhiMeaning": "سامهون اچڻ"
  },
  "1956": {
    "urduMeaning": "تکیہ",
    "sindhiMeaning": "تڪيو"
  },
  "1957": {
    "urduMeaning": "جھوٹ",
    "sindhiMeaning": "ڪوڙ"
  },
  "1958": {
    "urduMeaning": "احتیاط، ہچکچاہٹ",
    "sindhiMeaning": "احتياط، هٻڪ"
  },
  "1959": {
    "urduMeaning": "ڈانٹنا، سرزنش کرنا",
    "sindhiMeaning": "مترڪڻ، ڇنڻ"
  },
  "1960": {
    "urduMeaning": "چھتری",
    "sindhiMeaning": "ڇٽي"
  },
  "1961": {
    "urduMeaning": "نوجوان خاتون، آپ کی بیٹی",
    "sindhiMeaning": "نوجوان عورت، توهان جي ڌيءُ"
  },
  "1962": {
    "urduMeaning": "نئے سال کا کارڈ",
    "sindhiMeaning": "نئين سال جو ڪارڊ"
  },
  "1963": {
    "urduMeaning": "پررونق، جاندار",
    "sindhiMeaning": "ڀرپور، رونق وارو"
  },
  "1964": {
    "urduMeaning": "مچھر",
    "sindhiMeaning": "مڇر"
  },
  "1965": {
    "urduMeaning": "صاف کرنا، خشک کرنا",
    "sindhiMeaning": "اگھڻ، سڪائڻ"
  },
  "1966": {
    "urduMeaning": "سلام، سلام کرنا",
    "sindhiMeaning": "سلام، سلام ڪرڻ"
  },
  "1967": {
    "urduMeaning": "ساتھ جانا",
    "sindhiMeaning": "گڏ وڃڻ"
  },
  "1968": {
    "urduMeaning": "لپیٹنا، رول کرنا",
    "sindhiMeaning": "ويڙهڻ، رول ڪرڻ"
  },
  "1969": {
    "urduMeaning": "جوتے",
    "sindhiMeaning": "جوتيون"
  },
  "1970": {
    "urduMeaning": "جرابیں",
    "sindhiMeaning": "موزا"
  },
  "1971": {
    "urduMeaning": "چمکا نا، پالش کرنا",
    "sindhiMeaning": "چمڪائڻ، پالش ڪرڻ"
  },
  "1972": {
    "urduMeaning": "ٹوتھ پیسٹ، دانت صاف کرنا",
    "sindhiMeaning": "ٽوٿ پيسٽ، ڏند اگھڻ"
  },
  "1973": {
    "urduMeaning": "راہداری",
    "sindhiMeaning": "راهداري"
  },
  "1974": {
    "urduMeaning": "بوتل",
    "sindhiMeaning": "بوتل"
  },
  "1975": {
    "urduMeaning": "تعریف کرنا",
    "sindhiMeaning": "ساراهڻ"
  },
  "1976": {
    "urduMeaning": "نئے سال کا پہلا دن",
    "sindhiMeaning": "نئين سال جو پهريون ڏينهن"
  },
  "1977": {
    "urduMeaning": "آستین",
    "sindhiMeaning": "ٻانھ"
  },
  "1978": {
    "urduMeaning": "لمبی آستین",
    "sindhiMeaning": "ڊگهي ٻانھ"
  },
  "1979": {
    "urduMeaning": "چھوٹی آستین",
    "sindhiMeaning": "ننڍي ٻانھ"
  },
  "1980": {
    "urduMeaning": "احمق، بکواس",
    "sindhiMeaning": "بيوقوف، فضول"
  },
  "1981": {
    "urduMeaning": "شاندار، زبردست",
    "sindhiMeaning": "شاندار، زبردست"
  },
  "1982": {
    "urduMeaning": "منڈنا",
    "sindhiMeaning": "ڇيلڻ"
  },
  "1983": {
    "urduMeaning": "لڑائی، جھگڑا",
    "sindhiMeaning": "لڙائي، جھڳڙو"
  },
  "1984": {
    "urduMeaning": "تھپتھپانا، مارنا",
    "sindhiMeaning": "ٺوڪڻ، مارڻ"
  },
  "1985": {
    "urduMeaning": "کاٹنا، چبانا",
    "sindhiMeaning": "چڪ هڻڻ، چٻائڻ"
  },
  "1986": {
    "urduMeaning": "مسو سوپ",
    "sindhiMeaning": "ميسو سوپ"
  },
  "1987": {
    "urduMeaning": "بھتیجی، بھانجی",
    "sindhiMeaning": "ڀائتي، ڀاڻيجي"
  },
  "1988": {
    "urduMeaning": "اسٹرا بیری",
    "sindhiMeaning": "اسٽرابيري"
  },
  "1989": {
    "urduMeaning": "بینگن",
    "sindhiMeaning": "واڱڻ"
  },
  "1990": {
    "urduMeaning": "ملنا",
    "sindhiMeaning": "ملڻ"
  },
  "1991": {
    "urduMeaning": "کرسی",
    "sindhiMeaning": "ڪرسي"
  },
  "1992": {
    "urduMeaning": "وزن گھٹنا، پتلا ہونا",
    "sindhiMeaning": "وزن گهٽائڻ، سنهڙو ٿيڻ"
  },
  "1993": {
    "urduMeaning": "چاپ اسٹکس",
    "sindhiMeaning": "چاپ اسٽڪس"
  },
  "1994": {
    "urduMeaning": "گوند، کلپ",
    "sindhiMeaning": "ڳنڌڻ، کلپ"
  },
  "1995": {
    "urduMeaning": "سویا ساس",
    "sindhiMeaning": "سويا ساس"
  },
  "1996": {
    "urduMeaning": "قینچی",
    "sindhiMeaning": "ڪاتري"
  },
  "1997": {
    "urduMeaning": "بیگ، بست",
    "sindhiMeaning": "بئگ، ٿيلهو"
  },
  "1998": {
    "urduMeaning": "جبڑا، ٹھوڑی",
    "sindhiMeaning": "جبڙو، ٿوڏي"
  },
  "1999": {
    "urduMeaning": "کافی، ٹافی",
    "sindhiMeaning": "مٺائي، ڪينڊي"
  },
  "2000": {
    "urduMeaning": "صابن",
    "sindhiMeaning": "صاپڻ"
  },
  "2001": {
    "urduMeaning": "فرق",
    "sindhiMeaning": "فرق"
  },
  "2002": {
    "urduMeaning": "کھونا",
    "sindhiMeaning": "گم ڪرڻ"
  },
  "2003": {
    "urduMeaning": "الگ ہونا، نکل جانا",
    "sindhiMeaning": "الڳ ٿيڻ، نڪري وڃڻ"
  },
  "2004": {
    "urduMeaning": "ناپنا",
    "sindhiMeaning": "ماپڻ"
  },
  "2005": {
    "urduMeaning": "شامل کرنا",
    "sindhiMeaning": "شامل ڪرڻ"
  },
  "2006": {
    "urduMeaning": "مشتمل ہونا، شامل ہونا",
    "sindhiMeaning": "مشتمل هجڻ، شامل هجڻ"
  },
  "2007": {
    "urduMeaning": "حاصل کرنا، لینا",
    "sindhiMeaning": "حاصل ڪرڻ، وٺڻ"
  }
};

export const EMBEDDED_KANJI: Record<string, KanjiDetails> = {
  "一": {
    "kanji": "一",
    "onyomi": "イチ, イツ",
    "kunyomi": "ひと, ひと・つ",
    "englishMeaning": "one",
    "urduMeaning": "ایک",
    "sindhiMeaning": "هڪ"
  },
  "二": {
    "kanji": "二",
    "onyomi": "ニ, ジ",
    "kunyomi": "ふた, ふた・つ",
    "englishMeaning": "two",
    "urduMeaning": "دو",
    "sindhiMeaning": "ٻه"
  },
  "三": {
    "kanji": "三",
    "onyomi": "サン",
    "kunyomi": "み, みっ・つ",
    "englishMeaning": "three",
    "urduMeaning": "تین",
    "sindhiMeaning": "ٽي"
  },
  "四": {
    "kanji": "四",
    "onyomi": "シ",
    "kunyomi": "よ, よっ・つ, よん",
    "englishMeaning": "four",
    "urduMeaning": "چار",
    "sindhiMeaning": "چار"
  },
  "五": {
    "kanji": "五",
    "onyomi": "ゴ",
    "kunyomi": "いつ, いつ・つ",
    "englishMeaning": "five",
    "urduMeaning": "پانچ",
    "sindhiMeaning": "پنج"
  },
  "六": {
    "kanji": "六",
    "onyomi": "ロク",
    "kunyomi": "む, むっ・つ",
    "englishMeaning": "six",
    "urduMeaning": "چھ",
    "sindhiMeaning": "ڇھ"
  },
  "七": {
    "kanji": "七",
    "onyomi": "シチ",
    "kunyomi": "なな, なな・つ",
    "englishMeaning": "seven",
    "urduMeaning": "سات",
    "sindhiMeaning": "ست"
  },
  "八": {
    "kanji": "八",
    "onyomi": "ハチ",
    "kunyomi": "や, やっ・つ",
    "englishMeaning": "eight",
    "urduMeaning": "آٹھ",
    "sindhiMeaning": "اٺ"
  },
  "九": {
    "kanji": "九",
    "onyomi": "キュウ, ク",
    "kunyomi": "ここの, ここの・つ",
    "englishMeaning": "nine",
    "urduMeaning": "نو",
    "sindhiMeaning": "نو"
  },
  "十": {
    "kanji": "十",
    "onyomi": "ジュウ",
    "kunyomi": "とお",
    "englishMeaning": "ten",
    "urduMeaning": "دس",
    "sindhiMeaning": "ڏھ"
  },
  "百": {
    "kanji": "百",
    "onyomi": "ヒャク",
    "kunyomi": "—",
    "englishMeaning": "hundred",
    "urduMeaning": "سو",
    "sindhiMeaning": "سئو"
  },
  "千": {
    "kanji": "千",
    "onyomi": "セン",
    "kunyomi": "ち",
    "englishMeaning": "thousand",
    "urduMeaning": "ہزار",
    "sindhiMeaning": "هزار"
  },
  "万": {
    "kanji": "万",
    "onyomi": "マン, バン",
    "kunyomi": "—",
    "englishMeaning": "ten thousand",
    "urduMeaning": "دس ہزار",
    "sindhiMeaning": "ڏھ هزار"
  },
  "円": {
    "kanji": "円",
    "onyomi": "エン",
    "kunyomi": "まる",
    "englishMeaning": "yen/circle",
    "urduMeaning": "ین (جاپانی کرنسی)",
    "sindhiMeaning": "ين (جاپاني ڪرنسي)"
  },
  "時": {
    "kanji": "時",
    "onyomi": "ジ",
    "kunyomi": "とき",
    "englishMeaning": "time, hour",
    "urduMeaning": "وقت، گھنٹہ",
    "sindhiMeaning": "وقت، ڪلاڪ"
  },
  "日": {
    "kanji": "日",
    "onyomi": "ニチ, ジツ",
    "kunyomi": "ひ, —び, —か",
    "englishMeaning": "day, sun",
    "urduMeaning": "دن، سورج",
    "sindhiMeaning": "ڏينهن، سج"
  },
  "月": {
    "kanji": "月",
    "onyomi": "ゲツ, ガツ",
    "kunyomi": "つき",
    "englishMeaning": "moon, month",
    "urduMeaning": "چاند، مہینہ",
    "sindhiMeaning": "چنڊ، مهينو"
  },
  "水": {
    "kanji": "水",
    "onyomi": "スイ",
    "kunyomi": "みず",
    "englishMeaning": "water",
    "urduMeaning": "پانی",
    "sindhiMeaning": "پاڻي"
  },
  "金": {
    "kanji": "金",
    "onyomi": "キン, コン",
    "kunyomi": "かね",
    "englishMeaning": "gold, money, metal",
    "urduMeaning": "سونا، پیسہ، دھات",
    "sindhiMeaning": "سونو، پئسا، ڌات"
  },
  "曜": {
    "kanji": "曜",
    "onyomi": "ヨウ",
    "kunyomi": "—",
    "englishMeaning": "day of the week",
    "urduMeaning": "ہفتے کا دن",
    "sindhiMeaning": "هفتي جو ڏينهن"
  },
  "土": {
    "kanji": "土",
    "onyomi": "ド, ト",
    "kunyomi": "つち",
    "englishMeaning": "soil, earth, ground",
    "urduMeaning": "مٹی، زمین",
    "sindhiMeaning": "مٽي، زمين"
  },
  "木": {
    "kanji": "木",
    "onyomi": "モク, ボク",
    "kunyomi": "き",
    "englishMeaning": "tree, wood",
    "urduMeaning": "درخت، لکڑی",
    "sindhiMeaning": "وڻ، ڪاٺ"
  },
  "火": {
    "kanji": "火",
    "onyomi": "カ",
    "kunyomi": "ひ",
    "englishMeaning": "fire",
    "urduMeaning": "آگ",
    "sindhiMeaning": "باهه"
  },
  "週": {
    "kanji": "週",
    "onyomi": "シュウ",
    "kunyomi": "—",
    "englishMeaning": "week",
    "urduMeaning": "ہفتہ",
    "sindhiMeaning": "هفتو"
  },
  "年": {
    "kanji": "年",
    "onyomi": "ネン",
    "kunyomi": "とし",
    "englishMeaning": "year",
    "urduMeaning": "سال",
    "sindhiMeaning": "سال"
  },
  "分": {
    "kanji": "分",
    "onyomi": "フン, ブン, ブ",
    "kunyomi": "わける, わかる",
    "englishMeaning": "minute, part, understand",
    "urduMeaning": "منٹ، حصہ، سمجھنا",
    "sindhiMeaning": "منٽ، حصو، سمجهڻ"
  },
  "何": {
    "kanji": "何",
    "onyomi": "カ",
    "kunyomi": "なに, なん",
    "englishMeaning": "what",
    "urduMeaning": "کیا",
    "sindhiMeaning": "ڇا"
  },
  "先": {
    "kanji": "先",
    "onyomi": "セン",
    "kunyomi": "さき",
    "englishMeaning": "previous, ahead, future",
    "urduMeaning": "پہلے، اگلا، مستقبل",
    "sindhiMeaning": "اڳيون، پهريان، مستقبل"
  },
  "今": {
    "kanji": "今",
    "onyomi": "コン, キン",
    "kunyomi": "いま",
    "englishMeaning": "now",
    "urduMeaning": "اب",
    "sindhiMeaning": "هاڻي"
  },
  "来": {
    "kanji": "来",
    "onyomi": "ライ",
    "kunyomi": "くる",
    "englishMeaning": "come",
    "urduMeaning": "آنا",
    "sindhiMeaning": "اچڻ"
  },
  "行": {
    "kanji": "行",
    "onyomi": "コウ, ギョウ",
    "kunyomi": "いく, おこなう",
    "englishMeaning": "go, conduct",
    "urduMeaning": "جانا، عمل کرنا",
    "sindhiMeaning": "وڃڻ، عمل ڪرڻ"
  },
  "帰": {
    "kanji": "帰",
    "onyomi": "キ",
    "kunyomi": "かえる",
    "englishMeaning": "return",
    "urduMeaning": "واپس آنا",
    "sindhiMeaning": "واپس اچڻ"
  },
  "大": {
    "kanji": "大",
    "onyomi": "ダイ, タイ",
    "kunyomi": "おおきい",
    "englishMeaning": "big, large",
    "urduMeaning": "بڑا",
    "sindhiMeaning": "وڏو"
  },
  "小": {
    "kanji": "小",
    "onyomi": "ショウ",
    "kunyomi": "ちいさい",
    "englishMeaning": "small",
    "urduMeaning": "چھوٹا",
    "sindhiMeaning": "ننڍو"
  },
  "少": {
    "kanji": "少",
    "onyomi": "ショウ",
    "kunyomi": "すくない, すこし",
    "englishMeaning": "few, little",
    "urduMeaning": "تھوڑا",
    "sindhiMeaning": "ٿورو"
  },
  "多": {
    "kanji": "多",
    "onyomi": "タ",
    "kunyomi": "おおい",
    "englishMeaning": "many, much",
    "urduMeaning": "بہت",
    "sindhiMeaning": "گهڻو"
  },
  "上": {
    "kanji": "上",
    "onyomi": "ジョウ",
    "kunyomi": "うえ, あがる",
    "englishMeaning": "up, above",
    "urduMeaning": "اوپر",
    "sindhiMeaning": "مٿي"
  },
  "下": {
    "kanji": "下",
    "onyomi": "カ, ゲ",
    "kunyomi": "した, さがる",
    "englishMeaning": "down, below",
    "urduMeaning": "نیچے",
    "sindhiMeaning": "هيٺ"
  },
  "右": {
    "kanji": "右",
    "onyomi": "ウ, ユウ",
    "kunyomi": "みぎ",
    "englishMeaning": "right",
    "urduMeaning": "دایاں",
    "sindhiMeaning": "ساڄو"
  },
  "左": {
    "kanji": "左",
    "onyomi": "サ",
    "kunyomi": "ひだり",
    "englishMeaning": "left",
    "urduMeaning": "بایاں",
    "sindhiMeaning": "کٻو"
  },
  "方": {
    "kanji": "方",
    "onyomi": "ホウ",
    "kunyomi": "かた",
    "englishMeaning": "direction/person",
    "urduMeaning": "سمت",
    "sindhiMeaning": "پاسو"
  },
  "人": {
    "kanji": "人",
    "onyomi": "ジン, ニン",
    "kunyomi": "ひと",
    "englishMeaning": "person",
    "urduMeaning": "انسان",
    "sindhiMeaning": "ماڻهو"
  },
  "入": {
    "kanji": "入",
    "onyomi": "ニュウ",
    "kunyomi": "はいる, いれる",
    "englishMeaning": "enter, insert",
    "urduMeaning": "داخل ہونا",
    "sindhiMeaning": "داخل ٿيڻ"
  },
  "出": {
    "kanji": "出",
    "onyomi": "シュツ",
    "kunyomi": "でる, だす",
    "englishMeaning": "exit, go out",
    "urduMeaning": "باہر نکلنا",
    "sindhiMeaning": "ٻاهر نڪرڻ"
  },
  "本": {
    "kanji": "本",
    "onyomi": "ホン",
    "kunyomi": "もと",
    "englishMeaning": "book, origin",
    "urduMeaning": "کتاب، اصل",
    "sindhiMeaning": "ڪتاب، اصل"
  },
  "休": {
    "kanji": "休",
    "onyomi": "キュウ",
    "kunyomi": "やすむ",
    "englishMeaning": "rest, break",
    "urduMeaning": "آرام کرنا",
    "sindhiMeaning": "آرام ڪرڻ"
  },
  "体": {
    "kanji": "体",
    "onyomi": "タイ",
    "kunyomi": "からだ",
    "englishMeaning": "body",
    "urduMeaning": "جسم",
    "sindhiMeaning": "جسم"
  },
  "目": {
    "kanji": "目",
    "onyomi": "モク",
    "kunyomi": "め",
    "englishMeaning": "eye",
    "urduMeaning": "آنکھ",
    "sindhiMeaning": "اک"
  },
  "口": {
    "kanji": "口",
    "onyomi": "コウ",
    "kunyomi": "くち",
    "englishMeaning": "mouth",
    "urduMeaning": "منہ",
    "sindhiMeaning": "وات"
  },
  "耳": {
    "kanji": "耳",
    "onyomi": "ジ",
    "kunyomi": "みみ",
    "englishMeaning": "ear",
    "urduMeaning": "کان",
    "sindhiMeaning": "ڪن"
  },
  "手": {
    "kanji": "手",
    "onyomi": "シュ",
    "kunyomi": "て",
    "englishMeaning": "hand",
    "urduMeaning": "ہاتھ",
    "sindhiMeaning": "هٿ"
  },
  "足": {
    "kanji": "足",
    "onyomi": "ソク",
    "kunyomi": "あし, た(りる), た(す)",
    "englishMeaning": "foot, leg, sufficient",
    "urduMeaning": "پاؤں، ٹانگ، کافی ہونا",
    "sindhiMeaning": "پير، ٽنگ، ڪافي هجڻ"
  },
  "空": {
    "kanji": "空",
    "onyomi": "クウ",
    "kunyomi": "そら, あ(く), から",
    "englishMeaning": "sky, empty",
    "urduMeaning": "آسمان، خالی",
    "sindhiMeaning": "آسمان، خالي"
  },
  "男": {
    "kanji": "男",
    "onyomi": "ダン, ナン",
    "kunyomi": "おとこ",
    "englishMeaning": "man, male",
    "urduMeaning": "مرد، لڑکا",
    "sindhiMeaning": "مرد، ڇوڪرو"
  },
  "女": {
    "kanji": "女",
    "onyomi": "ジョ, ニョ",
    "kunyomi": "おんな, め",
    "englishMeaning": "woman, female",
    "urduMeaning": "عورت، خاتون",
    "sindhiMeaning": "عورت، زال"
  },
  "子": {
    "kanji": "子",
    "onyomi": "シ, ス",
    "kunyomi": "こ",
    "englishMeaning": "child",
    "urduMeaning": "بچہ",
    "sindhiMeaning": "ٻار"
  },
  "供": {
    "kanji": "供",
    "onyomi": "キョウ",
    "kunyomi": "そな(える), とも",
    "englishMeaning": "offer, companion",
    "urduMeaning": "پیش کرنا، ساتھی",
    "sindhiMeaning": "پيش ڪرڻ، ساٿي"
  },
  "好": {
    "kanji": "好",
    "onyomi": "コウ",
    "kunyomi": "このみ, すき",
    "englishMeaning": "fond",
    "urduMeaning": "پسندیدہ",
    "sindhiMeaning": "پسند"
  },
  "私": {
    "kanji": "私",
    "onyomi": "シ",
    "kunyomi": "わたし, わたくし",
    "englishMeaning": "private/I",
    "urduMeaning": "میں",
    "sindhiMeaning": "مان"
  },
  "友": {
    "kanji": "友",
    "onyomi": "ユウ",
    "kunyomi": "とも",
    "englishMeaning": "friend",
    "urduMeaning": "دوست",
    "sindhiMeaning": "دوست"
  },
  "達": {
    "kanji": "達",
    "onyomi": "タツ",
    "kunyomi": "たち",
    "englishMeaning": "accomplished",
    "urduMeaning": "کامیاب",
    "sindhiMeaning": "رسڻ/ڪامياب"
  },
  "家": {
    "kanji": "家",
    "onyomi": "カ, ケ",
    "kunyomi": "いえ, や",
    "englishMeaning": "house",
    "urduMeaning": "گھر",
    "sindhiMeaning": "گهر"
  },
  "気": {
    "kanji": "気",
    "onyomi": "キ, ケ",
    "kunyomi": "—",
    "englishMeaning": "spirit, mood, air",
    "urduMeaning": "مزاج، روح، ہوا",
    "sindhiMeaning": "مزاج، روح، هوا"
  },
  "元": {
    "kanji": "元",
    "onyomi": "ゲン, ガン",
    "kunyomi": "もと",
    "englishMeaning": "origin/source",
    "urduMeaning": "اصل",
    "sindhiMeaning": "بنياد"
  },
  "天": {
    "kanji": "天",
    "onyomi": "テン",
    "kunyomi": "あま",
    "englishMeaning": "heaven, sky",
    "urduMeaning": "آسمان، جنت",
    "sindhiMeaning": "آسمان، جنت"
  },
  "晴": {
    "kanji": "晴",
    "onyomi": "セイ",
    "kunyomi": "はれ",
    "englishMeaning": "clear weather",
    "urduMeaning": "صاف موسم",
    "sindhiMeaning": "صاف موسم"
  },
  "昨": {
    "kanji": "昨",
    "onyomi": "サク",
    "kunyomi": "—",
    "englishMeaning": "yesterday",
    "urduMeaning": "گزرا ہوا کل",
    "sindhiMeaning": "ڪالهه"
  },
  "開": {
    "kanji": "開",
    "onyomi": "カイ",
    "kunyomi": "あく, あける, ひらく",
    "englishMeaning": "open",
    "urduMeaning": "کھولنا",
    "sindhiMeaning": "کولڻ"
  },
  "閉": {
    "kanji": "閉",
    "onyomi": "ヘイ",
    "kunyomi": "しめる, とじる",
    "englishMeaning": "close",
    "urduMeaning": "بند کرنا",
    "sindhiMeaning": "بند ڪرڻ"
  },
  "聞": {
    "kanji": "聞",
    "onyomi": "ブン, モン",
    "kunyomi": "き(く)",
    "englishMeaning": "hear, listen",
    "urduMeaning": "سننا",
    "sindhiMeaning": "ٻڌڻ"
  },
  "間": {
    "kanji": "間",
    "onyomi": "カン, ケン",
    "kunyomi": "あいだ, ま",
    "englishMeaning": "interval, space",
    "urduMeaning": "وقفہ، درمیانی فاصلہ",
    "sindhiMeaning": "وقف و، ٻن شين جي وچ ۾"
  },
  "高": {
    "kanji": "高",
    "onyomi": "コウ",
    "kunyomi": "たか(い)",
    "englishMeaning": "high, expensive",
    "urduMeaning": "اونچا، مہنگا",
    "sindhiMeaning": "اوچو، مهانگو"
  },
  "安": {
    "kanji": "安",
    "onyomi": "アン",
    "kunyomi": "やす(い)",
    "englishMeaning": "cheap, peaceful",
    "urduMeaning": "سستا، پرسکون",
    "sindhiMeaning": "سستو، پرسکون"
  },
  "低": {
    "kanji": "低",
    "onyomi": "テイ",
    "kunyomi": "ひくい",
    "englishMeaning": "low",
    "urduMeaning": "نیچا",
    "sindhiMeaning": "هيٺيون"
  },
  "前": {
    "kanji": "前",
    "onyomi": "ゼン",
    "kunyomi": "まえ",
    "englishMeaning": "before, front",
    "urduMeaning": "پہلے، سامنے",
    "sindhiMeaning": "اڳ ۾، سامهون"
  },
  "後": {
    "kanji": "後",
    "onyomi": "ゴ, コウ",
    "kunyomi": "うし(ろ), あと",
    "englishMeaning": "after, back",
    "urduMeaning": "بعد میں، پیچھے",
    "sindhiMeaning": "بعد ۾، پويان"
  },
  "午": {
    "kanji": "午",
    "onyomi": "ゴ",
    "kunyomi": "—",
    "englishMeaning": "noon",
    "urduMeaning": "دوپہر",
    "sindhiMeaning": "منجهند"
  },
  "朝": {
    "kanji": "朝",
    "onyomi": "チョウ",
    "kunyomi": "あさ",
    "englishMeaning": "morning",
    "urduMeaning": "صبح",
    "sindhiMeaning": "صبح"
  },
  "昼": {
    "kanji": "昼",
    "onyomi": "チュウ",
    "kunyomi": "ひる",
    "englishMeaning": "daytime",
    "urduMeaning": "دن",
    "sindhiMeaning": "ڏينهن"
  },
  "晩": {
    "kanji": "晩",
    "onyomi": "バン",
    "kunyomi": "—",
    "englishMeaning": "night",
    "urduMeaning": "رات",
    "sindhiMeaning": "رات"
  },
  "夜": {
    "kanji": "夜",
    "onyomi": "ヤ",
    "kunyomi": "よる, よ",
    "englishMeaning": "night",
    "urduMeaning": "رات",
    "sindhiMeaning": "رات"
  },
  "食": {
    "kanji": "食",
    "onyomi": "ショク",
    "kunyomi": "た(べる), く(う)",
    "englishMeaning": "eat, food",
    "urduMeaning": "کھانا",
    "sindhiMeaning": "کاڌو، کائڻ"
  },
  "飲": {
    "kanji": "飲",
    "onyomi": "イン",
    "kunyomi": "の(む)",
    "englishMeaning": "drink",
    "urduMeaning": "پینا",
    "sindhiMeaning": "پيئڻ"
  },
  "飯": {
    "kanji": "飯",
    "onyomi": "ハン",
    "kunyomi": "めし",
    "englishMeaning": "meal/cooked rice",
    "urduMeaning": "کھانا",
    "sindhiMeaning": "ماني"
  },
  "買": {
    "kanji": "買",
    "onyomi": "バイ",
    "kunyomi": "か(う)",
    "englishMeaning": "buy",
    "urduMeaning": "خریدنا",
    "sindhiMeaning": "خريدڻ"
  },
  "見": {
    "kanji": "見",
    "onyomi": "ケン",
    "kunyomi": "み(る)",
    "englishMeaning": "see, watch",
    "urduMeaning": "دیکھنا",
    "sindhiMeaning": "ڏسڻ"
  },
  "言": {
    "kanji": "言",
    "onyomi": "ゲン, ゴン",
    "kunyomi": "い(う), こと",
    "englishMeaning": "say, word",
    "urduMeaning": "کہنا، لفظ",
    "sindhiMeaning": "چوڻ، لفظ"
  },
  "話": {
    "kanji": "話",
    "onyomi": "ワ",
    "kunyomi": "はな(す), はなし",
    "englishMeaning": "talk, story",
    "urduMeaning": "بات کرنا، کہانی",
    "sindhiMeaning": "ڳالهائڻ، ڪهاڻي"
  },
  "読": {
    "kanji": "読",
    "onyomi": "ドク",
    "kunyomi": "よ(む)",
    "englishMeaning": "read",
    "urduMeaning": "پڑھنا",
    "sindhiMeaning": "پڙهڻ"
  },
  "漢": {
    "kanji": "漢",
    "onyomi": "カン",
    "kunyomi": "—",
    "englishMeaning": "China",
    "urduMeaning": "چین",
    "sindhiMeaning": "چين"
  },
  "字": {
    "kanji": "字",
    "onyomi": "ジ",
    "kunyomi": "あざ",
    "englishMeaning": "character, letter",
    "urduMeaning": "حرف، لکھائی",
    "sindhiMeaning": "حرف، اکر"
  },
  "書": {
    "kanji": "書",
    "onyomi": "ショ",
    "kunyomi": "か(く)",
    "englishMeaning": "write",
    "urduMeaning": "لکھنا",
    "sindhiMeaning": "لکڻ"
  },
  "覚": {
    "kanji": "覚",
    "onyomi": "カク",
    "kunyomi": "おぼえる, さめる",
    "englishMeaning": "awake",
    "urduMeaning": "بیدار ہونا",
    "sindhiMeaning": "جاڳڻ/سمجھڻ"
  },
  "会": {
    "kanji": "会",
    "onyomi": "カイ, エ",
    "kunyomi": "あ.う, あ.わせる, あつ.まる",
    "englishMeaning": "meet, meeting, association",
    "urduMeaning": "ملنا، اجتماع",
    "sindhiMeaning": "ملڻ، گڏجاڻي"
  },
  "仕": {
    "kanji": "仕",
    "onyomi": "シ",
    "kunyomi": "つかえる",
    "englishMeaning": "serve/work",
    "urduMeaning": "خدمت کرنا",
    "sindhiMeaning": "ملازمت"
  },
  "事": {
    "kanji": "事",
    "onyomi": "ジ",
    "kunyomi": "こと",
    "englishMeaning": "matter/thing",
    "urduMeaning": "معاملہ",
    "sindhiMeaning": "معاملو"
  },
  "場": {
    "kanji": "場",
    "onyomi": "ジョウ, チョウ",
    "kunyomi": "ば",
    "englishMeaning": "location, place",
    "urduMeaning": "جگہ، مقام",
    "sindhiMeaning": "جڳهه، مقام"
  },
  "合": {
    "kanji": "合",
    "onyomi": "ゴウ, ガッ, カッ",
    "kunyomi": "あ.う, あ.わす, あ.わせる",
    "englishMeaning": "fit, join, suit",
    "urduMeaning": "ملنا، مناسب ہونا",
    "sindhiMeaning": "ملڻ، مناسب هجڻ"
  },
  "車": {
    "kanji": "車",
    "onyomi": "シャ",
    "kunyomi": "くるま",
    "englishMeaning": "car, vehicle, wheel",
    "urduMeaning": "گاڑی، پہیہ",
    "sindhiMeaning": "گاڏي، ڦيٿو"
  },
  "電": {
    "kanji": "電",
    "onyomi": "デン",
    "kunyomi": "—",
    "englishMeaning": "electricity, lightning",
    "urduMeaning": "بجلی",
    "sindhiMeaning": "بجلي"
  },
  "駅": {
    "kanji": "駅",
    "onyomi": "エキ",
    "kunyomi": "—",
    "englishMeaning": "station",
    "urduMeaning": "اسٹیشن",
    "sindhiMeaning": "اسٽيشن"
  },
  "道": {
    "kanji": "道",
    "onyomi": "ドウ, トウ",
    "kunyomi": "みち",
    "englishMeaning": "road, way, path",
    "urduMeaning": "راستہ، سڑک",
    "sindhiMeaning": "رستو، واٽ"
  },
  "他": {
    "kanji": "他",
    "onyomi": "タ",
    "kunyomi": "ほか",
    "englishMeaning": "other",
    "urduMeaning": "دوسرا",
    "sindhiMeaning": "ٻيو"
  },
  "止": {
    "kanji": "止",
    "onyomi": "シ",
    "kunyomi": "と.まる, と.める, や.む",
    "englishMeaning": "stop, halt",
    "urduMeaning": "رکنا، روکنا",
    "sindhiMeaning": "روڪڻ، بيهڻ"
  },
  "歩": {
    "kanji": "歩",
    "onyomi": "ホ, ブ, フ",
    "kunyomi": "ある.く, あゆ.む",
    "englishMeaning": "walk, step",
    "urduMeaning": "چلنا، پیدل چلنا",
    "sindhiMeaning": "هلڻ، پنڌ ڪرڻ"
  },
  "走": {
    "kanji": "走",
    "onyomi": "ソウ",
    "kunyomi": "はし.る",
    "englishMeaning": "run",
    "urduMeaning": "دوڑنا",
    "sindhiMeaning": "ڊوڙڻ"
  },
  "近": {
    "kanji": "近",
    "onyomi": "キン",
    "kunyomi": "ちか(い)",
    "englishMeaning": "near, close",
    "urduMeaning": "قریب",
    "sindhiMeaning": "ويجهو"
  },
  "遠": {
    "kanji": "遠",
    "onyomi": "エン",
    "kunyomi": "とお(い)",
    "englishMeaning": "far, distant",
    "urduMeaning": "دور",
    "sindhiMeaning": "پري"
  },
  "長": {
    "kanji": "長",
    "onyomi": "チョウ",
    "kunyomi": "なが(い), おさ",
    "englishMeaning": "long, leader, head",
    "urduMeaning": "لمبا, سربراہ",
    "sindhiMeaning": "ڊگهو, سردار"
  },
  "短": {
    "kanji": "短",
    "onyomi": "タン",
    "kunyomi": "みじか(い)",
    "englishMeaning": "short",
    "urduMeaning": "چھوٹا",
    "sindhiMeaning": "مختصر, ننڍو"
  },
  "広": {
    "kanji": "広",
    "onyomi": "コウ",
    "kunyomi": "ひろ(い), ひろ(まる)",
    "englishMeaning": "wide, spacious",
    "urduMeaning": "کشادہ, وسیع",
    "sindhiMeaning": "ويڪرو, ڪشادو"
  },
  "全": {
    "kanji": "全",
    "onyomi": "ゼン",
    "kunyomi": "まった.く",
    "englishMeaning": "whole",
    "urduMeaning": "مکمل",
    "sindhiMeaning": "سڄو/مڪمل"
  },
  "部": {
    "kanji": "部",
    "onyomi": "ブ",
    "kunyomi": "—",
    "englishMeaning": "part",
    "urduMeaning": "حصہ",
    "sindhiMeaning": "حصو"
  },
  "国": {
    "kanji": "国",
    "onyomi": "コク",
    "kunyomi": "くに",
    "englishMeaning": "country, nation",
    "urduMeaning": "ملک",
    "sindhiMeaning": "ملڪ"
  },
  "白": {
    "kanji": "白",
    "onyomi": "ハク, ビャク",
    "kunyomi": "しろ(い), しろ",
    "englishMeaning": "white",
    "urduMeaning": "سفید",
    "sindhiMeaning": "اڇو"
  },
  "赤": {
    "kanji": "赤",
    "onyomi": "セキ",
    "kunyomi": "あか(い), あか",
    "englishMeaning": "red",
    "urduMeaning": "لال, سرخ",
    "sindhiMeaning": "ڳاڙهو"
  },
  "屋": {
    "kanji": "屋",
    "onyomi": "オク",
    "kunyomi": "や",
    "englishMeaning": "shop, house, roof",
    "urduMeaning": "دکان, گھر",
    "sindhiMeaning": "دڪان, گھر"
  },
  "米": {
    "kanji": "米",
    "onyomi": "ベイ, マイ",
    "kunyomi": "こめ",
    "englishMeaning": "rice",
    "urduMeaning": "چاول",
    "sindhiMeaning": "چانور"
  },
  "無": {
    "kanji": "無",
    "onyomi": "ム, ブ",
    "kunyomi": "—",
    "englishMeaning": "nothing",
    "urduMeaning": "کچھ نہیں",
    "sindhiMeaning": "نه هجڻ/خالي"
  },
  "作": {
    "kanji": "作",
    "onyomi": "サク, サ",
    "kunyomi": "つく(る)",
    "englishMeaning": "make, produce",
    "urduMeaning": "بنانا, تخلیق کرنا",
    "sindhiMeaning": "ٺاهڻ"
  },
  "使": {
    "kanji": "使",
    "onyomi": "シ",
    "kunyomi": "つか(う)",
    "englishMeaning": "use, messenger",
    "urduMeaning": "استعمال کرنا",
    "sindhiMeaning": "استعمال ڪرڻ"
  },
  "消": {
    "kanji": "消",
    "onyomi": "ショウ",
    "kunyomi": "きえる, けす",
    "englishMeaning": "extinguish",
    "urduMeaning": "بجھانا",
    "sindhiMeaning": "مٽائڻ/وسائڻ"
  },
  "売": {
    "kanji": "売",
    "onyomi": "バイ",
    "kunyomi": "う(る)",
    "englishMeaning": "sell",
    "urduMeaning": "بیچنا",
    "sindhiMeaning": "وڪڻڻ"
  },
  "店": {
    "kanji": "店",
    "onyomi": "テン",
    "kunyomi": "みせ",
    "englishMeaning": "store, shop",
    "urduMeaning": "دکان",
    "sindhiMeaning": "دڪان"
  },
  "春": {
    "kanji": "春",
    "onyomi": "シュン",
    "kunyomi": "はる",
    "englishMeaning": "spring",
    "urduMeaning": "بہار",
    "sindhiMeaning": "بهار"
  },
  "夏": {
    "kanji": "夏",
    "onyomi": "カ, ゲ",
    "kunyomi": "なつ",
    "englishMeaning": "summer",
    "urduMeaning": "موسم گرما",
    "sindhiMeaning": "اونهارو"
  },
  "秋": {
    "kanji": "秋",
    "onyomi": "シュウ",
    "kunyomi": "あき",
    "englishMeaning": "autumn, fall",
    "urduMeaning": "موسم خزاں",
    "sindhiMeaning": "خزاں"
  },
  "冬": {
    "kanji": "冬",
    "onyomi": "トウ",
    "kunyomi": "ふゆ",
    "englishMeaning": "winter",
    "urduMeaning": "موسم سرما",
    "sindhiMeaning": "سيارو"
  },
  "暑": {
    "kanji": "暑",
    "onyomi": "ショ",
    "kunyomi": "あつ(い)",
    "englishMeaning": "hot (weather)",
    "urduMeaning": "گرم",
    "sindhiMeaning": "گرم"
  },
  "熱": {
    "kanji": "熱",
    "onyomi": "ネツ",
    "kunyomi": "あつい",
    "englishMeaning": "heat",
    "urduMeaning": "گرمی",
    "sindhiMeaning": "گرمي"
  },
  "寒": {
    "kanji": "寒",
    "onyomi": "カン",
    "kunyomi": "さむ(い)",
    "englishMeaning": "cold (weather)",
    "urduMeaning": "سرد",
    "sindhiMeaning": "ٿڌو"
  },
  "暖": {
    "kanji": "暖",
    "onyomi": "ダン",
    "kunyomi": "あたたかい",
    "englishMeaning": "warm",
    "urduMeaning": "گرم",
    "sindhiMeaning": "نرم گرم"
  },
  "新": {
    "kanji": "新",
    "onyomi": "シン",
    "kunyomi": "あたら(しい)",
    "englishMeaning": "new",
    "urduMeaning": "نیا",
    "sindhiMeaning": "نئون"
  },
  "古": {
    "kanji": "古",
    "onyomi": "コ",
    "kunyomi": "ふる(い)",
    "englishMeaning": "old",
    "urduMeaning": "پرانا",
    "sindhiMeaning": "پراڻو"
  },
  "良": {
    "kanji": "良",
    "onyomi": "リョウ",
    "kunyomi": "よい",
    "englishMeaning": "good",
    "urduMeaning": "اچھا",
    "sindhiMeaning": "سٺو"
  },
  "悪": {
    "kanji": "悪",
    "onyomi": "アク",
    "kunyomi": "わる(い)",
    "englishMeaning": "bad, evil",
    "urduMeaning": "برا, خراب",
    "sindhiMeaning": "خراب, بڇڙو"
  },
  "思": {
    "kanji": "思",
    "onyomi": "シ",
    "kunyomi": "おも(う)",
    "englishMeaning": "think",
    "urduMeaning": "سوچنا",
    "sindhiMeaning": "سوچڻ"
  },
  "忘": {
    "kanji": "忘",
    "onyomi": "ボウ",
    "kunyomi": "わす(れる)",
    "englishMeaning": "forget",
    "urduMeaning": "بھولنا",
    "sindhiMeaning": "وسارڻ"
  },
  "考": {
    "kanji": "考",
    "onyomi": "コウ",
    "kunyomi": "かんが(える)",
    "englishMeaning": "consider, think",
    "urduMeaning": "غور کرنا",
    "sindhiMeaning": "ويچارڻ"
  },
  "決": {
    "kanji": "決",
    "onyomi": "ケツ",
    "kunyomi": "き(める)",
    "englishMeaning": "decide",
    "urduMeaning": "فیصلہ کرنا",
    "sindhiMeaning": "فيصلو ڪرڻ"
  },
  "知": {
    "kanji": "知",
    "onyomi": "チ",
    "kunyomi": "し(る)",
    "englishMeaning": "know",
    "urduMeaning": "جاننا",
    "sindhiMeaning": "ڄاڻڻ"
  },
  "番": {
    "kanji": "番",
    "onyomi": "バン",
    "kunyomi": "—",
    "englishMeaning": "number, order, turn",
    "urduMeaning": "نمبر, باری",
    "sindhiMeaning": "نمبر, واري"
  },
  "住": {
    "kanji": "住",
    "onyomi": "ジュウ",
    "kunyomi": "す(む)",
    "englishMeaning": "live, dwell",
    "urduMeaning": "رہنا",
    "sindhiMeaning": "رهڻ"
  },
  "名": {
    "kanji": "名",
    "onyomi": "メイ, ミョウ",
    "kunyomi": "な",
    "englishMeaning": "name, fame",
    "urduMeaning": "نام",
    "sindhiMeaning": "نالو"
  },
  "物": {
    "kanji": "物",
    "onyomi": "ブツ, モツ",
    "kunyomi": "もの",
    "englishMeaning": "thing, object",
    "urduMeaning": "چیز",
    "sindhiMeaning": "چيز"
  },
  "重": {
    "kanji": "重",
    "onyomi": "ジュウ, チョウ",
    "kunyomi": "おも(い), かさ(ねる)",
    "englishMeaning": "heavy, serious",
    "urduMeaning": "بھاری",
    "sindhiMeaning": "ڳرو"
  },
  "軽": {
    "kanji": "軽",
    "onyomi": "ケイ",
    "kunyomi": "かる(い)",
    "englishMeaning": "light (weight)",
    "urduMeaning": "ہلکا",
    "sindhiMeaning": "هلڪو"
  },
  "送": {
    "kanji": "送",
    "onyomi": "ソウ",
    "kunyomi": "おく(る)",
    "englishMeaning": "send",
    "urduMeaning": "بھیجنا",
    "sindhiMeaning": "موڪلڻ"
  },
  "取": {
    "kanji": "取",
    "onyomi": "シュ",
    "kunyomi": "と(る)",
    "englishMeaning": "take",
    "urduMeaning": "لینا",
    "sindhiMeaning": "وٺڻ"
  },
  "待": {
    "kanji": "待",
    "onyomi": "タイ",
    "kunyomi": "ま.つ",
    "englishMeaning": "wait",
    "urduMeaning": "انتظار کرنا",
    "sindhiMeaning": "انتظار ڪرڻ"
  },
  "持": {
    "kanji": "持",
    "onyomi": "ジ",
    "kunyomi": "も.つ",
    "englishMeaning": "hold, have",
    "urduMeaning": "پکڑنا، رکھنا",
    "sindhiMeaning": "پڪڙڻ، رکڻ"
  },
  "生": {
    "kanji": "生",
    "onyomi": "セイ, ショウ",
    "kunyomi": "い.きる, う.まれる, なま",
    "englishMeaning": "life, birth, raw",
    "urduMeaning": "زندگی، پیدا ہونا",
    "sindhiMeaning": "زندگي، پيدا ٿيڻ"
  },
  "学": {
    "kanji": "学",
    "onyomi": "ガク",
    "kunyomi": "まな.ぶ",
    "englishMeaning": "study, learn",
    "urduMeaning": "پڑھنا، سیکھنا",
    "sindhiMeaning": "پڙهڻ، سکڻ"
  },
  "校": {
    "kanji": "校",
    "onyomi": "コウ",
    "kunyomi": "—",
    "englishMeaning": "school",
    "urduMeaning": "اسکول",
    "sindhiMeaning": "اسڪول"
  },
  "教": {
    "kanji": "教",
    "onyomi": "キョウ",
    "kunyomi": "おし.える, おそ.わる",
    "englishMeaning": "teach, instruct",
    "urduMeaning": "سکھانا، تعلیم دینا",
    "sindhiMeaning": "سيکارڻ، تعليم ڏيڻ"
  },
  "勉": {
    "kanji": "勉",
    "onyomi": "ベン",
    "kunyomi": "つと.める",
    "englishMeaning": "effort, diligence",
    "urduMeaning": "محنت",
    "sindhiMeaning": "محنت"
  },
  "強": {
    "kanji": "強",
    "onyomi": "キョウ, ゴウ",
    "kunyomi": "つよ.い",
    "englishMeaning": "strong",
    "urduMeaning": "مضبوط، طاقتور",
    "sindhiMeaning": "مضبوط، طاقتور"
  },
  "弱": {
    "kanji": "弱",
    "onyomi": "ジャク",
    "kunyomi": "よわ.い",
    "englishMeaning": "weak",
    "urduMeaning": "کمزور",
    "sindhiMeaning": "ڪمزور"
  },
  "引": {
    "kanji": "引",
    "onyomi": "イン",
    "kunyomi": "ひ.く",
    "englishMeaning": "pull",
    "urduMeaning": "کھینچنا",
    "sindhiMeaning": "ڇڪڻ"
  },
  "質": {
    "kanji": "質",
    "onyomi": "シツ, シチ",
    "kunyomi": "—",
    "englishMeaning": "quality, question",
    "urduMeaning": "معیار، سوال",
    "sindhiMeaning": "معيار، سوال"
  },
  "問": {
    "kanji": "問",
    "onyomi": "モン",
    "kunyomi": "と.う",
    "englishMeaning": "question, ask",
    "urduMeaning": "سوال پوچھنا",
    "sindhiMeaning": "سوال پڇڻ"
  },
  "難": {
    "kanji": "難",
    "onyomi": "ナン",
    "kunyomi": "むずか.しい",
    "englishMeaning": "difficult",
    "urduMeaning": "مشکل",
    "sindhiMeaning": "مشڪل"
  },
  "数": {
    "kanji": "数",
    "onyomi": "スウ",
    "kunyomi": "かず",
    "englishMeaning": "number, count",
    "urduMeaning": "نمبر، گنتی",
    "sindhiMeaning": "نمبر، ڳڻپ"
  },
  "勝": {
    "kanji": "勝",
    "onyomi": "ショウ",
    "kunyomi": "か.つ",
    "englishMeaning": "win, victory",
    "urduMeaning": "جیتنا",
    "sindhiMeaning": "کٽڻ"
  },
  "負": {
    "kanji": "負",
    "onyomi": "フ",
    "kunyomi": "お.う, ま.ける, ま.かす",
    "englishMeaning": "defeat, negative, burden, bear",
    "urduMeaning": "شکست، منفی، بوجھ",
    "sindhiMeaning": "شڪست، منفي، بار"
  },
  "当": {
    "kanji": "当",
    "onyomi": "トウ",
    "kunyomi": "あ.たる, あ.て, あ.てる, まさに",
    "englishMeaning": "hit, right, appropriate, itself",
    "urduMeaning": "لگنا، درست، مناسب",
    "sindhiMeaning": "لڳڻ، درست، مناسب"
  },
  "要": {
    "kanji": "要",
    "onyomi": "ヨウ",
    "kunyomi": "い.る, かなめ",
    "englishMeaning": "need, main point, essence, pivot",
    "urduMeaning": "ضرورت، اہم نکتہ، نچوڑ",
    "sindhiMeaning": "ضرورت، اهم نڪتو، نچوڙ"
  },
  "計": {
    "kanji": "計",
    "onyomi": "ケイ",
    "kunyomi": "はか.る, はか.らう",
    "englishMeaning": "plot, plan, scheme, measure",
    "urduMeaning": "منصوبہ، پیمائش",
    "sindhiMeaning": "منصوبو، ماپ"
  },
  "払": {
    "kanji": "払",
    "onyomi": "フツ",
    "kunyomi": "はら.う",
    "englishMeaning": "pay, clear away, brush off",
    "urduMeaning": "ادائیگی کرنا، صاف کرنا",
    "sindhiMeaning": "ادائيگي ڪرڻ، صاف ڪرڻ"
  },
  "切": {
    "kanji": "切",
    "onyomi": "セツ, サイ",
    "kunyomi": "き.る, き.り",
    "englishMeaning": "cut, sharp, end",
    "urduMeaning": "کاٹنا، تیز، ختم",
    "sindhiMeaning": "ڪٽڻ، تيز، ختم"
  },
  "変": {
    "kanji": "変",
    "onyomi": "ヘン",
    "kunyomi": "か.わる, か.える",
    "englishMeaning": "unusual, change, strange",
    "urduMeaning": "تبدیلی، عجیب",
    "sindhiMeaning": "تبديلي، عجيب"
  },
  "乗": {
    "kanji": "乗",
    "onyomi": "ジョウ",
    "kunyomi": "の.る, の.せる",
    "englishMeaning": "ride, multiply, record",
    "urduMeaning": "سوار ہونا، ضرب دینا",
    "sindhiMeaning": "سوار ٿيڻ، ضرب ڏيڻ"
  },
  "着": {
    "kanji": "着",
    "onyomi": "チャク, ジャク",
    "kunyomi": "き.る, き.せる, つ.く",
    "englishMeaning": "wear, arrive, clothing",
    "urduMeaning": "پہننا، پہنچنا، لباس",
    "sindhiMeaning": "پائڻ، پهچڻ، لباس"
  },
  "立": {
    "kanji": "立",
    "onyomi": "リツ",
    "kunyomi": "た.つ, た.てる",
    "englishMeaning": "stand, rise, set up",
    "urduMeaning": "کھڑا ہونا، اٹھنا",
    "sindhiMeaning": "بيهڻ، اٿڻ"
  },
  "座": {
    "kanji": "座",
    "onyomi": "ザ",
    "kunyomi": "すわ.る",
    "englishMeaning": "sit, seat, theater",
    "urduMeaning": "بیٹھنا، نشست",
    "sindhiMeaning": "ويهڻ، نشست"
  },
  "次": {
    "kanji": "次",
    "onyomi": "ジ, シ",
    "kunyomi": "つぎ, つ.ぐ",
    "englishMeaning": "next, order, sequence",
    "urduMeaning": "اگلا، ترتیب",
    "sindhiMeaning": "اڳيون، ترتيب"
  },
  "喋": {
    "kanji": "喋",
    "onyomi": "チョウ",
    "kunyomi": "しゃべ.る",
    "englishMeaning": "chat",
    "urduMeaning": "بات چیت کرنا",
    "sindhiMeaning": "ڳالهائڻ"
  },
  "動": {
    "kanji": "動",
    "onyomi": "ドウ",
    "kunyomi": "うご.く, うご.かす",
    "englishMeaning": "move, motion, shift",
    "urduMeaning": "حرکت، ہلنا",
    "sindhiMeaning": "حرڪت، هلڻ"
  },
  "働": {
    "kanji": "働",
    "onyomi": "ドウ",
    "kunyomi": "はたら.く",
    "englishMeaning": "work, labor",
    "urduMeaning": "کام کرنا، محنت",
    "sindhiMeaning": "ڪم ڪرڻ، محنت"
  },
  "早": {
    "kanji": "早",
    "onyomi": "ソウ",
    "kunyomi": "はや.い, はや-",
    "englishMeaning": "early, fast",
    "urduMeaning": "جلدی، تیز",
    "sindhiMeaning": "جلدي، تيز"
  },
  "速": {
    "kanji": "速",
    "onyomi": "ソク",
    "kunyomi": "はや.い, すみ.やか",
    "englishMeaning": "quick, fast, rapid",
    "urduMeaning": "تیز، جلد",
    "sindhiMeaning": "تيز، جلد"
  },
  "遅": {
    "kanji": "遅",
    "onyomi": "チ",
    "kunyomi": "おく.れる, おそ.い",
    "englishMeaning": "late, slow, delay",
    "urduMeaning": "دیر، آہستہ",
    "sindhiMeaning": "دير، آهستي"
  },
  "始": {
    "kanji": "始",
    "onyomi": "シ",
    "kunyomi": "はじ.める, はじ.まる",
    "englishMeaning": "begin, start",
    "urduMeaning": "شروع کرنا، آغاز",
    "sindhiMeaning": "شروع ڪرڻ، آغاز"
  },
  "終": {
    "kanji": "終",
    "onyomi": "シュウ",
    "kunyomi": "お.わる, おえ.る, つい",
    "englishMeaning": "end, finish",
    "urduMeaning": "ختم ہونا، اختتام",
    "sindhiMeaning": "ختم ٿيڻ، پڄاڻي"
  },
  "去": {
    "kanji": "去",
    "onyomi": "キョ, コ",
    "kunyomi": "さ.る",
    "englishMeaning": "go away, past, leave",
    "urduMeaning": "دور جانا، گزشتہ، چھوڑنا",
    "sindhiMeaning": "پرے وڃڻ، گذريل، ڇڏڻ"
  },
  "紙": {
    "kanji": "紙",
    "onyomi": "シ",
    "kunyomi": "かみ",
    "englishMeaning": "paper",
    "urduMeaning": "کاغذ",
    "sindhiMeaning": "ڪاغذ"
  },
  "楽": {
    "kanji": "楽",
    "onyomi": "ガク, ラク",
    "kunyomi": "たの.しい, たの.しむ",
    "englishMeaning": "music, comfort, ease, pleasure",
    "urduMeaning": "موسیقی، سکون، خوشی",
    "sindhiMeaning": "موسيقي، آرام، خوشي"
  },
  "歌": {
    "kanji": "歌",
    "onyomi": "カ",
    "kunyomi": "うた, うた.う",
    "englishMeaning": "song, sing",
    "urduMeaning": "گانا، گانا گانا",
    "sindhiMeaning": "ڳائڻ، گانو"
  },
  "欲": {
    "kanji": "欲",
    "onyomi": "ヨク",
    "kunyomi": "ほっ.する, ほ.しい",
    "englishMeaning": "desire, want, greed",
    "urduMeaning": "خواہش، چاہنا",
    "sindhiMeaning": "خواهش، چاهڻ"
  },
  "色": {
    "kanji": "色",
    "onyomi": "ショク, シキ",
    "kunyomi": "いろ",
    "englishMeaning": "color, complexion",
    "urduMeaning": "رنگ، رنگت",
    "sindhiMeaning": "رنگ"
  },
  "茶": {
    "kanji": "茶",
    "onyomi": "チャ, サ",
    "kunyomi": "—",
    "englishMeaning": "tea",
    "urduMeaning": "چائے",
    "sindhiMeaning": "چانهه"
  },
  "直": {
    "kanji": "直",
    "onyomi": "チョク, ジキ",
    "kunyomi": "なお.す, なお.る, すぐ",
    "englishMeaning": "straight, repair, fix",
    "urduMeaning": "سیدھا، درست کرنا",
    "sindhiMeaning": "سڌو، مرمت ڪرڻ"
  },
  "線": {
    "kanji": "線",
    "onyomi": "セン",
    "kunyomi": "—",
    "englishMeaning": "line, wire",
    "urduMeaning": "لائن، لکیر",
    "sindhiMeaning": "لڪير"
  },
  "曲": {
    "kanji": "曲",
    "onyomi": "キョク",
    "kunyomi": "ま.がる, ま.げる",
    "englishMeaning": "curve, bend, song",
    "urduMeaning": "موڑ، خم، گانا",
    "sindhiMeaning": "موڙ، خم، گانو"
  },
  "同": {
    "kanji": "同",
    "onyomi": "ドウ",
    "kunyomi": "おな.じ",
    "englishMeaning": "same, agree",
    "urduMeaning": "ایک جیسا، متفق",
    "sindhiMeaning": "هڪ جهڙو، متفق"
  },
  "違": {
    "kanji": "違",
    "onyomi": "イ",
    "kunyomi": "ちが.う, ちが.い",
    "englishMeaning": "difference, mistake, violate",
    "urduMeaning": "فرق، غلطی",
    "sindhiMeaning": "فرق، غلطي"
  },
  "図": {
    "kanji": "図",
    "onyomi": "ズ, ト",
    "kunyomi": "はか.る",
    "englishMeaning": "drawing, map, plan",
    "urduMeaning": "نقشہ، خاکہ",
    "sindhiMeaning": "نڪشو، خاڪو"
  },
  "館": {
    "kanji": "館",
    "onyomi": "カン",
    "kunyomi": "やかた",
    "englishMeaning": "building, hall, mansion",
    "urduMeaning": "عمارت، ہال",
    "sindhiMeaning": "عمارت، هال"
  },
  "泊": {
    "kanji": "泊",
    "onyomi": "ハク",
    "kunyomi": "と.まる, と.める",
    "englishMeaning": "stay overnight, anchor",
    "urduMeaning": "رات گزارنا، قیام کرنا",
    "sindhiMeaning": "رات رهڻ، قيام ڪرڻ"
  },
  "遊": {
    "kanji": "遊",
    "onyomi": "ユウ",
    "kunyomi": "あそ.ぶ",
    "englishMeaning": "play, visit",
    "urduMeaning": "کھیلنا، سیر کرنا",
    "sindhiMeaning": "کيڏڻ، سير ڪرڻ"
  },
  "服": {
    "kanji": "服",
    "onyomi": "フク",
    "kunyomi": "—",
    "englishMeaning": "clothes, obey",
    "urduMeaning": "کپڑے، اطاعت",
    "sindhiMeaning": "ڪپڙا، اطاعت"
  },
  "父": {
    "kanji": "父",
    "onyomi": "フ",
    "kunyomi": "ちち",
    "englishMeaning": "father",
    "urduMeaning": "والد",
    "sindhiMeaning": "والد"
  },
  "母": {
    "kanji": "母",
    "onyomi": "ボ",
    "kunyomi": "はは",
    "englishMeaning": "mother",
    "urduMeaning": "والدہ",
    "sindhiMeaning": "والده"
  },
  "親": {
    "kanji": "親",
    "onyomi": "シン",
    "kunyomi": "おや, した.しい",
    "englishMeaning": "parent, intimacy",
    "urduMeaning": "والدین، قریبی",
    "sindhiMeaning": "والدين، ويجهو"
  },
  "姉": {
    "kanji": "姉",
    "onyomi": "シ",
    "kunyomi": "あね",
    "englishMeaning": "older sister",
    "urduMeaning": "بڑی بہن",
    "sindhiMeaning": "وڏي ڀيڻ"
  },
  "妹": {
    "kanji": "妹",
    "onyomi": "マイ",
    "kunyomi": "いもうと",
    "englishMeaning": "younger sister",
    "urduMeaning": "چھوٹی بہن",
    "sindhiMeaning": "ننڍي ڀيڻ"
  },
  "兄": {
    "kanji": "兄",
    "onyomi": "ケイ, キョウ",
    "kunyomi": "あに",
    "englishMeaning": "older brother",
    "urduMeaning": "بڑا بھائی",
    "sindhiMeaning": "وڏو ڀاءُ"
  },
  "弟": {
    "kanji": "弟",
    "onyomi": "テイ, ダイ",
    "kunyomi": "おとうと",
    "englishMeaning": "younger brother",
    "urduMeaning": "چھوٹا بھائی",
    "sindhiMeaning": "ننڍو ڀاءُ"
  },
  "娘": {
    "kanji": "娘",
    "onyomi": "ジョウ",
    "kunyomi": "むすめ",
    "englishMeaning": "daughter, girl",
    "urduMeaning": "بیٹی، لڑکی",
    "sindhiMeaning": "ڌيءُ، ڇوڪري"
  },
  "息": {
    "kanji": "息",
    "onyomi": "ソク",
    "kunyomi": "いき",
    "englishMeaning": "breath, son",
    "urduMeaning": "سانس، بیٹا",
    "sindhiMeaning": "ساهه، پٽ"
  },
  "若": {
    "kanji": "若",
    "onyomi": "ジャク, ニャク",
    "kunyomi": "わか.い",
    "englishMeaning": "young, if",
    "urduMeaning": "نوجوان، اگر",
    "sindhiMeaning": "نوجوان، جيڪڏهن"
  },
  "彼": {
    "kanji": "彼",
    "onyomi": "ヒ",
    "kunyomi": "かれ, かの",
    "englishMeaning": "he, that",
    "urduMeaning": "وہ، اس",
    "sindhiMeaning": "هو، اهو"
  },
  "結": {
    "kanji": "結",
    "onyomi": "ケツ",
    "kunyomi": "むす.ぶ, ゆ.う",
    "englishMeaning": "tie, knot, link",
    "urduMeaning": "باندھنا، جوڑنا",
    "sindhiMeaning": "ٻڌڻ، جوڙڻ"
  },
  "婚": {
    "kanji": "婚",
    "onyomi": "コン",
    "kunyomi": "—",
    "englishMeaning": "marriage",
    "urduMeaning": "شادی",
    "sindhiMeaning": "شادي"
  },
  "自": {
    "kanji": "自",
    "onyomi": "ジ, シ",
    "kunyomi": "みずか.ら",
    "englishMeaning": "self",
    "urduMeaning": "خود",
    "sindhiMeaning": "خود"
  },
  "転": {
    "kanji": "転",
    "onyomi": "テン",
    "kunyomi": "ころ.がる, ころ.ぶ",
    "englishMeaning": "revolve, rotate, fall",
    "urduMeaning": "گھومنا، لڑھکنا",
    "sindhiMeaning": "گهمڻ، ڪرڻ"
  },
  "主": {
    "kanji": "主",
    "onyomi": "シュ",
    "kunyomi": "ぬし, おも",
    "englishMeaning": "master, main, owner",
    "urduMeaning": "آقا، اہم، مالک",
    "sindhiMeaning": "مالڪ، اهم"
  },
  "答": {
    "kanji": "答",
    "onyomi": "トウ",
    "kunyomi": "こた.える, こた.え",
    "englishMeaning": "answer, response",
    "urduMeaning": "جواب",
    "sindhiMeaning": "جواب"
  },
  "別": {
    "kanji": "別",
    "onyomi": "ベツ",
    "kunyomi": "わか.れる",
    "englishMeaning": "separate, another, distinct",
    "urduMeaning": "الگ، جدا",
    "sindhiMeaning": "الڳ، جدا"
  },
  "病": {
    "kanji": "病",
    "onyomi": "ビョウ, ヘイ",
    "kunyomi": "や.む, やまい",
    "englishMeaning": "ill, sickness",
    "urduMeaning": "بیماری",
    "sindhiMeaning": "بيماري"
  },
  "死": {
    "kanji": "死",
    "onyomi": "シ",
    "kunyomi": "し.ぬ",
    "englishMeaning": "death, die",
    "urduMeaning": "موت، مرنا",
    "sindhiMeaning": "موت، مرڻ"
  },
  "痛": {
    "kanji": "痛",
    "onyomi": "ツウ",
    "kunyomi": "いた.い, いた.む",
    "englishMeaning": "pain, ache, hurt",
    "urduMeaning": "درد، تکلیف",
    "sindhiMeaning": "درد، تڪليف"
  },
  "酒": {
    "kanji": "酒",
    "onyomi": "シュ",
    "kunyomi": "さけ, さか",
    "englishMeaning": "sake, alcohol",
    "urduMeaning": "شراب، شراب نوشی",
    "sindhiMeaning": "شراب"
  },
  "杯": {
    "kanji": "杯",
    "onyomi": "ハイ",
    "kunyomi": "さかずき",
    "englishMeaning": "cup, glass, counter for cups",
    "urduMeaning": "پیالہ، گلاس",
    "sindhiMeaning": "پيالو، گلاس"
  },
  "飛": {
    "kanji": "飛",
    "onyomi": "ヒ",
    "kunyomi": "と.ぶ, と.ばす",
    "englishMeaning": "fly, jump",
    "urduMeaning": "اڑنا، چھلانگ لگانا",
    "sindhiMeaning": "اڏرڻ، ٽپو ڏيڻ"
  },
  "機": {
    "kanji": "機",
    "onyomi": "キ",
    "kunyomi": "はた",
    "englishMeaning": "machine, mechanism, opportunity",
    "urduMeaning": "مشین، موقع",
    "sindhiMeaning": "مشين، موقعو"
  },
  "願": {
    "kanji": "願",
    "onyomi": "ガン",
    "kunyomi": "ねが(う)",
    "englishMeaning": "wish, request, petition",
    "urduMeaning": "خواہش، درخواست",
    "sindhiMeaning": "خواهش، درخواست"
  },
  "続": {
    "kanji": "続",
    "onyomi": "ゾク",
    "kunyomi": "つづ(く), つづ(ける)",
    "englishMeaning": "continue, sequence",
    "urduMeaning": "جاری رکھنا",
    "sindhiMeaning": "جاري رکڻ"
  },
  "記": {
    "kanji": "記",
    "onyomi": "キ",
    "kunyomi": "しる(す)",
    "englishMeaning": "record, chronicle, scribe",
    "urduMeaning": "ریکارڈ، لکھنا",
    "sindhiMeaning": "رڪارڊ، لکڻ"
  },
  "首": {
    "kanji": "首",
    "onyomi": "シュ",
    "kunyomi": "くび",
    "englishMeaning": "neck, head",
    "urduMeaning": "گردن، سر",
    "sindhiMeaning": "ڳچي، مٿو"
  },
  "頭": {
    "kanji": "頭",
    "onyomi": "トウ, ズ",
    "kunyomi": "あたま, かしら",
    "englishMeaning": "head, top",
    "urduMeaning": "سر، اوپر کا حصہ",
    "sindhiMeaning": "مٿو، مٿيون حصو"
  },
  "顔": {
    "kanji": "顔",
    "onyomi": "ガン",
    "kunyomi": "かお",
    "englishMeaning": "face",
    "urduMeaning": "چہرہ",
    "sindhiMeaning": "چهرو"
  },
  "感": {
    "kanji": "感",
    "onyomi": "カン",
    "kunyomi": "—",
    "englishMeaning": "feeling, sense, emotion",
    "urduMeaning": "احساس، جذبہ",
    "sindhiMeaning": "احساس، جذبو"
  },
  "探": {
    "kanji": "探",
    "onyomi": "タン",
    "kunyomi": "さが(す), さぐ(る)",
    "englishMeaning": "search, look for, investigate",
    "urduMeaning": "تلاش کرنا",
    "sindhiMeaning": "ڳولڻ"
  },
  "落": {
    "kanji": "落",
    "onyomi": "ラク",
    "kunyomi": "お(ちる), お(とす)",
    "englishMeaning": "fall, drop",
    "urduMeaning": "گرنا، گرا دینا",
    "sindhiMeaning": "ڪِرڻ"
  },
  "洗": {
    "kanji": "洗",
    "onyomi": "セン",
    "kunyomi": "あら(う)",
    "englishMeaning": "wash",
    "urduMeaning": "دھونا",
    "sindhiMeaning": "ڌوئڻ"
  },
  "冷": {
    "kanji": "冷",
    "onyomi": "レイ",
    "kunyomi": "つめ(たい), ひ(える), さ(める)",
    "englishMeaning": "cold, chill",
    "urduMeaning": "ٹھنڈا",
    "sindhiMeaning": "ٿڌو"
  },
  "汚": {
    "kanji": "汚",
    "onyomi": "オ",
    "kunyomi": "けが.れる,よご.れる,きたな.い",
    "englishMeaning": "dirty",
    "urduMeaning": "گندا",
    "sindhiMeaning": "گندو"
  },
  "太": {
    "kanji": "太",
    "onyomi": "タイ, タ",
    "kunyomi": "ふと(い), ふと(る)",
    "englishMeaning": "fat, thick, plump",
    "urduMeaning": "موٹا",
    "sindhiMeaning": "ٿلهو"
  },
  "曇": {
    "kanji": "曇",
    "onyomi": "ドン",
    "kunyomi": "くも.る",
    "englishMeaning": "cloudy",
    "urduMeaning": "بادل چھائے ہوئے",
    "sindhiMeaning": "بادل"
  },
  "神": {
    "kanji": "神",
    "onyomi": "シン, ジン",
    "kunyomi": "かみ, かん",
    "englishMeaning": "god, spirit, divine",
    "urduMeaning": "خدا، دیوتا",
    "sindhiMeaning": "خدا، ديوتا"
  },
  "建": {
    "kanji": "建",
    "onyomi": "ケン",
    "kunyomi": "た(てる), た(つ)",
    "englishMeaning": "build, establish",
    "urduMeaning": "تعمیر کرنا",
    "sindhiMeaning": "تعمير ڪرڻ"
  },
  "置": {
    "kanji": "置",
    "onyomi": "チ",
    "kunyomi": "お(く)",
    "englishMeaning": "place, put, set",
    "urduMeaning": "رکھنا",
    "sindhiMeaning": "رکڻ"
  },
  "辺": {
    "kanji": "辺",
    "onyomi": "ヘン",
    "kunyomi": "あた(り), べ",
    "englishMeaning": "vicinity, border, edge",
    "urduMeaning": "علاقہ، کنارہ",
    "sindhiMeaning": "علائقو، ڪنارو"
  },
  "黄": {
    "kanji": "黄",
    "onyomi": "オウ, コウ",
    "kunyomi": "き",
    "englishMeaning": "yellow",
    "urduMeaning": "پیلا رنگ",
    "sindhiMeaning": "پيلو رنگ"
  },
  "緒": {
    "kanji": "緒",
    "onyomi": "ショ",
    "kunyomi": "お",
    "englishMeaning": "beginning",
    "urduMeaning": "شروعات",
    "sindhiMeaning": "شروعات"
  },
  "緑": {
    "kanji": "緑",
    "onyomi": "リョク",
    "kunyomi": "みどり",
    "englishMeaning": "green",
    "urduMeaning": "سبز رنگ",
    "sindhiMeaning": "سائو رنگ"
  },
  "易": {
    "kanji": "易",
    "onyomi": "エキ,イ",
    "kunyomi": "やさ.しい",
    "englishMeaning": "easy",
    "urduMeaning": "آسان",
    "sindhiMeaning": "آسان"
  },
  "留": {
    "kanji": "留",
    "onyomi": "リュウ, ル",
    "kunyomi": "と(める), と(まる)",
    "englishMeaning": "detain, stop, stay",
    "urduMeaning": "رکنا، ٹھہرنا",
    "sindhiMeaning": "روڪڻ، ترسڻ"
  },
  "戻": {
    "kanji": "戻",
    "onyomi": "レイ",
    "kunyomi": "もど(す), もど(る)",
    "englishMeaning": "return, restore, revert",
    "urduMeaning": "واپس لانا",
    "sindhiMeaning": "واپس موٽڻ"
  },
  "起": {
    "kanji": "起",
    "onyomi": "キ",
    "kunyomi": "お(きる), お(こる), お(こす)",
    "englishMeaning": "wake up, happen, arise",
    "urduMeaning": "اٹھنا، بیدار ہونا",
    "sindhiMeaning": "اٿڻ، بيدار ٿيڻ"
  },
  "寝": {
    "kanji": "寝",
    "onyomi": "シン",
    "kunyomi": "ね(る), ね(かす)",
    "englishMeaning": "sleep, lie down",
    "urduMeaning": "سونا",
    "sindhiMeaning": "سمهڻ"
  },
  "細": {
    "kanji": "細",
    "onyomi": "サイ",
    "kunyomi": "ほそ(い), こま(かい)",
    "englishMeaning": "thin, slender, fine, detailed",
    "urduMeaning": "باریک، پتلا",
    "sindhiMeaning": "بارڪ، سنهڙو"
  },
  "載": {
    "kanji": "載",
    "onyomi": "サイ",
    "kunyomi": "の.せる",
    "englishMeaning": "to publish/load",
    "urduMeaning": "شائع کرنا/لادنا",
    "sindhiMeaning": "شائع ڪرڻ"
  },
  "締": {
    "kanji": "締",
    "onyomi": "テイ",
    "kunyomi": "し.める",
    "englishMeaning": "tighten",
    "urduMeaning": "کسنا",
    "sindhiMeaning": "بند ڪرڻ"
  },
  "甘": {
    "kanji": "甘",
    "onyomi": "カン",
    "kunyomi": "あま.い",
    "englishMeaning": "sweet",
    "urduMeaning": "میٹھا",
    "sindhiMeaning": "مٺو"
  },
  "辛": {
    "kanji": "辛",
    "onyomi": "シン",
    "kunyomi": "から.い",
    "englishMeaning": "spicy",
    "urduMeaning": "مرچ دار",
    "sindhiMeaning": "تکو"
  },
  "優": {
    "kanji": "優",
    "onyomi": "ユウ",
    "kunyomi": "やさ(しい), すぐ(れる)",
    "englishMeaning": "gentle, excellent, superior",
    "urduMeaning": "نرم، بہترین",
    "sindhiMeaning": "نرم، بهترين"
  },
  "夫": {
    "kanji": "夫",
    "onyomi": "フ, フウ",
    "kunyomi": "おっと",
    "englishMeaning": "husband, man",
    "urduMeaning": "شوہر",
    "sindhiMeaning": "مڙس"
  },
  "妻": {
    "kanji": "妻",
    "onyomi": "サイ",
    "kunyomi": "つま",
    "englishMeaning": "wife",
    "urduMeaning": "بیوی",
    "sindhiMeaning": "زال"
  },
  "誰": {
    "kanji": "誰",
    "onyomi": "スイ",
    "kunyomi": "だれ",
    "englishMeaning": "who",
    "urduMeaning": "کون",
    "sindhiMeaning": "ڪير"
  },
  "愛": {
    "kanji": "愛",
    "onyomi": "アイ",
    "kunyomi": "いと(しい)",
    "englishMeaning": "love, affection",
    "urduMeaning": "محبت",
    "sindhiMeaning": "پيار"
  },
  "笑": {
    "kanji": "笑",
    "onyomi": "ショウ",
    "kunyomi": "わら(う), え(む)",
    "englishMeaning": "laugh, smile",
    "urduMeaning": "ہنسنا، مسکرانا",
    "sindhiMeaning": "کلڻ، مسڪرائڻ"
  },
  "酸": {
    "kanji": "酸",
    "onyomi": "サン",
    "kunyomi": "す.い",
    "englishMeaning": "acid/sour",
    "urduMeaning": "تیزاب/کھٹا",
    "sindhiMeaning": "تيزاب/کٽو"
  },
  "葉": {
    "kanji": "葉",
    "onyomi": "ヨウ",
    "kunyomi": "は",
    "englishMeaning": "leaf",
    "urduMeaning": "پتہ",
    "sindhiMeaning": "پن"
  },
  "呼": {
    "kanji": "呼",
    "onyomi": "コ",
    "kunyomi": "よ.ぶ",
    "englishMeaning": "call, invite, exhale",
    "urduMeaning": "پکارنا",
    "sindhiMeaning": "سڏڻ"
  },
  "胸": {
    "kanji": "胸",
    "onyomi": "キョウ",
    "kunyomi": "むね, むな-",
    "englishMeaning": "chest, breast",
    "urduMeaning": "چھاتی",
    "sindhiMeaning": "ڇاتي"
  },
  "腰": {
    "kanji": "腰",
    "onyomi": "ヨウ",
    "kunyomi": "こし",
    "englishMeaning": "waist, loin",
    "urduMeaning": "کمر",
    "sindhiMeaning": "ڪمر"
  },
  "背": {
    "kanji": "背",
    "onyomi": "ハイ",
    "kunyomi": "せ, せい, そむ.く, そむ.ける",
    "englishMeaning": "back, stature",
    "urduMeaning": "پیٹھ",
    "sindhiMeaning": "پٺي"
  },
  "片": {
    "kanji": "片",
    "onyomi": "ヘン",
    "kunyomi": "かた-",
    "englishMeaning": "one-sided, piece",
    "urduMeaning": "ٹکڑا",
    "sindhiMeaning": "ٽڪرو"
  },
  "仮": {
    "kanji": "仮",
    "onyomi": "カ,ケ",
    "kunyomi": "かり",
    "englishMeaning": "provisional/fake",
    "urduMeaning": "عارضی/نقلی",
    "sindhiMeaning": "عارضي"
  },
  "平": {
    "kanji": "平",
    "onyomi": "ヘイ, ビョウ",
    "kunyomi": "たい.ら, ひら",
    "englishMeaning": "flat, peace",
    "urduMeaning": "ہموار",
    "sindhiMeaning": "سڌو"
  },
  "悲": {
    "kanji": "悲",
    "onyomi": "ヒ",
    "kunyomi": "かな.しい",
    "englishMeaning": "sad, sorrowful",
    "urduMeaning": "غمگین",
    "sindhiMeaning": "غمگين"
  },
  "美": {
    "kanji": "美",
    "onyomi": "ビ",
    "kunyomi": "うつく.しい",
    "englishMeaning": "beauty, beautiful",
    "urduMeaning": "خوبصورت",
    "sindhiMeaning": "سهڻو"
  },
  "授": {
    "kanji": "授",
    "onyomi": "ジュ",
    "kunyomi": "さず.ける",
    "englishMeaning": "instruct, grant",
    "urduMeaning": "سکھانا",
    "sindhiMeaning": "سيکارڻ"
  },
  "業": {
    "kanji": "業",
    "onyomi": "ギョウ, ゴウ",
    "kunyomi": "わざ",
    "englishMeaning": "business, industry, karma",
    "urduMeaning": "کام",
    "sindhiMeaning": "ڪم"
  },
  "伝": {
    "kanji": "伝",
    "onyomi": "デン",
    "kunyomi": "つた.える, つた.わる",
    "englishMeaning": "transmit, convey",
    "urduMeaning": "پہنچانا",
    "sindhiMeaning": "پھچائڻ"
  },
  "狭": {
    "kanji": "狭",
    "onyomi": "キョウ",
    "kunyomi": "せま.い",
    "englishMeaning": "narrow",
    "urduMeaning": "تنگ",
    "sindhiMeaning": "تنگ"
  },
  "触": {
    "kanji": "触",
    "onyomi": "ショク",
    "kunyomi": "ふ.れる, さわ.る",
    "englishMeaning": "touch, feel",
    "urduMeaning": "چھونا",
    "sindhiMeaning": "ڇهڻ"
  },
  "嫌": {
    "kanji": "嫌",
    "onyomi": "ケン, ゲン",
    "kunyomi": "きら.う, いや",
    "englishMeaning": "dislike, hate",
    "urduMeaning": "ناپسند کرنا",
    "sindhiMeaning": "ناپسند ڪرڻ"
  },
  "浴": {
    "kanji": "浴",
    "onyomi": "ヨク",
    "kunyomi": "あ.びる",
    "englishMeaning": "bathe",
    "urduMeaning": "نہانا",
    "sindhiMeaning": "نھائڻ"
  },
  "渇": {
    "kanji": "渇",
    "onyomi": "カツ",
    "kunyomi": "かわ.く",
    "englishMeaning": "thirst",
    "urduMeaning": "پیاس",
    "sindhiMeaning": "اڃ"
  },
  "髪": {
    "kanji": "髪",
    "onyomi": "ハツ",
    "kunyomi": "かみ",
    "englishMeaning": "hair",
    "urduMeaning": "بال",
    "sindhiMeaning": "وار"
  },
  "毛": {
    "kanji": "毛",
    "onyomi": "モウ",
    "kunyomi": "け",
    "englishMeaning": "fur, hair",
    "urduMeaning": "بال",
    "sindhiMeaning": "وار"
  },
  "肩": {
    "kanji": "肩",
    "onyomi": "ケン",
    "kunyomi": "かた",
    "englishMeaning": "shoulder",
    "urduMeaning": "کندھا",
    "sindhiMeaning": "ڪلهو"
  },
  "鼻": {
    "kanji": "鼻",
    "onyomi": "ビ",
    "kunyomi": "はな",
    "englishMeaning": "nose",
    "urduMeaning": "ناک",
    "sindhiMeaning": "نڪ"
  },
  "腕": {
    "kanji": "腕",
    "onyomi": "ワン",
    "kunyomi": "うで",
    "englishMeaning": "arm",
    "urduMeaning": "بازو",
    "sindhiMeaning": "ٻانهن"
  },
  "掛": {
    "kanji": "掛",
    "onyomi": "カイ",
    "kunyomi": "か.ける, か.かる",
    "englishMeaning": "hang, suspend",
    "urduMeaning": "لٹکانا",
    "sindhiMeaning": "لٽڪائڻ"
  },
  "僕": {
    "kanji": "僕",
    "onyomi": "ボク",
    "kunyomi": "しもべ",
    "englishMeaning": "I (male), manservant",
    "urduMeaning": "میں",
    "sindhiMeaning": "مان"
  },
  "丈": {
    "kanji": "丈",
    "onyomi": "ジョウ",
    "kunyomi": "たけ, だけ",
    "englishMeaning": "length, measure",
    "urduMeaning": "لمبائی",
    "sindhiMeaning": "اوچائي"
  },
  "風": {
    "kanji": "風",
    "onyomi": "フウ, フ",
    "kunyomi": "かぜ, かざ-",
    "englishMeaning": "wind",
    "urduMeaning": "ہوا",
    "sindhiMeaning": "هوا"
  },
  "邪": {
    "kanji": "邪",
    "onyomi": "ジャ",
    "kunyomi": "よこしま",
    "englishMeaning": "wicked, injustice, evil",
    "urduMeaning": "برائی",
    "sindhiMeaning": "برائي"
  },
  "嬉": {
    "kanji": "嬉",
    "onyomi": "キ",
    "kunyomi": "うれ.しい",
    "englishMeaning": "happy, glad",
    "urduMeaning": "خوش",
    "sindhiMeaning": "خوش"
  },
  "億": {
    "kanji": "億",
    "onyomi": "オク",
    "kunyomi": "—",
    "englishMeaning": "hundred million",
    "urduMeaning": "سو کروڑ",
    "sindhiMeaning": "سؤ ڪروڙ"
  },
  "寺": {
    "kanji": "寺",
    "onyomi": "ジ",
    "kunyomi": "てら",
    "englishMeaning": "temple",
    "urduMeaning": "مندر",
    "sindhiMeaning": "مندر"
  },
  "中": {
    "kanji": "中",
    "onyomi": "チュウ",
    "kunyomi": "なか",
    "englishMeaning": "inside, middle",
    "urduMeaning": "اندر",
    "sindhiMeaning": "اندر"
  },
  "外": {
    "kanji": "外",
    "onyomi": "ガイ, ゲ",
    "kunyomi": "そと, ほか, はず.す",
    "englishMeaning": "outside",
    "urduMeaning": "باہر",
    "sindhiMeaning": "ٻاهر"
  },
  "力": {
    "kanji": "力",
    "onyomi": "リョク, リキ",
    "kunyomi": "ちから",
    "englishMeaning": "power, strength",
    "urduMeaning": "طاقت",
    "sindhiMeaning": "طاقت"
  },
  "協": {
    "kanji": "協",
    "onyomi": "キョウ",
    "kunyomi": "—",
    "englishMeaning": "cooperation",
    "urduMeaning": "تعاون",
    "sindhiMeaning": "سهڪار"
  },
  "山": {
    "kanji": "山",
    "onyomi": "サン",
    "kunyomi": "やま",
    "englishMeaning": "mountain",
    "urduMeaning": "پہاڑ",
    "sindhiMeaning": "پهاڙ"
  },
  "川": {
    "kanji": "川",
    "onyomi": "セン",
    "kunyomi": "かわ",
    "englishMeaning": "river",
    "urduMeaning": "دریا",
    "sindhiMeaning": "درياهه"
  },
  "海": {
    "kanji": "海",
    "onyomi": "カイ",
    "kunyomi": "うみ",
    "englishMeaning": "sea",
    "urduMeaning": "سمندر",
    "sindhiMeaning": "سمنڊ"
  },
  "毎": {
    "kanji": "毎",
    "onyomi": "マイ",
    "kunyomi": "ごと",
    "englishMeaning": "every",
    "urduMeaning": "ہر",
    "sindhiMeaning": "هر"
  },
  "石": {
    "kanji": "石",
    "onyomi": "セキ, シャク, コク",
    "kunyomi": "いし",
    "englishMeaning": "stone",
    "urduMeaning": "پتھر",
    "sindhiMeaning": "پٿر"
  },
  "田": {
    "kanji": "田",
    "onyomi": "デン",
    "kunyomi": "た",
    "englishMeaning": "rice field",
    "urduMeaning": "کھیت",
    "sindhiMeaning": "پوک"
  },
  "花": {
    "kanji": "花",
    "onyomi": "カ",
    "kunyomi": "はな",
    "englishMeaning": "flower",
    "urduMeaning": "پھول",
    "sindhiMeaning": "گل"
  },
  "林": {
    "kanji": "林",
    "onyomi": "リン",
    "kunyomi": "はやし",
    "englishMeaning": "woods, grove",
    "urduMeaning": "جنگل",
    "sindhiMeaning": "جهنگ"
  },
  "森": {
    "kanji": "森",
    "onyomi": "シン",
    "kunyomi": "もり",
    "englishMeaning": "forest",
    "urduMeaning": "جنگل",
    "sindhiMeaning": "جنگل"
  },
  "内": {
    "kanji": "内",
    "onyomi": "ナイ",
    "kunyomi": "うち",
    "englishMeaning": "inside",
    "urduMeaning": "اندر",
    "sindhiMeaning": "اندر"
  },
  "客": {
    "kanji": "客",
    "onyomi": "キャク, カク",
    "kunyomi": "—",
    "englishMeaning": "guest, customer",
    "urduMeaning": "مہمان",
    "sindhiMeaning": "مهمان"
  },
  "雨": {
    "kanji": "雨",
    "onyomi": "ウ",
    "kunyomi": "あめ, あま",
    "englishMeaning": "rain",
    "urduMeaning": "بارش",
    "sindhiMeaning": "مينهن"
  },
  "雪": {
    "kanji": "雪",
    "onyomi": "セツ",
    "kunyomi": "ゆき",
    "englishMeaning": "snow",
    "urduMeaning": "برف",
    "sindhiMeaning": "برف"
  },
  "青": {
    "kanji": "青",
    "onyomi": "セイ, ショウ",
    "kunyomi": "あお",
    "englishMeaning": "blue",
    "urduMeaning": "نیلا",
    "sindhiMeaning": "نيرو"
  },
  "明": {
    "kanji": "明",
    "onyomi": "メイ, ミョウ",
    "kunyomi": "あか.るい, あ.ける",
    "englishMeaning": "bright, light",
    "urduMeaning": "روشن",
    "sindhiMeaning": "روشن"
  },
  "暗": {
    "kanji": "暗",
    "onyomi": "アン",
    "kunyomi": "くら.い",
    "englishMeaning": "dark",
    "urduMeaning": "اندھیرا",
    "sindhiMeaning": "اونداهو"
  },
  "東": {
    "kanji": "東",
    "onyomi": "トウ",
    "kunyomi": "ひがし",
    "englishMeaning": "east",
    "urduMeaning": "مشرق",
    "sindhiMeaning": "اوڀر"
  },
  "西": {
    "kanji": "西",
    "onyomi": "セイ, サイ",
    "kunyomi": "にし",
    "englishMeaning": "west",
    "urduMeaning": "مغرب",
    "sindhiMeaning": "اولهه"
  },
  "南": {
    "kanji": "南",
    "onyomi": "ナン",
    "kunyomi": "みなみ",
    "englishMeaning": "south",
    "urduMeaning": "جنوب",
    "sindhiMeaning": "ڏکڻ"
  },
  "北": {
    "kanji": "北",
    "onyomi": "ホク",
    "kunyomi": "きた",
    "englishMeaning": "north",
    "urduMeaning": "شمال",
    "sindhiMeaning": "اتر"
  },
  "向": {
    "kanji": "向",
    "onyomi": "コウ",
    "kunyomi": "む.く, む.こう",
    "englishMeaning": "face, toward",
    "urduMeaning": "طرف",
    "sindhiMeaning": "طرف"
  },
  "最": {
    "kanji": "最",
    "onyomi": "サイ",
    "kunyomi": "もっと.も",
    "englishMeaning": "most",
    "urduMeaning": "سب سے زیادہ",
    "sindhiMeaning": "سڀ کان وڌيڪ"
  },
  "初": {
    "kanji": "初",
    "onyomi": "ショ",
    "kunyomi": "はじ.め, はつ",
    "englishMeaning": "first",
    "urduMeaning": "پہلا",
    "sindhiMeaning": "پريون"
  },
  "牛": {
    "kanji": "牛",
    "onyomi": "ギュウ",
    "kunyomi": "うし",
    "englishMeaning": "cow",
    "urduMeaning": "گائے",
    "sindhiMeaning": "ڳئون"
  },
  "半": {
    "kanji": "半",
    "onyomi": "ハン",
    "kunyomi": "なか.ば",
    "englishMeaning": "half",
    "urduMeaning": "آدھا",
    "sindhiMeaning": "اڌ"
  },
  "夕": {
    "kanji": "夕",
    "onyomi": "セキ",
    "kunyomi": "ゆう",
    "englishMeaning": "evening",
    "urduMeaning": "شام",
    "sindhiMeaning": "شام"
  },
  "語": {
    "kanji": "語",
    "onyomi": "ゴ",
    "kunyomi": "かた.る",
    "englishMeaning": "word/language",
    "urduMeaning": "لفظ/زبان",
    "sindhiMeaning": "لفظ/ٻولي"
  },
  "英": {
    "kanji": "英",
    "onyomi": "エイ",
    "kunyomi": "—",
    "englishMeaning": "English, England",
    "urduMeaning": "انگریزی",
    "sindhiMeaning": "انگريزي"
  },
  "文": {
    "kanji": "文",
    "onyomi": "ブン, モン",
    "kunyomi": "ふみ, あや",
    "englishMeaning": "sentence/writing",
    "urduMeaning": "جملہ/لکھائی",
    "sindhiMeaning": "جملو/لکت"
  },
  "社": {
    "kanji": "社",
    "onyomi": "シャ",
    "kunyomi": "やしろ",
    "englishMeaning": "company/shrine",
    "urduMeaning": "کمپنی/مندر",
    "sindhiMeaning": "ڪمپني/منڌر"
  },
  "員": {
    "kanji": "員",
    "onyomi": "イン",
    "kunyomi": "—",
    "englishMeaning": "member",
    "urduMeaning": "رکن",
    "sindhiMeaning": "رڪن"
  },
  "故": {
    "kanji": "故",
    "onyomi": "コ",
    "kunyomi": "ゆえ",
    "englishMeaning": "reason, therefore, late",
    "urduMeaning": "وجہ",
    "sindhiMeaning": "سبب"
  },
  "工": {
    "kanji": "工",
    "onyomi": "コウ, ク",
    "kunyomi": "—",
    "englishMeaning": "craft, construction",
    "urduMeaning": "کام",
    "sindhiMeaning": "ڪم"
  },
  "通": {
    "kanji": "通",
    "onyomi": "ツウ",
    "kunyomi": "とおる, かよる",
    "englishMeaning": "traffic, pass through",
    "urduMeaning": "گزرنا",
    "sindhiMeaning": "گذرڻ"
  },
  "交": {
    "kanji": "交",
    "onyomi": "コウ",
    "kunyomi": "まじる, かわる",
    "englishMeaning": "exchange, intersection",
    "urduMeaning": "تبادلہ",
    "sindhiMeaning": "مٽاسٽا"
  },
  "路": {
    "kanji": "路",
    "onyomi": "ロ",
    "kunyomi": "じ",
    "englishMeaning": "path, road",
    "urduMeaning": "راستہ",
    "sindhiMeaning": "رستو"
  },
  "地": {
    "kanji": "地",
    "onyomi": "チ, ジ",
    "kunyomi": "—",
    "englishMeaning": "earth, ground",
    "urduMeaning": "زمین",
    "sindhiMeaning": "زمين"
  },
  "渡": {
    "kanji": "渡",
    "onyomi": "ト",
    "kunyomi": "わたる",
    "englishMeaning": "cross, transit",
    "urduMeaning": "عبور کرنا",
    "sindhiMeaning": "پار ڪرڻ"
  },
  "度": {
    "kanji": "度",
    "onyomi": "ド, ト",
    "kunyomi": "たび",
    "englishMeaning": "degree, frequency, time",
    "urduMeaning": "درجہ",
    "sindhiMeaning": "درجو"
  },
  "世": {
    "kanji": "世",
    "onyomi": "セ, セイ",
    "kunyomi": "よ",
    "englishMeaning": "world, generation",
    "urduMeaning": "دنیا",
    "sindhiMeaning": "دنيا"
  },
  "界": {
    "kanji": "界",
    "onyomi": "カイ",
    "kunyomi": "—",
    "englishMeaning": "world, boundary",
    "urduMeaning": "دنیا",
    "sindhiMeaning": "دنيا"
  },
  "黒": {
    "kanji": "黒",
    "onyomi": "コク",
    "kunyomi": "くろ",
    "englishMeaning": "black",
    "urduMeaning": "کالا",
    "sindhiMeaning": "ڪارو"
  },
  "銀": {
    "kanji": "銀",
    "onyomi": "ギン",
    "kunyomi": "しろがね",
    "englishMeaning": "silver",
    "urduMeaning": "چاندی",
    "sindhiMeaning": "چاندي"
  },
  "鉄": {
    "kanji": "鉄",
    "onyomi": "テツ",
    "kunyomi": "くろがね",
    "englishMeaning": "iron",
    "urduMeaning": "لوہا",
    "sindhiMeaning": "لوهه"
  },
  "肉": {
    "kanji": "肉",
    "onyomi": "ニク",
    "kunyomi": "—",
    "englishMeaning": "meat, flesh",
    "urduMeaning": "گوشت",
    "sindhiMeaning": "گوشت"
  },
  "魚": {
    "kanji": "魚",
    "onyomi": "ギョ",
    "kunyomi": "うお, さかな",
    "englishMeaning": "fish",
    "urduMeaning": "مچھلی",
    "sindhiMeaning": "مڇي"
  },
  "野": {
    "kanji": "野",
    "onyomi": "ヤ",
    "kunyomi": "の",
    "englishMeaning": "field, plain",
    "urduMeaning": "میدان",
    "sindhiMeaning": "ميدان"
  },
  "菜": {
    "kanji": "菜",
    "onyomi": "サイ",
    "kunyomi": "な",
    "englishMeaning": "vegetable, greens",
    "urduMeaning": "سبزی",
    "sindhiMeaning": "سبزي"
  },
  "味": {
    "kanji": "味",
    "onyomi": "ミ",
    "kunyomi": "あじ",
    "englishMeaning": "flavor, taste",
    "urduMeaning": "ذائقہ",
    "sindhiMeaning": "ذائقو"
  },
  "未": {
    "kanji": "未",
    "onyomi": "ミ",
    "kunyomi": "いま",
    "englishMeaning": "not yet",
    "urduMeaning": "ابھی نہیں",
    "sindhiMeaning": "اڃا نه"
  },
  "末": {
    "kanji": "末",
    "onyomi": "マツ",
    "kunyomi": "すえ",
    "englishMeaning": "end, tip",
    "urduMeaning": "اختتام",
    "sindhiMeaning": "آخر"
  },
  "料": {
    "kanji": "料",
    "onyomi": "リョウ",
    "kunyomi": "—",
    "englishMeaning": "ingredients, fee",
    "urduMeaning": "فیس, اجزاء",
    "sindhiMeaning": "فيس, جزا"
  },
  "理": {
    "kanji": "理",
    "onyomi": "リ",
    "kunyomi": "ことわり",
    "englishMeaning": "reason, logic",
    "urduMeaning": "وجہ",
    "sindhiMeaning": "دليل"
  },
  "用": {
    "kanji": "用",
    "onyomi": "ヨウ",
    "kunyomi": "もちいる",
    "englishMeaning": "use, business",
    "urduMeaning": "استعمال",
    "sindhiMeaning": "استعمال"
  },
  "費": {
    "kanji": "費",
    "onyomi": "ヒ",
    "kunyomi": "ついやす",
    "englishMeaning": "cost, expense",
    "urduMeaning": "خرچ",
    "sindhiMeaning": "خرچ"
  },
  "商": {
    "kanji": "商",
    "onyomi": "ショウ",
    "kunyomi": "あきなう",
    "englishMeaning": "trade, commerce",
    "urduMeaning": "تجارت",
    "sindhiMeaning": "تجارت"
  },
  "品": {
    "kanji": "品",
    "onyomi": "ヒン",
    "kunyomi": "しな",
    "englishMeaning": "goods, article",
    "urduMeaning": "چیز",
    "sindhiMeaning": "شيون"
  },
  "販": {
    "kanji": "販",
    "onyomi": "ハン",
    "kunyomi": "—",
    "englishMeaning": "sell, sales",
    "urduMeaning": "فروخت",
    "sindhiMeaning": "وڪرو"
  },
  "階": {
    "kanji": "階",
    "onyomi": "カイ",
    "kunyomi": "—",
    "englishMeaning": "floor, stairs",
    "urduMeaning": "منزل",
    "sindhiMeaning": "منزل"
  },
  "段": {
    "kanji": "段",
    "onyomi": "ダン",
    "kunyomi": "—",
    "englishMeaning": "step, grade",
    "urduMeaning": "درجہ",
    "sindhiMeaning": "درجو"
  },
  "値": {
    "kanji": "値",
    "onyomi": "チ",
    "kunyomi": "あたい, ね",
    "englishMeaning": "value, price",
    "urduMeaning": "قیمت",
    "sindhiMeaning": "قيمت"
  },
  "価": {
    "kanji": "価",
    "onyomi": "カ",
    "kunyomi": "あたい",
    "englishMeaning": "value, price",
    "urduMeaning": "قیمت",
    "sindhiMeaning": "قيمت"
  },
  "格": {
    "kanji": "格",
    "onyomi": "カク",
    "kunyomi": "—",
    "englishMeaning": "status, rank, price",
    "urduMeaning": "درجہ",
    "sindhiMeaning": "درجو"
  },
  "季": {
    "kanji": "季",
    "onyomi": "キ",
    "kunyomi": "—",
    "englishMeaning": "seasons",
    "urduMeaning": "موسم",
    "sindhiMeaning": "موسم"
  },
  "温": {
    "kanji": "温",
    "onyomi": "オン",
    "kunyomi": "あたた.かい",
    "englishMeaning": "warm",
    "urduMeaning": "گرم",
    "sindhiMeaning": "گرم"
  },
  "台": {
    "kanji": "台",
    "onyomi": "ダイ, タイ",
    "kunyomi": "—",
    "englishMeaning": "stand, pedestal, counter for machines",
    "urduMeaning": "اسٹینڈ، بنیاد",
    "sindhiMeaning": "اسٽينڊ، بنياد"
  },
  "情": {
    "kanji": "情",
    "onyomi": "ジョウ, セイ",
    "kunyomi": "なさ.け",
    "englishMeaning": "feelings, emotion, sympathy",
    "urduMeaning": "احساس، جذبات",
    "sindhiMeaning": "احساس، جذبا"
  },
  "報": {
    "kanji": "報",
    "onyomi": "ホウ",
    "kunyomi": "むく.いる",
    "englishMeaning": "report, news, reward",
    "urduMeaning": "رپورٹ، خبر",
    "sindhiMeaning": "رپورٽ، خبر"
  },
  "告": {
    "kanji": "告",
    "onyomi": "コク",
    "kunyomi": "つ.げる",
    "englishMeaning": "announce, inform",
    "urduMeaning": "اعلان، اطلاع",
    "sindhiMeaning": "اعلان، اطلاع"
  },
  "心": {
    "kanji": "心",
    "onyomi": "シン",
    "kunyomi": "こころ",
    "englishMeaning": "heart, mind, spirit",
    "urduMeaning": "دل، ذہن",
    "sindhiMeaning": "دل، ذهن"
  },
  "解": {
    "kanji": "解",
    "onyomi": "カイ, ゲ",
    "kunyomi": "と.く, と.ける, わかる",
    "englishMeaning": "solve, understand, untie",
    "urduMeaning": "حل کرنا، سمجھنا",
    "sindhiMeaning": "حل ڪرڻ، سمجهڻ"
  },
  "能": {
    "kanji": "能",
    "onyomi": "ノウ",
    "kunyomi": "—",
    "englishMeaning": "ability, skill, talent",
    "urduMeaning": "صلاحیت، قابلیت",
    "sindhiMeaning": "صلاحيت، قابليت"
  },
  "可": {
    "kanji": "可",
    "onyomi": "カ",
    "kunyomi": "—",
    "englishMeaning": "possible, acceptable",
    "urduMeaning": "ممکن، قابل قبول",
    "sindhiMeaning": "ممڪن، قابل قبول"
  },
  "郵": {
    "kanji": "郵",
    "onyomi": "ユウ",
    "kunyomi": "—",
    "englishMeaning": "mail, post",
    "urduMeaning": "ڈاک",
    "sindhiMeaning": "ڊاڪ"
  },
  "便": {
    "kanji": "便",
    "onyomi": "ベン, ビン",
    "kunyomi": "たよ.り",
    "englishMeaning": "convenience, mail, flight",
    "urduMeaning": "سہولت، ڈاک",
    "sindhiMeaning": "سھولت، ڊاڪ"
  },
  "不": {
    "kanji": "不",
    "onyomi": "フ, ブ",
    "kunyomi": "—",
    "englishMeaning": "negative prefix, non-, bad",
    "urduMeaning": "نفی، غیر",
    "sindhiMeaning": "نفي، غير"
  },
  "局": {
    "kanji": "局",
    "onyomi": "キョク",
    "kunyomi": "—",
    "englishMeaning": "bureau, office, department",
    "urduMeaning": "بیورو، دفتر",
    "sindhiMeaning": "بيورو، دفتر"
  },
  "号": {
    "kanji": "号",
    "onyomi": "ゴウ",
    "kunyomi": "—",
    "englishMeaning": "number, signal, issue",
    "urduMeaning": "نمبر، اشارہ",
    "sindhiMeaning": "نمبر، اشارو"
  },
  "所": {
    "kanji": "所",
    "onyomi": "ショ",
    "kunyomi": "ところ",
    "englishMeaning": "place",
    "urduMeaning": "جگہ",
    "sindhiMeaning": "جڳهه"
  },
  "有": {
    "kanji": "有",
    "onyomi": "ユウ, ウ",
    "kunyomi": "あ.る",
    "englishMeaning": "possess, have, exist",
    "urduMeaning": "رکھنا، موجود ہونا",
    "sindhiMeaning": "رکڻ، موجود ھجڻ"
  },
  "氏": {
    "kanji": "氏",
    "onyomi": "シ",
    "kunyomi": "うじ",
    "englishMeaning": "Mr./Ms., family name",
    "urduMeaning": "جناب، خاندانی نام",
    "sindhiMeaning": "جناب، خانداني نالو"
  },
  "各": {
    "kanji": "各",
    "onyomi": "カク",
    "kunyomi": "おのおの",
    "englishMeaning": "each, every",
    "urduMeaning": "ہر ایک",
    "sindhiMeaning": "ھر ھڪ"
  },
  "町": {
    "kanji": "町",
    "onyomi": "チョウ",
    "kunyomi": "まち",
    "englishMeaning": "town, street",
    "urduMeaning": "قصبہ، شہر",
    "sindhiMeaning": "شھر، ڳوٺ"
  },
  "都": {
    "kanji": "都",
    "onyomi": "ト, ツ",
    "kunyomi": "みやこ",
    "englishMeaning": "capital city, metropolis",
    "urduMeaning": "دارالحکومت",
    "sindhiMeaning": "دارالحڪومت"
  },
  "市": {
    "kanji": "市",
    "onyomi": "シ",
    "kunyomi": "いち",
    "englishMeaning": "city, market",
    "urduMeaning": "شہر، بازار",
    "sindhiMeaning": "شھر، بازار"
  },
  "荷": {
    "kanji": "荷",
    "onyomi": "カ",
    "kunyomi": "に",
    "englishMeaning": "baggage, load, cargo",
    "urduMeaning": "سامان، بوجھ",
    "sindhiMeaning": "سامان، ٻوجھ"
  },
  "配": {
    "kanji": "配",
    "onyomi": "ハイ",
    "kunyomi": "くば.る",
    "englishMeaning": "distribute, deliver",
    "urduMeaning": "تقسیم کرنا، پہنچانا",
    "sindhiMeaning": "تقسيم ڪرڻ، پھچائڻ"
  },
  "受": {
    "kanji": "受",
    "onyomi": "ジュ",
    "kunyomi": "う.ける",
    "englishMeaning": "receive, accept",
    "urduMeaning": "وصول کرنا، قبول کرنا",
    "sindhiMeaning": "وصول ڪرڻ، قبول ڪرڻ"
  },
  "届": {
    "kanji": "届",
    "onyomi": "—",
    "kunyomi": "とど.く, とど.ける",
    "englishMeaning": "deliver, reach, notify",
    "urduMeaning": "پہنچانا، اطلاع دینا",
    "sindhiMeaning": "پھچائڻ، اطلاع ڏيڻ"
  },
  "打": {
    "kanji": "打",
    "onyomi": "ダ",
    "kunyomi": "う.つ",
    "englishMeaning": "hit, strike",
    "urduMeaning": "مارنا، پیٹنا",
    "sindhiMeaning": "مارڻ، پٽڻ"
  },
  "投": {
    "kanji": "投",
    "onyomi": "トウ",
    "kunyomi": "な.げる",
    "englishMeaning": "throw, cast",
    "urduMeaning": "پھینکنا",
    "sindhiMeaning": "اڇلڻ"
  },
  "性": {
    "kanji": "性",
    "onyomi": "セイ, ショウ",
    "kunyomi": "さが",
    "englishMeaning": "gender, nature, property",
    "urduMeaning": "جنس، فطرت",
    "sindhiMeaning": "جنس، فطرت"
  },
  "産": {
    "kanji": "産",
    "onyomi": "サン",
    "kunyomi": "う.む, う.まれる",
    "englishMeaning": "production, birth, property",
    "urduMeaning": "پیداوار، پیدائش",
    "sindhiMeaning": "پيداوار، پيدائش"
  },
  "活": {
    "kanji": "活",
    "onyomi": "カツ",
    "kunyomi": "い.きる, い.かす, い.ける",
    "englishMeaning": "lively, resuscitation, living, active",
    "urduMeaning": "زندہ، متحرک",
    "sindhiMeaning": "زنده، سرگرم"
  },
  "徒": {
    "kanji": "徒",
    "onyomi": "ト",
    "kunyomi": "いたずら",
    "englishMeaning": "junior, vanity, useless",
    "urduMeaning": "شاگرد، فضول",
    "sindhiMeaning": "شاگرد، بيڪار"
  },
  "育": {
    "kanji": "育",
    "onyomi": "イク",
    "kunyomi": "そだ.つ, そだ.ち, そだ.てる, はぐく.む",
    "englishMeaning": "bring up, grow up, raise",
    "urduMeaning": "پرورش کرنا، تربیت دینا",
    "sindhiMeaning": "پرورش ڪرڻ، پالڻ"
  },
  "制": {
    "kanji": "制",
    "onyomi": "セイ",
    "kunyomi": "—",
    "englishMeaning": "system, law, rule",
    "urduMeaning": "نظام، قانون",
    "sindhiMeaning": "نظام، قانون"
  },
  "押": {
    "kanji": "押",
    "onyomi": "オウ",
    "kunyomi": "お.す, お.さえる",
    "englishMeaning": "push, seal, stamp",
    "urduMeaning": "دبانا، مہر لگانا",
    "sindhiMeaning": "دٻائڻ، مهر هڻڻ"
  },
  "練": {
    "kanji": "練",
    "onyomi": "レン",
    "kunyomi": "ね.る, ね.り",
    "englishMeaning": "practice, gloss, refine",
    "urduMeaning": "مشق کرنا، نکھارنا",
    "sindhiMeaning": "مشق ڪرڻ، سڌارڻ"
  },
  "習": {
    "kanji": "習",
    "onyomi": "シュウ",
    "kunyomi": "なら.う, なら.い",
    "englishMeaning": "learn",
    "urduMeaning": "سیکھنا",
    "sindhiMeaning": "سکڻ"
  },
  "慣": {
    "kanji": "慣",
    "onyomi": "カン",
    "kunyomi": "な.れる, な.らす",
    "englishMeaning": "accustomed, get used to",
    "urduMeaning": "عادی ہونا",
    "sindhiMeaning": "عادي ٿيڻ"
  },
  "研": {
    "kanji": "研",
    "onyomi": "ケン",
    "kunyomi": "と.ぐ",
    "englishMeaning": "polish, study, sharpen",
    "urduMeaning": "مطالعہ کرنا، پالش کرنا",
    "sindhiMeaning": "مطالعو ڪرڻ، چمڪائڻ"
  },
  "究": {
    "kanji": "究",
    "onyomi": "キュウ",
    "kunyomi": "きわ.める",
    "englishMeaning": "research, investigate",
    "urduMeaning": "تحقیق کرنا",
    "sindhiMeaning": "تحقيق ڪرڻ"
  },
  "試": {
    "kanji": "試",
    "onyomi": "シ",
    "kunyomi": "こころ.みる, ため.す",
    "englishMeaning": "test, try, experiment",
    "urduMeaning": "آزمائش، امتحان",
    "sindhiMeaning": "آزمائش، امتحان"
  },
  "験": {
    "kanji": "験",
    "onyomi": "ケン",
    "kunyomi": "—",
    "englishMeaning": "verification, effect, testing",
    "urduMeaning": "امتحان، تجربہ",
    "sindhiMeaning": "امتحان، تجربو"
  },
  "題": {
    "kanji": "題",
    "onyomi": "ダイ",
    "kunyomi": "—",
    "englishMeaning": "topic, subject, problem",
    "urduMeaning": "موضوع، عنوان",
    "sindhiMeaning": "موضوع، عنوان"
  },
  "簡": {
    "kanji": "簡",
    "onyomi": "カン",
    "kunyomi": "—",
    "englishMeaning": "simplicity, brevity",
    "urduMeaning": "سادگی، مختصر",
    "sindhiMeaning": "سادگي، مختصر"
  },
  "単": {
    "kanji": "単",
    "onyomi": "タン",
    "kunyomi": "—",
    "englishMeaning": "simple, one, single",
    "urduMeaning": "آسان، اکیلا",
    "sindhiMeaning": "سادو، اڪيلو"
  },
  "複": {
    "kanji": "複",
    "onyomi": "フク",
    "kunyomi": "—",
    "englishMeaning": "duplicate, complex, compound",
    "urduMeaning": "پیچیدہ، دوہرا",
    "sindhiMeaning": "پيچيده، ٻهڻو"
  },
  "雑": {
    "kanji": "雑",
    "onyomi": "ザツ, ゾウ",
    "kunyomi": "まじ.える",
    "englishMeaning": "miscellaneous, coarse",
    "urduMeaning": "متفرق، گڈمڈ",
    "sindhiMeaning": "متفرق، گڏيل"
  },
  "回": {
    "kanji": "回",
    "onyomi": "カイ, エ",
    "kunyomi": "まわ.る, まわ.す",
    "englishMeaning": "times, round, revolve",
    "urduMeaning": "چکر، بار",
    "sindhiMeaning": "چڪر، دفعو"
  },
  "個": {
    "kanji": "個",
    "onyomi": "コ",
    "kunyomi": "—",
    "englishMeaning": "individual, counter for objects",
    "urduMeaning": "انفرادی، عدد",
    "sindhiMeaning": "انفرادي، عدد"
  },
  "担": {
    "kanji": "担",
    "onyomi": "タン",
    "kunyomi": "かつ.ぐ, にな.う",
    "englishMeaning": "shouldering, carry, bear",
    "urduMeaning": "ذمہ داری، اٹھانا",
    "sindhiMeaning": "ذميداري، کڻڻ"
  },
  "然": {
    "kanji": "然",
    "onyomi": "ゼン, ネン",
    "kunyomi": "しか.る, しか.り, さ",
    "englishMeaning": "nature, sort of, like that",
    "urduMeaning": "قدرتی، ایسا",
    "sindhiMeaning": "قدرتي، اهڙو"
  },
  "法": {
    "kanji": "法",
    "onyomi": "ホウ, ハッ",
    "kunyomi": "のり",
    "englishMeaning": "law, method, rule",
    "urduMeaning": "قانون، طریقہ",
    "sindhiMeaning": "قانون، طريقو"
  },
  "律": {
    "kanji": "律",
    "onyomi": "リツ, リチ",
    "kunyomi": "—",
    "englishMeaning": "law, rhythm, regulation",
    "urduMeaning": "قانون، اصول",
    "sindhiMeaning": "قانون، اصول"
  },
  "規": {
    "kanji": "規",
    "onyomi": "キ",
    "kunyomi": "—",
    "englishMeaning": "standard, measure, rule",
    "urduMeaning": "معیار، قاعدہ",
    "sindhiMeaning": "معيار، قاعدو"
  },
  "則": {
    "kanji": "則",
    "onyomi": "ソク",
    "kunyomi": "のっと.る",
    "englishMeaning": "rule, standard, follow",
    "urduMeaning": "اصول، قاعدہ",
    "sindhiMeaning": "اصول، قاعدو"
  },
  "経": {
    "kanji": "経",
    "onyomi": "ケイ, キョウ",
    "kunyomi": "へ.る, た.つ",
    "englishMeaning": "manage, sutra, longitude",
    "urduMeaning": "معیشت، گزرنا",
    "sindhiMeaning": "معيشت، گذرڻ"
  },
  "済": {
    "kanji": "済",
    "onyomi": "サイ",
    "kunyomi": "す.む, す.ます",
    "englishMeaning": "settle, finish, relief",
    "urduMeaning": "ختم کرنا، ادائیگی",
    "sindhiMeaning": "ختم ڪرڻ، ادائگي"
  },
  "営": {
    "kanji": "営",
    "onyomi": "エイ",
    "kunyomi": "いとな.む",
    "englishMeaning": "manage, operate, business",
    "urduMeaning": "انتظام کرنا، کاروبار",
    "sindhiMeaning": "انتظام ڪرڻ، ڪاروبار"
  },
  "株": {
    "kanji": "株",
    "onyomi": "シュ",
    "kunyomi": "かぶ",
    "englishMeaning": "stocks, share, stump",
    "urduMeaning": "حصص، اسٹاک",
    "sindhiMeaning": "حصص، اسٽاڪ"
  },
  "企": {
    "kanji": "企",
    "onyomi": "キ",
    "kunyomi": "くわだ.てる",
    "englishMeaning": "undertake, plan, project",
    "urduMeaning": "منصوبہ بندی کرنا",
    "sindhiMeaning": "منصوبابندي ڪرڻ"
  },
  "利": {
    "kanji": "利",
    "onyomi": "リ",
    "kunyomi": "き.く",
    "englishMeaning": "profit, benefit, interest",
    "urduMeaning": "فائدہ، منافع",
    "sindhiMeaning": "فائدو، منافعو"
  },
  "技": {
    "kanji": "技",
    "onyomi": "ギ",
    "kunyomi": "わざ",
    "englishMeaning": "technique, art, skill",
    "urduMeaning": "تکنیک، ہنر",
    "sindhiMeaning": "ٽيڪنڪ، هنر"
  },
  "術": {
    "kanji": "術",
    "onyomi": "ジュツ",
    "kunyomi": "すべ",
    "englishMeaning": "art, technique, magic",
    "urduMeaning": "فن، مہارت",
    "sindhiMeaning": "فن، مهارت"
  },
  "製": {
    "kanji": "製",
    "onyomi": "セイ",
    "kunyomi": "—",
    "englishMeaning": "manufacture, production",
    "urduMeaning": "بنانا، تیاری",
    "sindhiMeaning": "ٺاهڻ، تياري"
  },
  "造": {
    "kanji": "造",
    "onyomi": "ゾウ",
    "kunyomi": "つく.る",
    "englishMeaning": "create, build, make",
    "urduMeaning": "تعمیر کرنا، بنانا",
    "sindhiMeaning": "تعمير ڪرڻ، ٺاهڻ"
  },
  "必": {
    "kanji": "必",
    "onyomi": "ヒツ",
    "kunyomi": "かなら.ず",
    "englishMeaning": "invariably, certain",
    "urduMeaning": "ضرور، لازمی",
    "sindhiMeaning": "ضرور، لازمي"
  },
  "求": {
    "kanji": "求",
    "onyomi": "キュウ",
    "kunyomi": "もと.める",
    "englishMeaning": "request, want, seek",
    "urduMeaning": "مانگنا، تلاش کرنا",
    "sindhiMeaning": "گهُرڻ، تلاش ڪرڻ"
  },
  "算": {
    "kanji": "算",
    "onyomi": "サン",
    "kunyomi": "—",
    "englishMeaning": "calculate, count, abacus",
    "urduMeaning": "حساب کرنا",
    "sindhiMeaning": "حساب ڪرڻ"
  },
  "差": {
    "kanji": "差",
    "onyomi": "サ",
    "kunyomi": "さ.す",
    "englishMeaning": "distinction, difference, gap",
    "urduMeaning": "فرق، امتیاز",
    "sindhiMeaning": "فرق، امتياز"
  },
  "点": {
    "kanji": "点",
    "onyomi": "テン",
    "kunyomi": "つ.く, つ.ける",
    "englishMeaning": "point, dot, mark",
    "urduMeaning": "نقطہ، نشان",
    "sindhiMeaning": "نقطو، نشان"
  },
  "割": {
    "kanji": "割",
    "onyomi": "カツ",
    "kunyomi": "わ.る, わ.り, わり",
    "englishMeaning": "proportion, divide, cut",
    "urduMeaning": "تقسیم کرنا، تناسب",
    "sindhiMeaning": "تقسيم ڪرڻ، تناسب"
  },
  "残": {
    "kanji": "残",
    "onyomi": "ザン",
    "kunyomi": "のこ.る, のこ.す",
    "englishMeaning": "remainder, leftover, remnant",
    "urduMeaning": "باقی، بچا ہوا",
    "sindhiMeaning": "باقي، بچيل"
  },
  "返": {
    "kanji": "返",
    "onyomi": "ヘン",
    "kunyomi": "かえ.す, かえ.る",
    "englishMeaning": "return, answer, repay",
    "urduMeaning": "واپس کرنا",
    "sindhiMeaning": "واپس ڪرڻ"
  },
  "借": {
    "kanji": "借",
    "onyomi": "シャク",
    "kunyomi": "か.る",
    "englishMeaning": "borrow, rent",
    "urduMeaning": "ادھار لینا",
    "sindhiMeaning": "اڌارو وٺڻ"
  },
  "貸": {
    "kanji": "貸",
    "onyomi": "タイ",
    "kunyomi": "か.す",
    "englishMeaning": "lend, loan",
    "urduMeaning": "ادھار دینا",
    "sindhiMeaning": "اڌارو ڏيڻ"
  },
  "申": {
    "kanji": "申",
    "onyomi": "シン",
    "kunyomi": "もう.す",
    "englishMeaning": "say, speak, sign",
    "urduMeaning": "کہنا، عرض کرنا",
    "sindhiMeaning": "چوڻ، عرض ڪرڻ"
  },
  "込": {
    "kanji": "込",
    "onyomi": "—",
    "kunyomi": "こ.む, こ.める",
    "englishMeaning": "included, crowd, into",
    "urduMeaning": "شامل ہونا، اندر",
    "sindhiMeaning": "شامل ٿيڻ، اندر"
  },
  "期": {
    "kanji": "期",
    "onyomi": "キ, ゴ",
    "kunyomi": "—",
    "englishMeaning": "period, term, time",
    "urduMeaning": "مدت، وقت",
    "sindhiMeaning": "مدت، وقت"
  },
  "限": {
    "kanji": "限",
    "onyomi": "ゲン",
    "kunyomi": "かぎ.る, かぎ.り",
    "englishMeaning": "limit, restrict",
    "urduMeaning": "حد، پابندی",
    "sindhiMeaning": "حد، پابندي"
  },
  "急": {
    "kanji": "急",
    "onyomi": "キュウ",
    "kunyomi": "いそ.ぐ",
    "englishMeaning": "hurry, urgent, steep",
    "urduMeaning": "جلدی، فوری",
    "sindhiMeaning": "جلدي، تڪڙو"
  },
  "符": {
    "kanji": "符",
    "onyomi": "フ",
    "kunyomi": "—",
    "englishMeaning": "mark, sign, token",
    "urduMeaning": "علامت، نشانی",
    "sindhiMeaning": "علامت، نشاني"
  },
  "券": {
    "kanji": "券",
    "onyomi": "ケン",
    "kunyomi": "—",
    "englishMeaning": "ticket, certificate",
    "urduMeaning": "ٹکٹ، رسید",
    "sindhiMeaning": "ٽڪيٽ، رسيد"
  },
  "賃": {
    "kanji": "賃",
    "onyomi": "チン",
    "kunyomi": "—",
    "englishMeaning": "wage, pay, rent",
    "urduMeaning": "کرایہ، اجرت",
    "sindhiMeaning": "ڪرايو، اجرت"
  },
  "代": {
    "kanji": "代",
    "onyomi": "ダイ, タイ",
    "kunyomi": "か.わる, か.える",
    "englishMeaning": "substitute, generation, price",
    "urduMeaning": "بدلہ، قیمت، نسل",
    "sindhiMeaning": "بدلو، قيمت، نسل"
  },
  "指": {
    "kanji": "指",
    "onyomi": "シ",
    "kunyomi": "ゆび, さ.す",
    "englishMeaning": "finger, point to",
    "urduMeaning": "انگلی، اشارہ کرنا",
    "sindhiMeaning": "آڱر، اشارو ڪرڻ"
  },
  "定": {
    "kanji": "定",
    "onyomi": "テイ, ジョウ",
    "kunyomi": "さだ.める, さだ.まる",
    "englishMeaning": "fix, set, decide",
    "urduMeaning": "طے کرنا، مقرر کرنا",
    "sindhiMeaning": "طئي ڪرڻ، مقرر ڪرڻ"
  },
  "予": {
    "kanji": "予",
    "onyomi": "ヨ",
    "kunyomi": "あらかじ.め",
    "englishMeaning": "advance, beforehand, previous",
    "urduMeaning": "پہلے سے، پیشگی",
    "sindhiMeaning": "اڳواٽ، پيشگي"
  },
  "約": {
    "kanji": "約",
    "onyomi": "ヤク",
    "kunyomi": "つづ.まる",
    "englishMeaning": "promise, approximately, about",
    "urduMeaning": "وعدہ، تقریباً",
    "sindhiMeaning": "واعدو، تقريبن"
  },
  "束": {
    "kanji": "束",
    "onyomi": "ソク",
    "kunyomi": "たば, たば.ねる",
    "englishMeaning": "bundle, bunch",
    "urduMeaning": "گٹھڑی، مٹھی",
    "sindhiMeaning": "گٿڙي، ٻڌي"
  },
  "化": {
    "kanji": "化",
    "onyomi": "カ, ケ",
    "kunyomi": "ば.ける, ば.かす",
    "englishMeaning": "change, transform, influence",
    "urduMeaning": "تبدیلی، اثر",
    "sindhiMeaning": "تبديلي، اثر"
  },
  "増": {
    "kanji": "増",
    "onyomi": "ゾウ",
    "kunyomi": "ふ.える",
    "englishMeaning": "increase, add",
    "urduMeaning": "اضافہ کرنا، بڑھنا",
    "sindhiMeaning": "اضافو ڪرڻ، وڌڻ"
  },
  "減": {
    "kanji": "減",
    "onyomi": "ゲン",
    "kunyomi": "へ.る",
    "englishMeaning": "decrease, reduce",
    "urduMeaning": "کمی، گھٹنا",
    "sindhiMeaning": "گهٽتائي، گهٽجڻ"
  },
  "降": {
    "kanji": "降",
    "onyomi": "コウ",
    "kunyomi": "お.りる",
    "englishMeaning": "descend, get off",
    "urduMeaning": "اترنا",
    "sindhiMeaning": "لهڻ، هيٺ اچڻ"
  },
  "脱": {
    "kanji": "脱",
    "onyomi": "ダツ",
    "kunyomi": "ぬ.ぐ",
    "englishMeaning": "undress, remove, escape",
    "urduMeaning": "اتارنا، نکلنا",
    "sindhiMeaning": "لاهڻ، نڪرڻ"
  },
  "役": {
    "kanji": "役",
    "onyomi": "ヤク",
    "kunyomi": "—",
    "englishMeaning": "duty, role, service",
    "urduMeaning": "فرض، کردار، ملازمت",
    "sindhiMeaning": "فرض، ڪردار، نوڪري"
  },
  "席": {
    "kanji": "席",
    "onyomi": "セキ",
    "kunyomi": "—",
    "englishMeaning": "seat, place",
    "urduMeaning": "نشست، سیٹ",
    "sindhiMeaning": "نشست، سيٽ"
  },
  "欠": {
    "kanji": "欠",
    "onyomi": "ケツ",
    "kunyomi": "か.ける",
    "englishMeaning": "lack, miss, gap",
    "urduMeaning": "کمی، فقدان",
    "sindhiMeaning": "گهٽتائي، ڪمي"
  },
  "運": {
    "kanji": "運",
    "onyomi": "ウン",
    "kunyomi": "はこ.ぶ",
    "englishMeaning": "carry, transport, luck",
    "urduMeaning": "لے جانا، نقل و حمل",
    "sindhiMeaning": "کڻي وڃڻ، ٽرانسپورٽ"
  },
  "移": {
    "kanji": "移",
    "onyomi": "イ",
    "kunyomi": "うつ.る",
    "englishMeaning": "shift, move",
    "urduMeaning": "منتقل ہونا، ہٹنا",
    "sindhiMeaning": "منتقل ٿيڻ، هٽڻ"
  },
  "現": {
    "kanji": "現",
    "onyomi": "ゲン",
    "kunyomi": "あらわ.れる",
    "englishMeaning": "present, appear, actual",
    "urduMeaning": "موجودہ، ظاہر ہونا",
    "sindhiMeaning": "موجوده، ظاهر ٿيڻ"
  },
  "在": {
    "kanji": "在",
    "onyomi": "ザイ",
    "kunyomi": "あ.る",
    "englishMeaning": "exist, reside",
    "urduMeaning": "موجود ہونا، رہنا",
    "sindhiMeaning": "موجود هئڻ، رهڻ"
  },
  "実": {
    "kanji": "実",
    "onyomi": "ジツ",
    "kunyomi": "み",
    "englishMeaning": "truth, reality, fruit",
    "urduMeaning": "حقیقت، سچائی",
    "sindhiMeaning": "حقيقت، سچائي"
  },
  "施": {
    "kanji": "施",
    "onyomi": "セ",
    "kunyomi": "ほどこ.す",
    "englishMeaning": "execute, perform, give",
    "urduMeaning": "نافذ کرنا، عمل میں لانا",
    "sindhiMeaning": "نافذ ڪرڻ، عمل ۾ آڻڻ"
  },
  "過": {
    "kanji": "過",
    "onyomi": "カ",
    "kunyomi": "す.ぎる",
    "englishMeaning": "exceed, pass, mistake",
    "urduMeaning": "گزرنا، حد سے زیادہ",
    "sindhiMeaning": "گذرڻ، حد کان وڌيڪ"
  },
  "発": {
    "kanji": "発",
    "onyomi": "ハツ",
    "kunyomi": "—",
    "englishMeaning": "departure, reveal, emit",
    "urduMeaning": "روانگی، اظہار",
    "sindhiMeaning": "روانگي، اظهار"
  },
  "表": {
    "kanji": "表",
    "onyomi": "ヒョウ",
    "kunyomi": "おもて, あらわ.す",
    "englishMeaning": "front, table, express",
    "urduMeaning": "ظاہری شکل، ٹیبل",
    "sindhiMeaning": "ظاهري شڪل، ٽيبل"
  },
  "絵": {
    "kanji": "絵",
    "onyomi": "カイ",
    "kunyomi": "え",
    "englishMeaning": "picture, painting",
    "urduMeaning": "تصویر، پینٹنگ",
    "sindhiMeaning": "تصوير، چتر"
  },
  "誌": {
    "kanji": "誌",
    "onyomi": "シ",
    "kunyomi": "—",
    "englishMeaning": "document, magazine",
    "urduMeaning": "رسالہ، جریدہ",
    "sindhiMeaning": "رسالو، جريدو"
  },
  "音": {
    "kanji": "音",
    "onyomi": "オン",
    "kunyomi": "おと, ね",
    "englishMeaning": "sound, noise",
    "urduMeaning": "آواز",
    "sindhiMeaning": "آواز"
  },
  "薬": {
    "kanji": "薬",
    "onyomi": "ヤク",
    "kunyomi": "くすり",
    "englishMeaning": "medicine, drug",
    "urduMeaning": "دوا، میڈیسن",
    "sindhiMeaning": "دوا"
  },
  "袋": {
    "kanji": "袋",
    "onyomi": "タイ",
    "kunyomi": "ふくろ",
    "englishMeaning": "bag, sack",
    "urduMeaning": "تھیلا",
    "sindhiMeaning": "ٿيلهو"
  },
  "画": {
    "kanji": "画",
    "onyomi": "ガ, カク",
    "kunyomi": "えが.く",
    "englishMeaning": "picture, stroke, plan",
    "urduMeaning": "تصویر، خاکہ",
    "sindhiMeaning": "تصوير، خاڪو"
  },
  "映": {
    "kanji": "映",
    "onyomi": "エイ",
    "kunyomi": "うつ.る",
    "englishMeaning": "reflect, project",
    "urduMeaning": "عکس، دکھانا",
    "sindhiMeaning": "عڪس، ڏيکارڻ"
  },
  "面": {
    "kanji": "面",
    "onyomi": "メン",
    "kunyomi": "おも, つら",
    "englishMeaning": "mask, face, surface",
    "urduMeaning": "چہرہ، سطح",
    "sindhiMeaning": "چهرو، مٿاڇرو"
  },
  "写": {
    "kanji": "写",
    "onyomi": "シャ",
    "kunyomi": "うつ.す",
    "englishMeaning": "copy, photograph",
    "urduMeaning": "نقل کرنا، تصویر کھینچنا",
    "sindhiMeaning": "نقل ڪرڻ، تصوير ڪڍڻ"
  },
  "真": {
    "kanji": "真",
    "onyomi": "シン",
    "kunyomi": "ま",
    "englishMeaning": "truth, reality, pure",
    "urduMeaning": "حقیقت، سچ",
    "sindhiMeaning": "حقيقت، سچ"
  },
  "形": {
    "kanji": "形",
    "onyomi": "ケイ, ギョウ",
    "kunyomi": "かたち",
    "englishMeaning": "shape, form",
    "urduMeaning": "شکل، ساخت",
    "sindhiMeaning": "شڪل، ساخت"
  },
  "型": {
    "kanji": "型",
    "onyomi": "ケイ",
    "kunyomi": "かた",
    "englishMeaning": "model, pattern, mold",
    "urduMeaning": "ماڈل، نمونہ",
    "sindhiMeaning": "ماڊل، نمونو"
  },
  "種": {
    "kanji": "種",
    "onyomi": "シュ",
    "kunyomi": "たね",
    "englishMeaning": "species, kind, seed",
    "urduMeaning": "قسم، بیج",
    "sindhiMeaning": "قسم، ٻج"
  },
  "類": {
    "kanji": "類",
    "onyomi": "ルイ",
    "kunyomi": "たぐい",
    "englishMeaning": "variety, sort, class",
    "urduMeaning": "قسم، جماعت",
    "sindhiMeaning": "قسم، درجو"
  },
  "接": {
    "kanji": "接",
    "onyomi": "セツ",
    "kunyomi": "つ.ぐ",
    "englishMeaning": "touch, contact, join, connect",
    "urduMeaning": "چھونا، رابطہ، جوڑنا",
    "sindhiMeaning": "رابطو، ڳنڍڻ، چمبڙڻ"
  },
  "角": {
    "kanji": "角",
    "onyomi": "カク",
    "kunyomi": "かど, つの",
    "englishMeaning": "angle, corner, horn",
    "urduMeaning": "کونا، زاویہ، سینگ",
    "sindhiMeaning": "ڪنڊ، ڪنارو، سڱ"
  },
  "様": {
    "kanji": "様",
    "onyomi": "ヨウ",
    "kunyomi": "さま",
    "englishMeaning": "appearance, polite suffix, Mr./Ms., situation",
    "urduMeaning": "طریقہ، جناب، حالت",
    "sindhiMeaning": "طريقو، صاحب، صورت"
  },
  "似": {
    "kanji": "似",
    "onyomi": "ジ",
    "kunyomi": "に.る",
    "englishMeaning": "resemble, be like",
    "urduMeaning": "مشابہت، جیسا ہونا",
    "sindhiMeaning": "جهڙو هجڻ، مشابهت"
  },
  "以": {
    "kanji": "以",
    "onyomi": "イ",
    "kunyomi": "もっ.て",
    "englishMeaning": "by means of, because, compared with",
    "urduMeaning": "کی وجہ سے، کے ذریعے",
    "sindhiMeaning": "جي ذريعي، سبب"
  },
  "旅": {
    "kanji": "旅",
    "onyomi": "リョ",
    "kunyomi": "たび",
    "englishMeaning": "trip, travel, journey",
    "urduMeaning": "سفر، سیاحت",
    "sindhiMeaning": "سفر، مسافري"
  },
  "宿": {
    "kanji": "宿",
    "onyomi": "シュク",
    "kunyomi": "やど, やど.る",
    "englishMeaning": "inn, lodging, dwell, dwell in",
    "urduMeaning": "سرائے، قیام گاہ، ٹھہرنا",
    "sindhiMeaning": "رهائش، جاءِ قيام، ترسڻ"
  },
  "洋": {
    "kanji": "洋",
    "onyomi": "ヨウ",
    "kunyomi": "—",
    "englishMeaning": "ocean, Western style",
    "urduMeaning": "سمندر، مغربی طرز",
    "sindhiMeaning": "سمنڊ، مغربي نمونو"
  },
  "室": {
    "kanji": "室",
    "onyomi": "シツ",
    "kunyomi": "むろ",
    "englishMeaning": "room, chamber",
    "urduMeaning": "کمرہ، حجرہ",
    "sindhiMeaning": "ڪمرو، ڪوٺڙي"
  },
  "窓": {
    "kanji": "窓",
    "onyomi": "ソウ",
    "kunyomi": "まど",
    "englishMeaning": "window",
    "urduMeaning": "کھڑکی",
    "sindhiMeaning": "ٻاري"
  },
  "族": {
    "kanji": "族",
    "onyomi": "ゾク",
    "kunyomi": "—",
    "englishMeaning": "tribe, family, clan",
    "urduMeaning": "خاندان، قبیلہ",
    "sindhiMeaning": "خاندان، قبيلو"
  },
  "歳": {
    "kanji": "歳",
    "onyomi": "サイ, セイ",
    "kunyomi": "とし, とせ",
    "englishMeaning": "age, years old",
    "urduMeaning": "عمر، سال",
    "sindhiMeaning": "عمر، سال"
  },
  "者": {
    "kanji": "者",
    "onyomi": "シャ",
    "kunyomi": "もの",
    "englishMeaning": "someone, person",
    "urduMeaning": "شخص، آدمی",
    "sindhiMeaning": "ماڻهو، شخص"
  },
  "果": {
    "kanji": "果",
    "onyomi": "カ",
    "kunyomi": "はた.す, はて.る, はて",
    "englishMeaning": "fruit, result, end, complete",
    "urduMeaning": "پھل، نتیجہ، ختم کرنا",
    "sindhiMeaning": "ڦل، نتيجو، پڄاڻي"
  },
  "課": {
    "kanji": "課",
    "onyomi": "カ",
    "kunyomi": "—",
    "englishMeaning": "lesson, section, department",
    "urduMeaning": "سبق، محکمہ، شعبہ",
    "sindhiMeaning": "سبق، کاتو، حصو"
  },
  "効": {
    "kanji": "効",
    "onyomi": "コウ",
    "kunyomi": "き.く",
    "englishMeaning": "effect, merit, efficacy, validity",
    "urduMeaning": "اثر، فائدہ، کارگر",
    "sindhiMeaning": "اثر، فائدو"
  },
  "由": {
    "kanji": "由",
    "onyomi": "ユ, ユウ",
    "kunyomi": "よし",
    "englishMeaning": "reason, cause, source",
    "urduMeaning": "وجہ، سبب، ذریعہ",
    "sindhiMeaning": "سبب، وجه، ذريعو"
  },
  "信": {
    "kanji": "信",
    "onyomi": "シン",
    "kunyomi": "—",
    "englishMeaning": "faith, truth, trust, belief",
    "urduMeaning": "یقین، سچ، اعتماد",
    "sindhiMeaning": "يقين، سچ، ڀروسو"
  },
  "頼": {
    "kanji": "頼",
    "onyomi": "ライ",
    "kunyomi": "たの.む, たよ.る",
    "englishMeaning": "rely on, trust, request",
    "urduMeaning": "بھروسہ کرنا، درخواست",
    "sindhiMeaning": "ڀروسو ڪرڻ، التجا"
  },
  "民": {
    "kanji": "民",
    "onyomi": "ミン",
    "kunyomi": "たみ",
    "englishMeaning": "people, nation, citizens",
    "urduMeaning": "عوام، قوم، شہری",
    "sindhiMeaning": "عوام، قوم، شهرين"
  },
  "議": {
    "kanji": "議",
    "onyomi": "ギ",
    "kunyomi": "—",
    "englishMeaning": "deliberation, discussion, council",
    "urduMeaning": "بحث، مشورہ، کونسل",
    "sindhiMeaning": "ويچار، صلاح، ڪائونسل"
  },
  "対": {
    "kanji": "対",
    "onyomi": "タイ, ツイ",
    "kunyomi": "あいて, こた.える",
    "englishMeaning": "versus, opposite, pair, anti-",
    "urduMeaning": "بمقابلہ، مخالف، جوڑا",
    "sindhiMeaning": "بمقابلو، مخالف، جوڙو"
  },
  "反": {
    "kanji": "反",
    "onyomi": "ハン, タン",
    "kunyomi": "そ.る, そ.らす",
    "englishMeaning": "anti-, oppose, counter",
    "urduMeaning": "مخالفت، الٹا",
    "sindhiMeaning": "مخالفت، ابتڙ"
  },
  "特": {
    "kanji": "特",
    "onyomi": "トク",
    "kunyomi": "—",
    "englishMeaning": "special, particular",
    "urduMeaning": "خاص، مخصوص",
    "sindhiMeaning": "خاص، الڳ"
  },
  "般": {
    "kanji": "般",
    "onyomi": "ハン",
    "kunyomi": "—",
    "englishMeaning": "carrying, general, all",
    "urduMeaning": "عام، سب",
    "sindhiMeaning": "عام، سڀ"
  },
  "的": {
    "kanji": "的",
    "onyomi": "テキ",
    "kunyomi": "まと",
    "englishMeaning": "target, -like, adjective marker",
    "urduMeaning": "ہدف، جیسا کہ",
    "sindhiMeaning": "نشانو، صفت جو نشان"
  },
  "普": {
    "kanji": "普",
    "onyomi": "フ",
    "kunyomi": "あまね.く",
    "englishMeaning": "universal, wide, general",
    "urduMeaning": "عالمگیر، عام، وسیع",
    "sindhiMeaning": "عالمگير، عام، وسيع"
  },
  "並": {
    "kanji": "並",
    "onyomi": "ヘイ",
    "kunyomi": "な.み, なら.べる, なら.ぶ",
    "englishMeaning": "line up, rank, row, ordinary",
    "urduMeaning": "لائن میں لگانا، عام",
    "sindhiMeaning": "قطار ۾ بيهارڻ، عام"
  },
  "和": {
    "kanji": "和",
    "onyomi": "ワ, オ",
    "kunyomi": "やわ.らぐ, なご.む",
    "englishMeaning": "peace, harmony, Japanese style",
    "urduMeaning": "امن، ہم آہنگی، جاپانی طرز",
    "sindhiMeaning": "امن، ٺاه، جاپاني نمونو"
  },
  "等": {
    "kanji": "等",
    "onyomi": "トウ",
    "kunyomi": "ひと.しい, など",
    "englishMeaning": "etc., and so on, equal, class",
    "urduMeaning": "وغیرہ، برابر، درجہ",
    "sindhiMeaning": "وغیرہ، برابر، درجو"
  },
  "院": {
    "kanji": "院",
    "onyomi": "イン",
    "kunyomi": "—",
    "englishMeaning": "institution, building",
    "urduMeaning": "ادارہ، عمارت",
    "sindhiMeaning": "ادارو، عمارت"
  },
  "医": {
    "kanji": "医",
    "onyomi": "イ",
    "kunyomi": "い.やす",
    "englishMeaning": "doctor, medicine",
    "urduMeaning": "ڈاکٹر، علاج",
    "sindhiMeaning": "ڊاڪٽر، علاج"
  },
  "歯": {
    "kanji": "歯",
    "onyomi": "シ",
    "kunyomi": "は",
    "englishMeaning": "tooth",
    "urduMeaning": "دانت",
    "sindhiMeaning": "ڏند"
  },
  "科": {
    "kanji": "科",
    "onyomi": "カ",
    "kunyomi": "—",
    "englishMeaning": "department, section, branch",
    "urduMeaning": "شعبہ، محکمہ",
    "sindhiMeaning": "شعبو، کاتو"
  },
  "亡": {
    "kanji": "亡",
    "onyomi": "ボウ",
    "kunyomi": "な.くなる",
    "englishMeaning": "deceased, vanish, die",
    "urduMeaning": "فوت ہونا، مر جانا",
    "sindhiMeaning": "وفات، ختم ٿي وڃڻ"
  },
  "忙": {
    "kanji": "忙",
    "onyomi": "ボウ",
    "kunyomi": "いそが.しい",
    "englishMeaning": "busy",
    "urduMeaning": "مصروف",
    "sindhiMeaning": "مصروف"
  },
  "疲": {
    "kanji": "疲",
    "onyomi": "ヒ",
    "kunyomi": "つか.れる, つか.らす",
    "englishMeaning": "exhausted, tired, fatigue",
    "urduMeaning": "تھکاوٹ، تھکنا",
    "sindhiMeaning": "ٿڪ، ٿڪاوٽ"
  },
  "禁": {
    "kanji": "禁",
    "onyomi": "キン",
    "kunyomi": "—",
    "englishMeaning": "Prohibition",
    "urduMeaning": "ممانعت",
    "sindhiMeaning": "ممانعت"
  },
  "煙": {
    "kanji": "煙",
    "onyomi": "エン",
    "kunyomi": "けむり, けむる",
    "englishMeaning": "smoke",
    "urduMeaning": "دھواں",
    "sindhiMeaning": "دونهون"
  },
  "酔": {
    "kanji": "酔",
    "onyomi": "スイ",
    "kunyomi": "よ.う",
    "englishMeaning": "Drunken",
    "urduMeaning": "نشہ",
    "sindhiMeaning": "نشو"
  },
  "危": {
    "kanji": "危",
    "onyomi": "キ",
    "kunyomi": "あぶ.ない, あや.うい",
    "englishMeaning": "Dangerous",
    "urduMeaning": "خطرناک",
    "sindhiMeaning": "خطرناڪ"
  },
  "険": {
    "kanji": "険",
    "onyomi": "ケン",
    "kunyomi": "けわ.しい",
    "englishMeaning": "Precipitous",
    "urduMeaning": "پرخطر",
    "sindhiMeaning": "تکليف ڏيندڙ"
  },
  "存": {
    "kanji": "存",
    "onyomi": "ソン, ゾン",
    "kunyomi": "—",
    "englishMeaning": "exist, suppose, be aware of",
    "urduMeaning": "موجود ہونا، جاننا",
    "sindhiMeaning": "موجود هجڻ، ڄاڻڻ"
  },
  "注": {
    "kanji": "注",
    "onyomi": "チュウ",
    "kunyomi": "そそ.ぐ",
    "englishMeaning": "pour, note, comment",
    "urduMeaning": "ڈالنا، توجہ، نوٹ",
    "sindhiMeaning": "وجهڻ، نوٽ، ڌيان"
  },
  "意": {
    "kanji": "意",
    "onyomi": "イ",
    "kunyomi": "—",
    "englishMeaning": "idea, mind, heart, meaning",
    "urduMeaning": "خیال، مطلب، ارادہ",
    "sindhiMeaning": "خيال، مطلب، ارادو"
  },
  "確": {
    "kanji": "確",
    "onyomi": "カク",
    "kunyomi": "たし.か",
    "englishMeaning": "assurance, firm, definite",
    "urduMeaning": "یقین، پکا",
    "sindhiMeaning": "يقيناً، پڪو"
  },
  "認": {
    "kanji": "認",
    "onyomi": "ニン",
    "kunyomi": "みと.める",
    "englishMeaning": "acknowledge, witness, recognize",
    "urduMeaning": "تسلیم کرنا، پہچاننا",
    "sindhiMeaning": "تسليم ڪرڻ، سڃاڻڻ"
  },
  "械": {
    "kanji": "械",
    "onyomi": "カイ",
    "kunyomi": "—",
    "englishMeaning": "machine, instrument",
    "urduMeaning": "مشین، آلہ",
    "sindhiMeaning": "مشين، اوزار"
  },
  "材": {
    "kanji": "材",
    "onyomi": "ザイ",
    "kunyomi": "—",
    "englishMeaning": "lumber, wood, material",
    "urduMeaning": "مواد، لکڑی",
    "sindhiMeaning": "مواد، ڪاٺ"
  },
  "具": {
    "kanji": "具",
    "onyomi": "グ",
    "kunyomi": "そな.える",
    "englishMeaning": "tool, means, ingredients",
    "urduMeaning": "آلہ، سامان",
    "sindhiMeaning": "اوزار، سامان"
  },
  "基": {
    "kanji": "基",
    "onyomi": "キ",
    "kunyomi": "もと",
    "englishMeaning": "foundation, base",
    "urduMeaning": "بنیاد",
    "sindhiMeaning": "بنياد"
  },
  "準": {
    "kanji": "準",
    "onyomi": "ジュン",
    "kunyomi": "—",
    "englishMeaning": "standard, quasi, prepare",
    "urduMeaning": "معیار، تیاری",
    "sindhiMeaning": "معيار، تياري"
  },
  "備": {
    "kanji": "備",
    "onyomi": "ビ",
    "kunyomi": "そな.える",
    "englishMeaning": "prepare, furnish, equip",
    "urduMeaning": "تیاری کرنا، آراستہ کرنا",
    "sindhiMeaning": "تياري ڪرڻ، تيار رکڻ"
  },
  "設": {
    "kanji": "設",
    "onyomi": "セツ",
    "kunyomi": "もう.ける",
    "englishMeaning": "establishment, provision",
    "urduMeaning": "قائم کرنا، بندوبست",
    "sindhiMeaning": "قائم ڪرڻ، بندوبست"
  },
  "説": {
    "kanji": "説",
    "onyomi": "セツ",
    "kunyomi": "と.く",
    "englishMeaning": "theory, explanation, opinion",
    "urduMeaning": "تھیوری، وضاحت",
    "sindhiMeaning": "نظريو، وضاحت"
  },
  "公": {
    "kanji": "公",
    "onyomi": "コウ",
    "kunyomi": "おおやけ",
    "englishMeaning": "public, official",
    "urduMeaning": "عوامی، سرکاری",
    "sindhiMeaning": "عوامي، سرڪاري"
  },
  "園": {
    "kanji": "園",
    "onyomi": "エン",
    "kunyomi": "その",
    "englishMeaning": "garden, park",
    "urduMeaning": "باغ، پارک",
    "sindhiMeaning": "باغ، پارڪ"
  },
  "祭": {
    "kanji": "祭",
    "onyomi": "サイ",
    "kunyomi": "まつ.り",
    "englishMeaning": "festival, ritual",
    "urduMeaning": "تہوار، میلہ",
    "sindhiMeaning": "توهار، ميلو"
  },
  "際": {
    "kanji": "際",
    "onyomi": "サイ",
    "kunyomi": "きわ",
    "englishMeaning": "occasion, side, edge",
    "urduMeaning": "موقع، کنارہ",
    "sindhiMeaning": "موقعو، ڪنارو"
  },
  "航": {
    "kanji": "航",
    "onyomi": "コウ",
    "kunyomi": "—",
    "englishMeaning": "navigate, sail, cruise",
    "urduMeaning": "جہاز رانی، سفر",
    "sindhiMeaning": "جهاز راني، سفر"
  },
  "船": {
    "kanji": "船",
    "onyomi": "セン",
    "kunyomi": "ふね",
    "englishMeaning": "ship, boat",
    "urduMeaning": "جہاز، کشتی",
    "sindhiMeaning": "جهاز، ٻيڙي"
  },
  "港": {
    "kanji": "港",
    "onyomi": "コウ",
    "kunyomi": "みなと",
    "englishMeaning": "port, harbor",
    "urduMeaning": "بندرگاہ",
    "sindhiMeaning": "بندرگاهه"
  },
  "島": {
    "kanji": "島",
    "onyomi": "トウ",
    "kunyomi": "しま",
    "englishMeaning": "island",
    "urduMeaning": "جزیرہ",
    "sindhiMeaning": "ٻيٽ"
  },
  "完": {
    "kanji": "完",
    "onyomi": "カン",
    "kunyomi": "—",
    "englishMeaning": "perfection, completion",
    "urduMeaning": "تکمیل، مکمل",
    "sindhiMeaning": "تڪميل، مڪمل"
  },
  "成": {
    "kanji": "成",
    "onyomi": "セイ",
    "kunyomi": "な.る",
    "englishMeaning": "become, grow, reach",
    "urduMeaning": "بننا، مکمل ہونا",
    "sindhiMeaning": "بڻجڻ، مڪمل ٿيڻ"
  },
  "功": {
    "kanji": "功",
    "onyomi": "コウ, ク",
    "kunyomi": "いさお",
    "englishMeaning": "achievement, merit, success",
    "urduMeaning": "کامیابی",
    "sindhiMeaning": "ڪاميابي"
  },
  "原": {
    "kanji": "原",
    "onyomi": "ゲン",
    "kunyomi": "はら",
    "englishMeaning": "meadow, original, field",
    "urduMeaning": "اصل",
    "sindhiMeaning": "اصل"
  },
  "因": {
    "kanji": "因",
    "onyomi": "イン",
    "kunyomi": "よる",
    "englishMeaning": "cause, factor",
    "urduMeaning": "وجہ",
    "sindhiMeaning": "سبب"
  },
  "資": {
    "kanji": "資",
    "onyomi": "シ",
    "kunyomi": "—",
    "englishMeaning": "resources, capital, assets",
    "urduMeaning": "سرمایہ",
    "sindhiMeaning": "سرمائيو"
  },
  "正": {
    "kanji": "正",
    "onyomi": "セイ, ショウ",
    "kunyomi": "ただしい, まさ",
    "englishMeaning": "correct, justice, righteous",
    "urduMeaning": "درست",
    "sindhiMeaning": "درست"
  },
  "異": {
    "kanji": "異",
    "onyomi": "イ",
    "kunyomi": "こと",
    "englishMeaning": "different, strange, unique",
    "urduMeaning": "مختلف",
    "sindhiMeaning": "مختلف"
  },
  "常": {
    "kanji": "常",
    "onyomi": "ジョウ",
    "kunyomi": "つね",
    "englishMeaning": "usual, ordinary, regular",
    "urduMeaning": "عام",
    "sindhiMeaning": "عام"
  },
  "非": {
    "kanji": "非",
    "onyomi": "ヒ",
    "kunyomi": "あらず",
    "englishMeaning": "non-, negative, mistake",
    "urduMeaning": "غیر",
    "sindhiMeaning": "غير"
  },
  "調": {
    "kanji": "調",
    "onyomi": "チョウ",
    "kunyomi": "しらべる",
    "englishMeaning": "check, tone, investigate",
    "urduMeaning": "تفتیش",
    "sindhiMeaning": "جاچ"
  },
  "節": {
    "kanji": "節",
    "onyomi": "セツ",
    "kunyomi": "ふし",
    "englishMeaning": "joint, node, season",
    "urduMeaning": "موسم",
    "sindhiMeaning": "موسم"
  },
  "査": {
    "kanji": "査",
    "onyomi": "サ",
    "kunyomi": "—",
    "englishMeaning": "investigation, inspection",
    "urduMeaning": "تحقیقات",
    "sindhiMeaning": "جاچ پڙتال"
  },
  "提": {
    "kanji": "提",
    "onyomi": "テイ",
    "kunyomi": "さげる",
    "englishMeaning": "propose, suggest, submit",
    "urduMeaning": "تجویز",
    "sindhiMeaning": "تجويز"
  },
  "案": {
    "kanji": "案",
    "onyomi": "アン",
    "kunyomi": "つくえ",
    "englishMeaning": "plan, draft, suggestion",
    "urduMeaning": "منصوبہ",
    "sindhiMeaning": "منصوبو"
  },
  "示": {
    "kanji": "示",
    "onyomi": "ジ, シ",
    "kunyomi": "しめす",
    "englishMeaning": "show, indicate, display",
    "urduMeaning": "دکھانا",
    "sindhiMeaning": "ڏيکارڻ"
  },
  "連": {
    "kanji": "連",
    "onyomi": "レン",
    "kunyomi": "つらなる, つれる",
    "englishMeaning": "connect, take along",
    "urduMeaning": "رابطہ",
    "sindhiMeaning": "رابطو"
  },
  "相": {
    "kanji": "相",
    "onyomi": "ソウ, ショウ",
    "kunyomi": "あい",
    "englishMeaning": "mutual, appearance, phase",
    "urduMeaning": "باہمی",
    "sindhiMeaning": "باہمي"
  },
  "談": {
    "kanji": "談",
    "onyomi": "ダン",
    "kunyomi": "かたる",
    "englishMeaning": "discuss, talk",
    "urduMeaning": "گفتگو",
    "sindhiMeaning": "ڳالهه ٻولهه"
  },
  "録": {
    "kanji": "録",
    "onyomi": "ロク",
    "kunyomi": "しるす",
    "englishMeaning": "record, register",
    "urduMeaning": "ریکارڈ",
    "sindhiMeaning": "ريڪارڊ"
  },
  "登": {
    "kanji": "登",
    "onyomi": "トウ, ト",
    "kunyomi": "のぼる",
    "englishMeaning": "climb, register, ascend",
    "urduMeaning": "رجسٹر کرنا",
    "sindhiMeaning": "رجسٽر ڪرڻ"
  },
  "関": {
    "kanji": "関",
    "onyomi": "カン",
    "kunyomi": "せき",
    "englishMeaning": "relation, connection",
    "urduMeaning": "تعلق",
    "sindhiMeaning": "تعلق"
  },
  "係": {
    "kanji": "係",
    "onyomi": "ケイ",
    "kunyomi": "かかり, かかる",
    "englishMeaning": "person in charge, connection",
    "urduMeaning": "انچارج",
    "sindhiMeaning": "ذميوار شخص"
  },
  "状": {
    "kanji": "状",
    "onyomi": "ジョウ",
    "kunyomi": "—",
    "englishMeaning": "condition, form, state",
    "urduMeaning": "حالت",
    "sindhiMeaning": "حالت"
  },
  "況": {
    "kanji": "況",
    "onyomi": "キョウ",
    "kunyomi": "—",
    "englishMeaning": "condition, situation",
    "urduMeaning": "صورتحال",
    "sindhiMeaning": "صورتحال"
  },
  "態": {
    "kanji": "態",
    "onyomi": "タイ",
    "kunyomi": "わざと",
    "englishMeaning": "attitude, condition, state",
    "urduMeaning": "طرز عمل",
    "sindhiMeaning": "رويو"
  },
  "治": {
    "kanji": "治",
    "onyomi": "ジ, チ",
    "kunyomi": "なおす, おさめる",
    "englishMeaning": "govern, cure, heal",
    "urduMeaning": "حکومت",
    "sindhiMeaning": "حڪومت"
  },
  "政": {
    "kanji": "政",
    "onyomi": "セイ",
    "kunyomi": "まつりごと",
    "englishMeaning": "politics, government",
    "urduMeaning": "سیاست",
    "sindhiMeaning": "سياست"
  },
  "府": {
    "kanji": "府",
    "onyomi": "フ",
    "kunyomi": "—",
    "englishMeaning": "government, prefecture",
    "urduMeaning": "سرکاری دفتر",
    "sindhiMeaning": "سرڪاري آفيس"
  },
  "党": {
    "kanji": "党",
    "onyomi": "トウ",
    "kunyomi": "—",
    "englishMeaning": "party, faction",
    "urduMeaning": "پارٹی",
    "sindhiMeaning": "پارٽي"
  },
  "策": {
    "kanji": "策",
    "onyomi": "サク",
    "kunyomi": "—",
    "englishMeaning": "scheme, plan, policy",
    "urduMeaning": "پالیسی",
    "sindhiMeaning": "پاليسي"
  },
  "選": {
    "kanji": "選",
    "onyomi": "セン",
    "kunyomi": "えらぶ",
    "englishMeaning": "choose, select, elect",
    "urduMeaning": "انتخاب",
    "sindhiMeaning": "چونڊ"
  },
  "挙": {
    "kanji": "挙",
    "onyomi": "キョ",
    "kunyomi": "あげる",
    "englishMeaning": "raise, nominate, election",
    "urduMeaning": "نامزد کرنا",
    "sindhiMeaning": "نامزد ڪرڻ"
  },
  "候": {
    "kanji": "候",
    "onyomi": "コウ",
    "kunyomi": "—",
    "englishMeaning": "climate, candidate",
    "urduMeaning": "امیدوار",
    "sindhiMeaning": "اميدوار"
  },
  "補": {
    "kanji": "補",
    "onyomi": "ホ",
    "kunyomi": "おぎなう",
    "englishMeaning": "supplement, compensate, assist",
    "urduMeaning": "مدد",
    "sindhiMeaning": "مدد"
  },
  "改": {
    "kanji": "改",
    "onyomi": "カイ",
    "kunyomi": "あらためる",
    "englishMeaning": "reform, change, modify",
    "urduMeaning": "تبدیلی",
    "sindhiMeaning": "تبديلي"
  },
  "革": {
    "kanji": "革",
    "onyomi": "カク",
    "kunyomi": "かわ",
    "englishMeaning": "leather, reform, change",
    "urduMeaning": "اصلاح",
    "sindhiMeaning": "اصلاح"
  },
  "命": {
    "kanji": "命",
    "onyomi": "メイ",
    "kunyomi": "いのち",
    "englishMeaning": "life, command, destiny",
    "urduMeaning": "حکم",
    "sindhiMeaning": "حڪم"
  },
  "令": {
    "kanji": "令",
    "onyomi": "レイ",
    "kunyomi": "—",
    "englishMeaning": "order, command, decree",
    "urduMeaning": "فرمان",
    "sindhiMeaning": "فرمان"
  },
  "組": {
    "kanji": "組",
    "onyomi": "ソ",
    "kunyomi": "くむ",
    "englishMeaning": "set, group, assemble",
    "urduMeaning": "گروپ",
    "sindhiMeaning": "گروپ"
  },
  "織": {
    "kanji": "織",
    "onyomi": "ショク",
    "kunyomi": "おる",
    "englishMeaning": "weave, organization",
    "urduMeaning": "تنظیم",
    "sindhiMeaning": "تنظيم"
  },
  "進": {
    "kanji": "進",
    "onyomi": "シン",
    "kunyomi": "すすむ",
    "englishMeaning": "advance, proceed, progress",
    "urduMeaning": "ترقی",
    "sindhiMeaning": "ترقي"
  },
  "拡": {
    "kanji": "拡",
    "onyomi": "カク",
    "kunyomi": "ひろがる",
    "englishMeaning": "expand, enlarge",
    "urduMeaning": "پھیلاؤ",
    "sindhiMeaning": "واڌارو"
  },
  "責": {
    "kanji": "責",
    "onyomi": "セキ",
    "kunyomi": "せめる",
    "englishMeaning": "responsibility, blame",
    "urduMeaning": "ذمہ داری",
    "sindhiMeaning": "ذميواري"
  },
  "任": {
    "kanji": "任",
    "onyomi": "ニン",
    "kunyomi": "まかせる",
    "englishMeaning": "duty, entrust, task",
    "urduMeaning": "کام",
    "sindhiMeaning": "ڪم"
  },
  "辞": {
    "kanji": "辞",
    "onyomi": "ジ",
    "kunyomi": "やめる",
    "englishMeaning": "resign, words, quit",
    "urduMeaning": "استعفیٰ",
    "sindhiMeaning": "استعيفيٰ"
  },
  "勤": {
    "kanji": "勤",
    "onyomi": "キン",
    "kunyomi": "つとめる",
    "englishMeaning": "service, work, duty",
    "urduMeaning": "ملازمت",
    "sindhiMeaning": "ملازمت"
  },
  "務": {
    "kanji": "務",
    "onyomi": "ム",
    "kunyomi": "つとめる",
    "englishMeaning": "task, duty, work",
    "urduMeaning": "فرض",
    "sindhiMeaning": "فرض"
  },
  "従": {
    "kanji": "従",
    "onyomi": "ジュウ",
    "kunyomi": "したがう",
    "englishMeaning": "obey, follow, comply",
    "urduMeaning": "پیروی",
    "sindhiMeaning": "پيروي"
  },
  "績": {
    "kanji": "績",
    "onyomi": "セキ",
    "kunyomi": "—",
    "englishMeaning": "result, performance, achievement",
    "urduMeaning": "کارکردگی",
    "sindhiMeaning": "ڪارڪردگي"
  },
  "集": {
    "kanji": "集",
    "onyomi": "シュウ",
    "kunyomi": "あつめる",
    "englishMeaning": "gather, collect, assemble",
    "urduMeaning": "جمع کرنا",
    "sindhiMeaning": "گڏ ڪرڻ"
  },
  "採": {
    "kanji": "採",
    "onyomi": "サイ",
    "kunyomi": "とる",
    "englishMeaning": "adopt, gather, pick",
    "urduMeaning": "انتخاب",
    "sindhiMeaning": "چونڊ"
  },
  "給": {
    "kanji": "給",
    "onyomi": "キュウ",
    "kunyomi": "たまう",
    "englishMeaning": "salary, provision, grant",
    "urduMeaning": "تنخواہ",
    "sindhiMeaning": "تنخواه"
  },
  "卒": {
    "kanji": "卒",
    "onyomi": "ソツ",
    "kunyomi": "—",
    "englishMeaning": "graduate, end",
    "urduMeaning": "گریجویٹ",
    "sindhiMeaning": "گريجوئيٽ"
  },
  "就": {
    "kanji": "就",
    "onyomi": "シュウ",
    "kunyomi": "つく",
    "englishMeaning": "take (a position), settle, employ",
    "urduMeaning": "ملازمت",
    "sindhiMeaning": "ملازمت"
  },
  "職": {
    "kanji": "職",
    "onyomi": "ショク",
    "kunyomi": "—",
    "englishMeaning": "job, occupation, employment",
    "urduMeaning": "پیشہ",
    "sindhiMeaning": "پيشو"
  },
  "退": {
    "kanji": "退",
    "onyomi": "タイ",
    "kunyomi": "しりぞく",
    "englishMeaning": "retreat, resign, retire",
    "urduMeaning": "ریٹائرمنٹ",
    "sindhiMeaning": "ريٽائرمينٽ"
  },
  "契": {
    "kanji": "契",
    "onyomi": "ケイ",
    "kunyomi": "ちぎる",
    "englishMeaning": "contract, pledge, promise",
    "urduMeaning": "معاہدہ",
    "sindhiMeaning": "معاهدو"
  },
  "渉": {
    "kanji": "渉",
    "onyomi": "ショウ",
    "kunyomi": "わたる",
    "englishMeaning": "negotiation, cross, deal with",
    "urduMeaning": "مذاکرات",
    "sindhiMeaning": "ڳالهيون"
  },
  "件": {
    "kanji": "件",
    "onyomi": "ケン",
    "kunyomi": "くだん",
    "englishMeaning": "matter, case, item",
    "urduMeaning": "معاملہ",
    "sindhiMeaning": "معاملو"
  },
  "条": {
    "kanji": "条",
    "onyomi": "ジョウ",
    "kunyomi": "えだ",
    "englishMeaning": "article, clause, condition",
    "urduMeaning": "شق",
    "sindhiMeaning": "شق"
  },
  "参": {
    "kanji": "参",
    "onyomi": "サン",
    "kunyomi": "まいる",
    "englishMeaning": "participate, join, visit",
    "urduMeaning": "شرکت",
    "sindhiMeaning": "شرڪت"
  },
  "加": {
    "kanji": "加",
    "onyomi": "カ",
    "kunyomi": "くわ.える, くわ.わる",
    "englishMeaning": "Add, Increase",
    "urduMeaning": "اضافہ کرنا",
    "sindhiMeaning": "اضافو ڪرڻ"
  },
  "比": {
    "kanji": "比",
    "onyomi": "ヒ",
    "kunyomi": "くら.べる",
    "englishMeaning": "Compare, Ratio",
    "urduMeaning": "موازنہ کرنا",
    "sindhiMeaning": "تولڻ"
  },
  "批": {
    "kanji": "批",
    "onyomi": "ヒ",
    "kunyomi": "—",
    "englishMeaning": "Criticism, Strike",
    "urduMeaning": "تنقید",
    "sindhiMeaning": "تنقيد"
  },
  "判": {
    "kanji": "判",
    "onyomi": "ハン, バン",
    "kunyomi": "わか.る",
    "englishMeaning": "Judgment, Stamp",
    "urduMeaning": "فیصلہ",
    "sindhiMeaning": "فيصلو"
  },
  "評": {
    "kanji": "評",
    "onyomi": "ヒョウ",
    "kunyomi": "—",
    "englishMeaning": "Evaluate, Criticism",
    "urduMeaning": "تبصرہ",
    "sindhiMeaning": "تبصرو"
  },
  "象": {
    "kanji": "象",
    "onyomi": "ショウ, ジョウ",
    "kunyomi": "かたど.る",
    "englishMeaning": "Elephant, Phenomenon",
    "urduMeaning": "ہاتھی, مظہر",
    "sindhiMeaning": "هاٿي"
  },
  "障": {
    "kanji": "障",
    "onyomi": "ショウ",
    "kunyomi": "さわ.る",
    "englishMeaning": "Obstacle, Hinder",
    "urduMeaning": "رکاوٹ",
    "sindhiMeaning": "رڪاوٽ"
  },
  "修": {
    "kanji": "修",
    "onyomi": "シュウ, シュ",
    "kunyomi": "おさ.める",
    "englishMeaning": "Discipline, Repair",
    "urduMeaning": "درست کرنا",
    "sindhiMeaning": "درست ڪرڻ"
  },
  "換": {
    "kanji": "換",
    "onyomi": "カン",
    "kunyomi": "か.える",
    "englishMeaning": "Exchange, Interchange",
    "urduMeaning": "تبادلہ",
    "sindhiMeaning": "مٽاسٽا"
  },
  "替": {
    "kanji": "替",
    "onyomi": "タイ",
    "kunyomi": "か.える",
    "englishMeaning": "Replace, Substitute",
    "urduMeaning": "متبادل",
    "sindhiMeaning": "متبادل"
  },
  "被": {
    "kanji": "被",
    "onyomi": "ヒ",
    "kunyomi": "こうむ.る",
    "englishMeaning": "Incur, Suffer",
    "urduMeaning": "متاثر ہونا",
    "sindhiMeaning": "متاثر ٿيڻ"
  },
  "破": {
    "kanji": "破",
    "onyomi": "ハ",
    "kunyomi": "やぶ.る",
    "englishMeaning": "Break, Destroy",
    "urduMeaning": "توڑنا",
    "sindhiMeaning": "ڀڃڻ"
  },
  "壊": {
    "kanji": "壊",
    "onyomi": "カイ",
    "kunyomi": "こわ.す",
    "englishMeaning": "Collapse, Demolish",
    "urduMeaning": "تباہ کرنا",
    "sindhiMeaning": "تباهه ڪرڻ"
  },
  "救": {
    "kanji": "救",
    "onyomi": "キュウ",
    "kunyomi": "すく.う",
    "englishMeaning": "Salvation, Rescue",
    "urduMeaning": "بچانا",
    "sindhiMeaning": "بچائڻ"
  },
  "助": {
    "kanji": "助",
    "onyomi": "ジョ",
    "kunyomi": "たす.ける",
    "englishMeaning": "Help, Assist",
    "urduMeaning": "مدد کرنا",
    "sindhiMeaning": "مدد ڪرڻ"
  },
  "派": {
    "kanji": "派",
    "onyomi": "ハ",
    "kunyomi": "—",
    "englishMeaning": "Faction, Group",
    "urduMeaning": "گروہ",
    "sindhiMeaning": "گروهه"
  },
  "警": {
    "kanji": "警",
    "onyomi": "ケイ",
    "kunyomi": "いまし.める",
    "englishMeaning": "Police, Admonish",
    "urduMeaning": "پولیس",
    "sindhiMeaning": "پوليس"
  },
  "察": {
    "kanji": "察",
    "onyomi": "サツ",
    "kunyomi": "—",
    "englishMeaning": "Guess, Sense",
    "urduMeaning": "جائزہ لینا",
    "sindhiMeaning": "پتو لڳائڻ"
  },
  "管": {
    "kanji": "管",
    "onyomi": "カン",
    "kunyomi": "くだ",
    "englishMeaning": "Pipe, Manage",
    "urduMeaning": "انتظام",
    "sindhiMeaning": "انتظام"
  },
  "盗": {
    "kanji": "盗",
    "onyomi": "トウ",
    "kunyomi": "ぬす.む",
    "englishMeaning": "Steal",
    "urduMeaning": "چوری کرنا",
    "sindhiMeaning": "چوري ڪرڻ"
  },
  "殺": {
    "kanji": "殺",
    "onyomi": "サツ, セツ",
    "kunyomi": "ころ.す",
    "englishMeaning": "Kill",
    "urduMeaning": "قتل کرنا",
    "sindhiMeaning": "قتل ڪرڻ"
  },
  "逮": {
    "kanji": "逮",
    "onyomi": "タイ",
    "kunyomi": "—",
    "englishMeaning": "Arrest",
    "urduMeaning": "گرفتار کرنا",
    "sindhiMeaning": "گرفتار ڪرڻ"
  },
  "捕": {
    "kanji": "捕",
    "onyomi": "ホ",
    "kunyomi": "と.らえる",
    "englishMeaning": "Catch, Capture",
    "urduMeaning": "پکڑنا",
    "sindhiMeaning": "پڪڙڻ"
  },
  "逃": {
    "kanji": "逃",
    "onyomi": "トウ",
    "kunyomi": "に.げる",
    "englishMeaning": "Escape, Flee",
    "urduMeaning": "فرار ہونا",
    "sindhiMeaning": "فرار ٿيڻ"
  },
  "戦": {
    "kanji": "戦",
    "onyomi": "セン",
    "kunyomi": "たたか.う",
    "englishMeaning": "War, Battle",
    "urduMeaning": "جنگ",
    "sindhiMeaning": "جنگ"
  },
  "争": {
    "kanji": "争",
    "onyomi": "ソウ",
    "kunyomi": "あらそ.う",
    "englishMeaning": "Dispute, Contest",
    "urduMeaning": "تنازعہ",
    "sindhiMeaning": "تڪرار"
  },
  "競": {
    "kanji": "競",
    "onyomi": "キョウ, ケイ",
    "kunyomi": "きそ.う",
    "englishMeaning": "Compete",
    "urduMeaning": "مقابلہ کرنا",
    "sindhiMeaning": "مقابلو ڪرڻ"
  },
  "混": {
    "kanji": "混",
    "onyomi": "コン",
    "kunyomi": "ま.じる",
    "englishMeaning": "Mix, Chaos",
    "urduMeaning": "ملانا",
    "sindhiMeaning": "گڏ ڪرڻ"
  },
  "統": {
    "kanji": "統",
    "onyomi": "トウ",
    "kunyomi": "す.べる",
    "englishMeaning": "Control, Rule",
    "urduMeaning": "حکمرانی",
    "sindhiMeaning": "حڪمراني"
  },
  "領": {
    "kanji": "領",
    "onyomi": "リョウ",
    "kunyomi": "—",
    "englishMeaning": "Territory, Command",
    "urduMeaning": "علاقہ",
    "sindhiMeaning": "علائقو"
  },
  "捨": {
    "kanji": "捨",
    "onyomi": "シャ",
    "kunyomi": "す.てる",
    "englishMeaning": "Discard, Abandon",
    "urduMeaning": "پھینکنا",
    "sindhiMeaning": "اڇلائڻ"
  },
  "拾": {
    "kanji": "拾",
    "onyomi": "ジュウ, シュウ",
    "kunyomi": "ひろ.う",
    "englishMeaning": "Pick up, Gather",
    "urduMeaning": "اٹھانا",
    "sindhiMeaning": "کڻڻ"
  },
  "池": {
    "kanji": "池",
    "onyomi": "チ",
    "kunyomi": "いけ",
    "englishMeaning": "Pond",
    "urduMeaning": "تالاب",
    "sindhiMeaning": "تلاءُ"
  },
  "深": {
    "kanji": "深",
    "onyomi": "シン",
    "kunyomi": "ふか.い",
    "englishMeaning": "Deep",
    "urduMeaning": "گہرا",
    "sindhiMeaning": "گهرو"
  },
  "浅": {
    "kanji": "浅",
    "onyomi": "セン",
    "kunyomi": "あさ.い",
    "englishMeaning": "Shallow",
    "urduMeaning": "اوچھا",
    "sindhiMeaning": "اوچو"
  },
  "泳": {
    "kanji": "泳",
    "onyomi": "エイ",
    "kunyomi": "およ.ぐ",
    "englishMeaning": "Swim",
    "urduMeaning": "تیرنا",
    "sindhiMeaning": "ترڻ"
  },
  "流": {
    "kanji": "流",
    "onyomi": "リュウ",
    "kunyomi": "なが.れる",
    "englishMeaning": "Flow",
    "urduMeaning": "بہنا",
    "sindhiMeaning": "وهڻ"
  },
  "油": {
    "kanji": "油",
    "onyomi": "ユ",
    "kunyomi": "あぶら",
    "englishMeaning": "Oil",
    "urduMeaning": "تیل",
    "sindhiMeaning": "تيل"
  },
  "沈": {
    "kanji": "沈",
    "onyomi": "チン",
    "kunyomi": "しず.む",
    "englishMeaning": "Sink",
    "urduMeaning": "ڈوبنا",
    "sindhiMeaning": "ٻڏڻ"
  },
  "久": {
    "kanji": "久",
    "onyomi": "キュウ",
    "kunyomi": "ひさ.しい",
    "englishMeaning": "Long time",
    "urduMeaning": "طویل عرصہ",
    "sindhiMeaning": "ڊگهو عرصو"
  },
  "氷": {
    "kanji": "氷",
    "onyomi": "ヒョウ",
    "kunyomi": "こおり",
    "englishMeaning": "Ice",
    "urduMeaning": "برف",
    "sindhiMeaning": "برف"
  },
  "凍": {
    "kanji": "凍",
    "onyomi": "トウ",
    "kunyomi": "こお.る",
    "englishMeaning": "Freeze",
    "urduMeaning": "جمنا",
    "sindhiMeaning": "ڄمڻ"
  },
  "蔵": {
    "kanji": "蔵",
    "onyomi": "ゾウ",
    "kunyomi": "くら",
    "englishMeaning": "Storehouse, Conceal",
    "urduMeaning": "گودام",
    "sindhiMeaning": "گودام"
  },
  "庫": {
    "kanji": "庫",
    "onyomi": "コ",
    "kunyomi": "くら",
    "englishMeaning": "Warehouse, Garage",
    "urduMeaning": "ذخیرہ",
    "sindhiMeaning": "ذخيرو"
  },
  "涼": {
    "kanji": "涼",
    "onyomi": "リョウ",
    "kunyomi": "すず.しい",
    "englishMeaning": "Refreshing, Cool",
    "urduMeaning": "ٹھنڈا",
    "sindhiMeaning": "ٿڌو"
  },
  "景": {
    "kanji": "景",
    "onyomi": "ケイ",
    "kunyomi": "—",
    "englishMeaning": "Scenery, view",
    "urduMeaning": "منظر، نظارہ",
    "sindhiMeaning": "منظر، نظارو"
  },
  "影": {
    "kanji": "影",
    "onyomi": "エイ",
    "kunyomi": "かげ",
    "englishMeaning": "Shadow, silhouette",
    "urduMeaning": "سایہ، عکس",
    "sindhiMeaning": "ڇانو، عڪس"
  },
  "響": {
    "kanji": "響",
    "onyomi": "キョウ",
    "kunyomi": "ひび.く",
    "englishMeaning": "Echo, sound, influence",
    "urduMeaning": "گونج، اثر",
    "sindhiMeaning": "گونج، اثر"
  },
  "光": {
    "kanji": "光",
    "onyomi": "コウ",
    "kunyomi": "ひかり, ひか.る",
    "englishMeaning": "Light, ray",
    "urduMeaning": "روشنی، نور",
    "sindhiMeaning": "روشني، نور"
  },
  "陽": {
    "kanji": "陽",
    "onyomi": "ヨウ",
    "kunyomi": "ひ",
    "englishMeaning": "Sun, sunshine, positive",
    "urduMeaning": "سورج، دھوپ",
    "sindhiMeaning": "سج، روشني"
  },
  "星": {
    "kanji": "星",
    "onyomi": "セイ, ショウ",
    "kunyomi": "ほし",
    "englishMeaning": "Star",
    "urduMeaning": "ستارہ",
    "sindhiMeaning": "تارو"
  },
  "球": {
    "kanji": "球",
    "onyomi": "キュウ",
    "kunyomi": "たま",
    "englishMeaning": "Sphere, ball",
    "urduMeaning": "گیند، کرہ",
    "sindhiMeaning": "گولي، کرو"
  },
  "雲": {
    "kanji": "雲",
    "onyomi": "ウン",
    "kunyomi": "くも",
    "englishMeaning": "Cloud",
    "urduMeaning": "بادل",
    "sindhiMeaning": "ڪڪر"
  },
  "震": {
    "kanji": "震",
    "onyomi": "シン",
    "kunyomi": "ふる.う",
    "englishMeaning": "Shake, quake, tremble",
    "urduMeaning": "زلزلہ، کانپنا",
    "sindhiMeaning": "زلزلو، ڏڪڻ"
  },
  "振": {
    "kanji": "振",
    "onyomi": "シン",
    "kunyomi": "ふ.る, ふ.るう",
    "englishMeaning": "Shake, wave, swing",
    "urduMeaning": "ہلانا، لہرانا",
    "sindhiMeaning": "هيرڻ، لهرائڻ"
  },
  "揺": {
    "kanji": "揺",
    "onyomi": "ヨウ",
    "kunyomi": "ゆ.れる, ゆ.らぐ",
    "englishMeaning": "Swing, shake, sway",
    "urduMeaning": "جھولنا، ہلنا",
    "sindhiMeaning": "هلڻ، جهولڻ"
  },
  "秘": {
    "kanji": "秘",
    "onyomi": "ヒ",
    "kunyomi": "ひ.める",
    "englishMeaning": "Secret, conceal",
    "urduMeaning": "راز، خفیہ",
    "sindhiMeaning": "راز، ڳجهو"
  },
  "密": {
    "kanji": "密",
    "onyomi": "ミツ",
    "kunyomi": "—",
    "englishMeaning": "Dense, secret, precise",
    "urduMeaning": "گھنا، خفیہ",
    "sindhiMeaning": "ڳتيل، ڳجهو"
  },
  "厳": {
    "kanji": "厳",
    "onyomi": "ゲン",
    "kunyomi": "おごそ.か, きび.しい",
    "englishMeaning": "Strict, severe, solemn",
    "urduMeaning": "سخت، سنجیدہ",
    "sindhiMeaning": "سخت، سنجيدو"
  },
  "寄": {
    "kanji": "寄",
    "onyomi": "キ",
    "kunyomi": "よ.る, よ.せる",
    "englishMeaning": "Approach, gather, donate",
    "urduMeaning": "قریب آنا، جمع کرنا",
    "sindhiMeaning": "ويجهو اچڻ، گڏ ڪرڻ"
  },
  "歴": {
    "kanji": "歴",
    "onyomi": "レキ",
    "kunyomi": "—",
    "englishMeaning": "History, curriculum",
    "urduMeaning": "تاریخ، تجربہ",
    "sindhiMeaning": "تاريخ، تجربو"
  },
  "史": {
    "kanji": "史",
    "onyomi": "シ",
    "kunyomi": "—",
    "englishMeaning": "History, chronicle",
    "urduMeaning": "تاریخ",
    "sindhiMeaning": "تاريخ"
  },
  "紀": {
    "kanji": "紀",
    "onyomi": "キ",
    "kunyomi": "—",
    "englishMeaning": "Chronicle, account, era",
    "urduMeaning": "عہد، تاریخ",
    "sindhiMeaning": "دؤر، تاريخ"
  },
  "構": {
    "kanji": "構",
    "onyomi": "コウ",
    "kunyomi": "かま.える, かま.う",
    "englishMeaning": "Structure, set up, posture",
    "urduMeaning": "تعمیر، ڈھانچہ",
    "sindhiMeaning": "تعمير، جوڙجڪ"
  },
  "橋": {
    "kanji": "橋",
    "onyomi": "キョウ",
    "kunyomi": "はし",
    "englishMeaning": "Bridge",
    "urduMeaning": "پل",
    "sindhiMeaning": "پل"
  },
  "柱": {
    "kanji": "柱",
    "onyomi": "チュウ",
    "kunyomi": "はしら",
    "englishMeaning": "Pillar, post",
    "urduMeaning": "ستون، کھمبا",
    "sindhiMeaning": "ٿنڀو"
  },
  "位": {
    "kanji": "位",
    "onyomi": "イ",
    "kunyomi": "くらい, ぐらい",
    "englishMeaning": "Rank, status, position",
    "urduMeaning": "مقام، عہدہ",
    "sindhiMeaning": "مقام، عهدو"
  },
  "離": {
    "kanji": "離",
    "onyomi": "リ",
    "kunyomi": "はな.れる, はな.す",
    "englishMeaning": "Separate, distance",
    "urduMeaning": "الگ ہونا، دوری",
    "sindhiMeaning": "الڳ ٿيڻ، فاصلي تي"
  },
  "停": {
    "kanji": "停",
    "onyomi": "テイ",
    "kunyomi": "—",
    "englishMeaning": "Halt, stop",
    "urduMeaning": "رکنا، ٹھہرنا",
    "sindhiMeaning": "رڪڻ، بيهڻ"
  },
  "周": {
    "kanji": "周",
    "onyomi": "シュウ",
    "kunyomi": "まわ.り",
    "englishMeaning": "Circumference, round",
    "urduMeaning": "گھراؤ، چاروں طرف",
    "sindhiMeaning": "چؤطرف، گولائي"
  },
  "隣": {
    "kanji": "隣",
    "onyomi": "リン",
    "kunyomi": "となり",
    "englishMeaning": "Neighbor, next door",
    "urduMeaning": "پڑوسی، ساتھ والا",
    "sindhiMeaning": "پاڙيسري"
  },
  "横": {
    "kanji": "横",
    "onyomi": "オウ",
    "kunyomi": "よこ",
    "englishMeaning": "Side, horizontal",
    "urduMeaning": "سائیڈ، افقی",
    "sindhiMeaning": "پاسو، افقي"
  },
  "断": {
    "kanji": "断",
    "onyomi": "ダン",
    "kunyomi": "た.つ, ことわ.る",
    "englishMeaning": "Sever, refuse, judge",
    "urduMeaning": "کاٹنا، انکار کرنا",
    "sindhiMeaning": "ڪٽڻ، انڪار ڪرڻ"
  },
  "幅": {
    "kanji": "幅",
    "onyomi": "フク",
    "kunyomi": "はば",
    "englishMeaning": "Width, breadth",
    "urduMeaning": "چوڑائی",
    "sindhiMeaning": "ويڪر"
  },
  "訪": {
    "kanji": "訪",
    "onyomi": "ホウ",
    "kunyomi": "おとず.れる, たず.ねる",
    "englishMeaning": "Visit, call on",
    "urduMeaning": "ملاقات کرنا، دورہ کرنا",
    "sindhiMeaning": "ملڻ، دورو ڪرڻ"
  },
  "房": {
    "kanji": "房",
    "onyomi": "ボウ",
    "kunyomi": "ふさ",
    "englishMeaning": "Chamber, tuft, bunch",
    "urduMeaning": "کمرہ، گچھا",
    "sindhiMeaning": "ڪمرو، گڇو"
  },
  "諸": {
    "kanji": "諸",
    "onyomi": "ショ",
    "kunyomi": "もろ",
    "englishMeaning": "Various, many",
    "urduMeaning": "مختلف، کئی",
    "sindhiMeaning": "مختلف، گهڻا"
  },
  "貿": {
    "kanji": "貿",
    "onyomi": "ボウ",
    "kunyomi": "—",
    "englishMeaning": "Trade, exchange",
    "urduMeaning": "تجارت",
    "sindhiMeaning": "واپار"
  },
  "輸": {
    "kanji": "輸",
    "onyomi": "ユ",
    "kunyomi": "—",
    "englishMeaning": "Transport, import, export",
    "urduMeaning": "نقل و حمل، برآمد",
    "sindhiMeaning": "آمدورفت، برآمد"
  },
  "輪": {
    "kanji": "輪",
    "onyomi": "リン",
    "kunyomi": "わ",
    "englishMeaning": "Wheel, ring, circle",
    "urduMeaning": "پہیہ، دائرہ",
    "sindhiMeaning": "ڦيٿو، دائرو"
  },
  "往": {
    "kanji": "往",
    "onyomi": "オウ",
    "kunyomi": "—",
    "englishMeaning": "Depart, past, journey",
    "urduMeaning": "جانا، گزشتہ",
    "sindhiMeaning": "وڃڻ، ماضي"
  },
  "復": {
    "kanji": "復",
    "onyomi": "フク",
    "kunyomi": "—",
    "englishMeaning": "Restore, return",
    "urduMeaning": "واپسی، بحالی",
    "sindhiMeaning": "واپسي، بحالي"
  },
  "繰": {
    "kanji": "繰",
    "onyomi": "ソウ",
    "kunyomi": "く.る",
    "englishMeaning": "Spin, reel, repeat",
    "urduMeaning": "گھمانا، دہرانا",
    "sindhiMeaning": "گهمائڻ، ورجائڻ"
  },
  "守": {
    "kanji": "守",
    "onyomi": "シュ",
    "kunyomi": "まも.る, もり",
    "englishMeaning": "Protect, defend, guard",
    "urduMeaning": "حفاظت کرنا، دفاع",
    "sindhiMeaning": "حفاظت ڪرڻ، بچاءُ"
  },
  "宅": {
    "kanji": "宅",
    "onyomi": "タク",
    "kunyomi": "—",
    "englishMeaning": "House, home",
    "urduMeaning": "گھر، رہائش",
    "sindhiMeaning": "گهر، رهائش"
  },
  "静": {
    "kanji": "静",
    "onyomi": "セイ",
    "kunyomi": "しず.か",
    "englishMeaning": "Quiet, silent",
    "urduMeaning": "خاموش، پرسکون",
    "sindhiMeaning": "خاموش، پرسکون"
  },
  "暇": {
    "kanji": "暇",
    "onyomi": "カ",
    "kunyomi": "ひま",
    "englishMeaning": "Leisure, spare time",
    "urduMeaning": "فراغت، فرصت",
    "sindhiMeaning": "فارغ وقت، فرصت"
  },
  "趣": {
    "kanji": "趣",
    "onyomi": "シュ",
    "kunyomi": "おもむき",
    "englishMeaning": "Interest, taste, elegance",
    "urduMeaning": "دلچسپی، انداز",
    "sindhiMeaning": "دلچسپي، انداز"
  },
  "両": {
    "kanji": "両",
    "onyomi": "リョウ",
    "kunyomi": "—",
    "englishMeaning": "Both, two",
    "urduMeaning": "دونوں",
    "sindhiMeaning": "ٻئي"
  },
  "側": {
    "kanji": "側",
    "onyomi": "ソク",
    "kunyomi": "かわ, がわ",
    "englishMeaning": "Side, party",
    "urduMeaning": "طرف، پہلو",
    "sindhiMeaning": "پاسو، طرف"
  },
  "裏": {
    "kanji": "裏",
    "onyomi": "リ",
    "kunyomi": "うら",
    "englishMeaning": "back, reverse, inside",
    "urduMeaning": "پیچھے، اندرونی حصہ",
    "sindhiMeaning": "پٺ، اندريون حصو"
  },
  "刊": {
    "kanji": "刊",
    "onyomi": "カン",
    "kunyomi": "—",
    "englishMeaning": "publish, edition",
    "urduMeaning": "شائع کرنا، اشاعت",
    "sindhiMeaning": "شايع ڪرڻ، ڇپائي"
  },
  "詳": {
    "kanji": "詳",
    "onyomi": "ショウ",
    "kunyomi": "くわ.しい",
    "englishMeaning": "detailed, full",
    "urduMeaning": "تفصیلی",
    "sindhiMeaning": "تفصيلي"
  },
  "積": {
    "kanji": "積",
    "onyomi": "セキ",
    "kunyomi": "つ.む, つ.み",
    "englishMeaning": "pile up, stack, volume",
    "urduMeaning": "ڈھیر کرنا، جمع کرنا",
    "sindhiMeaning": "ڍير ڪرڻ، گڏ ڪرڻ"
  },
  "訳": {
    "kanji": "訳",
    "onyomi": "ヤク",
    "kunyomi": "わけ",
    "englishMeaning": "translate, reason, meaning",
    "urduMeaning": "ترجمہ، وجہ",
    "sindhiMeaning": "ترجمو، سبب"
  },
  "検": {
    "kanji": "検",
    "onyomi": "ケン",
    "kunyomi": "—",
    "englishMeaning": "examine, inspect",
    "urduMeaning": "جانچنا، معائنہ کرنا",
    "sindhiMeaning": "جاچڻ، معائنو ڪرڻ"
  },
  "討": {
    "kanji": "討",
    "onyomi": "トウ",
    "kunyomi": "う.つ",
    "englishMeaning": "discuss, attack, chastise",
    "urduMeaning": "بحث کرنا، حملہ کرنا",
    "sindhiMeaning": "بحث ڪرڻ، حملو ڪرڻ"
  },
  "塗": {
    "kanji": "塗",
    "onyomi": "ト",
    "kunyomi": "ぬ.る",
    "englishMeaning": "paint, plaster, smear",
    "urduMeaning": "پینٹ کرنا، ملنا",
    "sindhiMeaning": "رنگڻ، مليڻ"
  },
  "付": {
    "kanji": "付",
    "onyomi": "フ",
    "kunyomi": "つ.く, つ.ける",
    "englishMeaning": "adhere, attach, connect",
    "urduMeaning": "لگانا، منسلک کرنا",
    "sindhiMeaning": "لڳائڻ، ڳنڍڻ"
  },
  "貼": {
    "kanji": "貼",
    "onyomi": "チョウ",
    "kunyomi": "は.る",
    "englishMeaning": "paste, stick",
    "urduMeaning": "چپکانا",
    "sindhiMeaning": "چنبڙائڻ"
  },
  "念": {
    "kanji": "念",
    "onyomi": "ネン",
    "kunyomi": "—",
    "englishMeaning": "thought, sense, attention",
    "urduMeaning": "خیال، توجہ",
    "sindhiMeaning": "خيال، توجه"
  },
  "例": {
    "kanji": "例",
    "onyomi": "レイ",
    "kunyomi": "たと.える",
    "englishMeaning": "example, case, precedent",
    "urduMeaning": "مثال، نمونہ",
    "sindhiMeaning": "مثال، نمونو"
  },
  "余": {
    "kanji": "余",
    "onyomi": "ヨ",
    "kunyomi": "あま.る",
    "englishMeaning": "surplus, remainder",
    "urduMeaning": "بچت، زائد",
    "sindhiMeaning": "بچت، واڌو"
  },
  "除": {
    "kanji": "除",
    "onyomi": "ジョ, ジ",
    "kunyomi": "のぞ.く",
    "englishMeaning": "exclude, remove, divide",
    "urduMeaning": "خارج کرنا، نکالنا",
    "sindhiMeaning": "خارج ڪرڻ، ڪڍڻ"
  },
  "削": {
    "kanji": "削",
    "onyomi": "サク",
    "kunyomi": "けず.る",
    "englishMeaning": "whittle, sharpen, delete",
    "urduMeaning": "تراشنا، مٹانا",
    "sindhiMeaning": "تراشڻ، مٽائڻ"
  },
  "刻": {
    "kanji": "刻",
    "onyomi": "コク",
    "kunyomi": "きざ.む",
    "englishMeaning": "engrave, cut, time",
    "urduMeaning": "کندہ کرنا، وقت",
    "sindhiMeaning": "ڪنڊڻ، وقت"
  },
  "緩": {
    "kanji": "緩",
    "onyomi": "カン",
    "kunyomi": "ゆる.む, ゆる.める",
    "englishMeaning": "loose, slack, relax",
    "urduMeaning": "ڈھیلا، آرام دہ",
    "sindhiMeaning": "ڍلو، آرامده"
  },
  "苦": {
    "kanji": "苦",
    "onyomi": "ク",
    "kunyomi": "くる.しい, にが.い",
    "englishMeaning": "pain, bitter, suffering",
    "urduMeaning": "تکلیف، کڑوا",
    "sindhiMeaning": "تڪليف، ڪڙو"
  },
  "困": {
    "kanji": "困",
    "onyomi": "コン",
    "kunyomi": "こま.る",
    "englishMeaning": "trouble, difficult, distressed",
    "urduMeaning": "پریشانی، مشکل",
    "sindhiMeaning": "پريشاني، مشڪل"
  },
  "貧": {
    "kanji": "貧",
    "onyomi": "ヒン",
    "kunyomi": "まず.しい",
    "englishMeaning": "poor, poverty",
    "urduMeaning": "غریب، مفلس",
    "sindhiMeaning": "غريب، مفلس"
  },
  "乏": {
    "kanji": "乏",
    "onyomi": "ボウ",
    "kunyomi": "とぼ.しい",
    "englishMeaning": "scarce, lacking",
    "urduMeaning": "کمی، قلیل",
    "sindhiMeaning": "گهٽتائي، مختصر"
  },
  "幸": {
    "kanji": "幸",
    "onyomi": "コウ",
    "kunyomi": "さいわ.い, しあわ.せ",
    "englishMeaning": "happiness, luck",
    "urduMeaning": "خوشی، قسمت",
    "sindhiMeaning": "خوشي، قسمت"
  },
  "塩": {
    "kanji": "塩",
    "onyomi": "エン",
    "kunyomi": "しお",
    "englishMeaning": "salt",
    "urduMeaning": "نمک",
    "sindhiMeaning": "لوڻ"
  },
  "砂": {
    "kanji": "砂",
    "onyomi": "サ, シャ",
    "kunyomi": "すな",
    "englishMeaning": "sand",
    "urduMeaning": "ریت",
    "sindhiMeaning": "ريت"
  },
  "糖": {
    "kanji": "糖",
    "onyomi": "トウ",
    "kunyomi": "—",
    "englishMeaning": "sugar",
    "urduMeaning": "چینی",
    "sindhiMeaning": "کنڊ"
  },
  "模": {
    "kanji": "模",
    "onyomi": "モ, ボ",
    "kunyomi": "—",
    "englishMeaning": "imitation, pattern, model",
    "urduMeaning": "نقل، نمونہ",
    "sindhiMeaning": "نقل، نمونو"
  },
  "農": {
    "kanji": "農",
    "onyomi": "ノウ",
    "kunyomi": "—",
    "englishMeaning": "agriculture, farming",
    "urduMeaning": "زراعت، کاشتکاری",
    "sindhiMeaning": "زراعت، پوکيءَ جو ڪم"
  },
  "濃": {
    "kanji": "濃",
    "onyomi": "ノウ",
    "kunyomi": "こ.い",
    "englishMeaning": "thick, dense, dark",
    "urduMeaning": "گہرا، گاڑھا",
    "sindhiMeaning": "گهرو، ڳاڙهو"
  },
  "薄": {
    "kanji": "薄",
    "onyomi": "ハク",
    "kunyomi": "うす.い",
    "englishMeaning": "thin, weak, pale",
    "urduMeaning": "پتلا، ہلکا",
    "sindhiMeaning": "پتلو، هلڪو"
  },
  "厚": {
    "kanji": "厚",
    "onyomi": "コウ",
    "kunyomi": "あつ.い",
    "englishMeaning": "thick, kind",
    "urduMeaning": "موٹا، مہربان",
    "sindhiMeaning": "ٿلهو، مهربان"
  },
  "迫": {
    "kanji": "迫",
    "onyomi": "ハク",
    "kunyomi": "せま.る",
    "englishMeaning": "urge, press, close",
    "urduMeaning": "دباؤ ڈالنا، قریب آنا",
    "sindhiMeaning": "دٻاءُ وجهڻ، ويجهو اچڻ"
  },
  "伸": {
    "kanji": "伸",
    "onyomi": "シン",
    "kunyomi": "の.びる, の.ばす",
    "englishMeaning": "stretch, lengthen, grow",
    "urduMeaning": "پھیلانا، لمبا کرنا",
    "sindhiMeaning": "ڦهلائڻ، ڊگهو ڪرڻ"
  },
  "越": {
    "kanji": "越",
    "onyomi": "エツ",
    "kunyomi": "こ.す, こ.える",
    "englishMeaning": "surpass, cross over",
    "urduMeaning": "عبور کرنا، آگے نکلنا",
    "sindhiMeaning": "عبور ڪرڻ، اڳتي نڪرڻ"
  },
  "追": {
    "kanji": "追",
    "onyomi": "ツイ",
    "kunyomi": "お.う",
    "englishMeaning": "chase, follow, pursue",
    "urduMeaning": "پیچھا کرنا، تعاقب کرنا",
    "sindhiMeaning": "پٺيان پوڻ، پيڇو ڪرڻ"
  },
  "昇": {
    "kanji": "昇",
    "onyomi": "ショウ",
    "kunyomi": "のぼ.る",
    "englishMeaning": "rise, ascend",
    "urduMeaning": "بلندی پر جانا، چڑھنا",
    "sindhiMeaning": "مٿي چڙهڻ"
  },
  "札": {
    "kanji": "札",
    "onyomi": "サツ",
    "kunyomi": "ふだ",
    "englishMeaning": "tag, card, note",
    "urduMeaning": "پرچی، کارڈ",
    "sindhiMeaning": "پرچي، ڪارڊ"
  },
  "失": {
    "kanji": "失",
    "onyomi": "シツ",
    "kunyomi": "うしな.う",
    "englishMeaning": "lose, error, fault",
    "urduMeaning": "کھونا، غلطی",
    "sindhiMeaning": "وڃائڻ، غلطي"
  },
  "礼": {
    "kanji": "礼",
    "onyomi": "レイ, ライ",
    "kunyomi": "—",
    "englishMeaning": "courtesy, manners, etiquette",
    "urduMeaning": "تمیز، اخلاق",
    "sindhiMeaning": "تميز، اخلاق"
  },
  "謝": {
    "kanji": "謝",
    "onyomi": "シャ",
    "kunyomi": "あやま.る",
    "englishMeaning": "apologize, thank",
    "urduMeaning": "معافی مانگنا، شکریہ",
    "sindhiMeaning": "معافي وٺڻ، شڪريه"
  },
  "射": {
    "kanji": "射",
    "onyomi": "シャ",
    "kunyomi": "い.る",
    "englishMeaning": "shoot, radiation",
    "urduMeaning": "شوٹ کرنا، تیر چلانا",
    "sindhiMeaning": "نشانو لڳائڻ، تير هڻڻ"
  },
  "程": {
    "kanji": "程",
    "onyomi": "テイ",
    "kunyomi": "ほど",
    "englishMeaning": "extent, degree, measure",
    "urduMeaning": "حد، درجہ",
    "sindhiMeaning": "حد، درجو"
  },
  "誘": {
    "kanji": "誘",
    "onyomi": "ユウ",
    "kunyomi": "さそ.う",
    "englishMeaning": "invite, tempt, lure",
    "urduMeaning": "دعوت دینا، مائل کرنا",
    "sindhiMeaning": "دعوت ڏيڻ، مائل ڪرڻ"
  },
  "導": {
    "kanji": "導",
    "onyomi": "ドウ",
    "kunyomi": "みちび.く",
    "englishMeaning": "guide, lead, conduct",
    "urduMeaning": "رہنمائی کرنا، ہدایت دینا",
    "sindhiMeaning": "رهنمائي ڪرڻ، هدايت ڏيڻ"
  },
  "努": {
    "kanji": "努",
    "onyomi": "ド",
    "kunyomi": "つと.める",
    "englishMeaning": "toil, strive, exert",
    "urduMeaning": "محنت کرنا، کوشش کرنا",
    "sindhiMeaning": "محنت ڪرڻ، ڪوشش ڪرڻ"
  },
  "怒": {
    "kanji": "怒",
    "onyomi": "ド",
    "kunyomi": "いか.る, おこ.る",
    "englishMeaning": "angry, rage",
    "urduMeaning": "غصہ، ناراضگی",
    "sindhiMeaning": "غصو، ناراضگي"
  },
  "独": {
    "kanji": "独",
    "onyomi": "ドク",
    "kunyomi": "ひと.り",
    "englishMeaning": "alone, single, independent",
    "urduMeaning": "اکیلا",
    "sindhiMeaning": "اڪيلو"
  },
  "身": {
    "kanji": "身",
    "onyomi": "シン",
    "kunyomi": "み",
    "englishMeaning": "body, self",
    "urduMeaning": "جسم",
    "sindhiMeaning": "جسم"
  },
  "占": {
    "kanji": "占",
    "onyomi": "セン",
    "kunyomi": "し.める, うらな.う",
    "englishMeaning": "occupy, fortune-telling",
    "urduMeaning": "قبضہ کرنا، فال نکالنا",
    "sindhiMeaning": "قبضو ڪرڻ"
  },
  "処": {
    "kanji": "処",
    "onyomi": "ショ",
    "kunyomi": "ところ, おこな.う",
    "englishMeaning": "place, manage, deal with",
    "urduMeaning": "جگہ، انتظام کرنا",
    "sindhiMeaning": "جڳهه"
  },
  "紹": {
    "kanji": "紹",
    "onyomi": "ショウ",
    "kunyomi": "—",
    "englishMeaning": "introduce",
    "urduMeaning": "تعارف کروانا",
    "sindhiMeaning": "تعارف ڪرائڻ"
  },
  "介": {
    "kanji": "介",
    "onyomi": "カイ",
    "kunyomi": "—",
    "englishMeaning": "mediate, shellfish, shell",
    "urduMeaning": "درمیانی، مدد کرنا",
    "sindhiMeaning": "وچ وارو"
  },
  "招": {
    "kanji": "招",
    "onyomi": "ショウ",
    "kunyomi": "まね.く",
    "englishMeaning": "invite, beckon",
    "urduMeaning": "دعوت دینا",
    "sindhiMeaning": "دعوت ڏيڻ"
  },
  "婦": {
    "kanji": "婦",
    "onyomi": "フ",
    "kunyomi": "—",
    "englishMeaning": "lady, wife, woman",
    "urduMeaning": "خاتون",
    "sindhiMeaning": "عورت"
  },
  "奥": {
    "kanji": "奥",
    "onyomi": "オウ",
    "kunyomi": "おく",
    "englishMeaning": "inner part, deep",
    "urduMeaning": "اندرونی حصہ",
    "sindhiMeaning": "اندرون"
  },
  "皆": {
    "kanji": "皆",
    "onyomi": "カイ",
    "kunyomi": "みな",
    "englishMeaning": "all, everything",
    "urduMeaning": "سب، تمام",
    "sindhiMeaning": "سڀ"
  },
  "籍": {
    "kanji": "籍",
    "onyomi": "セキ",
    "kunyomi": "—",
    "englishMeaning": "register, enrollment",
    "urduMeaning": "رجسٹر",
    "sindhiMeaning": "رجسٽر"
  },
  "恋": {
    "kanji": "恋",
    "onyomi": "レン",
    "kunyomi": "こ.い, こ.う",
    "englishMeaning": "love, yearning",
    "urduMeaning": "پیار، محبت",
    "sindhiMeaning": "پيار"
  },
  "誕": {
    "kanji": "誕",
    "onyomi": "タン",
    "kunyomi": "—",
    "englishMeaning": "birth",
    "urduMeaning": "پیدائش",
    "sindhiMeaning": "پيدائش"
  },
  "祝": {
    "kanji": "祝",
    "onyomi": "シュク, シュウ",
    "kunyomi": "いわ.う",
    "englishMeaning": "celebrate, congratulate",
    "urduMeaning": "جشن منانا",
    "sindhiMeaning": "مبارڪباد"
  },
  "夢": {
    "kanji": "夢",
    "onyomi": "ム",
    "kunyomi": "ゆめ",
    "englishMeaning": "dream",
    "urduMeaning": "خواب",
    "sindhiMeaning": "سپنو"
  },
  "泣": {
    "kanji": "泣",
    "onyomi": "キュウ",
    "kunyomi": "な.く",
    "englishMeaning": "cry, weep",
    "urduMeaning": "رونا",
    "sindhiMeaning": "روڻ"
  },
  "涙": {
    "kanji": "涙",
    "onyomi": "ルイ",
    "kunyomi": "なみだ",
    "englishMeaning": "tear",
    "urduMeaning": "آنسو",
    "sindhiMeaning": "اکڙين جا لڙڪ"
  },
  "喜": {
    "kanji": "喜",
    "onyomi": "キ",
    "kunyomi": "よろこ.ぶ",
    "englishMeaning": "rejoice, delight",
    "urduMeaning": "خوشی",
    "sindhiMeaning": "خوشي"
  },
  "恥": {
    "kanji": "恥",
    "onyomi": "チ",
    "kunyomi": "は.じる, はじ",
    "englishMeaning": "shame, embarrassment",
    "urduMeaning": "شرمندگی",
    "sindhiMeaning": "شرم"
  },
  "弁": {
    "kanji": "弁",
    "onyomi": "ベン",
    "kunyomi": "わきま.える, はなびら",
    "englishMeaning": "speech, valve, petal",
    "urduMeaning": "تقریر، والو",
    "sindhiMeaning": "ڳالهائڻ"
  },
  "看": {
    "kanji": "看",
    "onyomi": "カン",
    "kunyomi": "み.る",
    "englishMeaning": "watch over, nurse",
    "urduMeaning": "نگرانی کرنا",
    "sindhiMeaning": "نگراني"
  },
  "護": {
    "kanji": "護",
    "onyomi": "ゴ",
    "kunyomi": "まも.る",
    "englishMeaning": "safeguard, protect",
    "urduMeaning": "حفاظت کرنا",
    "sindhiMeaning": "حفاظت"
  },
  "師": {
    "kanji": "師",
    "onyomi": "シ",
    "kunyomi": "—",
    "englishMeaning": "expert, master, teacher",
    "urduMeaning": "استاد، ماہر",
    "sindhiMeaning": "استاد"
  },
  "患": {
    "kanji": "患",
    "onyomi": "カン",
    "kunyomi": "わずら.う",
    "englishMeaning": "afflicted, suffer, patient",
    "urduMeaning": "مریض، تکلیف",
    "sindhiMeaning": "بيمار"
  },
  "述": {
    "kanji": "述",
    "onyomi": "ジュツ",
    "kunyomi": "の.べる",
    "englishMeaning": "state, mention, express",
    "urduMeaning": "بیان کرنا",
    "sindhiMeaning": "بيان ڪرڻ"
  },
  "訴": {
    "kanji": "訴",
    "onyomi": "ソ",
    "kunyomi": "うった.える",
    "englishMeaning": "sue, accuse, appeal",
    "urduMeaning": "شکایت کرنا، مقدمہ کرنا",
    "sindhiMeaning": "شڪايت ڪرڻ"
  },
  "迷": {
    "kanji": "迷",
    "onyomi": "メイ",
    "kunyomi": "まよ.う",
    "englishMeaning": "lost, perplexed, stray",
    "urduMeaning": "کھو جانا، الجھن",
    "sindhiMeaning": "گم ٿيڻ"
  },
  "惑": {
    "kanji": "惑",
    "onyomi": "ワク",
    "kunyomi": "まど.う",
    "englishMeaning": "beguile, perplex, delusion",
    "urduMeaning": "الجھن میں ڈالنا",
    "sindhiMeaning": "الجهن"
  },
  "域": {
    "kanji": "域",
    "onyomi": "イキ",
    "kunyomi": "—",
    "englishMeaning": "range, region, territory",
    "urduMeaning": "علاقہ",
    "sindhiMeaning": "علائقو"
  },
  "権": {
    "kanji": "権",
    "onyomi": "ケン",
    "kunyomi": "—",
    "englishMeaning": "authority, power, right",
    "urduMeaning": "اختیار، طاقت",
    "sindhiMeaning": "اختيار"
  },
  "贈": {
    "kanji": "贈",
    "onyomi": "ゾウ",
    "kunyomi": "おく.る",
    "englishMeaning": "present, gift",
    "urduMeaning": "تحفہ دینا",
    "sindhiMeaning": "تحفو ڏيڻ"
  },
  "与": {
    "kanji": "与",
    "onyomi": "ヨ",
    "kunyomi": "あた.える",
    "englishMeaning": "give, grant",
    "urduMeaning": "دینا",
    "sindhiMeaning": "ڏيڻ"
  },
  "貯": {
    "kanji": "貯",
    "onyomi": "チョ",
    "kunyomi": "た.める",
    "englishMeaning": "savings, store",
    "urduMeaning": "بچت، جمع کرنا",
    "sindhiMeaning": "بچت"
  },
  "預": {
    "kanji": "預",
    "onyomi": "ヨ",
    "kunyomi": "あず.ける",
    "englishMeaning": "deposit, entrust",
    "urduMeaning": "جمع کروانا",
    "sindhiMeaning": "جمع ڪرڻ"
  },
  "得": {
    "kanji": "得",
    "onyomi": "トク",
    "kunyomi": "え.る",
    "englishMeaning": "gain, get, profit",
    "urduMeaning": "حاصل کرنا، نفع",
    "sindhiMeaning": "حاصل ڪرڻ"
  },
  "燃": {
    "kanji": "燃",
    "onyomi": "ネン",
    "kunyomi": "も.える, も.やす",
    "englishMeaning": "burn",
    "urduMeaning": "جلنا",
    "sindhiMeaning": "ٻرڻ"
  },
  "焼": {
    "kanji": "焼",
    "onyomi": "ショウ",
    "kunyomi": "や.く",
    "englishMeaning": "bake, burn",
    "urduMeaning": "پکانا، جلانا",
    "sindhiMeaning": "پچائڻ"
  },
  "乾": {
    "kanji": "乾",
    "onyomi": "カン",
    "kunyomi": "かわ.く, かわ.かす",
    "englishMeaning": "dry",
    "urduMeaning": "خشک",
    "sindhiMeaning": "سڪل"
  },
  "幹": {
    "kanji": "幹",
    "onyomi": "カン",
    "kunyomi": "みき",
    "englishMeaning": "tree trunk, main part",
    "urduMeaning": "تنا",
    "sindhiMeaning": "ٿڙ"
  },
  "素": {
    "kanji": "素",
    "onyomi": "ソ, ス",
    "kunyomi": "—",
    "englishMeaning": "element, raw, plain",
    "urduMeaning": "عنصر، سادہ",
    "sindhiMeaning": "عنصر"
  },
  "岸": {
    "kanji": "岸",
    "onyomi": "ガン",
    "kunyomi": "きし",
    "englishMeaning": "shore, coast",
    "urduMeaning": "ساحل، کنارہ",
    "sindhiMeaning": "ڪنارو"
  },
  "庭": {
    "kanji": "庭",
    "onyomi": "テイ",
    "kunyomi": "にわ",
    "englishMeaning": "garden, courtyard",
    "urduMeaning": "باغیچہ",
    "sindhiMeaning": "باغ"
  },
  "桜": {
    "kanji": "桜",
    "onyomi": "オウ",
    "kunyomi": "さくら",
    "englishMeaning": "cherry blossom",
    "urduMeaning": "چیری کا پھول",
    "sindhiMeaning": "چيري گل"
  },
  "咲": {
    "kanji": "咲",
    "onyomi": "—",
    "kunyomi": "さ.く",
    "englishMeaning": "bloom, flower",
    "urduMeaning": "کھلنا",
    "sindhiMeaning": "گل ڦلجڻ"
  },
  "吹": {
    "kanji": "吹",
    "onyomi": "スイ",
    "kunyomi": "ふ.く",
    "englishMeaning": "blow, breathe",
    "urduMeaning": "پھونکنا",
    "sindhiMeaning": "ڦوڪ ڏيڻ"
  },
  "散": {
    "kanji": "散",
    "onyomi": "サン",
    "kunyomi": "ち.る, ち.らす, ち.らかす, ばら, ちり",
    "englishMeaning": "scatter, disperse, spend",
    "urduMeaning": "بکھرنا، پھیلنا",
    "sindhiMeaning": "کھیلجڻ، ٽڙڻ"
  },
  "植": {
    "kanji": "植",
    "onyomi": "ショク",
    "kunyomi": "う.える, う.わる",
    "englishMeaning": "plant, vegetation",
    "urduMeaning": "پودا لگانا، شجرکاری",
    "sindhiMeaning": "ٻوٽو پوکڻ"
  },
  "根": {
    "kanji": "根",
    "onyomi": "コン",
    "kunyomi": "ね",
    "englishMeaning": "root, base, foundation",
    "urduMeaning": "جڑ، بنیاد",
    "sindhiMeaning": "مور، بنياد"
  },
  "板": {
    "kanji": "板",
    "onyomi": "ハン, バン",
    "kunyomi": "いた",
    "englishMeaning": "board, plank, plate",
    "urduMeaning": "تختہ، بورڈ",
    "sindhiMeaning": "تختو"
  },
  "掲": {
    "kanji": "掲",
    "onyomi": "ケイ",
    "kunyomi": "かか.げる",
    "englishMeaning": "put up, post, display",
    "urduMeaning": "آویزاں کرنا، مشتہر کرنا",
    "sindhiMeaning": "ٻڌائڻ، لڳائڻ"
  },
  "草": {
    "kanji": "草",
    "onyomi": "ソウ",
    "kunyomi": "くさ",
    "englishMeaning": "grass, weed, herb",
    "urduMeaning": "گھاس، جڑی بوٹی",
    "sindhiMeaning": "گاهه"
  },
  "吸": {
    "kanji": "吸",
    "onyomi": "キュウ",
    "kunyomi": "す.う",
    "englishMeaning": "inhale, suck, absorb",
    "urduMeaning": "سانس لینا، چوسنا",
    "sindhiMeaning": "ساھ کڻڻ، چوسڻ"
  },
  "及": {
    "kanji": "及",
    "onyomi": "キュウ",
    "kunyomi": "およ.ぶ, およ.び, およ.ぼす",
    "englishMeaning": "reach, extend, offer",
    "urduMeaning": "پہنچنا، وسعت پانا",
    "sindhiMeaning": "پھچڻ، رسڻ"
  },
  "胃": {
    "kanji": "胃",
    "onyomi": "イ",
    "kunyomi": "—",
    "englishMeaning": "stomach",
    "urduMeaning": "معدہ، پیٹ",
    "sindhiMeaning": "معدو"
  },
  "皿": {
    "kanji": "皿",
    "onyomi": "ベイ",
    "kunyomi": "さら",
    "englishMeaning": "dish, plate",
    "urduMeaning": "تھالی، پلیٹ",
    "sindhiMeaning": "ٿالهي"
  },
  "血": {
    "kanji": "血",
    "onyomi": "ケツ",
    "kunyomi": "ち",
    "englishMeaning": "blood",
    "urduMeaning": "خون، لہو",
    "sindhiMeaning": "رت"
  },
  "容": {
    "kanji": "容",
    "onyomi": "ヨウ",
    "kunyomi": "い.れる",
    "englishMeaning": "contain, form, appearance",
    "urduMeaning": "مشتمل ہونا، شکل، گنجائش",
    "sindhiMeaning": "سمايو، شڪل"
  },
  "骨": {
    "kanji": "骨",
    "onyomi": "コツ",
    "kunyomi": "ほね",
    "englishMeaning": "bone, frame",
    "urduMeaning": "ہڈی، ڈھانچہ",
    "sindhiMeaning": "هڏي"
  },
  "滑": {
    "kanji": "滑",
    "onyomi": "カツ, コツ",
    "kunyomi": "すべ.る, なめ.らか",
    "englishMeaning": "slip, slide, smooth",
    "urduMeaning": "پھسلنا، ہموار",
    "sindhiMeaning": "پسڻ، هموار"
  },
  "折": {
    "kanji": "折",
    "onyomi": "セツ",
    "kunyomi": "お.る, お.れる, おり",
    "englishMeaning": "fold, break, bend",
    "urduMeaning": "موڑنا، توڑنا",
    "sindhiMeaning": "مروڙڻ، ڀڃڻ"
  },
  "健": {
    "kanji": "健",
    "onyomi": "ケン",
    "kunyomi": "すこ.やか",
    "englishMeaning": "healthy, strong",
    "urduMeaning": "صحت مند، تندرست",
    "sindhiMeaning": "تندرست"
  },
  "康": {
    "kanji": "康",
    "onyomi": "コウ",
    "kunyomi": "—",
    "englishMeaning": "ease, peace",
    "urduMeaning": "آرام، سکون",
    "sindhiMeaning": "آرام، سڪون"
  },
  "珍": {
    "kanji": "珍",
    "onyomi": "チン",
    "kunyomi": "めずら.しい",
    "englishMeaning": "rare, curious, precious",
    "urduMeaning": "نایاب، انوکھا",
    "sindhiMeaning": "انوکو، ناياب"
  },
  "撮": {
    "kanji": "撮",
    "onyomi": "サツ",
    "kunyomi": "と.る, つま.む",
    "englishMeaning": "take, snapshot, pick up",
    "urduMeaning": "تصویر لینا، پکڑنا",
    "sindhiMeaning": "تصوير ڪڍڻ، کڻڻ"
  },
  "再": {
    "kanji": "再",
    "onyomi": "サイ, サ",
    "kunyomi": "ふたた.び",
    "englishMeaning": "again, twice, re-",
    "urduMeaning": "دوبارہ، مکرر",
    "sindhiMeaning": "ٻيهر"
  },
  "放": {
    "kanji": "放",
    "onyomi": "ホウ",
    "kunyomi": "はな.す, はな.つ, ほお.る",
    "englishMeaning": "release, set free, emit",
    "urduMeaning": "آزاد کرنا، چھوڑنا",
    "sindhiMeaning": "آزاد ڪرڻ، ڇڏڻ"
  },
  "装": {
    "kanji": "装",
    "onyomi": "ソウ, ショウ",
    "kunyomi": "よそお.う",
    "englishMeaning": "attire, dress, pretend",
    "urduMeaning": "لباس، سجاوٹ",
    "sindhiMeaning": "لباس، سينگار"
  },
  "鏡": {
    "kanji": "鏡",
    "onyomi": "キョウ",
    "kunyomi": "かがみ",
    "englishMeaning": "mirror, lens",
    "urduMeaning": "آئینہ، شیشہ",
    "sindhiMeaning": "آئڻو"
  },
  "固": {
    "kanji": "固",
    "onyomi": "コ",
    "kunyomi": "かた.める, かた.まる, かた.い",
    "englishMeaning": "harden, set, solid",
    "urduMeaning": "سخت، مضبوط",
    "sindhiMeaning": "سخت، مضبوط"
  },
  "博": {
    "kanji": "博",
    "onyomi": "ハク, バク",
    "kunyomi": "—",
    "englishMeaning": "dr., wide, extensive",
    "urduMeaning": "ڈاکٹر، وسیع",
    "sindhiMeaning": "وسيع، عالم"
  },
  "催": {
    "kanji": "催",
    "onyomi": "サイ",
    "kunyomi": "もよお.す",
    "englishMeaning": "sponsor, host, hold",
    "urduMeaning": "منعقد کرنا، اہتمام کرنا",
    "sindhiMeaning": "منعقد ڪرڻ، سڏڻ"
  },
  "徴": {
    "kanji": "徴",
    "onyomi": "チョウ",
    "kunyomi": "しるし",
    "englishMeaning": "sign, indication, summon",
    "urduMeaning": "نشانی، علامت",
    "sindhiMeaning": "نشاني، علامت"
  },
  "許": {
    "kanji": "許",
    "onyomi": "キョ",
    "kunyomi": "ゆる.す, もと",
    "englishMeaning": "permit, allow, forgive",
    "urduMeaning": "اجازت دینا، معاف کرنا",
    "sindhiMeaning": "اجازت ڏيڻ، معاف ڪرڻ"
  },
  "免": {
    "kanji": "免",
    "onyomi": "メン",
    "kunyomi": "まぬか.れる",
    "englishMeaning": "exemption, discharge",
    "urduMeaning": "استثنیٰ، چھٹکارا",
    "sindhiMeaning": "خلاسي، معافي"
  },
  "証": {
    "kanji": "証",
    "onyomi": "ショウ",
    "kunyomi": "あかし",
    "englishMeaning": "evidence, proof, certificate",
    "urduMeaning": "ثبوت، شہادت",
    "sindhiMeaning": "ثبوت، شهادت"
  },
  "鳥": {
    "kanji": "鳥",
    "onyomi": "チョウ",
    "kunyomi": "とり",
    "englishMeaning": "bird",
    "urduMeaning": "پرندہ، چڑیا",
    "sindhiMeaning": "پکي"
  },
  "鳴": {
    "kanji": "鳴",
    "onyomi": "メイ",
    "kunyomi": "な.く, な.る, な.らす",
    "englishMeaning": "chirp, cry, ring",
    "urduMeaning": "چہچہانا، آواز نکالنا",
    "sindhiMeaning": "آواز ڪڍڻ، ڳائڻ"
  },
  "声": {
    "kanji": "声",
    "onyomi": "セイ, ショウ",
    "kunyomi": "こえ, こわ",
    "englishMeaning": "voice",
    "urduMeaning": "آواز",
    "sindhiMeaning": "آواز"
  },
  "卵": {
    "kanji": "卵",
    "onyomi": "ラン",
    "kunyomi": "たまご",
    "englishMeaning": "egg, ovum",
    "urduMeaning": "انڈا",
    "sindhiMeaning": "آنرو"
  },
  "犬": {
    "kanji": "犬",
    "onyomi": "ケン",
    "kunyomi": "いぬ",
    "englishMeaning": "dog",
    "urduMeaning": "کتا",
    "sindhiMeaning": "ڪتو"
  },
  "馬": {
    "kanji": "馬",
    "onyomi": "バ",
    "kunyomi": "うま, ま",
    "englishMeaning": "horse",
    "urduMeaning": "گھوڑا",
    "sindhiMeaning": "گهوڙو"
  },
  "駐": {
    "kanji": "駐",
    "onyomi": "チュウ",
    "kunyomi": "—",
    "englishMeaning": "park, dwell, stop",
    "urduMeaning": "رکنا، قیام کرنا",
    "sindhiMeaning": "پارڪنگ، رهڻ"
  },
  "騒": {
    "kanji": "騒",
    "onyomi": "ソウ",
    "kunyomi": "さわ.ぐ",
    "englishMeaning": "noise, bother, disturb",
    "urduMeaning": "شور مچانا، ہنگامہ",
    "sindhiMeaning": "شور ڪرڻ، گوڙ ڪرڻ"
  },
  "刺": {
    "kanji": "刺",
    "onyomi": "シ",
    "kunyomi": "さ.す, さ.さる, とげ",
    "englishMeaning": "thorn, pierce, stab",
    "urduMeaning": "کانٹا، چبھونا",
    "sindhiMeaning": "ڪنڊو، چڀڻ"
  },
  "激": {
    "kanji": "激",
    "onyomi": "ゲキ",
    "kunyomi": "はげ.しい",
    "englishMeaning": "violent, intense, furious",
    "urduMeaning": "شدید، زبردست",
    "sindhiMeaning": "تيز، شديد"
  },
  "驚": {
    "kanji": "驚",
    "onyomi": "キョウ",
    "kunyomi": "おどろ.く",
    "englishMeaning": "surprise, astonish, frighten",
    "urduMeaning": "حیران ہونا، چونکنا",
    "sindhiMeaning": "حيران ٿيڻ"
  },
  "倒": {
    "kanji": "倒",
    "onyomi": "トウ",
    "kunyomi": "たお.れる, たお.す",
    "englishMeaning": "collapse, fall, defeat",
    "urduMeaning": "گرنا، شکست دینا",
    "sindhiMeaning": "ڊهڻ، ڪيرائڻ"
  },
  "傾": {
    "kanji": "傾",
    "onyomi": "ケイ",
    "kunyomi": "かたむ.く, かたむ.ける",
    "englishMeaning": "lean, incline, tilt",
    "urduMeaning": "جھکنا، مائل ہونا",
    "sindhiMeaning": "جهڪڻ، مائل ٿيڻ"
  },
  "柔": {
    "kanji": "柔",
    "onyomi": "ジュウ, ニュウ",
    "kunyomi": "やわ.らか, やわ.らかい",
    "englishMeaning": "tender, soft, gentle",
    "urduMeaning": "نرم، ملائم",
    "sindhiMeaning": "نرم، ملائم"
  },
  "張": {
    "kanji": "張",
    "onyomi": "チョウ",
    "kunyomi": "は.る",
    "englishMeaning": "stretch, spread, expand",
    "urduMeaning": "پھیلانا، تناؤ",
    "sindhiMeaning": "پھیلائڻ، تنڻ"
  },
  "突": {
    "kanji": "突",
    "onyomi": "トツ",
    "kunyomi": "つ.く",
    "englishMeaning": "stab, thrust, conflict",
    "urduMeaning": "تکڑانا، اچانک حملہ",
    "sindhiMeaning": "ٽڪرائڻ، اوچتو حملو"
  },
  "壁": {
    "kanji": "壁",
    "onyomi": "ヘキ",
    "kunyomi": "かべ",
    "englishMeaning": "wall, lining",
    "urduMeaning": "دیوار",
    "sindhiMeaning": "ڀت"
  },
  "弾": {
    "kanji": "弾",
    "onyomi": "ダン",
    "kunyomi": "たま, はず.む, ひ.く",
    "englishMeaning": "bullet, shell, bounce",
    "urduMeaning": "گولی، اچھالنا",
    "sindhiMeaning": "گوري، اڇلڻ"
  },
  "丸": {
    "kanji": "丸",
    "onyomi": "ガン",
    "kunyomi": "まる, まる.い, まる.める",
    "englishMeaning": "round, circle, full",
    "urduMeaning": "گول، دائرہ",
    "sindhiMeaning": "گول، دائرو"
  },
  "攻": {
    "kanji": "攻",
    "onyomi": "コウ",
    "kunyomi": "せ.める",
    "englishMeaning": "aggression, attack",
    "urduMeaning": "حملہ کرنا",
    "sindhiMeaning": "حملو ڪرڻ"
  },
  "撃": {
    "kanji": "撃",
    "onyomi": "ゲキ",
    "kunyomi": "う.つ",
    "englishMeaning": "attack, strike",
    "urduMeaning": "مارنا، حملہ",
    "sindhiMeaning": "مارڻ، حملو"
  },
  "絶": {
    "kanji": "絶",
    "onyomi": "ゼツ",
    "kunyomi": "た.える, た.やす, た.つ",
    "englishMeaning": "extinguish, discontinue",
    "urduMeaning": "ختم، منقطع",
    "sindhiMeaning": "ختم، ختم ٿيڻ"
  },
  "防": {
    "kanji": "防",
    "onyomi": "ボウ",
    "kunyomi": "ふせ.ぐ",
    "englishMeaning": "defend, protect",
    "urduMeaning": "بچاؤ، دفاع",
    "sindhiMeaning": "بچاءُ، دفاع"
  },
  "抵": {
    "kanji": "抵",
    "onyomi": "テイ",
    "kunyomi": "—",
    "englishMeaning": "resist, reach",
    "urduMeaning": "مزاحمت، مخالفت",
    "sindhiMeaning": "مزاحمت، مخالفت"
  },
  "勢": {
    "kanji": "勢",
    "onyomi": "セイ",
    "kunyomi": "いきお.い",
    "englishMeaning": "force, energy, power",
    "urduMeaning": "طاقت، جوش",
    "sindhiMeaning": "طاقت، جوش"
  },
  "姿": {
    "kanji": "姿",
    "onyomi": "シ",
    "kunyomi": "すがた",
    "englishMeaning": "figure, form, appearance",
    "urduMeaning": "شکل، انداز",
    "sindhiMeaning": "شڪل، انداز"
  },
  "恐": {
    "kanji": "恐",
    "onyomi": "キョウ",
    "kunyomi": "おそ.れる, おそ.ろしい",
    "englishMeaning": "fear, dread",
    "urduMeaning": "خوف، ڈر",
    "sindhiMeaning": "خوف، ڊپ"
  },
  "怖": {
    "kanji": "怖",
    "onyomi": "フ",
    "kunyomi": "こわ.い, こわ.がる",
    "englishMeaning": "frightened, scary",
    "urduMeaning": "خوفناک",
    "sindhiMeaning": "خوفناڪ"
  },
  "糸": {
    "kanji": "糸",
    "onyomi": "シ",
    "kunyomi": "いと",
    "englishMeaning": "thread",
    "urduMeaning": "دھاگا",
    "sindhiMeaning": "ڌاڳو"
  },
  "孫": {
    "kanji": "孫",
    "onyomi": "ソン",
    "kunyomi": "まご",
    "englishMeaning": "grandchild",
    "urduMeaning": "پوتا/پوتی",
    "sindhiMeaning": "پوٽو/پوٽي"
  },
  "綿": {
    "kanji": "綿",
    "onyomi": "メン",
    "kunyomi": "わた",
    "englishMeaning": "cotton",
    "urduMeaning": "روئی",
    "sindhiMeaning": "روئي"
  },
  "偉": {
    "kanji": "偉",
    "onyomi": "イ",
    "kunyomi": "えら.い",
    "englishMeaning": "admirable, great",
    "urduMeaning": "عظیم، شاندار",
    "sindhiMeaning": "عظيم، شاندار"
  },
  "爪": {
    "kanji": "爪",
    "onyomi": "ソウ",
    "kunyomi": "つめ, つま",
    "englishMeaning": "claw, nail",
    "urduMeaning": "ناخن",
    "sindhiMeaning": "ننهن"
  },
  "机": {
    "kanji": "机",
    "onyomi": "キ",
    "kunyomi": "つくえ",
    "englishMeaning": "desk",
    "urduMeaning": "میز",
    "sindhiMeaning": "ميز"
  },
  "棚": {
    "kanji": "棚",
    "onyomi": "—",
    "kunyomi": "たな",
    "englishMeaning": "shelf",
    "urduMeaning": "الماری کا خانہ",
    "sindhiMeaning": "رئڪ، الماري جو خانو"
  },
  "針": {
    "kanji": "針",
    "onyomi": "シン",
    "kunyomi": "はり",
    "englishMeaning": "needle, pin",
    "urduMeaning": "سوئی",
    "sindhiMeaning": "سئي"
  },
  "釣": {
    "kanji": "釣",
    "onyomi": "チョウ",
    "kunyomi": "つ.る",
    "englishMeaning": "fishing",
    "urduMeaning": "مچھلی پکڑنا",
    "sindhiMeaning": "مڇي مارڻ"
  },
  "鍵": {
    "kanji": "鍵",
    "onyomi": "ケン",
    "kunyomi": "かぎ",
    "englishMeaning": "key",
    "urduMeaning": "چابی",
    "sindhiMeaning": "ڪنجي"
  },
  "鍋": {
    "kanji": "鍋",
    "onyomi": "カ",
    "kunyomi": "なべ",
    "englishMeaning": "pot, pan",
    "urduMeaning": "دیگچی، کڑاہی",
    "sindhiMeaning": "ديڳڙي"
  },
  "寿": {
    "kanji": "寿",
    "onyomi": "ジュ",
    "kunyomi": "ことぶき",
    "englishMeaning": "long life, congratulations",
    "urduMeaning": "عمر درازی، مبارک",
    "sindhiMeaning": "ڊگهي عمر، مبارڪ"
  },
  "司": {
    "kanji": "司",
    "onyomi": "シ",
    "kunyomi": "つかさど.る",
    "englishMeaning": "administer, director",
    "urduMeaning": "انتظامیہ، عہدہ دار",
    "sindhiMeaning": "انتظام، عهديدار"
  },
  "泥": {
    "kanji": "泥",
    "onyomi": "デイ",
    "kunyomi": "どろ",
    "englishMeaning": "mud",
    "urduMeaning": "کیچڑ",
    "sindhiMeaning": "چڪر، گپ"
  },
  "棒": {
    "kanji": "棒",
    "onyomi": "ボウ",
    "kunyomi": "—",
    "englishMeaning": "rod, stick",
    "urduMeaning": "لاٹھی، چھڑی",
    "sindhiMeaning": "لاٺي، لٺ"
  },
  "湯": {
    "kanji": "湯",
    "onyomi": "トウ",
    "kunyomi": "ゆ",
    "englishMeaning": "hot water",
    "urduMeaning": "گرم پانی",
    "sindhiMeaning": "گرم پاڻي"
  },
  "沸": {
    "kanji": "沸",
    "onyomi": "フツ",
    "kunyomi": "わ.く, わ.かす",
    "englishMeaning": "boil",
    "urduMeaning": "ابالنا",
    "sindhiMeaning": "اوٻارڻ"
  },
  "濯": {
    "kanji": "濯",
    "onyomi": "タク",
    "kunyomi": "すす.ぐ",
    "englishMeaning": "wash, laundry",
    "urduMeaning": "دھونا",
    "sindhiMeaning": "ڌوئڻ"
  },
  "濡": {
    "kanji": "濡",
    "onyomi": "ジュ",
    "kunyomi": "ぬ.れる, ぬ.らす",
    "englishMeaning": "wet, damp",
    "urduMeaning": "گیلا",
    "sindhiMeaning": "بُڻيل، آلو"
  },
  "喫": {
    "kanji": "喫",
    "onyomi": "キツ",
    "kunyomi": "の.む",
    "englishMeaning": "consume, eat, drink",
    "urduMeaning": "کھانا، پینا",
    "sindhiMeaning": "کائڻ، پيئڻ"
  },
  "怠": {
    "kanji": "怠",
    "onyomi": "タイ",
    "kunyomi": "なま.ける, おこた.る",
    "englishMeaning": "lazy, neglect",
    "urduMeaning": "سستی، غفلت",
    "sindhiMeaning": "سستي، غفلت"
  },
  "懸": {
    "kanji": "懸",
    "onyomi": "ケン, ケ",
    "kunyomi": "か.ける",
    "englishMeaning": "suspend, hang",
    "urduMeaning": "لٹکانا، منحصر",
    "sindhiMeaning": "لٽڪائڻ، منحصر"
  },
  "憩": {
    "kanji": "憩",
    "onyomi": "ケイ",
    "kunyomi": "いこ.い, いこ.う",
    "englishMeaning": "rest, relaxation",
    "urduMeaning": "آرام",
    "sindhiMeaning": "آرام"
  },
  "井": {
    "kanji": "井",
    "onyomi": "セイ, ショウ",
    "kunyomi": "い",
    "englishMeaning": "well",
    "urduMeaning": "کنواں",
    "sindhiMeaning": "ڪُنئون"
  },
  "納": {
    "kanji": "納",
    "onyomi": "ノウ, ナッ",
    "kunyomi": "おさ.める",
    "englishMeaning": "settle, supply, store",
    "urduMeaning": "داخل کرنا، جمع کرنا",
    "sindhiMeaning": "داخل ڪرڻ، جمع ڪرڻ"
  },
  "豆": {
    "kanji": "豆",
    "onyomi": "トウ, ズ",
    "kunyomi": "まめ",
    "englishMeaning": "beans",
    "urduMeaning": "دالیں، مٹر",
    "sindhiMeaning": "دالون، مٽر"
  },
  "粧": {
    "kanji": "粧",
    "onyomi": "ショウ",
    "kunyomi": "—",
    "englishMeaning": "cosmetics, make-up",
    "urduMeaning": "سنگھار",
    "sindhiMeaning": "سنگھار"
  },
  "畑": {
    "kanji": "畑",
    "onyomi": "—",
    "kunyomi": "はたけ",
    "englishMeaning": "field, farm",
    "urduMeaning": "کھیت",
    "sindhiMeaning": "کيت، ٻني"
  },
  "炊": {
    "kanji": "炊",
    "onyomi": "スイ",
    "kunyomi": "た.く",
    "englishMeaning": "cook, boil",
    "urduMeaning": "کھانا پکانا",
    "sindhiMeaning": "کاڌو رڌڻ"
  },
  "灰": {
    "kanji": "灰",
    "onyomi": "カイ",
    "kunyomi": "はい",
    "englishMeaning": "ash",
    "urduMeaning": "راکھ",
    "sindhiMeaning": "سواهه"
  },
  "暦": {
    "kanji": "暦",
    "onyomi": "レキ",
    "kunyomi": "こよみ",
    "englishMeaning": "calendar",
    "urduMeaning": "کیلنڈر، جنتری",
    "sindhiMeaning": "ڪيلينڊر، جنترِي"
  },
  "舌": {
    "kanji": "舌",
    "onyomi": "ゼツ",
    "kunyomi": "した",
    "englishMeaning": "tongue",
    "urduMeaning": "زبان",
    "sindhiMeaning": "ٻولي، زبان"
  },
  "臭": {
    "kanji": "臭",
    "onyomi": "シュウ",
    "kunyomi": "くさ.い, におい",
    "englishMeaning": "stinking, smell, odor",
    "urduMeaning": "بدبو",
    "sindhiMeaning": "بو"
  },
  "匂": {
    "kanji": "匂",
    "onyomi": "ニョウ",
    "kunyomi": "にお.う, にお.い",
    "englishMeaning": "scent, smell, fragrance",
    "urduMeaning": "خوشبو",
    "sindhiMeaning": "واسه"
  },
  "居": {
    "kanji": "居",
    "onyomi": "キョ",
    "kunyomi": "い.る",
    "englishMeaning": "reside, be, exist",
    "urduMeaning": "رہنا",
    "sindhiMeaning": "رهڻ"
  },
  "履": {
    "kanji": "履",
    "onyomi": "リ",
    "kunyomi": "は.く",
    "englishMeaning": "footgear, shoes, put on",
    "urduMeaning": "پاؤں میں پہننا",
    "sindhiMeaning": "پائڻ"
  },
  "戸": {
    "kanji": "戸",
    "onyomi": "コ",
    "kunyomi": "と",
    "englishMeaning": "door",
    "urduMeaning": "دروازہ",
    "sindhiMeaning": "در"
  },
  "扇": {
    "kanji": "扇",
    "onyomi": "セン",
    "kunyomi": "おうぎ",
    "englishMeaning": "fan",
    "urduMeaning": "پنکھا",
    "sindhiMeaning": "پکھی"
  },
  "豚": {
    "kanji": "豚",
    "onyomi": "トン",
    "kunyomi": "ぶた",
    "englishMeaning": "pig, pork",
    "urduMeaning": "سؤر",
    "sindhiMeaning": "سُور"
  },
  "鶏": {
    "kanji": "鶏",
    "onyomi": "ケイ",
    "kunyomi": "とり, にわとり",
    "englishMeaning": "chicken",
    "urduMeaning": "مرغی",
    "sindhiMeaning": "ڪڪڙ"
  },
  "菓": {
    "kanji": "菓",
    "onyomi": "カ",
    "kunyomi": "—",
    "englishMeaning": "confection, fruit",
    "urduMeaning": "مٹھائی",
    "sindhiMeaning": "مٺائي"
  },
  "儀": {
    "kanji": "儀",
    "onyomi": "ギ",
    "kunyomi": "—",
    "englishMeaning": "ceremony, rule, affair",
    "urduMeaning": "تقریب",
    "sindhiMeaning": "رسم"
  },
  "坊": {
    "kanji": "坊",
    "onyomi": "ボウ, ボッ",
    "kunyomi": "—",
    "englishMeaning": "boy, priest, neighborhood",
    "urduMeaning": "لڑکا",
    "sindhiMeaning": "ٻار"
  },
  "旗": {
    "kanji": "旗",
    "onyomi": "キ",
    "kunyomi": "はた",
    "englishMeaning": "flag, banner",
    "urduMeaning": "جھنڈا",
    "sindhiMeaning": "جهنڊو"
  },
  "鉛": {
    "kanji": "鉛",
    "onyomi": "エン",
    "kunyomi": "なまり",
    "englishMeaning": "lead (metal)",
    "urduMeaning": "سیسہ",
    "sindhiMeaning": "سيسو"
  },
  "筆": {
    "kanji": "筆",
    "onyomi": "ヒツ",
    "kunyomi": "ふで",
    "englishMeaning": "writing brush, pen",
    "urduMeaning": "قلم",
    "sindhiMeaning": "قلم"
  },
  "箱": {
    "kanji": "箱",
    "onyomi": "ソウ",
    "kunyomi": "はこ",
    "englishMeaning": "box, chest",
    "urduMeaning": "ڈبہ",
    "sindhiMeaning": "ٻڪس"
  },
  "財": {
    "kanji": "財",
    "onyomi": "ザイ, サイ",
    "kunyomi": "—",
    "englishMeaning": "property, wealth, money",
    "urduMeaning": "دولت",
    "sindhiMeaning": "دولت"
  },
  "布": {
    "kanji": "布",
    "onyomi": "フ",
    "kunyomi": "ぬの",
    "englishMeaning": "cloth, fabric",
    "urduMeaning": "کپڑا",
    "sindhiMeaning": "ڪپڙو"
  },
  "団": {
    "kanji": "団",
    "onyomi": "ダン, トン",
    "kunyomi": "—",
    "englishMeaning": "group, association",
    "urduMeaning": "گروپ",
    "sindhiMeaning": "گروهه"
  },
  "包": {
    "kanji": "包",
    "onyomi": "ホウ",
    "kunyomi": "つつ.む",
    "englishMeaning": "wrap, pack",
    "urduMeaning": "لپیٹنا",
    "sindhiMeaning": "ويڙهڻ"
  },
  "飾": {
    "kanji": "飾",
    "onyomi": "ショク",
    "kunyomi": "かざ.る",
    "englishMeaning": "decorate, ornament",
    "urduMeaning": "سجانا",
    "sindhiMeaning": "سنگھارڻ"
  },
  "帳": {
    "kanji": "帳",
    "onyomi": "チョウ",
    "kunyomi": "—",
    "englishMeaning": "notebook, account book",
    "urduMeaning": "رجسٹر",
    "sindhiMeaning": "رجسٽر"
  },
  "乳": {
    "kanji": "乳",
    "onyomi": "ニュウ",
    "kunyomi": "ちち, ち",
    "englishMeaning": "milk, breast",
    "urduMeaning": "دودھ",
    "sindhiMeaning": "کير"
  },
  "玄": {
    "kanji": "玄",
    "onyomi": "ゲン",
    "kunyomi": "—",
    "englishMeaning": "mysterious, dark",
    "urduMeaning": "پراسرار",
    "sindhiMeaning": "پراسرار"
  },
  "眼": {
    "kanji": "眼",
    "onyomi": "ガン, ゲン",
    "kunyomi": "め, ま",
    "englishMeaning": "eye, eyeball",
    "urduMeaning": "آنکھ",
    "sindhiMeaning": "اک"
  },
  "眠": {
    "kanji": "眠",
    "onyomi": "ミン",
    "kunyomi": "ねむ.る",
    "englishMeaning": "sleep, slumber",
    "urduMeaning": "سونا",
    "sindhiMeaning": "سمهڻ"
  },
  "封": {
    "kanji": "封",
    "onyomi": "フウ, ホウ",
    "kunyomi": "—",
    "englishMeaning": "seal, enclose",
    "urduMeaning": "مہر بند کرنا",
    "sindhiMeaning": "بند ڪرڻ"
  },
  "筒": {
    "kanji": "筒",
    "onyomi": "トウ",
    "kunyomi": "つつ",
    "englishMeaning": "cylinder, tube",
    "urduMeaning": "نلکی",
    "sindhiMeaning": "نلي"
  },
  "拍": {
    "kanji": "拍",
    "onyomi": "ハク, ヒョウ",
    "kunyomi": "—",
    "englishMeaning": "clap, beat",
    "urduMeaning": "تالی",
    "sindhiMeaning": "تاڙي"
  },
  "掃": {
    "kanji": "掃",
    "onyomi": "ソウ",
    "kunyomi": "は.く",
    "englishMeaning": "sweep",
    "urduMeaning": "جھاڑو دینا",
    "sindhiMeaning": "جهارڻ"
  },
  "握": {
    "kanji": "握",
    "onyomi": "アク",
    "kunyomi": "にぎ.る",
    "englishMeaning": "grasp, grip",
    "urduMeaning": "پکڑنا",
    "sindhiMeaning": "پکڙڻ"
  },
  "迎": {
    "kanji": "迎",
    "onyomi": "ゲイ",
    "kunyomi": "むか.える",
    "englishMeaning": "welcome, meet",
    "urduMeaning": "استقبال کرنا",
    "sindhiMeaning": "ڀليڪار"
  },
  "巡": {
    "kanji": "巡",
    "onyomi": "ジュン",
    "kunyomi": "めぐ.る",
    "englishMeaning": "patrol, go around",
    "urduMeaning": "گشت کرنا",
    "sindhiMeaning": "گشت"
  },
  "幾": {
    "kanji": "幾",
    "onyomi": "キ",
    "kunyomi": "いく",
    "englishMeaning": "how many, how much",
    "urduMeaning": "کتنے",
    "sindhiMeaning": "ڪيترا"
  },
  "冗": {
    "kanji": "冗",
    "onyomi": "ジョウ",
    "kunyomi": "—",
    "englishMeaning": "superfluous, useless",
    "urduMeaning": "غیر ضروری",
    "sindhiMeaning": "غير ضروري"
  },
  "穴": {
    "kanji": "穴",
    "onyomi": "ケツ",
    "kunyomi": "あな",
    "englishMeaning": "hole, pit",
    "urduMeaning": "سوراخ",
    "sindhiMeaning": "سوراخ"
  },
  "寂": {
    "kanji": "寂",
    "onyomi": "ジャク, セキ",
    "kunyomi": "さび.しい",
    "englishMeaning": "lonely, quiet",
    "urduMeaning": "اکیلا",
    "sindhiMeaning": "اڪيلو"
  },
  "丁": {
    "kanji": "丁",
    "onyomi": "チョウ, テイ",
    "kunyomi": "—",
    "englishMeaning": "street, ward, counter",
    "urduMeaning": "گلی",
    "sindhiMeaning": "گلي"
  },
  "寧": {
    "kanji": "寧",
    "onyomi": "ネイ",
    "kunyomi": "むしろ",
    "englishMeaning": "rather, polite",
    "urduMeaning": "شائستہ",
    "sindhiMeaning": "ادب وارو"
  },
  "怪": {
    "kanji": "怪",
    "onyomi": "カイ",
    "kunyomi": "あや.しい",
    "englishMeaning": "strange, mysterious",
    "urduMeaning": "عجیب",
    "sindhiMeaning": "عجيب"
  },
  "我": {
    "kanji": "我",
    "onyomi": "ガ",
    "kunyomi": "われ",
    "englishMeaning": "self, I, ego",
    "urduMeaning": "میں",
    "sindhiMeaning": "آءٌ"
  },
  "慢": {
    "kanji": "慢",
    "onyomi": "マン",
    "kunyomi": "—",
    "englishMeaning": "arrogant, laziness",
    "urduMeaning": "غرور",
    "sindhiMeaning": "غرور"
  },
  "幼": {
    "kanji": "幼",
    "onyomi": "ヨウ",
    "kunyomi": "おさな.い",
    "englishMeaning": "infancy, childhood",
    "urduMeaning": "بچپن",
    "sindhiMeaning": "ٻارپڻ"
  },
  "稚": {
    "kanji": "稚",
    "onyomi": "チ",
    "kunyomi": "いとけな.い",
    "englishMeaning": "immature, young",
    "urduMeaning": "نابالغ",
    "sindhiMeaning": "نابالغ"
  },
  "隠": {
    "kanji": "隠",
    "onyomi": "イン",
    "kunyomi": "かく.す",
    "englishMeaning": "hide, conceal",
    "urduMeaning": "چھپانا",
    "sindhiMeaning": "لڪائڻ"
  },
  "陰": {
    "kanji": "陰",
    "onyomi": "イン",
    "kunyomi": "かげ",
    "englishMeaning": "shade, shadow",
    "urduMeaning": "سایہ",
    "sindhiMeaning": "ڇانو"
  },
  "随": {
    "kanji": "随",
    "onyomi": "ズイ",
    "kunyomi": "したが.う",
    "englishMeaning": "follow, attend, obey",
    "urduMeaning": "پیروی کرنا",
    "sindhiMeaning": "پيروي ڪرڻ"
  },
  "頑": {
    "kanji": "頑",
    "onyomi": "ガン",
    "kunyomi": "かたく.な",
    "englishMeaning": "stubborn, solid",
    "urduMeaning": "ضدی",
    "sindhiMeaning": "ڏاڍو"
  },
  "頃": {
    "kanji": "頃",
    "onyomi": "ケイ",
    "kunyomi": "ころ, ごろ",
    "englishMeaning": "time, approximate time",
    "urduMeaning": "وقت",
    "sindhiMeaning": "وقت"
  },
  "署": {
    "kanji": "署",
    "onyomi": "ショ",
    "kunyomi": "—",
    "englishMeaning": "signature, government office",
    "urduMeaning": "دفتر",
    "sindhiMeaning": "سرڪاري آفيس"
  },
  "尋": {
    "kanji": "尋",
    "onyomi": "ジン",
    "kunyomi": "たず.ねる",
    "englishMeaning": "inquire, fathom",
    "urduMeaning": "دریافت کرنا",
    "sindhiMeaning": "پڇا ڳاڇا ڪرڻ"
  },
  "缶": {
    "kanji": "缶",
    "onyomi": "カン",
    "kunyomi": "—",
    "englishMeaning": "can, tin",
    "urduMeaning": "ڈبہ",
    "sindhiMeaning": "ٻوٽو"
  },
  "詰": {
    "kanji": "詰",
    "onyomi": "キツ",
    "kunyomi": "つ.める, つ.まる, つ.む",
    "englishMeaning": "packed, stuffed, jammed",
    "urduMeaning": "بھرنا",
    "sindhiMeaning": "ڀرڻ"
  },
  "腐": {
    "kanji": "腐",
    "onyomi": "フ",
    "kunyomi": "くさ.る, くさ.れる, くさ.らす",
    "englishMeaning": "rot, decay",
    "urduMeaning": "سڑنا",
    "sindhiMeaning": "سڙڻ"
  },
  "床": {
    "kanji": "床",
    "onyomi": "ショウ",
    "kunyomi": "ゆか, とこ",
    "englishMeaning": "floor, bed",
    "urduMeaning": "فرش",
    "sindhiMeaning": "فرش"
  },
  "畳": {
    "kanji": "畳",
    "onyomi": "ジョウ",
    "kunyomi": "たた.む, たたみ",
    "englishMeaning": "tatami mat, fold",
    "urduMeaning": "چٹائی",
    "sindhiMeaning": "چٽائي"
  },
  "干": {
    "kanji": "干",
    "onyomi": "カン",
    "kunyomi": "ほ.す, ほ.し, ひ.る",
    "englishMeaning": "dry, parch",
    "urduMeaning": "سکھانا",
    "sindhiMeaning": "سڪائڻ"
  },
  "帽": {
    "kanji": "帽",
    "onyomi": "ボウ",
    "kunyomi": "—",
    "englishMeaning": "cap, hat",
    "urduMeaning": "ٹوپی",
    "sindhiMeaning": "ٽوپي"
  },
  "敬": {
    "kanji": "敬",
    "onyomi": "ケイ, キョウ",
    "kunyomi": "うやま.う",
    "englishMeaning": "respect, honor",
    "urduMeaning": "احترام",
    "sindhiMeaning": "احترام"
  },
  "尊": {
    "kanji": "尊",
    "onyomi": "ソン",
    "kunyomi": "たっと.い, とうと.い, たっと.ぶ, とうと.ぶ",
    "englishMeaning": "revered, valuable",
    "urduMeaning": "معزز",
    "sindhiMeaning": "معزز"
  },
  "敷": {
    "kanji": "敷",
    "onyomi": "フ",
    "kunyomi": "し.く",
    "englishMeaning": "spread, lay out",
    "urduMeaning": "بچھانا",
    "sindhiMeaning": "وڇائڻ"
  },
  "雷": {
    "kanji": "雷",
    "onyomi": "ライ",
    "kunyomi": "かみなり",
    "englishMeaning": "thunder, lightning",
    "urduMeaning": "بجلی",
    "sindhiMeaning": "بجلي"
  },
  "零": {
    "kanji": "零",
    "onyomi": "レイ",
    "kunyomi": "—",
    "englishMeaning": "zero, spill, drop",
    "urduMeaning": "صفر",
    "sindhiMeaning": "صفر"
  },
  "舞": {
    "kanji": "舞",
    "onyomi": "ブ",
    "kunyomi": "ま.う, まい",
    "englishMeaning": "dance",
    "urduMeaning": "رقص",
    "sindhiMeaning": "ناچ"
  },
  "踊": {
    "kanji": "踊",
    "onyomi": "ヨウ",
    "kunyomi": "おど.る",
    "englishMeaning": "jump, dance",
    "urduMeaning": "ناچنا",
    "sindhiMeaning": "نچڻ"
  },
  "踏": {
    "kanji": "踏",
    "onyomi": "トウ",
    "kunyomi": "ふ.む, ふ.まえる",
    "englishMeaning": "step, tread",
    "urduMeaning": "قدم رکھنا",
    "sindhiMeaning": "پير رکڻ"
  },
  "蹴": {
    "kanji": "蹴",
    "onyomi": "シュク",
    "kunyomi": "け.る",
    "englishMeaning": "kick",
    "urduMeaning": "لات مارنا",
    "sindhiMeaning": "لتاڙڻ"
  },
  "堂": {
    "kanji": "堂",
    "onyomi": "ドウ",
    "kunyomi": "—",
    "englishMeaning": "hall, temple",
    "urduMeaning": "ہال",
    "sindhiMeaning": "هال"
  },
  "猫": {
    "kanji": "猫",
    "onyomi": "ビョウ",
    "kunyomi": "ねこ",
    "englishMeaning": "cat",
    "urduMeaning": "بلی",
    "sindhiMeaning": "ٻلي"
  },
  "章": {
    "kanji": "章",
    "onyomi": "ショウ",
    "kunyomi": "—",
    "englishMeaning": "badge, chapter",
    "urduMeaning": "باب",
    "sindhiMeaning": "باب"
  },
  "祖": {
    "kanji": "祖",
    "onyomi": "ソ",
    "kunyomi": "—",
    "englishMeaning": "ancestor",
    "urduMeaning": "آبا و اجداد",
    "sindhiMeaning": "اڳوڻا"
  },
  "魔": {
    "kanji": "魔",
    "onyomi": "マ",
    "kunyomi": "—",
    "englishMeaning": "demon, magic",
    "urduMeaning": "جادو",
    "sindhiMeaning": "جادو"
  },
  "呂": {
    "kanji": "呂",
    "onyomi": "ロ, リョ",
    "kunyomi": "—",
    "englishMeaning": "backbone, pipe",
    "urduMeaning": "ریڑھ کی ہڈی",
    "sindhiMeaning": "پٺيءَ جي هڏي"
  },
  "昭": {
    "kanji": "昭",
    "onyomi": "ショウ",
    "kunyomi": "—",
    "englishMeaning": "shining, bright",
    "urduMeaning": "روشن",
    "sindhiMeaning": "روشن"
  },
  "紫": {
    "kanji": "紫",
    "onyomi": "シ",
    "kunyomi": "むらさき",
    "englishMeaning": "purple, violet",
    "urduMeaning": "جامنی",
    "sindhiMeaning": "جامني"
  },
  "紅": {
    "kanji": "紅",
    "onyomi": "コウ, ク",
    "kunyomi": "べに, くれない, あか.い",
    "englishMeaning": "crimson, red",
    "urduMeaning": "سرخ",
    "sindhiMeaning": "ڳاڙهو"
  },
  "梅": {
    "kanji": "梅",
    "onyomi": "バイ",
    "kunyomi": "うめ",
    "englishMeaning": "plum",
    "urduMeaning": "آلوبخارا",
    "sindhiMeaning": "آلو ٻخارو"
  },
  "桃": {
    "kanji": "桃",
    "onyomi": "トウ",
    "kunyomi": "もも",
    "englishMeaning": "peach",
    "urduMeaning": "آڑو",
    "sindhiMeaning": "آڙو"
  },
  "遭": {
    "kanji": "遭",
    "onyomi": "ソウ",
    "kunyomi": "あ.う, あ.わせる",
    "englishMeaning": "encounter, meet",
    "urduMeaning": "ملنا",
    "sindhiMeaning": "ملڻ"
  },
  "枕": {
    "kanji": "枕",
    "onyomi": "チン",
    "kunyomi": "まくら",
    "englishMeaning": "pillow",
    "urduMeaning": "تکیہ",
    "sindhiMeaning": "تڪيو"
  },
  "嘘": {
    "kanji": "嘘",
    "onyomi": "キョ",
    "kunyomi": "うそ",
    "englishMeaning": "lie",
    "urduMeaning": "جھوٹ",
    "sindhiMeaning": "ڪوڙ"
  },
  "慮": {
    "kanji": "慮",
    "onyomi": "リョ",
    "kunyomi": "おもんぱか.る",
    "englishMeaning": "consider, prudence",
    "urduMeaning": "غور کرنا",
    "sindhiMeaning": "غور ڪرڻ"
  },
  "叱": {
    "kanji": "叱",
    "onyomi": "シツ",
    "kunyomi": "しか.る",
    "englishMeaning": "scold",
    "urduMeaning": "ڈانٹنا",
    "sindhiMeaning": "ڇڙڪڻ"
  },
  "傘": {
    "kanji": "傘",
    "onyomi": "サン",
    "kunyomi": "かさ",
    "englishMeaning": "umbrella",
    "urduMeaning": "چھتری",
    "sindhiMeaning": "ڇٽي"
  },
  "賀": {
    "kanji": "賀",
    "onyomi": "ガ",
    "kunyomi": "—",
    "englishMeaning": "congratulations",
    "urduMeaning": "مبارکباد",
    "sindhiMeaning": "مبارڪباد"
  },
  "賑": {
    "kanji": "賑",
    "onyomi": "シン",
    "kunyomi": "にぎ.わう, にぎ.わい",
    "englishMeaning": "bustling, prosperous",
    "urduMeaning": "پرہجوم",
    "sindhiMeaning": "هلچل"
  },
  "蚊": {
    "kanji": "蚊",
    "onyomi": "ブン",
    "kunyomi": "か",
    "englishMeaning": "mosquito",
    "urduMeaning": "مچھر",
    "sindhiMeaning": "مڇر"
  },
  "拭": {
    "kanji": "拭",
    "onyomi": "ショク",
    "kunyomi": "ふ.く, ぬぐ.う",
    "englishMeaning": "wipe",
    "urduMeaning": "پونچھنا",
    "sindhiMeaning": "پوڻ"
  },
  "挨": {
    "kanji": "挨",
    "onyomi": "アイ",
    "kunyomi": "—",
    "englishMeaning": "approach, greet",
    "urduMeaning": "سلام کرنا",
    "sindhiMeaning": "سلام ڪرڻ"
  },
  "拶": {
    "kanji": "拶",
    "onyomi": "サツ",
    "kunyomi": "—",
    "englishMeaning": "imminent, press",
    "urduMeaning": "دبائو",
    "sindhiMeaning": "دٻاءُ"
  },
  "伴": {
    "kanji": "伴",
    "onyomi": "ハン, バン",
    "kunyomi": "ともな.う",
    "englishMeaning": "accompany",
    "urduMeaning": "ساتھ دینا",
    "sindhiMeaning": "ساتھ ڏيڻ"
  },
  "巻": {
    "kanji": "巻",
    "onyomi": "カン, ケン",
    "kunyomi": "まく, まき, まかれる",
    "englishMeaning": "scroll, volume, book, part",
    "urduMeaning": "کتاب کا حصہ, رول",
    "sindhiMeaning": "کتاب جو حصو, رول"
  },
  "靴": {
    "kanji": "靴",
    "onyomi": "カ",
    "kunyomi": "くつ",
    "englishMeaning": "shoes",
    "urduMeaning": "جوتے",
    "sindhiMeaning": "بوٽ"
  },
  "磨": {
    "kanji": "磨",
    "onyomi": "マ",
    "kunyomi": "みがく",
    "englishMeaning": "grind, polish, brush",
    "urduMeaning": "رگڑنا, چمکانا",
    "sindhiMeaning": "گهسڻ, چمڪائڻ"
  },
  "廊": {
    "kanji": "廊",
    "onyomi": "ロウ",
    "kunyomi": "—",
    "englishMeaning": "corridor, hall",
    "urduMeaning": "راہداری, برآمدہ",
    "sindhiMeaning": "راهداري, ورانڊو"
  },
  "瓶": {
    "kanji": "瓶",
    "onyomi": "ヘイ, ビン",
    "kunyomi": "かめ",
    "englishMeaning": "bottle, jar",
    "urduMeaning": "بوتل, مرتبان",
    "sindhiMeaning": "بوتل, مرتبان"
  },
  "褒": {
    "kanji": "褒",
    "onyomi": "ホウ",
    "kunyomi": "ほめる",
    "englishMeaning": "praise, extol",
    "urduMeaning": "تعریف کرنا",
    "sindhiMeaning": "واکاڻ ڪرڻ"
  },
  "旦": {
    "kanji": "旦",
    "onyomi": "タン, ダン",
    "kunyomi": "あした",
    "englishMeaning": "dawn, morning",
    "urduMeaning": "صبح, طلوع سحر",
    "sindhiMeaning": "صبح, پرڀات"
  },
  "袖": {
    "kanji": "袖",
    "onyomi": "シュウ",
    "kunyomi": "そで",
    "englishMeaning": "sleeve",
    "urduMeaning": "آستین",
    "sindhiMeaning": "ٻانهن"
  },
  "鹿": {
    "kanji": "鹿",
    "onyomi": "ロク",
    "kunyomi": "しか",
    "englishMeaning": "deer",
    "urduMeaning": "ہرن",
    "sindhiMeaning": "هرڻ"
  },
  "凄": {
    "kanji": "凄",
    "onyomi": "セイ",
    "kunyomi": "すごい, すさむ",
    "englishMeaning": "terrible, amazing, uncanny",
    "urduMeaning": "خوفناک, حیران کن",
    "sindhiMeaning": "خوفناڪ, حيران ڪندڙ"
  },
  "剃": {
    "kanji": "剃",
    "onyomi": "テイ",
    "kunyomi": "そる",
    "englishMeaning": "shave",
    "urduMeaning": "داڑھی مونڈنا, استرے سے کاٹنا",
    "sindhiMeaning": "ڏاڙهي ڪوڙڻ"
  },
  "喧": {
    "kanji": "喧",
    "onyomi": "ケン",
    "kunyomi": "やかましい",
    "englishMeaning": "noisy",
    "urduMeaning": "شور مچانے والا",
    "sindhiMeaning": "شور ڪندڙ"
  },
  "嘩": {
    "kanji": "嘩",
    "onyomi": "カ",
    "kunyomi": "—",
    "englishMeaning": "noise, clamor",
    "urduMeaning": "شور و غل",
    "sindhiMeaning": "شور وغوغا"
  },
  "叩": {
    "kanji": "叩",
    "onyomi": "コウ",
    "kunyomi": "たたかれる, たたく",
    "englishMeaning": "strike, beat, knock",
    "urduMeaning": "مارنا, پیٹنا, دستک دینا",
    "sindhiMeaning": "مارڻ, هڻڻ, دستڪ ڏيڻ"
  },
  "噛": {
    "kanji": "噛",
    "onyomi": "コウ",
    "kunyomi": "かむ",
    "englishMeaning": "bite, chew",
    "urduMeaning": "کاٹنا, چبانا",
    "sindhiMeaning": "ڏاڙهڻ, چٻاڙڻ"
  },
  "噌": {
    "kanji": "噌",
    "onyomi": "ソウ",
    "kunyomi": "—",
    "englishMeaning": "noisy",
    "urduMeaning": "شور",
    "sindhiMeaning": "شور"
  },
  "汁": {
    "kanji": "汁",
    "onyomi": "ジュウ",
    "kunyomi": "しる",
    "englishMeaning": "soup, juice, sap",
    "urduMeaning": "سوپ, رس",
    "sindhiMeaning": "سوپ, رس"
  },
  "姪": {
    "kanji": "姪",
    "onyomi": "テツ",
    "kunyomi": "めい",
    "englishMeaning": "niece",
    "urduMeaning": "بھتیجی, بھانجی",
    "sindhiMeaning": "ڀائتي, ڀاڻيجي"
  },
  "苺": {
    "kanji": "苺",
    "onyomi": "マイ",
    "kunyomi": "いちご",
    "englishMeaning": "strawberry",
    "urduMeaning": "اسٹابری",
    "sindhiMeaning": "اسٽرابيري"
  },
  "茄": {
    "kanji": "茄",
    "onyomi": "カ",
    "kunyomi": "なす",
    "englishMeaning": "eggplant",
    "urduMeaning": "بینگن",
    "sindhiMeaning": "ٻانگو"
  },
  "逢": {
    "kanji": "逢",
    "onyomi": "ホウ",
    "kunyomi": "あう",
    "englishMeaning": "meet, encounter",
    "urduMeaning": "ملنا, ملاقات",
    "sindhiMeaning": "ملڻ, ملاقات"
  },
  "椅": {
    "kanji": "椅",
    "onyomi": "イ",
    "kunyomi": "—",
    "englishMeaning": "chair",
    "urduMeaning": "کرسی",
    "sindhiMeaning": "ڪرسي"
  },
  "痩": {
    "kanji": "痩",
    "onyomi": "ソウ",
    "kunyomi": "やせる",
    "englishMeaning": "thin, become lean",
    "urduMeaning": "دبلا ہونا, پتلا",
    "sindhiMeaning": "ڏٻرو ٿيڻ"
  },
  "箸": {
    "kanji": "箸",
    "onyomi": "チョ",
    "kunyomi": "はし",
    "englishMeaning": "chopsticks",
    "urduMeaning": "چاپ اسٹک",
    "sindhiMeaning": "چاپ اسٽڪ"
  },
  "糊": {
    "kanji": "糊",
    "onyomi": "コ",
    "kunyomi": "のり",
    "englishMeaning": "paste, starch, glue",
    "urduMeaning": "گوند, نشاستہ",
    "sindhiMeaning": "ڳوھ, نشاستو"
  },
  "醤": {
    "kanji": "醤",
    "onyomi": "ショウ",
    "kunyomi": "ひしお",
    "englishMeaning": "fermented sauce, miso",
    "urduMeaning": "خمیر شدہ چٹنی",
    "sindhiMeaning": "خمير ٿيل چٽڻي"
  },
  "鋏": {
    "kanji": "鋏",
    "onyomi": "キョウ",
    "kunyomi": "はさみ",
    "englishMeaning": "scissors, shears",
    "urduMeaning": "قینچی",
    "sindhiMeaning": "ڪينچي"
  },
  "鞄": {
    "kanji": "鞄",
    "onyomi": "ホウ",
    "kunyomi": "かばん",
    "englishMeaning": "bag, briefcase",
    "urduMeaning": "بیگ, بستہ",
    "sindhiMeaning": "بئگ, بستو"
  },
  "顎": {
    "kanji": "顎",
    "onyomi": "ガク",
    "kunyomi": "あご",
    "englishMeaning": "jaw, chin",
    "urduMeaning": "جبڑا, ٹھوڑی",
    "sindhiMeaning": "ڏاٺ, ٿوڏي"
  },
  "飴": {
    "kanji": "飴",
    "onyomi": "イ",
    "kunyomi": "あめ",
    "englishMeaning": "candy, taffy",
    "urduMeaning": "ٹافی, مٹھائی",
    "sindhiMeaning": "ٽافي, مٺائي"
  },
  "鹸": {
    "kanji": "鹸",
    "onyomi": "ケン",
    "kunyomi": "あく",
    "englishMeaning": "soap, lye",
    "urduMeaning": "صابن",
    "sindhiMeaning": "صابڻ"
  },
  "測": {
    "kanji": "測",
    "onyomi": "ソク",
    "kunyomi": "はかる",
    "englishMeaning": "measure, gauge, survey",
    "urduMeaning": "ناپنا, اندازہ لگانا",
    "sindhiMeaning": "ماپڻ, اندازو لڳائڻ"
  },
  "含": {
    "kanji": "含",
    "onyomi": "ガン",
    "kunyomi": "ふくむ, ふくめる",
    "englishMeaning": "include, hold, contain",
    "urduMeaning": "شامل کرنا, رکھنا",
    "sindhiMeaning": "شامل ڪرڻ, رکڻ"
  },
  "頂": {
    "kanji": "頂",
    "onyomi": "チョウ",
    "kunyomi": "いただき, いただく",
    "englishMeaning": "summit, top, receive",
    "urduMeaning": "چوٹی, حاصل کرنا",
    "sindhiMeaning": "چوٽي, حاصل ڪرڻ"
  },
  "戴": {
    "kanji": "戴",
    "onyomi": "タイ",
    "kunyomi": "いただく",
    "englishMeaning": "receive, wear on head",
    "urduMeaning": "حاصل کرنا, پہننا",
    "sindhiMeaning": "حاصل ڪرڻ, پهرڻ"
  }
};
