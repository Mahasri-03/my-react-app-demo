import { Button, Card, DateTimePicker, InputHeading } from '@Components'
import { useNavigation } from '@Hooks'
import { TaskGroups } from '@Modules'
import { fetchShiftWorkOrders, postAddProductionPlan, selectedShiftWorkOrderDetails } from '@Redux'
import { ROUTES } from '@Routes'
import { getMomentObjFromServer } from '@Utils'
import moment from 'moment'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

function Planning() {
    const dispatch = useDispatch()

    const [pfId, setPfId] = useState<any>()
    const [date, setData] = useState<any>()
    const { goTo } = useNavigation()

    const { shiftWorkOrderData } = useSelector(
        (state: any) => state.ProductReducer
    );

    // let { details } = shiftWorkOrderData

    // console.log("pfId", shiftWorkOrderData)

    useEffect(() => {
        setData(moment().format())
    }, [])

    useEffect(() => {
        if (pfId) {
            getShiftWorkOrders()

        }

    }, [pfId, date])

    const getShiftWorkOrders = () => {
        const params = {
            date: moment(date).format("YYYY-MM-DD"),
            pf_id: pfId
        }


        dispatch(fetchShiftWorkOrders({
            params,
            onSuccess: (success: any) => () => {

            },
            onError: (error: string) => () => {
            },
        }))
    }



    //postAddProductionPlan

    const postProductionPlan = (isInProgress, readyForFG, id) => {
        const params = {
            id: id,
            is_in_progress: isInProgress,
            is_ready_for_fg: readyForFG
        }


        dispatch(postAddProductionPlan({
            params,
            onSuccess: (success: any) => () => {

            },
            onError: (error: string) => () => {
            },
        }))
    }


    return (
        <div className="container-fluid p-2">
            <div className=''>
                <div className="mt-4">
                    <TaskGroups onClick={(code) => {
                        setPfId(code)
                    }} />
                </div>
                <div >
                    <div className='row'>
                        <div className='col-sm-4'>
                            <DateTimePicker
                                heading={'Date'}
                                placeholder={'Date'}
                                value={date ? getMomentObjFromServer(date) : null!}
                                onChange={(e) => {
                                    setData(e)
                                }}
                            />
                        </div>
                    </div>
                    {shiftWorkOrderData && shiftWorkOrderData?.details && shiftWorkOrderData?.details.length > 0 && shiftWorkOrderData?.details.map((it) => {
                        let { product_name, model, workorder_number, part_number, quantity, shift_name, expected_fd_out, expected_fd_out_shift,
                            is_in_progress,
                            is_ready_for_fg,
                            pallet_details_added,
                            is_approved,
                            id
                        } = it
                        return (
                            <Card>

                                <div className='row px-3 justify-content-between'>
                                    <div>
                                        <h6>
                                            {"PRODUCT NAME"}
                                        </h6>
                                        <div className=''
                                            style={{
                                                marginTop: "-10px",
                                                fontSize: '19px'
                                            }}
                                        >
                                            {product_name}
                                        </div>
                                    </div>
                                    <div>
                                        <h6>
                                            {"MODEL NO"}
                                        </h6>
                                        <div className=''
                                            style={{
                                                marginTop: "-10px",
                                                fontSize: '19px'
                                            }}
                                        >
                                            {model}
                                        </div>
                                    </div>
                                    <div>
                                        <h6>
                                            {"PART NO"}
                                        </h6>
                                        <div className=''
                                            style={{
                                                marginTop: "-10px",
                                                fontSize: '19px'
                                            }}
                                        >
                                            {part_number}
                                        </div>
                                    </div>
                                    <div>
                                        <h6>
                                            {"QUANTITY"}
                                        </h6>
                                        <div className=''
                                            style={{
                                                marginTop: "-10px",
                                                fontSize: '19px'
                                            }}
                                        >
                                            {quantity}
                                        </div>
                                    </div>

                                    <div className='text-right pb-2'>
                                        <h3>{shift_name}</h3>
                                        <div>
                                            <div className=''>

                                                {
                                                    is_in_progress === false && !is_ready_for_fg ?
                                                        <Button
                                                            size='sm'
                                                            text={'Mark as Inprogress'}
                                                            onClick={() => {
                                                                postProductionPlan(true, false, id)

                                                            }}
                                                        />
                                                        : <></>
                                                }



                                                {
                                                    is_in_progress && pallet_details_added === false ?
                                                        <Button
                                                            size='sm'
                                                            text={'Add Packing Details'}
                                                            onClick={() => {
                                                                dispatch(selectedShiftWorkOrderDetails(it))
                                                                goTo(ROUTES['product-module']['add-pallet-details'])
                                                            }}
                                                        />
                                                        : <></>
                                                }

                                                {
                                                    pallet_details_added && !is_ready_for_fg ?
                                                        <Button
                                                            size='sm'
                                                            text={'Ready For FG'}
                                                            onClick={() => {
                                                                postProductionPlan(false, true, id)
                                                            }}
                                                        />
                                                        : <></>
                                                }
                                                {
                                                    pallet_details_added && is_ready_for_fg ?
                                                        // <Button
                                                        //     size='sm'
                                                        //     text={'Ready For FG'}
                                                        //     onClick={() => {
                                                        //         postProductionPlan(false, true, id)
                                                        //     }}
                                                        // />
                                                        <>
                                                            <h5 className='text-success'>In PickUp</h5>
                                                        </>
                                                        : <></>
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </Card>
                        )
                    })
                    }
                </div>
            </div>

        </div >
    )
}

export { Planning }