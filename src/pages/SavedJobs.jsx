
import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useJobs } from '../context/JobContext';
import JobCard from '../components/JobCard';

function SavedJobs() {
  const { savedJobs } = useJobs();

  return (
    <main className="saved-page">

      <section className="saved-header">
        <span>YOUR CAREER SHORTLIST</span>
        <h1>Saved <span>Jobs.</span></h1>
        <p>Keep track of the opportunities you love.</p>
      </section>

      <section className="saved-content">

        <div className="saved-heading">
          <h2>
            <Bookmark size={22} />
            Your Bookmarks
          </h2>

          <p>{savedJobs.length} jobs saved</p>
        </div>

        {savedJobs.length > 0 ? (
          <div className="featured-grid">
            {savedJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="empty-saved">
            <Bookmark size={45} />
            <h3>No saved jobs yet</h3>
            <p>Bookmark jobs you're interested in and find them here.</p>
            <Link to="/jobs">Explore Jobs →</Link>
          </div>
        )}

      </section>

    </main>
  );
}

export default SavedJobs;
