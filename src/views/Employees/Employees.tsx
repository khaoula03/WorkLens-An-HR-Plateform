import EmployeesTable from "../../Components/EmployeesTable/EmployeesTable";
import ExportButton from "../../Components/ExportButton/ExportButton";

const Employees = () => {
  return (
    <div className="mt-[38px] flex flex-col gap-2">
      <EmployeesTable />
    </div>
  );
};

export default Employees;
