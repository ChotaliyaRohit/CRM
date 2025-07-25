'use client'

import { Table } from 'antd/es'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ColumnsType, TableProps } from 'antd/es/table'


import { usePathname } from 'next/navigation'
import Loader from '../loader/Loader'
import { setSearchText, reduxSliceData, pagination } from '@/redux/features/reduxData'
interface TableComponentProps<T> {
  columns: ColumnsType<T>
  data: any
  expandable?: TableProps<T>['expandable']
  rowSelection?: TableProps<T>['rowSelection']
  rowClassName?: any
  paginationShow?: boolean
  className?: any
  defaultExpandAllRows?: any
  scroll?: any
}

const TableComponent = <T extends object>({
  columns,
  data,
  expandable,
  rowSelection,
  rowClassName,
  paginationShow,
  className,
  defaultExpandAllRows,
  scroll
}: TableComponentProps<T>) => {
  const dispatch = useDispatch()
  const [pageSize, setPageSize] = useState<any>(process.env.NEXT_PUBLIC_TABLE_PAGE)
  const activeTab = useSelector((state: any) => state.currentActiveTab)
  const { loadingApiStatus, historyId } = useSelector((state: any) => state.reduxData)
  const commonPagination = useSelector((state: any) => state.pagination)

  const [currentPage, setCurrentPage] = useState(1)
  const pathname = usePathname()
  const handlePageChange = (page: any, pageSize: any) => {
    dispatch(pagination({ pageIndex: page, pageSize }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setCurrentPage(page)
    setPageSize(pageSize)
    pathname?.includes('hmi-offline') && dispatch(setSearchText(''));
    dispatch(reduxSliceData({ key: 'isResetFilter', data: false }));
    // setLoading(true)
  }

  useEffect(() => {
    if (activeTab) {
      setPageSize(process.env.NEXT_PUBLIC_TABLE_PAGE)
    }
  }, [activeTab])

  const handleChange = (currentpagination: any, filters: any, sorter: any) => {
    const { current: pageIndex, pageSize } = currentpagination
    const sortColumn = sorter?.column?.dataIndex
    const sortOrder = sorter.order === 'descend' ? 'desc' : 'asc'

    const payload: any = { pageIndex, pageSize }

    if (sortColumn) {
      payload.sortColumn = sortColumn
      payload.sortOrder = sortOrder
    }
    dispatch(pagination(payload))
  }

  const handlePageSizeChange = (current: any, size: any) => {
    setPageSize(size)
  }


  useEffect(() => {
    if (!pathname?.includes('machine-shop-planning') && !historyId && commonPagination?.pageIndex == 1) {
      setCurrentPage(1)
    }
  }, [commonPagination]);

  const getColumns = () => {
    return [
      {
        title: '#',
        dataIndex: 'index',
        key: 'index',
        render: (text: any, record: any, index: any) =>
          pathname?.includes('machine-shop-planning') || pathname?.includes('scheduling-play-ground') ? currentPage * pageSize - pageSize + index + 1 : (commonPagination?.pageIndex - 1) * commonPagination?.pageSize + index + 1,
      },
      ...columns,
    ]
  }

  const totalRecords: any =
    data && data?.length > 0 && data[0]?.totalRecords !== undefined
      ? data[0]?.totalRecords
      : data?.length || 0
  return (
    <>
      <Table
        scroll={scroll ? { x: scroll } : undefined}
        defaultExpandAllRows={defaultExpandAllRows}
        expandable={expandable}
        columns={getColumns()}
        dataSource={data && data.length > 0 && !loadingApiStatus ? data : []}
        loading={{ spinning: !!loadingApiStatus, indicator: <Loader /> }}
        onChange={handleChange}
        {...(rowClassName && { rowClassName })}
        {...(rowSelection && { rowSelection })}
        pagination={
          paginationShow == false ? false :
            {
              total: totalRecords,
              current: currentPage,
              pageSize,
              pageSizeOptions: ['10', '50', '100', '500', '1000'],
              showSizeChanger: true,
              onChange: handlePageChange,
              onShowSizeChange: handlePageSizeChange,
              position: ['bottomCenter'],
              showQuickJumper: true,
            }
        }
        className={`block-table overflow-auto ${className}`}
      />

    </>
  )
}

export default TableComponent
