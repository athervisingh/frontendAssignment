// src/utils/helpers.js
// Shared utility functions

/**
 * Generate a unique ID (timestamp + random suffix)
 */
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Format ISO date string to readable format
 */
export function formatDate(isoString) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(isoString));
}

/**
 * Validate student form fields
 * Returns an object: { fieldName: "error message" }
 */
export function validateStudentForm({ name, email, age }) {
  const errors = {};

  if (!name || !name.trim()) {
    errors.name = "Name is required.";
  } else if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!email || !email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!age && age !== 0) {
    errors.age = "Age is required.";
  } else {
    const parsed = Number(age);
    if (isNaN(parsed) || !Number.isInteger(parsed)) {
      errors.age = "Age must be a whole number.";
    } else if (parsed < 5 || parsed > 100) {
      errors.age = "Age must be between 5 and 100.";
    }
  }

  return errors;
}

/**
 * Filter students by search query (name or email)
 */
export function filterStudents(students, query) {
  if (!query.trim()) return students;
  const q = query.toLowerCase();
  return students.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q)
  );
}
