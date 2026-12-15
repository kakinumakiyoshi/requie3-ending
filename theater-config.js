// ============================================================
//  上映モードの設定ファイル
//  映像やBGMを本番用に差し替えるときは、media フォルダの同じ名前のファイルを
//  置き換えるか、下のパスを書き換えてください。
// ============================================================
window.THEATER_CONFIG = {
  // 映像ファイル（mp4推奨）
  videos: {
    op: "media/op.mp4",                       // オープニング（今は AE で仕上げる前の Blender の連番をまとめた仮）
    wait: "media/wait_loop.mp4",              // 待機：館と月、霧と窓の灯りがゆれる60秒ループ（OP の1コマ目と同じ絵）
    idle: "media/idle_loop.mp4",              // 待機・ゲーム中の背景（ループ再生）
    jonah_lights: "media/jonah_lights.mp4",   // ジョナEND：光の中の人影 → 館の窓が全部光る
    jonah_exit: "media/jonah_exit.mp4",       // ジョナEND：扉が開いて、館のあるじが外へ出てくる
    legion_missile: "media/legion_missile.mp4", // レギオンEND：館の屋根にミサイル → 黒煙
    legion_moonlight: "media/legion_moonlight.mp4", // レギオンEND：地下の天井の穴から月明かり（外へ出られる＝助けが来た）
    biagio_steps: "media/biagio_steps.mp4",   // ビアージョ側END：知らない男たちのブーツが岩の階段を駆け降りてくる（元の4秒まで）
    biagio_city: "media/biagio_city.mp4",     // ビアージョ側END：荒れ果てた街を高い所から見下ろす
    eternal_king: "media/eternal_king.mp4",   // 永遠王が復活するエピローグ：骸へドリーで寄り、目に青い炎がともる
    skull_dolly: "media/skull_dolly.mp4",     // 永遠王の骸へドリーで寄るだけ（Blender の ek_dolly、炎なし）
    p2_event: "media/p2_event.mp4",           // 第2フェーズの始め：2階の廊下から螺旋階段を降りる POV（29秒、音なし、暗転で終わる）
    to_first_floor: "media/to_first_floor.mp4", // （前の仮。今は使っていない）第2フェーズの始め：2階の大広間から右の扉へ → 暗闇で階段を下りる足音 → 1階のリビング（仮。最後のコマは1階の背景と同じ絵）
    skull_shot: "media/skull_shot.mp4",        // 骸がガラス越しに撃たれる：バン！でガラスにひびと穴、おでこに穴（元の2秒まで）
  },

  // BGMファイル（mp3推奨・ループ再生）
  bgm: {
    wait: "media/bgm_wait.mp3",                 // 待機・OP：Sangue e fumo a mezzanotte
    cast: "media/bgm_cast.mp3",                 // The Roman Infiltration：配役発表と、エンディングのあと「お疲れ様でした」（締め）と一覧で流す
    reading: "media/bgm_reading.mp3",           // 読み込み・ルール説明・休憩：Genoa at AM
    investigate: "media/bgm_investigate.mp3",   // 調査：The Villa Gambit
    discuss: "media/bgm_discuss.mp3",           // 議論・第3フェーズ：Before The Hammer Falls
    idle: "media/bgm_idle.mp3",         // 前の仮の曲（イベント・クライマックスで使用中）
    ending: "media/bgm_ending.mp3",     // エンディング本編
    epilogue: "media/bgm_epilogue.mp3"  // エピローグ
  },

  // どの章でどのBGMを流すか（上から順に見て、最初に当てはまったもの）
  //   seg：章のIDにこの文字が含まれていたら当てはまる（"" はすべてに当てはまる）
  sceneBgm: [
    { seg: "EPILOGUE_", bgm: "epilogue" },
    { seg: "", bgm: "ending" }
  ],

  // 映像を流すタイミング
  //   seg   ：章のID（正規表現）
  //   at    ："start"＝章の最初 / "end"＝章の最後 / それ以外の文字＝その文字を含む文が出た瞬間
  //   sound ：映像と一緒に鳴らす sounds の名前（soundDelay で映像の始まりから何ミリ秒後か）
  //   video ：上の videos の名前
  cues: [
    // ジョナEND：章の初め（骸が何ひとつ変わらぬ姿で鎮座）で骸のドリー → 電灯が灯る段落 → 館のあるじが外へ出る段落
    { seg: "^MAIN_A_JOHN_COOK_END$", at: "start", video: "skull_dolly" },
    { seg: "^MAIN_A_JOHN_COOK_END$", at: "一斉に全ての電灯が灯り", video: "jonah_lights" },
    { seg: "^MAIN_A_JOHN_COOK_END$", at: "1階のドアから悠々と外へ出て", video: "jonah_exit" },
    // レギオンEND：「ドォーン！」で屋上が爆発する段落のあと、ミサイル → 地下の天井の穴から月明かり（続けて流す）
    { seg: "^MAIN_B_", at: "ドォーン", video: "legion_missile" },
    { seg: "^MAIN_B_", at: "ドォーン", video: "legion_moonlight" },
    // ビアージョ側END（MAIN_C）：チンピラ達が地下へ押し寄せる段落で足元、街の段落で俯瞰（最後まで背景に残る）
    { seg: "^MAIN_C_", at: "突然地下へ押し寄せ", video: "biagio_steps" },
    { seg: "^MAIN_C_A_", at: "街は荒れ果て", video: "biagio_city" },
    { seg: "^MAIN_C_B_", at: "街はヴァルチャーズによって支配されていた", video: "biagio_city" },
    // 永遠王が復活するエピローグ（ビアージョ／私は帰ってきた）：章の初めから流し、終わったら最後のコマのまま章の終わりまで
    { seg: "^EPILOGUE_C_1_BIAGIO_JOHN_END$", at: "start", video: "eternal_king" },
    // ルカが骸を「撃つ／撃たない」を選ぶ章：章の初めから骸のドリー
    { seg: "^CONDITION_B_LUCA_BETWEEN_END$", at: "start", video: "skull_dolly" },
    // 骸を撃つ章：ビアンカ（または託された人）が撃つ「銃口を向ける」段落／ルカが撃つ段落
    { seg: "^CONDITION_B_KING_DESTROYED_", at: "パァン", video: "skull_shot", sound: "gunshot", soundDelay: 1080 },   // 「パァン！」の文で映像、当たる瞬間（1.08秒）に銃声
    { seg: "^CONDITION_B_LUCA_SHOOT_END$", at: "撃ち続けた", video: "skull_shot", sound: "gunshot", soundDelay: 1080 },
    // 永遠王の骸が破壊されなかったエピローグ（ビアンカの息子リオに別の人格が宿る）：「男の声が聞こえる」段落から最後まで
    { seg: "^EPILOGUE_B_CHILD_JOHN_END$", at: "男の声が聞こえる", video: "eternal_king" }
  ],

  // 背景用の静止画（ゆっくり動かして表示します）
  images: {
    town: "media/town.jpg",                   // シチリアの海とマフィアの街（前の仮素材）
    title_wait: "media/title_wait.png",       // 待機画面の文字（REQUIEⅢ・開演まで しばらくお待ちください）を重ねる透明画像
    masks: "media/masks_table.jpg",           // キャラクター選択：円卓の上に7つのマスク（名前は出さない）
    masks_base: "media/masks_base.jpg",       // 読み込み：マスクの無い円卓（マスクは maskSprites で1枚ずつ重ねる）
    p1_investigate: "media/p1_investigate.jpg", // 第1フェーズ 調査：2階の間取り＋大広間（不透明度35%）
    p1_discuss: "media/p1_discuss.jpg",       // 第1フェーズ 議論：大広間
    p2_investigate: "media/p2_investigate.jpg", // 第2フェーズ 調査：1階の間取り＋リビング（懐中電灯）
    p2_discuss: "media/p2_discuss.jpg",       // 第2フェーズ 議論：リビング（ランタン・暖炉・ろうそく）
    p3_discuss: "media/p3_discuss.jpg"        // 第3フェーズ：地下の円卓（緑のランタン）
  },

  // 効果音
  sounds: {
    timeUp: "media/chime.mp3",                // タイマーが0になったとき
    gunshot: "media/gunshot.wav"              // 銃声（骸が撃たれる映像に合わせて）
  },

  // 読み込みの円卓に1枚ずつ置くマスク（maskTake: true の場面）。x,y,w,h は画面に対する%、angle は円卓の中心から見た向き（取られる方向）
  //   進行アプリ_背景案/tools/make_charselect.py sprites で作り直すと、この値も出る
  maskSprites: [
    { src: "media/mask_1.png", x: 44.01,  y: 2.13,   w: 12.135, h: 30.463, angle: -90.0 },
    { src: "media/mask_2.png", x: 55.104, y: 18.241, w: 17.344, h: 28.148, angle: -38.6 },
    { src: "media/mask_3.png", x: 59.427, y: 46.667, w: 17.24,  h: 22.13,  angle: 12.9 },
    { src: "media/mask_4.png", x: 49.427, y: 62.778, w: 15.573, h: 32.778, angle: 64.3 },
    { src: "media/mask_5.png", x: 35.885, y: 63.148, w: 15.104, h: 32.037, angle: 115.7 },
    { src: "media/mask_6.png", x: 23.177, y: 45.185, w: 17.604, h: 24.444, angle: 167.1 },
    { src: "media/mask_7.png", x: 28.177, y: 19.537, w: 15.469, h: 23.704, angle: 218.6 }
  ],
  // 配役発表：画像は設定書 P1 をそのまま。castHideNames: true でキャラクターの名前は出さず、画像の下にプレイヤー名だけ
  castHideNames: true,
  // 配役発表に出すキャラクター（この順番で1人ずつ出ます）。animal はコントロールの配役の入力欄に出す動物の名前
  characters: [
    { id: "luca",   name: "ルカ", animal: "イヌ",     image: "media/cover_luca.jpg" },
    { id: "carlo",  name: "カルロ", animal: "サイ",   image: "media/cover_carlo.jpg" },
    { id: "dante",  name: "ダンテ", animal: "オットセイ",   image: "media/cover_dante.jpg" },
    { id: "bianca", name: "ビアンカ", animal: "トラ", image: "media/cover_bianca.jpg" },
    { id: "jonah",  name: "ジョナ", animal: "ヤギ",   image: "media/cover_jonah.jpg" },
    { id: "lucia",  name: "ルチア", animal: "ネコ",   image: "media/cover_lucia.jpg" },
    { id: "biagio", name: "ビアージョ", animal: "スズメ", image: "media/cover_biagio.jpg" }
  ],

  // ===== 進行表：上から順にモニターに流れます（コントロールの「次へ」で進む） =====
  //   type: "loop"   … 背景を流しっぱなし（bg に images か videos の名前）
  //         "cast"   … 配役発表（キャラ画像＋プレイヤー名）
  //         "video"  … 映像を1本流す（autoNext: true なら終わったら自動で次へ）
  //         "timer"  … 背景＋タイマー（minutes で時間）
  //         "survey" … キャラクターアンケートの回答用QRとURL（URLはコントロールの「キャラクターアンケート」に貼る）
  //         "ending" … エンディング（判定結果に合わせて上映）
  //   phase: フェーズ名（タイマーの上に小さく出ます） / showTitle: true で背景の上にシーン名を大きく出す
  //   still: true … 背景を動かさない・暗くしない（作った背景はこれ） / overlay: 背景の上に重ねる images の名前
  //   timerPos: "right"＝右下（調査の間取り）／"top"＝上（第3フェーズ）／書かない＝真ん中
  //   brightness: その場面の背景の明るさ（無ければ stillBrightness） / drift: true で背景がゆっくり寄っていく
  //   bgAlt: コントロールのボタンで入れ替えられるもう1つの背景（bgLabel／bgAltLabel はボタンの表示。第3フェーズの地下⇄1階）
  scenes: [
    { type: "loop",   title: "開場・待機", bg: "wait", still: true, brightness: 1, overlay: "title_wait", bgm: "wait" },
    // 1. オープニング：待機の絵から黒を挟まずに OP の1コマ目へ。止めたまま導入の文章 → playFrom の段落から OP が動き出す
    //    （台本は書き換え予定。paras の1つが1画面。playFrom はその段落に含まれる言葉）
    { type: "video",  phase: "オープニング", title: "潜入", video: "op", autoNext: true, bgm: "wait",
      intro: {
        playFrom: "そこで、信頼のおける",
        paras: [
          "時は1995年。この街には、巨大マフィア組織「レギオン」が存在する。街の裏社会を支配するレギオン。そのボスは、組織内でも限られた者しか素顔を知らない謎の人物だ。",
          "ある日、レギオンの幹部が、とある館への潜入調査中に消息を絶った。その館の名は「シャッターランド」。幹部は組織にとって重要な情報を握っており、敵組織から狙われているという。",
          "そこで、信頼のおける7人の組員が集められた。今回の任務は、シャッターランドに潜入し、隠し部屋に身を潜めている幹部を救出すること。",
          "この任務は超極秘に行われる。組員全員の安全を確保するため、各自に動物のマスクが支給され、互いの素顔を確認することは禁止されている。",
          "決行は今夜0時――。"
        ]
      } },
    // 2. キャラクター選択・読み込み
    { type: "survey", phase: "キャラクター選択", title: "アンケート", bg: "masks", still: true, bgm: "wait" },   // コントロールに貼った回答用URLのQRを出す
    { type: "cast",   phase: "キャラクター選択", title: "配役発表", bgm: "cast" },   // 締めの「お疲れ様でした」と同じ曲
    { type: "timer",  phase: "キャラクター選択", title: "読み込み", minutes: 15, bg: "masks_base", still: true, maskTake: true, timerPos: "right", bgm: "reading" },   // 0になったらマスクが一斉に取られる
    // 3. ルール説明
    { type: "loop",   title: "ルール説明", bg: "wait", still: true, brightness: 1, drift: true, bgm: "reading",
      // 台本「02｜ルール説明」。1つが1画面、「\n」で改行、【】の行は見出し。→キーで送る。時間は進行表に合わせた（第1議論20分、第3フェーズは調査・議論15分→休憩10分→最終議論20分）
      script: [
        "【基本ルール】\nこれから皆さんには、それぞれ一人のキャラクターを演じていただきます。\n設定書には、あなたの生い立ちや今回の任務、目的、他の人には知られていない秘密などが書かれています。",
        "自分の情報を誰に、どこまで伝えるかは自由です。\nただし、設定書そのものを他のプレイヤーに見せることはできません。\nゲームは大きく3つのフェーズに分かれ、その後クライマックスフェーズへと進みます。",
        "【調査フェーズ】\n調査フェーズでは、館の中を探索し、情報を集めていただきます。\n調査トークンを1枚使用することで、調査カードを1枚取得することができます。\n第1フェーズ：1人3枚　／　第2フェーズ：1人2枚　／　第3フェーズ：1人2枚",
        "第1・第2調査フェーズの制限時間は、それぞれ5分間です。\nこの時間は、各キャラクターが館の中を歩き回り、探索している時間となります。\nそのため、全体での議論はできませんが、密談を行うことは可能です。\n取得されなかった調査カードは、次のフェーズに持ち越されます。",
        "【議論フェーズ】\n議論フェーズでは、全員で自由に話し合うことができます。\n調査で得た情報や、自分自身が知っている情報を共有しながら、事件の真相を探ってください。\nまた、議論中に密談を行うことも可能です。密談は1組2人、同時に2組までとします。",
        "第1議論フェーズ：20分間　／　第2議論フェーズ：20分間\nなお、第3フェーズのみ、調査と議論を分けず、15分間自由に行うことができます。\nその後、10分間の休憩をはさみ、20分間の最終議論を行います。",
        "【カードの譲渡・交換】\n取得した調査カードは、他のプレイヤーに見せたり、譲渡したり、交換したりすることができます。\nこれらはフェーズに関係なく、いつでも行うことが可能です。",
        "【特殊カード】\nゲーム中には、特定の条件を満たすことで取得できる特殊カードが存在します。\n条件を満たした場合は、その場でカードを取得することができます。\n特殊カードの取得に調査トークンは必要ありません。また、通常の調査カードの取得枚数にも含まれません。",
        "【追加ハンドアウト】\n第3フェーズの調査・議論が終わった後、10分間の休憩を取ります。\nこの時間に、各キャラクターに追加の設定書を配布します。\n追加設定書は、必ず一人で読んでください。\nまた、この時間中はトイレ休憩や密談を行うことも可能です。",
        "【クライマックスフェーズ】\nすべての調査・議論が終了した後、解答フェーズと投票フェーズを行います。\n解答フェーズでは、各自に与えられた質問に答えていただきます。\nその後、全員で犯人だと思う人物に投票を行います。\nクライマックスフェーズの詳しいルールについては、その時点で改めて説明します。",
        "それでは、各自の設定書をお読みください。\n準備が整い次第、ゲームを開始します。"
      ] },
    // 4. 第1フェーズ（2階）
    { type: "loop",   phase: "第1フェーズ", title: "イベント", bg: "p1_discuss", still: true, bgm: "idle", showTitle: true },
    { type: "timer",  phase: "第1フェーズ", title: "調査", minutes: 5,  bg: "p1_investigate", still: true, timerPos: "right", bgm: "investigate" },
    { type: "timer",  phase: "第1フェーズ", title: "議論", minutes: 20, bg: "p1_discuss", still: true, bgm: "discuss" },
    // 5. 第2フェーズ（1階）
    { type: "loop",   phase: "第2フェーズ", title: "イベント", bg: "p2_event", bgOnce: true, still: true, brightness: 1, bgm: "idle", showTitle: true,   // 2階→1階へ下りるムービーを1回流して、暗転してから
      // ムービーのあとに流す文章。指令書を第1フェーズで読んだかどうかで変わる（1つが1画面。空のあいだは題だけ出す）
      scriptByLetter: {
        readInPhase1: [],      // 第1フェーズで指令書を読んだとき
        notReadInPhase1: []    // 第1フェーズで読まなかったとき
      } },
    { type: "timer",  phase: "第2フェーズ", title: "調査", minutes: 5,  bg: "p2_investigate", still: true, timerPos: "right", bgm: "investigate" },
    { type: "timer",  phase: "第2フェーズ", title: "議論", minutes: 20, bg: "p2_discuss", still: true, bgm: "discuss" },
    // 6. 第3フェーズ（地下）
    { type: "timer",  phase: "第3フェーズ", title: "調査・議論", minutes: 15, bg: "p3_discuss", bgAlt: "p2_discuss", bgLabel: "地下", bgAltLabel: "1階", still: true, timerPos: "top", bgm: "discuss" },
    { type: "timer",  phase: "第3フェーズ", title: "イベント・休憩", minutes: 10, bg: "p3_discuss", bgAlt: "p2_discuss", bgLabel: "地下", bgAltLabel: "1階", still: true, timerPos: "top", bgm: "reading" },
    { type: "timer",  phase: "第3フェーズ", title: "最終議論", minutes: 20, bg: "p3_discuss", bgAlt: "p2_discuss", bgLabel: "地下", bgAltLabel: "1階", still: true, timerPos: "top", bgm: "discuss" },
    // 7. クライマックスフェーズ
    { type: "loop",   title: "クライマックスフェーズ", bg: "p3_discuss", bgAlt: "p2_discuss", bgLabel: "地下", bgAltLabel: "1階", still: true, bgm: "idle", showTitle: true },
    // 8. エンディング
    { type: "ending", title: "エンディング" }
  ],


  // 指令書：コントロールの「指令書を流す」で、今の場面の上に1画面ずつ出す（→で送る）。読んだフェーズは記録され、第2フェーズのイベントの文章が変わる
  letter: [
    "諸君、お揃いかな？\nこれは新たな指令書だ。",
    "諸君らがこの手紙を読んでいるということは、\nこれを持っていた男はすでに殺されているはずだ。",
    "事態は、想定しうる最悪の形になった。",
    "恐らくこの館の中に\n組織の裏切り者、もしくは“あの男”がいる。",
    "すまないが、ここで詳しく話すことはできない。\nその男は、自分の秘密を知った者を、\n仲間であろうと家族であろうと必ず消し去るからだ。",
    "23年前、我々はその男を殺したはずだった、\nだが3日前、その男の存在を示す痕跡が見つかった。\nあの男が本当に生きているなら、必ずこの場所に、\n我々の前に現れるはずだ。",
    "そう確信した我々は、幹部救出作戦の予定を変更した。\nその男をここへおびき出し\n23年前の因縁に決着をつけようとしたのだ。",
    "しかし、その作戦は失敗しているようだ。",
    "よって、次の指令はただ一つ。\n手紙を持っていた男を殺した犯人は、この館の中にいる。\nその者こそ、レギオンを壊滅に追い込む巨大な敵だ。\n協力して犯人を捕まえてほしい。\nよろしく頼む。",
    "――君たちのオヤジより"
  ],

  // キャラクターアンケートのGM画面（ここで卓を作ると回答用URLが出る）
  surveyGm: "https://kakinumakiyoshi.github.io/requie3-casting/gm.html",

  stillBrightness: 1.35, // 作った背景（still: true の場面）の明るさ。1＝そのまま、大きいほど明るい
  endingAuto: false, // エンディングは1枚（1段落）ずつ出て、コントロールの「次のテロップ →」で進む
  speed: 14 // 1秒あたりに出る文字数（コントロール画面で変更できます）
};
