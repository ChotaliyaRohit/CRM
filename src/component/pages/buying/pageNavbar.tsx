import { DownOutlined, MoreOutlined, PlusOutlined, ReloadOutlined, UnorderedListOutlined } from "@ant-design/icons";
import { Button, Dropdown } from "antd";
import Link from "next/link";
import type { FC } from "react";

interface PageNavbarModalProps {
    listViewData?: Array<string>;
    addButtonTitle?: string;
    addButtonUrl?: string;
}

const PageNavbar: FC<PageNavbarModalProps> = ({ addButtonTitle, addButtonUrl }) => {
    // Convert listViewData to Ant Design menu items

    const listViewData = {
        items: [
            { key: '1', label: 'List View' },
            { key: '2', label: 'Grid View' },
        ],
    };

    return (
        <div>
            <div className="top-filter flex gap-3">
                <Dropdown menu={listViewData}>
                    <Button icon={<UnorderedListOutlined />} className='btn-outline btn-listview'>
                        List View <DownOutlined />
                    </Button>
                </Dropdown>

                <Button className="btn-outline" icon={<ReloadOutlined />} />
                <Button className="btn-outline" icon={<MoreOutlined />} />
                <Link href={addButtonUrl}>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        className="btn-main"
                    >
                        {addButtonTitle}
                    </Button>
                </Link>
            </div>
        </div>
    );
};


export default PageNavbar;
