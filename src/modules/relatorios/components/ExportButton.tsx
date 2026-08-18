import React, { useState } from 'react';
import { Download, FileText, FileSpreadsheet, Printer } from 'lucide-react';
import { CsvExporter } from '../exporters/CsvExporter';
import { ExcelExporter } from '../exporters/ExcelExporter';
import { PdfExporter } from '../exporters/PdfExporter';

interface Props {
  reportName: string;
  dataToExport: object[];
}

export const ExportButton: React.FC<Props> = ({ reportName, dataToExport }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen(!open)}
        className="px-3 py-2 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition flex items-center gap-1.5 shadow-xs cursor-pointer text-xs"
      >
        <Download size={14} className="text-slate-500" /> Exportar
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 p-1 space-y-0.5 text-xs font-semibold">
          <button
            onClick={() => {
              CsvExporter.exportToCsv(reportName, dataToExport);
              setOpen(false);
            }}
            className="w-full text-left px-3 py-2 hover:bg-slate-50 rounded-xl flex items-center gap-2 text-slate-700"
          >
            <FileText size={14} className="text-blue-600" /> Exportar CSV
          </button>

          <button
            onClick={() => {
              ExcelExporter.exportToExcel(reportName, dataToExport);
              setOpen(false);
            }}
            className="w-full text-left px-3 py-2 hover:bg-slate-50 rounded-xl flex items-center gap-2 text-slate-700"
          >
            <FileSpreadsheet size={14} className="text-emerald-600" /> Exportar Excel
          </button>

          <button
            onClick={() => {
              PdfExporter.printReport();
              setOpen(false);
            }}
            className="w-full text-left px-3 py-2 hover:bg-slate-50 rounded-xl flex items-center gap-2 text-slate-700"
          >
            <Printer size={14} className="text-pink-600" /> Imprimir / PDF
          </button>
        </div>
      )}
    </div>
  );
};