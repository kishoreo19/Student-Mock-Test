import exceljs from 'exceljs';
import fs from 'fs';
import path from 'path';
import { TALLY_QUESTIONS } from './tallySeed';

export const ALL_IT_ROLES = [
  "Software Developer",
  "Full Stack Developer Java",
  "Full Stack Developer Python",
  "Frontend Developer",
  "Backend Developer",
  "Web Developer",
  "Mobile App Developer",
  "Android Developer",
  "iOS Developer",
  "Python Developer",
  "Java Developer",
  ".NET Developer",
  "PHP Developer",
  "React Developer",
  "Node.js Developer",
  "UI/UX Designer",
  "Data Analyst",
  "Data Scientist",
  "Business Analyst",
  "AI/ML Engineer",
  "DevOps Engineer",
  "Cloud Engineer",
  "Cybersecurity Analyst",
  "Network Engineer",
  "System Administrator",
  "Database Administrator",
  "QA Engineer",
  "Software Tester",
  "Automation Tester",
  "Technical Support Engineer",
  "IT Support Executive",
  "IT Project Manager",
  "Product Manager",
  "Scrum Master",
  "Solutions Architect",
  "Blockchain Developer",
  "Game Developer",
  "SEO Specialist",
  "Digital Marketing Specialist",
  "Content Writer",
  "Technical Writer"
];

export const ALL_NON_IT_ROLES = [
  "Tally",
  "HR Executive",
  "HR Manager",
  "Recruiter",
  "Talent Acquisition Executive",
  "Payroll Executive",
  "Accountant",
  "Finance Executive",
  "Financial Analyst",
  "Banking Executive",
  "Insurance Executive",
  "Sales Executive",
  "Sales Manager",
  "Business Development Executive",
  "Business Development Manager",
  "Marketing Executive",
  "Marketing Manager",
  "Digital Marketing Executive",
  "Customer Care Executive",
  "Customer Support Executive",
  "Telecaller",
  "Back Office Executive",
  "Data Entry Operator",
  "Office Administrator",
  "Administrative Executive",
  "Receptionist",
  "Front Office Executive",
  "Operations Executive",
  "Operations Manager",
  "Logistics Executive",
  "Supply Chain Executive",
  "Procurement Executive",
  "Purchase Executive",
  "Store Manager",
  "Warehouse Executive",
  "Inventory Executive",
  "Retail Sales Executive",
  "Store Executive",
  "Relationship Manager",
  "Account Manager",
  "Legal Executive",
  "Legal Assistant",
  "Copywriter",
  "Graphic Designer",
  "Video Editor",
  "Social Media Executive",
  "Social Media Manager",
  "Teacher",
  "Tutor",
  "Trainer",
  "School Coordinator",
  "Healthcare Executive",
  "Medical Representative",
  "Hospital Administrator",
  "Pharmacist",
  "Lab Technician",
  "Civil Engineer",
  "Mechanical Engineer",
  "Electrical Engineer",
  "Production Engineer",
  "Quality Control Executive",
  "Quality Assurance Executive",
  "Manufacturing Executive",
  "Site Engineer",
  "Architect",
  "Interior Designer",
  "Real Estate Executive",
  "Hotel Manager",
  "Chef",
  "Restaurant Manager",
  "Hospitality Executive",
  "Travel Consultant",
  "Customer Relationship Executive"
];

const SHEET_NAME_ALIASES: Record<string, string> = {
  'UIUX Designer': 'UI/UX Designer',
  'AIML Engineer': 'AI/ML Engineer'
};

function cellToString(val: any): string {
  if (val === null || val === undefined) return '';
  if (typeof val === 'string') return val.trim();
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  if (typeof val === 'object') {
    if (Array.isArray(val.richText)) {
      return val.richText.map((part: any) => part.text || '').join('').trim();
    }
    if ('result' in val && val.result !== undefined && val.result !== null) {
      return String(val.result).trim();
    }
    if ('text' in val && typeof val.text === 'string') {
      return val.text.trim();
    }
  }
  return String(val).trim();
}

function resolveRoleName(sheetName: string, titleBanner: string): string {
  if (titleBanner.includes('—')) {
    const fromBanner = titleBanner.split('—')[0].trim();
    if (fromBanner) return fromBanner;
  }
  if (SHEET_NAME_ALIASES[sheetName]) {
    return SHEET_NAME_ALIASES[sheetName];
  }
  const allKnown = [...ALL_IT_ROLES, ...ALL_NON_IT_ROLES];
  const exact = allKnown.find(r => r.toLowerCase() === sheetName.toLowerCase());
  if (exact) return exact;
  const prefixMatch = allKnown.find(r =>
    r.replace(/[\\/?*:[\]]/g, '').substring(0, 31).toLowerCase() === sheetName.toLowerCase()
  );
  return prefixMatch || sheetName.trim();
}

