import { Checkbox, Space } from "antd";
import { HeartOutlined, CommentOutlined } from "@ant-design/icons";
import InputBox from "@/component/commons/commonInput/Input";

export const ItemGroupColumn = () => {
    return [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter ID',
                validateAsString: true,
                required: true,
                max: 180,
            },
        },
        {
            title: 'Item Group Name',
            dataIndex: 'itemGroupName',
            key: 'itemGroupName',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Group Name',
                validateAsString: true,
            },
        },
        {
            title: 'Parent Item Group',
            dataIndex: 'parentItemGroup',
            key: 'parentItemGroup',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Parent Group',
            },
        },
        {
            title: 'Is Group',
            dataIndex: 'isGroup',
            key: 'isGroup',
            editable: true,
            inputComponent: Checkbox,
            inputProps: {}, // Checkbox doesn't need placeholder
            render: (value: boolean) => <Checkbox checked={value} disabled />,
        },
        {
            title: ' ',
            key: 'actions',
            render: (_: any, record: any) => (
                <Space>
                    <span>{record.daysAgo}</span>
                    <CommentOutlined />
                    <HeartOutlined />
                </Space>
            ),
        },
    ];
};
