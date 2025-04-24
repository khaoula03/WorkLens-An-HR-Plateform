import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAllSubmissions } from "../../api/getSubmissions";
import { Table, Tag, Spin, Empty, Pagination, message } from "antd";
import AvatarIcon from "../../assets/icons/avatar.png";
import {
  CheckCircleTwoTone,
  CloseCircleTwoTone,
  EyeOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import TableTitle from "../TableTitle/TableTitle";
import PopUp from "../PopUp/PopUp";
import { deleteSubmission } from "../../api/deleteSubmission";
import { approveSubmission } from "../../api/approveSubmission";
import { Link } from "react-router-dom";

const RegistrationsTable = () => {
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const { data: submissions, isLoading } = useQuery({
    queryKey: ["submissions"],
    queryFn: getAllSubmissions,
  });

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentSubmission, setCurrentSubmission] = useState(null);
  const [actionType, setActionType] = useState("");

  const handleConfirm = () => {
    if (!currentSubmission?.id) {
      message.error("No submission selected");
      return;
    }

    if (actionType === "delete") {
      rejectSubmission.mutate(currentSubmission.id);
    } else if (actionType === "approved") {
      acceptSubmission.mutate(currentSubmission.id);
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

  const handleCancel = () => {
    setIsModalVisible(false); // Close the modal
  };

  const columns = [
    {
      title: "Name",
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
      title: "Role",
      dataIndex: "role",
      key: "role",
      align: "start",
      width: 180,
    },

    {
      title: "Submitted At",
      dataIndex: "created_at",
      key: "created_at",
      align: "start",
      width: 180,
      render: (date: string) => new Date(date).toLocaleString(),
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
            status === "pending"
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
        <div className="flex items-center justify-center">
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

  const paginatedData = submissions?.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  if (isLoading) return <Spin />;

  return submissions && submissions.length > 0 ? (
    <>
      <div className="flex flex-col gap-4">
        <TableTitle totalSubmissions={submissions.length} />
        <Table
          columns={columns}
          dataSource={paginatedData}
          rowKey="id"
          pagination={false}
          rowSelection={{ type: "checkbox" }}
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
      </div>
    </>
  ) : (
    <Empty description="No submissions for this job yet" />
  );
};

export default RegistrationsTable;
