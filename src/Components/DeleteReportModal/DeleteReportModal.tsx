import { Modal as AntModal, message } from "antd";
import { deleteRecording } from "../../api/deleteRecording";

const showDeleteConfirm = (record: any) => {
  AntModal.confirm({
    title: "Are you sure you want to delete this recording?",
    okText: "Yes, delete it",
    cancelText: "Cancel",
    onOk: async () => {
      try {
        await deleteRecording.mutateAsync(record.id);
        message.success("Recording deleted successfully");
      } catch (error) {
        message.error("Failed to delete recording");
        console.error(error);
      }
    },
  });
};
