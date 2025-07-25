'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const SupplierScorecardStandingListing = dynamic(() => import('@/component/pages/buying/SupplierScorecardStanding/SupplierScorecardStandingListing'), {
    loading: () => <Loader />,
    ssr: false
});

const page = () => {
    return (
        <SupplierScorecardStandingListing />

    );
};

export default page;


