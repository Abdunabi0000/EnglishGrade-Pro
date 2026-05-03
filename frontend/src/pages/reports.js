/**
 * EnglishGrade Pro — Reports Page
 * 3 tab: Sinf bo'yicha | O'quvchi bo'yicha | Ko'nikmalar tahlili
 */
import { StudentService, AssignmentService, GradeService } from '../services/storage.js';
import { formatDate, getStatusBadge, getLevelBadge, getInitials } from '../utils/helpers.js';

const SKILL_LABELS = ['Grammatika', "Lug'at", 'Mazmun', 'Ravonlik', 'Vazifa'];

export function renderReportsPage(container) {
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1>Hisobotlar</h1>
        <p>Sinf, o'quvchi va ko'nikmalar bo'yicha tahlil</p>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn active" data-tab="class-report">Sinf bo'yicha</button>
      <button class="tab-btn"        data-tab="student-report">O'quvchi bo'yicha</button>
      <button class="tab-btn"        data-tab="skills-report">Ko'nikmalar tahlili</button>
    </div>

    <!-- TAB: Sinf bo'yicha -->
    <div class="tab-panel active" id="class-report">
      ${renderClassReport()}
    </div>

    <!-- TAB: O'quvchi bo'yicha -->
    <div class="tab-panel" id="student-report">
      ${renderStudentReport()}
    </div>

    <!-- TAB: Ko'nikmalar -->
    <div class="tab-panel" id="skills-report">
      ${renderSkillsReport()}
    </div>
  `;

  // Tabs logic
  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      container.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panelId = btn.dataset.tab;
      document.getElementById(panelId)?.classList.add('active');
    });
  });

  // Student selector in student-report tab
  container.querySelector('#report-student-select')?.addEventListener('change', e => {
    const id = Number(e.target.value);
    document.getElementById('student-report-body').innerHTML = id ? renderStudentDetails(id) : '';
  });
}

// ─── CLASS REPORT ──────────────────────────────────────────────────────────────

function renderClassReport() {
  const grades   = GradeService.getAll();
  const students = StudentService.getAll();

  // Group by class
  const classes = {};
  students.forEach(s => {
    if (!classes[s.cls]) classes[s.cls] = [];
    classes[s.cls].push(s);
  });

  if (!Object.keys(classes).length) {
    return `<div class="empty-state"><div class="empty-state-icon">📊</div><h3>Ma'lumot yo'q</h3><p>O'quvchilar qo'shing</p></div>`;
  }

  return Object.entries(classes).map(([cls, studs]) => {
    const clsGrades = grades.filter(g => studs.some(s => s.id === g.studentId));
    const avg       = clsGrades.length ? Math.round(clsGrades.reduce((s, g) => s + g.pct, 0) / clsGrades.length) : 0;
    const excellent = clsGrades.filter(g => g.pct >= 80).length;
    const good      = clsGrades.filter(g => g.pct >= 60 && g.pct < 80).length;
    const satisf    = clsGrades.filter(g => g.pct < 60).length;
    const total     = clsGrades.length;

    return `
      <div class="card" style="margin-bottom:var(--space-4);">
        <div class="card-header">
          <span class="card-title">📚 ${cls}</span>
          <div style="display:flex;gap:var(--space-3);">
            <span style="font-size:var(--font-size-sm);color:var(--color-gray-500);">${studs.length} o'quvchi</span>
            <span class="badge badge-primary">${avg}% o'rtacha</span>
          </div>
        </div>
        <div class="card-body">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-4);margin-bottom:var(--space-5);">
            <div style="text-align:center;padding:var(--space-4);background:var(--color-success-bg);border-radius:var(--radius-md);">
              <div style="font-size:var(--font-size-2xl);font-weight:var(--font-weight-bold);color:var(--color-success);">${excellent}</div>
              <div style="font-size:var(--font-size-xs);color:var(--color-success);">A'lo (80%+)</div>
            </div>
            <div style="text-align:center;padding:var(--space-4);background:var(--color-warning-bg);border-radius:var(--radius-md);">
              <div style="font-size:var(--font-size-2xl);font-weight:var(--font-weight-bold);color:var(--color-warning);">${good}</div>
              <div style="font-size:var(--font-size-xs);color:var(--color-warning);">Yaxshi (60–79%)</div>
            </div>
            <div style="text-align:center;padding:var(--space-4);background:var(--color-danger-bg);border-radius:var(--radius-md);">
              <div style="font-size:var(--font-size-2xl);font-weight:var(--font-weight-bold);color:var(--color-danger);">${satisf}</div>
              <div style="font-size:var(--font-size-xs);color:var(--color-danger);">Qoniqarli (&lt;60%)</div>
            </div>
          </div>
          ${total ? `
            <div>
              <div style="font-size:var(--font-size-sm);font-weight:var(--font-weight-medium);margin-bottom:var(--space-3);">Taqsimot</div>
              <div style="display:flex;height:12px;border-radius:var(--radius-full);overflow:hidden;gap:2px;">
                ${excellent ? `<div style="flex:${excellent};background:var(--color-success);border-radius:var(--radius-full);" title="A'lo: ${excellent}"></div>` : ''}
                ${good      ? `<div style="flex:${good};background:var(--color-warning);" title="Yaxshi: ${good}"></div>` : ''}
                ${satisf    ? `<div style="flex:${satisf};background:var(--color-danger);border-radius:var(--radius-full);" title="Qoniqarli: ${satisf}"></div>` : ''}
              </div>
            </div>
          ` : '<p style="color:var(--color-gray-400);font-size:var(--font-size-sm);">Hali baho yo\'q</p>'}
        </div>
      </div>
    `;
  }).join('');
}

// ─── STUDENT REPORT ────────────────────────────────────────────────────────────

function renderStudentReport() {
  const students = StudentService.getAll();
  return `
    <div class="form-group" style="max-width:400px;margin-bottom:var(--space-5);">
      <label class="form-label" for="report-student-select">O'quvchini tanlang</label>
      <select id="report-student-select" class="form-control">
        <option value="">— Tanlang —</option>
        ${students.map(s => `<option value="${s.id}">${s.fname} ${s.lname} · ${s.cls}</option>`).join('')}
      </select>
    </div>
    <div id="student-report-body"></div>
  `;
}

function renderStudentDetails(studentId) {
  const student     = StudentService.getById(studentId);
  const grades      = GradeService.getByStudent(studentId);
  const assignments = AssignmentService.getAll();
  if (!student) return '';

  const avg    = student.avg;
  const maxPct = grades.length ? Math.max(...grades.map(g => g.pct)) : 0;

  return `
    <div style="display:grid;grid-template-columns:auto 1fr;gap:var(--space-5);">
      <!-- Profile card -->
      <div class="card" style="min-width:200px;">
        <div class="card-body" style="text-align:center;">
          <div class="avatar avatar-lg" style="margin:0 auto var(--space-4);">${getInitials(student.fname, student.lname)}</div>
          <div style="font-size:var(--font-size-lg);font-weight:var(--font-weight-bold);">${student.fname} ${student.lname}</div>
          <div style="margin:var(--space-2) 0;">${getLevelBadge(student.level)}</div>
          <div style="font-size:var(--font-size-sm);color:var(--color-gray-500);">${student.cls}</div>
          <div style="margin-top:var(--space-5);display:flex;flex-direction:column;gap:var(--space-3);">
            <div style="text-align:center;padding:var(--space-3);background:var(--color-primary-bg);border-radius:var(--radius-md);">
              <div style="font-size:var(--font-size-xl);font-weight:var(--font-weight-bold);color:var(--color-primary);">${avg}%</div>
              <div style="font-size:var(--font-size-xs);color:var(--color-primary);">O'rtacha ball</div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2);">
              <div style="text-align:center;padding:var(--space-2);background:var(--color-gray-100);border-radius:var(--radius-md);">
                <div style="font-weight:var(--font-weight-bold);">${grades.length}</div>
                <div style="font-size:var(--font-size-xs);color:var(--color-gray-500);">Baho</div>
              </div>
              <div style="text-align:center;padding:var(--space-2);background:var(--color-gray-100);border-radius:var(--radius-md);">
                <div style="font-weight:var(--font-weight-bold);">${maxPct}%</div>
                <div style="font-size:var(--font-size-xs);color:var(--color-gray-500);">Eng yuqori</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Grades history -->
      <div class="card">
        <div class="card-header"><span class="card-title">Baholashlar tarixi</span></div>
        <div style="overflow-x:auto;">
          ${grades.length ? `
            <table class="table">
              <thead><tr><th>Topshiriq</th><th>Tur</th><th>Ball</th><th>Foiz</th><th>Holat</th><th>Sana</th></tr></thead>
              <tbody>
                ${grades.sort((a, b) => b.id - a.id).map(g => {
                  const assignment = assignments.find(a => a.id === g.assignmentId);
                  return `
                    <tr>
                      <td style="font-weight:var(--font-weight-medium);">${assignment?.name || '—'}</td>
                      <td>${assignment ? `<span class="badge badge-info">${assignment.type}</span>` : '—'}</td>
                      <td style="font-weight:var(--font-weight-bold);">${g.total}/20</td>
                      <td style="font-weight:var(--font-weight-semi);">${g.pct}%</td>
                      <td>${getStatusBadge(g.pct)}</td>
                      <td style="color:var(--color-gray-500);">${formatDate(g.date)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          ` : `
            <div class="empty-state" style="padding:var(--space-8);">
              <div class="empty-state-icon">📋</div>
              <h3>Hali baho yo'q</h3>
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}

// ─── SKILLS REPORT ─────────────────────────────────────────────────────────────

function renderSkillsReport() {
  const grades = GradeService.getAll();
  if (!grades.length) {
    return `<div class="empty-state"><div class="empty-state-icon">📈</div><h3>Ma'lumot yo'q</h3><p>Baholashni amalga oshiring</p></div>`;
  }

  const sums = [0, 0, 0, 0, 0];
  grades.forEach(g => g.scores.forEach((s, i) => sums[i] += s));
  const avgs = sums.map(s => +(s / grades.length).toFixed(2));

  return `
    <div class="card" style="max-width:600px;">
      <div class="card-header">
        <span class="card-title">Ko'nikmalar bo'yicha o'rtacha ball</span>
        <span style="font-size:var(--font-size-xs);color:var(--color-gray-400);">${grades.length} ta baholash asosida</span>
      </div>
      <div class="card-body">
        ${SKILL_LABELS.map((label, i) => {
          const val  = avgs[i];
          const pct  = Math.round((val / 4) * 100);
          const cls  = pct >= 75 ? 'success' : pct >= 50 ? '' : 'danger';
          return `
            <div style="margin-bottom:var(--space-5);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-2);">
                <span style="font-size:var(--font-size-base);font-weight:var(--font-weight-medium);">${label}</span>
                <div style="display:flex;align-items:center;gap:var(--space-3);">
                  <span style="font-size:var(--font-size-sm);color:var(--color-gray-500);">${val}/4</span>
                  <span style="font-size:var(--font-size-sm);font-weight:var(--font-weight-semi);">${pct}%</span>
                </div>
              </div>
              <div class="progress">
                <div class="progress-bar ${cls}" style="width:${pct}%;"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