function mapSectionToCategory(rawSection: string, isItRole: boolean): string {
  const lower = rawSection.toLowerCase();
  if (lower.includes('aptitude')) return 'Aptitude';
  if (lower.includes('english') || lower.includes('grammar') || lower.includes('verbal')) {
    return 'English & Grammar';
  }
  return isItRole ? 'Coding & Technical' : 'Professional Knowledge';
}

export async function ensureTallySheetInExcel(): Promise<void> {
  const xlsxPath = path.resolve(__dirname, '..', 'JobSync_113_Roles_4_Sets_Hard_Level.xlsx');
  if (!fs.existsSync(xlsxPath)) return;

  const wb = new exceljs.Workbook();
  await wb.xlsx.readFile(xlsxPath);

  if (wb.getWorksheet('Tally')) {
    return;
  }

  const templateWs = wb.getWorksheet('Accountant') || wb.worksheets[0];
  const sec1Label = cellToString(templateWs?.getRow(4).getCell(2).value) || '1. Aptitude';
  const sec2Label = cellToString(templateWs?.getRow(14).getCell(2).value) || '2. English & Grammar';
  const sec3Label = cellToString(templateWs?.getRow(24).getCell(2).value) || '3. Role-Specific';
  const row14QNum = Number(cellToString(templateWs?.getRow(14).getCell(3).value)) || 11;
  const perSetNumbering = row14QNum === 11;

  const ws = wb.addWorksheet('Tally');

  if (templateWs && templateWs.columns) {
    ws.columns = templateWs.columns.map(col => ({
      width: col.width || 22
    }));
  }

  const titleText = 'Tally — HARD LEVEL — 4 Sets × 30 MCQs (10 Aptitude + 10 English & Grammar + 10 Role-Specific)';
  const row1 = ws.getRow(1);
  row1.getCell(1).value = titleText;
  try {
    ws.mergeCells('A1:I1');
  } catch {}
  if (templateWs) {
    const tCell = templateWs.getRow(1).getCell(1);
    row1.height = templateWs.getRow(1).height;
    row1.getCell(1).style = { ...tCell.style };
  }

  const headers = ['Set', 'Section', 'Q#', 'Question', 'Option A', 'Option B', 'Option C', 'Option D', 'Correct Answer'];
  const row3 = ws.getRow(3);
  if (templateWs) row3.height = templateWs.getRow(3).height;
  headers.forEach((h, idx) => {
    const cell = row3.getCell(idx + 1);
    cell.value = h;
    if (templateWs) {
      cell.style = { ...templateWs.getRow(3).getCell(idx + 1).style };
    }
  });

  let currentRow = 4;
  for (const setNum of [1, 2, 3, 4]) {
    const setQs = TALLY_QUESTIONS.filter(q => q.set_number === setNum);
    setQs.forEach((q, idxInSet) => {
      const r = ws.getRow(currentRow);
      const secLabel =
        q.category === 'Aptitude'
          ? sec1Label
          : q.category === 'English & Grammar'
            ? sec2Label
            : sec3Label;
      const qNumber = perSetNumbering ? idxInSet + 1 : (idxInSet % 10) + 1;

      const vals: (string | number)[] = [
        `Set ${setNum}`,
        secLabel,
        qNumber,
        q.question_text,
        q.option_a,
        q.option_b,
        q.option_c,
        q.option_d,
        q.correct_answer
      ];

      vals.forEach((v, colIdx) => {
        const c = r.getCell(colIdx + 1);
        c.value = v;
        if (templateWs) {
          const templateRowIdx = 4 + idxInSet;
          c.style = { ...templateWs.getRow(templateRowIdx).getCell(colIdx + 1).style };
        }
      });

      if (templateWs) {
        r.height = templateWs.getRow(4 + idxInSet).height;
      }
      currentRow++;
    });
  }

  await wb.xlsx.writeFile(xlsxPath);
  console.log('[ExcelSeed] Added Tally sheet (4 sets × 30 MCQs) to JobSync_113_Roles_4_Sets_Hard_Level.xlsx!');
}

