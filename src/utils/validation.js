export function validateStudentForm(values, existingStudents = [], editingId = null) {
  const errors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 3) {
    errors.fullName = 'Full name must be at least 3 characters.';
  }

  const rollNumber = values.rollNumber.trim().toUpperCase();
  if (!rollNumber) {
    errors.rollNumber = 'Roll number is required.';
  } else if (!/^[A-Z0-9-]{4,20}$/.test(rollNumber)) {
    errors.rollNumber = 'Use 4–20 alphanumeric characters or hyphens.';
  } else {
    const duplicate = existingStudents.find(
      (s) => s.rollNumber.toUpperCase() === rollNumber && s.id !== editingId
    );
    if (duplicate) {
      errors.rollNumber = 'This roll number is already registered.';
    }
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
  } else {
    const duplicateEmail = existingStudents.find(
      (s) => s.email.toLowerCase() === email.toLowerCase() && s.id !== editingId
    );
    if (duplicateEmail) {
      errors.email = 'This email is already registered.';
    }
  }

  const phone = values.phone.trim();
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!/^\d{10}$/.test(phone)) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }

  if (!values.course) {
    errors.course = 'Please select a course.';
  }

  const semester = Number(values.semester);
  if (!values.semester || Number.isNaN(semester) || semester < 1 || semester > 8) {
    errors.semester = 'Semester must be between 1 and 8.';
  }

  const gpa = Number(values.gpa);
  if (values.gpa === '' || Number.isNaN(gpa) || gpa < 0 || gpa > 10) {
    errors.gpa = 'CGPA must be between 0.0 and 10.0.';
  }

  if (!values.status) {
    errors.status = 'Please select a status.';
  }

  return errors;
}
