'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const SupplierScorecardListing = dynamic(() => import('@/component/pages/buying/SupplierScorecard/SupplierScorecardListing'), {
    loading: () => <Loader />,
    ssr: false,
});

const page = () => {
    return (
        <SupplierScorecardListing />
    );
};

export default page;


