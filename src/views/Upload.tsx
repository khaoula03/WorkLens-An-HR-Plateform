import React, { useState, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDropzone } from "react-dropzone";
import "../App.css";
import supabase from "../../supabaseClient";

const CreateJobPage: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    jobName: "",
    description: "",
    deadline: "",
    department: "",
  });

  const [userInfo, setUserInfo] = useState({ name: "", email: "" });
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Fetch user session info
  useEffect(() => {
    const fetchUserInfo = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) return navigate("/signin");

      const email = session.user.email || "";
      let name =
        session.user.user_metadata?.full_name ||
        session.user.user_metadata?.name ||
        "";

      const { data: profile, error: profileErr } = await supabase
        .from("profiles")
        .select("name")
        .eq("id", session.user.id)
        .single();

      if (!profileErr && profile?.name) name = profile.name;
      setUserInfo({ email, name });
    };

    fetchUserInfo();
  }, [navigate]);

  // Dropzone file handler
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setUploadedFile(file);
      setImagePreview(URL.createObjectURL(file));
      setUploadError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const uploadImage = async () => {
    if (!uploadedFile) return "";

    const fileExt = uploadedFile.name.split(".").pop();
    const fileName = `job-${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from("job-images")
      .upload(fileName, uploadedFile);

    if (error) {
      setUploadError(error.message);
      return "";
    }

    const { data: publicData } = supabase.storage
      .from("job-images")
      .getPublicUrl(data.path);

    return publicData.publicUrl;
  };

  const handleSave = async () => {
    setError(null);
    setLoading(true);

    const { jobName, description, deadline, department } = form;

    if (!jobName || !description || !deadline || !department) {
      setError("All fields are required.");
      setLoading(false);
      return;
    }

    try {
      const imageUrl = await uploadImage();

      const { error: insertErr } = await supabase
        .from("jobs")
        .insert([{ ...form, image_url: imageUrl }])
        .select()
        .single();

      if (insertErr) throw insertErr;

      navigate("/job");
    } catch (err) {
      console.error(err);
      setError("Unexpected error while saving job.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container create-job-container">
      <aside className="sidebar">
        <h2 className="logo">Jobzy</h2>
        <nav className="nav-menu">
          <ul>
            <li>Registrations</li>
            <li>Leaves</li>
            <li>Employee</li>
            <li>Jobs</li>
            <li>Recordings</li>
            <li>Settings</li>
          </ul>
        </nav>
        <div className="user-profile">
          <img
            src="https://img.freepik.com/psd-gratuit/illustration-3d-avatar-profil-humain_23-2150671142.jpg"
            alt="User Avatar"
            className="user-avatar"
          />
          <div className="user-info">
            <p className="user-name">{userInfo.name || "No name found"}</p>
            <p className="user-email">{userInfo.email}</p>
          </div>
        </div>
      </aside>

      <main className="main-content create-job-content">
        <div className="create-job-header">
          <h1 className="page-title">Create Job</h1>
          <button
            className="save-button"
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>

        <div className="personal-info-section">
          <h2 className="section-title">Personal Info</h2>
          <p className="section-subtitle">Update job details here.</p>

          {error && <p className="error-message">{error}</p>}

          <div className="form-group">
            <label>Job Name</label>
            <input
              type="text"
              value={form.jobName}
              onChange={(e) => handleChange("jobName", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
            />
            <p className="char-limit">275 characters left</p>
          </div>

          <div className="form-group">
            <label>Deadline</label>
            <input
              type="date"
              value={form.deadline}
              onChange={(e) => handleChange("deadline", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select
              value={form.category}
              onChange={(e) => handleChange("category", e.target.value)}
            >
              <option value="">Select a category</option>
              <option value="Informatics">Informatics</option>
              <option value="Business">Business</option>
              <option value="Design">Design</option>
              <option value="Logistics">Logistics</option>
            </select>
          </div>

          <div className="form-group">
            <label>Department</label>
            <input
              type="text"
              value={form.department}
              onChange={(e) => handleChange("department", e.target.value)}
              placeholder="Enter department name"
            />
          </div>

          <div className="form-group">
            <label>Choose Job Picture</label>
            <div {...getRootProps()} className="dropzone-container">
              <input {...getInputProps()} />
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="uploaded-image"
                />
              ) : (
                <div className="dropzone-text">
                  {isDragActive ? (
                    <p>Drop the file here...</p>
                  ) : (
                    <>
                      <div className="circle-placeholder" />
                      <p>Click to upload or drag and drop</p>
                      <p className="upload-hint">
                        SVG, PNG, JPG or GIF (max. 800x400)
                      </p>
                    </>
                  )}
                </div>
              )}
            </div>
            {uploadError && <p className="error-message">{uploadError}</p>}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CreateJobPage;
