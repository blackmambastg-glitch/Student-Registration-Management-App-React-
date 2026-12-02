import { Eye, Pencil, Trash2, Users } from 'lucide-react';

function StatusBadge({ status }) {
  const cls =
    status === 'Active'
      ? 'badge-active'
      : status === 'Graduated'
      ? 'badge-graduated'
      : 'badge-leave';
  return <span className={`badge ${cls}`}>{status}</span>;
}

export default function StudentList({
  students,
  onView,
  onEdit,
  onDelete,
}) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <Users size={40} />
        <h3>No students found</h3>
        <p>Try adjusting your search or register a new student.</p>
      </div>
    );
  }

  return (
    <>
      <div className="table-wrap">
        <table className="student-table">
          <thead>
            <tr>
              <th>Roll No.</th>
              <th>Student</th>
              <th>Course</th>
              <th>Sem</th>
              <th>CGPA</th>
              <th>Status</th>
              <th className="actions-col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td className="mono">{student.rollNumber}</td>
                <td>
                  <div className="student-cell">
                    <strong>{student.fullName}</strong>
                    <span>{student.email}</span>
                  </div>
                </td>
                <td>{student.course}</td>
                <td>{student.semester}</td>
                <td>
                  <strong>{Number(student.gpa).toFixed(2)}</strong>
                </td>
                <td>
                  <StatusBadge status={student.status} />
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      title="View details"
                      onClick={() => onView(student)}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      title="Edit student"
                      onClick={() => onEdit(student)}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn danger"
                      title="Delete student"
                      onClick={() => onDelete(student)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mobile-cards">
        {students.map((student) => (
          <article key={student.id} className="mobile-student-card">
            <div className="mobile-card-top">
              <div>
                <span className="mono">{student.rollNumber}</span>
                <h3>{student.fullName}</h3>
                <p className="muted">{student.email}</p>
              </div>
              <StatusBadge status={student.status} />
            </div>
            <div className="mobile-card-meta">
              <span>{student.course}</span>
              <span>Sem {student.semester}</span>
              <span>CGPA {Number(student.gpa).toFixed(2)}</span>
            </div>
            <div className="mobile-card-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onView(student)}
              >
                <Eye size={14} /> View
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onEdit(student)}
              >
                <Pencil size={14} /> Edit
              </button>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => onDelete(student)}
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
