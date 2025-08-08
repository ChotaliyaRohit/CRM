// src/component/forms/masters/ProcessRecipeMasterForm.tsx
import React from 'react';
import { Form, Typography, Skeleton, Switch } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';

const { Title } = Typography;

interface ProcessRecipeMasterFormProps {
    form: any;
    disabled: boolean;
}

const ProcessRecipeMasterForm: React.FC<ProcessRecipeMasterFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                   <SelectBox
                        disabled={disabled}
                        label="Item Code"
                        name="itemCode"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={false}
                        selectOptions={[
                            { value: '0001', label: '0001' },
                            { value: '0002', label: '0002' },
                        ]}
                        selectPlaceholder="Select Item Code"
                    />
                   <SelectBox
                        disabled={disabled}
                        label="Material Grade"
                        name="materialGrade"
                        keyField="value"
                        valueField="label"
                        mode={false}
                        required={false}
                        selectOptions={[
                            { value: 'Height', label: 'height' },
                            { value: 'Weight', label: 'weight' },
                        ]}
                        selectPlaceholder="Select Material Grade"
                    />
                    <Form.Item name="status" label="Status" valuePropName="checked" className="col-span-1">
                        <Switch disabled={disabled} />
                    </Form.Item>
                </Skeleton>
            </div>
        </div>
    );
};

export default ProcessRecipeMasterForm;
