// Creates a CSV file in the browser and downloads it. No server needed.
//
// columns: [{ header: "Namn", value: (row) => row.name }, ...]
//
// The file is made to open correctly in Excel with Swedish settings:
// - ";" between values, because Swedish Excel expects that (it uses "," for decimals).
// - A BOM at the start, so Excel reads the file as UTF-8 and shows å, ä and ö correctly.
export function downloadCsv(fileName, columns, rows) {
  const headerLine = columns.map((column) => toCsvValue(column.header));
  const rowLines = rows.map((row) =>
    columns.map((column) => toCsvValue(column.value(row))),
  );
  const lines = [headerLine, ...rowLines].map((values) => values.join(";"));
  const csvText = "﻿" + lines.join("\r\n");

  const file = new Blob([csvText], { type: "text/csv;charset=utf-8" });
  const fileUrl = URL.createObjectURL(file);

  const link = document.createElement("a");
  link.href = fileUrl;
  link.download = fileName;
  link.click();

  URL.revokeObjectURL(fileUrl);
}

// Puts quotes around values that contain ";", quotes or line breaks,
// and doubles any quotes inside, as the CSV format requires.
function toCsvValue(value) {
  const text = String(value ?? "");
  const needsQuotes = /[";\r\n]/.test(text);
  return needsQuotes ? `"${text.replaceAll('"', '""')}"` : text;
}
