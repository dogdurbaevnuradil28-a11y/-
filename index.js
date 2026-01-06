function downloadResume() {
  const resumeText = `
Резюме Нурадила

Имя: Нурадил
Возраст: 18 лет
Профессия: Начинающий фронтенд-разработчик

Навыки:
- HTML
- CSS
- JavaScript (базовый)

Образование: В процессе обучения

Контакты: +996 709 31-62-79
  `.trim();

  const blob = new Blob([resumeText], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'resume.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}