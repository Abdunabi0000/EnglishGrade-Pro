/**
 * EnglishGrade Pro — Dashboard Page
 */
import { StatsService, StudentService, GradeService } from '../services/storage.js';
import { formatDate, getStatusBadge, getInitials } from '../utils/helpers.js';

export function renderDashboardPage(container) {
  const stats   = StatsService.getDashboardStats();
  const skills  = StatsService.getSkillsAvg();
  const dist    = StatsService.getGradeDistribution();
  const recentGrades = GradeService.getAll()
    .sort((a, b) => b.id - a.id)
    .slice(0, 4);
  const students    = StudentService.getAll();
  const skillLabels = ['Grammatika', 'Lug\'at', 'Mazmun', 'Ravonlik', 'Vazifa'];

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1>Dashboard</h1>
        <p>Umumiy ko'rsatkichlar va so'nggi faoliyat</p>
      </div>
      <div class="page-header-actions">
        <a href="#grading" class="btn btn-primary">⭐ Yangi baholash</a>
      </div>
    </div>

    <!-- Stats grid -->
    <div class="stats-grid">
      <div class="card stat-card primary">
        <div class="stat-icon">👨‍🎓</div>
        <div class="stat-value">${stats.totalStudents}</div>
        <div class="stat-label">Jami o'quvchilar</div>
      </div>
      <div class="card stat-card success">
        <div class="stat-icon">📝</div>
        <div class="stat-value">${stats.totalAssignments}</div>
        <div class="stat-label">Topshiriqlar</div>
      </div>
      <div class="card stat-card warning">
        <div class="stat-icon">✅</div>
        <div class="stat-value">${stats.totalGrades}</div>
        <div class="stat-label">Baholangan ishlar</div>
      </div>
      <div class="card stat-card info">
        <div class="stat-icon">📊</div>
        <div class="stat-value">${stats.avgPct}%</div>
        <div class="stat-label">O'rtacha ball</div>
      </div>
    </div>

    <!-- Content grid -->
    <div class="content-grid">
      <!-- Recent grades -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">So'nggi baholashlar</span>
          <a href="#reports" class="btn btn-ghost btn-sm">Barchasi →</a>
        </div>
        <div class="card-body" style="padding:0;">
          ${recentGrades.length ? recentGrades.map(g => {
            const student = students.find(s => s.id === g.studentId);
            const name = student ? `${student.fname} ${student.lname}` : '—';
            return `
              <div style="display:flex;align-items:center;gap:var(--space-3);padding:var(--space-3) var(--space-5);border-bottom:var(--border);">
                <div class="avatar avatar-sm">${getInitials(student?.fname, student?.lname)}</div>
                <div style="flex:1;">
                  <div style="font-weight:var(--font-weight-medium);font-size:var(--font-size-sm);">${name}</div>
                  <div style="font-size:var(--font-size-xs);color:var(--color-gray-400);">${formatDate(g.date)}</div>
                </div>
                <div style="text-align:right;">
                  <div style="font-weight:var(--font-weight-bold);color:var(--color-gray-800);">${g.total}/20</div>
                  ${getStatusBadge(g.pct)}
                </div>
              </div>
            `;
          }).join('') : `
            <div class="empty-state" style="padding:var(--space-8);">
              <div class="empty-state-icon">📋</div>
              <h3>Hali baholash yo'q</h3>
            </div>
          `}
        </div>
      </div>

      <!-- Skills analysis -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">Ko'nikmalar tahlili</span>
          <span style="font-size:var(--font-size-xs);color:var(--color-gray-400);">maks. 4 ball</span>
        </div>
        <div class="card-body">
          ${skillLabels.map((label, i) => {
            const val  = skills[i];
            const pct  = Math.round((val / 4) * 100);
            return `
              <div style="margin-bottom:var(--space-4);">
                <div style="display:flex;justify-content:space-between;margin-bottom:var(--space-2);">
                  <span style="font-size:var(--font-size-sm);font-weight:var(--font-weight-medium);">${label}</span>
                  <span style="font-size:var(--font-size-sm);color:var(--color-gray-500);">${val}/4</span>
                </div>
                <div class="progress">
                  <div class="progress-bar" style="width:${pct}%;"></div>
                </div>
              </div>
            `;
          }).join('')}

          <!-- Grade distribution -->
          <div style="margin-top:var(--space-5);padding-top:var(--space-4);border-top:var(--border);">
            <div style="font-size:var(--font-size-sm);font-weight:var(--font-weight-semi);margin-bottom:var(--space-3);">Baholar taqsimoti</div>
            <div style="display:flex;gap:var(--space-2);">
              <div style="flex:${dist.excellent};background:var(--color-success-bg);border-radius:var(--radius-sm);padding:var(--space-2);text-align:center;font-size:var(--font-size-xs);color:var(--color-success);font-weight:var(--font-weight-semi);">
                A'lo ${dist.excellent}%
              </div>
              <div style="flex:${dist.good};background:var(--color-warning-bg);border-radius:var(--radius-sm);padding:var(--space-2);text-align:center;font-size:var(--font-size-xs);color:var(--color-warning);font-weight:var(--font-weight-semi);">
                Yaxshi ${dist.good}%
              </div>
              <div style="flex:${dist.satisfactory || 1};background:var(--color-danger-bg);border-radius:var(--radius-sm);padding:var(--space-2);text-align:center;font-size:var(--font-size-xs);color:var(--color-danger);font-weight:var(--font-weight-semi);">
                Qoniqarli ${dist.satisfactory}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Handle SPA link clicks inside dashboard
  container.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const hash = a.getAttribute('href');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
      history.pushState(null, '', hash);
      window.dispatchEvent(new Event('navigate'));
    });
  });
}
