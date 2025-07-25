import { Button } from "antd";

export const DefaultColumns = (onEdit: (record:any) => void) => [
  {
    title: 'No',
    dataIndex: 'no',
    key: 'no',
    render: (_, __, index) => index + 1,
  },
  { title: 'Company', dataIndex: 'company', key: 'company',editable: false },
  { title: 'Default warehouse', dataIndex: 'warehouse', key: 'warehouse' },
  { title: 'Default Price List', dataIndex: 'priceList', key: 'priceList' },
  {
    title: 'Action',
    render: (_, record) => <Button onClick={() => onEdit(record)}>Edit</Button>,
  },
];

export const TaxColumns = (onEdit: (record) => void) => [
  {
    title: 'No',
    dataIndex: 'no',
    key: 'no',
    render: (_, __, index) => index + 1,
  },
  { title: 'Item Tax Template', dataIndex: 'template', key: 'template' },
  { title: 'Tax Category', dataIndex: 'category', key: 'category' },
  { title: 'Valid From', dataIndex: 'validFrom', key: 'validFrom' },
  { title: 'Minimum Net Rate', dataIndex: 'minRate', key: 'minRate' },
  { title: 'Maximum Net Rate', dataIndex: 'maxRate', key: 'maxRate' },
  {
    title: 'Action',
    render: (_, record) => <a onClick={() => onEdit(record)}>Edit</a>,
  },
];
