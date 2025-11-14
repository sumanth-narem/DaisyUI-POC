import React, { ReactElement } from "react";
// import "@/app/styles/globals.css";
import { Plus, Upload, X, Check } from "lucide-react";
import { IconButtonProps } from "@/types/types";

const iconData: Record<"upload" | "create" | "approve" | "reject", ReactElement> = {
  upload: <Upload size={16} />,
  create: <Plus size={16} />,
  approve: <Check size={16} />,
  reject: <X size={16} />,
};

export const IconButton = ({
  name,
  onClick,
  type = "button",
  button_type = 'primary',
  icon_type
}: IconButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`btn icon-button btn-${button_type}`}
      type={type}
    >
      {icon_type && iconData[icon_type]}
      {name}
    </button>
  )
}
