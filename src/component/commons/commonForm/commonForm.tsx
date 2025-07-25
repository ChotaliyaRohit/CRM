import React, { useEffect, useState } from 'react';
import { Button, Drawer, Flex, Form } from 'antd/es';
import { useDispatch, useSelector } from 'react-redux';

import { closeIcon, loadIcon, saveIcon } from '@/utils/icons/icons';
import useIdStore from '@/hooks/useIdStore';
import useFetchData from '@/utils/api/customFetchData';
import { unset } from 'lodash';
import Loader from '@/component/commons/loader/Loader';
import { Loading3QuartersOutlined } from '@ant-design/icons';
import { usePathname } from 'next/navigation';
import { rolePermiListArray } from '@/utils/functions/commonFunction';
import { reduxSliceData, addCloseModal, closeModal, setActiveKey } from '@/redux/features/reduxData';

interface ModalProps {
  open: any;
  mdlTitle: string;
  btnSubmit: string;
  onFinish?: any;
  body?: any;
  closeName?: any;
  reset?: any;
  width?: any;
  form: any;
  initialValues?: any;
  setFileList?: any;
  loader?: boolean;
  onFinishFailed?: any
  commonState?: (data: any) => void; // Define as a function that takes an array
  selectedUnplannedKeys?: number[]
  handleButtonClick?: any;
  shouldButtonShow?: boolean;
  isApiCall?: boolean
}

const CommonForm: React.FC<ModalProps> = ({
  handleButtonClick,
  open,
  mdlTitle,
  body,
  onFinish,
  form,
  width,
  closeName,
  initialValues,
  setFileList,
  loader,
  onFinishFailed,
  commonState,
  selectedUnplannedKeys = [],
  shouldButtonShow = true,
  isApiCall = false,
}) => {
  const [formLoading, setFormLoading] = useState(false);
  const dispatch = useDispatch();
  const pathName = usePathname();
  const modals = useSelector((state: any) => state.modals);
  const { buttonLoad, fieldPermissions } = useSelector((state: any) => state.reduxData)
  const permission = !rolePermiListArray(fieldPermissions, 'UO');

  const handleFinish = async (data: any) => {

    if (formLoading) return;
    setFormLoading(true);
    try {
      await onFinish(data);
    } catch (error) {

      console.error("Error submitting form:", error);
    } finally {
      setTimeout(() => {
        setFormLoading(false);
      }, 2000);
    }
  };

  const onClose = () => {
    form.resetFields();
    if (setFileList) {
      setFileList([]);
    }
    dispatch(reduxSliceData({ key: 'unitStatus', data: true }));
    if (typeof commonState === 'function') {
      commonState([]); // Clear selected items
    }
    setTimeout(() => {

      dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))

    }, 100); // Adjust the delay time (1000ms = 1 second)

    form.resetFields();

    if (closeName) {
      dispatch(addCloseModal(closeName));
    } else {
      dispatch(closeModal());
    }
    dispatch(setActiveKey(['1']));
  };



  useEffect(() => {
    if (open) {
      // Use setTimeout to ensure the drawer content is rendered before scrolling
      setTimeout(() => {
        const drawerBody = document.querySelector('.form-drawer .ant-drawer-body');
        if (drawerBody) {
          drawerBody.scrollTo({
            top: 0, // Scroll to the top
            behavior: 'smooth', // Smooth scrolling for drawer content
          });
        }
      }, 100); // Small delay to ensure content is available
    }
  }, [open]);



  return (
    <>

      <Drawer
        title={mdlTitle}
        className="form-drawer dark:bg-black-900"
        width={width || 1000}
        onClose={onClose}
        open={open}
        styles={{
          body: {
            paddingBottom: 80,
          },
        }}
      >
        <Form
          form={form}
          layout="vertical"
          className={`main-form flex justify-between h-full flex-col ${loader ? 'loader_blur' : ''}`}
          initialValues={initialValues}
          onFinish={handleFinish}
          onFinishFailed={onFinishFailed}
        >
          {
            loader && <Loader />
          }


          {body}
          {shouldButtonShow && <Flex wrap className="gap-4 justify-end form-footer">
            <Button className="btn-outline" onClick={onClose}>
              {closeIcon}Cancel{' '}
            </Button>
            {modals.moveToQueue == true ?
              <>
                <Button disabled={loader || !selectedUnplannedKeys?.length || isApiCall} onClick={() => handleButtonClick("accept")} type="primary" htmlType="submit" className="btn-main">
                  {isApiCall ? loadIcon : saveIcon} Accept & Continue
                </Button>
                <Button disabled={loader || isApiCall} type="primary" onClick={() => handleButtonClick("skip")} htmlType="submit" className="btn-main">
                  {isApiCall ? loadIcon : saveIcon} Skip & Continue
                </Button>
              </>
              :
              pathName?.includes('machine-parts') ? <Button disabled={formLoading || loader || permission} type="primary" htmlType="submit" className="btn-main">
                {(formLoading || loader) ? loadIcon : saveIcon} Save{' '}
              </Button> : <Button disabled={formLoading || loader} type="primary" htmlType="submit" className="btn-main">
                {(formLoading || loader) ? loadIcon : saveIcon} Save{' '}
              </Button>}
          </Flex>}
        </Form>
      </Drawer>
    </>
  );
};

export default CommonForm;
