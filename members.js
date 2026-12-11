// 出演者データ：全59アイコンをユーザー確認済み。
const iconMembers = {
  "01": "小鳥遊キアラ",
  "02": "ハコス・ベールズ",
  "03": "熱千めら",
  "04": "宙科そぴあ",
  "05": "鈴鳴つづり",
  "06": "百灯キョーコ",
  "07": "宝鐘マリン",
  "08": "フワワ・アビスガード",
  "09": "角巻わため",
  "10": "IRyS",
  "11": "輪堂千速",
  "12": "綺々羅々ヴィヴィ",
  "13": "アーニャ・メルフィッサ",
  "14": "オーロ・クロニー",
  "15": "博衣こより",
  "16": "儒烏風亭らでん",
  "17": "轟はじめ",
  "18": "角巻わため",
  "19": "輪堂千速",
  "20": "ロボ子さん",
  "21": "綺々羅々ヴィヴィ",
  "22": "癒月ちょこ",
  "23": "クレイジー・オリー",
  "24": "森カリオペ",
  "25": "IRyS",
  "26": "ハコス・ベールズ",
  "27": "大神ミオ",
  "28": "鷹嶺ルイ",
  "29": "小鳥遊キアラ",
  "30": "雪花ラミィ",
  "31": "白銀ノエル",
  "32": "響咲リオナ",
  "33": "虎金妃笑虎",
  "34": "桃鈴ねね",
  "35": "水宮枢",
  "36": "アイラニ・イオフィフティーン",
  "37": "熱千めら",
  "38": "宙科そぴあ",
  "39": "鈴鳴つづり",
  "40": "百灯キョーコ",
  "41": "夏色まつり",
  "42": "さくらみこ",
  "43": "大空スバル",
  "44": "アーニャ・メルフィッサ",
  "45": "ベスティア・ゼータ",
  "46": "儒烏風亭らでん",
  "47": "博衣こより",
  "48": "一伊那尓栖",
  "49": "セシリア・イマーグリーン",
  "50": "ジジ・ムリン",
  "51": "轟はじめ",
  "52": "オーロ・クロニー",
  "53": "ラオーラ・パンテーラ",
  "54": "フワワ・アビスガード",
  "55": "宝鐘マリン",
  "56": "風真いろは",
  "57": "音乃瀬奏",
  "58": "白上フブキ",
  "59": "尾丸ポルカ"
};
const liveMembers = {
 'STAGE 1':'白上フブキ|夏色まつり|さくらみこ|百鬼あやめ|大空スバル|姫森ルーナ|アイラニ・イオフィフティーン|桃鈴ねね|尾丸ポルカ|一伊那尓栖|アーニャ・メルフィッサ|パヴォリア・レイネ|風真いろは|古石ビジュー|フワワ・アビスガード|音乃瀬奏|一条莉々華|儒烏風亭らでん|轟はじめ|ラオーラ・パンテーラ',
 'Dreams STAGE':'ときのそら|ロボ子さん|白上フブキ|夏色まつり|さくらみこ|大空スバル|AZKi|大神ミオ|不知火フレア|白銀ノエル|宝鐘マリン|角巻わため|姫森ルーナ|尾丸ポルカ|一伊那尓栖|クレイジー・オリー|IRyS|ハコス・ベールズ|鷹嶺ルイ|博衣こより|風真いろは|ベスティア・ゼータ|こぼ・かなえる|シオリ・ノヴェラ|ネリッサ・レイヴンクロフト|音乃瀬奏|儒烏風亭らでん|轟はじめ',
 'STAGE 2':'ロボ子さん|赤井はあと|癒月ちょこ|猫又おかゆ|戌神ころね|兎田ぺこら|白銀ノエル|宝鐘マリン|雪花ラミィ|獅白ぼたん|小鳥遊キアラ|クレイジー・オリー|オーロ・クロニー|ラプラス・ダークネス|博衣こより|ベスティア・ゼータ|カエラ・コヴァルスキア|こぼ・かなえる|シオリ・ノヴェラ|ジジ・ムリン|セシリア・イマーグリーン',
 'STAGE 3':'ときのそら|星街すいせい|アキ・ローゼンタール|AZKi|大神ミオ|不知火フレア|角巻わため|アユンダ・リス|ムーナ・ホシノヴァ|森カリオペ|IRyS|ハコス・ベールズ|鷹嶺ルイ|ネリッサ・レイヴンクロフト|エリザベス・ローズ・ブラッドフレイム|響咲リオナ|虎金妃笑虎|水宮枢|輪堂千速|綺々羅々ヴィヴィ'
};

