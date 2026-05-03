/**
 * EnglishGrade Pro — localStorage Service
 * Barcha ma'lumotlar shu modul orqali saqlanadi va o'qiladi.
 */

// Storage keys
const KEYS = {
  STUDENTS:    'egp_students',
  ASSIGNMENTS: 'egp_assignments',
  GRADES:      'egp_grades',
};

/** Generik o'qish */
function getAll(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/** Generik saqlash */
function saveAll(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Storage save error:', e);
    return false;
  }
}

/** Unikal ID generatsiya */
function generateId() {
  return Date.now() + Math.floor(Math.random() * 10000);
}

// ─── STUDENTS ─────────────────────────────────────────────────────────────────

export const StudentService = {
  getAll() {
    return getAll(KEYS.STUDENTS);
  },

  getById(id) {
    return this.getAll().find(s => s.id === id) || null;
  },

  create(data) {
    const students = this.getAll();
    const student = {
      id:        generateId(),
      fname:     data.fname.trim(),
      lname:     data.lname.trim(),
      cls:       data.cls.trim(),
      level:     data.level,
      avg:       0,
      totalGrades: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    students.push(student);
    saveAll(KEYS.STUDENTS, students);
    return student;
  },

  update(id, data) {
    const students = this.getAll();
    const idx = students.findIndex(s => s.id === id);
    if (idx === -1) return null;
    students[idx] = { ...students[idx], ...data };
    saveAll(KEYS.STUDENTS, students);
    return students[idx];
  },

  delete(id) {
    const students = this.getAll().filter(s => s.id !== id);
    saveAll(KEYS.STUDENTS, students);
    // Also remove related grades
    const grades = GradeService.getAll().filter(g => g.studentId !== id);
    saveAll(KEYS.GRADES, grades);
    return true;
  },

  /** O'quvchining o'rtacha ballini yangilash */
  recalcAvg(id) {
    const grades = GradeService.getByStudent(id);
    if (!grades.length) {
      this.update(id, { avg: 0, totalGrades: 0 });
      return 0;
    }
    const avg = Math.round(grades.reduce((sum, g) => sum + g.pct, 0) / grades.length);
    this.update(id, { avg, totalGrades: grades.length });
    return avg;
  },
};

// ─── ASSIGNMENTS ───────────────────────────────────────────────────────────────

export const AssignmentService = {
  getAll() {
    return getAll(KEYS.ASSIGNMENTS);
  },

  getById(id) {
    return this.getAll().find(a => a.id === id) || null;
  },

  create(data) {
    const assignments = this.getAll();
    const assignment = {
      id:        generateId(),
      name:      data.name.trim(),
      type:      data.type,
      cls:       data.cls.trim(),
      due:       data.due,
      desc:      (data.desc || '').trim(),
      createdAt: new Date().toISOString().split('T')[0],
    };
    assignments.push(assignment);
    saveAll(KEYS.ASSIGNMENTS, assignments);
    return assignment;
  },

  update(id, data) {
    const assignments = this.getAll();
    const idx = assignments.findIndex(a => a.id === id);
    if (idx === -1) return null;
    assignments[idx] = { ...assignments[idx], ...data };
    saveAll(KEYS.ASSIGNMENTS, assignments);
    return assignments[idx];
  },

  delete(id) {
    const assignments = this.getAll().filter(a => a.id !== id);
    saveAll(KEYS.ASSIGNMENTS, assignments);
    // Also remove related grades
    const grades = GradeService.getAll().filter(g => g.assignmentId !== id);
    saveAll(KEYS.GRADES, grades);
    return true;
  },

  /** Baholangan/umumiy son */
  getGradedCount(id) {
    return GradeService.getAll().filter(g => g.assignmentId === id).length;
  },
};

// ─── GRADES ────────────────────────────────────────────────────────────────────

export const GradeService = {
  getAll() {
    return getAll(KEYS.GRADES);
  },

  getByStudent(studentId) {
    return this.getAll().filter(g => g.studentId === studentId);
  },

  getByAssignment(assignmentId) {
    return this.getAll().filter(g => g.assignmentId === assignmentId);
  },

  getByStudentAndAssignment(studentId, assignmentId) {
    return this.getAll().find(
      g => g.studentId === studentId && g.assignmentId === assignmentId
    ) || null;
  },

  create(data) {
    const grades = this.getAll();
    const grade = {
      id:           generateId(),
      studentId:    data.studentId,
      assignmentId: data.assignmentId,
      scores:       data.scores,        // [g, v, m, r, t] - 5 mezon
      total:        data.total,
      pct:          data.pct,
      comment:      (data.comment || '').trim(),
      aiFeedback:   (data.aiFeedback || '').trim(),
      date:         new Date().toISOString().split('T')[0],
    };
    grades.push(grade);
    saveAll(KEYS.GRADES, grades);
    // O'rtachani yangilash
    StudentService.recalcAvg(data.studentId);
    return grade;
  },

  update(id, data) {
    const grades = this.getAll();
    const idx = grades.findIndex(g => g.id === id);
    if (idx === -1) return null;
    grades[idx] = { ...grades[idx], ...data };
    saveAll(KEYS.GRADES, grades);
    StudentService.recalcAvg(grades[idx].studentId);
    return grades[idx];
  },

  delete(id) {
    const grade = this.getAll().find(g => g.id === id);
    const grades = this.getAll().filter(g => g.id !== id);
    saveAll(KEYS.GRADES, grades);
    if (grade) StudentService.recalcAvg(grade.studentId);
    return true;
  },
};

// ─── STATS ─────────────────────────────────────────────────────────────────────

export const StatsService = {
  /** Dashboard uchun umumiy ko'rsatkichlar */
  getDashboardStats() {
    const students    = StudentService.getAll();
    const assignments = AssignmentService.getAll();
    const grades      = GradeService.getAll();

    const totalGrades = grades.length;
    const avgPct = totalGrades
      ? Math.round(grades.reduce((s, g) => s + g.pct, 0) / totalGrades)
      : 0;

    return {
      totalStudents:    students.length,
      totalAssignments: assignments.length,
      totalGrades,
      avgPct,
    };
  },

  /** Ko'nikmalar bo'yicha o'rtacha (5 mezon) */
  getSkillsAvg() {
    const grades = GradeService.getAll();
    if (!grades.length) return [0, 0, 0, 0, 0];
    const sums = [0, 0, 0, 0, 0];
    grades.forEach(g => g.scores.forEach((s, i) => sums[i] += s));
    return sums.map(s => +(s / grades.length).toFixed(2));
  },

  /** Holat taqsimoti: a'lo / yaxshi / qoniqarli */
  getGradeDistribution() {
    const grades = GradeService.getAll();
    const total  = grades.length;
    if (!total) return { excellent: 0, good: 0, satisfactory: 0 };
    const excellent    = grades.filter(g => g.pct >= 80).length;
    const good         = grades.filter(g => g.pct >= 60 && g.pct < 80).length;
    const satisfactory = grades.filter(g => g.pct < 60).length;
    return {
      excellent:    Math.round((excellent / total) * 100),
      good:         Math.round((good / total) * 100),
      satisfactory: Math.round((satisfactory / total) * 100),
    };
  },
};
