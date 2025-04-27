import React from "react";
import { Modal, Form, Input, DatePicker } from "antd";
import dayjs from "dayjs";

const ApproveModal = ({ open, onCancel, onSubmit, loading }) => {
  const [form] = Form.useForm();
  const handleOk = () => {
    form.validateFields().then((values) => {
      onSubmit({
        ...values,
        hiring_date: dayjs(values.hiring_date).format("YYYY-MM-DD"),
      });
      form.resetFields();
    });
  };
  return (
    <Modal
      open={open}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      onOk={handleOk}
      okText="Save"
      okButtonProps={{
        style: {
          backgroundColor: "#7F56D9",
          color: "#fff",
        },
      }}
      confirmLoading={loading}
      title="Hiring Approval"
    >
      <Form layout="vertical" form={form}>
        <Form.Item
          name="hiring_date"
          label="Hiring Date"
          rules={[{ required: true, message: "Please select hiring date" }]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item
          name="department"
          label="Department"
          rules={[{ required: true, message: "Please enter department" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="rate_per_month"
          label="Rate per Month"
          rules={[{ required: true, message: "Please enter rate" }]}
        >
          <Input type="number" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ApproveModal;
