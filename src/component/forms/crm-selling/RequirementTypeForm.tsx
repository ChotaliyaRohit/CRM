// src/component/forms/masters/RequirementTypeForm.tsx
import React from 'react';
import { Form, Typography, Skeleton, Switch } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const { Title } = Typography;

interface RequirementTypeFormProps {
    form: any;
    disabled: boolean;
}

const RequirementTypeForm: React.FC<RequirementTypeFormProps> = ({ form, disabled }) => {
    return (
        <div >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label='Requirement Type'
                        name='requirementType'
                        disabled={disabled}
                        inputPlaceholder='Enter Requirement Type'
                        required
                        max={100}
                    />


                </Skeleton>
            </div>
        </div>
    );
};

export default RequirementTypeForm;
