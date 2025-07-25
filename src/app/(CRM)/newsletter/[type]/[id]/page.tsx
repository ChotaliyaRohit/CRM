// src/app/(main)/crm/campaign/[id]/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';
import { PageProps } from '@/utils/interface/crm.interface'; // Assuming this interface

const DynamicNewsletter = dynamic(
    () => import('@/component/pages/crm-selling/crm/newsLetter/DynamicNewsLetter'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);


const Page = ({ params }: PageProps) => {
    return <DynamicNewsletter params={params} />;
};

export default Page;