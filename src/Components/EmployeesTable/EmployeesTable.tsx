import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { Table, Spin, Empty, Pagination, message } from "antd";
import AvatarIcon from "../../assets/icons/avatar.png";
import { CloseCircleTwoTone, EyeOutlined } from "@ant-design/icons";
import { useState } from "react";
import TableTitle from "../TableTitle/TableTitle";
import PopUp from "../PopUp/PopUp";

import { getAllUsers } from "../../api/getUser";
import { deleteUser } from "../../api/deleteUser";

const EmployeesTable = () => {
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
  });

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionType, setActionType] = useState("");

  const handleConfirm = () => {
    if (!selectedUser?.id) {
      message.error("No user selected");
      return;
    }

    if (actionType === "delete") {
      DeleteUser.mutate(selectedUser.id);
    }

    setIsModalVisible(false); // Close the modal after action
  };

  const showModal = (user, action) => {
    setSelectedUser(user);
    setActionType(action);
    setIsModalVisible(true);
  };

  const DeleteUser = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      message.success("User deleted");
      queryClient.invalidateQueries(["users"]);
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
      align: "center",
      width: 180,
      render: (text, record) => (
        <div className="flex gap-6 items-center min-w-fit">
          <img
            src={record?.avatar || AvatarIcon}
            alt="avatar"
            className="min-w-14 h-14 rounded-[50%] object-cover"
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
      align: "center",
      width: 180,
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      align: "center",
      width: 180,
    },
    {
      title: "Hiring Date",
      dataIndex: "hiring_date",
      key: "hiring_date",
      align: "center",
      width: 180,
    },

    {
      title: "Actions",
      key: "actions",
      align: "center",
      width: 180,
      render: (text, record) => (
        <div className="flex gap-2 items-center justify-center">
          <button className="text-xl cursor-pointer">
            <img src="src\assets\icons\view.png" />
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

  const paginatedData = users?.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const totalUsers = users?.length;

  if (isLoading) return <Spin />;

  return users && users.length > 0 ? (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex gap-10 items-center">
          <p className="text-3xl font-semibold">All Users </p>
          <p className="text-xl  shadow-lg py-2 px-6 text-violet-700 font-semibold border border-violet-700 rounded-full bg-violet-100">
            {totalUsers} Users
          </p>
        </div>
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
          total={users.length}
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
    <Empty description="No employees yet" />
  );
};

export default EmployeesTable;
