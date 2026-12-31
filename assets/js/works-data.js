/* =========================================================
   作品データ（ここ1か所で管理）
   - featured: Portfolio（連載中の大きい枠）に出す作品。1件だけ true にする
   - それ以外は Projects のカードに上から順に並ぶ
   - description の改行は \n で入れる
   ========================================================= */
window.WORKS = [
  {
    slug: "yoiake-no-tsukikago",
    title: "宵明けの月籠",
    reading: "よいあけのつきかご",
    status: "連載中",
    description: "自分を殺して生きてきた二人が、\n自分を取り戻していく物語。",
    image: "assets/images/yoiake-cover.jpg",
    featured: true,
    links: [
      { label: "公式サイトを見る", url: "https://yoiakenotsukikago.yaya-ai-atelier.com/", style: "dark" },
      { label: "シーモアで読む", url: "https://www.cmoa.jp/title/349491/", style: "light" }
    ]
  },
  {
    slug: "chizu-ni-nai-kuni",
    title: "「地図にない国」",
    description: "魔法が廃れて久しい世界。少年は“古びた地図”を拾う。地図に描かれた国を目指し、幼馴染と旅に出る。だが、その地図は現実を少しずつ“書き換えて”いく不思議な力を持っていた。",
    image: "assets/images/chizu-ni-nai-kuni.jpg",
    url: "https://rookie.shonenjump.com/series/zGZPbQ8_PZY"
  },
  {
    slug: "tonari-ni-itemo-iidesuka",
    title: "「となりにいてもいいですか？」",
    description: "幼い頃に仲が良かった二人が、\n離れていた時間を越えて、再び「となり」に戻る物語。\n\n不器用な二人が、ゆっくりと恋を知っていく、ピュアな青春BL。",
    image: "assets/images/tonari-ni-itemo-iidesuka.jpg",
    url: "https://www.pixiv.net/users/115624210"
  },
  {
    slug: "black-coffee",
    title: "「ブラックコーヒーにお砂糖を」",
    description: "感情0の先輩と感情100%の新人デザイナーの\nオフィスコメディ",
    image: "assets/images/black-coffee.jpg",
    url: "https://note.com/aicu/n/nc4d8ffda7ae7?sub_rt=share_b"
  },
  {
    slug: "birth-flower-boys",
    title: "Birth Flower Boys",
    description: "誕生花男子図鑑ー６月の花婿",
    image: "assets/images/birth-flower-boys.jpg",
    url: "https://www.amazon.co.jp/dp/B0FH9HDD39"
  },
  {
    slug: "other",
    title: "OTHER",
    description: "その他AI生成作品",
    image: "assets/images/other.jpg",
    url: null
  }
];
