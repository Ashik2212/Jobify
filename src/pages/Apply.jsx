
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchJobs } from '../services/jobApi';
import sampleJobs from '../data/sampleJobs';

function Apply() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    resume: ''
  });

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
      } catch (error) {
        console.error('Failed to load job:', error);

        const sampleJob = sampleJobs.find(
          (item) => String(item.id) === id
        );

        setJob(sampleJob || null);
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!job) return;

    const applications = JSON.parse(
      localStorage.getItem('applications') || '[]'
    );

    const newApplication = {
      id: Date.now(),
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      ...formData,
      status: 'Submitted'
    };

    localStorage.setItem(
      'applications',
      JSON.stringify([...applications, newApplication])
    );

    alert('Application submitted successfully!');
    navigate('/applications');
  };

  if (loading) {
    return <main className="application-page">
      <h2>Loading job details...</h2>
    </main>;
  }

  if (!job) {
    return <main className="application-page">
      <h2>Job not found!</h2>
      <button onClick={() => navigate('/jobs')}>Back to Jobs</button>
    </main>;
  }

  return (
    <main className="application-page">
      <h1>Apply for a Job</h1>

      <p>
        Applying for <strong>{job.title}</strong> at {job.company}
      </p>

      <form className="application-form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Resume / Portfolio Link</label>
        <input
          type="url"
          name="resume"
          value={formData.resume}
          onChange={handleChange}
          placeholder="https://..."
          required
        />

        <button type="submit">Submit Application</button>
      </form>
    </main>
  );
}

export default Apply;
