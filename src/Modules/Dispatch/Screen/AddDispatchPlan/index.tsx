import { fetchGetShiftsPerDay, getPoDetails, getPos, getShiftDispatchWorkOrders, postAddDispatchPlan } from "@Redux";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getDisplayDate, getMomentObjFromServer, } from "@Utils";
import { useDynamicHeight, useModal, useNavigation } from "@Hooks";
import {
    Button,
    Card,
    Input,
    showToast,
    DateTimePicker,
    DropDown,
    Back,
    CommonTable,

} from "@Components";
import moment from "moment";

function AddDispatchPlan() {


    const {
        selectedDispatchPlanItem,
        posListData,
        shiftDispatchWorkOrdersList,
        selectedDispatchDate
    } = useSelector(
        (state: any) => state.ProductReducer
    );

    console.log("selectedDispatchDate==>", selectedDispatchDate);



    const dispatch = useDispatch()
    const addSectorModal = useModal(false);
    const { goBack } = useNavigation();

    const dynamicHeight: any = useDynamicHeight()

    const [planDetails, setPlanDetails] = useState<any>({
        productId: '',
        OrderItemId: '',
        shiftId: '',
        quantity: '',
        date: selectedDispatchDate
    })

    const [getPosDetails, setGetPosDetails] = useState<any>([])
    const [ProductDetails, setProductDetails] = useState<any>([])
    const [shiftDetails, setShiftDetails] = useState<any>([])
    const [poId, setPoId] = useState<any>('')
    const [groupId, setGroupId] = useState<any>([])
    const [orderDetails, setOrderDetails] = useState<any>()
    const [selectedProductQuantity, setSelectedProductQuantity] = useState<any>('')
    const [isValidQuantity, setIsValidQuantity] = useState(false)
    const [totalQuantityAdded, setTotalQuantityAdded] = useState(0)
    const [availableQuantity, setAvailableQuantity] = useState<any>()
    const [orderItemId, setOrderItemId] = useState('')


    useEffect(() => {
        getShiftPerDay()
        getOrdersList()

        if (selectedDispatchPlanItem) {
            settingPoDetails(selectedDispatchPlanItem?.order_id)
            prefillDispatchDetails()
        }
    }, [])

    useEffect(() => {
        if (posListData) {
            const filteredItem = posListData.filter((item) => item.id === selectedDispatchPlanItem?.order_id)
            setOrderDetails(filteredItem)
        }
    }, [posListData])


    const prefillDispatchDetails = () => {

        setPoId({ id: selectedDispatchPlanItem?.order_id })

        let dispatchInitData = { ...planDetails };

        if (selectedDispatchPlanItem) {

            if (selectedDispatchPlanItem.order_item_id)
                dispatchInitData.OrderItemId = selectedDispatchPlanItem.order_item_id
            dispatchInitData.productId = {
                id: selectedDispatchPlanItem.order_item_id, text: selectedDispatchPlanItem.product_name, name: selectedDispatchPlanItem.product_name,
            };

            if (selectedDispatchPlanItem.quantity)
                dispatchInitData.quantity = selectedDispatchPlanItem.quantity;

            if (selectedDispatchPlanItem.shift_id)
                dispatchInitData.shiftId = {
                    id: selectedDispatchPlanItem.shift_id, text: selectedDispatchPlanItem.shift_name, name: selectedDispatchPlanItem.shift_name,
                };

            if (selectedDispatchPlanItem.expected_dispatch_date)
                dispatchInitData.date = selectedDispatchPlanItem.expected_dispatch_date;

        }
        setPlanDetails(dispatchInitData)
        // fetchShiftDispatchWorkOrders(selectedDispatchPlanItem?.order_item_id)
    }


    function getShiftPerDay() {
        const params = {}
        dispatch(
            fetchGetShiftsPerDay({
                params,
                onSuccess: (success: any) => () => {
                    const shiftDetails = success?.details
                    if (shiftDetails && shiftDetails.length > 0) {
                        const displayCompanyDropdown = shiftDetails.map(each => {
                            const { id, name } = each
                            return {
                                id: id, text: name, name: name,
                            }
                        })
                        setShiftDetails(displayCompanyDropdown)
                    }
                },
                onError: (error: string) => () => {
                    // showToast('Sector is already exists');
                },
            })
        );
    }


    const getOrdersList = () => {

        const params = {
        }
        dispatch(
            getPos({
                params,
                onSuccess: (success) => () => {
                    const companies = success?.details?.data
                    if (companies && companies.length > 0) {
                        const displayCompanyDropdown = companies.map(each => {
                            const { id, products } = each
                            return {
                                id: id, text: products, name: products,
                            }
                        })
                        setGetPosDetails(displayCompanyDropdown)
                    }

                },
                onError: (error) => () => {
                },
            })
        );
    }

    const settingPoDetails = (id?: string) => {

        const params = {
            id: id ? id : poId?.id
        }
        dispatch(getPoDetails({
            params,
            onSuccess: (success) => () => {
                const product = success?.details?.products
                console.log("product", product);

                setGroupId(product)
                if (product && product.length > 0) {
                    const displayCompanyDropdown = product.map(each => {
                        return {
                            id: each.product.id, text: each.product.name, name: each.product.name,
                        }
                    })
                    setProductDetails(displayCompanyDropdown)
                }
            },
            onError: (error) => () => {
                showToast(error, 'error')
            },
        }))
    }

    useEffect(() => {
        poId && settingPoDetails()
    }, [poId])

    useEffect(() => {
        groupId && groupId.length > 0 && groupId.map((el) => {
            if (el?.product?.id === planDetails?.productId?.id) {
                setSelectedProductQuantity(el.quantity)
                fetchShiftDispatchWorkOrders(el.id, el.quantity)
                setOrderItemId(el.id)
                setPlanDetails({ ...planDetails, OrderItemId: el.id, quantity: el.quantity })
            }
        })
    }, [planDetails.productId])


    useEffect(() => {
        if (shiftDispatchWorkOrdersList && shiftDispatchWorkOrdersList?.length > 0) {
            if (planDetails.quantity <= availableQuantity) {
                setIsValidQuantity(true)
            }
            else {
                setIsValidQuantity(false)
            }
        }
        else if (planDetails.quantity <= selectedProductQuantity) {
            setIsValidQuantity(true)
        }
        else {
            setIsValidQuantity(false)
        }

    }, [planDetails.quantity, shiftDispatchWorkOrdersList])


    const fetchShiftDispatchWorkOrders = (id, productQuantity?) => {

        const params = {
            order_item_id: id
        }

        dispatch(
            getShiftDispatchWorkOrders({
                params,
                onSuccess: (success) => () => {
                    const sum = success?.details.reduce((total, obj) => total + obj.quantity, 0);
                    const availability = productQuantity - sum

                    if (success.details && success.details.length > 0) {
                        setTotalQuantityAdded(sum)
                        setPlanDetails({ ...planDetails, OrderItemId: id, quantity: availability })
                        setAvailableQuantity(availability)
                    }

                },
                onError: (error) => () => {
                },
            })
        );
    }


    const validatePostParams = () => {

        if (!planDetails.OrderItemId) {
            showToast('Please select product', 'error')
            return false
        }
        else if (!planDetails.shiftId.id) {
            showToast('Please select Shift', 'error')
            return false
        }
        else if (!planDetails.quantity) {
            showToast('Your exceeded the quantity limit', 'error')
            return false
        }
        else if (!isValidQuantity) {
            showToast('Please enter valid quantity', 'error')
            return false
        }
        else if (!planDetails.date) {
            showToast('Please select date', 'error')
            return false
        }
        else {
            return true
        }

    }

    const onAddDispatchPlan = () => {

        const params = {
            order_item_id: planDetails.OrderItemId,
            expected_shift_id: planDetails.shiftId.id,
            quantity: planDetails.quantity,
            expected_dispatch_date: moment(planDetails.date).format("YYYY-MM-DD"),
            ...(selectedDispatchPlanItem && { id: selectedDispatchPlanItem.id })
        }


        if (validatePostParams()) {
            dispatch(postAddDispatchPlan({
                params,
                onSuccess: (success) => () => {
                    showToast(success.message, 'success')
                    goBack()
                },
                onError: (error) => () => {
                    showToast(error, 'error')
                    addSectorModal.hide()
                },
            }))
        }

    }



    const normalizedTableData = (data: any) => {

        if (data && data?.length > 0)

            return data?.map((el: any) => {
                const { product_name, model, part_number, quantity, shift_name, vehicle_number, expected_dispatch_date } = el
                return {
                    'Product name': product_name,
                    model: model,
                    'part No': part_number,
                    quantity: quantity,
                    'shift name': shift_name,

                };
            });
    };


    return (

        <div className='container-fluid'>
            <div className='mb-2 mt-2'>
                <Back text={selectedDispatchPlanItem ? 'Edit Dispatch plan' : 'Add Dispatch plan'} />
            </div>
            <Card className={'overflow-auto scroll-hidden'} style={{ height: dynamicHeight.dynamicHeight - 80 }}>
                <div className="">

                    <div className="row">
                        {selectedDispatchPlanItem ?
                            <div className="col-sm-6">
                                <Input
                                    disabled={true}
                                    heading={'PO'}
                                    value={orderDetails && orderDetails[0]?.products}
                                />
                            </div> :

                            <div className="col-sm-6">
                                <DropDown
                                    heading={"Select Po"}
                                    placeHolder={'Select PO'}
                                    data={getPosDetails}
                                    disabled={selectedDispatchPlanItem ? true : false}
                                    onChange={(item) => {
                                        // setPlanDetails({ ...planDetails, OrderItemId: item })
                                        setPoId(item)
                                    }}
                                    selected={poId}
                                />
                            </div>}

                        {selectedDispatchPlanItem ?
                            <div className="col-sm-6">
                                <Input
                                    disabled={true}
                                    heading={'Product'}
                                    value={planDetails?.productId && planDetails?.productId?.name}
                                />
                            </div> :

                            <div className="col-sm-6">
                                <DropDown
                                    heading={"Select Product"}
                                    placeHolder={'Select Product'}
                                    data={ProductDetails}
                                    onChange={(item) => {
                                        setPlanDetails({ ...planDetails, productId: item })
                                    }}
                                    value={planDetails.productId}
                                    selected={planDetails.productId}
                                />
                            </div>}



                    </div>

                    {planDetails.productId.id && shiftDispatchWorkOrdersList && shiftDispatchWorkOrdersList.length > 0 &&
                        <div className="mb-4">
                            <h3>{'Existing dispatch plans'}</h3>
                            <div style={{
                                marginLeft: "-23px",
                                marginRight: "-23px",
                            }}>
                                <CommonTable
                                    isPagination
                                    tableDataSet={shiftDispatchWorkOrdersList}
                                    displayDataSet={normalizedTableData(shiftDispatchWorkOrdersList)}
                                />
                            </div>
                        </div>
                    }

                    <div className="row">
                        <div className="col-sm-6">
                            <Input
                                heading={'Quantity'}
                                placeholder={'Quantity'}
                                value={planDetails.quantity}
                                onChange={(e) => {
                                    // if (e.target.value <= selectedProductQuantity) {
                                    setPlanDetails({ ...planDetails, quantity: e.target.value })
                                    // }
                                }}
                            />
                        </div>
                        <div className="col-sm-6">
                            <Input
                                heading={'Date'}
                                disabled={true}
                                value={planDetails.date}
                            />
                            {/* <DateTimePicker
                                disableFuture
                                heading={"Date"}
                                placeholder={'Select date'}
                                type="date"
                                value={planDetails.date ? getMomentObjFromServer(planDetails.date) : null!}
                                onChange={(e) => {
                                    setPlanDetails({ ...planDetails, date: e })
                                }} /> */}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-sm-6">
                            <DropDown
                                heading={"Shift"}
                                placeHolder={'Select shift'}
                                data={shiftDetails}
                                onChange={(item) => {
                                    setPlanDetails({ ...planDetails, shiftId: item })
                                }}
                                value={planDetails.shiftId}
                                selected={planDetails.shiftId}
                            />
                        </div>
                    </div>

                </div>


                <div className={'text-right'}>
                    <Button
                        text={'Submit'}
                        size={'md'}
                        onClick={() => {
                            onAddDispatchPlan()
                        }}
                    />
                </div>
            </Card>
        </div>




    )
}

export { AddDispatchPlan }