import React, { use, useState } from 'react';
import { Form, Button, Flex, Layout, FormInstance } from 'antd/es';
import { closeIcon, loadIcon, saveIcon } from '@/utils/icons/icons';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../loader/Loader';
import {
  reduxSliceData,
  addCloseModal,
  closeModal,
  setActiveKey,
} from '@/redux/features/reduxData';
import { COMMON_TEXTS } from '@/utils/enums';
import { usePathname, useRouter } from 'next/navigation';

interface CommonFormForTabProps {
  form: FormInstance;
  body: React.ReactNode;
  shouldButtonShow?: boolean;
  onFinish: (data: any) => Promise<void>;
  closeName?: string;
  initialValues?: Record<string, any>;
  setFileList?: (list: any[]) => void;
  loader?: boolean;
  onFinishFailed?: (errorInfo: any) => void;
  commonState?: (data: any[]) => void;
  hasClass?: boolean;
}

const CommonFormForTab: React.FC<CommonFormForTabProps> = ({
  form,
  body,
  shouldButtonShow = true,
  onFinish,
  closeName,
  initialValues,
  setFileList,
  loader,
  onFinishFailed,
  commonState,
  hasClass,
}) => {
  const { currentPageMode = null } = useSelector((state: any) => state.reduxData);
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const [formLoading, setFormLoading] = useState(false);

  const handleFinish = async (data: any) => {
    form.validateFields();

    if (formLoading) return;
    setFormLoading(true);
    try {
      await onFinish(data);
    } catch (error) {
      console.error('Error submitting form:', error);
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
      commonState([]);
    }

    // setTimeout(() => {
    //   dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }));
    // }, 100);

    if (closeName) {
      dispatch(addCloseModal(closeName));
    } else {
      dispatch(closeModal());
    }
    dispatch(setActiveKey(['1']));
    router.push(`/${pathname.split('/')[1]}`);
  };

  return (
    <div className="inner-layout">
      <Layout
        style={{ minHeight: '100%' }}
        className="gap-4 bg-transparent layout-main"
      >
        <Form
          form={form}
          layout="vertical"
          className={`main-form flex justify-between h-full flex-col ${loader ? 'loader_blur' : ''
            }`}
          initialValues={initialValues}
          onFinish={handleFinish}
          onFinishFailed={onFinishFailed}
        >
          {loader && <Loader />}
          <div
            className={`${!hasClass ? 'p-4 bg-white shadow-md rounded-[1rem] mb-6' : ''}`}>
            {body}
            {shouldButtonShow && currentPageMode !== COMMON_TEXTS.VIEW && (
              <Flex
                className="mt-6 mb-6"
                style={{ justifyContent: 'flex-end', gap: '12px', }}
              >
                <Button className="btn-outline" onClick={onClose}>
                  {closeIcon}Cancel
                </Button>
                <Button
                  disabled={formLoading || loader}
                  type="primary"
                  htmlType="submit"
                  className="btn-main"
                >
                  {(formLoading || loader) ? loadIcon : saveIcon} Save
                </Button>
              </Flex>
            )}
          </div>
        </Form>
      </Layout>
    </div>
  );
};

export default CommonFormForTab;
