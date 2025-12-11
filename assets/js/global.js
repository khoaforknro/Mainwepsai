/* Fade-in */
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

/* Chặn chuột phải */
document.addEventListener('contextmenu', e => e.preventDefault());

/* Chặn F12 + tổ hợp phím */
document.addEventListener('keydown', e => {
  if (e.key === 'F12') e.preventDefault();
  if (e.ctrlKey && e.shiftKey && ['I','J','C'].includes(e.key)) e.preventDefault();
  if (e.ctrlKey && ['U','S'].includes(e.key)) e.preventDefault();
});

/* Tab switching (cosplay + normal) */
function showTab(tab) {
  const galleries = document.querySelectorAll('.gallery');
  const buttons = document.querySelectorAll('.tab-button');

  galleries.forEach(g => g.classList.remove('active'));
  buttons.forEach(b => b.classList.remove('active'));

  if (tab === 'cos') {
    document.getElementById('gallery-cos').classList.add('active');
    buttons[0].classList.add('active');
  } else {
    document.getElementById('gallery-non').classList.add('active');
    buttons[1].classList.add('active');
  }
}
