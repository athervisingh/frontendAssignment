// src/components/StudentModal.jsx
// Modal dialog for Add Student and Edit Student operations

import React, { useEffect } from "react";
import { X, UserPlus, UserCog } from "lucide-react";
import { useForm } from "../hooks/useForm";
import { validateStudentForm } from "../utils/helpers";
import { useStudents } from "../context/StudentsContext";
import FormField from "./FormField";
import styles from "./StudentModal.module.css";

const EMPTY_FORM = { name: "", email: "", age: "" };

/**
 * @param {boolean}       isOpen
 * @param {Function}      onClose
 * @param {Object|null}   student  - null for add mode, student object for edit
 * @param {Function}      onSuccess
 */
export default function StudentModal({ isOpen, onClose, student, onSuccess }) {
  const { addStudent, updateStudent, loading } = useStudents();
  const isEditMode = Boolean(student);

  const { values, errors, touched, handleChange, handleBlur, validate, reset } =
    useForm(EMPTY_FORM, validateStudentForm);

  // Pre-fill form when editing
  useEffect(() => {
    if (isOpen) {
      if (isEditMode) {
        reset({ name: student.name, email: student.email, age: String(student.age) });
      } else {
        reset(EMPTY_FORM);
      }
    }
  }, [isOpen, student]);

  // Close on Escape key
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape" && isOpen) onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      age: Number(values.age),
    };

    if (isEditMode) {
      await updateStudent(student.id, payload);
      onSuccess?.("Student updated successfully!");
    } else {
      await addStudent(payload);
      onSuccess?.("Student added successfully!");
    }
    onClose();
  }

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`${styles.modal} animate-slide-down`} role="dialog" aria-modal="true"
        aria-labelledby="modal-title">
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.titleGroup}>
            <span className={styles.icon}>
              {isEditMode ? <UserCog size={20} /> : <UserPlus size={20} />}
            </span>
            <h2 id="modal-title" className={styles.title}>
              {isEditMode ? "Edit Student" : "Add New Student"}
            </h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} noValidate>
          <div className={styles.body}>
            <FormField
              label="Full Name"
              name="name"
              type="text"
              value={values.name}
              placeholder="e.g. Arjun Sharma"
              error={errors.name}
              touched={touched.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <FormField
              label="Email Address"
              name="email"
              type="email"
              value={values.email}
              placeholder="e.g. arjun@example.com"
              error={errors.email}
              touched={touched.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <FormField
              label="Age"
              name="age"
              type="number"
              value={values.age}
              placeholder="e.g. 21"
              error={errors.age}
              touched={touched.age}
              onChange={handleChange}
              onBlur={handleBlur}
              min={5}
              max={100}
            />
          </div>

          {/* Footer */}
          <div className={styles.footer}>
            <button type="button" className={styles.cancelBtn} onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? (
                <span className={styles.spinner} />
              ) : isEditMode ? (
                "Save Changes"
              ) : (
                "Add Student"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}