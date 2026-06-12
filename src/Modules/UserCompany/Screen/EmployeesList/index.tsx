import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';

import {
    changeEmployeeStatus,
    getEmployeesl,
    setSelectedEmployee
} from "@Redux";
import { useDropDown, useModal, useNavigation } from '@Hooks';
import { Button, Card, Checkbox, CommonTable, Modal, showToast } from '@Components';
import { translate } from "@I18n";
import { ROUTES } from '@Routes';
import { paginationHandler } from '@Utils';

function EmployeesList() {
    const dispatch = useDispatch();
    const { goTo } = useNavigation();
    const { dashboardDetails, employeeTimelineList, employeesl, employeeslCurrentPages,
        employeeslNumOfPages } = useSelector((state: any) => state.UserCompanyReducer);


    const { company_branch } = dashboardDetails || ''
    const isRightsModal = useModal(false);
    const [isStoreAdmin, setIsStoreAdmin] = useState(false)
    const [isFGAdmin, setIsFGAdmin] = useState(false)
    const [isPlanAdmin, setIsPlanAdmin] = useState(false)
    const [selectedEmployeeItem, setSelectedEmployeeItem] = useState<any>(undefined)


    useEffect(() => {
        getEmployeesHandler(employeeslCurrentPages)
    }, [])

    const getEmployeesHandler = ((page_number: any) => {
        const params = {
            page_number
        }
        dispatch(
            getEmployeesl({
                params,
                onSuccess: (response: any) => () => {
                },
                onError: (error) => () => {
                },
            })

        )
    })

    const normalizedEmployeesTableData = (data: any) => {
            return data && data.length > 0 && data?.map((el: any) => {

                return {
                    Name: el?.name,
                    PhoneNo: el?.mobile_number,
                    "": <h5 className='text-primary'
                        style={{ cursor: 'pointer' }}
                        onClick={(e) => {
                            e.stopPropagation()
                            setSelectedEmployeeItem(el)
                            setIsStoreAdmin(el.admin_rights.is_store_admin)
                            setIsFGAdmin(el.admin_rights.is_fg_admin)
                            setIsPlanAdmin(el.admin_rights.is_plan_admin)
                            isRightsModal.show()
                        }}
                    >{'Rights'}</h5>
                }
            }
            )


    }

    const onSubmit = () => {

        const params = {
            id: selectedEmployeeItem.id,
            is_store_admin: isStoreAdmin,
            is_fg_admin: isFGAdmin,
            is_plan_admin: isPlanAdmin
        }

        dispatch(
            changeEmployeeStatus({
                params,
                onSuccess: (response: any) => () => {
                    showToast(response.message, 'success')
                    getEmployeesHandler(employeeslCurrentPages)
                    isRightsModal.hide()
                },
                onError: (error) => () => {
                },
            })

        )
    }



    return (
        <div className='m-3'>
            <Card >
                <div>
                    <div className='h4 text-muted'>
                        {company_branch?.name}
                    </div>

                </div>
                <div
                    style={{

                        marginLeft: "-23px",
                        marginRight: "-23px"
                    }}
                >

                    {employeesl && employeesl.length > 0 && <CommonTable
                        isPagination
                        tableDataSet={employeesl}
                        displayDataSet={normalizedEmployeesTableData(employeesl)}
                        currentPage={employeeslCurrentPages}
                        noOfPage={employeeslNumOfPages}
                        paginationNumberClick={(currentPage) => {
                            getEmployeesHandler(paginationHandler("current", currentPage));
                        }}
                        previousClick={() => {
                            getEmployeesHandler(paginationHandler("prev", employeeslCurrentPages))
                        }
                        }
                        nextClick={() => {
                            getEmployeesHandler(paginationHandler("next", employeeslCurrentPages));
                        }
                        }
                        tableOnClick={(idx, index, item) => {
                            dispatch(setSelectedEmployee(item));

                            goTo(ROUTES['user-company-module']['employee-time-sheet']);

                        }}
                    />
                    }

                </div>
            </Card>
            <Modal
                size={'sm'}
                isOpen={isRightsModal.visible}
                onClose={isRightsModal.hide}
                title={'Rights'}
            >
                <Checkbox
                    id={'1'}
                    defaultChecked={isStoreAdmin}
                    text={'Is Store admin'}
                    onCheckChange={
                        setIsStoreAdmin
                    }
                />

                <Checkbox
                    id={'2'}
                    defaultChecked={isFGAdmin}
                    text={'Is FG admin'}
                    onCheckChange={
                        setIsFGAdmin
                    }
                />

                <Checkbox
                    id={'3'}
                    defaultChecked={isPlanAdmin}
                    text={'Is plan admin'}
                    onCheckChange={
                        setIsPlanAdmin
                    }
                />

                <div className='text-right'>
                    <Button
                        text={'Submit'}
                        onClick={() => {
                            onSubmit()
                        }}
                    />
                </div>
            </Modal>
        </div>
    )
}

export { EmployeesList }