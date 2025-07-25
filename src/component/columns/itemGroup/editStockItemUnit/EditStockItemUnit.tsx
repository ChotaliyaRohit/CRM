import { Button } from "antd";

export const EditStockItemUnit = (onEdit: (record:any) => void) => [
  {
    title: 'No',
    dataIndex: 'no',
    key: 'no',
    render: (_, __, index) => index + 1,
  },
  { title: 'UOM', dataIndex: 'uom', key: 'uom',editable: false },
  { title: 'Conversion factor', dataIndex: 'conversionfactor', key: 'conversionfactor' }, 
  {
    title: 'Action',
    render: (_, record) => <Button onClick={() => onEdit(record)}>Edit</Button>,
  },

];


