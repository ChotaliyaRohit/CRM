// src/app/crm/appointment/page.tsx
import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const AppointmentList = dynamic(
  () => import('@/component/pages/crm-selling/crm/appointment/AppointmentList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <AppointmentList />;
};

export default page;