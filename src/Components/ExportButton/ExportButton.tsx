import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { FcMultipleInputs } from "react-icons/fc";

interface ExportButtonProps {
  data: any[];
  fileName?: string;
}

const ExportButton: React.FC<ExportButtonProps> = ({
  data,
  fileName = "data.xlsx",
}) => {
  const handleExportExcel = () => {
    if (!data || data.length === 0) {
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });

    saveAs(blob, fileName);
  };

  return (
    <div className="flex items-center justify-end">
      <button
        type="button"
        onClick={handleExportExcel}
        className="w-[112px] h-auto flex rounded-lg border py-2 px-[14px] gap-2 shadow-sm items-center"
      >
        <FcMultipleInputs />
        <p className="text-sm font-medium text-[#344054]">Export</p>
      </button>
    </div>
  );
};

export default ExportButton;
