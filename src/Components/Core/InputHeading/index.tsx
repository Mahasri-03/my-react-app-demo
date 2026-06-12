import React, { forwardRef } from 'react'
import { InputHeadingProps } from './interfaces'
const InputHeading = forwardRef(({ heading, id,additionalClass }: InputHeadingProps, ref) => {
    return (
        <>
            {heading && <label htmlFor={id} className={`form-control-label ${additionalClass}`}>{heading}</label>}
        </>
    )
})

export { InputHeading }
export type { InputHeadingProps }
