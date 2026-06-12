import React, { useEffect } from 'react'
import { Back, Button, Card, CommonTable, DetailsCard, NoDataFound } from '@Components'
import { useDynamicHeight, useNavigation } from '@Hooks'
import { ROUTES } from '@Routes'
import { fetchOrderWorkTree, getPos, getProducts, selectedOderDetails, settingSelectedProductItem } from '@Redux'
import { useDispatch, useSelector } from 'react-redux'
import { getDisplayDateFormat, paginationHandler } from '@Utils'

function OrdersList() {

    const dynamicHeight: any = useDynamicHeight()
    const { goTo } = useNavigation();
    const dispatch = useDispatch()

    const { posListData, posNumOfPages, posCurrentPages } = useSelector(
        (state: any) => state.ProductReducer
    );

    useEffect(() => {
        // goTo(ROUTES['orders-module']['order-tree'])
        getOrdersList(posCurrentPages)
    }, [])


    // fetchOrderWorkTree


    const getOrderTree = (item: any) => {
        console.log("============>", item);

        const params = {
            order_id: item.id
        }
        dispatch(
            fetchOrderWorkTree({
                params,
                onSuccess: (success) => () => {
                    goTo(ROUTES['orders-module']['order-tree'])
                },
                onError: (error) => () => {
                },
            })
        );
    }

    const getOrdersList = (page_number: any) => {

        const params = {
            page_number
        }

        dispatch(
            getPos({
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
                const { po_number, products } = el
                return {
                    po_number: po_number,
                    // products: products,
                    "": <Button text='show Tree' size='sm'  onClick={() => { getOrderTree(el) }}></Button>
                };
            });
    };

    const manageRoutingHandler = (item: any) => {
        goTo(ROUTES['orders-module']['add-order'])
    }

    return (
        <>
            <div className='container-fluid'>
                <div className='mb-2 mt-2'>
                    <Back text={'Orders list'} />
                </div>
                <Card className={'overflow-auto scroll-hidden'} style={{ height: dynamicHeight.dynamicHeight - 80 }}>
                    <div className={'text-right'}>
                        <Button
                            text={'Add new'}
                            size={'sm'}
                            onClick={() => {
                                dispatch(selectedOderDetails(undefined))
                                goTo(ROUTES['orders-module']['add-order'])

                            }}
                        />
                    </div>

                    <div className='mt-3 ' style={{
                        marginLeft: "-23px",
                        marginRight: "-23px",
                    }}
                    >
                        {posListData && posListData?.length > 0 ?
                            <CommonTable
                                isPagination
                                tableDataSet={posListData}
                                displayDataSet={normalizedTableData(posListData)}
                                currentPage={posCurrentPages}
                                noOfPage={posNumOfPages}
                                paginationNumberClick={(currentPage) => {
                                    getOrdersList(paginationHandler("current", currentPage));
                                }}
                                previousClick={() => {
                                    getOrdersList(paginationHandler("prev", posCurrentPages))
                                }
                                }
                                nextClick={() => {
                                    getOrdersList(paginationHandler("next", posCurrentPages));
                                }
                                }
                                tableOnClick={(e, index, item) => {
                                    e.stopPropagation();
                                    dispatch(selectedOderDetails(item))
                                    goTo(ROUTES['orders-module']['order-details'], false)
                                }}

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

export { OrdersList }