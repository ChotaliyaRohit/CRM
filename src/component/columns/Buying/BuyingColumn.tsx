import { useSelector } from "react-redux";
import InputBox from "../../commons/commonInput/Input";
import { Space } from "antd";
import { HeartOutlined } from "@ant-design/icons";
export const BuyingColumn = () => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);
    return [
        {
            title: 'Title',
            dataIndex: 'title',
            key: 'title',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Title',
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
            title: 'Purpose',
            dataIndex: 'purpose',
            key: 'purpose',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Purpose',
                validateAsString: true,
            },
        },
        {
            title: 'Required By',
            dataIndex: 'requiredBy',
            key: 'requiredBy',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Required Date',
            },
        },
        {
            title: 'Set Target Warehouse',
            dataIndex: 'warehouse',
            key: 'warehouse',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Warehouse',
            },
        },
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: ' ',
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
