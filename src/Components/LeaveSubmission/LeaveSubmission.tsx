import React from "react";
import { Modal, Form, Input, DatePicker, Select, message } from "antd";
import dayjs from "dayjs";
import supabase from "../../../supabaseClient";
import { useQueryClient } from "@tanstack/react-query";

const { RangePicker } = DatePicker;
const { TextArea } = Input;

const LeaveSubmission = ({ open, onCancel }) => {
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      const {
        dateRange,
        type,
        description,
      }: { dateRange: [any, any]; type: string; description: string } = values;

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) throw new Error("User not logged in");

      const { error } = await supabase.from("leaves").insert({
        employee_id: user.id,
        start_date: dayjs(dateRange[0]).format("YYYY-MM-DD"),
        end_date: dayjs(dateRange[1]).format("YYYY-MM-DD"),
        type,
        description,
      });

      if (error) throw error;

      message.success("Leave application submitted!");
      queryClient.invalidateQueries(["leaveCounts"]);
      queryClient.invalidateQueries(["userLeaves"]);
      form.resetFields();
      onCancel(); // close modal
    } catch (err) {
      message.error(err.message || "Submission failed");
    }
  };

  return (
    <Modal
      open={open}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      onOk={handleOk}
      okText="Apply"
      okButtonProps={{ style: { backgroundColor: "#7F56D9", color: "#fff" } }}
      title="Apply for Leave"
    >
      <Form layout="vertical" form={form}>
        <Form.Item
          name="dateRange"
          label="Leave Dates"
          rules={[{ required: true, message: "Please select a date range" }]}
        >
          <RangePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item
          name="type"
          label="Leave Type"
          rules={[{ required: true, message: "Please select leave type" }]}
        >
          <Select placeholder="Select a type">
            <Select.Option value="Personal">Personal</Select.Option>
            <Select.Option value="Sick">Sick</Select.Option>
            <Select.Option value="Casual">Casual</Select.Option>
            <Select.Option value="Vacation">Vacation</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
          rules={[{ required: true, message: "Please enter a description" }]}
        >
          <TextArea rows={8} style={{ width: "100%" }} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default LeaveSubmission;
