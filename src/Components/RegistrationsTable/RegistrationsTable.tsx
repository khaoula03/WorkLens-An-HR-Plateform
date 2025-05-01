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
import TableTitle from "../TableTitle/TableTitle";
import PopUp from "../PopUp/PopUp";
import { deleteSubmission } from "../../api/deleteSubmission";
import { approveSubmission, updateUserInfo } from "../../api/approveSubmission";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import ApproveModal from "../ApproveModal/ApproveModal";
import { FcFullTrash } from "react-icons/fc";
import { getAllJobs } from "../../api/getJobs";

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
  const [clickedButton, setClickedButton] = useState<
    "View All" | "Approved" | "Pending"
  >("View All");
  const { data: statusFilteredData, isLoading: isFilteredLoading } = useQuery({
    queryKey: ["submissions", clickedButton],
    queryFn: () => {
      if (clickedButton === "View All") return getAllSubmissions();
      return getSubmissionsByStatus(clickedButton);
    },
    enabled: ["View All", "Approved", "Pending"].includes(clickedButton),
  });
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentSubmission, setCurrentSubmission] = useState(null);
  const [actionType, setActionType] = useState("");
  const [isApproveModalVisible, setIsApproveModalVisible] = useState(false);
  const [ApproveLoading, setApproveLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedJob, setSelectedJob] = useState<string>("All");
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All");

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
    } else if (actionType === "approved") {
      acceptSubmission.mutate(currentSubmission.id, {
        onSuccess: () => {
          // Then show hiring details modal
          setIsApproveModalVisible(true);
        },
      });
    }
    setIsModalVisible(false); // Close the modal after action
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
      message.success("Hiring details saved");
      queryClient.invalidateQueries(["submissions"]); // refresh table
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
      dataIndex: "full_name",
      key: "full_name",
      align: "start",
      width: 400,
      render: (text, record) => (
        <div className="flex gap-6 items-center min-w-fit">
          <img
            src={record?.avatar || AvatarIcon}
            alt="avatar"
            className="min-w-10 h-10 rounded-full object-cover"
          />
          <div className="flex flex-col ">
            <p className="font-semibold">{record?.name}</p>
            <p> {text}</p>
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
      title: "Job",
      dataIndex: "job",
      key: "job",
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
          color={
            status === "Pending"
              ? "orange"
              : status === "Approved"
              ? "green"
              : "red"
          }
        >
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
        <div className="flex items-center justify-center ">
          <Link to={`/submissions/${record.id}`}>
            <img src="src\assets\icons\view.png" />
          </Link>
          <button
            className="text-xl cursor-pointer"
            onClick={() => showModal(record, "approved")}
          >
            <img src="src\assets\icons\approve.png" />
          </button>
          <button
            className="text-xl cursor-pointer"
            onClick={() => showModal(record, "delete")}
          >
            <img src="src\assets\icons\reject.png" />
          </button>
        </div>
      ),
    },
  ];
  const enrichedSubmissions = statusFilteredData?.map((sub) => {
    const jobMatch = jobs?.find((job) => job.title === sub.job);
    return {
      ...sub,
      department: jobMatch?.department || "Unknown",
    };
  });
  const filteredSubmissions = enrichedSubmissions
    ?.filter(
      (sub) =>
        selectedDepartment === "All" || sub.department === selectedDepartment
    )
    ?.filter((sub) => selectedJob === "All" || sub.job === selectedJob);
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
        <TableTitle totalSubmissions={submissions.length} />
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
              status = "pending";
            }}
            className={`w-auto rounded-[6px] h-auto py-2 px-3 text-sm font-medium text-[#667085] ${
              clickedButton === "Pending"
                ? "text-color-primary bg-[#F9F5FF]"
                : "text-[#667085]"
            }`}
          >
            <p>Pending</p>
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
