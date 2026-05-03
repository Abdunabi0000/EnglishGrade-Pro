/**
 * EnglishGrade Pro — Assignments Page (placeholder, to be expanded)
 */
import { AssignmentService } from '../services/storage.js';
import {
  showToast, showConfirm, showModal, closeModal,
  validateAssignment, sanitizeObj, formatDate,
} from '../utils/helpers.js';

const TYPES = ['Writing', 'Speaking', 'Reading', 'Listening', 'Grammar', 'Vocabulary'];

export function renderAssignmentsPage(container) {
  container.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h1>Topshiriqlar</h1>
        <p>Topshiriqlarni yaratish va boshqarish</p>
      </div>
      <div class="page-header-actions">
        <button class="btn btn-primary" id="btn-add-assignment">＋ Yangi topshiriq</button>
      </div>
    </div>

    <div class="filter-bar">
      <div class="search-input-wrapper">
        <span class="search-icon">🔍</span>
        <input type="text" id="assign-search" class="search-input" placeholder="Topshiriq nomini qidiring..." />
      </div>
      <select id="filter-type" class="form-control" style="width:auto;min-width:150px;">
        <option value="">Barcha turlar</option>
        ${TYPES.map(t => `<option value="${t}">${t}</option>`).join('')}
      </select>
      <span class="badge badge-gray" id="assign-count"></span>
    </div>

    <div class="table-wrapper">
      <table class="table" aria-label="Topshiriqlar ro'yxati">
        <thead>
          <tr>
            <th>#</th>
            <th>Topshiriq nomi</th>
            <th>Turi</th>
            <th>Guruh/Sinf</th>
            <th>Muddat</th>
            <th>Baholangan</th>
            <th>Amallar</th>
          </tr>
        </thead>
        <tbody id="assign-tbody"></tbody>
      </table>
    </div>
  `;

  bindEvents(container);
  renderTable();
}

const TYPE_COLORS = {
  Writing:    'primary', Speaking: 'success', Reading: 'info',
  Listening:  'warning', Grammar:  'danger',  Vocabulary: 'gray',
};

function renderTable(filters = {}) {
  const tbody   = document.getElementById('assign-tbody');
  const countEl = document.getElementById('assign-count');
  if (!tbody) return;

  let items = AssignmentService.getAll();
  const search = (filters.search || '').toLowerCase();
  const type   = filters.type || '';

  if (search) items = items.filter(a => a.name.toLowerCase().includes(search) || a.cls.toLowerCase().includes(search));
  if (type)   items = items.filter(a => a.type === type);

  if (countEl) countEl.textContent = `${items.length} ta`;

  if (!items.length) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state">
      <div class="empty-state-icon">📝</div>
      <h3>Hali topshiriq yo'q</h3>
      <p>Yangi topshiriq yaratish uchun tugmani bosing</p>
    </div></td></tr>`;
    return;
  }

  tbody.innerHTML = items.map((a, i) => {
    const graded = AssignmentService.getGradedCount(a.id);
    const color  = TYPE_COLORS[a.type] || 'gray';
    return `
      <tr>
        <td style="color:var(--color-gray-400);font-size:var(--font-size-xs);">${i + 1}</td>
        <td style="font-weight:var(--font-weight-medium);">${a.name}</td>
        <td><span class="badge badge-${color}">${a.type}</span></td>
        <td><span class="badge badge-gray">${a.cls}</span></td>
        <td style="color:var(--color-gray-500);">${formatDate(a.due)}</td>
        <td><span class="badge badge-primary">${graded} ta</span></td>
        <td>
          <div style="display:flex;gap:var(--space-2);">
            <button class="btn btn-ghost btn-sm btn-icon" onclick="editAssignment(${a.id})" title="Tahrirlash">✏️</button>
            <button class="btn btn-ghost btn-sm btn-icon" onclick="deleteAssignment(${a.id})" title="O'chirish">🗑️</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function bindEvents(container) {
  container.querySelector('#btn-add-assignment')?.addEventListener('click', () => openForm());
  let t;
  container.querySelector('#assign-search')?.addEventListener('input', () => { clearTimeout(t); t = setTimeout(applyFilters, 300); });
  container.querySelector('#filter-type')?.addEventListener('change', applyFilters);
  document.getElementById('modal-close')?.addEventListener('click', closeModal);
  window.editAssignment   = editAssignment;
  window.deleteAssignment = deleteAssignment;
}

function applyFilters() {
  renderTable({
    search: document.getElementById('assign-search')?.value || '',
    type:   document.getElementById('filter-type')?.value  || '',
  });
}

function openForm(assignment = null) {
  const isEdit = !!assignment;
  showModal({
    title: isEdit ? 'Topshiriqni tahrirlash' : 'Yangi topshiriq',
    body: `
      <form id="assign-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="a-name">Topshiriq nomi <span class="required">*</span></label>
          <input type="text" id="a-name" class="form-control" placeholder="Masalan: My Daily Routine" value="${isEdit ? assignment.name : ''}" />
          <span class="form-error hidden" id="err-name"></span>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="a-type">Turi <span class="required">*</span></label>
            <select id="a-type" class="form-control">
              <option value="">— Tanlang —</option>
              ${TYPES.map(t => `<option value="${t}" ${isEdit && assignment.type === t ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
            <span class="form-error hidden" id="err-type"></span>
          </div>
          <div class="form-group">
            <label class="form-label" for="a-cls">Guruh/Sinf <span class="required">*</span></label>
            <input type="text" id="a-cls" class="form-control" placeholder="9-A" value="${isEdit ? assignment.cls : ''}" />
            <span class="form-error hidden" id="err-cls"></span>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" for="a-due">Topshirish muddati <span class="required">*</span></label>
          <input type="date" id="a-due" class="form-control" value="${isEdit ? assignment.due : ''}" />
          <span class="form-error hidden" id="err-due"></span>
        </div>
        <div class="form-group">
          <label class="form-label" for="a-desc">Tavsif</label>
          <textarea id="a-desc" class="form-control" placeholder="Batafsil ko'rsatma...">${isEdit ? assignment.desc : ''}</textarea>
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
    document.getElementById('form-submit')?.addEventListener('click', () => submitForm(isEdit ? assignment.id : null));
    document.getElementById('a-name')?.focus();
  }, 0);
}

function submitForm(editId = null) {
  const raw = {
    name: document.getElementById('a-name')?.value || '',
    type: document.getElementById('a-type')?.value || '',
    cls:  document.getElementById('a-cls')?.value  || '',
    due:  document.getElementById('a-due')?.value  || '',
    desc: document.getElementById('a-desc')?.value || '',
  };
  const data   = sanitizeObj(raw);
  const errors = validateAssignment(data);

  ['name', 'type', 'cls', 'due'].forEach(f => {
    const errEl = document.getElementById(`err-${f}`);
    const inEl  = document.getElementById(`a-${f}`);
    if (errEl) { errEl.textContent = ''; errEl.classList.add('hidden'); }
    if (inEl)  inEl.classList.remove('error');
  });

  if (Object.keys(errors).length) {
    Object.entries(errors).forEach(([f, msg]) => {
      const errEl = document.getElementById(`err-${f}`);
      const inEl  = document.getElementById(`a-${f}`);
      if (errEl) { errEl.textContent = msg; errEl.classList.remove('hidden'); }
      if (inEl)  inEl.classList.add('error');
    });
    return;
  }

  if (editId) {
    AssignmentService.update(editId, data);
    showToast('success', 'Yangilandi', `"${data.name}" saqlandi`);
  } else {
    AssignmentService.create(data);
    showToast('success', "Qo'shildi", `"${data.name}" qo'shildi`);
  }
  closeModal();
  renderTable();
}

function editAssignment(id) {
  const a = AssignmentService.getById(id);
  if (a) openForm(a);
}

function deleteAssignment(id) {
  const a = AssignmentService.getById(id);
  if (!a) return;
  showConfirm({
    title: "Topshiriqni o'chirish",
    message: `<strong>"${a.name}"</strong> topshirig'i o'chiriladi. Unga tegishli baholar ham o'chadi.`,
    onConfirm: () => {
      AssignmentService.delete(id);
      showToast('success', "O'chirildi", `"${a.name}" o'chirildi`);
      renderTable();
    },
  });
}
