import { useSelector } from "react-redux";
import InputBox from "../../commons/commonInput/Input";
import { Space } from "antd";
import { HeartOutlined } from "@ant-design/icons";
export const PurchaseOrder = () => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);
    return [
        {
            title: 'Supplier Name',
            dataIndex: 'SupplierName',
            key: 'name',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Name',
                validateAsString: true,
                required: true,
                max: 180,
            },
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Status',
                validateAsString: true,
            },
        },
        {
            title: 'Date',
            dataIndex: 'Date',
            key: 'Date',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Date',
                validateAsString: true,
            },
        },
        {
            title: 'Grand Total',
            dataIndex: 'GrandTotal',
            key: 'GrandTotal',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Grand Total',
            },
        },
        {
            title: '%Billed',
            dataIndex: '%Billed',
            key: 'Billed',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: '%Billed',
            },
        },
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: '1 out 1',
            dataIndex: 'daysAgo',
            key: 'daysAgo',
            render: (text: any) => (
                <Space>
                    <span>{text}</span>
                    <HeartOutlined />
                </Space>
            ),
        },

    ];
};
