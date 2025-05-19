import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Table,
  Tag,
  Spin,
  Empty,
  Pagination,
  message,
  Button,
  Select,
  Skeleton,
} from "antd";
import empty from "../../assets/icons/empty.png";
import { useState } from "react";
import dayjs from "dayjs";
import { FcFullTrash } from "react-icons/fc";
import { getAllLeaves, getLeavesByStatus } from "../../api/getLeaves";
import { deleteLeave } from "../../api/deleteLeave";
import { approveLeave } from "../../api/approveLeave";
import PopUp from "../../Components/PopUp/PopUp";
import { Link } from "react-router-dom";
import AvatarIcon from "../../assets/icons/avatar.png";
import ExportButton from "../../Components/ExportButton/ExportButton";
import Search from "antd/es/transfer/search";

const Leaves = () => {
  const queryClient = useQueryClient();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentLeave, setCurrentLeave] = useState(null);
  const [actionType, setActionType] = useState("");
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedType, setSelectedType] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [clickedButton, setClickedButton] = useState<
    "View All" | "Approved" | "Pending" | "Rejected"
  >("View All");
  const showClearAll = clickedButton !== "View All" || selectedType !== "All";
  const [searchTerm, setSearchTerm] = useState("");

  const { data: statusFilteredData } = useQuery({
    queryKey: ["leaves", clickedButton],
    queryFn: () => {
      if (clickedButton === "View All") return getAllLeaves();
      return getLeavesByStatus(clickedButton);
    },
    enabled: ["View All", "Approved", "Pending", "Rejected"].includes(
      clickedButton
    ),
  });
  const pageSize = 5;
  const rejectLeave = useMutation({
    mutationFn: deleteLeave,
    onSuccess: () => {
      message.success("Leave submission deleted");
      queryClient.invalidateQueries(["leaves"]);
    },
    onError: (error) => {
      message.error(error.message);
    },
  });
  const acceptLeave = useMutation({
    mutationFn: approveLeave,
    onSuccess: () => {
      message.success("Leave submission approved");
      queryClient.invalidateQueries(["leaves"]);
    },
    onError: (error) => {
      message.error(error.message);
    },
  });
  const { data: leaves, isLeavesLoading } = useQuery({
    queryKey: ["leaves"],
    queryFn: getAllLeaves,
  });
  if (isLeavesLoading) return <Skeleton active />;

  const handleConfirm = () => {
    if (!currentLeave?.id) {
      message.error("No Leave request selected");
      return;
    }
    if (actionType === "delete") {
      rejectLeave.mutate(currentLeave.id);
      setIsModalVisible(false); // Close only if delete
    } else if (actionType === "approved") {
      acceptLeave.mutate(currentLeave.id);
      setIsModalVisible(false); // Close after approve
    }
  };
  const showModal = (leave, action) => {
    setCurrentLeave(leave);
    setActionType(action);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false); // Close the modal
  };
  const handleRowSelectionChange = (selectedRowKeys) => {
    setSelectedRowKeys(selectedRowKeys);
  };
  const handleDeleteSelected = () => {
    if (selectedRowKeys.length === 0) {
      message.error("No leaves selected to delete.");
      return;
    }
    selectedRowKeys.forEach((id) => {
      rejectLeave.mutate(id);
    });
  };
  const handleClearAll = () => {
    setClickedButton("View All");
    setSelectedType("All");
    setCurrentPage(1);
  };
  const columns = [
    {
      title: (
        <>
          <span>Name</span>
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
    {
      title: "Actions",
      key: "actions",
      align: "center",
      width: 180,
      render: (text, record) => (
        <div className="flex items-center justify-center">
          <button
            className="text-xl cursor-pointer"
            onClick={() => showModal(record, "approved")}
          >
            <img src="src/assets/icons/approve.png" />
          </button>
          <button
            className="text-xl cursor-pointer"
            onClick={() => showModal(record, "delete")}
          >
            <img src="src/assets/icons/reject.png" />
          </button>
        </div>
      ),
    },
  ];

  if (isLeavesLoading) return <Spin />;

  const filteredLeaveRequests = statusFilteredData
    ?.filter((leave) => selectedType === "All" || leave.type === selectedType)
    ?.filter((leave) =>
      leave?.user?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  const paginatedData = filteredLeaveRequests?.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const rowSelection = {
    selectedRowKeys,
    onChange: handleRowSelectionChange,
  };
  const types = Array.from(new Set(leaves?.map((leave) => leave.type)));
  return leaves && leaves.length > 0 ? (
    <>
      <div className="flex flex-col gap-4 overflow-x-auto mt-[38px]">
        <ExportButton data={leaves} fileName="leaves.xlsx" />
        <div className="w-[300px] my-2">
          <Search
            placeholder="Search"
            allowClear
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center">
          <div className="flex items-center gap-4 justify-end">
            <span className="font-semibold text-lg text-color-primary">
              Filter by Type:
            </span>
            <Select
              showSearch
              value={selectedType}
              onChange={(value) => {
                setSelectedType(value);
                setCurrentPage(1);
              }}
              style={{ width: 150 }}
              placeholder="Select Type"
            >
              <Select.Option value="All">All</Select.Option>
              {types.map((type, index) => (
                <Select.Option key={index} value={type}>
                  {type}
                </Select.Option>
              ))}
            </Select>
          </div>
          {showClearAll && (
            <Button
              onClick={handleClearAll}
              className="ml-4 bg-[#FEE4E2] text-[#B42318] border-none font-semibold"
            >
              Clear All
            </Button>
          )}
        </div>
        <div className="w-full h-auto gap-6 flex mt-4">
          <button
            onClick={() => {
              setClickedButton("View All");
            }}
            className={`w-auto rounded-[6px] h-auto py-2 px-3 text-sm font-medium text-[#667085] ${
              clickedButton === "View All"
                ? "text-color-primary bg-[#F9F5FF]"
                : "text-[#667085]"
            }`}
          >
            <p>View All</p>
          </button>
          <button
            onClick={() => {
              setClickedButton("Approved");
            }}
            className={`w-auto rounded-[6px] h-auto py-2 px-3 text-sm font-medium text-[#667085] ${
              clickedButton === "Approved"
                ? "text-color-primary bg-[#F9F5FF]"
                : "text-[#667085]"
            }`}
          >
            <p>Approved</p>
          </button>
          <button
            onClick={() => {
              setClickedButton("Pending");
            }}
            className={`w-auto rounded-[6px] h-auto py-2 px-3 text-sm font-medium text-[#667085] ${
              clickedButton === "Pending"
                ? "text-color-primary bg-[#F9F5FF]"
                : "text-[#667085]"
            }`}
          >
            <p>Pending</p>
          </button>
          <button
            onClick={() => {
              setClickedButton("Rejected");
            }}
            className={`w-auto rounded-[6px] h-auto py-2 px-3 text-sm font-medium text-[#667085] ${
              clickedButton === "Rejected"
                ? "text-color-primary bg-[#F9F5FF]"
                : "text-[#667085]"
            }`}
          >
            <p>Rejected</p>
          </button>
        </div>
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
        <PopUp
          open={isModalVisible}
          onOk={handleConfirm}
          onCancel={handleCancel}
          actionType={actionType}
        />
      </div>
    </>
  ) : (
    <Empty description="No Leaves yet" />
  );
};

export default Leaves;
