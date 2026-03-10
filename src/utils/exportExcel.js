// src/utils/exportExcel.js
// Handles Excel (.xlsx) export using the SheetJS library

import * as XLSX from "xlsx";

/**
 * Export an array of student objects to an Excel file.
 * @param {Array} students - Array of student objects to export
 * @param {string} fileName - Name of the output file (without extension)
 */
export function exportToExcel(students, fileName = "students") {
  // Shape data for the sheet
  const rows = students.map((s, index) => ({
    "#": index + 1,
    Name: s.name,
    Email: s.email,
    Age: s.age,
    "Added On": new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(s.createdAt)),
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);

  // Column widths
  worksheet["!cols"] = [
    { wch: 5 },
    { wch: 25 },
    { wch: 32 },
    { wch: 8 },
    { wch: 16 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

  XLSX.writeFile(workbook, `${fileName}.xlsx`);
}
