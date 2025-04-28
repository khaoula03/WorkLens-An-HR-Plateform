import { Modal } from "antd";
import trash from "../../assets/icons/trash.svg";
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
          {actionType === "delete" && (
            <div className="bg-white absolute -top-[3rem] right-[50%] translate-x-1/2 rounded-[50%] w-20 h-20 flex justify-center items-center ">
              <img src={trash} alt="trash icon" className="w-16" />
            </div>
          )}
          {actionType === "approved" && (
            <div className="bg-white absolute -top-[3rem] right-[50%] translate-x-1/2 rounded-[50%] w-20 h-20 flex justify-center items-center ">
              <img src={yes} alt="accept icon" className="w-12" />
            </div>
          )}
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
