/**
 * EnglishGrade Pro — Validation utilities
 */

export function validateStudent(data) {
  const errors = {};
  if (!data.fname?.trim())          errors.fname = 'Ism kiritilmagan';
  else if (data.fname.length > 50)  errors.fname = 'Ism juda uzun (maks. 50)';
  if (!data.lname?.trim())          errors.lname = 'Familiya kiritilmagan';
  else if (data.lname.length > 50)  errors.lname = 'Familiya juda uzun (maks. 50)';
  if (!data.cls?.trim())            errors.cls   = 'Sinf/guruh kiritilmagan';
  if (!data.level)                  errors.level = 'Daraja tanlanmagan';
  return errors;
}

export function validateAssignment(data) {
  const errors = {};
  if (!data.name?.trim())  errors.name = 'Topshiriq nomi kiritilmagan';
  if (!data.type)          errors.type = 'Tur tanlanmagan';
  if (!data.cls?.trim())   errors.cls  = 'Guruh/sinf kiritilmagan';
  if (!data.due)           errors.due  = 'Muddat kiritilmagan';
  return errors;
}

/** XSS himoya */
export function sanitize(str) {
  if (!str) return '';
  return String(str).replace(/<[^>]*>/g, '');
}

/** Ob'ektni sanitize qilish */
export function sanitizeObj(obj) {
  const result = {};
  for (const [k, v] of Object.entries(obj)) {
    result[k] = typeof v === 'string' ? sanitize(v) : v;
  }
  return result;
}

/**
 * EnglishGrade Pro — Toast notification helper
 */
export function showToast(type, title, message, duration = 3500) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      ${message ? `<div class="toast-msg">${message}</div>` : ''}
    </div>
    <button class="toast-close" aria-label="Yopish">✕</button>
  `;

  toast.querySelector('.toast-close').addEventListener('click', () => removeToast(toast));
  container.appendChild(toast);

  if (type !== 'error' && type !== 'warning') {
    setTimeout(() => removeToast(toast), duration);
  }
}

function removeToast(el) {
  el.classList.add('hiding');
  setTimeout(() => el.remove(), 300);
}

/**
 * Modal helper
 */
export function showModal({ title, body, footer }) {
  const overlay = document.getElementById('modal-overlay');
  const titleEl = document.getElementById('modal-title');
  const bodyEl  = document.getElementById('modal-body');
  const footerEl = document.getElementById('modal-footer');
  if (!overlay) return;
  if (titleEl)  titleEl.textContent = title || '';
  if (bodyEl)   bodyEl.innerHTML    = typeof body === 'string' ? body : '';
  if (footerEl) {
    if (typeof footer === 'string') footerEl.innerHTML = footer;
    else footerEl.innerHTML = '';
  }
  overlay.classList.remove('hidden');
}

export function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (overlay) overlay.classList.add('hidden');
}

/**
 * showConfirm — destructive action confirmation dialog
 */
export function showConfirm({ title, message, confirmLabel = "O'chirish", onConfirm }) {
  showModal({
    title,
    body: `<p style="color:var(--color-gray-600);line-height:1.6;">${message}</p>`,
    footer: `
      <button class="btn btn-secondary" id="confirm-cancel">Bekor qilish</button>
      <button class="btn btn-danger"    id="confirm-ok">${confirmLabel}</button>
    `,
  });

  setTimeout(() => {
    document.getElementById('confirm-cancel')?.addEventListener('click', closeModal);
    document.getElementById('confirm-ok')?.addEventListener('click', () => {
      closeModal();
      onConfirm?.();
    });
  }, 0);
}

/**
 * Format helpers
 */
export function formatDate(isoStr) {
  if (!isoStr) return '—';
  const d = new Date(isoStr);
  return d.toLocaleDateString('uz-UZ', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

export function getStatusBadge(pct) {
  if (pct >= 80) return `<span class="badge badge-success">A'lo</span>`;
  if (pct >= 60) return `<span class="badge badge-warning">Yaxshi</span>`;
  return `<span class="badge badge-danger">Qoniqarli</span>`;
}

export function getLevelBadge(level) {
  return `<span class="badge badge-info">${level}</span>`;
}

/** O'quvchi initsiallarini olish */
export function getInitials(fname, lname) {
  return `${(fname?.[0] || '').toUpperCase()}${(lname?.[0] || '').toUpperCase()}`;
}
