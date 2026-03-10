// src/components/DeleteDialog.jsx
// Confirmation modal before deleting a student

import React from "react";
import { Trash2, AlertTriangle } from "lucide-react";
import styles from "./DeleteDialog.module.css";

/**
 * @param {boolean}   isOpen
 * @param {Object}    student  - student to delete
 * @param {Function}  onConfirm
 * @param {Function}  onCancel
 * @param {boolean}   loading
 */
export default function DeleteDialog({ isOpen, student, onConfirm, onCancel, loading }) {
  if (!isOpen || !student) return null;

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className={`${styles.dialog} animate-slide-down`} role="alertdialog" aria-modal="true"
        aria-labelledby="delete-title">
        <div className={styles.iconWrap}>
          <AlertTriangle size={28} />
        </div>

        <h2 id="delete-title" className={styles.title}>Delete Student?</h2>
        <p className={styles.message}>
          You're about to permanently remove{" "}
          <strong className={styles.name}>{student.name}</strong>.
          This action cannot be undone.
        </p>

        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button className={styles.deleteBtn} onClick={onConfirm} disabled={loading}>
            {loading ? (
              <span className={styles.spinner} />
            ) : (
              <>
                <Trash2 size={15} />
                Delete
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
