import React, { useEffect, useState } from "react";
import {
  Skeleton,
  Form,
  Button,
  message,
  Upload,
} from "antd/es";
import InputBox from "@/component/commons/commonInput/Input";
import CommonTableComponent from "@/component/commons/tableComponent/CommonTableComponent";
import { ProductImageDetailsColumns } from "@/component/columns/crm-selling/ProductImageDetailsColumns";
import { DUMMY_PRODUCT_IMAGE_DATA } from "@/dummyData";
import { COMMON_TEXTS } from "@/utils/enums";
import { useSelector } from "react-redux";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";

const LeadImageForm: React.FC<any> = ({ dynamicId, form, disabled, data, onFinish }: any) => {

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
  const { currentPageMode = null, tabWiseData } = useSelector((state: any) => state.reduxData);

  const handleRowSelect = (type: any) => (keys: any) => {
    setSelectedKeys((prev) => ({ ...prev, [type]: keys }));
  };

  const handleDelete = (key: React.Key) => {
    const updatedRequestData = tabWiseData.filter((item: any) => item.attachmentId
      !== key);
    const requestBody = { leadId: dynamicId, attachments: updatedRequestData }
    onFinish(requestBody, false);
  };

  const handleAdd = () => {
    form
      .validateFields(["itemImage", "description"])
      .then((values: any) => {
        let data = form.getFieldsValue(["itemImage", "description"]);

        const requestBody = {
          leadId: dynamicId,
          attachments: [
            {
              name: data?.itemImage[0].name,
              description: data?.description,
              isActive: true,
              attachmentId: 0,
            }, ...tabWiseData
          ],
        };
        onFinish(requestBody);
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
              required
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

      <CommonTableComponent
        selectedRowKeys={selectedKeys}
        onRowSelect={handleRowSelect}
        columns={ProductImageDetailsColumns()}
        data={tabWiseData?.length ? tabWiseData?.map((item: any) => ({
          key: item.attachmentId,
          ...item, // Spread the item to include all its properties
        })) : []}
        allowInlineEdit={currentPageMode !== COMMON_TEXTS.VIEW && true}
        allowRowSelect={!disabled && true}
        onDelete={handleDelete}
        deleteOnly={true}
      />
    </>
  );
};

export default LeadImageForm;
