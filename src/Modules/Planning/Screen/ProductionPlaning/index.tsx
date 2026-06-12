import { addDepartment, fetchGetShiftsPerDay, fetchProductionFloors, fetchProductionPlans, getDepartments, getPoDetails, getPos, postAddProductionPlan, postProductionFloor } from "@Redux";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { convertToUpperCase, paginationHandler, ADD_DEPARTMENT, ifObjectExist, validate, getValidateError, getDisplayDate, } from "@Utils";
import { useDynamicHeight, useModal, useInput, useDropDown } from "@Hooks";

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
  DateTimePicker,
  DropDown,
  Image,

} from "@Components";
import { translate } from "@I18n";
import { icons } from "@Assets";
import { TaskGroups } from "@Modules";
import moment from "moment";

function ProductionPlaning() {
  const {

    dashboardDetails
  } = useSelector(
    (state: any) => state.UserCompanyReducer
  );

  const {
    shiftsPerDay,
    posListData,
    poDetails
  } = useSelector(
    (state: any) => state.ProductReducer
  );

  const dispatch = useDispatch()
  const addSectorModal = useModal(false);

  const [planDetails, setPlanDetails] = useState<any>({
    productId: '',
    OrderItemId: '',
    shiftId: '',
    quantity: '',
    production_date: '',
    expected_fd_out: '',
    expected_fd_out_shift_id: '',
    production_floor_id: '',
    lot_number: ''
  })

  const [getPosDetails, setGetPosDetails] = useState<any>([])
  const [ProductDetails, setProductDetails] = useState<any>([])
  const [shiftDetails, setShiftDetails] = useState<any>([])
  const [poId, setPoId] = useState<any>('')
  const [shiftName, setShiftName] = useState('')
  const [groupId, setGroupId] = useState<any>([])
  const [startDate, setStartDate] = useState(moment().startOf('week'))
  const [endDate, setEndDate] = useState(moment().endOf('week'))
  const [currentWeek, setCurrentWeek] = useState(0)
  const [formattedShift, setFormattedShift] = useState<any>('')



  useEffect(() => {
    initialCallApi()
  }, [])


  const initialCallApi = () => {
    getShiftPerDay()
    getProductionPlansPerWeek()
  }

  function getProductionPlansPerWeek() {
    const params =
    {
      from_date: startDate.format("YYYY-MM-DD"),
      to_date: endDate.format("YYYY-MM-DD")
    }

    dispatch(
      fetchProductionPlans({
        params,
        onSuccess: (success: any) => () => {
          console.log("===========>", success);
          shiftWithPlans(success?.details)
        },
        onError: (error: string) => () => {
          // showToast('Sector is already exists');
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
          const shiftDetails = success?.details
          if (shiftDetails && shiftDetails.length > 0) {
            const displayCompanyDropdown = shiftDetails.map(each => {
              const { id, name } = each
              return {
                id: id, text: name, name: name,
              }
            })
            setShiftDetails(displayCompanyDropdown)
          }
        },
        onError: (error: string) => () => {
          // showToast('Sector is already exists');
        },
      })
    );
  }


  const getPreviousWeekDates = () => {
    const currentDate = moment();
    const week = 1 + currentWeek
    const startOfWeek = currentDate.clone().startOf("isoWeek").subtract(week, "week");
    const endOfWeek = currentDate.clone().endOf("isoWeek").subtract(week, "week");
    setStartDate(startOfWeek)
    setEndDate(endOfWeek)
    setCurrentWeek(week)
  };


  const getNextWeekDates = () => {
    const currentDate = moment();
    const week = 1 - currentWeek
    const startOfWeek = currentDate.clone().startOf("isoWeek").add(week, "week");
    const endOfWeek = currentDate.clone().endOf("isoWeek").add(week, "week");
    setStartDate(startOfWeek)
    setEndDate(endOfWeek)
    setCurrentWeek(week)
  };

  const getDatesBetween = (startDate, endDate) => {
    const dates: any = [];
    const currentDate = moment(startDate);

    while (currentDate.isSameOrBefore(endDate, "day")) {
      dates.push(currentDate.format("YYYY-MM-DD"));
      currentDate.add(1, "day");
    }

    return dates;
  };



  const getOrdersList = () => {
    const params = {
    }
    dispatch(
      getPos({
        params,
        onSuccess: (success) => () => {
          const companies = success?.details?.data
          if (companies && companies.length > 0) {
            const displayCompanyDropdown = companies.map(each => {
              const { id, products } = each
              return {
                id: id, text: products, name: products,
              }
            })
            setGetPosDetails(displayCompanyDropdown)
          }
        },
        onError: (error) => () => {

        },
      })
    );
  }


  const settingPoDetails = () => {
    const params = {
      id: poId.id
    }
    dispatch(getPoDetails({
      params,
      onSuccess: (success) => () => {
        const product = success?.details?.products
        setGroupId(product)
        if (product && product.length > 0) {
          const displayCompanyDropdown = product.map(each => {
            return {
              id: each.product.id, text: each.product.name, name: each.product.name,
            }
          })
          setProductDetails(displayCompanyDropdown)
        }
      },
      onError: (error) => () => {
        showToast(error, 'error')
      },
    }))
  }


  useEffect(() => {
    poId && settingPoDetails()
  }, [poId])

  useEffect(() => {
    groupId && groupId.length > 0 && groupId.map((el) => {
      if (el?.product?.id === planDetails?.productId?.id) {
        setPlanDetails({ ...planDetails, OrderItemId: el.id, quantity: el.quantity })
      }
    })
  }, [planDetails.productId])


  const validateParams = () => {
    if (planDetails.lot_number === '') {
      showToast('Please Enter Lot Number ', 'error')
      return false
    }
    if (planDetails.productId.id === '') {
      showToast('Please select product', 'error')
      return false
    }
    if (planDetails.quantity === '') {
      showToast('Please enter quantity', 'error')
      return false
    }
    if (ProductDetails.production_date === '') {
      showToast('Please select Production Date', 'error')
      return false
    }
    if (planDetails.expected_fd_out_shift_id === '' || planDetails.expected_fd_out_shift_id === null) {
      showToast('Please select FD Out Shift', 'error')
      return false
    }
    if (planDetails.expected_fd_out === '' || planDetails.expected_fd_out === undefined) {
      showToast('Please select FD Out', 'error')
      return false

    }
    return true
  }


  const reset = () => {
    const reset = { ...planDetails }
    reset.productId = ''
    reset.OrderItemId = ''
    reset.shiftId = ''
    reset.quantity = ''
    reset.production_date = ''
    reset.expected_fd_out = ''
    reset.expected_fd_out_shift_id = ''
    reset.lot_number = ''
    setPlanDetails(reset)
    setPoId('')
    setProductDetails([])
    setShiftDetails([])
  }


  // postAddProductionPlan

  const ProductionPlan = () => {
    if (validateParams()) {
      const params = {
        order_item_id: planDetails.OrderItemId,
        product_id: planDetails.productId.id,
        shift_id: planDetails.shiftId,
        quantity: planDetails.quantity,
        production_date: planDetails.production_date,
        expected_fd_out: moment(planDetails.expected_fd_out).format("YYYY-MM-DD"),
        expected_fd_out_shift_id: planDetails.expected_fd_out_shift_id.id,
        production_floor_id: planDetails.production_floor_id,
        lot_number: planDetails.lot_number
      }

      dispatch(postAddProductionPlan({
        params,
        onSuccess: (success) => () => {
          addSectorModal.hide()
          showToast(success?.message, 'success')
          initialCallApi()
          reset()
        },
        onError: (error) => () => {
          if (error?.status_code === 0) {
            showToast(error?.error_message, 'error')
          }
          addSectorModal.hide()
        },
      }))
    }
  }


  const handleAdd = (el, date) => {
    setPlanDetails({ ...planDetails, shiftId: el.id, production_date: moment(date).format("YYYY-MM-DD") })
    setShiftName(el?.name)
    addSectorModal.show()
  }

  const shiftWithPlans = (response: any) => {

    const shiftWithDates = [...shiftWithDate()]

    let modifiedData = [...shiftWithDates]


    let consolidatedShift = modifiedData.map(each => {
      const filterdAray = response.filter(filter => {
        return filter.production_date === each.date
      })

      let modifiedShist = each?.shift && each?.shift.length > 0 && each.shift.map(shidt => {
        const filterdArayShist = filterdAray.filter(filter111 => {
          return filter111.shift_name === shidt.name
        })

        return { ...shidt, plans: filterdArayShist }
      })
      return { ...each, modifiedShist }

    })
    setFormattedShift(consolidatedShift)
  }




  const shiftWithDate = () => {
    const convertedShift: any = []
    getDatesBetween(startDate, endDate) && getDatesBetween(startDate, endDate).length > 0 &&
      getDatesBetween(startDate, endDate).map((date: any) => {
        const normalizedShift = {
          date: date, shift: shiftsPerDay
        }
        convertedShift.push(normalizedShift)
      })

    return convertedShift
  }


  return (
    <div className="mx-4">
      <div className="mt-4">
        <TaskGroups onClick={(code) => {
          setPlanDetails({ ...planDetails, production_floor_id: code })
        }} />
        <div className='card mx--2 p-4' style={{ flexDirection: 'row' }}>
          <div className="h3">{'This Week'}</div>
          <div className="h3  col">{`(${startDate.format('MMMM DD, YYYY')} - ${endDate.format('MMMM DD, YYYY')})`}</div>
          <div>
            <Image className="mx-2" src={icons.previousArrow} height={20} width={20} onClick={() => { getPreviousWeekDates() }} />
            <Image className="mx-2" src={icons.next} height={20} width={20} onClick={() => { getNextWeekDates() }} />
          </div>
        </div>
        {/* formattedShift */}
        {formattedShift && formattedShift.length > 0 && formattedShift.map((el: any) => {

          return (
            <>
              <div className="card card-body" >
                <div className="my-3">
                  {'Date : '}{el.date}
                </div>
                <div className="row">
                  {el.modifiedShist && el.modifiedShist.length && el.modifiedShist.map((element: any) => {
                    return (
                      <Card className="col-3 m-2">
                        <div className="row">
                          <div className="col">
                            <h4>{element.name}</h4>
                            <div className="d-flex">
                              {element?.plans && element?.plans.length > 0 ? element?.plans.map((item) => {
                                return (
                                  <div className="mt-3 text-left">
                                    <h4 className="text-muted">{`Po Number:`}</h4>
                                    <h3>{item.po_number}</h3>

                                    <h4 className="text-muted">{`Product Name:`}</h4>
                                    <h3>{item.product_name}</h3>

                                    <h4 className="text-muted">{`Quantity:`}</h4>
                                    <h3>{item.quantity}</h3>
                                    <h4 className="text-muted">{`Expected Fd Out:`}</h4>
                                    <h3>{item.expected_fd_out}</h3>
                                    <h3 className="text-muted">{item.expected_fd_out}</h3>
                                    <h4 className="text-muted">{`WorkOrder Number: `}</h4>
                                    <h3>{item.workorder_number}</h3>
                                  </div>
                                )
                              })
                                : <div className="mx-auto mt-4 mr-3 ">
                                  <Button
                                    text={translate("product.addItem")}
                                    size={"sm"}
                                    onClick={() => {
                                      reset()
                                      getOrdersList()
                                      getShiftPerDay()
                                      handleAdd(element, el.date)
                                    }
                                    }
                                  />
                                </div>}
                            </div>
                          </div>
                        </div>
                      </Card>
                    )
                  })
                  }
                </div>
              </div>
            </>
          )
        })}
      </div>

      <Modal
        isOpen={addSectorModal.visible}
        onClose={() => {
          addSectorModal.hide()
          reset()
        }}
        title={`Add Production Plan ${shiftName}`}
      >
        <Input
          heading={'Lot Number'}
          disable={true}
          placeholder={'Enter Lot Number'}
          value={planDetails.lot_number}
          onChange={(e) => {
            setPlanDetails({ ...planDetails, lot_number: e.target.value })
          }}
        />
        {getPosDetails && getPosDetails.length > 0 && <DropDown
          heading={"Select Po"}
          placeHolder={'Select PO'}
          data={getPosDetails}
          onChange={(item) => {
            setPoId(item)
            setPlanDetails({ ...planDetails, quantity: '' })
          }}
          selected={poId}
        />
        }

        {ProductDetails && ProductDetails.length > 0 && <DropDown
          heading={"Select Product"}
          placeHolder={'Select Product'}
          data={ProductDetails}
          onChange={(item) => {
            setPlanDetails({ ...planDetails, productId: item })
          }}
          selected={planDetails.productId}
        />}
        <Input
          heading={'Quantity'}
          placeholder={'Quantity'}
          value={planDetails.quantity}
          onChange={(e) => {
            setPlanDetails({ ...planDetails, quantity: e.target.value })
          }}
        />
        <Input
          heading={'production Date'}
          disabled={true}
          placeholder={'Date'}
          value={getDisplayDate(planDetails.production_date)}
          onChange={(e) => {
            setPlanDetails({ ...planDetails, production_date: e.target.value })
          }}
        />

        <DateTimePicker heading={"Fg Out"} type="date" onChange={(e) => {
          setPlanDetails({ ...planDetails, expected_fd_out: e })
        }} />

        {shiftDetails && shiftDetails.length > 0 && <DropDown
          heading={"Fg Out Shift"}
          placeHolder={'Select shift'}
          data={shiftDetails}
          onChange={(item) => {
            setPlanDetails({ ...planDetails, expected_fd_out_shift_id: item })
          }}
          selected={planDetails.expected_fd_out_shift_id}
        />}
        <div className="text-right">
          <Button text={"ADD"} onClick={() => { ProductionPlan() }}>
          </Button>
        </div>
      </Modal>
    </div >
  )
}

export { ProductionPlaning }