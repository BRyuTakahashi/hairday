import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps, FC } from "react"

export const iconVariants = cva('fill-yellow', {
    variants: {
        button: {
            true: 'hover:fill-yellow-dark cursor-pointer',
            false: ''
        }
    },
    defaultVariants: {
        button: false
    }
})

interface Props extends
    ComponentProps<'svg'>,
    VariantProps<typeof iconVariants> {
    svg: FC<ComponentProps<'svg'>>
}

export function Icon({
    svg: SvgComponent,
    button = false,
    ...props
}: Props) {
    return (
        <SvgComponent className={iconVariants({ button })} {...props} />
    )
}