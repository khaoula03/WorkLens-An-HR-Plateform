import EmployeesTable from "../../Components/EmployeesTable/EmployeesTable";
import ExportButton from "../../Components/ExportButton/ExportButton";

const Employees = () => {
  return (
    <div className="mt-[38px] flex flex-col gap-2">
      <ExportButton />
      <EmployeesTable />
    </div>
  );
};

export default Employees;
