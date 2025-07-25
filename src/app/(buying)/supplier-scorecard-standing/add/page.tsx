'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const AddNewSupplierScroreCardStanding = dynamic(() => import('@/component/pages/buying/SupplierScorecardStanding/AddNewSupplierScroreCardStanding'), {
    loading: () => <Loader />,
    ssr: false,
});

const page = () => {
    return (
        <AddNewSupplierScroreCardStanding />
    );
};

export default page;


