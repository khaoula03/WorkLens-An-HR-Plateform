// src/Components/ActivityTable/ActivityTable.tsx

import { useQuery } from "@tanstack/react-query";
import { Table, Tag, Skeleton } from "antd";
import dayjs from "dayjs";
import { getAllLeaves } from "../../api/getLeaves";
import AvatarIcon from "../../assets/icons/avatar.png";

const ActivityTable = () => {
  const { data: leaves, isLoading } = useQuery({
    queryKey: ["leaves"],
    queryFn: getAllLeaves,
  });

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      align: "start",
      width: 400,
      render: (text, record) => (
        <div className="flex gap-6 items-center min-w-fit">
          <img
            src={record?.user?.avatar || AvatarIcon}
            alt="avatar"
            className="min-w-10 h-10 rounded-full object-cover"
          />
          <div className="flex flex-col ">
            <p className="font-semibold">{record?.user?.name || "Unknown"}</p>
            <p className="text-gray-500 text-sm">
              {record?.user?.specialty || "No job title"}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Submission date",
      dataIndex: "created_at",
      key: "created_at",
      align: "start",
      width: 180,
      render: (date: string) => (
        <span className="font-semibold">
          {dayjs(date).format("YYYY-MM-DD")}
        </span>
      ),
    },
    {
      title: "From",
      dataIndex: "start_date",
      key: "start_date",
      align: "start",
      width: 180,
    },
    {
      title: "To",
      dataIndex: "end_date",
      key: "end_date",
      align: "start",
      width: 180,
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      align: "start",
      width: 180,
      render: (type: string) => (
        <Tag
          className="rounded-xl font-semibold"
          color={
            type === "Vacation"
              ? "volcano"
              : type === "Sick"
              ? "red"
              : type === "Casual"
              ? "purple"
              : "blue"
          }
        >
          {type === "Vacation" && "🏖️"}
          {type === "Sick" && "🤒"}
          {type === "Casual" && "☕️"}
          {type === "Personal" && "💭"}
          {type}
        </Tag>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      align: "start",
      width: 180,
      render: (status: string) => (
        <Tag
          className="rounded-xl font-semibold"
          color={
            status === "Pending"
              ? "orange"
              : status === "Approved"
              ? "green"
              : "red"
          }
        >
          {status === "Approved" && "  ✅"}
          {status === "Rejected" && "  ❌ "}
          {status === "Pending" && "  ⏳"}
          {status}
        </Tag>
      ),
    },
  ];

  if (isLoading) return <Skeleton active />;

  return (
    <Table
      columns={columns}
      dataSource={leaves}
      rowKey="id"
      pagination={{ pageSize: 4 }}
      scroll={{ x: "500" }}
    />
  );
};

export default ActivityTable;
