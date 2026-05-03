/**
 * EnglishGrade Pro — Grading Page
 * 5 mezonli rubric + Claude AI feedback
 */
import { StudentService, AssignmentService, GradeService } from '../services/storage.js';
import { generateFeedback } from '../services/ai.js';
import { showToast, getStatusBadge } from '../utils/helpers.js';

const CRITERIA = [
  { key: 'grammar',    label: 'Grammatika to\'g\'riligi' },
  { key: 'vocab',      label: 'Lug\'at boyligi'          },
  { key: 'content',    label: 'Mazmun va g\'oya'          },
  { key: 'fluency',    label: 'Ravonlik va uslub'         },
  { key: 'task',       label: 'Vazifa bajarish'           },
];

const SCORE_LABELS = { 4: 'Ajoyib', 3: 'Yaxshi', 2: "O'rtacha", 1: 'Zaif' };

export function renderGradingPage(container) {
  const students    = StudentService.getAll();
  const assignments = AssignmentService.getAll();

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1>Baholash</h1>
        <p>O'quvchining topshirig'ini 5 mezon bo'yicha baholang</p>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:var(--space-5);">
      <!-- Left: Selection + rubric -->
      <div style="display:flex;flex-direction:column;gap:var(--space-4);">
        <!-- Step 1: Select -->
        <div class="card">
          <div class="card-header"><span class="card-title">1. O'quvchi va topshiriqni tanlang</span></div>
          <div class="card-body">
            <div class="form-group">
              <label class="form-label" for="g-student">O'quvchi <span class="required">*</span></label>
              <select id="g-student" class="form-control">
                <option value="">— Tanlang —</option>
                ${students.map(s => `<option value="${s.id}">${s.fname} ${s.lname} · ${s.cls}</option>`).join('')}
              </select>
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="g-assignment">Topshiriq <span class="required">*</span></label>
              <select id="g-assignment" class="form-control">
                <option value="">— Tanlang —</option>
                ${assignments.map(a => `<option value="${a.id}">${a.name} (${a.type}) · ${a.cls}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>

        <!-- Step 2: Student text -->
        <div class="card">
          <div class="card-header"><span class="card-title">2. O'quvchi matni (ixtiyoriy)</span></div>
          <div class="card-body">
            <textarea id="g-text" class="form-control" placeholder="O'quvchi yozgan matnni shu yerga kiriting. AI tahlil sifatini yaxshilaydi..." style="min-height:120px;"></textarea>
          </div>
        </div>

        <!-- Step 3: Rubric -->
        <div class="card">
          <div class="card-header">
            <span class="card-title">3. Rubric baholash</span>
            <div id="g-total-badge" style="font-weight:var(--font-weight-bold);color:var(--color-primary);">0/20</div>
          </div>
          <div class="card-body" style="padding:var(--space-4);">
            ${CRITERIA.map((c, i) => `
              <div class="rubric-row" style="margin-bottom:var(--space-4);">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-2);">
                  <span style="font-size:var(--font-size-sm);font-weight:var(--font-weight-medium);">${c.label}</span>
                  <span id="score-label-${i}" style="font-size:var(--font-size-xs);color:var(--color-gray-400);">Tanlanmagan</span>
                </div>
                <div style="display:flex;gap:var(--space-2);">
                  ${[1,2,3,4].map(v => `
                    <button
                      type="button"
                      class="score-btn"
                      data-criterion="${i}"
                      data-value="${v}"
                      id="score-${i}-${v}"
                      onclick="setScore(${i}, ${v})"
                      title="${v} — ${SCORE_LABELS[v]}"
                      style="flex:1;height:36px;border-radius:var(--radius-md);border:1px solid var(--color-gray-300);background:var(--color-white);font-weight:var(--font-weight-semi);font-size:var(--font-size-sm);cursor:pointer;transition:all 0.15s;"
                    >${v}</button>
                  `).join('')}
                </div>
              </div>
            `).join('')}

            <!-- Total -->
            <div style="border-top:var(--border);padding-top:var(--space-4);margin-top:var(--space-2);">
              <div style="display:flex;align-items:center;gap:var(--space-4);">
                <div style="flex:1;">
                  <div class="progress">
                    <div class="progress-bar" id="g-progress" style="width:0%;"></div>
                  </div>
                </div>
                <div style="text-align:right;white-space:nowrap;">
                  <span style="font-size:var(--font-size-xl);font-weight:var(--font-weight-bold);color:var(--color-gray-800);" id="g-total">0</span>
                  <span style="color:var(--color-gray-400);">/20</span>
                  <span style="margin-left:var(--space-2);font-size:var(--font-size-sm);font-weight:var(--font-weight-semi);" id="g-pct">0%</span>
                </div>
              </div>
              <div style="margin-top:var(--space-3);text-align:center;" id="g-status"></div>
            </div>

            <!-- Comment -->
            <div class="form-group" style="margin-top:var(--space-4);margin-bottom:0;">
              <label class="form-label" for="g-comment">O'qituvchi izohi</label>
              <textarea id="g-comment" class="form-control" placeholder="Ixtiyoriy izoh..." style="min-height:70px;"></textarea>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: AI + Submit -->
      <div style="display:flex;flex-direction:column;gap:var(--space-4);">
        <!-- AI feedback -->
        <div class="card" style="flex:1;">
          <div class="card-header">
            <span class="card-title">🤖 AI Fikr-mulohaza</span>
            <button class="btn btn-outline btn-sm" id="btn-ai" disabled>
              <span id="ai-btn-text">Generatsiya qilish</span>
            </button>
          </div>
          <div class="card-body" style="min-height:200px;">
            <div id="ai-placeholder" style="color:var(--color-gray-400);font-size:var(--font-size-sm);text-align:center;padding:var(--space-8) var(--space-4);">
              <div style="font-size:2rem;margin-bottom:var(--space-3);">🤖</div>
              <div>Baholashni to'ldirganingizdan so'ng AI tahlilni ishga tushiring</div>
            </div>
            <div id="ai-loader" class="hidden" style="text-align:center;padding:var(--space-8);">
              <div class="spinner spinner-lg" style="margin:0 auto var(--space-3);"></div>
              <div style="color:var(--color-gray-500);font-size:var(--font-size-sm);">Claude AI tahlil qilmoqda...</div>
            </div>
            <div id="ai-result" class="hidden" style="font-size:var(--font-size-sm);line-height:1.8;color:var(--color-gray-700);white-space:pre-wrap;"></div>
          </div>
        </div>

        <!-- Submit -->
        <div class="card">
          <div class="card-body">
            <button class="btn btn-primary btn-lg" id="btn-save" disabled style="width:100%;">
              ✅ Bahoni saqlash
            </button>
            <p style="text-align:center;font-size:var(--font-size-xs);color:var(--color-gray-400);margin-top:var(--space-3);">
              O'quvchi va topshiriqni tanlab, barcha 5 mezonni baholang
            </p>
          </div>
        </div>
      </div>
    </div>
  `;

  initGrading();
}

// ─── GRADING LOGIC ─────────────────────────────────────────────────────────────

let scores = [0, 0, 0, 0, 0];
let aiFeedback = '';

function initGrading() {
  scores     = [0, 0, 0, 0, 0];
  aiFeedback = '';

  window.setScore = setScore;

  document.getElementById('btn-ai')?.addEventListener('click', runAI);
  document.getElementById('btn-save')?.addEventListener('click', saveGrade);
}

function setScore(criterionIdx, value) {
  scores[criterionIdx] = value;

  // Visual update
  for (let v = 1; v <= 4; v++) {
    const btn = document.getElementById(`score-${criterionIdx}-${v}`);
    if (!btn) continue;
    if (v === value) {
      btn.style.background    = 'var(--color-primary)';
      btn.style.borderColor   = 'var(--color-primary)';
      btn.style.color         = '#fff';
      btn.style.transform     = 'scale(1.05)';
    } else {
      btn.style.background    = 'var(--color-white)';
      btn.style.borderColor   = 'var(--color-gray-300)';
      btn.style.color         = 'var(--color-gray-700)';
      btn.style.transform     = 'scale(1)';
    }
  }

  const labelEl = document.getElementById(`score-label-${criterionIdx}`);
  if (labelEl) {
    labelEl.textContent = `${value} — ${SCORE_LABELS[value]}`;
    labelEl.style.color = 'var(--color-primary)';
  }

  updateTotals();
}

function updateTotals() {
  const total = scores.reduce((s, v) => s + v, 0);
  const pct   = Math.round((total / 20) * 100);

  const totalEl    = document.getElementById('g-total');
  const pctEl      = document.getElementById('g-pct');
  const progressEl = document.getElementById('g-progress');
  const badgeEl    = document.getElementById('g-total-badge');
  const statusEl   = document.getElementById('g-status');

  if (totalEl)    totalEl.textContent  = total;
  if (pctEl)      pctEl.textContent    = `${pct}%`;
  if (progressEl) progressEl.style.width = `${pct}%`;
  if (badgeEl)    badgeEl.textContent  = `${total}/20`;

  if (statusEl) {
    if (pct >= 80)      statusEl.innerHTML = `<span class="badge badge-success">A'lo</span>`;
    else if (pct >= 60) statusEl.innerHTML = `<span class="badge badge-warning">Yaxshi</span>`;
    else if (total > 0) statusEl.innerHTML = `<span class="badge badge-danger">Qoniqarli</span>`;
    else                statusEl.innerHTML = '';
  }

  // Update progress bar color
  if (progressEl) {
    progressEl.className = `progress-bar ${pct >= 80 ? 'success' : pct >= 60 ? 'warning' : 'danger'}`;
  }

  // Enable/disable buttons
  const allFilled = scores.every(s => s > 0);
  const studentOk = !!document.getElementById('g-student')?.value;
  const assignOk  = !!document.getElementById('g-assignment')?.value;

  const canSave = allFilled && studentOk && assignOk;
  const saveBtn = document.getElementById('btn-save');
  const aiBtn   = document.getElementById('btn-ai');
  if (saveBtn) saveBtn.disabled = !canSave;
  if (aiBtn)   aiBtn.disabled   = !canSave;
}

// Selections change → update button states
document.addEventListener('change', e => {
  if (e.target?.id === 'g-student' || e.target?.id === 'g-assignment') {
    updateTotals();
  }
});

async function runAI() {
  const studentId    = document.getElementById('g-student')?.value;
  const assignmentId = document.getElementById('g-assignment')?.value;
  const text         = document.getElementById('g-text')?.value || '';

  if (!studentId || !assignmentId || scores.some(s => s === 0)) return;

  const student    = StudentService.getById(Number(studentId));
  const assignment = AssignmentService.getById(Number(assignmentId));
  if (!student || !assignment) return;

  const total = scores.reduce((s, v) => s + v, 0);
  const pct   = Math.round((total / 20) * 100);

  // UI: loading
  document.getElementById('ai-placeholder')?.classList.add('hidden');
  document.getElementById('ai-result')?.classList.add('hidden');
  document.getElementById('ai-loader')?.classList.remove('hidden');
  const aiBtn = document.getElementById('btn-ai');
  if (aiBtn) aiBtn.disabled = true;

  try {
    aiFeedback = await generateFeedback({
      studentName:     `${student.fname} ${student.lname}`,
      studentLevel:    student.level,
      assignmentName:  assignment.name,
      assignmentType:  assignment.type,
      studentText:     text,
      scores,
      total,
      pct,
    });

    document.getElementById('ai-loader')?.classList.add('hidden');
    const resultEl = document.getElementById('ai-result');
    if (resultEl) {
      resultEl.textContent = aiFeedback;
      resultEl.classList.remove('hidden');
    }
    showToast('success', 'AI tahlil tayyor', 'Fikr-mulohaza yaratildi');
  } catch (err) {
    document.getElementById('ai-loader')?.classList.add('hidden');
    document.getElementById('ai-placeholder')?.classList.remove('hidden');
    showToast('error', 'AI xatosi', err.message);
    aiFeedback = '';
  } finally {
    if (aiBtn) aiBtn.disabled = false;
  }
}

function saveGrade() {
  const studentId    = Number(document.getElementById('g-student')?.value);
  const assignmentId = Number(document.getElementById('g-assignment')?.value);
  const comment      = document.getElementById('g-comment')?.value || '';

  if (!studentId || !assignmentId || scores.some(s => s === 0)) return;

  const total = scores.reduce((s, v) => s + v, 0);
  const pct   = Math.round((total / 20) * 100);

  GradeService.create({
    studentId,
    assignmentId,
    scores: [...scores],
    total,
    pct,
    comment,
    aiFeedback,
  });

  showToast('success', 'Saqlandi', `Baho qayd etildi: ${total}/20 (${pct}%)`);

  // Reset form
  scores     = [0, 0, 0, 0, 0];
  aiFeedback = '';
  document.getElementById('g-student').value    = '';
  document.getElementById('g-assignment').value = '';
  document.getElementById('g-text').value       = '';
  document.getElementById('g-comment').value    = '';
  // Reset score buttons
  for (let i = 0; i < 5; i++) {
    for (let v = 1; v <= 4; v++) {
      const btn = document.getElementById(`score-${i}-${v}`);
      if (btn) {
        btn.style.background  = 'var(--color-white)';
        btn.style.borderColor = 'var(--color-gray-300)';
        btn.style.color       = 'var(--color-gray-700)';
        btn.style.transform   = 'scale(1)';
      }
    }
    const labelEl = document.getElementById(`score-label-${i}`);
    if (labelEl) { labelEl.textContent = 'Tanlanmagan'; labelEl.style.color = ''; }
  }
  updateTotals();
  document.getElementById('ai-result')?.classList.add('hidden');
  document.getElementById('ai-placeholder')?.classList.remove('hidden');
}
