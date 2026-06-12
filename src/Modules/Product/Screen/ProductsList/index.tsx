import React, { useEffect, useState } from 'react'
import { Back, Button, Card, CommonTable, DropDown, NoDataFound } from '@Components'
import { useDropDown, useDynamicHeight, useNavigation } from '@Hooks'
import { ROUTES } from '@Routes'
import { getProductItemDetail, getProducts, settingSelectedProductItem, getAssociatedCompaniesL } from '@Redux'
import { useDispatch, useSelector } from 'react-redux'
import { getDisplayDateFormat, paginationHandler } from '@Utils'
import { translate } from '@I18n'


function ProductsList() {

    const dynamicHeight: any = useDynamicHeight()
    const { goTo } = useNavigation();
    const dispatch = useDispatch()

    const { productsDataList, productNumOfPages, productCurrentPages } = useSelector(
        (state: any) => state.ProductReducer
    );
    const [companies, setCompanies] = useState([])
    const company: any = useDropDown({})


    useEffect(() => {
        getProductsList(productCurrentPages)
        getAssociatedCompaniesApi()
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

    // useEffect(() => {
    //     if (company?.value?.id) {
    //         getProductsList(-1)
    //     }
    // }, [company?.value?.id])


    const getProductsList = (page_number: any) => {

        const params = {
            page_number,
            ...(company?.value?.id && { company_branch_id: company?.value?.id })
        }

        dispatch(
            getProducts({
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
                const { name, model, part_number, company_branch, eol } = el
                return {
                    name: name,
                    model: model,
                    'part No': part_number,
                    company: company_branch.name,
                    eol: getDisplayDateFormat(eol),
                    "": <h5 style={{ cursor: 'pointer' }} onClick={(e) => {
                        e.stopPropagation()
                        manageRoutingHandler(el)
                    }}>{'Edit'}</h5>
                };
            });
    };

    const manageRoutingHandler = (item: any) => {
        item ? dispatch(settingSelectedProductItem(item)) : dispatch(settingSelectedProductItem(undefined))
        goTo(ROUTES['product-module']['add-product'])
    }

    return (
        <>
            <div className='container-fluid'>
                <div className='mb-2 mt-2'>
                    <Back text={'Product list'} />
                </div>
                <Card className={'overflow-auto scroll-hidden'} style={{ height: dynamicHeight.dynamicHeight - 80 }}>

                    <div className={'text-right'}>
                        <Button
                            text={'Add new'}
                            size={'sm'}
                            onClick={() => {
                                manageRoutingHandler(undefined)
                            }}
                        />
                    </div>
                    {/* <div className='col-sm-4'>
                        <DropDown
                            heading={translate("common.company")!}
                            placeHolder={'Select a company'}
                            data={companies}
                            onChange={(item) => {
                                company.onChange(item)
                                getProductsList(-1)
                            }}
                            selected={company.value}
                        />

                    </div> */}
                    <div className='mt-3 ' style={{
                        marginLeft: "-23px",
                        marginRight: "-23px",
                        // height: dynamicHeight.dynamicWidth <= 1400 ? dynamicHeight.dynamicHeight - 40 : dynamicHeight.dynamicHeight - 160
                    }}>
                        {productsDataList && productsDataList?.length > 0 ?
                            <CommonTable
                                tableOnClick={(e, index, item) => {
                                    goTo(ROUTES['product-module']['product-details'])
                                    dispatch(getProductItemDetail(item))
                                }}
                                isPagination
                                tableDataSet={productsDataList}
                                displayDataSet={normalizedTableData(productsDataList)}
                                currentPage={productCurrentPages}
                                noOfPage={productNumOfPages}
                                paginationNumberClick={(currentPage) => {
                                    getProductsList(paginationHandler("current", currentPage));
                                }}
                                previousClick={() => {
                                    getProductsList(paginationHandler("prev", productCurrentPages))
                                }
                                }
                                nextClick={() => {
                                    getProductsList(paginationHandler("next", productCurrentPages));
                                }
                                }
                            />
                            :
                            <NoDataFound />
                        }
                    </div>
                </Card>
            </div>
        </>
    )
}

export { ProductsList }