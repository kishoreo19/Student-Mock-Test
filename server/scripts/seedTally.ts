import prisma from '../src/db';
import { ensureTallySeeded } from '../src/tallySeed';

async function main() {
  console.log('Seeding Tally position (Non-IT) and 4 sets of questions (200 total)...');
  await ensureTallySeeded(prisma);
  console.log('Done! Tally position and all 4 sets of questions are active.');
  await prisma.$disconnect();
}

main();
