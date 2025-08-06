// src/component/columns/masters/ProcessMasterColumns.tsx
import React from "react";
import { ColumnsType } from "antd/es/table";
import { reduxSliceData, addOpenModal } from "@/redux/features/reduxData";
import { COMMON_TEXTS } from "@/utils/enums";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  commonSorter,
  rolePermiListArray,
} from "@/utils/functions/commonFunction";
import { editIcon, dltIcon, vieweyeIcon } from "@/utils/icons/icons";
import { Flex, Button, message } from "antd/es";
import { HeartOutlined } from "@ant-design/icons";
import service from "@/component/commons/service/service";
import SwitchComponent from "@/component/commons/switchComponent/SwitchComponent";

interface ProcessRecipeMasterDataType {
  key: string;
  id: number;
  itemCode: string;
  materialGrade: string;
  status: boolean;
}
interface Parameter {
  name: string;
  uom: string;
  ucl: number;
  lcl: number;
  deviationAllowed: string;
  description: string;
}
interface Process {
  key: string;
  machine: string;
  processName: string;
  eligibleLoss: number;
  parameters: Parameter[];
}

export const RecipeMasterColumns =
  (): ColumnsType<ProcessRecipeMasterDataType> => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { fieldPermissions, currentModule } = useSelector(
      (state: any) => state.reduxData
    );

    const handleClick = (id: any, eventType: string) => {
      if (eventType === COMMON_TEXTS.DELETE) {
        dispatch(reduxSliceData({ key: "deleteModalId", data: id }));
        dispatch(addOpenModal("deleteModal"));
      } else if (eventType === COMMON_TEXTS.LIKE) {
        message.info(`${id} liked successfully!`);
      } else {
        router.push(`/${currentModule}/${eventType}/${id}`);
        dispatch(reduxSliceData({ key: "eventType", data: eventType }));
        dispatch(reduxSliceData({ key: "eventId", data: id }));
      }
    };

    const columns: ColumnsType<any> = [
      {
        title: "Sr. No.",
        dataIndex: "id",
        key: "id",
        width: 150,
        sorter: { compare: commonSorter("id"), multiple: 1 },
      },
      {
        title: "Machine",
        dataIndex: "machine",
        key: "machine",
        width: 100,
        sorter: (a, b) => a.machine.localeCompare(b.machine),
        ellipsis: true,
      },

      {
        title: "Process Name",
        dataIndex: "processName",
        key: "processName",
        width: 120,
        sorter: (a, b) => a.processName.localeCompare(b.processName),
        ellipsis: true,
      },

      {
        title: "Eligible Loss (%)",
        dataIndex: "eligibleLoss",
        key: "eligibleLoss",
        width: 120,
        sorter: (a, b) => a.eligibleLoss.localeCompare(b.eligibleLoss),
        ellipsis: true,
      },
      {
        title: "Parameter Name",
        dataIndex: "parameters",
        key: "parameters",
        width: 200,
        ellipsis: true,
        render: (params: Parameter[]) =>
          params.map((p: Parameter) => p.name).join(", "),
      },

      {
        title: "UOM",
        dataIndex: "uom",
        key: "uom",
        width: 100,
        ellipsis: true,
        render: (_: any, record: Process) =>
          record.parameters.map((p: Parameter) => p.uom).join(", "),
      },
      {
        title: "UCL",
        dataIndex: "ucl",
        key: "ucl",
        width: 100,
        ellipsis: true,
        render: (_: any, record: Process) =>
          record.parameters.map((p: Parameter) => p.ucl).join(", "),
      },
      {
        title: "LCL",
        dataIndex: "lcl",
        key: "lcl",
        width: 100,
        ellipsis: true,
        render: (_: any, record: Process) =>
          record.parameters.map((p: Parameter) => p.lcl).join(", "),
      },
      {
        title: "Deviation Allowed",
        dataIndex: "deviationAllowed",
        key: "deviationAllowed",
        width: 150,
        ellipsis: true,

        render: (_: any, record: Process) =>
          record.parameters
            .map((p: Parameter) => p.deviationAllowed)
            .join(", "),
      },
      {
        title: "Description",
        dataIndex: "description",
        key: "description",
        width: 200,
        ellipsis: true,
        render: (_: any, record: Process) =>
          record.parameters.map((p: Parameter) => p.description).join(", "),
      },
      {
        title: "Status",
        dataIndex: "status",
        key: "status",
        width: 100,
        render: (_: any, record: any) => (
          <SwitchComponent
            masterName="Parts"
            formName="machinepartsdetails"
            idName="id"
            idValue={record.id}
            status={record.status}
            url={service?.API_URL?.machineparts?.listing}
            disabled={!rolePermiListArray(fieldPermissions, "CS")}
          />
        ),
      },
      {
        title: "Action",
        dataIndex: "action",
        key: "action",
        width: 200,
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
              </Button>{" "}
            </Flex>
          );
        },
      },
    ];
    return columns;
  };
