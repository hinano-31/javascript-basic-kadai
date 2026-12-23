const btn = document.getElementById('btn');
const text = document.getElementById('text');

btn.addEventListener('click', () => {
  // 2秒後に文字を変更する
  setTimeout(() => {
    text.textContent = 'ボタンをクリックしました';
  }, 2000)
});