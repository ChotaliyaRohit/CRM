// src/app/crm/appointment/[eventType]/[id]/page.tsx
import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const DynamicAppointmentPages = dynamic(
    () => import('@/component/pages/crm-selling/crm/appointment/DynamicAppointment'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const page = () => {
    return <DynamicAppointmentPages />;
};

export default page;