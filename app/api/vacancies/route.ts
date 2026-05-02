import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { Job } from '../../../types/job';

const vacanciesFile = path.join(process.cwd(), 'data', 'vacancies.json');

async function readVacancies(): Promise<Job[]> {
  try {
    const content = await fs.readFile(vacanciesFile, 'utf-8');
    return JSON.parse(content) as Job[];
  } catch (error) {
    return [];
  }
}

async function writeVacancies(vacancies: Job[]) {
  await fs.writeFile(vacanciesFile, JSON.stringify(vacancies, null, 2), 'utf-8');
}

export async function GET() {
  const vacancies = await readVacancies();
  return NextResponse.json(vacancies);
}

export async function POST(request: Request) {
  const body = await request.json();

  const requiredFields = ['slug', 'title', 'department', 'location', 'type', 'description', 'responsibilities', 'requirements'];

  for (const field of requiredFields) {
    if (!body[field]) {
      return NextResponse.json({ error: `Missing field: ${field}` }, { status: 400 });
    }
  }

  const vacancies = await readVacancies();

  if (vacancies.some((j) => j.slug === body.slug)) {
    return NextResponse.json({ error: 'A vacancy with this slug already exists' }, { status: 400 });
  }

  const newJob: Job = {
    slug: body.slug,
    title: body.title,
    department: body.department,
    location: body.location,
    type: body.type,
    description: body.description,
    responsibilities: body.responsibilities,
    requirements: body.requirements,
  };

  vacancies.push(newJob);
  await writeVacancies(vacancies);

  return NextResponse.json(newJob, { status: 201 });
}

export async function PUT(request: Request) {
  const body = await request.json();

  const requiredFields = ['slug', 'title', 'department', 'location', 'type', 'description', 'responsibilities', 'requirements'];

  for (const field of requiredFields) {
    if (!body[field]) {
      return NextResponse.json({ error: `Missing field: ${field}` }, { status: 400 });
    }
  }

  const vacancies = await readVacancies();
  const index = vacancies.findIndex((j) => j.slug === body.slug);

  if (index === -1) {
    return NextResponse.json({ error: 'Vacancy not found' }, { status: 404 });
  }

  vacancies[index] = {
    slug: body.slug,
    title: body.title,
    department: body.department,
    location: body.location,
    type: body.type,
    description: body.description,
    responsibilities: body.responsibilities,
    requirements: body.requirements,
  };

  await writeVacancies(vacancies);

  return NextResponse.json(vacancies[index]);
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');

  if (!slug) {
    return NextResponse.json({ error: 'Missing slug parameter' }, { status: 400 });
  }

  const vacancies = await readVacancies();
  const filteredVacancies = vacancies.filter((j) => j.slug !== slug);

  if (filteredVacancies.length === vacancies.length) {
    return NextResponse.json({ error: 'Vacancy not found' }, { status: 404 });
  }

  await writeVacancies(filteredVacancies);

  return NextResponse.json({ success: true });
}
