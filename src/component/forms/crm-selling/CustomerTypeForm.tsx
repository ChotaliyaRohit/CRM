// src/component/forms/masters/CustomerTypeForm.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';
import { commonOptions } from '@/utils/constant';

const { Title } = Typography;

interface CustomerTypeFormProps {
    form: any;
    disabled: boolean;
}

const CustomerTypeForm: React.FC<CustomerTypeFormProps> = ({ form, disabled }) => {
    return (
        <div >
            <div className="grid grid-cols-3 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label='Customer Type'
                        name='customerType'
                        disabled={disabled}
                        inputPlaceholder='Enter Customer Type'
                        required
                        max={100}
                    />
                    <InputBox
                        label='Description'
                        name='description'
                        disabled={disabled}
                        inputPlaceholder='Enter Description'
                        // rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        // isTextArea
                        max={500}
                    />
                    <InputBox
                        disabled={disabled}
                        label="Discount (%)"
                        name="discount"
                        inputPlaceholder="Discount"
                        validateAsNumber={false}
                        AllowFloatValue={true}
                        rules={[
                            { required: true, message: 'Quotation Validity is required!' },
                            { pattern: /^[0-9]*$/, message: 'Only numeric characters are allowed' },
                        ]}
                    />
                    {/* <SelectBox
                        keyField='value'
                        valueField='label'
                        label="Discount "
                        name="status"
                        disabled={disabled}
                        selectOptions={commonOptions} /> */}
                </Skeleton>
            </div>
        </div>
    );
};

export default CustomerTypeForm;
