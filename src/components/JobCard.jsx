
import { MapPin, BriefcaseBusiness, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useJobs } from '../context/JobContext';

function JobCard({ job }) {
  const { savedJobs, toggleSaveJob } = useJobs();

  const isSaved = savedJobs.some(
    (item) => item.id === job.id
  );

  // Convert HTML job descriptions into readable text
  const getPlainText = (html) => {
    const document = new DOMParser().parseFromString(
      html || '',
      'text/html'
    );

    return (document.body.textContent || '')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const description = getPlainText(job.description);

  return (
    <div className="job-card">
      <div className="job-card-top">
        <div className="company-icon">
          {job.company.charAt(0)}
        </div>

        <button
          className="bookmark-btn"
          onClick={() => toggleSaveJob(job)}
          aria-label={isSaved ? 'Remove saved job' : 'Save job'}
          title={isSaved ? 'Remove saved job' : 'Save job'}
        >
          <Bookmark
            size={20}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <h3>{job.title}</h3>

      <p className="company-name">{job.company}</p>

      <div className="job-info">
        <span>
          <MapPin size={15} />
          {job.location}
        </span>

        <span>
          <BriefcaseBusiness size={15} />
          {job.type}
        </span>
      </div>

      <p
        className="job-description"
        style={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
        }}
        >
        {description}
      </p>

      <div className="job-tags">
        {job.tags.slice(0, 4).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <div className="job-card-bottom">
        <strong>{job.salary}</strong>
        <Link to={`/jobs/${job.id}`}>
          View Details →
        </Link>
      </div>
    </div>
  );
}

export default JobCard;
