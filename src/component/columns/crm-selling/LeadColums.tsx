import SwitchComponent from "@/component/commons/switchComponent/SwitchComponent";
import { assignToOptions, leadStatusOptions, sourceTypeOptions, statusOptions } from "@/utils/constant";
import { rolePermiListArray } from "@/utils/functions/commonFunction";
import { useDispatch, useSelector } from "react-redux";
import { COMMON_TEXTS } from "@/utils/enums";
import { editIcon, dltIcon, vieweyeIcon } from "@/utils/icons/icons";
import { Flex, Button, message } from "antd/es";
import { reduxSliceData, addOpenModal } from "@/redux/features/reduxData";
import { useRouter } from "next/navigation";
import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import service from "@/component/commons/service/service";
import { HeartOutlined } from "@ant-design/icons";
import { stat } from "fs";
export const LeadColumns = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { fieldPermissions, currentModule } = useSelector(
    (state: any) => state.reduxData
  );
  const handleClick = (id: any, eventType: string) => {
    if (eventType === COMMON_TEXTS.DELETE) {
      dispatch(reduxSliceData({ key: "deleteModalId", data: id }));
      dispatch(addOpenModal("deleteModal"));
    } else if (eventType == COMMON_TEXTS.LIKE) {
      message.info(`${id} liked successfully!`);
    } else {
      router.push(`/${currentModule}/${eventType}/${id}`);
      dispatch(reduxSliceData({ key: "eventType", data: eventType }));
      dispatch(reduxSliceData({ key: "eventId", data: id }));
    }
  };
  return [
    // {
    //     title: 'Title', dataIndex: 'leadTitle', key: 'leadTitle', editable: true, inputComponent: InputBox, inputProps: {
    //         inputPlaceholder: 'Enter name',
    //         validateAsString: true,
    //         required: true,
    //         max: 18,

    //     },
    // },
    // {
    //     title: 'Lead Id', dataIndex: 'leadId', key: 'leadId', editable: true,
    //     inputComponent: InputBox,
    //     inputProps: {
    //         inputPlaceholder: 'Enter name',
    //         validateAsString: false,
    //         validateAsNumber: true,
    //         required: true,
    //         max: 18,

    //     },
    // },
    // {
    //     title: 'Job Title', dataIndex: 'jobTitle', key: 'jobTitle', editable: true,
    //     inputComponent: InputBox,
    //     inputProps: {
    //         inputPlaceholder: 'Enter Job Title',
    //         validateAsString: true,
    //         required: true,
    //         max: 18,

    //     },
    // },
    // {
    //     title: 'Organization Name', dataIndex: 'organizationName', key: 'organizationName', editable: true,
    //     inputComponent: InputBox,
    //     inputProps: {
    //         inputPlaceholder: 'Enter Organization Name',
    //         validateAsString: true,
    //         required: true,
    //         max: 18,

    //     },
    // },
    // {
    //     title: 'Territory', dataIndex: 'territory', key: 'territory', editable: true,
    //     inputComponent: InputBox,
    //     inputProps: {
    //         inputPlaceholder: 'Enter Territory',
    //         validateAsString: true,
    //         required: true,
    //         max: 18,

    //     }
    // },

    // {
    //     title: 'Lead Status', dataIndex: 'status', key: 'status', editable: true,
    //     inputComponent: SelectBox,
    //     inputProps: {
    //         selectOptions: leadStatusOptions, // Pass the options
    //         selectPlaceholder: 'Select Industry',
    //         keyField: 'value',    // Ensure keyField and valueField match your options structure
    //         valueField: 'label',
    //         // mode: false, // if it's not a multi-select
    //         required: true, // if you want this to be a required field on the form
    //         rules: [
    //             {
    //                 required: true,
    //                 message: `Please select an industry`,
    //             },
    //         ]
    //     },
    // },
    // {
    //     title: 'Status',
    //     dataIndex: 'status',
    //     render: (_: any, record: any) => (
    //         <SwitchComponent
    //             masterName="units"
    //             idName="unitId"
    //             formName="unitmaster"
    //             idValue={record.unitId}
    //             status={record.status}
    //             url={service?.API_URL?.unitList?.listing}
    //             disabled={!rolePermiListArray(fieldPermissions, 'CS')}
    //         />
    //     ),
    // },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      editable: true,
      inputComponent: InputBox,
      inputProps: {
        inputPlaceholder: "Enter Name",
        validateAsString: true,
        required: true,
        max: 50,
      },
    },
    {
      title: "Product",
      dataIndex: "product",
      key: "product",
      editable: true,
      inputComponent: InputBox,
      inputProps: {
        inputPlaceholder: "Enter Product",
        validateAsString: true,
        required: true,
        max: 50,
      },
    },
    {
      title: "Source Type",
      dataIndex: "sourceType",
      key: "sourceType",
      editable: true,
      inputComponent: SelectBox,
      inputProps: {
        selectOptions: sourceTypeOptions,
        selectPlaceholder: "Select Source Type",
        keyField: "value",
        valueField: "label",
        required: true,
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      editable: true,
      inputComponent: SelectBox,
      inputProps: {
        selectOptions: statusOptions,
        selectPlaceholder: "Select Status",
        keyField: "value",
        valueField: "label",
        required: true,
      },
    },
    {
      title: "Assign To",
      dataIndex: "assignTo",
      key: "assignTo",
      editable: true,
      inputComponent: SelectBox,
      inputProps: {
        selectOptions: assignToOptions,
        selectPlaceholder: "Select User",
        keyField: "value",
        valueField: "label",
        required: true,
      },
    },
    {
      title: "Action",
      dataIndex: "action",
      width: 180,
      key: "action",
      render: (_: any, record: any) => {
        const canUpdate = rolePermiListArray(fieldPermissions, "U");
        const canDelete = rolePermiListArray(fieldPermissions, "D");
        return (
          <Flex gap={15} className="action-icon">
            <Button
              title="View"
              className="btn-outline"
              onClick={() => handleClick(record.key, COMMON_TEXTS.VIEW)}
            >
              {vieweyeIcon}
            </Button>

            {canUpdate && (
              <Button
                title="Edit"
                onClick={() => handleClick(record.key, COMMON_TEXTS.EDIT)}
                className="btn-outline"
              >
                {editIcon}
              </Button>
            )}
            {canDelete && (
              <Button
                title="Delete"
                className="btn-outline"
                onClick={() => handleClick(record.key, COMMON_TEXTS.DELETE)}
              >
                {" "}
                {dltIcon}{" "}
              </Button>
            )}
            <Button
              title="Like"
              onClick={() => handleClick(record.key, COMMON_TEXTS.LIKE)}
              className="btn-outline"
            >
              <HeartOutlined />
            </Button>
          </Flex>
        );
      },
    },
  ];
};