export const RecipeMasterEditColumns = (): ColumnsType<any> => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { fieldPermissions, currentModule } = useSelector(
    (state: any) => state.reduxData
  );

  const handleClick = (id: any, eventType: string) => {
    if (eventType === COMMON_TEXTS.DELETE) {
      dispatch(reduxSliceData({ key: "deleteModalId", data: id }));
      dispatch(addOpenModal("deleteModal"));
    } else if (eventType === COMMON_TEXTS.LIKE) {
      message.info(`${id} liked successfully!`);
    } else {
      router.push(`/${currentModule}/${eventType}/${id}`);
      dispatch(reduxSliceData({ key: "eventType", data: eventType }));
      dispatch(reduxSliceData({ key: "eventId", data: id }));
    }
  };

  const columns: ColumnsType<any> = [
    {
      title: "Sr. No.",
      dataIndex: "id",
      key: "id",
      width: 150,
      sorter: { compare: commonSorter("id"), multiple: 1 },
    },
    {
      title: "Machine",
      dataIndex: "machine",
      key: "machine",
      width: 100,
      sorter: (a, b) => a.machine.localeCompare(b.machine),
      ellipsis: true,
    },

    {
      title: "Process Name",
      dataIndex: "processName",
      key: "processName",
      width: 120,
      sorter: (a, b) => a.processName.localeCompare(b.processName),
      ellipsis: true,
    },

    {
      title: "Eligible Loss (%)",
      dataIndex: "eligibleLoss",
      key: "eligibleLoss",
      width: 120,
      sorter: (a, b) => a.eligibleLoss.localeCompare(b.eligibleLoss),
      ellipsis: true,
    },
    {
      title: "Parameter Name",
      dataIndex: "parameterName",
      key: "parameterName",
      width: 200,
      ellipsis: true,
      sorter: (a, b) => a.parameters.localeCompare(b.parameters),
    },

    {
      title: "UOM",
      dataIndex: "uom",
      key: "uom",
      width: 100,
      ellipsis: true,
      sorter: (a, b) => a.uom.localeCompare(b.uom),
    },
    {
      title: "UCL",
      dataIndex: "ucl",
      key: "ucl",
      width: 100,
      ellipsis: true,
      sorter: (a, b) => a.ucl.localeCompare(b.ucl),
    },
    {
      title: "LCL",
      dataIndex: "lcl",
      key: "lcl",
      width: 100,
      ellipsis: true,
      sorter: (a, b) => a.lcl.localeCompare(b.lcl),
    },
    {
      title: "Deviation Allowed",
      dataIndex: "deviationAllowed",
      key: "deviationAllowed",
      width: 150,
      ellipsis: true,

      sorter: (a, b) => a.deviationAllowed.localeCompare(b.deviationAllowed),
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      width: 200,
      ellipsis: true,
      sorter: (a, b) => a.description.localeCompare(b.description),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (_: any, record: any) => (
        <SwitchComponent
          masterName="Parts"
          formName="machinepartsdetails"
          idName="id"
          idValue={record.id}
          status={record.status}
          url={service?.API_URL?.machineparts?.listing}
          disabled={!rolePermiListArray(fieldPermissions, "CS")}
        />
      ),
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      width: 200,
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
            </Button>{" "}
          </Flex>
        );
      },
    },
  ];
  return columns;
};
