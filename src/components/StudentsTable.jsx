// src/components/StudentsTable.jsx
// Core table with search, sort, pagination, and CRUD actions

import React, { useState, useMemo } from "react";
import {
  Search, Plus, Download, Pencil, Trash2,
  ChevronUp, ChevronDown, ChevronsUpDown, Users
} from "lucide-react";
import { useStudents } from "../context/StudentsContext";
import { filterStudents, formatDate } from "../utils/helpers";
import { exportToExcel } from "../utils/exportExcel";
import SkeletonRows from "./SkeletonRows";
import styles from "./StudentsTable.module.css";
import toast from "react-hot-toast";

const PAGE_SIZE = 8;

/**
 * @param {Function} onAdd    - open add modal
 * @param {Function} onEdit   - open edit modal with student
 * @param {Function} onDelete - open delete dialog with student
 */
export default function StudentsTable({ onAdd, onEdit, onDelete }) {
  const { students, loading } = useStudents();

  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("createdAt");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);

  // Filter
  const filtered = useMemo(() => filterStudents(students, search), [students, search]);

  // Sort
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let av = a[sortField];
      let bv = b[sortField];
      if (sortField === "age") { av = Number(av); bv = Number(bv); }
      else { av = String(av).toLowerCase(); bv = String(bv).toLowerCase(); }
      if (av < bv) return sortDir === "asc" ? -1 : 1;
      if (av > bv) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
  }, [filtered, sortField, sortDir]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = sorted.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function handleSort(field) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
    setPage(1);
  }

  function handleSearch(e) {
    setSearch(e.target.value);
    setPage(1);
  }

  function handleExport() {
    if (filtered.length === 0) {
      toast.error("No data to export.");
      return;
    }
    exportToExcel(filtered, "students-export");
    toast.success(`Exported ${filtered.length} student(s) to Excel!`);
  }

  function SortIcon({ field }) {
    if (sortField !== field) return <ChevronsUpDown size={14} className={styles.sortIconInactive} />;
    return sortDir === "asc"
      ? <ChevronUp size={14} className={styles.sortIconActive} />
      : <ChevronDown size={14} className={styles.sortIconActive} />;
  }

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.titleWrap}>
            <Users size={20} className={styles.titleIcon} />
            <h1 className={styles.title}>Students</h1>
          </div>
          <span className={styles.badge}>{students.length} total</span>
        </div>

        <div className={styles.headerRight}>
          {/* Search */}
          <div className={styles.searchWrap}>
            <Search size={15} className={styles.searchIcon} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search by name or email…"
              value={search}
              onChange={handleSearch}
              aria-label="Search students"
            />
          </div>

          {/* Export */}
          <button className={styles.exportBtn} onClick={handleExport} title="Download Excel">
            <Download size={15} />
            <span>Export</span>
          </button>

          {/* Add */}
          <button className={styles.addBtn} onClick={onAdd}>
            <Plus size={16} />
            <span>Add Student</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>#</th>
              <th className={`${styles.th} ${styles.sortable}`} onClick={() => handleSort("name")}>
                <span>Name</span> <SortIcon field="name" />
              </th>
              <th className={`${styles.th} ${styles.sortable}`} onClick={() => handleSort("email")}>
                <span>Email</span> <SortIcon field="email" />
              </th>
              <th className={`${styles.th} ${styles.sortable}`} onClick={() => handleSort("age")}>
                <span>Age</span> <SortIcon field="age" />
              </th>
              <th className={`${styles.th} ${styles.sortable}`} onClick={() => handleSort("createdAt")}>
                <span>Added On</span> <SortIcon field="createdAt" />
              </th>
              <th className={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <SkeletonRows count={PAGE_SIZE} />
            ) : paginated.length === 0 ? (
              <tr>
                <td colSpan={6} className={styles.empty}>
                  <div className={styles.emptyContent}>
                    <Users size={36} />
                    <p>{search ? "No students match your search." : "No students yet. Add one!"}</p>
                  </div>
                </td>
              </tr>
            ) : (
              paginated.map((student, idx) => (
                <tr key={student.id} className={`${styles.row} animate-fade-in`}>
                  <td className={styles.td}>{(currentPage - 1) * PAGE_SIZE + idx + 1}</td>
                  <td className={`${styles.td} ${styles.nameCell}`}>
                    <div className={styles.avatar}>
                      {student.name.charAt(0).toUpperCase()}
                    </div>
                    <span className={styles.nameText}>{student.name}</span>
                  </td>
                  <td className={`${styles.td} ${styles.emailCell}`}>{student.email}</td>
                  <td className={styles.td}>
                    <span className={styles.ageBadge}>{student.age}</span>
                  </td>
                  <td className={`${styles.td} ${styles.dateCell}`}>{formatDate(student.createdAt)}</td>
                  <td className={styles.td}>
                    <div className={styles.actions}>
                      <button
                        className={styles.editBtn}
                        onClick={() => onEdit(student)}
                        aria-label={`Edit ${student.name}`}
                        title="Edit"
                      >
                        <Pencil size={14} />
                        Edit
                      </button>
                      <button
                        className={styles.deleteBtn}
                        onClick={() => onDelete(student)}
                        aria-label={`Delete ${student.name}`}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!loading && sorted.length > PAGE_SIZE && (
        <div className={styles.pagination}>
          <span className={styles.pageInfo}>
            Showing {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, sorted.length)} of {sorted.length}
          </span>
          <div className={styles.pageButtons}>
            <button
              className={styles.pageBtn}
              disabled={currentPage === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                className={`${styles.pageBtn} ${p === currentPage ? styles.pageBtnActive : ""}`}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            ))}
            <button
              className={styles.pageBtn}
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
