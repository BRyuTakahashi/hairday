import { cva, type VariantProps } from "class-variance-authority";
import { createElement, type JSX, type ReactNode } from "react";

export const textVariants = cva('', {
    variants: {
        variant: {
            lg: 'text-2xl text-gray-100',
            md: 'text-base text-gray-200',
            sm: 'text-sm text-gray-300',
            period: 'text-sm text-gray-400',

        },
        thick: {
            bold: 'font-bold',
            normal: ''
        }
    },
    defaultVariants: {
        variant: 'md',
        thick: 'normal'
    }
})

interface Props extends
    VariantProps<typeof textVariants> {
    as?: keyof JSX.IntrinsicElements;
    className?: string;
    children?: ReactNode
}

export function Text({ as = 'span', variant, className, children, ...props }: Props) {
    return createElement(
        as,
        {
            className: textVariants({ variant }),
            ...props
        },
        children
    )
}