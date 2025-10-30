import { cva, type VariantProps } from "class-variance-authority";
import { createElement, useState, type JSX, type ReactNode } from "react";

export const scheduleVariants = cva('bg-gray-600 border border-gray-500 px-4 py-2 text-gray-200 rounded-lg w-fit hover:bg-gray-500 selection:border-yellow ')

interface Props extends
    VariantProps<typeof scheduleVariants> {
    as: keyof JSX.IntrinsicElements,
    className?: string,
    children?: ReactNode
}



export function Schedule({ as, className, children, ...props }: Props) {
    return (
        <button className={scheduleVariants()}> 9:00</button >
    )
}