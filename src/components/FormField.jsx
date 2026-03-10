// src/components/FormField.jsx
// Reusable labeled input field with error state

import React from "react";
import styles from "./FormField.module.css";

/**
 * @param {string}   label
 * @param {string}   name
 * @param {string}   type
 * @param {string}   value
 * @param {string}   placeholder
 * @param {string}   error
 * @param {boolean}  touched
 * @param {Function} onChange
 * @param {Function} onBlur
 */
export default function FormField({
  label,
  name,
  type = "text",
  value,
  placeholder,
  error,
  touched,
  onChange,
  onBlur,
  min,
  max,
}) {
  const showError = touched && error;

  return (
    <div className={`${styles.field} ${showError ? styles.hasError : ""}`}>
      <label className={styles.label} htmlFor={name}>
        {label}
        <span className={styles.required}> *</span>
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
        min={min}
        max={max}
        className={styles.input}
        aria-invalid={showError ? "true" : "false"}
        aria-describedby={showError ? `${name}-error` : undefined}
      />
      {showError && (
        <p id={`${name}-error`} className={styles.errorMsg} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
