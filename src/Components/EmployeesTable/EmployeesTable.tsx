import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Table, Spin, Empty, Pagination, message, Button, Select } from "antd";
import AvatarIcon from "../../assets/icons/avatar.png";
import { useState } from "react";
import PopUp from "../PopUp/PopUp";
import { getAllUsers } from "../../api/getUser";
import { deleteUser } from "../../api/deleteUser";
import { Link } from "react-router-dom";
import { FcFullTrash } from "react-icons/fc";
import { DEPARTMENTS } from "../../Constants/Departments/Departments";
import { getAllJobs } from "../../api/getJobs";

const EmployeesTable = () => {
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
  });
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionType, setActionType] = useState("");
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All");
  const [selectedJob, setSelectedJob] = useState<string>("All");

  const handleDepartmentChange = (value: string) => {
    setSelectedDepartment(value);
    setCurrentPage(1); // reset the table to the first page upon filtering
  };
  const handleJobChange = (value: string) => {
    setSelectedJob(value);
    setCurrentPage(1);
  };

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
  const { data: jobs, isLoading: isJobsLoading } = useQuery({
    queryKey: ["jobs"],
    queryFn: getAllJobs,
  });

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
      DeleteUser.mutate(id);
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
          <div className="flex flex-col">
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
      title: "Hiring Date",
      dataIndex: "hiring_date",
      key: "hiring_date",
      align: "start",
      width: 180,
    },

    {
      title: "Actions",
      key: "actions",
      align: "center",
      width: 180,
      render: (text, record) => (
        <div className="flex items-center justify-center">
          <Link to={`/employee/${record.id}`}>
            <img src="src/assets/icons/view.png" alt="view" />
          </Link>
          <button
            className="text-xl cursor-pointer"
            onClick={() => showModal(record, "delete")}
          >
            <img src="src/assets/icons/reject.png" alt="delete" />
          </button>
        </div>
      ),
    },
  ];

  const filteredUsers = users
    ?.filter(
      (user) =>
        selectedDepartment === "All" || user.department === selectedDepartment
    )
    ?.filter((user) => selectedJob === "All" || user.specialty === selectedJob);

  const paginatedData = filteredUsers?.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const totalUsers = filteredUsers?.length;

  const rowSelection = {
    selectedRowKeys,
    onChange: handleRowSelectionChange,
  };

  if (isLoading) return <Spin />;

  return users && users.length > 0 ? (
    <>
      <div className="flex flex-col gap-4 ">
        <div className="flex gap-10 items-center">
          <p className="text-3xl font-semibold">All Users</p>
          <p className="text-xl shadow-sm py-2 px-6 text-color-primary font-semibold rounded-full bg-[#F9F5FF]">
            {totalUsers} Users
          </p>
        </div>

        <div className="flex items-center">
          <div className="flex items-center gap-4 ">
            <span className="font-semibold text-lg text-color-primary">
              Filter by Department:
            </span>
            <Select
              showSearch
              value={selectedDepartment}
              onChange={handleDepartmentChange}
              style={{ width: 200 }}
              placeholder="Select Department"
            >
              <Select.Option value="All">All</Select.Option>
              {DEPARTMENTS.map((department, index) => (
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
              style={{ width: 200 }}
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
