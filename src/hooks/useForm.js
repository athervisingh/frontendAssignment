// src/hooks/useForm.js
// Generic form state hook with validation support

import { useState, useCallback } from "react";

/**
 * Custom hook to manage form state, touched fields, and validation.
 *
 * @param {Object} initialValues - Initial form field values
 * @param {Function} validateFn  - Function(values) => errors object
 */
export function useForm(initialValues, validateFn) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Update a single field value
  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setValues((prev) => ({ ...prev, [name]: value }));

      // Clear error for this field as user types
      if (errors[name]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );

  // Mark field as touched on blur (triggers inline validation)
  const handleBlur = useCallback(
    (e) => {
      const { name } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));

      const fieldErrors = validateFn(values);
      if (fieldErrors[name]) {
        setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
      }
    },
    [values, validateFn]
  );

  // Validate all fields and return whether form is valid
  const validate = useCallback(() => {
    const fieldErrors = validateFn(values);
    setErrors(fieldErrors);
    // Mark all fields as touched
    const allTouched = Object.keys(values).reduce(
      (acc, k) => ({ ...acc, [k]: true }),
      {}
    );
    setTouched(allTouched);
    return Object.keys(fieldErrors).length === 0;
  }, [values, validateFn]);

  // Reset the form to initial (or new) values
  const reset = useCallback((newValues = initialValues) => {
    setValues(newValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validate,
    reset,
    setValues,
  };
}
