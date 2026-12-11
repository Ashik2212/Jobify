
import { Link } from 'react-router-dom';
import { Bookmark, FileText, Search } from 'lucide-react';
import { useJobs } from '../context/JobContext';

function Dashboard() {
  const { savedJobs } = useJobs();

  const applications = JSON.parse(
    localStorage.getItem('applications') || '[]'
  );

  return (
    <main className="dashboard-page">

      <section className="dashboard-header">
        <span>YOUR PERSONAL SPACE</span>
        <h1>Welcome to Your <span>Dashboard.</span></h1>
        <p>Manage your job search journey in one place.</p>
      </section>

      <section className="dashboard-content">

        <div className="dashboard-stats">

          <div className="dashboard-card">
            <Bookmark size={28} />
            <h2>{savedJobs.length}</h2>
            <p>Saved Jobs</p>
            <Link to="/saved-jobs">View Saved Jobs →</Link>
          </div>

          <div className="dashboard-card">
            <FileText size={28} />
            <h2>{applications.length}</h2>
            <p>Applications Submitted</p>
            <Link to="/applications">View Applications →</Link>
          </div>

        </div>

        <div className="dashboard-quick">
          <h2>Quick Actions</h2>

          <Link to="/jobs">
            <Search size={19} />
            Explore Jobs
          </Link>

          <Link to="/saved-jobs">
            <Bookmark size={19} />
            Check Saved Jobs
          </Link>

          <Link to="/applications">
            <FileText size={19} />
            Track Applications
          </Link>
        </div>

      </section>

    </main>
  );
}

export default Dashboard;
