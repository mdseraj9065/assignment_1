import { createContext, useState } from "react";

export const ApplicationContext = createContext();

export function ApplicationProvider({ children }) {
  const [appliedJobs, setAppliedJobs] = useState([]);

  const applyForJob = (jobId) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId]);
    }
  };

  return (
    <ApplicationContext.Provider value={{ appliedJobs, applyForJob }}>
      {children}
    </ApplicationContext.Provider>
  );
}
