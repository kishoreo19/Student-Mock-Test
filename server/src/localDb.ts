import fs from 'fs';
import path from 'path';

const DB_FILE = path.resolve(__dirname, '..', '.local-db.json');

const DEFAULT_IT_ROLES = [
  "Software Developer", "Full Stack Developer Java", "Full Stack Developer Python",
  "Frontend Developer", "Backend Developer", "Web Developer", "Mobile App Developer",
  "Android Developer", "iOS Developer", "Python Developer", "Java Developer",
  ".NET Developer", "PHP Developer", "React Developer", "Node.js Developer",
  "UI/UX Designer", "Data Analyst", "Data Scientist", "Business Analyst",
  "AI/ML Engineer", "DevOps Engineer", "Cloud Engineer", "Cybersecurity Analyst",
  "Network Engineer", "System Administrator", "Database Administrator",
  "QA Engineer", "Software Tester", "Automation Tester", "Technical Support Engineer",
  "IT Support Executive", "IT Project Manager", "Product Manager", "Scrum Master",
  "Solutions Architect", "Blockchain Developer", "Game Developer",
  "SEO Specialist", "Digital Marketing Specialist", "Content Writer", "Technical Writer"
];

const DEFAULT_NON_IT_ROLES = [
  "Tally",
  "HR Executive", "HR Manager", "Recruiter", "Talent Acquisition Executive",
  "Payroll Executive", "Accountant", "Finance Executive", "Financial Analyst",
  "Banking Executive", "Insurance Executive", "Sales Executive", "Sales Manager",
  "Business Development Executive", "Business Development Manager",
  "Marketing Executive", "Marketing Manager", "Digital Marketing Executive",
  "Customer Care Executive", "Customer Support Executive", "Telecaller",
  "Back Office Executive", "Data Entry Operator", "Office Administrator",
  "Operations Executive", "Operations Manager", "Logistics Executive",
  "Supply Chain Executive", "Graphic Designer", "Video Editor",
  "Social Media Executive", "Civil Engineer", "Mechanical Engineer", "Electrical Engineer"
];

interface DbSchema {
  counters: Record<string, number>;
  colleges: any[];
  candidates: any[];
  assessments: any[];
  questions: any[];
  candidateAnswers: any[];
  positions: any[];
  systemSettings: any[];
}

const DATE_FIELDS = new Set([
  'created_at', 'updated_at', 'last_login', 'start_time', 'end_time', 'completed_at', 'answered_at'
]);

function reviveDates<T>(obj: T): T {
  if (!obj || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return obj;
  if (Array.isArray(obj)) return obj.map(reviveDates) as unknown as T;
  const copy: any = { ...obj };
  for (const key of Object.keys(copy)) {
    const val = copy[key];
    if (DATE_FIELDS.has(key) && typeof val === 'string') {
      copy[key] = new Date(val);
    } else if (val && typeof val === 'object' && !(val instanceof Date)) {
      copy[key] = reviveDates(val);
    }
  }
  return copy;
}

function createInitialDb(): DbSchema {
  const now = new Date().toISOString();
  let posId = 1;
  const positions = [
    ...DEFAULT_IT_ROLES.map(name => ({
      id: posId++,
      position_name: name,
      department_type: 'IT',
      status: 'ACTIVE',
      pass_mark: 15,
      created_at: now,
      updated_at: now
    })),
    ...DEFAULT_NON_IT_ROLES.map(name => ({
      id: posId++,
      position_name: name,
      department_type: 'Non-IT',
      status: 'ACTIVE',
      pass_mark: 15,
      created_at: now,
      updated_at: now
    }))
  ];

  return {
    counters: {
      college: 1,
      candidate: 1,
      assessment: 1,
      question: 1,
      candidateAnswer: 1,
      position: posId
    },
    colleges: [],
    candidates: [],
    assessments: [],
    questions: [],
    candidateAnswers: [],
    positions,
    systemSettings: [{ id: 1, key: 'TEST_ACTIVE', value: 'true' }]
  };
}

let memoryDb: DbSchema | null = null;

function loadDb(): DbSchema {
  if (memoryDb) return memoryDb;
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      memoryDb = JSON.parse(raw);
      return memoryDb!;
    }
  } catch (err) {
    console.error('[LocalDB] Failed to read .local-db.json, re-initializing:', err);
  }
  const initial = createInitialDb();
  saveDb(initial);
  return initial;
}

