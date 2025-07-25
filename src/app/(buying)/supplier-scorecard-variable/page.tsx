'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';
// import SupplierScorecardCriteriaListing from '@/component/pages/buying/SupplierScorecardCriteria/SupplierScorecardCriteriaListing';

const SupplierScorecardCriteriaListings = dynamic(() => import('@/component/pages/buying/SupplierScorecardVariable/SupplierScorecardVariableListing'), {
    loading: () => <Loader />,
    ssr: false
});

const page = () => {
    return (
        <SupplierScorecardCriteriaListings />
    );
};

export default page;


