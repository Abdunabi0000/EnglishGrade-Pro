/**
 * EnglishGrade Pro — Students Page
 * O'quvchilar moduli: ko'rish, qo'shish, tahrirlash, o'chirish
 */

import { StudentService } from '../services/storage.js';
import {
  showToast, showConfirm, showModal, closeModal,
  validateStudent, sanitizeObj,
  formatDate, getStatusBadge, getLevelBadge, getInitials,
} from '../utils/helpers.js';

const LEVELS = [
  'A1 (Beginner)',
  'A2 (Elementary)',
  'B1 (Pre-Intermediate)',
  'B2 (Intermediate)',
  'C1 (Upper-Intermediate)',
];

// ─── RENDER ────────────────────────────────────────────────────────────────────

export function renderStudentsPage(container) {
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1>O'quvchilar</h1>
        <p>Barcha o'quvchilarni ko'rish, qo'shish va boshqarish</p>
      </div>
      <div class="page-header-actions">
        <button class="btn btn-primary" id="btn-add-student">
          <span>＋</span> Yangi o'quvchi
        </button>
      </div>
    </div>

    <!-- Filter bar -->
    <div class="filter-bar">
      <div class="search-input-wrapper">
        <span class="search-icon">🔍</span>
        <input
          type="text"
          id="student-search"
          class="search-input"
          placeholder="Ism yoki familiya bo'yicha qidiring..."
          aria-label="O'quvchi qidirish"
        />
      </div>
      <select id="filter-level" class="form-control" style="width:auto;min-width:170px;">
        <option value="">Barcha darajalar</option>
        ${LEVELS.map(l => `<option value="${l}">${l}</option>`).join('')}
      </select>
      <select id="filter-status" class="form-control" style="width:auto;min-width:150px;">
        <option value="">Barcha holat</option>
        <option value="excellent">A'lo (80%+)</option>
        <option value="good">Yaxshi (60–79%)</option>
        <option value="satisfactory">Qoniqarli (&lt;60%)</option>
      </select>
      <span class="student-count badge badge-gray" id="student-count"></span>
    </div>

    <!-- Table -->
    <div class="table-wrapper" id="students-table-wrapper">
      <table class="table" id="students-table" aria-label="O'quvchilar ro'yxati">
        <thead>
          <tr>
            <th>#</th>
            <th>O'quvchi</th>
            <th>Sinf/Guruh</th>
            <th>Daraja</th>
            <th>O'rtacha ball</th>
            <th>Holat</th>
            <th>Qo'shilgan sana</th>
            <th>Amallar</th>
          </tr>
        </thead>
        <tbody id="students-tbody"></tbody>
      </table>
    </div>
  `;

  bindEvents(container);
  renderTable();
}

// ─── TABLE RENDER ──────────────────────────────────────────────────────────────

function renderTable(filters = {}) {
  const tbody = document.getElementById('students-tbody');
  const countEl = document.getElementById('student-count');
  if (!tbody) return;

  let students = StudentService.getAll();

  // Filter
  const search = (filters.search || '').toLowerCase();
  const level  = filters.level  || '';
  const status = filters.status || '';

  if (search) {
    students = students.filter(s =>
      `${s.fname} ${s.lname}`.toLowerCase().includes(search) ||
      s.cls.toLowerCase().includes(search)
    );
  }
  if (level) {
    students = students.filter(s => s.level === level);
  }
  if (status) {
    students = students.filter(s => {
      if (status === 'excellent')    return s.avg >= 80;
      if (status === 'good')         return s.avg >= 60 && s.avg < 80;
      if (status === 'satisfactory') return s.avg < 60;
      return true;
    });
  }

  if (countEl) countEl.textContent = `${students.length} ta`;

  if (!students.length) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8">
          <div class="empty-state">
            <div class="empty-state-icon">👨‍🎓</div>
            <h3>${search || level || status ? 'Natija topilmadi' : "Hali o'quvchi qo'shilmagan"}</h3>
            <p>${search || level || status ? 'Filtrni o\'zgartiring' : "Yangi o'quvchi qo'shish uchun tugmani bosing"}</p>
          </div>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = students.map((s, idx) => `
    <tr data-id="${s.id}">
      <td style="color:var(--color-gray-400);font-size:var(--font-size-xs);">${idx + 1}</td>
      <td>
        <div style="display:flex;align-items:center;gap:var(--space-3);">
          <div class="avatar avatar-sm">${getInitials(s.fname, s.lname)}</div>
          <div>
            <div style="font-weight:var(--font-weight-medium);color:var(--color-gray-800);">
              ${s.fname} ${s.lname}
            </div>
            <div style="font-size:var(--font-size-xs);color:var(--color-gray-400);">
              ${s.totalGrades || 0} ta baho
            </div>
          </div>
        </div>
      </td>
      <td>
        <span class="badge badge-gray">${s.cls}</span>
      </td>
      <td>${getLevelBadge(s.level)}</td>
      <td>
        <div style="display:flex;align-items:center;gap:var(--space-3);">
          <div class="progress" style="width:60px;">
            <div class="progress-bar ${getProgressClass(s.avg)}" style="width:${s.avg}%;"></div>
          </div>
          <span style="font-weight:var(--font-weight-semi);min-width:36px;">${s.avg}%</span>
        </div>
      </td>
      <td>${getStatusBadge(s.avg)}</td>
      <td style="color:var(--color-gray-500);">${formatDate(s.createdAt)}</td>
      <td>
        <div style="display:flex;gap:var(--space-2);">
          <button
            class="btn btn-ghost btn-sm btn-icon"
            onclick="editStudent(${s.id})"
            aria-label="Tahrirlash"
            title="Tahrirlash"
          >✏️</button>
          <button
            class="btn btn-ghost btn-sm btn-icon"
            onclick="deleteStudent(${s.id})"
            aria-label="O'chirish"
            title="O'chirish"
          >🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function getProgressClass(avg) {
  if (avg >= 80) return 'success';
  if (avg >= 60) return 'warning';
  return 'danger';
}

// ─── EVENTS ────────────────────────────────────────────────────────────────────

function bindEvents(container) {
  // Add button
  container.querySelector('#btn-add-student')?.addEventListener('click', () => openForm());

  // Search & filters
  let searchTimer;
  container.querySelector('#student-search')?.addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => applyFilters(), 300);
  });
  container.querySelector('#filter-level')?.addEventListener('change', applyFilters);
  container.querySelector('#filter-status')?.addEventListener('change', applyFilters);

  // Modal close
  document.getElementById('modal-close')?.addEventListener('click', closeModal);

  // Global handlers (must be on window for onclick attributes)
  window.editStudent   = editStudent;
  window.deleteStudent = deleteStudent;
}

