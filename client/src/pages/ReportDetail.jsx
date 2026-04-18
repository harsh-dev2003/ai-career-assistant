import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getReportById } from '../services/api';
import MatchCircle from '../components/MatchCircle';
import toast from 'react-hot-toast';
import {
  HiOutlineArrowLeft,
  HiOutlineBadgeCheck,
  HiOutlineExclamationCircle,
  HiOutlineLightBulb,
  HiOutlineAcademicCap,
  HiOutlineSparkles,
  HiOutlineBriefcase,
} from 'react-icons/hi';

const ReportDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const { data } = await getReportById(id);
        setReport(data);
      } catch (error) {
        toast.error('Report not found');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="loader" style={{ minHeight: '60vh' }}>
            <div className="spinner"></div>
            <p className="loader-text">Loading report...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!report) return null;

  const tabs = [
    { key: 'overview', label: 'Overview', icon: <HiOutlineBriefcase /> },
    { key: 'skills', label: 'Skills', icon: <HiOutlineBadgeCheck /> },
    { key: 'questions', label: 'Interview Prep', icon: <HiOutlineAcademicCap /> },
    { key: 'suggestions', label: 'Suggestions', icon: <HiOutlineLightBulb /> },
  ];

  return (
    <div className="page-wrapper">
      <div className="container fade-in">
        {/* Back button & title */}
        <button
          className="btn btn-secondary btn-sm mb-3"
          onClick={() => navigate('/dashboard')}
          id="back-to-dashboard"
        >
          <HiOutlineArrowLeft /> Back to Dashboard
        </button>

        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{report.jobTitle}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Analysis from {new Date(report.createdAt).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '0.25rem',
            marginBottom: '1.5rem',
            background: 'var(--bg-glass)',
            padding: '0.35rem',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-subtle)',
            overflowX: 'auto',
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className="btn btn-sm"
              onClick={() => setActiveTab(tab.key)}
              style={{
                flex: 1,
                background: activeTab === tab.key ? 'var(--bg-glass-hover)' : 'transparent',
                color: activeTab === tab.key ? 'var(--primary-400)' : 'var(--text-muted)',
                border: activeTab === tab.key ? '1px solid var(--border-default)' : '1px solid transparent',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="slide-up">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              {/* Match Score */}
              <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <MatchCircle percentage={report.matchPercentage} />
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '0.9rem', textAlign: 'center' }}>
                  Your skill profile matches <strong>{report.matchPercentage}%</strong> of the job requirements
                </p>
              </div>

              {/* Quick Stats */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="card card-gradient">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(99, 102, 241, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem',
                        color: 'var(--primary-400)',
                      }}
                    >
                      <HiOutlineSparkles />
                    </div>
                    <div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-400)' }}>
                        {report.resumeSkills?.length || 0}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Resume Skills
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card" style={{ background: 'rgba(16, 185, 129, 0.05)', borderColor: 'rgba(16, 185, 129, 0.15)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(16, 185, 129, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem',
                        color: 'var(--accent-400)',
                      }}
                    >
                      <HiOutlineBadgeCheck />
                    </div>
                    <div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-400)' }}>
                        {report.matchingSkills?.length || 0}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Matching Skills
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card" style={{ background: 'rgba(239, 68, 68, 0.05)', borderColor: 'rgba(239, 68, 68, 0.15)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 'var(--radius-md)',
                        background: 'rgba(239, 68, 68, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.25rem',
                        color: 'var(--danger-400)',
                      }}
                    >
                      <HiOutlineExclamationCircle />
                    </div>
                    <div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--danger-400)' }}>
                        {report.missingSkills?.length || 0}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Skills Gap
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div className="slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* All Resume Skills */}
            <div className="card">
              <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HiOutlineSparkles style={{ color: 'var(--primary-400)' }} />
                Your Resume Skills
                <span className="badge badge-primary" style={{ marginLeft: 'auto' }}>
                  {report.resumeSkills?.length || 0}
                </span>
              </h4>
              <div className="skill-tags">
                {report.resumeSkills?.map((skill, i) => (
                  <span key={i} className="skill-tag skill-tag-resume">{skill}</span>
                ))}
              </div>
            </div>

            {/* Matching Skills */}
            <div className="card" style={{ background: 'rgba(16, 185, 129, 0.03)', borderColor: 'rgba(16, 185, 129, 0.12)' }}>
              <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HiOutlineBadgeCheck style={{ color: 'var(--accent-400)' }} />
                Matching Skills
                <span className="badge badge-success" style={{ marginLeft: 'auto' }}>
                  {report.matchingSkills?.length || 0}
                </span>
              </h4>
              <div className="skill-tags">
                {report.matchingSkills?.map((skill, i) => (
                  <span key={i} className="skill-tag skill-tag-match">{skill}</span>
                ))}
                {report.matchingSkills?.length === 0 && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No matching skills found</p>
                )}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="card" style={{ background: 'rgba(239, 68, 68, 0.03)', borderColor: 'rgba(239, 68, 68, 0.12)' }}>
              <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HiOutlineExclamationCircle style={{ color: 'var(--danger-400)' }} />
                Skills to Develop
                <span className="badge badge-danger" style={{ marginLeft: 'auto' }}>
                  {report.missingSkills?.length || 0}
                </span>
              </h4>
              <div className="skill-tags">
                {report.missingSkills?.map((skill, i) => (
                  <span key={i} className="skill-tag skill-tag-missing">{skill}</span>
                ))}
                {report.missingSkills?.length === 0 && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Great! You have all the required skills 🎉
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Interview Questions Tab */}
        {activeTab === 'questions' && (
          <div className="slide-up">
            <div className="card">
              <h4 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HiOutlineAcademicCap style={{ color: 'var(--primary-400)' }} />
                Interview Preparation Questions
                <span className="badge badge-primary" style={{ marginLeft: 'auto' }}>
                  {report.interviewQuestions?.length || 0} questions
                </span>
              </h4>

              <div className="question-list">
                {report.interviewQuestions?.map((q, i) => (
                  <div key={i} className="question-item">
                    <div className="question-header">
                      <div className="question-number">{i + 1}</div>
                      <div className="question-meta">
                        <span className="badge badge-primary">{q.category}</span>
                        <span
                          className={`badge ${
                            q.difficulty === 'Easy'
                              ? 'badge-success'
                              : q.difficulty === 'Medium'
                              ? 'badge-warning'
                              : 'badge-danger'
                          }`}
                        >
                          {q.difficulty}
                        </span>
                      </div>
                    </div>
                    <p className="question-text">{q.question}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Suggestions Tab */}
        {activeTab === 'suggestions' && (
          <div className="slide-up">
            <div className="card">
              <h4 style={{ marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HiOutlineLightBulb style={{ color: 'var(--warning-400)' }} />
                AI Career Suggestions
              </h4>
              <div className="suggestions-text">{report.suggestions}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportDetail;
