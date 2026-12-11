
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import DOMPurify from 'dompurify';
import { MapPin, BriefcaseBusiness, ArrowLeft } from 'lucide-react';
import { fetchJobs } from '../services/jobApi';
import sampleJobs from '../data/sampleJobs';

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadJob = async () => {
      try {
        const jobs = await fetchJobs();

        const selectedJob = jobs.find(
          (item) => String(item.id) === id
        );

        if (selectedJob) {
          setJob(selectedJob);
        } else {
          const sampleJob = sampleJobs.find(
            (item) => String(item.id) === id
          );

          setJob(sampleJob || null);
        }
      } catch (err) {
        console.error('Failed to fetch job details:', err);

        const sampleJob = sampleJobs.find(
          (item) => String(item.id) === id
        );

        setJob(sampleJob || null);

        if (!sampleJob) {
          setError('Unable to load this job. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [id]);

  if (loading) {
    return (
      <main className="job-details">
        <h2>Loading job details...</h2>
      </main>
    );
  }

  if (!job) {
    return (
      <main className="job-details">
        <h2>{error || 'Job not found!'}</h2>
        <Link to="/jobs">Back to Jobs</Link>
      </main>
    );
  }

  const safeDescription = DOMPurify.sanitize(
    job.description || '<p>No description available.</p>'
  );

  return (
    <main className="job-details">

      <Link to="/jobs" className="back-link">
        <ArrowLeft size={18} />
        Back to Jobs
      </Link>

      <section className="job-details-card">

        <div className="company-icon">
          {job.company.charAt(0)}
        </div>

        <h1>{job.title}</h1>
        <h3>{job.company}</h3>

        <div className="job-info">
          <span>
            <MapPin size={16} />
            {job.location}
          </span>

          <span>
            <BriefcaseBusiness size={16} />
            {job.type}
          </span>
        </div>

        <h2>Job Description</h2>

        <div
          className="job-full-description"
          dangerouslySetInnerHTML={{
            __html: safeDescription
          }}
        />

        <h2>Required Skills</h2>

        <div className="job-tags">
          {job.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <h2>Salary</h2>
        <p>{job.salary}</p>

        <p className="job-posted">
          Posted {job.posted}
        </p>

        <div className="job-details-actions">
          <Link to={`/apply/${job.id}`} className="apply-btn">
            Apply Now →
          </Link>

          {job.url && job.url !== '#' && (
            <a
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className="original-job-link"
            >
              View Original Posting ↗
            </a>
          )}
        </div>

        {job.source && (
          <p className="job-source">
            Job listing provided by {job.source}.
          </p>
        )}

      </section>

    </main>
  );
}

export default JobDetails;
