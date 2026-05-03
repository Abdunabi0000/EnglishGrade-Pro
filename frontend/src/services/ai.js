/**
 * EnglishGrade Pro — AI Service (Claude API proxy)
 * Backend orqali Anthropic Claude API ga murojaat qiladi.
 */

const CRITERIA_LABELS = ['Grammatika', 'Lug\'at boyligi', 'Mazmun', 'Ravonlik', 'Vazifa bajarish'];

/**
 * Claude API ga prompt yuboradi va o'zbekcha fikr-mulohaza oladi.
 * @param {Object} params
 * @param {string} params.studentName
 * @param {string} params.studentLevel
 * @param {string} params.assignmentName
 * @param {string} params.assignmentType
 * @param {string} params.studentText
 * @param {number[]} params.scores      - [1..4] × 5 ta mezon
 * @param {number}   params.total
 * @param {number}   params.pct
 * @returns {Promise<string>}
 */
export async function generateFeedback(params) {
  const {
    studentName, studentLevel,
    assignmentName, assignmentType,
    studentText, scores, total, pct,
  } = params;

  const rubricLines = scores.map(
    (s, i) => `  - ${CRITERIA_LABELS[i]}: ${s}/4`
  ).join('\n');

  const prompt = `Siz tajribali ingliz tili o'qituvchisisiz.
O'quvchi: ${studentName} (${studentLevel})
Topshiriq: ${assignmentName} (${assignmentType})
O'quvchi matni: ${studentText || '(matn kiritilmagan)'}
Rubric ballari:
${rubricLines}
Jami: ${total}/20 (${pct}%)

Iltimos, o'zbek tilida quyidagilarni yozing:
1. 2 jumlalik ijobiy fikr (o'quvchini rag'batlantirish uchun)
2. 2–3 ta yaxshilanishi kerak bo'lgan jihat (aniq va konstruktiv)
3. 1 ta amaliy maslahat (keyingi dars uchun)`;

  try {
    const response = await fetch('/api/ai/feedback', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      const msg = err.message || response.statusText;
      if (response.status === 401) throw new Error('Autentifikatsiya xatosi: API kalitni tekshiring');
      if (response.status === 429) throw new Error('Iltimos, biroz kuting (rate limit)');
      throw new Error(`Server xatosi: ${msg}`);
    }

    const data = await response.json();
    return data.feedback || 'AI javobi bo\'sh keldi.';
  } catch (err) {
    if (err.name === 'TypeError') {
      throw new Error('Internet aloqasini tekshiring yoki server ishlamayapti');
    }
    throw err;
  }
}
