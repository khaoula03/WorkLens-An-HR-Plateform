import React, { useEffect, useState } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { Image, Upload } from "antd";
import type { UploadFile } from "antd";
import supabase from "../../../supabaseClient";
interface ImageUploaderProps {
  setUploadedImageUrl: (url: string) => void;
  initialImageUrl?: string;
}
const SubmissionImageUploader: React.FC<ImageUploaderProps> = ({
  setUploadedImageUrl,
  initialImageUrl,
}) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  useEffect(() => {
    if (initialImageUrl) {
      setFileList([
        {
          uid: "-1",
          name: "Submission Image",
          status: "done",
          url: initialImageUrl,
        },
      ]);
    }
  }, [initialImageUrl]);
  const [error, setError] = useState("");

  const getBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as File);
    }
    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };

  const uploadImage = async (file: File) => {
    const fileExt = file.name.split(".").pop();
    const fileName = `profiles/submission-${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from("submissions")
      .upload(fileName, file);

    if (error) {
      setError(error.message);
      return "";
    }

    const { data: publicUrlData } = supabase.storage
      .from("submissions")
      .getPublicUrl(data.path);

    return publicUrlData?.publicUrl || "";
  };

  const customRequest = async ({ file, onSuccess, onError }: any) => {
    try {
      const url = await uploadImage(file as File);
      if (!url) throw new Error("No public URL");

      const newFile: UploadFile = {
        uid: Date.now().toString(),
        name: file.name,
        status: "done",
        url: url,
      };

      setFileList((prev) => [...prev, newFile]);
      setUploadedImageUrl(url);
      onSuccess("ok");
    } catch (err: any) {
      setError(err.message);
      onError(err);
    }
  };

  const uploadButton = (
    <button style={{ border: 0, background: "none" }} type="button">
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </button>
  );

  return (
    <>
      <Upload
        listType="picture-circle"
        fileList={fileList}
        onPreview={handlePreview}
        customRequest={customRequest}
        showUploadList={{ showRemoveIcon: true }}
        onRemove={(file) => {
          setFileList((prev) => prev.filter((f) => f.uid !== file.uid));
        }}
      >
        {fileList.length >= 1 ? null : uploadButton}
      </Upload>

      {previewImage && (
        <Image
          wrapperStyle={{ display: "none" }}
          preview={{
            visible: previewOpen,
            onVisibleChange: (visible) => setPreviewOpen(visible),
            afterOpenChange: (visible) => !visible && setPreviewImage(""),
          }}
          src={previewImage}
        />
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </>
  );
};

export default SubmissionImageUploader;
