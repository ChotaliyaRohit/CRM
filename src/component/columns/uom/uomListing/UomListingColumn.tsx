import { Checkbox, Space } from "antd";
import { HeartOutlined, CommentOutlined } from "@ant-design/icons";
import InputBox from "@/component/commons/commonInput/Input";

export const UomColumns = () => {
  return [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      editable: true,
      inputComponent: InputBox,
      inputProps: {
        inputPlaceholder: "Enter ID",
        validateAsString: true,
        required: true,
        max: 180,
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      editable: false,
      render: (value: string) => <span>{value}</span>, // e.g., 'Disabled', 'Enabled'
    },
    {
      title: "UOM Name",
      dataIndex: "uomName",
      key: "uomName",
      editable: true,
      inputComponent: InputBox,
      inputProps: {
        inputPlaceholder: "Enter UOM Name",
        validateAsString: true,
        required: true,
      },
    },
    {
      title: " ",
      key: "actions",
      render: (_: any, record: any) => (
        <Space>
          <span>{record.daysAgo}</span>
          <CommentOutlined />
          <HeartOutlined />
        </Space>
      ),
    },
  ];
};
export const UomConversionFactorColumn = () => {
  return [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      editable: true,
      inputComponent: InputBox,
      inputProps: {
        inputPlaceholder: "Enter ID",
        validateAsString: true,
        required: true,
        max: 180,
      },
    },
   
    {
      title: "Category Name",
      dataIndex: "uomName",
      key: "uomName",
      editable: true,
      inputComponent: InputBox,
      inputProps: {
        inputPlaceholder: "Enter UOM Name",
        validateAsString: true,
        required: true,
      },
    },
    {
      title: " ",
      key: "actions",
      render: (_: any, record: any) => (
        <Space>
          <span>{record.daysAgo}</span>
          <CommentOutlined />
          <HeartOutlined />
        </Space>
      ),
    },
  ];
};