function saveDb(db: DbSchema): void {
  memoryDb = db;
  fs.writeFileSync(DB_FILE, JSON.stringify(db), 'utf-8');
}

function nextId(db: DbSchema, key: string): number {
  const current = db.counters[key] || 1;
  db.counters[key] = current + 1;
  return current;
}

function matchesCondition(value: any, cond: any): boolean {
  if (cond === undefined) return true;
  if (cond === null || typeof cond !== 'object' || cond instanceof Date) {
    return value === cond;
  }
  if ('contains' in cond) {
    return String(value ?? '').toLowerCase().includes(String(cond.contains).toLowerCase());
  }
  if ('in' in cond && Array.isArray(cond.in)) {
    return cond.in.includes(value);
  }
  const toComparable = (v: any) => {
    if (v instanceof Date) return v.getTime();
    if (typeof v === 'string' && !Number.isNaN(Date.parse(v)) && (cond.gte instanceof Date || cond.lte instanceof Date || cond.lt instanceof Date)) {
      return new Date(v).getTime();
    }
    return v;
  };
  const compVal = toComparable(value);
  if ('gte' in cond && !(compVal >= toComparable(cond.gte))) return false;
  if ('lte' in cond && !(compVal <= toComparable(cond.lte))) return false;
  if ('lt' in cond && !(compVal < toComparable(cond.lt))) return false;
  if ('gt' in cond && !(compVal > toComparable(cond.gt))) return false;
  return true;
}

function matchesWhere(item: any, where: any, resolveRelation?: (relKey: string, item: any) => any): boolean {
  if (!where) return true;
  for (const key of Object.keys(where)) {
    const cond = where[key];
    if (cond === undefined) continue;
    if (key === 'OR' && Array.isArray(cond)) {
      if (!cond.some(sub => matchesWhere(item, sub, resolveRelation))) return false;
      continue;
    }
    if (key === 'AND' && Array.isArray(cond)) {
      if (!cond.every(sub => matchesWhere(item, sub, resolveRelation))) return false;
      continue;
    }
    if (!(key in item) && resolveRelation && cond && typeof cond === 'object' && !(cond instanceof Date)) {
      const related = resolveRelation(key, item);
      if (!related || !matchesWhere(related, cond)) return false;
      continue;
    }
    if (!matchesCondition(item[key], cond)) return false;
  }
  return true;
}

function applyOrderBy<T>(items: T[], orderBy: any): T[] {
  if (!orderBy) return [...items];
  const rules = Array.isArray(orderBy) ? orderBy : [orderBy];
  return [...items].sort((a: any, b: any) => {
    for (const rule of rules) {
      const field = Object.keys(rule)[0];
      const dir = rule[field] === 'desc' ? -1 : 1;
      const va = a[field] instanceof Date ? a[field].getTime() : a[field];
      const vb = b[field] instanceof Date ? b[field].getTime() : b[field];
      if (va < vb) return -1 * dir;
      if (va > vb) return 1 * dir;
    }
    return 0;
  });
}

function applySelect<T extends Record<string, any>>(item: T, select?: Record<string, boolean>): any {
  if (!select) return item;
  const out: any = {};
  for (const k of Object.keys(select)) {
    if (select[k]) out[k] = item[k];
  }
  return out;
}

function hydrateAssessment(assessment: any, include: any, db: DbSchema): any {
  if (!assessment) return null;
  const out = reviveDates({ ...assessment });
  if (!include) return out;
  if (include.candidate) {
    const cand = db.candidates.find(c => c.candidate_id === out.candidate_id) || null;
    out.candidate = reviveDates(cand);
  }
  if (include.answers) {
    let answers = db.candidateAnswers
      .filter(a => a.assessment_id === out.assessment_id)
      .map(a => {
        const ans = reviveDates({ ...a });
        if (typeof include.answers === 'object' && include.answers.include?.question) {
          ans.question = reviveDates(db.questions.find(q => q.question_id === ans.question_id) || null);
        }
        return ans;
      });
    if (typeof include.answers === 'object' && include.answers.orderBy) {
      answers = applyOrderBy(answers, include.answers.orderBy);
    }
    out.answers = answers;
  }
  return out;
}

