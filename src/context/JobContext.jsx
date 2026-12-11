
import { createContext, useContext, useState } from 'react';

const JobContext = createContext();

export function JobProvider({ children }) {
  const [savedJobs, setSavedJobs] = useState(() => {
    const storedJobs = localStorage.getItem('savedJobs');
    return storedJobs ? JSON.parse(storedJobs) : [];
  });

  const toggleSaveJob = (job) => {
    setSavedJobs((previousJobs) => {
      const alreadySaved = previousJobs.some(
        (item) => item.id === job.id
      );

      const updatedJobs = alreadySaved
        ? previousJobs.filter((item) => item.id !== job.id)
        : [...previousJobs, job];

      localStorage.setItem('savedJobs', JSON.stringify(updatedJobs));

      return updatedJobs;
    });
  };

  return (
    <JobContext.Provider value={{ savedJobs, toggleSaveJob }}>
      {children}
    </JobContext.Provider>
  );
}

export function useJobs() {
  return useContext(JobContext);
}
