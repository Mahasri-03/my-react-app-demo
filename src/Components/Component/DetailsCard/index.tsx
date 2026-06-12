import React from 'react'
import { Button, Card } from '@Components'
import { getDisplayDateFormat } from '@Utils';

interface DetailsCardProps {
    data?: any;
    variant?: 'production-store' | 'fg-store',
    onClick?: () => void
}

function DetailsCard({ data, variant = 'production-store', onClick }: DetailsCardProps) {

    return (
        <div className='col-sm-12'>

            {data && data?.length > 0 && data?.map((el) => {

                const { paletteNo, workOrderNo, product, model, total_products, productionDate, Shift, fgPickupDate, fgPickupShift, qtyPerBin, fgPickupLocation, production_plan_id } = el

                return (
                    // <Card>
                    //     <div className='mx-3'>
                    //         <div>
                    //             <div className='row'>
                    //                 <h3 className='text-muted'>{'Palette No:'}</h3>
                    //                 <h4 className='ml-1' style={{ marginTop: '3px' }}>{paletteNo || "10"}</h4>
                    //             </div>

                    //             <div className='row'>
                    //                 <h3 className='text-muted'>{'workOrder No:'}</h3>
                    //                 <h4 className='ml-1' style={{ marginTop: '3px' }}>{workOrderNo || "10"}</h4>
                    //             </div>

                    //             <div className='row'>
                    //                 <h3 className='text-muted'>{'Product:'}</h3>
                    //                 <h4 className='ml-1' style={{ marginTop: '3px' }}>{product || "10"}</h4>
                    //             </div>

                    //             <div className='row'>
                    //                 <h3 className='text-muted'>{'Model:'}</h3>
                    //                 <h4 className='ml-1' style={{ marginTop: '3px' }}>{model || "10"}</h4>
                    //             </div>
                    //             <div className='row'>
                    //                 <h3 className='text-muted'>{'Quantities Per Bin:'}</h3>
                    //                 <h4 className='ml-1' style={{ marginTop: '3px' }}>{total_products || "10"}</h4>
                    //             </div>

                    //             <div className='row'>
                    //                 <h3 className='text-muted'>{'Bins Per Pallet:'}</h3>
                    //                 <h4 className='ml-1' style={{ marginTop: '3px' }}>{typeof el.bins === 'number' ? el.bins : el.bins.value}</h4>
                    //             </div>
                    //         </div>

                    //         {variant === 'production-store' && (
                    //             <div>
                    //                 <div className='row'>
                    //                     <h3 className='text-muted'>{'Production Date:'}</h3>
                    //                     <h4 className='ml-1' style={{ marginTop: '3px' }}>{productionDate || "01-01-2023"}</h4>
                    //                 </div>

                    //                 <div className='row'>
                    //                     <h3 className='text-muted'>{'Shift:'}</h3>
                    //                     <h4 className='ml-1' style={{ marginTop: '3px' }}>{Shift || "Shift A"}</h4>
                    //                 </div>
                    //             </div>
                    //         )}

                    //         {variant === 'fg-store' && (
                    //             <div>
                    //                 <div className='row'>
                    //                     <h3 className='text-muted'>{'FG pickup date:'}</h3>
                    //                     <h4 className='ml-1' style={{ marginTop: '3px' }}>{fgPickupDate || getDisplayDateFormat("10-10-2023")}</h4>
                    //                 </div>

                    //                 <div className='row'>
                    //                     <h3 className='text-muted'>{'FG pickup shift:'}</h3>
                    //                     <h4 className='ml-1' style={{ marginTop: '3px' }}>{fgPickupShift || "ShiftA"}</h4>
                    //                 </div>

                    //                 <div className='row'>
                    //                     <h3 className='text-muted'>{'FG pickup store location:'}</h3>
                    //                     <h4 className='ml-1' style={{ marginTop: '3px' }}>{fgPickupLocation || "Chennai"}</h4>
                    //                 </div>

                    //             </div>
                    //         )}
                    //     </div>

                    // </Card>
                    <Card>

                        <div className='row px-3 justify-content-between'>
                            <div>
                                <h6>
                                    {'PALLET NO'}
                                </h6>
                                <div className=''
                                    style={{
                                        marginTop: "-10px",
                                        fontSize: '19px'
                                    }}
                                >
                                    {paletteNo || "10"}
                                </div>
                            </div>
                            <div>
                                <h6>
                                    {"WORK ORDER NO"}
                                </h6>
                                <div className=''
                                    style={{
                                        marginTop: "-10px",
                                        fontSize: '19px'
                                    }}
                                >
                                    {workOrderNo || "10"}
                                </div>
                            </div>
                            <div>
                                <h6>
                                    {"PRODUCT"}
                                </h6>
                                <div className=''
                                    style={{
                                        marginTop: "-10px",
                                        fontSize: '19px'
                                    }}
                                >
                                    {product || "10"}
                                </div>
                            </div>
                            <div>
                                <h6>
                                    {"MODEL"}
                                </h6>
                                <div className=''
                                    style={{
                                        marginTop: "-10px",
                                        fontSize: '19px'
                                    }}
                                >
                                    {model || "10"}
                                </div>
                            </div>
                            <div>
                                <h6>
                                    {"QUANTITIES PER BIN"}
                                </h6>
                                <div className=''
                                    style={{
                                        marginTop: "-10px",
                                        fontSize: '19px'
                                    }}
                                >
                                    {model || "10"}
                                </div>
                            </div>
                            <div>
                                <h6>
                                    {"BINS PER PALLET"}
                                </h6>
                                <div className=''
                                    style={{
                                        marginTop: "-10px",
                                        fontSize: '19px'
                                    }}
                                >
                                    {typeof el.bins === 'number' ? el.bins : el.bins}
                                </div>
                            </div>
                            {variant === 'production-store' && (
                                <>
                                    <div>
                                        <h6>
                                            {"PRODUCTION DATE"}
                                        </h6>
                                        <div className=''
                                            style={{
                                                marginTop: "-10px",
                                                fontSize: '19px'
                                            }}
                                        >
                                            {productionDate || "01-01-2023"}
                                        </div>
                                    </div>
                                    <div>
                                        <h6>
                                            {"SHIFT"}
                                        </h6>
                                        <div className=''
                                            style={{
                                                marginTop: "-10px",
                                                fontSize: '19px'
                                            }}
                                        >
                                            {Shift || "Shift A"}
                                        </div>
                                    </div>
                                </>
                            )}
                            {variant === 'fg-store' && (
                                <>
                                    <div>
                                        <h6>
                                            {"FG PICKUP DATE"}
                                        </h6>
                                        <div className=''
                                            style={{
                                                marginTop: "-10px",
                                                fontSize: '19px'
                                            }}
                                        >
                                            {fgPickupDate || getDisplayDateFormat("10-10-2023")}
                                        </div>
                                    </div>
                                    <div>
                                        <h6>
                                            {"FG PICKUP SHIFT"}
                                        </h6>
                                        <div className=''
                                            style={{
                                                marginTop: "-10px",
                                                fontSize: '19px'
                                            }}
                                        >
                                            {fgPickupDate || getDisplayDateFormat("10-10-2023")}
                                        </div>
                                    </div>
                                    <div>
                                        <h6>
                                            {"FG PICKUP STORE LOCATION"}
                                        </h6>
                                        <div className=''
                                            style={{
                                                marginTop: "-10px",
                                                fontSize: '19px'
                                            }}
                                        >
                                            {fgPickupLocation || "Chennai"}
                                        </div>
                                    </div>
                                </>
                            )}

                        </div>


                    </Card>
                )
            })}
            {data && data.length > 0 && <div className='text-right pb-4'>
                <Button
                    text={"Submit"}
                    onClick={() => {
                        if (onClick) {
                            onClick()
                        }
                    }}
                />

            </div>}
        </div>
    )
}

export { DetailsCard }