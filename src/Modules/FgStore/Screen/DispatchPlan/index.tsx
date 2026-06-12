import React, { useEffect, useState } from 'react'
import { Back, Button, Card, CommonTable, DropDownIcon, NoDataFound, DropDownMenu, Modal, Input, showToast, DateTimePicker } from '@Components'
import { useDynamicHeight, useModal, useNavigation } from '@Hooks'
import { ROUTES } from '@Routes'
import { getProducts, getShiftDispatchWorkOrders, postAddDispatchPlan, settingSelectedDispatchDate, settingSelectedDispatchPlanItem, settingSelectedProductItem } from '@Redux'
import { useDispatch, useSelector } from 'react-redux'
import { getDateFromServer, getDisplayDate, getDisplayDateFormat, getMomentObjFromServer, paginationHandler } from '@Utils'
import { DropdownToggle } from 'reactstrap'
import moment from 'moment'


function DispatchPlan() {

    const dynamicHeight: any = useDynamicHeight()
    const { goTo } = useNavigation();
    const dispatch = useDispatch()

    const { shiftDispatchWorkOrdersList, shiftDispatchWorkOrdersNumOfPages, shiftDispatchWorkOrdersCurrentPages } = useSelector(
        (state: any) => state.ProductReducer
    );

    const [date, setDate] = useState<any>()


    useEffect(() => {
        setDate(moment().format())

    }, [])

    useEffect(() => {
        fetchShiftDispatchWorkOrders(shiftDispatchWorkOrdersCurrentPages)
    }, [date])



    const fetchShiftDispatchWorkOrders = (page_number: any) => {

        const params = {
            ...(page_number && { page_number }),
            from_date: getDateFromServer(date),
            to_date: getDateFromServer(date)
            // "order_item_id":"8556823c-4498-4082-a782-99de218507a3"
        }


        dispatch(
            getShiftDispatchWorkOrders({
                params,
                onSuccess: (success) => () => {
                },
                onError: (error) => () => {
                },
            })
        );
    }


    return (
        <>
            <div className='container-fluid'>
                <div className='mb-2 mt-2'>
                    <Back text={'Dispatch list'} />
                </div>

                <div className={'row'}>
                    <div className='col-sm-4'>
                        <DateTimePicker
                            disableFuture
                            heading={'Date'}
                            placeholder={'Date'}
                            value={date ? getMomentObjFromServer(date) : null!}
                            onChange={(e) => {
                                setDate(e)
                            }}
                        />
                    </div>
                </div>


                <div className="card card-body" >
                    <div className="my-3">
                        {'Date : '}{getDisplayDateFormat(date)}
                    </div>
                    <div className="">

                        {shiftDispatchWorkOrdersList && shiftDispatchWorkOrdersList?.length > 0 ? shiftDispatchWorkOrdersList?.map((el: any) => {

                            if (getDateFromServer(date) === el?.expected_dispatch_date) {
                                return (
                                    <>
                                        <div className='row col py-3'>
                                            <div className='col'>
                                                <h5>
                                                    {"PRODUCT NAME"}
                                                </h5>
                                                <div className=''
                                                >
                                                    {el?.product_name}
                                                </div>
                                            </div>
                                            <div className='col'>
                                                <h5>
                                                    {"MODEL NO"}
                                                </h5>
                                                <div className=''
                                                >
                                                    {el?.model}
                                                </div>
                                            </div>
                                            <div className='col'>
                                                <h5>
                                                    {"PART NO"}
                                                </h5>
                                                <div className=''
                                                >
                                                    {el?.part_number}
                                                </div>
                                            </div>

                                            <div className='col'>
                                                <h5>
                                                    {"PO NO"}
                                                </h5>
                                                <div className=''
                                                >
                                                    {el?.po_number}
                                                </div>
                                            </div>

                                            <div className='col'>
                                                <h5>
                                                    {"Quantity"}
                                                </h5>
                                                <div className=''
                                                >
                                                    {el?.quantity}
                                                </div>
                                            </div>

                                            <div className='col'>
                                                <h5>
                                                    {"Shift name"}
                                                </h5>
                                                <div className=''
                                                >
                                                    {el?.shift_name}
                                                </div>
                                            </div>

                                            <div className='col'>
                                                <h5>
                                                    {"Vehicle number"}
                                                </h5>
                                                <div className=''
                                                >
                                                    {el?.vehicle_number ? el?.vehicle_number :
                                                        <h5>{'Add vehicle'}</h5>
                                                    }
                                                </div>
                                            </div>
                                        </div>

                                    </>
                                )
                            }

                        }) :
                            <NoDataFound />
                        }


                    </div>
                </div>

            </div>
        </>
    )
}

export { DispatchPlan }