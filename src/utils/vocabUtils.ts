export type ScriptType = 'kanji' | 'hiragana' | 'katakana';
export type JlptLevel = 'N5' | 'N4' | 'N3' | 'N2+';

export interface VocabEntry {
  id: number;
  word: string;
  reading: string;
  romaji: string;
  meaning: string;
  scriptType: ScriptType;
  kanjiChars: string[];
  searchBlob: string;
}

export interface KanjiCatalogItem {
  kanji: string;
  jlpt: JlptLevel;
  wordCount: number;
  firstRank: number;
}

const N5_SET = new Set(
  Array.from(
    '一二三四五六七八九十百千万円日時分半週年月曜日火水木金土上下中大小長高安新古多少早前後内外左右東西南北間午人男女子供父父母友先生学生校名本文字語目耳口手足体気心力山川田空雨雪風花木林森天海車駅道店会社国京電行来帰出入休見聞書読話言買食飲立座寝起何今毎白黒赤青色'
  )
);

const N4_SET = new Set(
  Array.from(
    '不世主事京仕代以低住使便借元兄光写冬切別力勉動区医去反発取受合同味品員問図地堂場夏夕夜太妹姉始字室家寒屋工市帰広度建引弟弱強待心必思急悪意感所手打持指教文料方旅族明映春昼暑暗有服朝村林森業楽歌止正歩死民池注洋洗海漢牛物特犬理産用画病発的目真着知研社私秋究空立答紙終習考者肉自色花茶英薬菜親角言計試説貸質赤走起足転近送通進運遠都重野銀門開閉院集青音頭題風飯飲館首験魚鳥黒作売短'
  ).filter((c) => !N5_SET.has(c))
);

const N3_SET = new Set(
  Array.from(
    '丁両並丸久乗予争互亡交他付件任伝似位余例供価保信修俳値偉停備側偶優億兆児共兵具典冷処刊判利制刻則割効加助努労勝務募勢勤包化北医十協単博印危原参及収叔取受号司各向君否吸吹告周味呼命和咲喜器因団囲困固園圧坂均型基報境増士声変夢夫央失奇奈奥好妻娘婚婦存季孫宅守完官定実客害容宿寄富察寺対局居届層岩岸島崎州差師席帯常平幸干幼庁広底府庫庭康延張往役彼徒得御復微徳必忘忙応忠快念怒怖性恐恥息悲情想愛態慣成戦戻所才打払投折抜抱押招拝拡括拾捕捨掃授採探接推提揮損揺支改放政敗散敬数整断旗昔映春星昨昭景晴暖暮暴曲更書最望未末札机材束条杯東松板果枝枯架柄柱栄校株根格案桜梅検棒森植極楽様構権横橋機欠次欲欺歌歓歳歯歴残段殺母毒比毛氷永求決汽河油治法波泣泳洗活派流浅浴消深混清済減渡温測港湖湯満源準演漁潮激濃灯灰点無然焼照熱愛片版牛牧特犬犯状独率玉王珍現球産由申男町画界畑留略番疑疲痛登発百的皮皿盛盗監相眠眼着睡矢石破確示礼祝神票祭禁福科秒程種積突窓競笑筆等筋筒算管箱節築紀約紅納純級素細組終経結絵給統続絹総緑線編練置美群羽老考耕耳職聞肉肌胃背胸能脂脳腕腰腹臓臣臨自臭至致台与興旧舌舎航船良色芸芽苦若草荷落葉著蒸薬術衛表装裏補製複要見規視覚覧親観解触言訂討訓記訪設許訳訴証評詞詰話該詳誇認誕語誤説読課調談論諸講謝識警議譲谷豆象貝負財貧貨販責貯貴買貸費貿賀資賛賞質赤走越超足跡路跳踊身車軍軒軟軽輪輸辞農辺込追退迷逃逆途通速造連逮週進逸遅遊過道達違遠適選遺避還部郵郷配酒酔採里量金針鉄鉱銀銅銭録鋼鏡長門閉開関閣防降限除陸険陽際障隠集雑難雪雲電震青静非面革音響頂順預領頭頼題額顔願類飛食飲飯飼養館首馬駅駐駆騒髪鬼魂魚鮮鳥鳴塩鹿麗麦黄黒黙鼻歯齢全米当働直泊初故商階可氏育'
  ).filter((c) => !N5_SET.has(c) && !N4_SET.has(c))
);

