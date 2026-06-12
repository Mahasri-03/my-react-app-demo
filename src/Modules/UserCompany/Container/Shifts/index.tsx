import {
    Button,
    Card,
    CommonTable,
    DateTimePicker,
    Input,
    Modal,
    NoRecordsFound,
    showToast,
} from "@Components";
import { useDynamicHeight, useInput, useModal } from "@Hooks";
import { translate } from "@I18n";
import { fetchGetShiftsPerDay, postAddShiftPerDay } from "@Redux";
import { ADD_SECTOR, getDisplayTimeFormatFromServer, getServerTimeSubmissionFormat, ifObjectExist, validate } from "@Utils";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";


function Shifts() {

    const {
        shiftsPerDay,
    } = useSelector(
        (state: any) => state.ProductReducer
    );
    // console.log("shiftsPerDay==>", shiftsPerDay)
    const dispatch = useDispatch();
    const dynamicHeight: any = useDynamicHeight()


    const [showShift, setShowShift] = useState(false);
    const addSectorModal = useModal(false);
    const name = useInput('')
    const tag = useInput('')
    const [startTime, setStatTime] = useState('')
    const [endTime, setEndTime] = useState('')
    const [isSubmitLoader, setIsSubmitLoader] = useState(false)

    const handleStartTimeChange = (value: any) => {
        setStatTime(value)
    };

    const handleEndTimeChange = (value: any) => {
        setEndTime(value)
    };

    const validateParams = () => {
        if (!name.value) {
            showToast('Name field cannot be empty', "info")
        } else if (!tag.value) {
            showToast('Description field cannot be empty', "info")
        } else if (!startTime) {
            showToast('Start Time field cannot be empty', "info")
        } else if (!endTime) {
            showToast('End Time field cannot be empty', "info")
        } else {
            addShiftPerDay()
        }
    }

    const addShiftPerDay = () => {
        setIsSubmitLoader(true)
        const params = {
            name: name.value,
            tag: tag.value,
            start_time:getServerTimeSubmissionFormat(startTime),
            end_time: getServerTimeSubmissionFormat(endTime),
        };
        // console.log("paramsmss==>", params)
            dispatch(
                postAddShiftPerDay({
                    params,
                    onSuccess: (success: any) => () => {
                        addSectorModal.hide()
                        setIsSubmitLoader(false)
                        name.set('')
                        tag.set('')
                        setStatTime('')
                        setEndTime('')
                        showToast(success.message, "success");
                        getShiftPerDay()
                    },
                    onError: (error: string) => () => {
                        setIsSubmitLoader(false)
                        showToast('Shift is already exists');
                    },
                })
            );
    }

    function getShiftPerDay() {
        const params = {}
        dispatch(
            fetchGetShiftsPerDay({
                params,
                onSuccess: (success: any) => () => {
                },
                onError: (error: string) => () => {
                    // showToast('Sector is already exists');
                },
            })
        );
    }

    const normalizedBrandSectorData = (data: any) => {
        return data.map((el: any) => {
            return {
                name: el.name,
                description: el.tag,
                "Start Time": getDisplayTimeFormatFromServer(el.start_time),
                "End Time": getDisplayTimeFormatFromServer(el.end_time)
            };
        });
    };

    return (
        <>
            <Card className={'mb-3'} style={{ height: showShift ? dynamicHeight.dynamicHeight - 35 : "5em" }} >
                <div className="row">
                    <div className="col">
                        <h3>{'Shift'}</h3>
                    </div>

                    <div className="text-right mr-3 ">
                        <Button
                            text={
                                showShift
                                    ? translate("course.hide")
                                    : translate("course.view")
                            }
                            size={"sm"}
                            onClick={() => {
                                setShowShift(!showShift)
                                if (!showShift) {
                                    getShiftPerDay()
                                }
                            }}
                        />
                        <Button
                            text={translate("product.addItem")}
                            size={"sm"}
                            onClick={addSectorModal.show}
                        />
                    </div>
                </div>

                <div
                    className="overflow-auto overflow-hide"
                    style={{
                        height: showShift ? dynamicHeight.dynamicHeight - 100 : '0px',
                        marginLeft: "-23px",
                        marginRight: "-23px"
                    }}>
                    {shiftsPerDay && shiftsPerDay?.length > 0 ? (
                        <CommonTable
                            isPagination
                            tableDataSet={shiftsPerDay}
                            displayDataSet={normalizedBrandSectorData(shiftsPerDay)}
                        />) :
                        (
                            <div className="h-100 d-flex justify-content-center align-items-center">
                                < NoRecordsFound />
                            </div>
                        )}
                </div>
            </Card >
            <Modal
                isOpen={addSectorModal.visible}
                onClose={addSectorModal.hide}
                title={'Add Shift'}
            >
                <div className="col-6">
                    <Input
                        heading={'Name'}
                        placeholder={'Name'}
                        value={name.value}
                        onChange={name.onChange}
                    />
                </div>
                <div className="col-6">
                    <Input
                        heading={'Description'}
                        placeholder={'Description'} // description
                        value={tag.value}
                        onChange={tag.onChange}
                    />
                </div>

                <div className="col-6">
                    <DateTimePicker
                        heading={'Start Time'}
                        id="eta-picker"
                        placeholder={'Start Time'}
                        type="time"
                        initialValue={startTime}
                        onChange={handleStartTimeChange}
                    />
                </div>
                <div className="col-6">
                    <DateTimePicker
                        heading={'End Time'}
                        initialValue={endTime}
                        id="eta-picker1"
                        type="time"
                        placeholder={'End Time'}
                        onChange={handleEndTimeChange}
                    />
                </div>


                <div className="text-right">
                    <Button
                        color={"secondary"}
                        text={translate("common.cancel")}
                        onClick={() => {
                            addSectorModal.hide()
                            name.set('')
                            tag.set('')
                            setStatTime('')
                            setEndTime('')
                        }}
                    />
                    <Button
                        text={translate("common.submit")}
                        isLoading = {isSubmitLoader}
                        onClick={() => validateParams()}
                    />
                </div>
            </Modal>
        </>
    )
}


export { Shifts };