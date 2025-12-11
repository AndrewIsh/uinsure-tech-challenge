import { promises as fs } from 'fs';
import { apiFsBasePath } from '@/core/constants';

export async function GET() {
  const file = await fs.readFile(
    process.cwd() + `${apiFsBasePath}/household/household.json`,
    'utf8'
  );
  const data = JSON.parse(file);
  return Response.json(data);
}
