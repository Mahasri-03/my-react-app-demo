import React, { useEffect, useState } from 'react'
import { Back, Button, Card, CommonTable, DetailsCard, Input, NoDataFound } from '@Components'
import { useDynamicHeight, useInput, useNavigation } from '@Hooks'
import { ROUTES } from '@Routes'
import { getProducts, postFgOut, settingSelectedProductItem } from '@Redux'
import { useDispatch, useSelector } from 'react-redux'
import { getDisplayDateFormat } from '@Utils'

function AddPalletDetails() {

    const dynamicHeight: any = useDynamicHeight()
    const { goTo } = useNavigation();
    const dispatch = useDispatch()

    const { productsDataList, shiftWorkOrderDetails } = useSelector(
        (state: any) => state.ProductReducer
    );

    const WorkOrderNumber = useInput('')
    const quantity = useInput('')
    const qtyPerBin = useInput('')
    const binsPerPallet = useInput('')
    const Code = useInput('')

    const [palletDetails, setPalletDetails] = useState([])
    const [addFgData, setAddFgData] = useState([])

    const addFgOut = () => {
        const params = {
            production_plan_id: shiftWorkOrderDetails.id,
            pallets: addFgData
        }
        console.log("params===>", params)
        dispatch(postFgOut({
            params,
            onSuccess: (success: any) => () => {

            },
            onError: (error: string) => () => {

            },
        }))
    }


    useEffect(() => {
        quantity.set(shiftWorkOrderDetails?.quantity)
    }, [])

    // console.log("shiftWorkOrderDetails", shiftWorkOrderDetails)
    console.log("shiftWorkOrderDetails", palletDetails)

    function calculateDistribution() {
        const totalPallets = Math.floor(quantity.value / (qtyPerBin.value * binsPerPallet.value));
        const remainingQty = quantity.value % (qtyPerBin.value * binsPerPallet.value);

        const distribution: any = [];

        for (let i = 1; i <= totalPallets; i++) {
            distribution.push({
                palletNo: i,
                quantity: JSON.stringify(qtyPerBin.value * binsPerPallet.value),
                total_bins: JSON.parse(binsPerPallet.value),
                total_products: qtyPerBin.value * binsPerPallet.value,
                model: shiftWorkOrderDetails.model,
                Shift: shiftWorkOrderDetails.shift_name,
                production_plan_id: shiftWorkOrderDetails.id,
                product_per_bin: JSON.parse(qtyPerBin.value),
                bin_per_pallet: JSON.parse(binsPerPallet.value),

                "code": Code.value,

            });
        }

        if (remainingQty > 0) {
            // distribution.push({
            //     // palletNo: totalPallets + 1,
            //     // quantity: remainingQty,
            //     // bins: Math.ceil(remainingQty / qtyPerBin.value)
            // });
        }
        let array:any = []
        distribution.map((el) => {
            let data = {
                production_plan_id: el.production_plan_id,
                product_per_bin: el.product_per_bin,
                bin_per_pallet: el.bin_per_pallet,
                total_bins:el.total_bins,
                total_products:el.total_products

            }
            array.push(data)
        })
        console.log("array===>",array)
        setAddFgData(array)
        setPalletDetails(distribution);
    }


    return (
        <>
            <div className='container-fluid'>
                <div className='mb-2 mt-2'>
                    <Back text={'Add Pallet Details'} />
                </div>
                <Card className={'overflow-auto scroll-hidden'} style={{ height: dynamicHeight.dynamicWidth <= 1400 ? dynamicHeight.dynamicHeight - 40 : dynamicHeight.dynamicHeight - 80 }}>
                    <div className="col-6">
                        <Input
                            heading={'Work Order Number'}
                            placeholder={'Work Order Number'}
                            value={WorkOrderNumber.value}
                            onChange={WorkOrderNumber.onChange}
                        />
                    </div>

                    <div className="col-6">
                        <Input
                            heading={'Quantity'}
                            placeholder={'Quantity'}
                            value={quantity.value}
                            onChange={quantity.onChange}
                        />
                    </div>

                    <div className="col-6">
                        <Input
                            heading={'Quantities Per Bin'}
                            placeholder={'Quantities Per Bin'}
                            value={qtyPerBin.value}
                            onChange={qtyPerBin.onChange}
                        />
                    </div>

                    <div className="col-6">
                        <Input
                            heading={'Bins Per pallet'}
                            placeholder={'Bins Per pallet'}
                            value={binsPerPallet.value}
                            onChange={binsPerPallet.onChange}
                        />
                    </div>
                    <div className="col-6">
                        <Input
                            heading={'Pallet No'}
                            placeholder={'Pallet No'}
                            value={Code.value}
                            onChange={Code.onChange}
                        />
                    </div>

                    <div className="text-right container pb-4">
                        <Button
                            color={"primary"}
                            text={'Generate'}
                            onClick={() => {
                                calculateDistribution()
                            }}
                        />
                    </div>
                    <div>
                        <DetailsCard data={palletDetails}
                            onClick={() => {
                                addFgOut()
                            }}
                        />
                    </div>
                    {/* {palletDetails && <div className='text-right'>
                    <Button
                        text={"Submit"}
                        onClick={() => {
                            addFgOut()
                        }}
                    />
                </div>} */}
                </Card>
            </div>
        </>
    )
}

export { AddPalletDetails }