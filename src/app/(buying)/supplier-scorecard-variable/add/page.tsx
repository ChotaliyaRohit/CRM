'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const AddNewSupplierScroreCardVariable = dynamic(() => import('@/component/pages/buying/SupplierScorecardVariable/AddNewSupplierScroreCardVariable'), {
    loading: () => <Loader />,
    ssr: false,
});

const page = () => {
    return (
        <AddNewSupplierScroreCardVariable />
    );
};

export default page;


