import { Button, Card, CommonTable, DateTimePicker, DropDown, Input, InputHeading, Modal, NoDataFound, NoRecordsFound, showToast } from '@Components'
import { useNavigation } from '@Hooks'
import { TaskGroups } from '@Modules'
import { fetchProductionWorkOrderPallets, fetchShiftWorkOrders, postAddProductionPlan, fetchProductionWorkOrderPalletsSuccess, postUpdatePalletDetails, fetchStoreLocation } from '@Redux'
import { ROUTES } from '@Routes'
import { getMomentObjFromServer } from '@Utils'
import moment from 'moment'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useDropDown } from '@Hooks'
// import { Dropdown } from 'reactstrap'

function FGStoreInwardPlan() {
    const { goTo } = useNavigation();
    const { shiftWorkOrderData, prodWorkOrderPalletList, storedLocationData } = useSelector(
        (state: any) => state.ProductReducer
    );


    const dispatch = useDispatch()

    const [pfId, setPfId] = useState<any>()
    const [date, setData] = useState<any>()
    const [selected, setSelected] = useState()
    const [isShowDetails, setIsShowDetails] = useState(false)
    const [isInTransitModalOpen, setIsTransitModalOpen] = useState(false)
    const [locationCode, setLocationCode] = useState(storedLocationData && storedLocationData.length > 0 ? storedLocationData : [])
    const [changeStatusItem, setChangeStatusItem] = useState<any>('')
    const location = useDropDown({})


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
            expected_fg_out: moment(date).format("YYYY-MM-DD"),
            pf_id: pfId,
        }
        // console.log("parammmm==>", params)

        dispatch(fetchShiftWorkOrders({
            params,
            onSuccess: (success: any) => () => {

            },
            onError: (error: any) => () => {
            },
        }))
    }

    //getProductionWorkOrderPallets api

    const getProductionWorkOrderPallets = (el) => {
        // console.log("prooodid==>", el)
        const params = {
            production_plan_id: el?.id,
            lot_number: el?.lot_number
        }
        console.log("elellelot", params)
        dispatch(fetchProductionWorkOrderPallets({
            params,
            onSuccess: (success: any) => () => {
                // console.log("sucucuc==>", success)
                // normalizedTableData(success.details)
            },
            onError: (error: string) => () => {
            },
        }))
    }

    const normalizedTableData = (data: any) => {
        if (data && data?.length > 0)

            return data?.map((el: any) => {
                const { code, product, bin_per_pallet, product_per_bin, total_bins, total_products, is_approved_by_fg, is_fg_tansit_in_progress } = el
                const { name, model, part_number } = product
                return {
                    code: code,
                    name: name,
                    model: model,
                    'part number': part_number,
                    'total products': total_products,
                    'total bins': total_bins,
                    'Products per bin': product_per_bin,
                    'bin per pallet': bin_per_pallet,
                    "": is_approved_by_fg && !is_fg_tansit_in_progress ? <Button
                        text={'Mark as Intransit'}
                        size='sm'
                        onClick={() => {
                            getStoreLocation()
                            setIsTransitModalOpen(true)
                            setChangeStatusItem(el)
                        }}
                    /> : is_fg_tansit_in_progress ? <Button
                        size='sm'
                        text={"Moved to FG"}
                        onClick={() => {
                            // onApprovePalletDetails("approve", el)
                        }}
                    /> : <Button
                        size='sm'
                        text={"Submit"}
                        onClick={() => {
                            onApprovePalletDetails("approve", el)
                        }}
                    />,
                    " ": !is_approved_by_fg ? <Button
                        size='sm'
                        text={"Reject"}
                        onClick={() => {
                            onApprovePalletDetails("reject", el)
                        }}
                    /> : <></>
                };
            });
    };

    // approve or reject

    const onApprovePalletDetails = (type, el) => {
        // console.log("elllidd==>", el.id)
        const params = {
            id: el?.id,
            is_approved_by_fg: type === 'approve' ? true : false,
            is_rejected_by_fg: type === 'reject' ? true : false,
            ...(type === 'approve' && { fg_approved_date: new Date() })
        }
        dispatch(postUpdatePalletDetails({
            params,
            onSuccess: (success: any) => () => {
                getProductionWorkOrderPallets(el)
                showToast(success.message, 'success')
            },
            onError: (error: string) => () => {
            },
        }))

    }

    const getStoreLocation = () => {
        const params = {}

        dispatch(fetchStoreLocation({
            params,
            onSuccess: (success: any) => () => {

                // console.log(JSON.stringify(success));

                const modified = [...success.details]
                if (modified && modified.length > 0) {
                    const displayCompanyDropdown = modified.map(each => {
                        return {
                            id: each.id, text: each.code, name: each.name,
                        }
                    })
                    setLocationCode(displayCompanyDropdown)
                }
            },
            onError: (error: string) => () => {
            },
        }))

    }
    // console.log("setChangeStatusItem=>", changeStatusItem)
    const onSubmitLocation = () => {
        const params = {
            is_fg_tansit_in_progress: true,
            fg_stored_date: new Date(),
            store_location_id: location.value.id,
            id: changeStatusItem.id
        }
        // console.log("papapap==>", params)
        dispatch(postUpdatePalletDetails({
            params,
            onSuccess: (success: any) => () => {
                showToast(success.message, 'success')
                location.onChange({})
                setIsTransitModalOpen(false)
                getProductionWorkOrderPallets(changeStatusItem)
            },
            onError: (error: any) => () => {
            },
        }))

    }
    return (
        <div className="container-fluid">
            <div className=''>
                <div>
                    <div className="mt-4">
                        <TaskGroups onClick={(code) => {
                            setPfId(code)
                        }} />
                    </div>
                    <div>
                        <div>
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
                        {shiftWorkOrderData && shiftWorkOrderData?.details && shiftWorkOrderData?.details.length > 0 ? shiftWorkOrderData?.details.map((it, index) => {
                            let { product_name, model, workorder_number, part_number, quantity, shift_name, expected_fd_out, expected_fd_out_shift,
                                is_in_progress, is_moved_to_fg,
                                is_ready_for_fg,
                                is_approved,
                                id
                            } = it
                            return (
                                <Card >
                                    <div className='overflow-auto mx--3 overflow-hide'>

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
                                                <div className='' style={{
                                                    marginTop: "-10px",
                                                    fontSize: '19px'
                                                }}>
                                                    {part_number}
                                                </div>
                                            </div>
                                            <div>
                                                <h6>
                                                    {"QUANTITY"}
                                                </h6>
                                                <div className='' style={{
                                                    marginTop: "-10px",
                                                    fontSize: '19px'
                                                }}>
                                                    {quantity}
                                                </div>
                                            </div>
                                            <div>
                                                {!is_ready_for_fg ? (
                                                    <>
                                                        <h6>{'STATUS'}</h6>
                                                        <div className='' style={{
                                                            marginTop: "-10px",
                                                            fontSize: '19px'
                                                        }}>
                                                            {"Yet to come"}
                                                        </div>
                                                    </>)
                                                    : <Button
                                                        text={`View Details`}
                                                        size='sm'
                                                        onClick={() => {
                                                            setSelected(index)
                                                            dispatch(fetchProductionWorkOrderPalletsSuccess(undefined))
                                                            getProductionWorkOrderPallets(it)
                                                            setIsShowDetails(!isShowDetails)
                                                        }}
                                                    />
                                                }
                                            </div>
                                            <div className='text-right pb-2'>
                                                <h3>{shift_name}</h3>
                                            </div>
                                        </div>
                                        <div>



                                            {selected === index && prodWorkOrderPalletList && isShowDetails && prodWorkOrderPalletList?.length > 0 ? 
                                            <div>
                                                <CommonTable
                                                    tableDataSet={prodWorkOrderPalletList}
                                                    displayDataSet={normalizedTableData(prodWorkOrderPalletList)}
                                                />
                                                </div>
                                                : <NoDataFound />
                                            }

                                        </div>
                                    </div>

                                </Card>
                            )
                        })
                            :
                            <NoRecordsFound />
                        }
                    </div>


                    <Modal
                        isOpen={isInTransitModalOpen}
                        onClose={() => {
                            setIsTransitModalOpen(false)
                            location.onChange({})

                            // setVehicleNumber('')
                        }}
                        size={'sm'}
                    >


                        <DropDown heading={'Location Code'} data={locationCode} selected={location.value} onChange={location.onChange} />



                        <div className='text-right'>
                            <Button
                                text={'Submit'}
                                onClick={() => {
                                    onSubmitLocation()
                                }}
                            />
                        </div>

                    </Modal>


                </div>
            </div>
        </div>

    )
}

export { FGStoreInwardPlan }