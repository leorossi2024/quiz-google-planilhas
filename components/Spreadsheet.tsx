import React, { useState } from 'react';
import { SheetData, CellValue } from '../types';

interface SpreadsheetProps {
  data: SheetData;
  onCellChange: (cellId: string, value: CellValue) => void;
  activeCell?: string;
}

const COLS = ['A', 'B', 'C', 'D', 'E'];
const ROWS = 12;

const Spreadsheet: React.FC<SpreadsheetProps> = ({ data, onCellChange, activeCell }) => {
  const [editingCell, setEditingCell] = useState<string | null>(null);
  
  const renderCell = (cellId: string) => {
    const cellData = data[cellId] || { value: null };

    const isEditing = editingCell === cellId;
    const isActive = activeCell === cellId && !cellData.isReadOnly;

    const handleFocus = () => {
        if(!cellData.isReadOnly) {
            setEditingCell(cellId);
        }
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setEditingCell(null);
      onCellChange(cellId, e.target.value);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.currentTarget.blur();
      }
    };
    
    const cellClasses = [
        "w-full h-full p-2 text-sm border-r border-b border-slate-200 dark:border-slate-700 focus:outline-none",
        "bg-white dark:bg-slate-900",
        cellData.isReadOnly ? "text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800" : "text-slate-800 dark:text-white",
        isActive ? "ring-2 ring-blue-500 z-10" : "",
        cellData.className || ""
    ].join(" ");

    return (
      <div key={cellId} className="relative">
        <input
          type="text"
          value={cellData.value ?? ''}
          readOnly={cellData.isReadOnly}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onChange={(e) => onCellChange(cellId, e.target.value)}
          className={cellClasses}
        />
        {isActive && !isEditing && (
             <div className="absolute bottom-0 right-0 w-2 h-2 bg-blue-600 cursor-se-resize"></div>
        )}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-[auto,repeat(5,minmax(0,1fr))] text-center font-mono select-none">
      <div className="sticky top-0 z-10 p-2 font-bold bg-slate-100 dark:bg-slate-700 border-r border-b border-slate-300 dark:border-slate-600"></div>
      {COLS.map(col => (
        <div key={col} className="sticky top-0 z-10 p-2 font-bold bg-slate-100 dark:bg-slate-700 border-r border-b border-slate-300 dark:border-slate-600">{col}</div>
      ))}

      {Array.from({ length: ROWS }, (_, i) => i + 1).map(row => (
        <React.Fragment key={row}>
          <div className="sticky left-0 p-2 font-bold bg-slate-100 dark:bg-slate-700 border-r border-b border-slate-300 dark:border-slate-600">{row}</div>
          {COLS.map(col => renderCell(`${col}${row}`))}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Spreadsheet;
