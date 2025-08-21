// src/component/forms/Industry.tsx
import React from 'react';
import { Form, Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface IndustryProps {
    form: any; // Ant Design form instance
    selectOptions: any[]; // Options for select inputs, if needed
}

const IndustryForm: React.FC<IndustryProps> = ({ form,selectOptions }) => {
    return (
        <div >
            <div className="grid grid-cols-2 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Industry"
                        name="name"
                        inputPlaceholder="Enter industry"
                        max={100}
                        required
                    />
                    {/* <InputBox
                        label="Display Order"
                        name="displayOrder"
                        required
                        inputPlaceholder="Enter display order"
                        validateAsNumber={false}
                        validateAsString={false}
                        max={5}
                        rules={[
                            {
                                pattern: /^[0-9]*$/,
                                message: 'Only numeric characters are allowed',
                            },
                        ]}
                    /> */}
                </Skeleton>
            </div>

            {/* <div className="grid grid-cols-1 gap-x-6 gap-y-4 mt-6">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        inputPlaceholder="Enter description"
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        isTextArea
                        label="Description"
                        name="description"
                        max={500}
                    />


                </Skeleton>
            </div> */}
        </div>
    );
};

export default IndustryForm;