import { useQuery } from "@tanstack/react-query";
import { fetchLeaveCounts, fetchUserLeaves } from "../../api/getLeaves";
import LeaveCard from "../../Components/LeaveCard/LeaveCard";
import { Spin } from "antd";
import LeavesTable from "../../Components/LeavesTable/LeavesTable";
import dayjs from "dayjs";
import Profile from "../../Components/Profile/Profile";
import { getMe } from "../../api/getMe";

const Home = () => {
  const { data: currentUser } = useQuery({
    queryKey: ["me"],
    queryFn: getMe,
  });
  console.log(currentUser);
  const {
    data: leaveCounts,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["leaveCounts"],
    queryFn: fetchLeaveCounts,
  });
  const { data: userLeaves } = useQuery({
    queryKey: ["userLeaves"],
    queryFn: fetchUserLeaves,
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
  console.log("Leaves fetched:", userLeaves);

  const totalBalance = 24;
  const used = userLeaves
    ? calculateLeaveDays(
        userLeaves.filter((leave) => leave.status === "Approved")
      )
    : 0; //if there are leaves then calculate else just set it to 0
  console.log(used);
  const remaining = totalBalance - used;
  console.log(remaining);
  function calculateLeaveDays(
    leaves: { start_date: string; end_date: string }[]
  ) {
    let total = 0;
    for (const leave of leaves) {
      const start = dayjs(leave.start_date);
      const end = dayjs(leave.end_date);
      const diff = end.diff(start, "day") + 1; // including start day
      total += diff;
    }
    return total;
  }
  return (
    <div className="flex px-8 mt-[38px] gap-8 justify-between">
      <div className="flex flex-col gap-8 ">
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 ">
          {Object.entries(leaveCounts).map(([type, count]) => (
            <LeaveCard key={type} type={type} count={count} />
          ))}
        </div>
        <div>
          <LeavesTable isAdmin={currentUser?.role === "employee"} />
        </div>
      </div>
      <div className="flex flex-col gap-4 mr-8 mt-32 mb-12 lg:flex hidden">
        <Profile balance={remaining} />
      </div>
    </div>
  );
};

export default Home;
