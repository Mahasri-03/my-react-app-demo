import React, { useEffect, useState } from 'react'
import { Back, Button, Card, CommonTable, DropDownIcon, NoDataFound, DropDownMenu, Modal, Input, showToast, DateTimePicker, Image } from '@Components'
import { useDynamicHeight, useModal, useNavigation } from '@Hooks'
import { ROUTES } from '@Routes'
import { getProducts, getShiftDispatchWorkOrders, postAddDispatchPlan, settingSelectedDispatchDate, settingSelectedDispatchPlanItem, settingSelectedProductItem } from '@Redux'
import { useDispatch, useSelector } from 'react-redux'
import { getDisplayDate, getDisplayDateFormat, getMomentObjFromServer, paginationHandler } from '@Utils'
import { DropdownToggle } from 'reactstrap'
import moment from 'moment'
import { icons } from '@Assets'

const DROPDOWN_ITEM = [
    // { id: 1, name: 'Edit' },
    { id: 2, name: 'Add vehicle number' }
]

interface ListProps {
    variant?: 'default' | 'fg'
}

function DispatchList({ variant = 'default' }: ListProps) {

    const dynamicHeight: any = useDynamicHeight()
    const { goTo } = useNavigation();
    const dispatch = useDispatch()

    const { shiftDispatchWorkOrdersList, shiftDispatchWorkOrdersNumOfPages, shiftDispatchWorkOrdersCurrentPages } = useSelector(
        (state: any) => state.ProductReducer
    );
    const isVehicleAddModel = useModal(false)
    const [vehicleNumber, setVehicleNumber] = useState('')
    const [selectedItem, setSelectedItem] = useState<any>()
    const [date, setDate] = useState<any>()


    const [startDate, setStartDate] = useState(moment().startOf('week').format('MMMM DD, YYYY'))
    const [endDate, setEndDate] = useState(moment().endOf('week').format('MMMM DD, YYYY'))
    const [currentWeek, setCurrentWeek] = useState(0)


    useEffect(() => {
        fetchShiftDispatchWorkOrders(shiftDispatchWorkOrdersCurrentPages)
        setDate(moment().format())

    }, [])



    const fetchShiftDispatchWorkOrders = (page_number: any) => {

        const params = {
            ...(page_number && { page_number }),
            from_date: moment().startOf('week').format('YYYY-MM-DD'),
            to_date: moment().endOf('week').format('YYYY-MM-DD')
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

    const normalizedTableData = (data: any) => {

        if (data && data?.length > 0)

            return data?.map((el: any) => {
                const { product_name, model, part_number, quantity, shift_name, vehicle_number, expected_dispatch_date, po_number } = el
                return {
                    'Product name': product_name,
                    model: model,
                    'part No': part_number,
                    'PO number': po_number,
                    quantity: quantity,
                    'shift name': shift_name,
                    'dispatch date': getDisplayDate(expected_dispatch_date),
                    'vehicle number': vehicle_number ? vehicle_number : '-',
                    "": !vehicle_number ? <DropDownMenu
                        data={DROPDOWN_ITEM}
                        onItemClick={(e, item) => {
                            if (item.name === 'Edit') {
                                e.stopPropagation()
                                manageRoutingHandler(el)
                            }
                            else {
                                setSelectedItem(el)
                                e.stopPropagation()
                                isVehicleAddModel.show()
                            }
                        }}
                    /> : <></>
                };
            });
    };

    const manageRoutingHandler = (item: any) => {
        item ? dispatch(settingSelectedDispatchPlanItem(item)) : dispatch(settingSelectedDispatchPlanItem(undefined))
        goTo(ROUTES['dispatch-module']['add-dispatch-plan'])
    }

    const onSubmit = () => {
        const params = {
            vehicle_number: vehicleNumber,
            id: selectedItem?.id
        }

        if (vehicleNumber) {
            dispatch(postAddDispatchPlan({
                params,
                onSuccess: (success) => () => {
                    showToast(success.message, 'success')
                    fetchShiftDispatchWorkOrders(shiftDispatchWorkOrdersCurrentPages)
                    isVehicleAddModel.hide()
                    setVehicleNumber('')
                },
                onError: (error) => () => {
                    showToast(error, 'error')
                    isVehicleAddModel.hide()
                },
            }))
        }
        else {
            showToast('Vehicle number should not be empty', 'error')
        }
    }

    const getPreviousWeekDates = () => {
        const currentDate = moment();
        const week = 1 + currentWeek
        const startOfWeek = currentDate.clone().startOf("isoWeek").subtract(week, "week").format('MMMM DD, YYYY');
        const endOfWeek = currentDate.clone().endOf("isoWeek").subtract(week, "week").format('MMMM DD, YYYY');
        setStartDate(startOfWeek)
        setEndDate(endOfWeek)
        setCurrentWeek(week)

    };


    const getNextWeekDates = () => {
        const currentDate = moment();
        const week = 1 + currentWeek
        const startOfWeek = currentDate.clone().startOf("isoWeek").add(week, "week").format('MMMM DD, YYYY');
        const endOfWeek = currentDate.clone().endOf("isoWeek").add(week, "week").format('MMMM DD, YYYY');
        setStartDate(startOfWeek)
        setEndDate(endOfWeek)
        setCurrentWeek(week)
    };

    const getDatesBetween = (startDate, endDate) => {
        const dates: any = [];
        const currentDate = moment(startDate);

        while (currentDate.isSameOrBefore(endDate, "day")) {
            dates.push(currentDate.format("YYYY-MM-DD"));
            currentDate.add(1, "day");
        }

        return dates;
    };


    function isDateExits(array, date) {
        if (array && array.length > 0) {
            return array.some(each => {
                return each.expected_dispatch_date === date
            })
        }
    }


    return (
        <>
            <div className='container-fluid'>
                <div className='mb-2 mt-2'>
                    <Back text={'Dispatch list'} />
                </div>
                {/* <Card className={'overflow-auto scroll-hidden'} style={{ height:  dynamicHeight.dynamicHeight - 80 }}>
                    <div className={'text-right'}>
                        <Button
                            text={'Add new'}
                            size={'sm'}
                            onClick={() => {
                                manageRoutingHandler(undefined)
                            }}
                        />
                    </div>

                    <div className='mt-3 ' style={{
                        marginLeft: "-23px",
                        marginRight: "-23px",
                        // height: dynamicHeight.dynamicWidth <= 1400 ? dynamicHeight.dynamicHeight - 40 : dynamicHeight.dynamicHeight - 160
                    }}>
                        {shiftDispatchWorkOrdersList && shiftDispatchWorkOrdersList?.length > 0 ?
                            <CommonTable
                                isPagination
                                tableDataSet={shiftDispatchWorkOrdersList}
                                displayDataSet={normalizedTableData(shiftDispatchWorkOrdersList)}
                                currentPage={shiftDispatchWorkOrdersCurrentPages}
                                noOfPage={shiftDispatchWorkOrdersNumOfPages}
                                paginationNumberClick={(currentPage) => {
                                    fetchShiftDispatchWorkOrders(paginationHandler("current", currentPage));
                                }}
                                previousClick={() => {
                                    fetchShiftDispatchWorkOrders(paginationHandler("prev", shiftDispatchWorkOrdersCurrentPages))
                                }
                                }
                                nextClick={() => {
                                    fetchShiftDispatchWorkOrders(paginationHandler("next", shiftDispatchWorkOrdersCurrentPages));
                                }
                                }
                            />
                            :
                            <NoDataFound />
                        }
                    </div>
                </Card> */}

                <div className='card mx--2 p-4' style={{ flexDirection: 'row' }}>
                    <div className="h3">{'This Week'}</div>
                    <div className="h3  col">{`(${startDate} - ${endDate})`}</div>
                </div>

                {/* <div>
                    <Image className="mx-2" src={icons.previousArrow} height={20} width={20} onClick={() => { getPreviousWeekDates() }} />
                    <Image className="mx-2" src={icons.next} height={20} width={20} onClick={() => { getNextWeekDates() }} />
                </div> */}
                {
                    getDatesBetween(startDate, endDate) && getDatesBetween(startDate, endDate).length > 0 && getDatesBetween(startDate, endDate).map((date: any) => {
                        return (
                            <div className="card card-body" key={date.id}>
                                <div className="my-3">
                                    {'Date : '}{getDisplayDate(date)}
                                </div>
                                <div className="">

                                    {shiftDispatchWorkOrdersList && shiftDispatchWorkOrdersList.length && shiftDispatchWorkOrdersList.map((el: any) => {

                                        if (date === el.expected_dispatch_date) {
                                            return (
                                                <>
                                                    <div className='row col py-2'>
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
                                                                    <h5 className='text-primary' style={{ cursor: 'pointer' }}
                                                                        onClick={() => {
                                                                            setSelectedItem(el)
                                                                            isVehicleAddModel.show()
                                                                        }}
                                                                    >{'Add vehicle'}</h5>
                                                                }
                                                            </div>
                                                        </div>
                                                    </div>

                                                </>
                                            )
                                        }

                                    })
                                    }
                                    <div>

                                        {!isDateExits(shiftDispatchWorkOrdersList, date) ?
                                            <>
                                                <NoDataFound />

                                                <div className='text-right'>
                                                    <Button
                                                        size={'sm'}
                                                        text={'Add'}
                                                        onClick={() => {
                                                            dispatch(settingSelectedDispatchDate(date))
                                                            manageRoutingHandler(undefined)
                                                        }}
                                                    />
                                                </div> </> :
                                            <div className='text-right'>
                                                <Button
                                                    size={'sm'}
                                                    text={'Add another'}
                                                    onClick={() => {
                                                        dispatch(settingSelectedDispatchDate(date))
                                                        manageRoutingHandler(undefined)
                                                    }}
                                                />
                                            </div>
                                        }
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>

            <Modal
                isOpen={isVehicleAddModel.visible}
                onClose={() => {
                    isVehicleAddModel.hide()
                    setVehicleNumber('')
                }}
                size={'sm'}
            >

                <Input
                    heading={'Vehicle number'}
                    placeholder={'Enter vehicle number'}
                    value={vehicleNumber}
                    onChange={(e) => {
                        setVehicleNumber(e.target.value)
                    }}
                />

                <div className='text-right'>
                    <Button
                        text={'Submit'}
                        onClick={() => {
                            onSubmit()
                        }}
                    />
                </div>

            </Modal>
        </>
    )
}

export { DispatchList }