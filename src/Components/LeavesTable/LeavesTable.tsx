import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Table, Spin, Empty, Pagination, Button, message, Tag } from "antd";
import { useState } from "react";
import { fetchUserLeaves, getAllLeaves } from "../../api/getLeaves";
import { FcFullTrash } from "react-icons/fc";
import dayjs from "dayjs";
import { deleteLeave } from "../../api/deleteLeave";

const LeavesTable = ({ isAdmin = false }) => {
  const { data: leaves, isLoading } = useQuery({
    queryKey: ["leaves", isAdmin],
    queryFn: isAdmin ? getAllLeaves : fetchUserLeaves,
  });
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const pageSize = 6;

  const DeleteUser = useMutation({
    mutationFn: deleteLeave,
    onSuccess: () => {
      message.success("User deleted");
      queryClient.invalidateQueries(["leaves"]);
    },
    onError: (error) => {
      message.error(error.message);
    },
  });
  const handleRowSelectionChange = (selectedRowKeys) => {
    setSelectedRowKeys(selectedRowKeys);
  };
  const handleDeleteSelected = () => {
    if (selectedRowKeys.length === 0) {
      message.error("No users selected to delete.");
      return;
    }
    selectedRowKeys.forEach((id) => {
      DeleteUser.mutate(id);
    });
  };
  const paginatedData = leaves?.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const rowSelection = {
    selectedRowKeys,
    onChange: handleRowSelectionChange,
  };

  const columns = [
    {
      title: (
        <>
          <p>Submission Date</p>
          {selectedRowKeys.length > 0 && (
            <Button
              onClick={handleDeleteSelected}
              className="ml-4 bg-[#F9F5FF] border p-4 rounded-lg text-color-primary font-medium"
            >
              <FcFullTrash />
              Delete
            </Button>
          )}
        </>
      ),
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

  if (isLoading) return <Spin />;

  return leaves && leaves.length > 0 ? (
    <>
      <div className="flex flex-col gap-4 ">
        <Table
          columns={columns}
          dataSource={paginatedData}
          rowKey="id"
          pagination={false}
          rowSelection={rowSelection}
          scroll={{ x: "500" }}
        />
      </div>

      <div className="flex justify-end mt-4">
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={leaves.length}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
        />
      </div>
    </>
  ) : (
    <Empty description="No Leaves yet" />
  );
};

export default LeavesTable;
