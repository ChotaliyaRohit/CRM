// src/component/forms/AppointmentQuickAddForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';
import Datepicker from '@/component/commons/commondatepicker/datepicker';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox'; // Ensure these are defined in your constants

const AppointmentQuickAddForm = () => {

    return (
        <>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <Datepicker
                        label="Scheduled Time"
                        name="scheduledTime"
                        required={true}
                        showTime={false} // Allows time selection
                        format="DD-MMM-YYYY HH:mm"
                        placeholder="Select date and time"
                    />

                    <SelectBox
                        required={true}
                        label="Status"
                        name="status"
                        keyField="value"
                        valueField="label"
                        selectOptions={['Scheduled', 'Completed', 'Cancelled', 'Rescheduled'].map((status) => ({ value: status, label: status }))} // Filter common options for statuses
                        selectPlaceholder="Select status"
                    />

                    <InputBox
                        required
                        label="Name"
                        name="customerName"
                        inputPlaceholder="Enter customer name"
                        max={100}
                    />

                    <InputBox
                        isEmail
                        required
                        label="Email"
                        name="email"
                        inputPlaceholder="Enter email"
                        max={100}
                    />

                </Skeleton>
            </div>

        </>
    );
};

export default AppointmentQuickAddForm;