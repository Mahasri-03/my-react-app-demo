import React, { useEffect, useState } from 'react'
import { Back, Button, Card, CommonTable, InputHeading, NoDataFound, SearchInput } from '@Components'
import { useDynamicHeight, useNavigation } from '@Hooks'
import { ROUTES } from '@Routes'
import { fetchPoItem, fetchProductionWorkOrderPallets, fetchStoreLocation, getPos, getProductItemDetail, getProducts,  settingSelectedProductItem } from '@Redux'
import { useDispatch, useSelector } from 'react-redux'
import { getDisplayDateFormat, paginationHandler } from '@Utils'
import moment from 'moment'

const EMPLOYEE_VIEW_TYPES = [
    { id: 1, name: 'Basic Info' },
    { id: 2, name: 'Orders' },
    { id: 3, name: 'FG Store' },
    { id: 4, name: 'In-Production' },

]

function ProductDetails() {

    const dynamicHeight: any = useDynamicHeight()
    const { goTo } = useNavigation();
    const dispatch = useDispatch()

    const { productItemDetail, poItem, prodWorkOrderPalletList, storedLocationData } = useSelector(
        (state: any) => state.ProductReducer
    );
    console.log("productItemDetail==>", prodWorkOrderPalletList)

    const [currentView, setCurrentView] = useState(1)
    const [isOpenChecked, setIsOpenChecked] = useState<any>(false)



    useEffect(() => {
        getProducts()
        // getProductsList(productCurrentPages)
        return (() => {
            // dispatch(getProductItemDetail(undefined))
        })
    }, [])

    useEffect(() => {
        if (currentView === 2) {
            getPoItem()
        }
        else if (currentView === 3) {
            // getPoItem()
            // getProductionWorkOrderPallets()
            getStoreLocation('','')
        }
        else if (currentView === 4) {
            getPoItem()
        }

    }, [currentView])


    const getPoItem = () => {
        const params = {
            product_id: productItemDetail?.id,
            ...(currentView === 3 && { is_in_fg: true }),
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

    const getProductionWorkOrderPallets = () => {
        const params = {
            product_id: productItemDetail?.id
        }
        dispatch(fetchProductionWorkOrderPallets({
            params,
            onSuccess: (success: any) => () => {
                console.log("sucucuc==>", success)
            },
            onError: (error: string) => () => {
            },
        }))
    }
    const getStoreLocation = (name, code) => {
        const params = {
            product_id: productItemDetail?.id,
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

    const getProducts = () => {
        const params = {
            product_id: productItemDetail?.id
        }
        dispatch(getPos({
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
                    <Back text={'Product Details'} />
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
                                    else {
                                        setCurrentView(4)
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
                {currentView === 1 &&
                    <div className='col-sm-12'>
                        <Card>
                            <div className='row col'>
                                <div className='col-sm-5'>
                                    <h6>
                                        {"PRODUCT NAME"}
                                    </h6>
                                    <div className=''
                                    >
                                        {productItemDetail?.name}
                                    </div>
                                </div>
                                <div className='col-sm-5'>
                                    <h6>
                                        {"MODEL NO"}
                                    </h6>
                                    <div className=''
                                    >
                                        {productItemDetail?.model}
                                    </div>
                                </div>
                                <div className='col-sm-2'>
                                    <h6>
                                        {"PART NO"}
                                    </h6>
                                    <div className=''
                                    >
                                        {productItemDetail?.part_number}
                                    </div>
                                </div>
                            </div>
                            <div className='row col pt-4'>
                                <div className='col-sm-5'>
                                    <h6>
                                        {"COMPANY BRANCH"}
                                    </h6>
                                    <div className=''
                                    >
                                        {productItemDetail?.company_branch.name}
                                    </div>
                                </div>
                                <div className='col-sm-5'>
                                    <h6>
                                        {"COMPANY BRANCH"}
                                    </h6>
                                    <div className=''
                                    >
                                        {productItemDetail?.company_branch.name}
                                    </div>
                                </div>
                                <div className='col-sm-2'>
                                    <h6>
                                        {"DATE"}
                                    </h6>
                                    <div className=''
                                    >
                                        {moment(productItemDetail?.eol).format("YYYY-MMM-DD")}
                                    </div>
                                </div>

                            </div>

                        </Card>
                    </div>
                }
                {currentView === 2 &&
                    poItem?.details.data && poItem?.details?.data.length > 0 && poItem?.details?.data.map((el) => {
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
                                            >
                                                {el?.product?.name}
                                            </div>
                                        </div>

                                        <div>
                                            <h6>
                                                {"QUANTITY"}
                                            </h6>
                                            <div className=''
                                            >
                                                {el?.quantity}
                                            </div>
                                        </div>
                                        <div>
                                            <h6>
                                                {"EXPECTED DELIVERY DATE"}
                                            </h6>
                                            <div className=''
                                            >
                                                {moment(el?.expected_delivery_date).format("YYYY-MMM-DD")}
                                            </div>
                                        </div>
                                        <div>
                                            <h6>
                                                {"ORDER CODE"}
                                            </h6>
                                            <div className=''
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
                {currentView === 3 &&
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
                        {
                            storedLocationData && storedLocationData?.details.length > 0 && storedLocationData?.details?.map((el) => {
                                console.log("090909=============>", el)
                                return (
                                    <>
                                        <div className={``}>
                                            {/* <Card>
                                        <div className='row'>
                                            <div className='col'>
                                                <h5>{"PRODUCT NAME"}</h5>
                                                <div>
                                                    {el?.product?.name}
                                                </div>
                                            </div>
                                            <div className='col pb-3'>
                                                <h5>{"Code"}</h5>
                                                <div>
                                                    {el.code}
                                                </div>
                                            </div>
                                            <>
                                                <div className='col'>
                                                    <h5>{"APPROVE DATE"}</h5>
                                                    <div>
                                                        {moment(el?.fg_approved_date).format("YYYY-MMM-DD")}
                                                    </div>
                                                </div>

                                                <div className='col'>
                                                    <h5>{"QUANTITY"}</h5>
                                                    <div>
                                                        {el.total_products}
                                                    </div>
                                                </div>
                                                <div className='col'>
                                                    <h5>{"BIN QUANTITY"}</h5>
                                                    <div>
                                                        {el.product_per_bin}
                                                    </div>
                                                </div>
                                            </>
                                        </div>
                                    </Card> */}
                                            <Card>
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
                {currentView === 4 &&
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
                                            >
                                                {el?.product?.name}
                                            </div>
                                        </div>

                                        <div>
                                            <h6>
                                                {"QUANTITY"}
                                            </h6>
                                            <div className=''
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

export { ProductDetails }