function applyFilters() {
  renderTable({
    search: document.getElementById('student-search')?.value || '',
    level:  document.getElementById('filter-level')?.value  || '',
    status: document.getElementById('filter-status')?.value || '',
  });
}

// ─── FORM (Add / Edit) ─────────────────────────────────────────────────────────

function openForm(student = null) {
  const isEdit = !!student;
  const title  = isEdit ? "O'quvchini tahrirlash" : "Yangi o'quvchi qo'shish";

  showModal({
    title,
    body: `
      <form id="student-form" novalidate autocomplete="off">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="s-fname">Ism <span class="required">*</span></label>
            <input
              type="text"
              id="s-fname"
              class="form-control"
              placeholder="Masalan: Jasur"
              value="${isEdit ? student.fname : ''}"
              maxlength="50"
            />
            <span class="form-error hidden" id="err-fname"></span>
          </div>
          <div class="form-group">
            <label class="form-label" for="s-lname">Familiya <span class="required">*</span></label>
            <input
              type="text"
              id="s-lname"
              class="form-control"
              placeholder="Masalan: Toshmatov"
              value="${isEdit ? student.lname : ''}"
              maxlength="50"
            />
            <span class="form-error hidden" id="err-lname"></span>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="s-cls">Sinf / Guruh <span class="required">*</span></label>
            <input
              type="text"
              id="s-cls"
              class="form-control"
              placeholder="Masalan: 9-A yoki Guruh-1"
              value="${isEdit ? student.cls : ''}"
              maxlength="30"
            />
            <span class="form-error hidden" id="err-cls"></span>
          </div>
          <div class="form-group">
            <label class="form-label" for="s-level">Daraja <span class="required">*</span></label>
            <select id="s-level" class="form-control">
              <option value="">— Tanlang —</option>
              ${LEVELS.map(l =>
                `<option value="${l}" ${isEdit && student.level === l ? 'selected' : ''}>${l}</option>`
              ).join('')}
            </select>
            <span class="form-error hidden" id="err-level"></span>
          </div>
        </div>
      </form>
    `,
    footer: `
      <button class="btn btn-secondary" id="form-cancel">Bekor qilish</button>
      <button class="btn btn-primary"   id="form-submit">${isEdit ? 'Saqlash' : "Qo'shish"}</button>
    `,
  });

  setTimeout(() => {
    document.getElementById('form-cancel')?.addEventListener('click', closeModal);
    document.getElementById('form-submit')?.addEventListener('click', () => {
      submitForm(isEdit ? student.id : null);
    });
    // Enter key submit
    document.getElementById('student-form')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') submitForm(isEdit ? student.id : null);
    });
    document.getElementById('s-fname')?.focus();
  }, 0);
}

