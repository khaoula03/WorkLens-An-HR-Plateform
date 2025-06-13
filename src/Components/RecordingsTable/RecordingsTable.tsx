import React, { useEffect, useState } from "react";
import supabase from "../../../supabaseClient";
import {
  Table,
  Typography,
  Spin,
  Alert,
  Avatar,
  Modal,
  message,
  Tag,
} from "antd";
import dayjs from "dayjs";
import recordingIcon from "../../assets/icons/record.png";
import view from "../../assets/icons/view.png";
import reject from "../../assets/icons/reject.png";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteRecording } from "../../api/deleteRecording";

const { Title } = Typography;

const RecordingsTable: React.FC = () => {
  const queryClient = useQueryClient();
  useEffect(() => {
    const channel = supabase
      .channel("recordings-insert-channel")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "recordings",
        },
        (payload) => {
          console.log("📀 New recording added:", payload.new);
          queryClient.invalidateQueries(["recordings"]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedRecordingId, setSelectedRecordingId] = useState<string | null>(
    null
  );
  const [reportData, setReportData] = useState<any[]>([]);
  const [reportLoading, setReportLoading] = useState(false);

  // Fetch recordings from Supabase
  const {
    data: recordings = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["recordings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("recordings")
        .select(
          `
        id,
        recording_name,
        file_url,
        created_at,
        uploaded_by (
          id,
          name,
          email,
          avatar
        )
      `
        )
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  // Fetch reports for a recording
  const fetchReports = async (recordingId: string) => {
    setReportLoading(true);
    try {
      const { data, error } = await supabase
        .from("reports")
        .select("*")
        .eq("recording_id", recordingId);

      if (error) throw error;
      setReportData(data || []);
    } catch (err) {
      console.error("Error fetching report data", err);
    } finally {
      setReportLoading(false);
    }
  };

  // Delete recording
  const deleteRecordingMutation = useMutation({
    mutationFn: deleteRecording,
    onSuccess: () => {
      message.success("Recording deleted");
      queryClient.invalidateQueries(["recordings"]);
    },
    onError: (error) => {
      message.error(error.message);
    },
  });

  // Handle delete click
  const showDeleteConfirm = (record: any) => {
    Modal.confirm({
      title: "Are you sure you want to delete this recording?",
      okText: "Yes, delete it",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          await deleteRecordingMutation.mutateAsync(record.id);
        } catch (error) {
          console.error(error);
        }
      },
    });
  };

  // Handle view click
  const handleViewReports = async (record: any) => {
    setSelectedRecordingId(record.id);
    await fetchReports(record.id);
    setIsModalVisible(true);
  };

  // Table columns
  const columns = [
    {
      title: "Recording",
      dataIndex: "staticAvatar",
      key: "staticAvatar",
      render: () => <Avatar src={recordingIcon} className="w-12 h-12" />,
    },
    {
      title: "Recording Name",
      dataIndex: "recording_name",
      key: "recording_name",
      render: (text: string, record: any) => (
        <a href={record.file_url} target="_blank" rel="noopener noreferrer">
          {text}
        </a>
      ),
    },
    {
      title: "Uploaded on ",
      dataIndex: "created_at",
      key: "created_at",
      render: (date: string) => dayjs(date).format("YYYY-MM-DD"),
    },
    {
      title: "Uploaded by",
      key: "uploaded_by",
      render: (_: any, record: any) => {
        const uploader = record.uploaded_by;
        return (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Avatar src={uploader?.avatar || undefined}>
              {uploader?.email?.[0]?.toUpperCase()}
            </Avatar>
            <span>{uploader?.name || "Inconnu"}</span>
          </div>
        );
      },
    },
    {
      title: "Email",
      dataIndex: ["uploaded_by", "email"],
      key: "uploaded_by_email",
    },
    {
      title: "Actions",
      key: "actions",
      align: "center",
      width: 180,
      render: (_: any, record: any) => (
        <div className="flex items-center justify-center gap-4">
          <button onClick={() => handleViewReports(record)}>
            <img src={view} />
          </button>
          <button
            className="text-xl cursor-pointer"
            onClick={() => showDeleteConfirm(record)}
          >
            <img src={reject} />
          </button>
        </div>
      ),
    },
  ];

  if (isLoading) return <Spin />;
  if (isError) return <Alert message={error.message} type="error" />;

  return (
    <div style={{ maxWidth: 1280, margin: "auto" }}>
      <Title level={3}>All recordings</Title>
      <Table
        dataSource={recordings}
        columns={columns}
        rowKey={(record) => record.id}
        pagination={{ pageSize: 10 }}
      />

      {/* Reports Modal */}
      <Modal
        title="Attendance Report"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        width={1300}
      >
        {reportLoading ? (
          <Spin />
        ) : reportData.length === 0 ? (
          <Alert message="No report data found." type="info" />
        ) : (
          <Table
            dataSource={reportData}
            rowKey="id"
            pagination={false}
            columns={[
              {
                title: "Employee",
                width: 100,
                key: "avatar",
                render: (_: any, record: any) => {
                  const name = record?.name || record?.email || "";
                  const initials = name
                    .split(" ")
                    .map((word: string) => word[0])
                    .join("")
                    .toUpperCase();
                  return <Avatar>{initials}</Avatar>;
                },
              },
              { title: "Name", dataIndex: "name", key: "name", width: 400 },
              { title: "Email", dataIndex: "email", key: "email", width: 300 },
              { title: "Role", dataIndex: "role", key: "role", width: 250 },
              {
                title: "Department",
                dataIndex: "department",
                key: "department",
                width: 150,
              },
              {
                title: "Phone",
                dataIndex: "phone_number",
                key: "phone_number",
                width: 150,
              },
              {
                title: "Duration",
                dataIndex: "duration",
                key: "duration",
                width: 150,
              },
              {
                title: "Attendance",
                dataIndex: "attendance",
                key: "attendance",
                width: 150,
                render: (status: string) => {
                  const color = status === "Present" ? "green" : "red";
                  return <Tag color={color}>{status}</Tag>;
                },
              },
            ]}
          />
        )}
      </Modal>
    </div>
  );
};

export default RecordingsTable;
