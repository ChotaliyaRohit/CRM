import React from "react";
import {
  Skeleton,
  Form,
  Button,
  Upload,
  Divider,
  Space,
  message,
} from "antd/es";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import InputBox from "@/component/commons/commonInput/Input";
import CommonTableComponent from "@/component/commons/tableComponent/CommonTableComponent";
import { ProductImageDetailsColumns } from "@/component/columns/crm-selling/ProductImageDetailsColumns";
import { DUMMY_PRODUCT_IMAGE_DATA } from "@/dummyData";
import { COMMON_TEXTS } from "@/utils/enums";
import { useSelector } from "react-redux";

const OpportunitypImageForm: React.FC<any> = ({
  form,
  activePanels,
  onPanelChange,
  disabled,
}: any) => {
  const [selectedKeys, setSelectedKeys] = React.useState<React.Key[]>([]);
  const [tableData, setTableData] = React.useState(DUMMY_PRODUCT_IMAGE_DATA);
  const { currentPageMode = null } = useSelector((state: any) => state.reduxData);

  const handleRowSelect = (type: any) => (keys: any) => {
    setSelectedKeys((prev) => ({ ...prev, [type]: keys }));
  };
const handleDelete = (key: React.Key) => {
  setTableData((prev) => prev.filter((row) => row.key !== key));
};

  const handleAdd = () => {
    form
      .validateFields(["itemImage", "description"])
      .then((values: any) => {
        const newRow = {
          key: Date.now().toString(),
          no: tableData.length + 1,
          attachmentName: values.itemImage?.[0]?.name || "",
          description: values.description || "",
        };
        setTableData((prev) => [...prev, newRow]);
        form.resetFields(["itemImage", "description"]);
        message.success("Row added successfully");
      })
      .catch(() => {
        message.error("Please fill required fields");
      });
  };

  return (
    <>
      <div className="basicInfo bg-white p-4 rounded shadow">
        <Skeleton active={true} loading={false}>
          <Form
            form={form}
            layout="vertical"
            className="grid grid-cols-3 gap-4"
          >
            <Form.Item
              label="Item Image"
              name="itemImage"
              valuePropName="fileList"
              getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
              rules={[{ required: true, message: "Please upload an image" }]}
            >
              <Upload
                listType="picture"
                beforeUpload={() => false} // prevent auto upload
              >
                <Button icon={<UploadOutlined />} disabled={disabled}>
                  Upload
                </Button>
              </Upload>
            </Form.Item>

            <InputBox
              label="Description"
              name="description"
              inputPlaceholder="Description"
              validateAsNumber={false}
              validateAsString={false}
              max={50}
              disabled={disabled}
            />

            <Form.Item label=" ">
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleAdd}
                disabled={disabled}
              >
                Add
              </Button>
            </Form.Item>
          </Form>
        </Skeleton>
      </div>

      <Divider />

      <CommonTableComponent
        selectedRowKeys={selectedKeys}
        onRowSelect={handleRowSelect}
        columns={ProductImageDetailsColumns()}
        data={tableData}
        allowInlineEdit={currentPageMode !== COMMON_TEXTS.VIEW}
        allowRowSelect={true}
        onDelete={handleDelete}
        deleteOnly={true}
      />
    </>
  );
};

export default OpportunitypImageForm;
