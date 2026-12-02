import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import StudentForm from './components/StudentForm';
import SearchBar from './components/SearchBar';
import StudentList from './components/StudentList';
import StudentModal from './components/StudentModal';
import { INITIAL_STUDENTS } from './data/initialStudents';

const STORAGE_KEY = 'edureg_students_v1';

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
    } catch {
      return INITIAL_STUDENTS;
    }
  });

  const [editingStudent, setEditingStudent] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Ignore storage quota errors
    }
  }, [students]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students.filter((s) => {
      const matchesQuery =
        !q ||
        s.fullName.toLowerCase().includes(q) ||
        s.rollNumber.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.phone.includes(q);
      const matchesCourse = courseFilter === 'All' || s.course === courseFilter;
      const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
      return matchesQuery && matchesCourse && matchesStatus;
    });
  }, [students, searchQuery, courseFilter, statusFilter]);

  const handleSaveStudent = (payload) => {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingStudent.id ? { ...s, ...payload } : s))
      );
      setEditingStudent(null);
      showToast(`Updated ${payload.fullName}`);
    } else {
      const newStudent = {
        ...payload,
        id: `stu-${Date.now()}`,
        enrolledAt: new Date().toISOString().slice(0, 10),
      };
      setStudents((prev) => [newStudent, ...prev]);
      showToast(`Registered ${payload.fullName}`);
    }
  };

  const handleDeleteStudent = (student) => {
    if (!window.confirm(`Delete ${student.fullName} (${student.rollNumber})?`)) {
      return;
    }
    setStudents((prev) => prev.filter((s) => s.id !== student.id));
    if (editingStudent?.id === student.id) setEditingStudent(null);
    if (selectedStudent?.id === student.id) setSelectedStudent(null);
    showToast(`Deleted ${student.fullName}`);
  };

  return (
    <div className="app-shell">
      <div className="container">
        <Header students={students} />

        <main className="main-grid">
          <StudentForm
            students={students}
            editingStudent={editingStudent}
            onSave={handleSaveStudent}
            onCancelEdit={() => setEditingStudent(null)}
          />

          <section className="card list-card">
            <div className="card-header">
              <h2>Registered Students ({filteredStudents.length})</h2>
            </div>

            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              courseFilter={courseFilter}
              onCourseChange={setCourseFilter}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              onResetFilters={() => {
                setSearchQuery('');
                setCourseFilter('All');
                setStatusFilter('All');
              }}
            />

            <StudentList
              students={filteredStudents}
              onView={setSelectedStudent}
              onEdit={setEditingStudent}
              onDelete={handleDeleteStudent}
            />
          </section>
        </main>
      </div>

      <StudentModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
        onEdit={setEditingStudent}
      />

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
