import { useNavigate } from 'react-router-dom';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import sampleJobs from '../data/sampleJobs';
import JobCard from '../components/JobCard';

function Home() {
  const navigate = useNavigate();

  return (
    <main className="home">

    <section className="hero">

        <div className="hero-content">
          <span className="hero-tag">
            YOUR CAREER STARTS HERE
          </span>

          <h1>
            Find Your <span>Dream Job.</span>
            <br />
            Build Your Future.
          </h1>

          <p>
            Discover opportunities that match your skills,
            passion and ambitions. Your next career move
            starts with JOBIFY.
          </p>

          <div className="hero-search">
            <div className="search-field">
              <Search size={20} />
              <input
                type="text"
                placeholder="Job title or keyword"
              />
            </div>

            <div className="search-field">
              <MapPin size={20} />
              <input
                type="text"
                placeholder="Location"
              />
            </div>

            <button onClick={() => navigate('/jobs')}>
              Search Jobs
            </button>
          </div>

          <div className="hero-bottom">
            <button
              className="explore-btn"
              onClick={() => navigate('/jobs')}
            >
              Explore Opportunities
              <ArrowRight size={18} />
            </button>

            <span>Find the right opportunity for you.</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle">
            <div className="hero-card">
              <span>YOUR NEXT CHAPTER</span>
              <h2>Make Your<br />Move.</h2>
              <div className="hero-card-line"></div>
              <p>Discover. Apply. Grow.</p>
            </div>
          </div>
        </div>

      </section>

      <section className="hero-stats">
        <div>
          <h2>01</h2>
          <p>Discover Opportunities</p>
        </div>

        <div>
          <h2>02</h2>
          <p>Find Your Match</p>
        </div>

        <div>
          <h2>03</h2>
          <p>Build Your Future</p>
        </div>
      </section>
      
      <section className="featured-jobs">

        <div className="featured-heading">
            <div>
            <span>CAREER OPPORTUNITIES</span>
            <h2>Featured Jobs</h2>
            <p>Explore opportunities waiting for you.</p>
            </div>

            <button onClick={() => navigate('/jobs')}>
            View All Jobs →
            </button>
        </div>

        <div className="featured-grid">
            {sampleJobs.map((job) => (
            <JobCard key={job.id} job={job} />
            ))}
        </div>
            

        </section>


    </main>
  );
}

export default Home;
