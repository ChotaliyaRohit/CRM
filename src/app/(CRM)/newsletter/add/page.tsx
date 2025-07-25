// src/app/(main)/crm/campaign/[id]/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const DynamicNewsletter = dynamic(
    () => import('@/component/pages/crm-selling/crm/newsLetter/DynamicNewsLetter'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const Page = () => {
    return <DynamicNewsletter params={{ id: null }} />;
};

export default Page;