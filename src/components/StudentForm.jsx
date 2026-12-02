import { useEffect, useState } from 'react';
import { UserPlus, Save, X } from 'lucide-react';
import { COURSES, STATUSES } from '../data/initialStudents';
import { validateStudentForm } from '../utils/validation';

const EMPTY_FORM = {
  rollNumber: '',
  fullName: '',
  email: '',
  phone: '',
  course: COURSES[0],
  semester: '1',
  gpa: '',
  status: 'Active',
  address: '',
};

export default function StudentForm({
  students,
  editingStudent,
  onSave,
  onCancelEdit,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setForm({
        rollNumber: editingStudent.rollNumber,
        fullName: editingStudent.fullName,
        email: editingStudent.email,
        phone: editingStudent.phone,
        course: editingStudent.course,
        semester: String(editingStudent.semester),
        gpa: String(editingStudent.gpa),
        status: editingStudent.status,
        address: editingStudent.address || '',
      });
      setErrors({});
      setTouched({});
    } else {
      setForm(EMPTY_FORM);
      setErrors({});
      setTouched({});
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    setForm(next);

    if (touched[name]) {
      const validation = validateStudentForm(next, students, editingStudent?.id);
      setErrors((prev) => ({ ...prev, [name]: validation[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const validation = validateStudentForm(form, students, editingStudent?.id);
    setErrors((prev) => ({ ...prev, [name]: validation[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateStudentForm(form, students, editingStudent?.id);
    setErrors(validation);
    setTouched({
      rollNumber: true,
      fullName: true,
      email: true,
      phone: true,
      course: true,
      semester: true,
      gpa: true,
      status: true,
    });

    if (Object.keys(validation).length > 0) return;

    onSave({
      ...form,
      rollNumber: form.rollNumber.trim().toUpperCase(),
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      semester: Number(form.semester),
      gpa: Number(Number(form.gpa).toFixed(2)),
      address: form.address.trim(),
    });

    if (!editingStudent) {
      setForm(EMPTY_FORM);
      setTouched({});
      setErrors({});
    }
  };

  return (
    <section className="card form-card">
      <div className="card-header">
        <h2>
          {editingStudent ? (
            <>
              <Save size={18} /> Edit Student
            </>
          ) : (
            <>
              <UserPlus size={18} /> Register Student
            </>
          )}
        </h2>
        {editingStudent && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onCancelEdit}
          >
            <X size={16} /> Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="student-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="rollNumber">Roll Number *</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="e.g. CS2024005"
              value={form.rollNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.rollNumber ? 'input-error' : ''}
            />
            {errors.rollNumber && (
              <span className="error-text">{errors.rollNumber}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="fullName">Full Name *</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="e.g. Ananya Gupta"
              value={form.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.fullName ? 'input-error' : ''}
            />
            {errors.fullName && (
              <span className="error-text">{errors.fullName}</span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="student@university.edu"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone (10 digits) *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="9876543210"
              value={form.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.phone ? 'input-error' : ''}
            />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="course">Course *</label>
            <select
              id="course"
              name="course"
              value={form.course}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {COURSES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Status *</label>
            <select
              id="status"
              name="status"
              value={form.status}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="semester">Semester (1–8) *</label>
            <input
              id="semester"
              name="semester"
              type="number"
              min="1"
              max="8"
              value={form.semester}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.semester ? 'input-error' : ''}
            />
            {errors.semester && (
              <span className="error-text">{errors.semester}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="gpa">CGPA (0–10) *</label>
            <input
              id="gpa"
              name="gpa"
              type="number"
              step="0.1"
              min="0"
              max="10"
              placeholder="8.5"
              value={form.gpa}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.gpa ? 'input-error' : ''}
            />
            {errors.gpa && <span className="error-text">{errors.gpa}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="address">Address (Optional)</label>
          <input
            id="address"
            name="address"
            type="text"
            placeholder="City, State"
            value={form.address}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingStudent ? 'Update Student' : 'Register Student'}
          </button>
          {!editingStudent && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setForm(EMPTY_FORM);
                setErrors({});
                setTouched({});
              }}
            >
              Reset
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
