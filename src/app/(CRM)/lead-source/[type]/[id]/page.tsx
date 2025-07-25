import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';
import { PageProps } from '@/utils/interface/crm.interface';

const DynamicLeadSourcePages = dynamic(
    () => import('@/component/pages/crm-selling/crm/leadSource/DynamicLeadSource'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const Page = ({ params }: PageProps) => {
    return <DynamicLeadSourcePages params={params} />;
};

export default Page;
