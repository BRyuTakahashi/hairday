import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"

export const buttonVariants = cva('w-[340px] bg-yellow py-4.5 border-2 border-yellow rounded-lg text-gray-900 font-bold text-[.875rem] hover:border-yellow-light transition ease-in uppercase cursor-pointer', {
    variants: {
        disable: {
            true: 'pointer-events-none opacity-30'
        }
    },
    defaultVariants: {
        disable: false
    }
})

interface Props extends
    Omit<ComponentProps<'button'>, 'disabled'>,
    VariantProps<typeof buttonVariants> {

}

export function Button({ disable, className, ...props }: Props) {
    return (
        <button className={buttonVariants({ disable, className })} {...props}></button>
    )
}