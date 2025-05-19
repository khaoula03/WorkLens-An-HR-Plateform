import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getAllSubmissions,
  getSubmissionsByStatus,
} from "../../api/getSubmissions";
import {
  Table,
  Tag,
  Spin,
  Empty,
  Pagination,
  message,
  Button,
  Select,
} from "antd";
import AvatarIcon from "../../assets/icons/avatar.png";
import empty from "../../assets/icons/empty.png";
import { useState } from "react";
import PopUp from "../PopUp/PopUp";
import { deleteSubmission } from "../../api/deleteSubmission";
import { approveSubmission, updateUserInfo } from "../../api/approveSubmission";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import ApproveModal from "../ApproveModal/ApproveModal";
import { FcFullTrash } from "react-icons/fc";
import { getAllJobs } from "../../api/getJobs";
import { getMe } from "../../api/getMe";
import Search from "antd/es/transfer/search";

const RegistrationsTable = () => {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;
  const { data: submissions, isLoading } = useQuery({
    queryKey: ["submissions"],
    queryFn: getAllSubmissions,
  });
  const { data: jobs, isLoading: isJobsLoading } = useQuery({
    queryKey: ["jobs"],
    queryFn: getAllJobs,
  });
  const { data: currentUser, isLoading: isUserLoading } = useQuery({
    queryKey: ["currentUser"],
    queryFn: getMe,
  });
  const isAdmin = currentUser?.role === "admin";
  const [clickedButton, setClickedButton] = useState<
    "View All" | "Approved" | "Pending" | "Rejected"
  >("View All");
  const { data: statusFilteredData, isLoading: isFilteredLoading } = useQuery({
    queryKey: ["submissions", clickedButton],
    queryFn: () => {
      if (clickedButton === "View All") return getAllSubmissions();
      return getSubmissionsByStatus(clickedButton);
    },
    enabled: ["View All", "Approved", "Pending", "Rejected"].includes(
      clickedButton
    ),
  });
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentSubmission, setCurrentSubmission] = useState(null);
  const [actionType, setActionType] = useState("");
  const [isApproveModalVisible, setIsApproveModalVisible] = useState(false);
  const [ApproveLoading, setApproveLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedJob, setSelectedJob] = useState<string>("All");
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All");
  const showClearAll =
    clickedButton !== "View All" ||
    selectedJob !== "All" ||
    selectedDepartment !== "All";
  const [searchTerm, setSearchTerm] = useState("");

  const handleJobChange = (value: string) => {
    setSelectedJob(value);
    setCurrentPage(1);
  };
  const handleConfirm = () => {
    if (!currentSubmission?.id) {
      message.error("No submission selected");
      return;
    }
    if (actionType === "delete") {
      rejectSubmission.mutate(currentSubmission.id);
      setIsModalVisible(false); // Close only if delete
    } else if (actionType === "approved") {
      setIsModalVisible(false); // Close the confirmation
      setIsApproveModalVisible(true); // Open hiring modal
    }
  };
  const showModal = (submission, action) => {
    setCurrentSubmission(submission);
    setActionType(action);
    setIsModalVisible(true);
  };
  const rejectSubmission = useMutation({
    mutationFn: deleteSubmission,
    onSuccess: () => {
      message.success("Submission deleted");
      queryClient.invalidateQueries(["submissions"]);
    },
    onError: (error) => {
      message.error(error.message);
    },
  });
  const acceptSubmission = useMutation({
    mutationFn: approveSubmission,
    onSuccess: () => {
      message.success("Submission approved");
      queryClient.invalidateQueries(["submissions"]);
    },
    onError: (error) => {
      message.error(error.message);
    },
  });
  const handleHiringSubmit = async (values) => {
    try {
      setApproveLoading(true);
      await updateUserInfo(currentSubmission?.email, values);
      await acceptSubmission.mutateAsync(currentSubmission?.id); // Approve AFTER hiring info
      message.success("Hiring details saved & submission approved");
      queryClient.invalidateQueries(["submissions"]);
      setIsApproveModalVisible(false);
    } catch {
      message.error("Failed to save hiring details");
    } finally {
      setApproveLoading(false);
    }
  };
  const handleCancel = () => {
    setIsModalVisible(false); // Close the modal
  };
  const handleRowSelectionChange = (selectedRowKeys) => {
    setSelectedRowKeys(selectedRowKeys);
  };
  const handleDeleteSelected = () => {
    if (selectedRowKeys.length === 0) {
      message.error("No users selected to delete.");
      return;
    }
    selectedRowKeys.forEach((id) => {
      rejectSubmission.mutate(id);
    });
  };
  const handleClearAll = () => {
    setClickedButton("View All");
    setSelectedJob("All");
    setSelectedDepartment("All");
    setCurrentPage(1);
  };

  const baseColumns = [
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
      dataIndex: "full_name",
      key: "full_name",
      align: "start",
      width: 400,
      render: (text, record) => (
        <div className="flex gap-6 items-center min-w-fit">
          <img
            src={record?.profile_image || AvatarIcon}
            alt="avatar"
            className="min-w-10 h-10 rounded-full object-cover"
          />
          <div className="flex flex-col ">
            <p className="font-semibold">{text}</p>
            <p className="text-gray-500 text-sm">
              {record?.job || "No job title"}
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      align: "start",
      width: 180,
    },

    {
      title: "Submitted At",
      dataIndex: "created_at",
      key: "created_at",
      align: "start",
      width: 180,
      render: (date: string) => dayjs(date).format("YYYY-MM-DD"),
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
          {status === "Approved" && "✅"}
          {status === "Rejected" && "❌ "}
          {status === "Pending" && "⏳"}
          {status}
        </Tag>
      ),
    },
  ];
  //only the admin has access to the actions
  const adminActionsColumn = {
    title: "Actions",
    key: "actions",
    align: "center",
    width: 180,
    render: (text, record) => (
      <div className="flex items-center justify-center">
        <Link to={`/submissions/${record.id}`}>
          <img src="src/assets/icons/view.png" />
        </Link>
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
  };
  //if its an admin then show actions , else dont
  const columns = isAdmin ? [...baseColumns, adminActionsColumn] : baseColumns;
  const enrichedSubmissions = statusFilteredData
    ?.filter((sub) => {
      // If not admin, only return submissions by current user
      if (!isAdmin) return sub.email === currentUser?.email;
      return true; // for admin, keep all
    })
    ?.map((sub) => {
      const jobMatch = jobs?.find((job) => job.title === sub.job);
      return {
        ...sub,
        department: jobMatch?.department || "Unknown", // enrich with department info
      };
    });
  if (isLoading || isUserLoading) return <Spin />;

  const filteredSubmissions = enrichedSubmissions
    ?.filter(
      (sub) =>
        selectedDepartment === "All" || sub.department === selectedDepartment
    )
    ?.filter((sub) => selectedJob === "All" || sub.job === selectedJob)
    ?.filter((sub) => {
      if (!searchTerm) return true;

      const lowerSearch = searchTerm.toLowerCase();
      return (
        sub.full_name?.toLowerCase().includes(lowerSearch) ||
        sub.email?.toLowerCase().includes(lowerSearch)
      );
    });

  const paginatedData = filteredSubmissions?.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const rowSelection = {
    selectedRowKeys,
    onChange: handleRowSelectionChange,
  };
  const departments = Array.from(new Set(jobs?.map((job) => job.department)));
  if (isLoading) return <Spin />;
  return submissions && submissions.length > 0 ? (
    <>
      <div className="flex flex-col gap-4 overflow-x-auto">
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
              Filter by Department:
            </span>
            <Select
              showSearch
              value={selectedDepartment}
              onChange={(value) => {
                setSelectedDepartment(value);
                setCurrentPage(1);
              }}
              style={{ width: 150 }}
              placeholder="Select Department"
            >
              <Select.Option value="All">All</Select.Option>
              {departments.map((department, index) => (
                <Select.Option key={index} value={department}>
                  {department}
                </Select.Option>
              ))}
            </Select>
            <span className="font-semibold text-lg text-color-primary">
              Filter by Job:
            </span>
            <Select
              showSearch
              value={selectedJob}
              onChange={handleJobChange}
              style={{ width: 180 }}
              placeholder="Select Job"
              loading={isJobsLoading}
            >
              <Select.Option value="All">All</Select.Option>
              {jobs?.map((job) => (
                <Select.Option key={job.id} value={job.title}>
                  {job.title}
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
          total={submissions.length}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
        />
        <PopUp
          open={isModalVisible}
          onOk={handleConfirm}
          onCancel={handleCancel}
          actionType={actionType}
        />
        <ApproveModal
          open={isApproveModalVisible}
          onCancel={() => setIsApproveModalVisible(false)}
          onSubmit={handleHiringSubmit}
          loading={ApproveLoading}
        />
      </div>
    </>
  ) : (
    <Empty image={empty} description="No submissions for this job yet" />
  );
};

export default RegistrationsTable;
