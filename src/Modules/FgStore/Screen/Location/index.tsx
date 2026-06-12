import { Button, Card, Checkbox, Input, InputHeading, Modal, SearchInput } from '@Components'
import { useModal } from '@Hooks'
import { fetchStoreLocation, postStoreLocation } from '@Redux'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

function Location() {
    const dispatch = useDispatch()
    const { storedLocationData } = useSelector(
        (state: any) => state.ProductReducer
    );
    const addSectorModal = useModal(false);
    const [name, setName] = useState<any>()
    const [code, setCode] = useState<any>()
    const [isOpenChecked, setIsOpenChecked] = useState<any>(false)


    useEffect(() => {
        getStoreLocation('', '')
    }, [])


    const reset = () => {
        setName('')
        setCode('')

    }

    const getStoreLocation = (name, code) => {
        const params = {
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

    const addStoreLocation = () => {
        const params = {
            name: name,
            code: code
        }
        dispatch(postStoreLocation({
            params,
            onSuccess: (success) => () => {
            },
            onError: (error) => () => {
            },
        }))
    }

    console.log("storeLocations", isOpenChecked)

    return (
        <div className='container-fluid py-4'>
            <div>
                <h3>{"Store Location"}</h3>
            </div>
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
                        <input
                            type='checkbox'
                            value={isOpenChecked}
                            onChange={() => {
                                setIsOpenChecked(!isOpenChecked)
                                getStoreLocation('','')
                            }}
                        />
                    </div>

                </div>
            </Card>
            <div className='text-right'>
                <Button
                    size='sm'
                    text={"Add"}
                    onClick={() => {
                        addSectorModal.show()
                    }}
                />
            </div>

            <div className='row pt-4'>
                {
                    storedLocationData && storedLocationData?.details.length > 0 && storedLocationData?.details.map((el) => {
                        console.log("ellllllll", el)

                        return (
                            <div className={`${el.pallet ? "col-sm-12" : 'col-sm-3'}`}>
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
                        )
                    })

                }
            </div >
            <Modal
                isOpen={addSectorModal.visible}
                onClose={() => {
                    addSectorModal.hide()
                    reset()
                }}
                title={`Add Production Plan `}
            >
                <div className='col-sm-7'>
                    <Input
                        heading={'Name'}
                        placeholder={'Name'}
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value)
                        }}
                    />
                    <Input
                        heading={'Code'}
                        disable={true}
                        placeholder={'Date'}
                        value={code}
                        onChange={(e) => {
                            setCode(e.target.value)
                        }}
                    />
                </div>

                <div className="text-right">
                    <Button text={"ADD"} onClick={() => { addStoreLocation() }}>
                    </Button>
                </div>

            </Modal>

        </div >
    )
}

export { Location }