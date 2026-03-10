// src/components/SkeletonRows.jsx
// Skeleton loader rows shown during async operations

import React from "react";
import styles from "./SkeletonRows.module.css";

export default function SkeletonRows({ count = 5 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <tr key={i} className={styles.row}>
          <td><span className={`${styles.bone} ${styles.narrow}`} /></td>
          <td><span className={`${styles.bone} ${styles.wide}`} /></td>
          <td><span className={`${styles.bone} ${styles.medium}`} /></td>
          <td><span className={`${styles.bone} ${styles.tiny}`} /></td>
          <td>
            <span className={styles.actions}>
              <span className={`${styles.bone} ${styles.btn}`} />
              <span className={`${styles.bone} ${styles.btn}`} />
            </span>
          </td>
        </tr>
      ))}
    </>
  );
}
