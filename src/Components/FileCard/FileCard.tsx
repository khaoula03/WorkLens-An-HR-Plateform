import { Card, Typography, Space, Spin } from "antd";
import { Link } from "react-router-dom";
import file from "../../assets/icons/file.png";
import { useQuery } from "@tanstack/react-query";
import { getResumeData } from "../../api/getResume";

////const handleDownload = (url: string) => {
//const link = document.createElement("a");
//link.href = url;
//link.download = "";
//document.body.appendChild(link);
//link.click();
//document.body.removeChild(link);
////};
const FileCard = ({
  fileName,
  fileUrl,
}: {
  fileName: string;
  fileUrl: string | null;
}) => {
  //const { data, isLoading, error } = useQuery({
  //queryKey: ["resume", id],
  //queryFn: () => getResumeData(id),
  //});
  //console.log(data);
  //
  //if (isLoading) return <Spin />;
  //if (error || !data?.fileUrl)
  //return <p className="text-lg font-medium text-red-400">No file found</p>;

  const handleCardClick = () => {
    if (fileUrl) {
      window.open(fileUrl, "_blank");
    }
  };
  //if (isLoading) {
  // return <Card loading style={{ width: 300, height: 100 }} />;
  // }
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
