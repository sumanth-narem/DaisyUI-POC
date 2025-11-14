"use client"

import React, { ReactElement, useState } from 'react'
import { Eye, EyeOff, Search } from 'lucide-react';
import { InputProps } from '@/types/types';

const placeholders: Record<string, string> = {
  text: "Enter First name",
  email: "Enter email",
  password: "Enter password",
  number: "Enter mobile number"
}

export const Input = ({ input_type, icon_type, input_style, icon_position = "no icon", disable, label, className }: InputProps) => {

  const iconData: Record<string, ReactElement> = {
    search: <Search size={16} className={`${disable ? "text-disable-icon" : "text-icon"}`} />,
    eye: <Eye size={16} className={`${disable ? "text-disable-icon" : "text-icon"}`} />,
    eye_off: <EyeOff size={16} className={`${disable ? "text-disable-icon" : "text-icon"}`} />
  }

  const [showPassword, setShowPassword] = useState(false);

  const handleShowPassword = () => {
    if (icon_type === "eye") {
      setShowPassword(!showPassword)
    }
  }

  return (
    <>
      <div className={className}>
        <label className='font-input-label'>{label}</label>
        <div className='flex items-center relative w-full mt-1.5'>
          <label className={`input input-primary ${input_style}-input`}>
            {
              icon_position !== 'no icon' &&
              <div className={`absolute ${icon_position === 'right' ? "right-0" : icon_position === 'left' ? "left-0" : ""} px-3 z-2 cursor-pointer`} onClick={handleShowPassword}>
                {
                  icon_type !== "eye" ?
                    iconData[icon_type]
                    :
                    iconData[showPassword ? "eye_off" : "eye"]
                }
              </div>
            }
            <input type="search" className={`grow`} placeholder={placeholders[input_type]} disabled={disable} />
          </label>
          {/* <input
            disabled={disable}
            className={`input-field ${input_style}-input ${icon_position === "left" ? "pl-10 pr-3" : icon_position === "right" ? "pr-10 pl-3" : " px-3"} ${disable ? "input-disabled" : ""}`}
            type={input_type === "password" ? showPassword ? "text" : "password" : input_type}
            placeholder={placeholders[input_type]}
          />
          {
            icon_position !== 'no icon' &&
            <div className={`absolute ${icon_position === 'right' ? "right-0" : icon_position === 'left' ? "left-0" : ""} px-3 z-2 cursor-pointer`} onClick={handleShowPassword}>
              {
                icon_type !== "eye" ?
                  iconData[icon_type]
                  :
                  iconData[showPassword ? "eye_off" : "eye"]
              }
            </div>
          } */}
        </div>
      </div>
    </>
  )
}

export default Input