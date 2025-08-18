'use client'

import { Table, Button, Space,  Form, Input,  Popconfirm, message } from 'antd/es'
import {  CheckOutlined, CloseOutlined } from '@ant-design/icons'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { ColumnsType, TableProps } from 'antd/es/table'
import { usePathname } from 'next/navigation'
import Loader from '../loader/Loader'
import { setSearchText, reduxSliceData, pagination } from '@/redux/features/reduxData'
import { DndProvider} from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import _ from 'lodash'
import { DraggableBodyRow } from './DraggableBodyRow'
import { deleteIcon, editIcon, vieweyeIcon } from '@/utils/icons/icons'


interface EditableCellProps extends React.HTMLAttributes<HTMLElement> {
  editing: boolean;
  dataIndex: string;
  title: any;
  record: any;
  index: number;
  children: React.ReactNode;
  inputComponent?: React.ComponentType<any>;
  inputProps?: any;
}

const EditableCell: React.FC<EditableCellProps> = ({
  editing,
  dataIndex,
  title,
  record,
  index,
  children,
  inputComponent: InputComponent,
  inputProps,
  ...restProps
}) => {
  const NodeToRender = InputComponent || Input;

  const rules = inputProps?.rules ? [...inputProps.rules] : [];

  if (inputProps?.required) {
    rules.push({
      required: true,
      message: `Please Input ${title}!`,
    });
  }

  if (inputProps?.validateAsString) {
    rules.push({
      validator: (_: any, value: any) => {
        if (value === undefined || value === null || value === '') {
          return Promise.resolve(); // Allow empty if not required, 'required' rule handles emptiness
        }
        if (!/^[a-zA-Z\s]*$/.test(value)) {
          return Promise.reject(new Error('Only strings are allowed, no numbers.'));
        }
        return Promise.resolve();
      },
    });
  }

  if (inputProps?.validateAsNumber) {
    rules.push({
      validator: (_: any, value: any) => {
        if (value === '' || value === null || value === undefined) {
          return
        }

        const isNumbers = /^\d+$/.test(value);
        if (!isNumbers && !inputProps?.AllowFloatValue) {
          return Promise.reject(new Error('Allow valid number'));
        }

        return Promise.resolve();
      },
    });
  }

  if (inputProps?.max) {
    rules.push({
      validator: (_: any, value: any) => {
        if (value && String(value).trim().length > inputProps.max) {
          return Promise.reject(new Error(`Maximum ${inputProps.max} characters allowed`));
        }
        return Promise.resolve();
      },
    });
  }

  if (inputProps?.validateNoSpecialChars) {
    rules.push({
      validator: (_: any, value: any) => {
        if (value === undefined || value === null || value === '') {
          return Promise.resolve();
        }
        const hasInvalidSpecialChars = /[^a-zA-Z0-9-_ ]/.test(value);
        if (hasInvalidSpecialChars) {
          return Promise.reject(
            new Error('Special characters other than hyphen (-) and underscore (_) are not allowed.')
          );
        }
        return Promise.resolve();
      },
    })
  }

  return (
    <td {...restProps}>
      {editing ? (
        <Form.Item
          name={dataIndex}
          style={{ margin: 0 }}
          rules={rules} // Use the dynamically built rules array
          valuePropName={inputProps?.valuePropName || 'value'}
        >
          <NodeToRender
            {...inputProps}
            inputPlaceholder={inputProps?.inputPlaceholder || `Enter ${title}`}
            label={inputProps?.label || ''}
            selectOptions={inputProps?.selectOptions}
            keyField={inputProps?.keyField}
            valueField={inputProps?.valueField}

          />
        </Form.Item>
      ) : (
        children
      )}
    </td>
  );
};

