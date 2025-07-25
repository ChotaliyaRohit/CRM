import React from 'react';
import { Breadcrumb } from 'antd/es';
import './breadcrumb.scss';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { useParams, usePathname } from 'next/navigation';

import { capitalizeFirstLetter, convertPathToTitle, formatModuleName } from '@/utils/functions/commonFunction';

interface MachineShopTableProps {
  breadCum?: string;
}

const BreadcrumbMain: React.FC<MachineShopTableProps> = ({ breadCum }: any) => {
  const themeColor = useSelector((state: any) => state.reduxData.theme);
  const pathname = usePathname();
  const queryParam = useParams()
  const dynamicPage = pathname?.includes('add') ? true : queryParam?.type; // Check if dynamic page
  const segmentBeforeView = (pathname?.includes('add') || queryParam?.type) ? pathname.split('/')[1] : null; // Extract word before 'view'
  const dynamicPath = pathname?.includes('add') ? 'Add' : queryParam?.type ? capitalizeFirstLetter(queryParam?.type as string) : null;
  const breadcrumbItems: any = [
    {
      title: <Link href={{ pathname: '/' }}>Dashboard</Link>,
      className: 'text-base dark:text-gray-dark',
    },

    dynamicPage && segmentBeforeView
      ? {
        title: <Link href={`/${segmentBeforeView}`}>{formatModuleName(segmentBeforeView)}
        </Link>,
        className: 'text-base dark:text-gray-dark',
      }
      : null,
    {
      title: dynamicPath || breadCum || convertPathToTitle(pathname),
      className: 'text-base font-semibold dark:text-white',
    },
  ].filter(Boolean);
  return <Breadcrumb className={`block-main__breadcrumb ${themeColor === 'dark' ? 'dark' : 'light'}`} items={breadcrumbItems} />;
};

export default BreadcrumbMain;
