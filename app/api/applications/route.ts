import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { Application } from '../../../types/application';

const applicationsFile = path.join(process.cwd(), 'data', 'applications.json');

async function readApplications(): Promise<Application[]> {
  try {
    const content = await fs.readFile(applicationsFile, 'utf-8');
    return JSON.parse(content) as Application[];
  } catch (error) {
    return [];
  }
}

async function writeApplications(applications: Application[]) {
  await fs.writeFile(applicationsFile, JSON.stringify(applications, null, 2), 'utf-8');
}

export async function GET() {
  const applications = await readApplications();
  return NextResponse.json(applications);
}

export async function POST(request: Request) {
  const body = await request.json();

  const requiredFields = [
    'jobSlug',
    'jobTitle',
    'firstName',
    'lastName',
    'email',
    'phone',
    'country',
    'linkedin',
    'resumeName',
  ];

  for (const field of requiredFields) {
    if (!body[field]) {
      return NextResponse.json({ error: `Missing field: ${field}` }, { status: 400 });
    }
  }

  const newApplication: Application = {
    id: `${Date.now()}`,
    submittedAt: new Date().toISOString(),
    jobSlug: body.jobSlug,
    jobTitle: body.jobTitle,
    firstName: body.firstName,
    lastName: body.lastName,
    email: body.email,
    phone: body.phone,
    country: body.country,
    linkedin: body.linkedin,
    resumeName: body.resumeName,
    resumeData: body.resumeData,
    message: body.message || '',
  };

  const applications = await readApplications();
  applications.unshift(newApplication);
  await writeApplications(applications);

  return NextResponse.json(newApplication, { status: 201 });
}
