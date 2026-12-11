
import { useState, useEffect } from 'react';
import { Search, MapPin } from 'lucide-react';
import JobCard from '../components/JobCard';
import sampleJobs from '../data/sampleJobs';
import { fetchJobs } from '../services/jobApi';

function Jobs() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [location, setLocation] = useState('');

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setLoading(true);
        setError('');

        const apiJobs = await fetchJobs();

        if (apiJobs.length > 0) {
          setJobs(apiJobs);
        } else {
          setJobs(sampleJobs);
          setError('No live jobs available. Showing sample jobs.');
        }
      } catch (err) {
        console.error('Failed to fetch jobs:', err);

        setJobs(sampleJobs);
        setError('Unable to connect to the jobs API. Showing sample jobs.');
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  const categories = [
    ...new Set(jobs.map((job) => job.category).filter(Boolean))
  ];

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || job.category === category;

    const matchesLocation =
      job.location.toLowerCase().includes(location.toLowerCase());

    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <main className="jobs-page">

      <section className="jobs-header">
        <span>FIND YOUR NEXT OPPORTUNITY</span>
        <h1>Explore <span>Jobs.</span></h1>
        <p>Discover opportunities that match your career goals.</p>
      </section>

      <section className="jobs-filter">

        <div className="filter-input">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search job title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-input">
          <MapPin size={20} />
          <input
            type="text"
            placeholder="Enter location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

      </section>

      <section className="jobs-results">

        <div className="jobs-results-heading">
          <h2>Available Jobs</h2>
          <p>{loading ? 'Loading...' : `${filteredJobs.length} jobs found`}</p>
        </div>

        {loading ? (
          <div className="no-jobs">
            <h3>Loading jobs...</h3>
            <p>Please wait while we find opportunities for you.</p>
          </div>
        ) : (
          <>
            {error && (
              <p className="api-error">{error}</p>
            )}

            {filteredJobs.length > 0 ? (
              <div className="featured-grid">
                {filteredJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="no-jobs">
                <h3>No jobs found!</h3>
                <p>Try changing your search or filters.</p>
              </div>
            )}
          </>
        )}

      </section>

    </main>
  );
}

export default Jobs;