// --- Main Table Component ---
interface TableComponentProps<T> {
  columns: any; // Use the new EditableColumnType
  data: any; // Use T[] for better type safety
  expandable?: TableProps<T>['expandable']
  rowSelection?: TableProps<T>['rowSelection']
  rowClassName?: any
  paginationShow?: boolean
  className?: any
  defaultExpandAllRows?: any
  scroll?: any
  allowInlineEdit?: boolean;
  onInlineEditClick?: (record: T) => void;
  onSaveInlineEdit?: (updatedRecord: T) => Promise<void>;
  allowRowSelect?: boolean; // NEW PROP: To enable row selection
  onRowSelect?: (selectedRowKeys: React.Key[], selectedRows: T[]) => void; // NEW PROP: Callback for row selection
  selectedRowKeys?: React.Key[]; // NEW PROP: Controlled selected row keys (optional)
  onDelete?: (key: React.Key) => void; // NEW PROP: Callback for delete action
  deleteOnly?: boolean; // NEW PROP: If true, only delete action is allowed
  isDrag?: boolean; // NEW PROP: To enable drag-and-drop functionality
  moveRow?: (dragIndex: number, hoverIndex: number) => void; // NEW PROP: Function to handle row movement in drag-and-drop
}

const TableComponent = <T extends { key: React.Key }>({
  columns,
  data,
  expandable,
  rowSelection,
  rowClassName,
  paginationShow,
  className,
  defaultExpandAllRows,
  scroll,
  allowInlineEdit = false,
  onInlineEditClick,
  onSaveInlineEdit,
  allowRowSelect = false, // Default to false
  onRowSelect,
  selectedRowKeys: controlledSelectedRowKeys, // For controlled usage
  onDelete = () => { },
  deleteOnly = false, // Default to false
  isDrag = false, // NEW PROP: To enable drag-and-drop functionality
  moveRow, // NEW PROP: Function to handle row movement in drag-and-drop
}: TableComponentProps<T>) => {
  const dispatch = useDispatch()
  const [form] = Form.useForm();
  const [editingKey, setEditingKey] = useState<React.Key>('');
  const [internalSelectedRowKeys, setInternalSelectedRowKeys] = useState<React.Key[]>([]); // Internal state for selected rows

  const [pageSize, setPageSize] = useState(process.env.NEXT_PUBLIC_TABLE_PAGE as any)
  const activeTab = useSelector((state: any) => state.currentActiveTab)
  const { loadingApiStatus } = useSelector((state: any) => state.reduxData)
  const commonPagination = useSelector((state: any) => state.pagination)

  const [currentPage, setCurrentPage] = useState(1)
  const pathname = usePathname()

  const isEditing = (record: T) => record.key === editingKey;

  const handlePageChange = (page: any, pageSize: any) => {
    dispatch(pagination({ pageIndex: page, pageSize }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setCurrentPage(page)
    setPageSize(pageSize)
    pathname?.includes('hmi-offline') && dispatch(setSearchText(''));
    dispatch(reduxSliceData({ key: 'isResetFilter', data: false }));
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
    if (commonPagination?.pageIndex == 1) {
      setCurrentPage(1)
    }
  }, [commonPagination]);
  const modals = useSelector((state: any) => state.modals);
  useEffect(() => {
    if (modals?.filterModal) {
      setEditingKey('')
    }
  }, [modals?.filterModal])
  const edit = (record: T) => {
    form.setFieldsValue({ ...record });
    setEditingKey(record.key);
    onInlineEditClick && onInlineEditClick(record);
  };

  const cancel = () => {
    setEditingKey('');
  };

  const save = async (key: React.Key) => {
    try {
      const row = (await form.validateFields()) as T;
      const updatedRecord = { ...data.find((item: any) => item.key === key), ...row };

      if (onSaveInlineEdit) {
        await onSaveInlineEdit(updatedRecord);
        message.success('Row updated successfully!');
      } else {
        console.warn('onSaveInlineEdit prop not provided. Data will not be persisted.');
        message.warning('Save handler not provided. Data not persisted.');
      }
      setEditingKey('');
    } catch (errInfo) {
      console.error('Validation Failed:', errInfo);
      message.error('Validation failed. Please check inputs.');
    }
  };

  const getColumns = () => {
    const baseColumns: ColumnsType<T> = [
      {
        title: '#',
        dataIndex: 'index',
        key: 'index',
        width: 80,
        render: (text: any, record: any, index: any) =>
          currentPage * pageSize - pageSize + index + 1
      },
      ...columns?.map((col: any) => {
        const originalRender = col.render;
        return {
          ...col,
          render: (value: any, record: any, index: any) => {
            // If parent provides a render, use it, but fallback to dash if value is empty
            if (originalRender) {
              const rendered = originalRender(value, record, index);
              // If parent render returns null/undefined/empty string, show dash
              if (
                rendered === null ||
                rendered === undefined ||
                (typeof rendered === 'string' && rendered.trim() === '')
              ) {
                return <span className="text-gray-400">-</span>;
              }
              return rendered;
            }
            // Default: show dash if value is null/undefined/empty string
            if (
              value === null ||
              value === undefined ||
              (typeof value === 'string' && value.trim() === '')
            ) {
              return <span className="text-gray-400">-</span>;
            }
            return value;
          },
          ...(col.editable && {
            onCell: (record: T) => ({
              record,
              dataIndex: col.dataIndex,
              title: col.title,
              editing: isEditing(record),
              inputComponent: col.inputComponent,
              inputProps: col.inputProps,
            }),
          }),
        };
      }),
    ];

    if (allowInlineEdit) {
      baseColumns.push({
        title: 'Action',
        key: 'action',
        render: (_: any, record: T) => {
          const editable = isEditing(record);
          return editable ? (
            <Space size="middle">
              <Popconfirm title="Sure to save?" onConfirm={() => save(record.key)}>
                <Button type="link" icon={<CheckOutlined />} />
              </Popconfirm>
              <Popconfirm title="Sure to cancel?" onConfirm={cancel}>
                <Button type="link" icon={<CloseOutlined />} />
              </Popconfirm>
            </Space>
          ) : (
            <div className="action-icon flex items-center">
              {!deleteOnly && (
                <>
                  <Button
                onClick={() => edit(record)}
                title='Edit'
                disabled={editingKey !== ''}
              >
                {editIcon}
              </Button>
                  <Button
                  title='View'
                >
                  {vieweyeIcon}
                </Button> 
                </>
              )}
             <Button
                title='Delete'
                onClick={() => onDelete(record.key)}
              >
                {deleteIcon}
              </Button>
            </div>
          );
        },
      });
    }

    return baseColumns;
  };

  const totalRecords: any =
    data && data?.length > 0 && data[0]?.totalRecords !== undefined
      ? data[0]?.totalRecords
      : data?.length || 0;

  // --- Row Selection Logic ---
  const handleRowSelectionChange = (
    selectedKeys: React.Key[],
    selectedRows: T[]
  ) => {
    if (onRowSelect) {
      onRowSelect(selectedKeys, selectedRows); // Notify parent component
    } else {
      setInternalSelectedRowKeys(selectedKeys); // Update internal state if not controlled
    }
  };

  const actualSelectedRowKeys = controlledSelectedRowKeys !== undefined
    ? controlledSelectedRowKeys
    : internalSelectedRowKeys;

  const getRowSelection = () => {
    if (!allowRowSelect) {
      return undefined;
    }
    return {
      selectedRowKeys: actualSelectedRowKeys,
      onChange: handleRowSelectionChange,
      // You can customize selection type (checkbox/radio) here if needed
      // type: 'radio',
      ...rowSelection // Allow parent to override/add more rowSelection props
    };
  };

  const tableNode = (
    <>
      <Form form={form} component={false}>
        <Table
          scroll={scroll ? { x: scroll } : undefined}
          defaultExpandAllRows={defaultExpandAllRows}
          expandable={expandable}
          columns={getColumns()}
          dataSource={data && data.length > 0 && !loadingApiStatus ? data : []}
          loading={{ spinning: !!loadingApiStatus, indicator: <Loader /> }}
          onChange={handleChange}
          {...(rowClassName && { rowClassName })}
          rowSelection={getRowSelection()} // Pass row selection config here
          pagination={
            paginationShow === false ? false :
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
          className={`block-table overflow-auto rounded-[1rem] shadow-md ${className}`}
    components={
    isDrag
      ? {
          body: {
            row: (rowProps: any) => (
              <DraggableBodyRow
                {...rowProps}
                index={rowProps['data-row-key'] !== undefined ? data.findIndex((item: any) => item.key === rowProps['data-row-key']) : undefined}
                moveRow={moveRow}
              />
            ),
          },
        }
      : {
            body: {
              cell: EditableCell,
            },
          }}
          rowKey="key"
        />
      </Form>
    </>
  );

  return isDrag ? <DndProvider backend={HTML5Backend}>{tableNode}</DndProvider> : tableNode;
};

export default TableComponent;