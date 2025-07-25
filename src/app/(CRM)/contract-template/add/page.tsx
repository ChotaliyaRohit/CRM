// src/app/(main)/crm/contract_template/[id]/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';
import { PageProps } from '@/utils/interface/crm.interface'; // Assuming this interface

const DynamicContractTemplate = dynamic(
    () => import('@/component/pages/crm-selling/crm/contractTemplate/DynamicContractTemplate'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const ContractTemplateDetailPage = ({ params }: PageProps) => {
    return <DynamicContractTemplate params={{ id: null }} />;
};

export default ContractTemplateDetailPage;