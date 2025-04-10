import React, { useState } from "react";
import { deleteSubmission } from "../../api/deleteSubmission";
import { approveSubmission } from "../../api/approveSubmission";
import { Modal } from "antd";

const PopUp = ({ open, onOk, onCancel, actionType }) => {
  return (
    <div>
      <Modal
        title={
          actionType === "delete" ? "Delete Submission" : "Accept Submission"
        }
        open={open}
        onOk={onOk}
        onCancel={onCancel}
        okText={actionType === "delete" ? "Delete" : "Accept"}
        cancelText="Cancel"
        okButtonProps={{
          style: {
            backgroundColor: actionType === "delete" ? "#ff4d4f" : "#52c41a",
            borderColor: actionType === "delete" ? "#ff4d4f" : "#52c41a",
            color: "#fff",
          },
        }}
        cancelButtonProps={{
          style: {
            borderColor: "#d9d9d9",
            color: "#595959",
          },
        }}
      >
        <p>
          Are you sure you want to{" "}
          {actionType === "delete" ? "delete" : "accept"} this submission?
        </p>
      </Modal>
    </div>
  );
};

export default PopUp;
