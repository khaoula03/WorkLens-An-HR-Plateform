import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { getAllUsers } from "../../api/getUser";
import { useQuery } from "@tanstack/react-query";
import { FcMultipleInputs } from "react-icons/fc";

const ExportButton = () => {
  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
  });

  const handleExportExcel = () => {
    if (!users || users.length === 0) {
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(users);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Employees");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });

    saveAs(blob, "employees.xlsx");
  };

  return (
    <div className="flex items-center justify-end ">
      <button
        type="button"
        onClick={handleExportExcel}
        className="w-[112px] h-auto flex rounded-lg border py-2 px-[14px] gap-2 shadow-sm items-center  "
      >
        <FcMultipleInputs />
        <p className="text-sm font-medium text-[#344054]">Export</p>
      </button>
    </div>
  );
};

export default ExportButton;
