import { getRecentWriting } from './blog';
import { getAllProjects } from './projects';

export async function getHomeContent() {
  const [projects, writing] = await Promise.all([getAllProjects(), getRecentWriting(4)]);
  const selected = projects.filter(({ data }) => data.featured && data.kind !== 'practice');
  return { projects: selected.slice(0, 3), writing };
}
