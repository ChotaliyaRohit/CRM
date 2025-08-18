import { HolderOutlined } from "@ant-design/icons";
import { useRef } from "react";
import { useDrag, useDrop } from "react-dnd";

const type = "DraggableBodyRow";

export const DraggableBodyRow = ({ index, moveRow, className, style, ...restProps }: any) => {
  const ref: any = useRef();

  const [, drop] = useDrop({
    accept: type,
    hover(item: any, monitor) {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;

      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset: any = monitor.getClientOffset();
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;

      moveRow(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type,
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));

  return (
    <tr
      ref={ref}
      style={{
        ...style,
        opacity: isDragging ? 0.5 : 1,
        cursor: "move",
      }}
      {...restProps}
    >
      <td style={{ width: 30, textAlign: "center" }}>
        <HolderOutlined style={{ fontSize: 16, color: "#888" }} />
      </td>
      {restProps.children}
    </tr>
  );
};
