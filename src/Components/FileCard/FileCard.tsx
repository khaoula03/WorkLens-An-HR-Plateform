import { Card, Typography, Space } from "antd";
import file from "../../assets/icons/file.png";

const FileCard = ({
  fileName,
  fileUrl,
}: {
  fileName: string;
  fileUrl: string | null;
}) => {
  const handleCardClick = () => {
    if (fileUrl) {
      window.open(fileUrl, "_blank");
    }
  };

  return (
    <div>
      <Typography.Title level={5}>{fileName}</Typography.Title>

      <Card
        hoverable
        style={{ width: 450, borderRadius: 10, padding: 4 }}
        onClick={handleCardClick}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Space size="middle" align="center">
            <img src={file} className="w-[40px] h-[40px]" />
            <Space direction="vertical" size={0}>
              <Typography.Link className="text-color-primary font-medium">
                {fileName}
              </Typography.Link>
            </Space>
          </Space>
        </div>
      </Card>
    </div>
  );
};

export default FileCard;
