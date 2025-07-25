'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const AddNewSupplierScroreCardCriteria = dynamic(() => import('@/component/pages/buying/SupplierScorecardCriteria/AddNewSupplierScroreCardCriteria'), {
    loading: () => <Loader />,
    ssr: false,
});

const page = () => {
    return (
        <AddNewSupplierScroreCardCriteria />
    );
};

export default page;