const memberGroups = [
  [
    "JP · 0期生",
    "ときのそら|ロボ子さん|さくらみこ|星街すいせい|AZKi"
  ],
  [
    "JP · 1期生",
    "白上フブキ|夏色まつり|アキ・ローゼンタール|赤井はあと"
  ],
  [
    "JP · 2期生",
    "百鬼あやめ|癒月ちょこ|大空スバル"
  ],
  [
    "JP · ゲーマーズ",
    "大神ミオ|猫又おかゆ|戌神ころね"
  ],
  [
    "JP · 3期生",
    "兎田ぺこら|不知火フレア|白銀ノエル|宝鐘マリン"
  ],
  [
    "JP · 4期生",
    "角巻わため|姫森ルーナ"
  ],
  [
    "JP · 5期生",
    "雪花ラミィ|桃鈴ねね|獅白ぼたん|尾丸ポルカ"
  ],
  [
    "JP · holoX",
    "ラプラス・ダークネス|鷹嶺ルイ|博衣こより|風真いろは"
  ],
  [
    "ID · 1期生",
    "アユンダ・リス|ムーナ・ホシノヴァ|アイラニ・イオフィフティーン"
  ],
  [
    "ID · 2期生",
    "クレイジー・オリー|アーニャ・メルフィッサ|パヴォリア・レイネ"
  ],
  [
    "ID · 3期生",
    "ベスティア・ゼータ|カエラ・コヴァルスキア|こぼ・かなえる"
  ],
  [
    "EN · Myth",
    "森カリオペ|小鳥遊キアラ|一伊那尓栖"
  ],
  [
    "EN · Promise",
    "IRyS|オーロ・クロニー|ハコス・ベールズ"
  ],
  [
    "EN · Advent",
    "シオリ・ノヴェラ|古石ビジュー|ネリッサ・レイヴンクロフト|フワワ・アビスガード"
  ],
  [
    "EN · Justice",
    "エリザベス・ローズ・ブラッドフレイム|ジジ・ムリン|セシリア・イマーグリーン|ラオーラ・パンテーラ"
  ],
  [
    "DEV_IS · ReGLOSS",
    "音乃瀬奏|一条莉々華|儒烏風亭らでん|轟はじめ"
  ],
  [
    "DEV_IS · FLOW GLOW",
    "響咲リオナ|虎金妃笑虎|水宮枢|輪堂千速|綺々羅々ヴィヴィ"
  ],
  ["アソビ★まわり隊", "熱千めら|宙科そぴあ|鈴鳴つづり|百灯キョーコ"]
];

const memberIcons = {
  "小鳥遊キアラ": "images/members/takanashi_kiara.png",
  "ハコス・ベールズ": "images/members/hakos_baelz.png",
  "熱千めら": "images/members/netsuchi_mera.png",
  "宙科そぴあ": "images/members/sorashina_sopia.png",
  "鈴鳴つづり": "images/members/suzunari_tsuzuri.png",
  "百灯キョーコ": "images/members/hyakuto_kyoko.png",
  "宝鐘マリン": "images/members/houshou_marine.png",
  "フワワ・アビスガード": "images/members/fuwawa_abyssgard.png",
  "角巻わため": "images/members/tsunomaki_watame.png",
  "IRyS": "images/members/irys.png",
  "輪堂千速": "images/members/rindo_chihaya.png",
  "綺々羅々ヴィヴィ": "images/members/kirara_vivi.png",
  "アーニャ・メルフィッサ": "images/members/anya_melfissa.png",
  "オーロ・クロニー": "images/members/ouro_kronii.png",
  "博衣こより": "images/members/hakui_koyori.png",
  "儒烏風亭らでん": "images/members/juufuutei_raden.png",
  "轟はじめ": "images/members/todoroki_hajime.png",
  "ロボ子さん": "images/members/robocosan.png",
  "癒月ちょこ": "images/members/yuzuki_choco.png",
  "クレイジー・オリー": "images/members/kureiji_ollie.png",
  "森カリオペ": "images/members/mori_calliope.png",
  "大神ミオ": "images/members/ookami_mio.png",
  "鷹嶺ルイ": "images/members/takane_lui.png",
  "雪花ラミィ": "images/members/yukihana_lamy.png",
  "白銀ノエル": "images/members/shirogane_noel.png",
  "響咲リオナ": "images/members/isaki_riona.png",
  "虎金妃笑虎": "images/members/koganei_niko.png",
  "桃鈴ねね": "images/members/momosuzu_nene.png",
  "水宮枢": "images/members/mizumiya_su.png",
  "アイラニ・イオフィフティーン": "images/members/airani_iofifteen.png",
  "夏色まつり": "images/members/natsuiro_matsuri.png",
  "さくらみこ": "images/members/sakura_miko.png",
  "大空スバル": "images/members/oozora_subaru.png",
  "ベスティア・ゼータ": "images/members/vestia_zeta.png",
  "一伊那尓栖": "images/members/ninomae_inanis.png",
  "セシリア・イマーグリーン": "images/members/cecilia_immergreen.png",
  "ジジ・ムリン": "images/members/gigi_murin.png",
  "ラオーラ・パンテーラ": "images/members/raora_panthera.png",
  "風真いろは": "images/members/kazama_iroha.png",
  "音乃瀬奏": "images/members/otonose_kanade.png",
  "白上フブキ": "images/members/shirakami_fubuki.png",
  "尾丸ポルカ": "images/members/omaru_polka.png"
};
