import React from 'react'
import { Image } from '@Components'
import { icons } from '@Assets'
import { BackProps } from './interfaces'
import { useNavigation } from '@Hooks'
function Back({ icon = icons.backArrow, headerClass, text }: BackProps) {
    const { goBack } = useNavigation()
    return (
        <div className='row ml-1'>
            <div onClick={() => { goBack() }} className='pointer'>
                <Image src={icon} width={17} height={17} />
            </div>
            <div className="ml-2">
                <h3 className={headerClass}>{text}</h3>
            </div>
        </div>
    )
}

export { Back }