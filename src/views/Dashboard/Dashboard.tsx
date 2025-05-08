import { useQuery } from "@tanstack/react-query";
import {
  fetchTotalLeaves,
  fetchUserLeaves,
  getAllLeaves,
} from "../../api/getLeaves";
import LeaveCard from "../../Components/LeaveCard/LeaveCard";
import { Spin } from "antd";
import dayjs from "dayjs";
import Profile from "../../Components/Profile/Profile";
import { getMe } from "../../api/getMe";
import { getAllUsers } from "../../api/getUser"; // Assuming you have an API for users
import { getAllSubmissions } from "../../api/getSubmissions";
import ActivityTable from "../../Components/ActivityTable/ActivityTable";
import Cards from "../../Components/Cards/Cards";
import AdminProfile from "../../Components/AdminProfile/AdminProfile";

const Home = () => {
  const { data: currentUser } = useQuery({
    queryKey: ["me"],
    queryFn: getMe,
  });

  const {
    data: leaves,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["leaves"],
    queryFn: getAllLeaves,
  });
  const { data: userLeaves } = useQuery({
    queryKey: ["userLeaves"],
    queryFn: fetchUserLeaves,
  });

  const { data: submissions } = useQuery({
    queryKey: ["submissions"],
    queryFn: getAllSubmissions,
  });

  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
  });

  if (isLoading)
    return (
      <div>
        <Spin />
      </div>
    );
  if (isError)
    return (
      <p className="text-red-600 font-semibold"> Could not load leave data.</p>
    );
  //count only users with employee roles
  const employeeCount = users?.filter(
    (user) => user.role === "employee"
  ).length;
  const submissionCount = submissions?.length || 0;
  const totalLeavesCount = leaves?.length || 0;

  return (
    <div className="flex px-8 mt-[38px] gap-8 justify-between">
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          <Cards key="submissions" type="Submissions" count={submissionCount} />
          <Cards key="employees" type="Employees" count={employeeCount} />
          <Cards
            key="totalLeaves"
            type="Total Leaves"
            count={totalLeavesCount}
          />
        </div>

        <div>
          <ActivityTable />
        </div>
      </div>
      {/* Profile section */}
      <div className="flex flex-col gap-4 mr-8 mt-16 mb-12 lg:flex hidden">
        <AdminProfile />
      </div>
    </div>
  );
};

export default Home;
