import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProductionFloors, getTaskGroupsL } from '@Redux'
import { Image } from '@Components'
import { getPhoto } from '@Utils'
import { icons } from '@Assets'
import { TaskGroupProps } from './interfaces'

function TaskGroups({ onClick }: TaskGroupProps) {
    const [productionFloorDetails, setProductionFloorDetails] = useState<any>()
    const [selectedTaskGroup, setSelectedTaskGroup] = useState()
    const dispatch = useDispatch()


    useEffect(() => {
        getProductionFloorDetails()
    }, [])


    const getProductionFloorDetails = () => {
        const params = {
        };
        dispatch(
            fetchProductionFloors({
                params,
                onSuccess: (response: any) => () => {
                    setProductionFloorDetails(response.details)
                    response.details && response.details.length > 0 && setSelectedTaskGroup(response.details[0].id)
                    response.details && response.details.length > 0 && onClick(response.details[0].id)
                },
                onError: (error: string) => () => {

                },
            })
        );
    };


    return (
        <div className='row'>
            {productionFloorDetails && productionFloorDetails.length > 0 &&
                productionFloorDetails.map((el: any, index: number) => {
                    const bgColor = selectedTaskGroup === el.id ? "bg-primary" : "bg-white"
                    const textColor = selectedTaskGroup === el.id ? "text-white" : ""
                    return (
                        <div
                            className={`card ${bgColor} ml-2 pointer`}
                            key={el.code}
                            onClick={() => {
                                setSelectedTaskGroup(el.id)
                                onClick(el.id)
                            }}
                            style={{
                                width: 100,
                                height: 38,
                            }}
                        >
                            <div className='col d-flex justify-content-center align-items-center'>
                                <span className={` ml-2  ${textColor}`}>{el.name}</span>
                            </div>
                        </div>
                    )
                })
            }
        </div >
    )
}

export { TaskGroups }