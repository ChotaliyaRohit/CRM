// src/component/forms/masters/ParameterMasterForm.tsx
import React from 'react';
import { Form, Typography, Skeleton, Switch } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface ParameterMasterFormProps {
    form: any;
    disabled: boolean;
}

const ParameterMasterForm: React.FC<ParameterMasterFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label='Parameter Name'
                        name='parameterName'
                        disabled={disabled}
                        inputPlaceholder='Enter Parameter Name'
                        required
                        max={100}
                    />
                    <InputBox
                        label='Description'
                        name='description'
                        disabled={disabled}
                        inputPlaceholder='Enter Description'
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        isTextArea
                        max={500}
                    />
                    <InputBox
                        label='Instrument'
                        name='instrument'
                        disabled={disabled}
                        inputPlaceholder='Enter Instrument'
                        rows={4}
                        max={100}
                    />
                    <Form.Item name="status" label="Status" valuePropName="checked" className="col-span-1">
                        <Switch disabled={disabled} />
                    </Form.Item>
                </Skeleton>
            </div>
        </div>
    );
};

export default ParameterMasterForm;
