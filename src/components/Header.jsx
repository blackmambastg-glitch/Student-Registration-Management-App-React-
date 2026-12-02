import { GraduationCap, Users, CheckCircle2, Award } from 'lucide-react';

export default function Header({ students }) {
  const total = students.length;
  const active = students.filter((s) => s.status === 'Active').length;
  const graduated = students.filter((s) => s.status === 'Graduated').length;
  const avgGpa =
    total > 0
      ? (students.reduce((sum, s) => sum + Number(s.gpa || 0), 0) / total).toFixed(2)
      : '0.00';

  return (
    <header className="app-header">
      <div className="header-top">
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={26} />
          </div>
          <div>
            <h1>EduReg Student Portal</h1>
            <p>Week 2 — Student Registration &amp; Management App (React)</p>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <Users size={20} />
          </div>
          <div>
            <span className="stat-label">Total Students</span>
            <strong className="stat-value">{total}</strong>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span className="stat-label">Active</span>
            <strong className="stat-value">{active}</strong>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple">
            <GraduationCap size={20} />
          </div>
          <div>
            <span className="stat-label">Graduated</span>
            <strong className="stat-value">{graduated}</strong>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon amber">
            <Award size={20} />
          </div>
          <div>
            <span className="stat-label">Average CGPA</span>
            <strong className="stat-value">{avgGpa}</strong>
          </div>
        </div>
      </div>
    </header>
  );
}