export const JLPT_ORDER: Record<JlptLevel, number> = {
  N5: 1,
  N4: 2,
  N3: 3,
  'N2+': 4,
};

export function getKanjiJlpt(k: string): JlptLevel {
  if (N5_SET.has(k)) return 'N5';
  if (N4_SET.has(k)) return 'N4';
  if (N3_SET.has(k)) return 'N3';
  return 'N2+';
}

const KANA_DIGRAPHS: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo',
};

const KANA_MONO: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'wo', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
  ゃ: 'ya', ゅ: 'yu', ょ: 'yo', ヴ: 'vu',
};

export function kanaToRomaji(input: string): string {
  const hira = String(input || '')
    .trim()
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  let out = '';
  for (let i = 0; i < hira.length; i++) {
    const ch = hira[i];
    const next = hira[i + 1] || '';
    const pair = ch + next;
    if (ch === 'ー') {
      const pv = out.slice(-1);
      if ('aeiou'.includes(pv)) out += pv;
      continue;
    }
    if (ch === 'っ' && next) {
      const nr = KANA_DIGRAPHS[next + (hira[i + 2] || '')] || KANA_MONO[next] || '';
      if (nr) out += nr.startsWith('ch') ? 't' : nr[0];
      continue;
    }
    if (KANA_DIGRAPHS[pair]) {
      out += KANA_DIGRAPHS[pair];
      i++;
      continue;
    }
    if (KANA_MONO[ch]) {
      out += KANA_MONO[ch];
      continue;
    }
    out += ch;
  }
  return out;
}

export function detectScript(word: string): ScriptType {
  const clean = word.replace(/\[.*?\]|\(.*?\)/g, '').trim();
  if (/[\u4e00-\u9faf\u3400-\u4dbf]/.test(clean)) return 'kanji';
  if (/^[\u30a0-\u30ffー・\s]+$/.test(clean)) return 'katakana';
  if (/^[\u3040-\u309fー\s]+$/.test(clean)) return 'hiragana';
  return 'kanji';
}

export function extractKanji(word: string): string[] {
  const m = word.match(/[\u4e00-\u9faf\u3400-\u4dbf]/g);
  return m ? Array.from(new Set(m)) : [];
}

export function parseVocabText(rawText: string): VocabEntry[] {
  const entries: VocabEntry[] = [];
  for (const rawLine of rawText.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const nm = line.match(/^(\d+)\.\s+(.+)$/);
    if (!nm) continue;
    const id = parseInt(nm[1], 10);
    const rest = nm[2];
    const sep = rest.indexOf(' - ');
    if (sep === -1) continue;
    const jpPart = rest.slice(0, sep).trim();
    const meaning = rest.slice(sep + 3).trim();
    const rm = jpPart.match(/^(.*)\s+\(([^()]+)\)$/);
    const word = rm ? rm[1].trim() : jpPart;
    const reading = rm ? rm[2].trim() : jpPart;
    const romaji = kanaToRomaji(reading);
    const scriptType = detectScript(word);
    const kanjiChars = extractKanji(word);
    entries.push({
      id,
      word,
      reading,
      romaji,
      meaning,
      scriptType,
      kanjiChars,
      searchBlob: `${id} ${word} ${reading} ${romaji} ${meaning}`.toLowerCase(),
    });
  }
  return entries;
}

export function buildKanjiCatalog(entries: VocabEntry[]): KanjiCatalogItem[] {
  const map = new Map<string, KanjiCatalogItem>();
  for (const e of entries) {
    for (const k of e.kanjiChars) {
      const cur = map.get(k);
      if (cur) {
        cur.wordCount++;
        cur.firstRank = Math.min(cur.firstRank, e.id);
      } else {
        map.set(k, {
          kanji: k,
          jlpt: getKanjiJlpt(k),
          wordCount: 1,
          firstRank: e.id,
        });
      }
    }
  }
  return Array.from(map.values()).sort(
    (a, b) => JLPT_ORDER[a.jlpt] - JLPT_ORDER[b.jlpt] || a.firstRank - b.firstRank
  );
}
