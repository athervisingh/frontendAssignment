// src/App.jsx
// Root component — wires together layout, modals, and context

import React, { useState, useCallback } from "react";
import { Toaster, toast } from "react-hot-toast";
import { StudentsProvider } from "./context/StudentsContext";
import { useStudents } from "./context/StudentsContext";
import StudentsTable from "./components/StudentsTable";
import StudentModal from "./components/StudentModal";
import DeleteDialog from "./components/DeleteDialog";
import styles from "./App.module.css";

// ─── Inner app needs access to context ──────────────────────────────────────────
function AppContent() {
  const { deleteStudent, loading } = useStudents();

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null); // null = add mode

  // Delete dialog state
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openAdd = useCallback(() => {
    setEditingStudent(null);
    setModalOpen(true);
  }, []);

  const openEdit = useCallback((student) => {
    setEditingStudent(student);
    setModalOpen(true);
  }, []);

  const openDelete = useCallback((student) => {
    setDeleteTarget(student);
  }, []);

  const handleModalClose = useCallback(() => {
    setModalOpen(false);
    setEditingStudent(null);
  }, []);

  const handleDeleteConfirm = useCallback(async () => {
    if (!deleteTarget) return;
    await deleteStudent(deleteTarget.id);
    toast.success(`${deleteTarget.name} has been deleted.`);
    setDeleteTarget(null);
  }, [deleteTarget, deleteStudent]);

  return (
    <div className={styles.layout}>
      {/* Page Header */}
      <header className={styles.pageHeader}>
        <div className={styles.logo}>
          <span className={styles.logoDot} />
          <span className={styles.logoText}>StudentHub</span>
        </div>
        <p className={styles.tagline}>Manage your student records with ease</p>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        <StudentsTable
          onAdd={openAdd}
          onEdit={openEdit}
          onDelete={openDelete}
        />
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Built with React · In-memory CRUD · Excel Export</p>
      </footer>

      {/* Modals */}
      <StudentModal
        isOpen={modalOpen}
        onClose={handleModalClose}
        student={editingStudent}
        onSuccess={(msg) => toast.success(msg)}
      />

      <DeleteDialog
        isOpen={Boolean(deleteTarget)}
        student={deleteTarget}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        loading={loading}
      />
    </div>
  );
}

// ─── Root App with Providers ─────────────────────────────────────────────────────
export default function App() {
  return (
    <StudentsProvider>
      <AppContent />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1e1e2a",
            color: "#f0f0fa",
            border: "1px solid #3a3a4e",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.88rem",
          },
          success: { iconTheme: { primary: "#00d68f", secondary: "#1e1e2a" } },
          error: { iconTheme: { primary: "#ff4d6d", secondary: "#1e1e2a" } },
        }}
      />
    </StudentsProvider>
  );
}
