import React, { useState } from "react";
import { Upload, message, Card, Typography, Spin } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import type { UploadProps } from "antd";
import supabase from "../../../supabaseClient";
import { useQueryClient } from "@tanstack/react-query";

const { Dragger } = Upload;

const RecordingUploader: React.FC = () => {
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  const handleUpload = async (file: File) => {
    setLoading(true);
    setResult(null);

    try {
      // save recording in Supabase Storage
      const { data, error } = await supabase.storage
        .from("recordings")
        .upload(`recordings/${Date.now()}-${file.name}`, file);

      if (error) throw error;

      const filePath = data.path;

      // get Public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from("recordings").getPublicUrl(filePath);

      // setting apis accordingly to the file type (video/image)
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const isVideo = file.type.startsWith("video/");
      const apiEndpoint = isVideo
        ? `${API_BASE_URL}/api/presence/process_video`
        : `${API_BASE_URL} /api/image-presence/process_image`;

      // send file to AI Model
      const formData = new FormData();
      formData.append("video_file", file);

      const response = await fetch(apiEndpoint, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to process file");

      const detection = await response.json();
      setResult(detection);
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("Utilisateur non authentifié.");
      }
      // saving data in the supabase table
      await supabase.from("recordings").insert([
        {
          file_path: filePath,
          file_url: publicUrl,
          recording_name: file.name,
          uploaded_by: user.id,
          report: detection,
          created_at: new Date(),
        },
      ]);
      queryClient.invalidateQueries(["recordings"]);

      message.success("Upload & detection successful!");
    } catch (err: any) {
      console.error(err);
      message.error("Something went wrong during upload or detection.");
    } finally {
      setLoading(false);
    }

    return false; // prevent antd from auto-uploading
  };

  const props: UploadProps = {
    multiple: false,
    showUploadList: false,
    beforeUpload: handleUpload,
    accept: "image/*,video/*",
  };

  return (
    <>
      <Card style={{ maxWidth: 1280, margin: "40px auto" }}>
        <Dragger {...props} disabled={loading}>
          <p className="ant-upload-drag-icon w-full">
            <InboxOutlined />
          </p>
          <p className="ant-upload-text">
            Click or drag an image/video to upload
          </p>
          <p className="ant-upload-hint">
            It will be processed by the AI model to detect presence.
          </p>
        </Dragger>

        {loading && (
          <div style={{ marginTop: 24, textAlign: "center" }}>
            <Spin />
          </div>
        )}
      </Card>
    </>

    //{result && !loading && (
    ///</Card><div style={{ marginTop: 24 }}>
    ///</Card><Title level={5}>Detection Result:</Title>
    ///</Card><pre style={{ background: "#f5f5f5", padding: 12, borderRadius: 6 }}>
    ///</Card>{JSON.stringify(result, null, 2)}
    ///</Card></pre>
    ///</Card></div>
    ///</Card>)}
    //</Card>
  );
};

export default RecordingUploader;