export async function ensureExcelRolesAndQuestionsSeeded(prisma: any): Promise<void> {
  try {
    await ensureTallySheetInExcel();
    // 1. Ensure all IT & Non-IT positions exist and are ACTIVE
    const existingPositions = await prisma.position.findMany();
    const existingNames = new Set(
      existingPositions.map((p: any) => String(p.position_name).toLowerCase())
    );

    for (const role of ALL_IT_ROLES) {
      if (!existingNames.has(role.toLowerCase())) {
        await prisma.position.create({
          data: { position_name: role, department_type: 'IT', status: 'ACTIVE', pass_mark: 15 }
        });
        existingNames.add(role.toLowerCase());
      }
    }

    for (const role of ALL_NON_IT_ROLES) {
      if (!existingNames.has(role.toLowerCase())) {
        await prisma.position.create({
          data: { position_name: role, department_type: 'Non-IT', status: 'ACTIVE', pass_mark: 15 }
        });
        existingNames.add(role.toLowerCase());
      }
    }

    // 2. Clean up any orphaned candidate records that failed before assessment creation
    const allCandidates = await prisma.candidate.findMany({ include: { assessment: true } });
    for (const cand of allCandidates) {
      if (!cand.assessment) {
        await prisma.candidate.delete({ where: { candidate_id: cand.candidate_id } });
      }
    }

    // 3. Check if the 113-role Excel question bank has already been imported
    const existingCount = await prisma.question.count({
      where: { status: 'ACTIVE', type: 'MCQ' }
    });
    if (existingCount >= 13000) {
      return;
    }

    const xlsxPath = path.resolve(__dirname, '..', 'JobSync_113_Roles_4_Sets_Hard_Level.xlsx');
    if (!fs.existsSync(xlsxPath)) {
      console.warn(`[ExcelSeed] Workbook not found at ${xlsxPath}`);
      return;
    }

    console.log('[ExcelSeed] Importing all 113 roles × 4 sets from JobSync_113_Roles_4_Sets_Hard_Level.xlsx...');
    const wb = new exceljs.Workbook();
    await wb.xlsx.readFile(xlsxPath);

    const itSet = new Set(ALL_IT_ROLES.map(r => r.toLowerCase()));
    const questionsToInsert: any[] = [];
    const importedRoles = new Set<string>();

    // Collect existing active role+set combos so we don't duplicate already-seeded roles (e.g. Tally)
    const existingQuestions = await prisma.question.findMany({
      where: { status: 'ACTIVE', type: 'MCQ' }
    });
    const existingRoleSetCounts = new Map<string, number>();
    for (const q of existingQuestions) {
      const key = `${String(q.position).toLowerCase()}::${q.set_number}`;
      existingRoleSetCounts.set(key, (existingRoleSetCounts.get(key) || 0) + 1);
    }

    for (const ws of wb.worksheets) {
      if (ws.rowCount < 10) continue;
      const bannerText = cellToString(ws.getRow(1).getCell(1).value);
      const roleName = resolveRoleName(ws.name, bannerText);
      const isItRole = itSet.has(roleName.toLowerCase());
      const department = isItRole ? 'IT' : 'Non-IT';

      for (let r = 4; r <= ws.rowCount; r++) {
        const row = ws.getRow(r);
        const setStr = cellToString(row.getCell(1).value);
        const sectionStr = cellToString(row.getCell(2).value);
        const questionText = cellToString(row.getCell(4).value);
        const optionA = cellToString(row.getCell(5).value);
        const optionB = cellToString(row.getCell(6).value);
        const optionC = cellToString(row.getCell(7).value);
        const optionD = cellToString(row.getCell(8).value);
        const correctAns = cellToString(row.getCell(9).value).toUpperCase();

        if (!setStr || !questionText || !['A', 'B', 'C', 'D'].includes(correctAns)) {
          continue;
        }

        const setMatch = setStr.match(/\d+/);
        const setNumber = setMatch ? parseInt(setMatch[0], 10) : 1;
        const roleSetKey = `${roleName.toLowerCase()}::${setNumber}`;
        if ((existingRoleSetCounts.get(roleSetKey) || 0) >= 30) {
          continue;
        }

        questionsToInsert.push({
          department,
          position: roleName,
          category: mapSectionToCategory(sectionStr, isItRole),
          difficulty: 'Hard',
          type: 'MCQ',
          question_text: questionText,
          option_a: optionA,
          option_b: optionB,
          option_c: optionC,
          option_d: optionD,
          correct_answer: correctAns,
          explanation: '',
          status: 'ACTIVE',
          set_number: setNumber
        });
        importedRoles.add(roleName);
      }
    }

    // Insert in batches of 2000 for smooth Prisma & LocalDB handling
    const BATCH_SIZE = 2000;
    for (let i = 0; i < questionsToInsert.length; i += BATCH_SIZE) {
      const batch = questionsToInsert.slice(i, i + BATCH_SIZE);
      await prisma.question.createMany({
        data: batch,
        skipDuplicates: true
      });
    }

    console.log(`[ExcelSeed] Successfully imported ${questionsToInsert.length} questions across ${importedRoles.size} roles!`);
  } catch (err) {
    console.error('[ExcelSeed] Failed to import Excel question bank:', err);
  }
}
