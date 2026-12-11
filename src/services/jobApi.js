
import axios from 'axios';

const API_URL = 'https://remotive.com/api/remote-jobs';

export const fetchJobs = async () => {
  const response = await axios.get(API_URL, {
    params: {
      limit: 50
    },
    timeout: 15000
  });

  const jobs = response.data.jobs || [];

  return jobs.map((job) => ({
    id: job.id,
    title: job.title || 'Untitled Position',
    company: job.company_name || 'Unknown Company',
    location: job.candidate_required_location || 'Remote',
    category: job.category || 'Other',
    type: (job.job_type || 'Not specified')
      .replaceAll('_', ' ')
      .replace(/\b\w/g, (letter) => letter.toUpperCase()),
    salary: job.salary || 'Not disclosed',
    description: job.description || 'No description available.',
    tags: Array.isArray(job.tags) ? job.tags : [],
    posted: job.publication_date || '',
    url: job.url || '',
    source: 'Remotive'
  }));
};
