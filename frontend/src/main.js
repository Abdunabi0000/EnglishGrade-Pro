/**
 * EnglishGrade Pro — Main Entry (Router)
 */
import { renderDashboardPage }   from './pages/dashboard.js';
import { renderStudentsPage }    from './pages/students.js';
import { renderAssignmentsPage } from './pages/assignments.js';
import { renderGradingPage }     from './pages/grading.js';
import { renderReportsPage }     from './pages/reports.js';

// ─── ROUTES ────────────────────────────────────────────────────────────────────

const ROUTES = {
  '#dashboard':   { title: 'Dashboard',      navId: 'nav-dashboard',   render: renderDashboardPage   },
  '#students':    { title: "O'quvchilar",     navId: 'nav-students',    render: renderStudentsPage    },
  '#assignments': { title: 'Topshiriqlar',    navId: 'nav-assignments', render: renderAssignmentsPage },
  '#grading':     { title: 'Baholash',        navId: 'nav-grading',     render: renderGradingPage     },
  '#reports':     { title: 'Hisobotlar',      navId: 'nav-reports',     render: renderReportsPage     },
};

// ─── ROUTER ────────────────────────────────────────────────────────────────────

function navigate() {
  const hash  = location.hash || '#dashboard';
  const route = ROUTES[hash] || ROUTES['#dashboard'];

  // Update page title
  const pageTitleEl = document.getElementById('page-title');
  if (pageTitleEl) pageTitleEl.textContent = route.title;

  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
  const activeNav = document.getElementById(route.navId);
  if (activeNav) activeNav.classList.add('active');

  // Render page
  const content = document.getElementById('page-content');
  if (content) {
    content.style.opacity = '0';
    content.style.transform = 'translateY(8px)';
    requestAnimationFrame(() => {
      route.render(content);
      content.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      content.style.opacity    = '1';
      content.style.transform  = 'translateY(0)';
    });
  }

  // Close mobile sidebar
  document.getElementById('sidebar')?.classList.remove('open');
}

// ─── INIT ──────────────────────────────────────────────────────────────────────

function init() {
  // Loader → App
  setTimeout(() => {
    const loader = document.getElementById('app-loader');
    const app    = document.getElementById('app');
    if (loader) loader.classList.add('hidden');
    if (app)    app.style.display = 'flex';
    navigate();
  }, 800);

  // Hash routing
  window.addEventListener('hashchange', navigate);
  window.addEventListener('navigate',   navigate);

  // Date display
  const dateEl = document.getElementById('current-date');
  if (dateEl) {
    const now = new Date();
    dateEl.textContent = now.toLocaleDateString('uz-UZ', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  // Mobile menu toggle
  document.getElementById('menu-toggle')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('open');
  });

  // Nav links SPA routing
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const href = link.getAttribute('href');
      history.pushState(null, '', href);
      navigate();
    });
  });

  // Modal close button
  document.getElementById('modal-close')?.addEventListener('click', () => {
    document.getElementById('modal-overlay')?.classList.add('hidden');
  });

  // Close modal on overlay click
  document.getElementById('modal-overlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) {
      document.getElementById('modal-overlay')?.classList.add('hidden');
    }
  });
}

init();
