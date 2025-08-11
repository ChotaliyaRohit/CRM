import React, { useState } from 'react';
import { Form, Typography, Skeleton, Button, Upload, Checkbox, message } from 'antd/es';
import type { RcFile, UploadProps } from 'antd/es/upload';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { DeleteOutlined, UploadOutlined } from '@ant-design/icons';
import { ColumnsType } from 'antd/es/table';
import CommonTableComponent from '@/component/commons/tableComponent/CommonTableComponent';

const { Title } = Typography;

interface ImageDetailsFormProps {
  form: any;
  disabled: boolean;
}

interface ImageDataType {
  key: string;
  no: number;
  attachmentName: string;
  description: string;
  imageCategory: string; // Added imageCategory to the data type
}

// Columns for the image list table
const imageColumns = (form: any, disabled: boolean): ColumnsType<ImageDataType> => [
  {
    title: 'No.',
    dataIndex: 'no',
    key: 'no',
    width: 80,
  },
  {
    title: 'Attachment Name',
    dataIndex: 'attachmentName',
    key: 'attachmentName',
  },
  {
    title: 'Description',
    dataIndex: 'description',
    key: 'description',
  },
  {
    title: 'Image Category',
    dataIndex: 'imageCategory',
    key: 'imageCategory',
  },
  {
    title: 'Actions',
    key: 'actions',
    width: 80,
    render: (_, record, index) => (
      <Button
        type="text"
        icon={<DeleteOutlined className="text-red-500" />}
        onClick={() => {
          const currentList = form.getFieldValue('images');
          const newList = currentList.filter((item) => item.key !== record.key);
          form.setFieldsValue({ images: newList });
        }}
        disabled={disabled}
      />
    ),
  },
];

const ImageDetailsForm: React.FC<ImageDetailsFormProps> = ({ form, disabled }) => {
  const [fileList, setFileList] = useState<any[]>([]);

  // Custom upload logic
  const uploadProps: UploadProps = {
    onRemove: file => {
      const index = fileList.indexOf(file);
      const newFileList = fileList.slice();
      newFileList.splice(index, 1);
      setFileList(newFileList);
    },
    beforeUpload: file => {
      // Prevent automatic upload
      if (fileList.length > 0) {
        message.warning('Only one file can be uploaded at a time.');
        return Upload.LIST_IGNORE;
      }
      setFileList([...fileList, file]);
      return false; // Return false to prevent auto-upload
    },
    fileList,
  };

  const handleAddImage = () => {
    // Get current values from the form and the uploaded file
    const newImageFile = fileList[0];
    const newImageDescription = form.getFieldValue('newImageDescription');
    const newImageCategory = form.getFieldValue('newImageCategory');
    const images = form.getFieldValue('images') || [];

    if (newImageFile && newImageDescription && newImageCategory) {
      // Add the new image details to the form's list
      form.setFieldsValue({
        images: [
          ...images,
          {
            key: newImageFile.uid,
            no: images.length + 1,
            attachmentName: newImageFile.name,
            description: newImageDescription,
            imageCategory: newImageCategory,
          },
        ],
        // Reset the form fields for adding a new image
        newImageDescription: undefined,
        newImageCategory: undefined,
      });

      // Clear the uploaded file
      setFileList([]);
    } else {
      message.error('Please upload a file, add a description, and select a category.');
    }
  };

  return (
    <div className="p-4">
      {/* Upload/Add Form Section */}
      <Title level={4}>Image</Title>
      <div className="grid grid-cols-4 gap-x-6 gap-y-4 items-end mb-4">
        <Skeleton active={true} loading={false} className="col-span-full grid grid-cols-4 gap-x-6 gap-y-4">
          <Form.Item name="newImageFile" label="Image">
            <Upload {...uploadProps} maxCount={1} disabled={disabled}>
              <Button icon={<UploadOutlined />} disabled={disabled}>Upload</Button>
            </Upload>
          </Form.Item>
          <InputBox
            disabled={disabled}
            label="Description"
            name="newImageDescription"
            inputPlaceholder="Description"
          />
          <SelectBox
            disabled={disabled}
            label="Image Category"
            name="newImageCategory"
            keyField="value"
            valueField="label"
            selectOptions={[
              { value: 'Product', label: 'Product' },
              { value: 'Drawing', label: 'Drawing' },
              { value: 'Process', label: 'Process' },
            ]}
            selectPlaceholder="Select Category"
          />
          <Form.Item>
            <Button
              type="primary"
              onClick={handleAddImage}
              disabled={disabled}
            >
              Add
            </Button>
          </Form.Item>
        </Skeleton>
      </div>

      {/* Image List Table Section */}
      <Form.Item name="images">
        <CommonTableComponent
          columns={imageColumns(form, disabled)}
          data={form.getFieldValue('images') || []}
        />
      </Form.Item>
    </div>
  );
};

export default ImageDetailsForm;
