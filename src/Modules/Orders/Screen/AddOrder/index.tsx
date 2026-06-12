import React, { useEffect, useState } from 'react'
import { Back, Button, Card, CommonTable, DateTimePicker, Divider, DropDown, Input, showToast } from '@Components'
import { useDropDown, useDynamicHeight, useNavigation, useInput } from '@Hooks'
import { fetchStoreLocation, getAssociatedBranch, getAssociatedCompaniesL, getPoDetails, getProducts, postAddPo, postAddProduct, postStoreLocation, selectedOderDetails } from '@Redux'
import { useDispatch, useSelector } from 'react-redux'
import { translate } from '@I18n'
import { getDateFromServer, getMomentObjFromServer, getDisplayDateFormat } from '@Utils'
import moment from 'moment'

function AddOrder() {
    const dynamicHeight: any = useDynamicHeight()
    const dispatch = useDispatch()
    const { goBack } = useNavigation();

    const { selectedProductItem, selectedOrderDetails, poDetails } = useSelector(
        (state: any) => state.ProductReducer
    );

    const poNumber = useInput('')
    const company = useDropDown({})
    const [description, setDescription] = useState('')


    const product = useDropDown({})
    const [quantity, setQuantity] = useState('')
    const [expectedDeliveryDate, setExpectedDeliveryDate] = useState<any>(null)

    const [companies, setCompanies] = useState([])
    const [products, setProducts] = useState([])
    const [ordersList, setOrdersList] = useState<any>([])
    const [companyItem, setCompanyItem] = useState<any>()

    const [selectedItemIndex, setSelectedItemIndex] = useState()


    useEffect(() => {
        getAssociatedCompaniesApi()
        if (selectedOrderDetails) {
            settingPoDetails()
            prefillOrderDetails()
        }
    }, [])

    useEffect(() => {
        if (company.value?.id || companyItem?.id) {
            getProductsList()
        }
    }, [company.value, companyItem])

    console.log("selectedOrderDetails", selectedOrderDetails)

    const prefillOrderDetails = () => {
        poNumber.set(selectedOrderDetails?.po_number)
        setDescription(selectedOrderDetails?.description)
        // setQuantity(quantity)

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

    const getProductsList = () => {

        const params = {
            page_number: -1,
            company_branch_id: companyItem?.id ? companyItem.id : company?.value?.id
        }



        dispatch(
            getProducts({
                params,
                onSuccess: (success) => () => {
                    if (success && success?.details?.length > 0) {
                        const displayProductDropdown = success.details.map(each => {
                            const { id, name } = each
                            return {
                                id: id, text: name, name: name,
                            }
                        })
                        setProducts(displayProductDropdown)

                    }
                },
                onError: (error) => () => {
                },
            })
        );
    }

    function getAssociatedCompaniesApi() {
        const params = { q: "" };
        dispatch(
            getAssociatedCompaniesL({
                params,
                onSuccess: (response: any) => () => {

                    console.log(JSON.stringify(response) + "=======response");

                    const companies = response.details
                    if (companies && companies?.length > 0) {
                        const displayCompanyDropdown = companies.map(each => {
                            const { id, display_name } = each
                            return {
                                id: id, text: display_name, name: display_name,
                            }
                        })
                        setCompanies(displayCompanyDropdown)

                    }
                },
                onError: () => () => {

                },
            })
        );
    }


    const onValidatePostParams = () => {

        if (!poNumber.value) {
            showToast('PO number field should not be empty', 'error')
            return false
        }
        else if (!description) {
            showToast('Description field should not be empty', 'error')
            return false
        }
        else if (!company?.value?.id && !companyItem?.name) {
            showToast('Please select company', 'error')
            return false
        }
        else if (ordersList.length === 0) {
            showToast('Please select atleast one product', 'error')
            return false
        }
        else {
            return true
        }
    }

    console.log("companyItem", companyItem);



    const onSubmit = () => {

        const ordersListData = ordersList && ordersList.length > 0 && ordersList?.map((el: any) => {




            return {
                id: el.id,
                product_id: el.productId,
                quantity: el.quantity,
                expected_delivery_date: moment(el.expectedDeliveryDate).format("YYYY-MM-DD")
            }
        })

        const params = {
            description: description,
            po_number: poNumber.value,
            client_id: companyItem?.id ? companyItem.id : company?.value?.id,
            items: ordersListData,
            ...(selectedOrderDetails && { id: selectedOrderDetails.id })
        }

        if (onValidatePostParams()) {
            //postAddProduct
            dispatch(
                postAddPo({
                    params,
                    onSuccess: (success) => () => {
                        showToast(success.message, 'success')
                        goBack()
                    },
                    onError: (error) => () => {
                    },
                })
            );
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
                        setDescription(description)
                        setQuantity(quantity)
                        product.onChange({ id: productId, text: productName, value: productName })
                        setExpectedDeliveryDate(expectedDeliveryDate.split('T')[0])
                        setSelectedItemIndex(index)
                    }}>{'Edit'}</h5>
                };
            });
    };

    const onValidateOrderDetails = () => {

        if (!product?.value?.id) {
            showToast('Please select product', 'error')
            return false
        }
        else if (!quantity) {
            showToast('Please select Quantity', 'error')
            return false
        }
        else if (!expectedDeliveryDate) {
            showToast('Please select Expected delivery date', 'error')
            return false
        }
        else {
            return true
        }
    }



    return (
        <>
            <div className='container-fluid'>
                <div className='mb-2 mt-2'>
                    <Back text={selectedOrderDetails ? 'Edit Order' : 'Add Order'} />
                </div>
                <Card className={'overflow-auto scroll-hidden'} style={{ height: dynamicHeight.dynamicHeight - 80 }}>

                    <div className='row'>
                        <div className='col-sm-6'>
                            <Input
                                heading={'PO number'}
                                placeholder={'PO number'}
                                value={poNumber.value}
                                name={'poNumber'}
                                onChange={poNumber.onChange}
                            />
                        </div>

                        {selectedOrderDetails ?
                            <div className='col-sm-6'>
                                <Input
                                    disabled={true}
                                    heading={'Company'}
                                    value={companyItem?.name}
                                />
                            </div>
                            :
                            <div className='col-sm-6'>
                                {
                                    companies && companies.length > 0 && <DropDown
                                        heading={translate("common.company")!}
                                        placeHolder={'Select a company'}
                                        data={companies}
                                        onChange={company.onChange}
                                        selected={company.value}
                                    />
                                }

                            </div>
                        }

                    </div>

                    <div className='row'>
                        <div className='col-sm-6'>
                            <Input
                                heading={'Description'}
                                placeholder={'Description'}
                                value={description}
                                name={'description'}
                                onChange={(e) => {
                                    setDescription(e.target.value)
                                }}
                            />
                        </div>
                    </div>
                    <Divider space={'3'} />

                    <h3>{'Add Product'}</h3>


                    <div className='row'>
                        <div className='col-sm-3'>
                            <DropDown
                                heading={'Product'}
                                placeHolder={'Select a product'}
                                data={products}
                                onChange={product.onChange}
                                selected={product.value}
                            />

                        </div>
                        <div className='col-sm-3'>
                            <Input
                                heading={'Quantity'}
                                placeholder={'Quantity'}
                                value={quantity}
                                type={'number'}
                                name={'quantity'}
                                onChange={(e) => {
                                    setQuantity(e.target.value)
                                }}
                            />

                        </div>
                        <div className='col-sm-3'>
                            <DateTimePicker
                            disableFuture
                                heading={'Expected delivery date'}
                                placeholder={'Expected delivery date'}
                                value={expectedDeliveryDate ? getMomentObjFromServer(expectedDeliveryDate) : null!}
                                onChange={setExpectedDeliveryDate}
                            />
                        </div>

                        <div className='mt-5'>
                            <Button
                                size={'sm'}
                                text={selectedItemIndex || selectedItemIndex === 0 ? 'Update' : 'Add product'}
                                onClick={() => {

                                    if (onValidateOrderDetails()) {

                                        if (selectedItemIndex || selectedItemIndex === 0) {
                                            let updatedProduct = [...ordersList]
                                            updatedProduct[selectedItemIndex].product = product?.value?.id
                                            updatedProduct[selectedItemIndex].productName = product?.value?.name
                                            updatedProduct[selectedItemIndex].quantity = quantity
                                            updatedProduct[selectedItemIndex].expectedDeliveryDate = expectedDeliveryDate
                                            setOrdersList(updatedProduct)
                                            product.onChange({})
                                            setQuantity('')
                                            setExpectedDeliveryDate(null)
                                            setSelectedItemIndex(undefined)
                                        }
                                        else {
                                            const orders = { productId: product.value.id, productName: product.value.name, quantity: quantity, expectedDeliveryDate: expectedDeliveryDate }
                                            let updatedOrders = [...ordersList, orders]
                                            setOrdersList(updatedOrders as never)
                                            product.onChange({})
                                            setQuantity('')
                                            setExpectedDeliveryDate(null)
                                        }
                                    }
                                }}
                            />
                        </div>
                    </div>


                    {ordersList && ordersList.length > 0 && (
                        <Divider space={'3'} />
                    )}

                    {ordersList && ordersList.length > 0 && (
                        <h3>{'Product items'}</h3>
                    )}

                    {ordersList && ordersList.length > 0 &&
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
                    }

                    <div className={'text-right mt-3'}>
                        <Button
                            text={selectedProductItem ? 'Update' : 'Submit'}
                            size={'md'}
                            onClick={() => {
                                onSubmit()
                            }}
                        />
                    </div>
                </Card>
            </div>
        </>
    )
}

export { AddOrder }