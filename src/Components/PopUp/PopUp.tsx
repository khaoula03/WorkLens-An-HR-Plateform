import { Modal } from "antd";
import trash from "../../assets/icons/trash.png";
import yes from "../../assets/icons/yes.png";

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
        <div className="flex flex-col gap-4">
          {actionType === "delete" && <img src={trash} className="w-10 h-10" />}
          {actionType === "approved" && <img src={yes} className="w-10 h-10" />}
          <p>
            Are you sure you want to{" "}
            {actionType === "delete" ? "delete" : "accept"} this submission?
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default PopUp;
