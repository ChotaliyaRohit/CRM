import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';
import { PageProps } from '@/utils/interface/crm.interface';


const DynamicLeadPages = dynamic(
    () => import('@/component/pages/crm-selling/crm/lead/DynamicLead'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);
const Page = ({ params }: PageProps) => {
    return <DynamicLeadPages params={params} />;
};

export default Page;
