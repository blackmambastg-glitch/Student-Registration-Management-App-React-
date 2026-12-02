import { X, Mail, Phone, BookOpen, Calendar, MapPin, Award } from 'lucide-react';

export default function StudentModal({ student, onClose, onEdit }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="mono">{student.rollNumber}</span>
            <h2>{student.fullName}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-item">
            <Mail size={16} />
            <div>
              <label>Email</label>
              <span>{student.email}</span>
            </div>
          </div>
          <div className="detail-item">
            <Phone size={16} />
            <div>
              <label>Phone</label>
              <span>{student.phone}</span>
            </div>
          </div>
          <div className="detail-item">
            <BookOpen size={16} />
            <div>
              <label>Course &amp; Semester</label>
              <span>
                {student.course} — Semester {student.semester}
              </span>
            </div>
          </div>
          <div className="detail-item">
            <Award size={16} />
            <div>
              <label>CGPA &amp; Status</label>
              <span>
                {Number(student.gpa).toFixed(2)} / 10.0 ({student.status})
              </span>
            </div>
          </div>
          <div className="detail-item">
            <MapPin size={16} />
            <div>
              <label>Address</label>
              <span>{student.address || 'Not provided'}</span>
            </div>
          </div>
          <div className="detail-item">
            <Calendar size={16} />
            <div>
              <label>Enrolled On</label>
              <span>{student.enrolledAt || 'N/A'}</span>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onEdit(student);
              onClose();
            }}
          >
            Edit Student
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
