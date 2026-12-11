
import { useState, useEffect } from 'react';
import { FileText } from 'lucide-react';

function MyApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const storedApplications = JSON.parse(
      localStorage.getItem('applications') || '[]'
    );

    setApplications(storedApplications);
  }, []);

  return (
    <main className="applications-page">

      <section className="applications-header">
        <span>YOUR CAREER JOURNEY</span>
        <h1>My <span>Applications.</span></h1>
        <p>Track the jobs you've applied for.</p>
      </section>

      <section className="applications-content">

        <div className="applications-heading">
          <h2>
            <FileText size={22} />
            Application History
          </h2>

          <p>{applications.length} applications</p>
        </div>

        {applications.length > 0 ? (
          <div className="applications-list">

            {applications.map((application) => (
              <div className="application-card" key={application.id}>

                <div>
                  <h3>{application.jobTitle}</h3>
                  <p>{application.company}</p>
                  <small>Applied by: {application.name}</small>
                </div>

                <span className="application-status">
                  {application.status}
                </span>

              </div>
            ))}

          </div>
        ) : (
          <div className="empty-applications">
            <FileText size={45} />
            <h3>No applications yet</h3>
            <p>Your submitted applications will appear here.</p>
          </div>
        )}

      </section>

    </main>
  );
}

export default MyApplications;
