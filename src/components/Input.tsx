import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"
import personIcon from "../assets/icons/person.svg"
import arrowIcon from '../assets/icons/arrow-down.svg'

export const inputVariants = cva('pl-10 pr-4 bg-transparent border border-gray-500 rounded-lg py-3 text-gray-200 focus:border-yellow-dark outline-none placeholder:text-gray-400', {
    variants: {
        size: {
            full: 'w-full',
            sm: 'px-10'
        }
    },
    defaultVariants: {
        size: 'full'
    }
})

export const inputArrowVariants = cva('absolute', {
    variants: {
        size: {
            full: 'right-3',
            sm: 'left-53'
        }
    },
    defaultVariants: {
        size: 'full'
    }
})

interface Props extends
    Omit<ComponentProps<'input'>, 'size'>,
    VariantProps<typeof inputVariants> {
    arrow?: boolean
}

export function Input({ arrow, type, size, className, placeholder, ...props }: Props) {
    return (
        <div className='relative flex items-center' >
            <img
                src={personIcon}
                className='absolute left-3' alt=""
            />
            <input
                type={type}
                className={inputVariants({ size, className })}
                placeholder={placeholder}
                {...props}
            />
            {arrow ?
                <img
                    src={arrowIcon}
                    className={inputArrowVariants({ size })} alt=""
                />
                :
                ''
            }
        </div>
    )
}