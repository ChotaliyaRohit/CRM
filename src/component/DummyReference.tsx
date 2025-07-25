import React, { useState } from 'react';
import { Collapse, message } from 'antd/es';
import InputBox from './commons/commonInput/Input';
import SelectBox from './commons/selectbox/selectbox';
import CommonHeader from './commons/commonHeader/CommonHeader';
import Filter from '@/component/commons/filter/filter';
import { FilterCommanFunction } from '@/utils/api/FilterCommanFunction';
import { filterOptiondata } from '@/utils/api/FilterOptionData';
import CommonTableComponent from './commons/tableComponent/CommonTableComponent';
import service from './commons/service/service';

const MyParentComponent = () => {
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
  const [tableData, setTableData] = useState([
    { key: '1', name: 'John Doe', age: 30, annualRevenue: 15000000, territory: 'North', noOfEmployees: 50, industry: 'tech', city: 'New York' },
    { key: '2', name: 'Jane Smith', age: 24, annualRevenue: 2000000, territory: 'South', noOfEmployees: 10, industry: 'retail', city: 'Los Angeles' },
    { key: '3', name: 'Bob Johnson', age: 45, annualRevenue: 5000000, territory: 'West', noOfEmployees: 25, industry: 'manufacturing', city: 'Chicago' },
  ]);

  const industryOptions = [
    { value: 'tech', label: 'Technology' },
    { value: 'retail', label: 'Retail' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'finance', label: 'Finance' },
  ];

  const myColumns = [
    {
      title: 'Name', dataIndex: 'name', key: 'name', editable: true, inputComponent: InputBox, inputProps: {
        inputPlaceholder: 'Enter name',
        validateAsString: true,
        required: true,
        max: 18,

      },
    },
    {
      title: 'Age', dataIndex: 'age', key: 'age', editable: true, inputComponent: InputBox, inputProps: {
        inputPlaceholder: 'Enter age',
        validateAsNumber: true,
        required: false,
        max: 3,

      },
    },
    {
      title: 'Annual Revenue',
      dataIndex: 'annualRevenue',
      key: 'annualRevenue',
      editable: true,
      inputComponent: InputBox,
      inputProps: {
        inputPlaceholder: 'Enter name',
        validateAsNumber: true,
        required: true,
        max: 18,

      },
    },
    {
      title: 'Territory',
      dataIndex: 'territory',
      key: 'territory',
      editable: true,
      inputComponent: InputBox,
      inputProps: {
        inputPlaceholder: 'Territory',
        validateAsString: true,
        max: 50,
      },
    },
    {
      title: 'No of Employees',
      dataIndex: 'noOfEmployees',
      key: 'noOfEmployees',
      editable: true,
      inputComponent: InputBox,
      inputProps: {
        inputPlaceholder: 'No of Employees',
        validateAsNumber: true, // You had this commented out, but for number input it should be true
        max: 10,
      },
    },
    {
      title: 'Industry',
      dataIndex: 'industry',
      key: 'industry',
      editable: true,
      inputComponent: SelectBox,
      inputProps: {
        selectOptions: industryOptions, // Pass the options
        selectPlaceholder: 'Select Industry',
        keyField: 'value',    // Ensure keyField and valueField match your options structure
        valueField: 'label',
        // mode: false, // if it's not a multi-select
        required: true, // if you want this to be a required field on the form
        rules: [
          {
            required: true,
            message: `Please select an industry`,
          },
        ]
      },
    },
    { title: 'City', dataIndex: 'city', key: 'city' }, // Not editable
  ];

  const handleSaveInlineEdit = async (updatedRecord: any) => {
    // Simulate an API call to save the data
    return new Promise<void>(resolve => {
      setTimeout(() => {
        setTableData(prevData =>
          prevData.map(row => (row.key === updatedRecord.key ? updatedRecord : row))
        );
        message.success(`Data for ${updatedRecord.name} saved successfully!`);
        resolve();
      }, 500);
    });
  };

  const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
    setSelectedKeys(selectedRowKeys); // Update controlled state
  };
  const filterItems = [
    {
      key: '1',
      label: 'Filter',
      children: (
        <Filter
          data={FilterCommanFunction(filterOptiondata.leadListing[0])}
          url={service?.API_URL?.unitList?.listing}
          exportUrl={service?.API_URL?.unitList?.export}
        />
      ),
    },
  ];

  return (
    <>
      <CommonHeader
        addBtnTitle="Add Unit"
        idName="unitId"
      // historyUrl={service.API_URL.unitList.history}
      // exportUrl={service.API_URL.unitList.export}
      // permission={rolePermiListArray(fieldPermissions, 'I')}
      />
      <div>
        <div className="block-main__filter border-y-[1px] border-border py-4">
          <Collapse items={filterItems} className="block-dropdown block-filter" />
        </div>

        <CommonTableComponent
          columns={myColumns}
          data={tableData}
          allowInlineEdit={true}
          onSaveInlineEdit={handleSaveInlineEdit}
          allowRowSelect={true} // Enable row selection
          onRowSelect={handleRowSelect} // Pass callback for selection changes
          selectedRowKeys={selectedKeys} // (Optional) Pass controlled selected keys
        // You can also pass additional rowSelection props if needed, e.g.:
        // rowSelection={{ type: 'radio' }} // For single selection
        />
      </div>

    </>
  );
};

export default MyParentComponent;