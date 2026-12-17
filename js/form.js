// 흐름 3: 글자를 침 · 보내기를 누름 → STATE.form → 칸 아래 오류 글
const form = document.querySelector('.contact-form');
const fields = [...form.querySelectorAll('input, textarea')];
const successBox = document.querySelector('.form-success');

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // 글자 @ 글자 . 글자

const findError = ({ name, value }) => {
  if (value.trim() === '') return '이 칸을 채워 주세요.';
  if (name === 'email' && !EMAIL_SHAPE.test(value.trim())) return '이메일 꼴이 아니에요. 예: name@example.com';
  return '';
};

const renderForm = () => {
  const { errors, sent } = STATE.form;
  fields.forEach((field) => {
    document.querySelector(`#${field.name}-error`).textContent = errors[field.name];
    field.setAttribute('aria-invalid', errors[field.name] !== '');
  });
  successBox.textContent = sent
    ? '잘 적혔어요! 아직 메일로는 이어져 있지 않으니, 답이 필요하면 아래 링크로 연락해 주세요.'
    : '';
};

// 치는 동안: 지금 치는 칸만 본다.
form.addEventListener('input', (event) => {
  STATE.form.errors[event.target.name] = findError(event.target);
  STATE.form.sent = false;
  renderForm();
});

// 보낼 때: 모든 칸을 본다.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  fields.forEach((field) => {
    STATE.form.errors[field.name] = findError(field);
  });
  const firstWrong = fields.find((field) => STATE.form.errors[field.name] !== '');
  STATE.form.sent = !firstWrong;
  renderForm();

  if (firstWrong) firstWrong.focus();
  else form.reset();
});
