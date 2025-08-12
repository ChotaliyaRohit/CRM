import { formatModuleName } from '@/utils/functions/commonFunction'
import { ReloadOutlined, PlusOutlined, MenuOutlined } from '@ant-design/icons'
import { Button, Divider, Drawer, Flex, Skeleton } from 'antd/es'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import DeleteModal from '@/component/commons/deleteModal/DeleteModal'
import service from '@/component/commons/service/service'
import BreadcrumbMain from '@/component/commons/breadcrumbMain/breadcrumbMain'
import ListViewDropdown from './DynamicViewMenu'
import MoreOptionsDropdown from './MenuOptions'
import SelectBox from '@/component/commons/selectbox/selectbox'
import { CreatorIcon, TagIcon, UserIcon } from '@/utils/icons/icons'
import Input from 'antd/es/input/Input'
import { MODULES } from '@/utils/enums'
import FilterModal from '@/component/commons/modal/FilterModal'
import OpportunityItemFields from '@/component/forms/crm-selling/OpportunityItemFields'
import FollowUpForm from '@/component/forms/crm-selling/FollowUpFormFilds'
import { addOpenModal } from '@/redux/features/reduxData'
import CommonModal from '@/component/commons/modal/commonModal'

const CrmCommonHeader = ({ isMajorModal, handleAddForm, breadCrum, isDynamicRoute = false, fromModule, deleteUrl = null }: any) => {
    const { currentModule, deleteModalId } = useSelector((state: any) => state.reduxData)
    const router = useRouter()
    const dispatch = useDispatch();

    const [isDrawerOpen, setIsDrawerOpen] = useState(false)

    const showDrawer = () => setIsDrawerOpen(true)
    const closeDrawer = () => setIsDrawerOpen(false)

    return (
        <>
            <Flex wrap className='gap-4 items-center justify-between common-header mb-6 p-4 rounded-[1rem] shadow-md bg-white'>
                <BreadcrumbMain breadCum={breadCrum} />
                {fromModule === MODULES.LEAD && <Button onClick={() => dispatch(addOpenModal('commanModal'))}>Follow Up</Button>}

                {!isDynamicRoute && (
                    <div className="top-filter flex gap-3">
                        <div className="flex gap-3">
                            <div className="deadline-search-select">
                                <Input
                                    placeholder="Search..."
                                    value=""
                                    className="tabup-search"
                                />
                            </div>
                            <ListViewDropdown />
                            <Button className="btn-outline" icon={<ReloadOutlined />} />
                            <MoreOptionsDropdown />
                            <Button
                                icon={<MenuOutlined />}
                                className="btn-outline"
                                onClick={showDrawer}
                            >
                                Filters
                            </Button>
                        </div>

                        {isMajorModal ? (
                            <Button
                                type="primary"
                                icon={<PlusOutlined />}
                                className="btn-main"
                                onClick={handleAddForm}
                            >
                                Add {formatModuleName(currentModule)}
                            </Button>
                        ) : (
                            <Button
                                onClick={() => {
                                    router.push(`/${currentModule?.toLowerCase()}/add/`)
                                }}
                                type="primary"
                                icon={<PlusOutlined />}
                                className="btn-blue-gredient"
                            >
                                Add  {formatModuleName(currentModule)}
                            </Button>
                        )}
                    </div>
                )}

                {deleteModalId && deleteUrl && (
                    <DeleteModal deleteUrl={deleteUrl} />
                )}

                <Drawer
                    title="Advanced Filters"
                    placement="right"
                    className='custom-drawer filter-drawer'
                    onClose={closeDrawer}
                    open={isDrawerOpen}
                    width={400}
                >

                    <div className='grid grid-cols-1 gap-2'>
                        <Skeleton active={true} loading={false}>
                            <div className='icon-selector mb-3'>
                                <SelectBox
                                    labelIcon={UserIcon}
                                    label="Assigned To"
                                    name="leadOwner"
                                    keyField="value"
                                    valueField="label"
                                    required={false}
                                    selectOptions={[
                                        { value: 'Height', label: 'height' },
                                        { value: 'Weight', label: 'weight' },
                                    ]}
                                    selectPlaceholder="Select Assigned"
                                />
                            </div>

                            <div className='icon-selector mb-1'>
                                <SelectBox
                                    labelIcon={CreatorIcon}
                                    label="Created By"
                                    name="leadOwner"
                                    keyField="value"
                                    valueField="label"
                                    required={false}
                                    selectOptions={[
                                        { value: 'Height', label: 'height' },
                                        { value: 'Weight', label: 'weight' },
                                    ]}
                                    selectPlaceholder="Select Creator"
                                />
                            </div>

                            <Divider></Divider>

                            <div className='icon-selector'>
                                <SelectBox
                                    labelIcon={TagIcon}
                                    label="Tags"
                                    name="leadOwner"
                                    keyField="value"
                                    valueField="label"
                                    mode={true}
                                    required={false}
                                    selectOptions={[
                                        { value: 'Height', label: 'height' },
                                        { value: 'Weight', label: 'weight' },
                                    ]}
                                    selectPlaceholder="Select Tags"
                                />
                            </div>
                        </Skeleton>
                    </div>
                </Drawer>
            </Flex>
            <CommonModal
                className="edit-modal"
                title="Follow Up"
                body={
                    FollowUpForm()
                }
                onFinish={() => { }}
            />
        </>
    )
}

export default CrmCommonHeader
