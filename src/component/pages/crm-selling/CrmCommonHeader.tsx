import { formatModuleName } from '@/utils/functions/commonFunction'
import { ReloadOutlined, PlusOutlined } from '@ant-design/icons'
import { Button, Flex } from 'antd/es'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useSelector } from 'react-redux'
import DeleteModal from '@/component/commons/deleteModal/DeleteModal'
import service from '@/component/commons/service/service'
import BreadcrumbMain from '@/component/commons/breadcrumbMain/breadcrumbMain'
import ListViewDropdown from './DynamicViewMenu'
import MoreOptionsDropdown from './MenuOptions'

const CrmCommonHeader = ({ isMajorModal, handleAddForm, breadCrum, isDynamicRoute = false }: any) => {
    const { currentModule, deleteModalId } = useSelector((state: any) => state.reduxData)
    const router = useRouter()
    return (
        <Flex wrap className='gap-4 items-center justify-between common-header mb-4' >
            <BreadcrumbMain breadCum={breadCrum} />
            {!isDynamicRoute && <div className="top-filter flex gap-3">
                <div className="flex gap-3">
                    <ListViewDropdown />
                    <Button className="btn-outline" icon={<ReloadOutlined />} />
                    <MoreOptionsDropdown />
                </div>
                {isMajorModal ? <Button type="primary"
                    icon={<PlusOutlined />}
                    className="btn-main" onClick={handleAddForm}>    Add {formatModuleName(currentModule)}
                </Button> : <Button
                    onClick={() => {
                        router.push(`/${currentModule?.toLowerCase()}/add/`)
                    }}
                    type="primary"
                    icon={<PlusOutlined />}
                    className="btn-main"
                >
                    Add {formatModuleName(currentModule)}
                </Button>}
            </div>}
            {
                deleteModalId &&
                <DeleteModal deleteUrl={service?.API_URL?.unitList?.listing} />
            }
        </Flex >
    )
}

export default CrmCommonHeader