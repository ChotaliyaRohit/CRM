'use client';

import React from 'react';
import { Button } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';

import { importIcon, timeIcon } from '@/utils/icons/icons';
import useFetchData from '@/utils/api/customFetchData';
import { generateExportFilename } from '@/utils/functions/commonFunction';
import exportFileName from './ExportFileName';
import { addOpenModal, reduxSliceData } from '@/redux/features/reduxData';
import service from '../service/service';

const excludedPaths = [
  '/manage-daily-production-mail', '/manage-planning-log', '/batch-timing', '/machine-shop-of',
  '/manage-additional-shift',
  '/manage-shift-management',
  '/manage-downtime-reason-work-center', '/manage-dispatch-to', '/manage-weekly-off', '/manage-hmi-badge', '/manage-pre-process', '/manage-pre-function',
  '/manage-unplanned-production-reason', '/asst-manager-master', '/manage-cell', '/manage-driver', '/manage-special-working-day', '/manage-document-type', '/hmi-production', '/role-permission', '/user-permission', '/fields-management'
];

const ImportFormatButton = ({ pathname, permission }: any) => {
  const { getExport }: any = useFetchData()

  const { userRoleTab, companyDetails = null } = useSelector((state: any) => state.reduxData)
  const dispatch = useDispatch();

  if (excludedPaths.includes(pathname)) {
    return null;
  }
  const handleImport = () => {
    dispatch(addOpenModal('import'));
  };
  const handleImportFormat = async () => {
    const matchedItem = exportFileName.find((item: any) => item.url === pathname);
    const fileExportName: any = matchedItem?.name;
    const queryParams = { fileType: fileExportName };
    const dataFilter = await getExport(service.API_URL.common.donwloadTemplate, queryParams, "GET");


    let fileName = generateExportFilename(fileExportName, 'xlsx')
    const url = window.URL.createObjectURL(new Blob([dataFilter?.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleHistory = (id: any) => {
    dispatch(reduxSliceData({ key: 'historyId', data: id }))
    dispatch(reduxSliceData({ key: 'allHistory', data: true }))
  }

  return (
    <>
      {
        permission && pathname != '/hmi-offline' && pathname != '/manage-subscription' &&
        <Button type="link" className="btn-blank" onClick={handleImportFormat} >
          Download Format
        </Button>
      }
      {
        (pathname === '/machine-parts' || pathname === '/machine-shop-planning') &&
        <Button title='History' className="btn-outline" onClick={() => handleHistory('all')}>{timeIcon}</Button>
      }
      {pathname != '/machine-shop-planning' && pathname != '/manage-subscription' && permission &&
        <Button icon={importIcon} className="btn-outline" onClick={handleImport}>
          Import
        </Button>}
      {permission && pathname === '/manage-subscription' && (companyDetails?.ispremise || !companyDetails) &&
        <Button icon={importIcon} className="btn-outline" onClick={handleImport}>
          Import
        </Button>}
    </>
  );
};

export default ImportFormatButton;
