import React, { useEffect, useState } from 'react'
import { Back, Button, Card, CommonTable, InputHeading, NoDataFound, SearchInput } from '@Components'
import { useDynamicHeight, useNavigation } from '@Hooks'
import { ROUTES } from '@Routes'
import { fetchPoItem, getPos, getProducts, fetchStoreLocation, settingSelectedProductItem, getPoDetails } from '@Redux'
import { useDispatch, useSelector } from 'react-redux'
import { getDisplayDateFormat, paginationHandler } from '@Utils'
import moment from 'moment'

const EMPLOYEE_VIEW_TYPES = [
    { id: 1, name: 'Basic Info' },
    { id: 2, name: 'Plan' },
    { id: 3, name: 'Product' },
    { id: 4, name: 'Store' },
    { id: 5, name: 'FG Store' },
    { id: 6, name: 'In-Production' },

]

function OrderDetails() {

    const dynamicHeight: any = useDynamicHeight()
    const { goTo } = useNavigation();
    const dispatch = useDispatch()
    const [isOpenChecked, setIsOpenChecked] = useState<any>(false)



    const { productItemDetail, poItem, selectedOrderDetails, storedLocationData } = useSelector(
        (state: any) => state.ProductReducer
    );
    console.log("productItemDetail==>", selectedOrderDetails)
    const [ordersList, setOrdersList] = useState<any>([])

    const [currentView, setCurrentView] = useState(1)
    const [companyItem, setCompanyItem] = useState<any>()



    useEffect(() => {
        getProducts()
        // getProductsList(productCurrentPages)
    }, [])

    useEffect(() => {
        settingPoDetails()
        if (currentView === 2) {
            getPoItem()
        }
        else if (currentView === 5) {
            getStoreLocation('', '')
        }
        else if (currentView === 6) {
            getPoItem()
        }

    }, [currentView])


    const getPoItem = () => {
        const params = {
            product_id: selectedOrderDetails.id,
            ...(currentView === 3 && { is_in_fg: false }),
            ...(currentView === 4 && { is_in_fg: true })
        }
        dispatch(fetchPoItem({
            params,
            onSuccess: (success) => () => {
                console.log("success0909090909", success)
            },
            onError: (error) => () => {
            },
        }))
    }

    const getProducts = () => {
        const params = {
            product_id: selectedOrderDetails.id
        }
        dispatch(getPos({
            params,
            onSuccess: (success) => () => {
            },
            onError: (error) => () => {
            },
        }))
    }

    const settingPoDetails = () => {
        const params = {
            id: selectedOrderDetails?.id
        }
        dispatch(getPoDetails({
            params,
            onSuccess: (success) => () => {
                preFillPoDetails(success?.details)
            },
            onError: (error) => () => {
            },
        }))
    }

    const preFillPoDetails = (data) => {
        let { po_number, description, products, quantity } = data
        console.log("data", data);

        setCompanyItem({ name: data?.client_name, id: data?.client_id })

        if (products && products.length > 0) {
            let array: any = []
            products.map(each => {
                let data1 = {
                    ...each,
                    productId: each.product.id,
                    productName: each.product.name,
                    quantity: each.quantity,
                    expectedDeliveryDate: each.expected_delivery_date
                }
                array.push(data1)
            })
            setOrdersList(array)
        }
    }


    const normalizedTableData = (data: any) => {

        if (data && data?.length > 0)

            return data?.map((el: any, index) => {
                const { productName, quantity, productId, expectedDeliveryDate, } = el


                return {
                    'Product name': productName,
                    quantity: quantity,
                    'Expected delivery date': getDisplayDateFormat(expectedDeliveryDate),
                    "": <h5 style={{ cursor: 'pointer' }} onClick={(e) => {
                        e.stopPropagation()
                        // poNumber.set(po_number)
                        // setDescription(description)
                        // setQuantity(quantity)
                        // product.onChange({ id: productId, text: productName, value: productName })
                        // setExpectedDeliveryDate(expectedDeliveryDate.split('T')[0])
                        // setSelectedItemIndex(index)
                    }}>{'Edit'}</h5>
                };
            });
    };

    const getStoreLocation = (name, code) => {
        const params = {
            product_ids: [selectedOrderDetails.id],
            ...(name && { q: name }),
            ...(code && { q_code: code }),
            is_open: isOpenChecked
        }
        dispatch(fetchStoreLocation({
            params,
            onSuccess: (success) => () => {
            },
            onError: (error) => () => {
            },
        }))
    }





    return (
        <>
            <div className='container-fluid'>
                <div className='mb-2 mt-2'>
                    <Back text={'Order Details'} />
                </div>
                {/* <Card className={'overflow-auto scroll-hidden'} style={{ height: dynamicHeight.dynamicWidth <= 1400 ? dynamicHeight.dynamicHeight - 40 : dynamicHeight.dynamicHeight - 80 }}>

                   
                </Card> */}

                <Card additionClass="mx-4">
                    <ul
                        className="nav nav-pills nav-fill text-center justify-content-between"
                    >
                        {EMPLOYEE_VIEW_TYPES.map((el: any, index: number) => {
                            return (
                                <div className="col" onClick={() => {
                                    if (el.id === 1) {
                                        setCurrentView(1)
                                    }
                                    else if (el.id === 2) {
                                        setCurrentView(2)
                                    }
                                    else if (el.id === 3) {
                                        setCurrentView(3)
                                    }
                                    else if (el.id === 4) {
                                        setCurrentView(4)
                                    }
                                    else if (el.id === 5) {
                                        setCurrentView(5)
                                    }
                                    else {
                                        setCurrentView(6)
                                    }
                                }}>
                                    <div className={`${currentView !== el.id ? 'text-uppercase text-muted mb-sm-0 mb-2' : 'text-uppercase text-primary fw-bold  mb-sm-0 mb-2'}`}
                                        style={{ cursor: 'pointer' }} onClick={() => { }}>
                                        {el.name}
                                    </div>


                                </div>
                            )
                        })}
                    </ul>
                </Card>
                {currentView === 1 && <div className='row'>
                    <div className='col-sm-12'>
                        <Card>
                            <div className='row px-5 justify-content-between'>
                                <div>
                                    <h6>
                                        {"PO NUMBER"}
                                    </h6>
                                    <div className=''
                                        style={{
                                            marginTop: "-10px",
                                            fontSize: '19px'
                                        }}
                                    >
                                        {selectedOrderDetails?.po_number}
                                    </div>
                                </div>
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
                                        {selectedOrderDetails?.products}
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
                                        {selectedOrderDetails?.client_name}
                                    </div>
                                </div>
                                <div>
                                    <h6>
                                        {"EXPECTED DELIVERY DATE"}
                                    </h6>
                                    <div className=''
                                        style={{
                                            marginTop: "-10px",
                                            fontSize: '19px'
                                        }}
                                    >
                                        {selectedOrderDetails.expected_delivery_date ? moment(selectedOrderDetails.expected_delivery_date).format("YYYY-MMM-DD") : 'null'}
                                    </div>
                                </div>
                            </div>
                            <div className='row justify-content-between px-5 pt-4'>
                                <div>
                                    <h6>
                                        {"DISPATCH DATE"}
                                    </h6>
                                    <div className=''
                                        style={{
                                            marginTop: "-10px",
                                            fontSize: '19px'
                                        }}
                                    >
                                        {selectedOrderDetails?.dispatch_date ? moment(selectedOrderDetails?.dispatch_date).format("YYYY-MMM-DD") : 'null'}
                                    </div>
                                </div>
                               
                                {/* <div>
                                    <h6>
                                        {"COMPANY BRANCH"}
                                    </h6>
                                    <div className=''
                                        style={{
                                            marginTop: "-10px",
                                            fontSize: '19px'
                                        }}
                                    > */}
                                {/* {productItemDetail.company_branch.name} */}
                                {/* </div>
                                </div> */}


                            </div>
                            <div style={{
                                    marginLeft: "-23px",
                                    marginRight: "-23px",
                                    // height: dynamicHeight.dynamicWidth <= 1400 ? dynamicHeight.dynamicHeight - 40 : dynamicHeight.dynamicHeight - 160
                                }}>
                                    <CommonTable
                                        isPagination
                                        tableDataSet={ordersList}
                                        displayDataSet={normalizedTableData(ordersList)}
                                    />
                                </div>

                        </Card>
                    </div>
                </div>}
                {currentView === 2 &&
                    poItem?.details?.data && poItem?.details?.data?.length > 0 && poItem?.details?.data.map((el) => {
                        console.log("090909=============>", el)
                        return (
                            <>
                                <Card >
                                    <div className='row justify-content-between px-3'>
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
                                                {el?.product?.name}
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
                                                {el?.quantity}
                                            </div>
                                        </div>
                                        <div>
                                            <h6>
                                                {"EXPECTED DELIVERY DATE"}
                                            </h6>
                                            <div className=''
                                                style={{
                                                    marginTop: "-10px",
                                                    fontSize: '19px'
                                                }}
                                            >
                                                {moment(el?.expected_delivery_date).format("YYYY-MMM-DD")}
                                            </div>
                                        </div>
                                        <div>
                                            <h6>
                                                {"ORDER CODE"}
                                            </h6>
                                            <div className=''
                                                style={{
                                                    marginTop: "-10px",
                                                    fontSize: '19px'
                                                }}
                                            >
                                                {el?.order_code}
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </>
                        )
                    })
                }
                {currentView === 5 &&
                    <div>
                        <Card>
                            <div className='row '>
                                <div className='col-sm-4'>
                                    <InputHeading
                                        heading={"Code"}
                                    />
                                    <SearchInput onSearch={(search) => {
                                        // setSearchCode(search)
                                        getStoreLocation("", search)
                                    }} />

                                </div>
                                <div className='col-sm-4'>
                                    <InputHeading
                                        heading={"Location Name"}
                                    />
                                    <SearchInput onSearch={(search) => {
                                        // setSearchName(search)
                                        getStoreLocation(search, "")
                                    }} />
                                </div>
                                <div className='col-sm-4' style={{ marginTop: '34px' }}>
                                    {/* <Checkbox
                            id={'1'}
                            text='Is Open'
                            onChangeHandler={setIsOpenCheckBox}
                            checked={isOpenCheckBox}
                        /> */}
                                    <div className='row'>
                                        <input
                                            type='checkbox'
                                            value={isOpenChecked}
                                            onChange={() => {
                                                setIsOpenChecked(!isOpenChecked)
                                                getStoreLocation('', '')
                                            }}
                                        />
                                        <div className='ml-2'>is Open</div>
                                    </div>
                                </div>

                            </div>
                        </Card>
                        {storedLocationData && storedLocationData?.details.length > 0 && storedLocationData?.details?.map((el) => {
                            console.log("090909=============>", el)
                            return (
                                <>
                                    <div className={`${el.pallet ? "col-sm-12" : 'col-sm-3'}`}>
                                        <Card >
                                            <div className='row'>
                                                <div className='col'>
                                                    <h5>{"Name"}</h5>
                                                    <div>
                                                        {el.name}
                                                    </div>
                                                </div>
                                                <div className='col pb-3'>
                                                    <h5>{"Code"}</h5>
                                                    <div>
                                                        {el.code}
                                                    </div>
                                                </div>
                                                {el?.pallet && <>
                                                    <div className='col'>
                                                        <h5>{"PRODUCT NAME"}</h5>
                                                        <div>
                                                            {el?.pallet?.product?.name}
                                                        </div>
                                                    </div>
                                                    <div className='col'>
                                                        <h5>{"QUANTITY"}</h5>
                                                        <div>
                                                            {el.pallet?.total_products}
                                                        </div>
                                                    </div>
                                                    <div className='col'>
                                                        <h5>{"BIN QUANTITY"}</h5>
                                                        <div>
                                                            {el.pallet?.product_per_bin}
                                                        </div>
                                                    </div>
                                                </>}
                                            </div>
                                        </Card>
                                    </div>
                                </>
                            )
                        })
                        }
                    </div>
                }
                {currentView === 6 &&
                    poItem?.details?.data && poItem?.details?.data.length > 0 && poItem?.details?.data.map((el) => {
                        console.log("090909=============>", el)
                        return (
                            <>
                                <Card >
                                    <div className='row justify-content-between px-3'>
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
                                                {el?.product?.name}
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
                                                {el?.quantity}
                                            </div>
                                        </div>
                                        {/* <div>
                                            <h6>
                                                {"EXPECTED DELIVERY DATE"}
                                            </h6>
                                            <div className=''
                                                style={{
                                                    marginTop: "-10px",
                                                    fontSize: '19px'
                                                }}
                                            >
                                                {moment(el.expected_delivery_date).format("YYYY-MMM-DD")}
                                            </div>
                                        </div> */}
                                        <div>
                                            <h6>
                                                {"ORDER CODE"}
                                            </h6>
                                            <div className=''
                                                style={{
                                                    marginTop: "-10px",
                                                    fontSize: '19px'
                                                }}
                                            >
                                                {el?.order_code}
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </>
                        )
                    })
                }
            </div >
        </>
    )
}

export { OrderDetails }