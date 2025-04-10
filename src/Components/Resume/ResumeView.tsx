// ResumeViewer.tsx
import React, { useState } from "react";
import { getResumeUrl } from "../../api/getResume";

interface ResumeViewerProps {
  fileName: string; // file name or path to the resume in Supabase
}

const ResumeView: React.FC<ResumeViewerProps> = ({ fileName }) => {
  const [loading, setLoading] = useState(false);

  const handleViewResume = async () => {
    setLoading(true);
    try {
      const resumeUrl = await getResumeUrl(fileName); // Fetch the resume URL from Supabase
      window.open(resumeUrl, "_blank"); // Open the PDF in a new tab
    } catch (error) {
      console.error("Failed to view resume:", error);
      // Optionally, display an error message to the user
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleViewResume}
      className="text-blue-500 underline"
      disabled={loading}
    >
      {loading ? "Loading..." : "View Resume"}
    </button>
  );
};

export default ResumeView;
