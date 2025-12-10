import { promises as fs } from 'fs';
import { apiBasePath } from '@/core/constants';

export async function GET() {
  const file = await fs.readFile(
    process.cwd() + `${apiBasePath}/household/household.json`,
    'utf8'
  );
  const data = JSON.parse(file);
  return Response.json(data);
}
