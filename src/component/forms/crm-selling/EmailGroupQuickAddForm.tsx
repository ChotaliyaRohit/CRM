// src/component/forms/AppointmentQuickAddForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import InputBox from '@/component/commons/commonInput/Input';

const EmailGroupQuickAddForm = () => {

    return (
        <>
            <div className="grid grid-cols-1 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Title"
                        name="title"
                        inputPlaceholder="Enter Title"
                        rules={[{ required: true, message: 'Title is required!' }]}
                        max={100}
                    />

                </Skeleton>

            </div>

        </>
    );
};

export default EmailGroupQuickAddForm;
