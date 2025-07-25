'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const SupplierScorecardCriteriaListing = dynamic(() => import('@/component/pages/buying/SupplierScorecardCriteria/SupplierScorecardCriteriaListing'), {
    loading: () => <Loader />,
    ssr: false
});

const page = () => {
    return (
        <SupplierScorecardCriteriaListing />

    );
};

export default page;