function submitForm(editId = null) {
  // Collect data
  const raw = {
    fname: document.getElementById('s-fname')?.value || '',
    lname: document.getElementById('s-lname')?.value || '',
    cls:   document.getElementById('s-cls')?.value   || '',
    level: document.getElementById('s-level')?.value || '',
  };

  const data = sanitizeObj(raw);
  const errors = validateStudent(data);

  // Clear previous errors
  ['fname', 'lname', 'cls', 'level'].forEach(f => {
    const errEl = document.getElementById(`err-${f}`);
    const inEl  = document.getElementById(`s-${f}`);
    if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
    if (inEl)  inEl.classList.remove('error');
  });

  // Show errors
  if (Object.keys(errors).length) {
    Object.entries(errors).forEach(([f, msg]) => {
      const errEl = document.getElementById(`err-${f}`);
      const inEl  = document.getElementById(`s-${f}`);
      if (errEl) { errEl.textContent = msg; errEl.classList.remove('hidden'); }
      if (inEl)  inEl.classList.add('error');
    });
    return;
  }

  // Save
  if (editId) {
    StudentService.update(editId, data);
    showToast('success', 'Yangilandi', `${data.fname} ${data.lname} ma'lumotlari saqlandi`);
  } else {
    StudentService.create(data);
    showToast('success', "Qo'shildi", `${data.fname} ${data.lname} ro'yxatga qo'shildi`);
  }

  closeModal();
  renderTable();
}

// ─── EDIT / DELETE ─────────────────────────────────────────────────────────────

function editStudent(id) {
  const student = StudentService.getById(id);
  if (!student) return;
  openForm(student);
}

function deleteStudent(id) {
  const student = StudentService.getById(id);
  if (!student) return;
  showConfirm({
    title: "O'quvchini o'chirish",
    message: `<strong>${student.fname} ${student.lname}</strong> o'chiriladi. Bu amal bekor qilib bo'lmaydi va o'quvchiga tegishli barcha baholar ham o'chadi.`,
    confirmLabel: "O'chirish",
    onConfirm: () => {
      StudentService.delete(id);
      showToast('success', "O'chirildi", `${student.fname} ${student.lname} ro'yxatdan o'chirildi`);
      renderTable();
    },
  });
}
