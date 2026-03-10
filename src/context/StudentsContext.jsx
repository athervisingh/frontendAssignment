// src/context/StudentsContext.jsx
// Global state — connects to NestJS backend when VITE_USE_BACKEND=true

import React, { createContext, useContext, useReducer, useCallback, useEffect } from "react";
import { initialStudents } from "../data/initialStudents";
import { generateId } from "../utils/helpers";

// ─── Backend toggle ───────────────────────────────────────────────────────────
const USE_BACKEND = import.meta.env.VITE_USE_BACKEND === "true";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

// ─── API helper ───────────────────────────────────────────────────────────────
async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

const studentsApi = {
  getAll:  ()         => request("/students"),
  create:  (body)     => request("/students", { method: "POST",  body: JSON.stringify(body) }),
  update:  (id, body) => request(`/students/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  remove:  (id)       => request(`/students/${id}`, { method: "DELETE" }),
};

// ─── Action Types ─────────────────────────────────────────────────────────────
const ACTIONS = {
  SET_STUDENTS:   "SET_STUDENTS",
  ADD_STUDENT:    "ADD_STUDENT",
  UPDATE_STUDENT: "UPDATE_STUDENT",
  DELETE_STUDENT: "DELETE_STUDENT",
  SET_LOADING:    "SET_LOADING",
};

// ─── Reducer ──────────────────────────────────────────────────────────────────
function studentsReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_STUDENTS:
      return { ...state, students: action.payload, loading: false };
    case ACTIONS.ADD_STUDENT:
      return { ...state, students: [action.payload, ...state.students], loading: false };
    case ACTIONS.UPDATE_STUDENT:
      return {
        ...state, loading: false,
        students: state.students.map((s) =>
          s.id === action.payload.id ? { ...s, ...action.payload } : s
        ),
      };
    case ACTIONS.DELETE_STUDENT:
      return { ...state, loading: false, students: state.students.filter((s) => s.id !== action.payload) };
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
const StudentsContext = createContext(null);

// ─── Provider ─────────────────────────────────────────────────────────────────
export function StudentsProvider({ children }) {
  const [state, dispatch] = useReducer(studentsReducer, {
    students: USE_BACKEND ? [] : initialStudents,
    loading: USE_BACKEND,
  });

  useEffect(() => {
    if (!USE_BACKEND) return;
    studentsApi
      .getAll()
      .then((data) => dispatch({ type: ACTIONS.SET_STUDENTS, payload: data }))
      .catch((err) => {
        console.error("Failed to fetch students:", err.message);
        dispatch({ type: ACTIONS.SET_LOADING, payload: false });
      });
  }, []);

  const withLoading = useCallback((fn, delay = 500) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    return new Promise((resolve) => setTimeout(() => { fn(); resolve(); }, delay));
  }, []);

  const addStudent = useCallback(async (studentData) => {
    if (USE_BACKEND) {
      dispatch({ type: ACTIONS.SET_LOADING, payload: true });
      const created = await studentsApi.create(studentData);
      dispatch({ type: ACTIONS.ADD_STUDENT, payload: created });
    } else {
      await withLoading(() => {
        dispatch({ type: ACTIONS.ADD_STUDENT, payload: { ...studentData, id: generateId(), createdAt: new Date().toISOString() } });
      });
    }
  }, [withLoading]);

  const updateStudent = useCallback(async (id, studentData) => {
    if (USE_BACKEND) {
      dispatch({ type: ACTIONS.SET_LOADING, payload: true });
      const updated = await studentsApi.update(id, studentData);
      dispatch({ type: ACTIONS.UPDATE_STUDENT, payload: updated });
    } else {
      await withLoading(() => {
        dispatch({ type: ACTIONS.UPDATE_STUDENT, payload: { id, ...studentData } });
      });
    }
  }, [withLoading]);

  const deleteStudent = useCallback(async (id) => {
    if (USE_BACKEND) {
      dispatch({ type: ACTIONS.SET_LOADING, payload: true });
      await studentsApi.remove(id);
      dispatch({ type: ACTIONS.DELETE_STUDENT, payload: id });
    } else {
      await withLoading(() => {
        dispatch({ type: ACTIONS.DELETE_STUDENT, payload: id });
      }, 400);
    }
  }, [withLoading]);

  return (
    <StudentsContext.Provider value={{ students: state.students, loading: state.loading, addStudent, updateStudent, deleteStudent }}>
      {children}
    </StudentsContext.Provider>
  );
}

export function useStudents() {
  const ctx = useContext(StudentsContext);
  if (!ctx) throw new Error("useStudents must be used within StudentsProvider");
  return ctx;
}