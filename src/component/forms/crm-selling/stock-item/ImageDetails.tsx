import React from 'react';
import { Form, Typography, Skeleton, Switch, Button } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';

const { Title } = Typography;

interface ImageDetailsProps {
  form: any;
  disabled: boolean;
}

const ImageDetails: React.FC<ImageDetailsProps> = ({ form, disabled }) => {
  return (
    <div className="p-4">
      <div className="grid grid-cols-3 gap-x-6 gap-y-4">
        <Skeleton active={true} loading={false}>
          {/* Column 1 */}
          <InputBox
            disabled={false} // Auto-Generated
            label="Image URL"
            name="itemCode"
            inputPlaceholder="Auto Generated"
          />
       
          <InputBox
            disabled={disabled}
            label="Image Category"
            name="revisionNumber"
            inputPlaceholder="Revision Number"
          />
          <Form.Item name="allowJobWork" valuePropName="checked">
            <Switch disabled={disabled} /> Status
          </Form.Item>
 
        </Skeleton>
      </div>
    </div>
  );
};

export default ImageDetails;
