import React, { useEffect, useState } from "react";
import { Upload, Button } from "antd";
import { UploadOutlined, FileOutlined } from "@ant-design/icons";
import type { UploadFile } from "antd/es/upload/interface";
import supabase from "../../../supabaseClient";

interface ResumeUploaderProps {
  setUploadedResumeUrl: (url: string) => void;
  initialResumeUrl?: string;
}
const ResumeUploader: React.FC<ResumeUploaderProps> = ({
  setUploadedResumeUrl,
  initialResumeUrl,
}) => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [error, setError] = useState("");
  // If editing, load the existing file into fileList
  useEffect(() => {
    if (initialResumeUrl) {
      setFileList([
        {
          uid: "-1",
          name: "Resume",
          status: "done",
          url: initialResumeUrl,
          icon: <FileOutlined />,
        },
      ]);
      setUploadedResumeUrl(initialResumeUrl);
    }
  }, [initialResumeUrl, setUploadedResumeUrl]);

  const uploadResume = async (file: File) => {
    const fileExt = file.name.split(".").pop();
    const fileName = `resumes/resume-${Date.now()}.${fileExt}`;

    const { data: uploadData, error } = await supabase.storage
      .from("resumes")
      .upload(fileName, file);

    if (error || !uploadData?.path) {
      setError(error?.message || "Upload failed");
      return "";
    }

    const { data: publicUrlData } = supabase.storage
      .from("resumes")
      .getPublicUrl(uploadData.path);

    console.log("Upload data:", uploadData);
    return publicUrlData?.publicUrl || "";
  };

  const customRequest = async ({ file, onSuccess, onError }: any) => {
    try {
      const url = await uploadResume(file as File);
      if (!url) throw new Error("No public URL");

      const newFile: UploadFile = {
        uid: Date.now().toString(),
        name: file.name,
        status: "done",
        url: url,
      };

      setFileList([newFile]); // Only allow 1 file
      setUploadedResumeUrl(url);
      onSuccess("ok");
    } catch (err: any) {
      setError(err.message);
      onError(err);
    }
  };

  return (
    <>
      <Upload
        customRequest={customRequest}
        fileList={fileList}
        onRemove={() => {
          setFileList([]);
          setUploadedResumeUrl("");
        }}
        listType="picture"
        showUploadList={{
          showRemoveIcon: true,
          showPreviewIcon: false,
        }}
      >
        {fileList.length < 1 && (
          <Button icon={<UploadOutlined />} type="primary">
            Upload Resume
          </Button>
        )}
      </Upload>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </>
  );
};

export default ResumeUploader;
