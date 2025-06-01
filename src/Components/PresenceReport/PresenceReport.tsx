import React, { useEffect, useState } from "react";
import supabase from "../../../supabaseClient";
import { Table, Typography, Spin, Alert } from "antd";

const { Title } = Typography;

const PresenceReport: React.FC = () => {
  const [employeeData, setEmployeeData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data: reports, error } = await supabase
          .from("reports")
          .select("id, data");
        if (error) throw error;

        if (!reports || reports.length === 0) {
          setEmployeeData([]);
          setLoading(false);
          return;
        }

        // Extract employee info from all reports
        const allEmployees = reports.flatMap((report: any) => {
          // Assuming report.data is JSON stored as object or JSON string
          const reportData =
            typeof report.data === "string"
              ? JSON.parse(report.data)
              : report.data;

          // Adjust "employees" path based on your actual JSON structure
          return reportData.results || [];
        });

        setEmployeeData(allEmployees);
      } catch (err: any) {
        console.error(err);
        setError("Erreur lors de la récupération des données.");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const columns = [
    {
      title: "Employee",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Department",
      dataIndex: "department",
      key: "department",
    },
    {
      title: "Hours spent",
      dataIndex: "duration",
      key: "duration",
    },
  ];

  if (loading) return <Spin />;
  if (error) return <Alert message={error} type="error" />;

  return (
    <div style={{ maxWidth: 900, margin: "auto" }}>
      <Title level={3}>Présence des employés détectés</Title>
      <Table
        dataSource={employeeData}
        columns={columns}
        rowKey={(record) => record.email} // or another unique id
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};

export default PresenceReport;
