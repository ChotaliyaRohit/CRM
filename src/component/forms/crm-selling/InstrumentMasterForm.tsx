// src/component/forms/masters/InstrumentMasterForm.tsx
import React from 'react';
import { Form, Typography, Skeleton, Switch } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface InstrumentMasterFormProps {
    form: any;
    disabled: boolean;
}

const InstrumentMasterForm: React.FC<InstrumentMasterFormProps> = ({ form, disabled }) => {
    return (
        <div className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        required
                        label='Instrument'
                        name='name'
                        disabled={disabled}
                        inputPlaceholder='Enter Instrument'
                        rows={4}
                        max={100}
                    />
                    <InputBox
                        required
                        label='Description'
                        name='description'
                        disabled={disabled}
                        inputPlaceholder='Enter Description'
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        // isTextArea
                        max={500}
                    />

                    {/* <Form.Item name="status" label="Status" valuePropName="checked" className="col-span-1">
                        <Switch disabled={disabled} />
                    </Form.Item> */}
                </Skeleton>
            </div>
        </div>
    );
};

export default InstrumentMasterForm;
