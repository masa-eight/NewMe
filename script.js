// HTMLの部品を取り出す
const form = document.getElementById("form");
const input = document.getElementById("input");
const weightInput = document.getElementById("weight");
const list =document.getElementById("list");

// ブラウザに保存するときの名前
const STORAGE_KEY = "dekita-records";

// 保存されている記録を読み込む（なければ空の一覧）
const records = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

// 今日の日付を「2026/01/05」の形の文字にする
function today() {
  return new Date().toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

// 記録を画面に表示する（新しいものが上）
function show() {
  list.textContent = "";

  for (const record of records) {
    const item = document.createElement("li");
    const date = document.createElement("time");
    const text = document.createElement("span");

    // textContent を使うと、入力した内容がそのまま文字として表示される
    date.textContent = record.date;
    text.textContent = record.text;

    item.append(date, text);

    // 体重がある記録だけ、体重を表示する
    if (record.weight) {
      const weight = document.createElement("span");
      weight.className = "weight";
      weight.textContent = record.weight + "kg";
      item.append(weight);
    }

    list.append(item);
  }
}

// 「追加」ボタンかEnterキーが押されたとき
form.addEventListener("submit", (event) => {
  event.preventDefault(); // ページが再読み込みされるのを止める

  const text = input.value.trim(); // 前後の空白を取る
  if (text === "") return;

  // 体重は空欄なら "" のまま保存する
  records.unshift({ date: today(), text: text, weight: weightInput.value }); // 先頭に追加
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records)); // 保存
  show();

  input.value = "";
  weightInput.value = "";
  input.focus();
});

// ページを開いたときに一度表示する
show();
