// src/app/crm/appointment/page.tsx
import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const ContactList = dynamic(
  () => import('@/component/pages/crm-selling/crm/contact/ContactList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <ContactList />;
};

export default page;