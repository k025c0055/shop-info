const items = [
  "フルーツサンド",
  "フルーツパフェ",
  "ミックスパンケーキ",
  "フルーツジュース"
];

const random = items[Math.floor(Math.random() * items.length)];
document.getElementById("recommend").textContent =
  "本日のおすすめ： " + random;