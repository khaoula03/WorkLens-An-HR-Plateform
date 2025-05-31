import React from "react";
import { Table, Avatar, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import recording from "../../assets/icons/recording.png";
const { Text } = Typography;

// Types
interface FileRecord {
  key: string;
  fileName: string;
  createdAt: string;
  uploader: {
    name: string;
    email: string;
  };
}

interface FileTableProps {
  data: FileRecord[];
}

const RecordingsTable: React.FC<FileTableProps> = ({ data }) => {
  const columns: ColumnsType<FileRecord> = [
    {
      title: "File name",
      dataIndex: "fileName",
      key: "fileName",
      render: (text) => (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <img src={recording} alt="file icon" style={{ width: 24 }} />
          <span>{text}</span>
        </div>
      ),
    },
    {
      title: "Date uploaded",
      dataIndex: "createdAt",
      key: "createdAt",
    },
    {
      title: "Uploaded by",
      key: "uploader",
      dataIndex: "uploader",
      render: (uploader: FileRecord["uploader"]) => (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Avatar>
            {uploader.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()}
          </Avatar>
          <div>
            <div>{uploader.name}</div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {uploader.email}
            </Text>
          </div>
        </div>
      ),
    },
  ];

  return <Table columns={columns} dataSource={data} pagination={false} />;
};

export default RecordingsTable;
