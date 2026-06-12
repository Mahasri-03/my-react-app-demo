import React, { useEffect, useState } from 'react'
import { Back, Button, Card, DateTimePicker, DropDown, Input, showToast } from '@Components'
import { useDropDown, useDynamicHeight, useNavigation } from '@Hooks'
import { getAssociatedBranch, getAssociatedCompaniesL, postAddProduct } from '@Redux'
import { useDispatch, useSelector } from 'react-redux'
import { translate } from '@I18n'
import { getDisplayDateTimeFromMoment, getDisplayTimeDateMonthYearTime, getMomentObjFromServer, HDD_MMMM_YYYY_HH_MM_A, getDisplayDateFromMomentByType } from '@Utils'

function AddProduct() {
    const dynamicHeight: any = useDynamicHeight()
    const dispatch = useDispatch()
    const { goBack } = useNavigation();
    const [endOfProductivity, setEndOfProductivity] = useState<any>('')



    const { selectedProductItem } = useSelector(
        (state: any) => state.ProductReducer
    );

    console.log("selectedProductItem", selectedProductItem);


    const [productDetails, setProductDetails] = useState<any>({
        name: '', model: '', partNo: '', endOfProductivity: ''
    })

    const company: any = useDropDown({})

    const [companies, setCompanies] = useState([])


    useEffect(() => {
        getAssociatedCompaniesApi()
        if (selectedProductItem) {
            prefillProductDetails()
        }
    }, [])

    function getAssociatedCompaniesApi() {
        const params = { q: "" };
        dispatch(
            getAssociatedCompaniesL({
                params,
                onSuccess: (response: any) => () => {
                    const companies = response.details
                    if (companies && companies.length > 0) {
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

    const prefillProductDetails = () => {


        let productInitData = { ...productDetails };

        if (selectedProductItem) {

            if (selectedProductItem.name)
                productInitData.name = selectedProductItem.name;

            if (selectedProductItem.model)
                productInitData.model = selectedProductItem.model;

            if (selectedProductItem.part_number)
                productInitData.partNo = selectedProductItem.part_number;

            if (selectedProductItem.eol)
                setEndOfProductivity(selectedProductItem.eol)
            // productInitData.endOfProductivity = ;

            if (selectedProductItem.company_branch)
                company.onChange({
                    id: selectedProductItem.company_branch.id, text: selectedProductItem.company_branch.name, name: selectedProductItem.company_branch.name
                })
        }
        setProductDetails(productInitData)
    }

    const onValidatePostParams = () => {

        if (!productDetails.name) {
            showToast('Name field should not be empty', 'error')
            return false
        }
        else if (!productDetails.model) {
            showToast('Model field should not be empty', 'error')
            return false
        }
        else if (!productDetails.partNo) {
            showToast('Part no field should not be empty', 'error')
            return false
        }
        else if (!company?.value?.id) {
            showToast('Company field should not be empty', 'error')
            return false
        }
        // else if (!productDetails.endOfProductivity) {
        //     showToast('End of productivity field should not be empty', 'error')
        //     return false
        // }
        else {
            return true
        }
    }

    const onSubmit = () => {

        const params = {
            name: productDetails.name,
            model: productDetails.model,
            part_number: productDetails.partNo,
            company_branch_id: company?.value?.id,
            eol: endOfProductivity,
            ...(selectedProductItem && { id: selectedProductItem.id })
        }
        if (onValidatePostParams()) {
            //postAddProduct
            dispatch(
                postAddProduct({
                    params,
                    onSuccess: (success) => () => {
                        showToast(success.message, 'success')
                        goBack()
                    },
                    onError: (error) => () => {
                        showToast(error.error_message, 'error')
                    },
                })
            );
        }
    }


    const onChangeHandler = (e: any) => {
        setProductDetails({ ...productDetails, [e.target?.name]: e.target?.value });
    };



    console.log(endOfProductivity);

    return (
        <>
            <div className='container-fluid'>
                <div className='mb-2 mt-2'>
                    <Back text={selectedProductItem ? 'Edit product' : 'Add Product'} />
                </div>
                <Card className={'overflow-auto scroll-hidden'} style={{ height: dynamicHeight.dynamicHeight - 80 }}>

                    <div className='row'>
                        <div className='col-sm-6'>
                            <Input
                                heading={'Name'}
                                placeholder={'Name'}
                                value={productDetails.name}
                                name={'name'}
                                onChange={(e) => {
                                    onChangeHandler(e)
                                }}
                            />
                        </div>

                        <div className='col-sm-6'>
                            <Input
                                heading={'Model'}
                                placeholder={'Model'}
                                value={productDetails.model}
                                name={'model'}
                                onChange={(e) => {
                                    onChangeHandler(e)
                                }}
                            />
                        </div>
                    </div>

                    <div className='row'>
                        <div className='col-sm-6'>
                            <Input
                                heading={'Part no'}
                                placeholder={'Part no'}
                                value={productDetails.partNo}
                                name={'partNo'}
                                onChange={(e) => {
                                    onChangeHandler(e)
                                }}
                            />
                        </div>

                        <div className='col-sm-6'>
                            <DropDown
                                heading={translate("common.company")!}
                                placeHolder={'Select a company'}
                                data={companies}
                                onChange={(item) => {
                                    company.onChange(item)
                                }}
                                selected={company.value}
                            />

                        </div>
                    </div>

                    <div className='row'>
                        <div className='col-sm-6'>
                            <DateTimePicker
                                disableFuture
                                value={getMomentObjFromServer(endOfProductivity)}
                                heading={'End of productivity'}
                                placeholder={'End Time'}
                                onChange={setEndOfProductivity}
                            />
                        </div>
                    </div>

                    <div className={'text-right'}>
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

export { AddProduct }