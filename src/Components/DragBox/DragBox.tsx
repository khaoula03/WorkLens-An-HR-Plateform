import React, { useState } from "react";

import { InboxOutlined } from "@ant-design/icons";
import type { UploadProps } from "antd";
import { message, Upload } from "antd";
import { getPublicUrl, uploadimage } from "../../api/uploadImage";

const { Dragger } = Upload;
const DragBox = () => {
  const [jobPicture, setJobPicture] = useState<string | null>(null);

  const props: UploadProps = {
    name: "file",
    multiple: false,
    async onChange(info) {
      const { status } = info.file;

      if (status === "done") {
        //file is in our component
        const file = info.file.originFileObj;
        console.log(file);

        const filePath = await uploadimage(file);
        if (!filePath) return;
        const fileUrl = await getPublicUrl(filePath);
        console.log(fileUrl);
        setJobPicture(fileUrl);
        //message.success(`${info.file.name} file uploaded successfully.`);
      } else if (status === "error") {
        message.error(`${info.file.name} file upload failed.`);
      }
    },
    //to prevent the antd dragger from uploading automatically
    customRequest: ({ onSuccess }) => {
      setTimeout(() => {
        onSuccess?.("ok");
      }, 0);
    },
  };

  return (
    <div className="flex gap-2 justify-end ">
      {jobPicture && ( //if we have a file url
        <img
          src={jobPicture}
          alt="image"
          className="w-[64px] h-[64px] rounded-full"
        />
      )}

      <Dragger {...props}>
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">
          Click or drag file to this area to upload
        </p>
      </Dragger>
    </div>
  );
};

export default DragBox;
