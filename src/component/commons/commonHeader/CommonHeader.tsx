
import { Button, Dropdown, Flex } from 'antd/es'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useSelector } from 'react-redux'
import DeleteModal from '@/component/commons/deleteModal/DeleteModal'
import service from '@/component/commons/service/service'
import BreadcrumbMain from '@/component/commons/breadcrumbMain/breadcrumbMain'
import SelectBox from '@/component/commons/selectbox/selectbox'
import { DownOutlined, MoreOutlined, PlusOutlined, ReloadOutlined, UnorderedListOutlined } from '@ant-design/icons'
import { useDispatch } from 'react-redux'
import { addOpenModal, reduxSliceData } from '@/redux/features/reduxData'
import Link from 'next/link'


interface PropsCommonHeader {
  breadCrum?: any; // ideally define proper type instead of any[]
  modalOpenKey?: any;
  moreOutlinedBtn?: boolean;
  btnSaveText?: string;
  addButtonUrl?: any;
  buttonShowHide?: any;
}

// ProspectColumns = (): ColumnsType<ProspectDataType> => {


const CommonHeader: React.FC<PropsCommonHeader> = ({
  breadCrum,
  modalOpenKey,
  moreOutlinedBtn,
  btnSaveText,
  addButtonUrl,
  buttonShowHide
}) => {
  const dispatch = useDispatch()
  const { currentModule, deleteModalId } = useSelector((state: any) => state.reduxData)
  const router = useRouter()

  const handleMultiSelectChange = (value: any) => {
    if (value) {
      const modalTitles: { [key: string]: string } = {
        1: 'Get Items from BOM',
        2: 'Select Sales Order',
        3: 'Get Items from Product Bundle',
      };
      dispatch(reduxSliceData({ key: 'modalType', data: value }));
      dispatch(reduxSliceData({ key: 'modalTitleName', data: modalTitles[String(value)] }));
      dispatch(addOpenModal(modalOpenKey));
    }
  };

  const listViewData = {
    items: [
      { key: '1', label: 'List View' },
      { key: '2', label: 'Grid View' },
    ],
  };


  const buttonVisibility = Object.fromEntries(
    (buttonShowHide ?? []).map((item: any) => [item?.key, item?.show])
  );

  return (
    <>
      <div className='flex items-center justify-between mb-5 flex-wrap'>
        <Flex wrap className='gap-4 items-center justify-between common-header'>
          <BreadcrumbMain breadCum={breadCrum} />
          {deleteModalId &&
            <DeleteModal deleteUrl={service?.API_URL?.unitList?.listing} />}
        </Flex>
        <div className='flex items-center justify-between'>

          <div className='flex items-center gap-3 justify-end w-full'>

            {
              moreOutlinedBtn && <Button className='btn-outline'>{<MoreOutlined />}</Button>
            }
            {
              btnSaveText && <Button className='btn-main'>{btnSaveText}</Button>
            }
          </div>
        </div>


        <div className="top-filter flex gap-3">
          {buttonVisibility.ListViewDrop && (
            <Dropdown menu={listViewData}>
              <Button icon={<UnorderedListOutlined />} className="btn-outline btn-listview">
                List View <DownOutlined />
              </Button>
            </Dropdown>
          )}

          {buttonVisibility.ReloadOutlinedBtn && (
            <Button className="btn-outline" icon={<ReloadOutlined />} />
          )}

          {
            modalOpenKey && <SelectBox
              name="terms"
              keyField="key"
              valueField="label"
              style={{ maxWidth: "190px", width: "100%", }}
              mode={false}
              required={false}
              handleMultiSelectChange={handleMultiSelectChange}
              selectOptions={[
                { key: "1", label: "Bill of Material" },
                { key: "2", label: "Sales Order" },
                { key: "3", label: "Product Bundle" },
              ]}
              selectPlaceholder="Get Items Form"
            />
          }

          {buttonVisibility.MoreOutlinedBtn && (
            <Button className="btn-outline" icon={<MoreOutlined />} />
          )}

          {buttonVisibility.AddButton && (
            <Link href={addButtonUrl ? addButtonUrl : '#'}>
              <Button
                type="primary"
                icon={buttonVisibility.AddButtonText !== 'Save' && <PlusOutlined />}
                className="btn-main"
              >
                {buttonVisibility.AddButtonText}
              </Button>
            </Link>
          )}
        </div>

      </div>



    </>
  )
}

export default CommonHeader