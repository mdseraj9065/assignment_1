import { useParams } from "react-router-dom";
import {jobs} from "../data/job.js"
import { useContext } from "react";
import {ApplicationContext} from "../context/applicationContext.js";

export function JobDetail() {
  const { id } = useParams();
  const job = jobs.find((job) => job.id === Number(id));

  const { appliedJobs, applyForJob } = useContext(ApplicationContext);

  if (!job) {
    return <p className="text-center text-red-500 mt-10">Job not found.</p>;
  }

  const isApplied = appliedJobs.includes(job.id);

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50 p-6">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-xl border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">{job.title}</h1>
        <p className="text-gray-600 text-lg font-medium mb-1">{job.company}</p>
        <p className="text-gray-500 mb-3">{job.location}</p>
        <p className="text-green-600 font-semibold mb-4">
          AI Match Score: {job.ai_match_score}%
        </p>
        <p className="text-gray-700 leading-relaxed mb-6">{job.description}</p>

        <button
          onClick={() => applyForJob(job.id)}
          disabled={isApplied}
          className={`w-full py-2 rounded-md text-white font-medium transition-colors ${
            isApplied
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isApplied ? "Applied" : "Apply Now"}
        </button>
      </div>
    </div>
  );
}
