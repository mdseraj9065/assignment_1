import { Link } from "react-router-dom";

export function Card(props) {
  const job = props.jobData;

  return (
    <div className="w-[300px] bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
      {/* Job Title */}
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{job.title}</h2>

      {/* Company Name */}
      <p className="text-gray-600 font-medium mb-1">{job.company}</p>

      {/* Location */}
      <p className="text-gray-500 mb-2">{job.location}</p>

      {/* AI Match Score */}
      <p className="text-gray-700 mb-4">
        <span className="font-semibold text-green-600">AI Match Score:</span>{" "}
        {job.ai_match_score}%
      </p>

      {/* Link to Job Detail Page */}
      <Link
        to={`/jobs/${job.id}`}
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
      >
        View Details
      </Link>
    </div>
  );
}
