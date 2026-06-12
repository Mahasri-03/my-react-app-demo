import { addDepartment, fetchProductionFloors, getDepartments, postProductionFloor } from "@Redux";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { convertToUpperCase, paginationHandler, ADD_DEPARTMENT, ifObjectExist, validate, getValidateError, } from "@Utils";
import { useDynamicHeight, useModal, useInput } from "@Hooks";
import {
    Button,
    Card,
    CommonTable,
    Input,
    Modal,
    NoRecordsFound,
    showToast,
    Checkbox,
    MenuBar,
    InputHeading,

} from "@Components";
import { translate } from "@I18n";
import { icons } from "@Assets";

function ManageProductionFloor() {
    const {

        dashboardDetails
    } = useSelector(
        (state: any) => state.UserCompanyReducer
    );

    const {
        productionDetails,
    } = useSelector(
        (state: any) => state.ProductReducer
    );


    const dynamicHeight: any = useDynamicHeight()
    const [showDepartments, setShowDepartments] = useState(false);



    const addDepartmentModal = useModal(false)
    const [floorName, setFloorName] = useState('')
    const [description, setDescription] = useState('')


    console.log("departmentName", floorName)

    function addDepartmentApiHandler(params: object) {
        console.log("parmas", params)
        dispatch(
            postProductionFloor({
                params,
                onSuccess: (success: any) => () => {
                    showToast(success.message, "success")
                    getProductionFloorDetails()
                    addDepartmentModal.hide()
                    resetValues()
                },
                onError: (error: any) => () => {
                    showToast(error.error_message, "error")
                },
            })
        );

    }
    const getDepartmentMenu = (is_parent: boolean) => [
        { id: '0', name: "Edit", icon: icons.edit },

    ]

    const dispatch = useDispatch();

    const getProductionFloorDetails = () => {

        const params = {
        };
        dispatch(
            fetchProductionFloors({
                params,
                onSuccess: (response: any) => () => {
                },
                onError: (error: string) => () => {

                },
            })
        );

    };

    const normalizedDepartmentData = (data: any) => {
        return data.map((item: any, index: any) => {
            console.log("items", item)
            const { name, id, tag } = item
            return {
                name: <div >
                    <span>{name}</span><br></br>
                </div>,
                Description: <div >
                    <span>{tag}</span><br></br>
                </div>,
                '': <div className="text-right">
                    <MenuBar menuData={getDepartmentMenu(name)} onClick={(el) => {
                        const { name, tag } = item
                        setFloorName(name)
                        setDescription(tag)
                        addDepartmentModal.show()
                    }} />
                </div>
            };
        });
    };

    function resetValues() {
        setFloorName('')
        setDescription('')
    }

    return (
        <>
            <Card className={'mb-3'} style={{ height: showDepartments ? dynamicHeight.dynamicHeight - 35 : "5em" }} >
                <div className="row">
                    <div className="col">
                        <h3>{"Production Floor"}</h3>
                    </div>
                    <div className="text-right mr-3 ">
                        <Button
                            text={
                                showDepartments
                                    ? translate("course.hide")
                                    : translate("course.view")
                            }
                            size={"sm"}
                            onClick={() => {
                                setShowDepartments(!showDepartments)
                                if (!showDepartments) {
                                    getProductionFloorDetails()
                                }
                            }}
                        />
                        <Button
                            text={translate("product.addItem")}
                            size={"sm"}
                            onClick={() => {
                                addDepartmentModal.show()

                            }
                            }
                        />
                    </div>
                </div>

                <div
                    className="overflow-auto overflow-hide"
                    style={{
                        height: showDepartments ? dynamicHeight.dynamicHeight - 100 : '0px',
                        marginLeft: "-23px",
                        marginRight: "-23px"

                    }}
                >
                    {productionDetails && productionDetails?.length > 0 ? (
                        <CommonTable

                            tableDataSet={productionDetails}
                            displayDataSet={normalizedDepartmentData(productionDetails)}

                        />) : (
                        <div className="h-100 d-flex justify-content-center align-items-center">
                            <NoRecordsFound />
                        </div>
                    )}
                </div>
            </Card>
            <Modal
                isOpen={addDepartmentModal.visible}
                onClose={() => {
                    addDepartmentModal.hide()
                    resetValues()
                }}
                title={"Production Floor"}
            >
                <div className="col-7">
                    <InputHeading
                        heading={"Name"}
                        id="Name"
                    />
                    <Input
                        id={"Name"}
                        placeholder={"Production Floor"}
                        value={floorName}
                        onChange={(e) => {
                            setFloorName(e.target.value)
                        }}
                    />
                </div>
                <div className="col-7">
                    <InputHeading
                        heading={"Description"}
                        id="Description"
                    />
                    <Input
                        id={"Description"}
                        placeholder={"Description"}
                        value={description}
                        onChange={(e) => {
                            setDescription(e.target.value)
                        }}
                    />
                </div>

                <div className="text-right">
                    <Button
                        color={"secondary"}
                        text={translate("common.cancel")}
                        onClick={addDepartmentModal.hide}
                    />
                    <Button
                        text={translate("common.submit")}
                        onClick={() => {

                            const params = {
                                name: floorName,
                                tag: description
                            }
                            addDepartmentApiHandler(params);
                        }}
                    />
                </div>
            </Modal>
        </>
    )
}

export { ManageProductionFloor }