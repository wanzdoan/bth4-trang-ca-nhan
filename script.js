const form = document.querySelector('#contact-form');
const result = document.querySelector('#form-result');
const statusText = document.querySelector('#form-status');
const preview = document.querySelector('#message-preview');
const draft = document.querySelector('#github-draft');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const name = String(values.get('name')).trim();
  const subject = String(values.get('subject')).trim();
  const message = String(values.get('message')).trim();
  if (name.length < 2 || subject.length < 3 || message.length < 10) {
    result.hidden = false;
    statusText.textContent = 'Bạn hãy nhập tên, chủ đề và lời nhắn đủ nội dung.';
    preview.textContent = '';
    draft.hidden = true;
    return;
  }
  const body = `Người liên hệ: ${name}\n\n${message}`;
  const params = new URLSearchParams({ title: `[Liên hệ] ${subject}`, body });
  draft.href = `https://github.com/wanzdoan/wanzdoan/issues/new?${params.toString()}`;
  draft.hidden = false;
  preview.textContent = `${subject}\n\n${body}`;
  statusText.textContent = 'Đã soạn bản nháp. Bạn có thể đọc lại và mở GitHub để gửi.';
  result.hidden = false;
});
