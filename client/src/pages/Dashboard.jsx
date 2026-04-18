import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getReports, deleteReport } from '../services/api';
import toast from 'react-hot-toast';
import {
  HiOutlineChartBar,
  HiOutlinePlusCircle,
  HiOutlineEye,
  HiOutlineTrash,
  HiOutlineDocumentSearch,
  HiOutlineBriefcase,
  HiOutlineBadgeCheck,
  HiOutlineExclamationCircle,
} from 'react-icons/hi';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const { data } = await getReports();
      setReports(data);
    } catch (error) {
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this report? This action cannot be undone.')) return;

    try {
      await deleteReport(id);
      setReports(reports.filter((r) => r._id !== id));
      toast.success('Report deleted');
    } catch {
      toast.error('Failed to delete report');
    }
  };

  const getMatchColor = (pct) => {
    if (pct >= 75) return 'var(--accent-400)';
    if (pct >= 50) return 'var(--warning-400)';
    return 'var(--danger-400)';
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Compute aggregate stats
  const totalReports = reports.length;
  const avgMatch =
    totalReports > 0
      ? Math.round(reports.reduce((sum, r) => sum + r.matchPercentage, 0) / totalReports)
      : 0;
  const highMatches = reports.filter((r) => r.matchPercentage >= 75).length;

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="loader" style={{ minHeight: '60vh' }}>
            <div className="spinner"></div>
            <p className="loader-text">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="container fade-in">
        {/* Header */}
        <div className="section-header">
          <div>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>
              Welcome back, <span className="text-gradient">{user?.name?.split(' ')[0]}</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Here&apos;s your career analysis overview
            </p>
          </div>
          <Link to="/analyze" className="btn btn-primary">
            <HiOutlinePlusCircle />
            New Analysis
          </Link>
        </div>

        {/* Stats */}
        <div className="stats-grid mb-4">
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--primary-400)' }}>
              {totalReports}
            </div>
            <div className="stat-label">
              <HiOutlineDocumentSearch style={{ marginRight: 4 }} /> Total Reports
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--warning-400)' }}>
              {avgMatch}%
            </div>
            <div className="stat-label">
              <HiOutlineChartBar style={{ marginRight: 4 }} /> Avg Match
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{ color: 'var(--accent-400)' }}>
              {highMatches}
            </div>
            <div className="stat-label">
              <HiOutlineBadgeCheck style={{ marginRight: 4 }} /> Strong Matches
            </div>
          </div>
        </div>

        {/* Reports */}
        <div style={{ marginBottom: '1rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <HiOutlineBriefcase style={{ color: 'var(--primary-400)' }} />
            Your Reports
          </h3>
        </div>

        {reports.length === 0 ? (
          <div className="card">
            <div className="empty-state">
              <div className="empty-state-icon">📄</div>
              <h3>No reports yet</h3>
              <p>
                Upload your resume and a job description to get an AI-powered career
                analysis with skill matching and interview prep.
              </p>
              <Link to="/analyze" className="btn btn-primary">
                <HiOutlinePlusCircle /> Start Your First Analysis
              </Link>
            </div>
          </div>
        ) : (
          <div className="report-grid">
            {reports.map((report) => (
              <div key={report._id} className="card report-card">
                <div className="report-card-header">
                  <div>
                    <div className="report-card-title">{report.jobTitle}</div>
                    <div className="report-card-date">{formatDate(report.createdAt)}</div>
                  </div>
                  <div
                    className="badge"
                    style={{
                      background: `${getMatchColor(report.matchPercentage)}15`,
                      color: getMatchColor(report.matchPercentage),
                      border: `1px solid ${getMatchColor(report.matchPercentage)}30`,
                    }}
                  >
                    {report.matchPercentage}% match
                  </div>
                </div>

                <div className="report-card-stats">
                  <div className="report-card-stat">
                    <div className="report-card-stat-value" style={{ color: 'var(--accent-400)' }}>
                      {report.matchingSkills?.length || 0}
                    </div>
                    <div className="report-card-stat-label">Matching</div>
                  </div>
                  <div className="report-card-stat">
                    <div className="report-card-stat-value" style={{ color: 'var(--danger-400)' }}>
                      {report.missingSkills?.length || 0}
                    </div>
                    <div className="report-card-stat-label">Missing</div>
                  </div>
                  <div className="report-card-stat">
                    <div className="report-card-stat-value" style={{ color: 'var(--primary-400)' }}>
                      {report.resumeSkills?.length || 0}
                    </div>
                    <div className="report-card-stat-label">Your Skills</div>
                  </div>
                </div>

                {/* Skill preview */}
                <div className="skill-tags" style={{ marginBottom: '1rem' }}>
                  {report.matchingSkills?.slice(0, 3).map((skill, i) => (
                    <span key={i} className="skill-tag skill-tag-match">{skill}</span>
                  ))}
                  {report.missingSkills?.slice(0, 2).map((skill, i) => (
                    <span key={i} className="skill-tag skill-tag-missing">{skill}</span>
                  ))}
                  {((report.matchingSkills?.length || 0) + (report.missingSkills?.length || 0)) > 5 && (
                    <span className="skill-tag" style={{ background: 'var(--bg-glass)', color: 'var(--text-muted)', borderColor: 'var(--border-subtle)' }}>
                      +{(report.matchingSkills?.length || 0) + (report.missingSkills?.length || 0) - 5} more
                    </span>
                  )}
                </div>

                <div className="report-card-footer">
                  <button
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => navigate(`/reports/${report._id}`)}
                  >
                    <HiOutlineEye /> View Details
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(report._id)}
                  >
                    <HiOutlineTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
