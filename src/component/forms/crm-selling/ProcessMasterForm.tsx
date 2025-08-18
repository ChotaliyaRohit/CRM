// src/component/forms/masters/ProcessMasterForm.tsx
import React from 'react';
import { Typography, Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface ProcessMasterFormProps {
    form: any;
    disabled: boolean;
}

const ProcessMasterForm: React.FC<ProcessMasterFormProps> = ({ form, disabled }) => {
    return (
        <div >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label='Process Name'
                        name='processName'
                        disabled={disabled}
                        inputPlaceholder='Enter Process Name'
                        required
                        max={100}
                    />
                    <InputBox
                        label='Description'
                        name='processDescription'
                        disabled={disabled}
                        inputPlaceholder='Enter Description'
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        isTextArea
                        max={500}
                    />
                </Skeleton>
            </div>
        </div>
    );
};

export default ProcessMasterForm;
