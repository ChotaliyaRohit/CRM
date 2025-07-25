'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';
import { PageProps } from '@/utils/interface/crm.interface'; // Assuming this interface

const Component = dynamic(
    () => import('@/component/pages/crm-selling/selling/rawMaterialSpecification/DynamicPage'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const Page = ({ params }: PageProps) => {
    return <Component params={params} />;
};

export default Page;