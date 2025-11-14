export interface IconButtonProps {
  name: string;
  onClick?: () => void;
  type?: "submit" | "reset" | "button";
  button_type?: "primary" | "secondary" | "outline" | "danger" | "primary_outline";
  icon_type?: "upload" | "create" | "approve" | "reject" | null;
}

export interface InputProps {
  input_type: "text" | "number" | "email" | "password";
  icon_type: "search" | "eye" | "no icon";
  icon_position: "left" | "right" | "no icon";
  disable: boolean;
  input_style: "primary" | "danger";
  label?: string;
  className?: string;
}