function hydrateCandidate(candidate: any, include: any, db: DbSchema): any {
  if (!candidate) return null;
  const out = reviveDates({ ...candidate });
  if (!include) return out;
  if (include.assessment) {
    const rawAss = db.assessments.find(a => a.candidate_id === out.candidate_id) || null;
    const subInclude = typeof include.assessment === 'object' ? include.assessment.include : undefined;
    out.assessment = hydrateAssessment(rawAss, subInclude, db);
  }
  if (include.college) {
    out.college = reviveDates(db.colleges.find(c => c.college_id === out.college_id) || null);
  }
  return out;
}

function hydrateCollege(college: any, include: any, db: DbSchema): any {
  if (!college) return null;
  const out = reviveDates({ ...college });
  if (!include) return out;
  if (include.candidates) {
    const subInclude = typeof include.candidates === 'object' ? include.candidates.include : undefined;
    out.candidates = db.candidates
      .filter(c => c.college_id === out.college_id)
      .map(c => hydrateCandidate(c, subInclude, db));
  }
  if (include.assessments) {
    out.assessments = db.assessments
      .filter(a => a.college_id === out.college_id)
      .map(a => reviveDates({ ...a }));
  }
  return out;
}

export function createLocalPrismaClient() {
  loadDb();
  return {
    systemSetting: {
      async findUnique({ where }: any) {
        const db = loadDb();
        return db.systemSettings.find(s => matchesWhere(s, where)) || null;
      },
      async upsert({ where, update, create }: any) {
        const db = loadDb();
        const idx = db.systemSettings.findIndex(s => matchesWhere(s, where));
        if (idx >= 0) {
          db.systemSettings[idx] = { ...db.systemSettings[idx], ...update };
          saveDb(db);
          return db.systemSettings[idx];
        }
        const created = { id: db.systemSettings.length + 1, ...create };
        db.systemSettings.push(created);
        saveDb(db);
        return created;
      }
    },

    position: {
      async findMany({ where, orderBy }: any = {}) {
        const db = loadDb();
        const filtered = db.positions.filter(p => matchesWhere(p, where)).map(reviveDates);
        return applyOrderBy(filtered, orderBy);
      },
      async findUnique({ where }: any) {
        const db = loadDb();
        const found = db.positions.find(p => matchesWhere(p, where)) || null;
        return reviveDates(found);
      },
      async create({ data }: any) {
        const db = loadDb();
        if (db.positions.some(p => p.position_name.toLowerCase() === String(data.position_name).toLowerCase())) {
          const err: any = new Error('Unique constraint failed on position_name');
          err.code = 'P2002';
          throw err;
        }
        const now = new Date().toISOString();
        const created = {
          id: nextId(db, 'position'),
          status: 'ACTIVE',
          pass_mark: 15,
          ...data,
          created_at: now,
          updated_at: now
        };
        db.positions.push(created);
        saveDb(db);
        return reviveDates(created);
      },
      async update({ where, data }: any) {
        const db = loadDb();
        const idx = db.positions.findIndex(p => matchesWhere(p, where));
        if (idx < 0) throw new Error('Position not found');
        const cleaned = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined));
        db.positions[idx] = { ...db.positions[idx], ...cleaned, updated_at: new Date().toISOString() };
        saveDb(db);
        return reviveDates(db.positions[idx]);
      },
      async delete({ where }: any) {
        const db = loadDb();
        const idx = db.positions.findIndex(p => matchesWhere(p, where));
        if (idx < 0) throw new Error('Position not found');
        const [removed] = db.positions.splice(idx, 1);
        saveDb(db);
        return reviveDates(removed);
      }
    },

    college: {
      async create({ data }: any) {
        const db = loadDb();
        const now = new Date().toISOString();
        const created = {
          id: nextId(db, 'college'),
          status: 'ACTIVE',
          active_batch: 'Batch 1',
          active_date: null,
          ...data,
          created_at: now,
          updated_at: now
        };
        db.colleges.push(created);
        saveDb(db);
        return reviveDates(created);
      },
      async findMany({ where, select, include, orderBy }: any = {}) {
        const db = loadDb();
        let list = db.colleges
          .filter(c => matchesWhere(c, where))
          .map(c => hydrateCollege(c, include, db));
        list = applyOrderBy(list, orderBy);
        return select ? list.map(c => applySelect(c, select)) : list;
      },
      async findUnique({ where, include }: any) {
        const db = loadDb();
        const found = db.colleges.find(c => matchesWhere(c, where)) || null;
        return hydrateCollege(found, include, db);
      },
      async update({ where, data }: any) {
        const db = loadDb();
        const idx = db.colleges.findIndex(c => matchesWhere(c, where));
        if (idx < 0) throw new Error('College not found');
        const cleaned = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined));
        db.colleges[idx] = { ...db.colleges[idx], ...cleaned, updated_at: new Date().toISOString() };
        saveDb(db);
        return reviveDates(db.colleges[idx]);
      },
      async delete({ where }: any) {
        const db = loadDb();
        const idx = db.colleges.findIndex(c => matchesWhere(c, where));
        if (idx < 0) throw new Error('College not found');
        const [removed] = db.colleges.splice(idx, 1);
        saveDb(db);
        return reviveDates(removed);
      }
    },

    candidate: {
      async findFirst({ where, include }: any = {}) {
        const db = loadDb();
        const found = db.candidates.find(c =>
          matchesWhere(reviveDates(c), where, (rel, item) =>
            rel === 'assessment' ? db.assessments.find(a => a.candidate_id === item.candidate_id) : null
          )
        ) || null;
        return hydrateCandidate(found, include, db);
      },
      async findMany({ where, include, orderBy }: any = {}) {
        const db = loadDb();
        const list = db.candidates
          .filter(c =>
            matchesWhere(reviveDates(c), where, (rel, item) =>
              rel === 'assessment' ? db.assessments.find(a => a.candidate_id === item.candidate_id) : null
            )
          )
          .map(c => hydrateCandidate(c, include, db));
        return applyOrderBy(list, orderBy);
      },
      async findUnique({ where, include }: any) {
        const db = loadDb();
        const found = db.candidates.find(c => matchesWhere(c, where)) || null;
        return hydrateCandidate(found, include, db);
      },
      async create({ data, include }: any) {
        const db = loadDb();
        const now = new Date().toISOString();
        const created = {
          id: nextId(db, 'candidate'),
          batch: 'Batch 1',
          verification_status: 'PENDING',
          ...data,
          created_at: now
        };
        db.candidates.push(created);
        saveDb(db);
        return hydrateCandidate(created, include, db);
      },
      async update({ where, data, include }: any) {
        const db = loadDb();
        const idx = db.candidates.findIndex(c => matchesWhere(c, where));
        if (idx < 0) throw new Error('Candidate not found');
        const cleaned = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined));
        db.candidates[idx] = { ...db.candidates[idx], ...cleaned };
        saveDb(db);
        return hydrateCandidate(db.candidates[idx], include, db);
      },
      async delete({ where }: any) {
        const db = loadDb();
        const idx = db.candidates.findIndex(c => matchesWhere(c, where));
        if (idx < 0) throw new Error('Candidate not found');
        const [removed] = db.candidates.splice(idx, 1);
        saveDb(db);
        return reviveDates(removed);
      },
      async deleteMany({ where }: any = {}) {
        const db = loadDb();
        const before = db.candidates.length;
        db.candidates = db.candidates.filter(c => !matchesWhere(c, where));
        saveDb(db);
        return { count: before - db.candidates.length };
      }
    },

    assessment: {
      async count({ where }: any = {}) {
        const db = loadDb();
        return db.assessments.filter(a => matchesWhere(a, where)).length;
      },
      async create({ data }: any) {
        const db = loadDb();
        const created = {
          assessment_id: nextId(db, 'assessment'),
          total_questions: 30,
          correct_answers: 0,
          wrong_answers: 0,
          unanswered: 30,
          score: 0,
          aptitude_score: 0,
          grammar_score: 0,
          coding_score: 0,
          percentage: 0,
          status: 'NOT_STARTED',
          assigned_set: 1,
          ...data,
          start_time: data.start_time instanceof Date ? data.start_time.toISOString() : (data.start_time ?? null)
        };
        db.assessments.push(created);
        saveDb(db);
        return reviveDates(created);
      },
      async findUnique({ where, include }: any) {
        const db = loadDb();
        const found = db.assessments.find(a => matchesWhere(a, where)) || null;
        return hydrateAssessment(found, include, db);
      },
      async update({ where, data }: any) {
        const db = loadDb();
        const idx = db.assessments.findIndex(a => matchesWhere(a, where));
        if (idx < 0) throw new Error('Assessment not found');
        const serialized: any = {};
        for (const [k, v] of Object.entries(data)) {
          if (v !== undefined) {
            serialized[k] = v instanceof Date ? v.toISOString() : v;
          }
        }
        db.assessments[idx] = { ...db.assessments[idx], ...serialized };
        saveDb(db);
        return reviveDates(db.assessments[idx]);
      },
      async delete({ where }: any) {
        const db = loadDb();
        const idx = db.assessments.findIndex(a => matchesWhere(a, where));
        if (idx < 0) throw new Error('Assessment not found');
        const [removed] = db.assessments.splice(idx, 1);
        saveDb(db);
        return reviveDates(removed);
      },
      async deleteMany({ where }: any = {}) {
        const db = loadDb();
        const before = db.assessments.length;
        db.assessments = db.assessments.filter(a => !matchesWhere(a, where));
        saveDb(db);
        return { count: before - db.assessments.length };
      }
    },

    question: {
      async count({ where }: any = {}) {
        const db = loadDb();
        return db.questions.filter(q => matchesWhere(q, where)).length;
      },
      async findMany({ where, orderBy }: any = {}) {
        const db = loadDb();
        const list = db.questions.filter(q => matchesWhere(q, where)).map(reviveDates);
        return applyOrderBy(list, orderBy);
      },
      async create({ data }: any) {
        const db = loadDb();
        const created = {
          question_id: nextId(db, 'question'),
          type: 'MCQ',
          status: 'ACTIVE',
          set_number: 1,
          ...data
        };
        db.questions.push(created);
        saveDb(db);
        return created;
      },
      async updateMany({ where, data }: any) {
        const db = loadDb();
        let count = 0;
        db.questions = db.questions.map(q => {
          if (matchesWhere(q, where)) {
            count++;
            return { ...q, ...data };
          }
          return q;
        });
        saveDb(db);
        return { count };
      },
      async createMany({ data }: any) {
        const db = loadDb();
        for (const row of data) {
          db.questions.push({
            question_id: nextId(db, 'question'),
            type: 'MCQ',
            status: 'ACTIVE',
            set_number: 1,
            ...row
          });
        }
        saveDb(db);
        return { count: data.length };
      },
      async deleteMany({ where }: any = {}) {
        const db = loadDb();
        const before = db.questions.length;
        db.questions = db.questions.filter(q => !matchesWhere(q, where));
        saveDb(db);
        return { count: before - db.questions.length };
      }
    },

    candidateAnswer: {
      async createMany({ data }: any) {
        const db = loadDb();
        const now = new Date().toISOString();
        for (const row of data) {
          db.candidateAnswers.push({
            answer_id: nextId(db, 'candidateAnswer'),
            is_correct: false,
            answered_at: now,
            ...row
          });
        }
        saveDb(db);
        return { count: data.length };
      },
      async deleteMany({ where }: any = {}) {
        const db = loadDb();
        const before = db.candidateAnswers.length;
        db.candidateAnswers = db.candidateAnswers.filter(a =>
          !matchesWhere(a, where, (rel, item) =>
            rel === 'assessment' ? db.assessments.find(as => as.assessment_id === item.assessment_id) : null
          )
        );
        saveDb(db);
        return { count: before - db.candidateAnswers.length };
      }
    },

    async $transaction(operations: Promise<any>[]) {
      const results: any[] = [];
      for (const op of operations) {
        results.push(await op);
      }
      return results;
    },

    async $executeRaw(strings: TemplateStringsArray, ...values: any[]) {
      const sql = strings.join('?');
      if (sql.includes('"CandidateAnswer"')) {
        const [selected_answer, , answer_id, assessment_id] = values;
        const db = loadDb();
        const idx = db.candidateAnswers.findIndex(
          a => a.answer_id === Number(answer_id) && a.assessment_id === Number(assessment_id)
        );
        if (idx < 0) return 0;
        db.candidateAnswers[idx] = {
          ...db.candidateAnswers[idx],
          selected_answer,
          answered_at: new Date().toISOString(),
          is_correct: db.candidateAnswers[idx].correct_answer === selected_answer
        };
        saveDb(db);
        return 1;
      }
      return 0;
    },

    async $disconnect() {}
  };
}
