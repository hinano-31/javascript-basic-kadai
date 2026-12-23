// ボタン取得
const btn = document.getElementById('btn');

// クリックイベント
btn.addEventListener('click', () => {
  // text取得
  const text = document.getElementById('text');
  // テキスト変更
  text.textContent = 'ボタンをクリックしました';
});