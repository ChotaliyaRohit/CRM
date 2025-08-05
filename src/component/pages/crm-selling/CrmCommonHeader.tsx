import { formatModuleName } from '@/utils/functions/commonFunction'
import { ReloadOutlined, PlusOutlined, MenuOutlined, UserAddOutlined } from '@ant-design/icons'
import { Button, Divider, Drawer, Flex, Form, Skeleton } from 'antd'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import DeleteModal from '@/component/commons/deleteModal/DeleteModal'
import service from '@/component/commons/service/service'
import BreadcrumbMain from '@/component/commons/breadcrumbMain/breadcrumbMain'
import ListViewDropdown from './DynamicViewMenu'
import MoreOptionsDropdown from './MenuOptions'
import SelectBox from '@/component/commons/selectbox/selectbox'

const CrmCommonHeader = ({ isMajorModal, handleAddForm, breadCrum, isDynamicRoute = false }: any) => {
    const { currentModule, deleteModalId } = useSelector((state: any) => state.reduxData)
    const router = useRouter()

    const [isDrawerOpen, setIsDrawerOpen] = useState(false)

    const showDrawer = () => setIsDrawerOpen(true)
    const closeDrawer = () => setIsDrawerOpen(false)

    return (
        <Flex wrap className='gap-4 items-center justify-between common-header mb-4 p-4 rounded-10 shadow-md'>
            <BreadcrumbMain breadCum={breadCrum} />

            {!isDynamicRoute && (
                <div className="top-filter flex gap-3">
                    <div className="flex gap-3">
                        <ListViewDropdown />
                        <Button className="btn-outline" icon={<ReloadOutlined />} />
                        <MoreOptionsDropdown />
                        <Button
                            icon={<MenuOutlined />}
                            className="btn-outline"
                            onClick={showDrawer}
                        >
                            Open Drawer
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
                            className="btn-main"
                        >
                            Add {formatModuleName(currentModule)}
                        </Button>
                    )}
                </div>
            )}

            {deleteModalId && (
                <DeleteModal deleteUrl={service?.API_URL?.unitList?.listing} />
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
                 
                    <SelectBox
                      labelIcon={<UserAddOutlined/>}
                        label="Assigned To"
                        name="leadOwner"
                        keyField="value"
                        valueField="label"
                        required
                        selectOptions={[
                            { value: 'Height', label: 'height' },
                            { value: 'Weight', label: 'weight' },
                        ]}
                        selectPlaceholder="Select Assigned"
                    />

                    <SelectBox
                        label="Created By"
                        name="leadOwner"
                        keyField="value"
                        valueField="label"
                        required
                        selectOptions={[
                            { value: 'Height', label: 'height' },
                            { value: 'Weight', label: 'weight' },
                        ]}
                        selectPlaceholder="Select Creator"
                    />

                    <Divider></Divider>

                    <SelectBox
                        label="Tags"
                        name="leadOwner"
                        keyField="value"
                        valueField="label"
                        mode={true}
                        required
                        selectOptions={[
                            { value: 'Height', label: 'height' },
                            { value: 'Weight', label: 'weight' },
                        ]}
                        selectPlaceholder="Select Tags"
                    />
                </Skeleton>
                </div>
            </Drawer>
        </Flex>
    )
}

export default CrmCommonHeader
