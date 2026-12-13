const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.textContent = '☰';
}));

const form = document.getElementById('terminalForm');
const input = document.getElementById('terminalInput');
const lines = document.getElementById('terminalLines');

const commands = {
  help: 'الأوامر المتاحة: help, about, checklist, clear',
  about: 'DARKBYTE SAFE LAB: محاكاة تعليمية محلية لا تتصل بالإنترنت ولا تنفذ اختبارات على أنظمة حقيقية.',
  checklist: 'قائمة البداية: 1) احصل على إذن مكتوب. 2) استخدم مختبرًا تدريبيًا. 3) لا تختبر حسابات الآخرين. 4) وثّق النتائج وأبلغ عنها بمسؤولية.'
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const command = input.value.trim().toLowerCase();
  if (!command) return;

  if (command === 'clear') {
    lines.innerHTML = '';
    input.value = '';
    return;
  }

  const row = document.createElement('p');
  const prompt = document.createElement('span');
  prompt.className = 'prompt';
  prompt.textContent = 'trainee@darkbyte:~$ ';
  const typed = document.createElement('span');
  typed.textContent = command;
  row.append(prompt, typed);
  lines.appendChild(row);

  const result = document.createElement('p');
  result.className = commands[command] ? 'output' : 'error';
  result.textContent = commands[command] || 'أمر غير معروف. اكتب help لعرض الأوامر المتاحة.';
  lines.appendChild(result);
  lines.scrollTop = lines.scrollHeight;
  input.value = '';
});
document.getElementById('year').textContent = new Date().getFullYear();
