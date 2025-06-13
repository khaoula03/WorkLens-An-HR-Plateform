import { Link, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { GetSubmissionsById } from "../../api/getSubmissions";
import { Table, Tag, Spin, Empty, Pagination, message } from "antd";
import AvatarIcon from "../../assets/icons/avatar.png";
import view from "../../assets/icons/view.png";
import approve from "../../assets/icons/approve.png";
import reject from "../../assets/icons/reject.png";
import dayjs from "dayjs";
import { useState } from "react";
import TableTitle from "../TableTitle/TableTitle";
import PopUp from "../PopUp/PopUp";
import { deleteSubmission } from "../../api/deleteSubmission";
import { approveSubmission } from "../../api/approveSubmission";

const TableComponent = () => {
  const queryClient = useQueryClient();

  const { id: jobId } = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const { data: submissions, isLoading } = useQuery({
    queryKey: ["submissions", jobId],
    queryFn: () => GetSubmissionsById(jobId!),
    enabled: !!jobId,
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
            src={record?.profile_image || AvatarIcon}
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
      title: "Phone Number",
      dataIndex: "phone_number",
      key: "phone_number",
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
        <div className="flex items-center justify-center ">
          <Link to={`/submissions/${record.id}`}>
            <img src={view} />
          </Link>
          <button
            className="text-xl cursor-pointer"
            onClick={() => showModal(record, "approved")}
          >
            <img src={approve} />
          </button>
          <button
            className="text-xl cursor-pointer"
            onClick={() => showModal(record, "delete")}
          >
            <img src={reject} />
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
      <TableTitle totalSubmissions={submissions.length} />
      <Table
        columns={columns}
        dataSource={paginatedData}
        rowKey="id"
        pagination={false}
        rowSelection={{ type: "checkbox" }}
      />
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

export default TableComponent;
