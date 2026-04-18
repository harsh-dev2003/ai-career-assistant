import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeResume } from '../services/api';
import toast from 'react-hot-toast';
import {
  HiOutlineDocumentSearch,
  HiOutlineUpload,
  HiOutlineDocumentText,
  HiOutlineX,
  HiOutlineCheckCircle,
  HiOutlineSparkles,
} from 'react-icons/hi';

const ANALYSIS_STEPS = [
  'Extracting text from resume...',
  'Identifying your skills...',
  'Analyzing job requirements...',
  'Comparing skill profiles...',
  'Generating interview questions...',
  'Preparing your report...',
];

const Analyze = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected && selected.type === 'application/pdf') {
      if (selected.size > 5 * 1024 * 1024) {
        toast.error('File too large. Max 5MB allowed.');
        return;
      }
      setFile(selected);
    } else {
      toast.error('Please select a PDF file');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (dropped && dropped.type === 'application/pdf') {
      if (dropped.size > 5 * 1024 * 1024) {
        toast.error('File too large. Max 5MB allowed.');
        return;
      }
      setFile(dropped);
    } else {
      toast.error('Please drop a PDF file');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) return toast.error('Please upload your resume (PDF)');
    if (!jobTitle.trim()) return toast.error('Please enter the job title');
    if (!jobDescription.trim()) return toast.error('Please enter the job description');

    setLoading(true);
    setCurrentStep(0);

    // Simulate step progress
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < ANALYSIS_STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, 3000);

    try {
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('jobTitle', jobTitle.trim());
      formData.append('jobDescription', jobDescription.trim());

      const { data } = await analyzeResume(formData);
      clearInterval(stepInterval);
      toast.success('Analysis complete!');
      navigate(`/reports/${data._id}`);
    } catch (error) {
      clearInterval(stepInterval);
      toast.error(error.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="card fade-in" style={{ maxWidth: 560, margin: '4rem auto', textAlign: 'center' }}>
            <div className="loader">
              <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>
                <HiOutlineSparkles style={{ color: 'var(--primary-400)' }} />
              </div>
              <h3 style={{ marginBottom: '0.25rem' }}>Analyzing your profile</h3>
              <p className="loader-text" style={{ marginBottom: '1.5rem' }}>
                Our AI is working on your career analysis...
              </p>
              <div className="spinner"></div>
              <div className="loader-steps" style={{ marginTop: '2rem', textAlign: 'left' }}>
                {ANALYSIS_STEPS.map((step, i) => (
                  <div
                    key={i}
                    className={`loader-step ${i === currentStep ? 'active' : ''} ${i < currentStep ? 'done' : ''}`}
                  >
                    <div className="loader-step-icon">
                      {i < currentStep ? (
                        <HiOutlineCheckCircle style={{ fontSize: '1.1rem', color: 'var(--accent-400)' }} />
                      ) : i === currentStep ? (
                        <div
                          className="spinner"
                          style={{ width: 16, height: 16, borderWidth: 2, borderTopColor: 'var(--primary-400)' }}
                        ></div>
                      ) : (
                        <div
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            background: 'var(--gray-700)',
                            margin: '0 auto',
                          }}
                        ></div>
                      )}
                    </div>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="container fade-in">
        <div className="section-header">
          <h1 className="section-title">
            <div className="section-title-icon" style={{ background: 'rgba(99, 102, 241, 0.15)' }}>
              <HiOutlineDocumentSearch style={{ color: 'var(--primary-400)' }} />
            </div>
            New Analysis
          </h1>
        </div>

        <form onSubmit={handleSubmit} style={{ maxWidth: 720 }}>
          {/* Resume Upload */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <HiOutlineUpload style={{ color: 'var(--primary-400)' }} />
              Upload Resume
            </h4>

            <div
              className={`file-upload-zone ${file ? 'active' : ''}`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="application/pdf"
                style={{ display: 'none' }}
                id="resume-upload"
              />

              {!file ? (
                <>
                  <div className="file-upload-icon">
                    <HiOutlineDocumentText />
                  </div>
                  <p className="file-upload-text">
                    <strong>Click to upload</strong> or drag and drop
                  </p>
                  <p className="file-upload-hint">PDF files only, max 5MB</p>
                </>
              ) : (
                <>
                  <div className="file-upload-icon" style={{ color: 'var(--accent-400)' }}>
                    <HiOutlineCheckCircle />
                  </div>
                  <p className="file-upload-text" style={{ color: 'var(--accent-400)' }}>
                    File ready for analysis
                  </p>
                </>
              )}
            </div>

            {file && (
              <div className="file-selected">
                <HiOutlineDocumentText className="file-selected-icon" />
                <span className="file-selected-name">{file.name}</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  {(file.size / 1024).toFixed(0)} KB
                </span>
                <button
                  type="button"
                  className="file-selected-remove"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                >
                  <HiOutlineX />
                </button>
              </div>
            )}
          </div>

          {/* Job Details */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <HiOutlineDocumentSearch style={{ color: 'var(--primary-400)' }} />
              Job Details
            </h4>

            <div className="form-group">
              <label className="form-label" htmlFor="job-title">Job Title</label>
              <input
                type="text"
                id="job-title"
                className="form-input"
                placeholder="e.g. Senior Frontend Developer"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="job-description">Job Description</label>
              <textarea
                id="job-description"
                className="form-textarea"
                placeholder="Paste the complete job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                rows={8}
                required
                style={{ minHeight: 180 }}
              />
            </div>
          </div>

          <button type="submit" id="analyze-submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
            <HiOutlineSparkles />
            Analyze with AI
          </button>
        </form>
      </div>
    </div>
  );
};

export default Analyze;
