// src/component/forms/AppointmentDetailsForm.tsx
import React from 'react';
import { Skeleton } from 'antd/es';

import {
    commonOptions, // For Status, Appointment With, Party, Calendar Event options
    timeZoneOptions, // For Scheduled Time's timezone, if needed (assuming from screenshot "Asia/Kolkata")
} from '@/utils/constant'; // Ensure these are defined in your constants
import Datepicker from '@/component/commons/commondatepicker/datepicker';
import InputBox from '@/component/commons/commonInput/Input';
import SelectBox from '@/component/commons/selectbox/selectbox';


const AppointmentDetailsForm: React.FC<any> = () => {
    return (
        <>
            <h2 className='form-title'>Appointment Details</h2>
            <div className="grid grid-cols-3 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <Datepicker
                        label="Scheduled Time"
                        name="scheduledTime"
                        required={true}
                        showTime={false} // Allows time selection
                        format="DD-MMM-YYYY HH:mm"
                        placeholder="Select date and time"
                    />
                    {/* <SelectBox
                        label="Timezone" // Assuming from "Asia/Kolkata" in screenshot
                        name="timezone"
                        keyField="value"
                        valueField="label"
                        selectOptions={timeZoneOptions || [{ value: 'Asia/Kolkata', label: 'Asia/Kolkata' }]}
                        selectPlaceholder="Select timezone"
                        required={false}
                    /> */}
                    <SelectBox
                        label="Status"
                        name="status"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions.filter(opt => ['Scheduled', 'Completed', 'Cancelled', 'Rescheduled'].includes(opt.label))} // Filter common options for statuses
                        selectPlaceholder="Select status"
                        required={true}
                    />
                </Skeleton>
            </div>
            <h2 className='form-title'>Customer Details</h2>

            <div className="grid grid-cols-3 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <InputBox
                        label="Name"
                        name="customerName"
                        inputPlaceholder="Enter customer name"
                        required={true}
                        max={100}
                    />
                    <InputBox
                        label="Phone Number"
                        name="phoneNumber"
                        inputPlaceholder="Enter phone number"
                        max={50}
                    />
                    <InputBox
                        label="Skype ID"
                        name="skypeId"
                        inputPlaceholder="Enter Skype ID"
                        max={100}
                    />
                    <InputBox
                        label="Email"
                        name="email"
                        inputPlaceholder="Enter email"
                        rules={[{ type: 'email', message: 'Please enter a valid email!' }]}
                        max={100}
                    />

                    <InputBox
                        inputPlaceholder="Enter additional details"
                        rows={4}
                        autoSize={{ minRows: 4, maxRows: 6 }}
                        isTextArea
                        label="Details"
                        name="details"
                        max={100}
                    />

                </Skeleton>
            </div>
            <h2 className='form-title '>Other Information</h2> {/* Span full width for sub-heading */}

            <div className="grid grid-cols-3 gap-x-6 gap-y-4">
                <Skeleton active={true} loading={false}>
                    <SelectBox
                        label="Linked Document"
                        name="linkedDocument"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Example: document links
                        selectPlaceholder="Select linked document"
                    />
                    <SelectBox
                        label="Appointment With"
                        name="appointmentWith"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Example: Users, Teams
                        selectPlaceholder="Select person/team"
                    />
                    <SelectBox
                        label="Calendar Event"
                        name="calendarEvent"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Example: Google Calendar, Outlook Calendar
                        selectPlaceholder="Select calendar event"
                    />
                    <SelectBox
                        label="Party"
                        name="party"
                        keyField="value"
                        valueField="label"
                        selectOptions={commonOptions} // Example: Contact, Lead, Prospect, Company
                        selectPlaceholder="Select party"
                    />
                </Skeleton >
            </div >

        </>
    );
};

export default AppointmentDetailsForm;