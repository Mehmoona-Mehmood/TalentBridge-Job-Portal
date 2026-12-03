const API_URL = 'https://www.arbeitnow.com/api/job-board-api';

// The API response was inspected before implementation. It contains data[], links and meta.
// Job fields used here: slug, company_name, title, description, remote, url, tags, job_types, location, created_at.
export async function fetchJobs(page = 1) {
  const response = await fetch(`${API_URL}?page=${page}`);
  if (!response.ok) throw new Error(`Job service returned ${response.status}. Please try again.`);
  const payload = await response.json();
  if (!Array.isArray(payload.data)) throw new Error('The job service returned an unexpected response.');
  return { jobs: payload.data, links: payload.links || {}, meta: payload.meta || {} };
}

export const demoJobs = [
  { slug: 'demo-frontend', title: 'Frontend Developer', company_name: 'Northstar Studio', location: 'Remote', remote: true, tags: ['React', 'JavaScript', 'CSS'], job_types: ['Full Time'], description: '<p>Build accessible, responsive user experiences with a collaborative product team.</p>', url: 'https://www.arbeitnow.com', created_at: 1764500000, isDemo: true },
  { slug: 'demo-product', title: 'Product Design Intern', company_name: 'Pixel & Co.', location: 'Berlin', remote: false, tags: ['Figma', 'UI/UX', 'Prototyping'], job_types: ['Internship'], description: '<p>Support discovery, wireframing and polished product design across a growing platform.</p>', url: 'https://www.arbeitnow.com', created_at: 1764400000, isDemo: true },
  { slug: 'demo-analyst', title: 'Junior Data Analyst', company_name: 'BrightPath', location: 'Munich', remote: false, tags: ['SQL', 'Excel', 'Analytics'], job_types: ['Full Time'], description: '<p>Turn data into clear insights and help teams make informed decisions.</p>', url: 'https://www.arbeitnow.com', created_at: 1764300000, isDemo: true }
];
