'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const RequestForQuotationListing = dynamic(() => import('@/component/pages/buying/RequestForQuotation/RequestForQuotationListing'), {
    loading: () => <Loader />,
    ssr: false
});

const page = () => {
    return (
        <RequestForQuotationListing />
    );
};

export default page;


