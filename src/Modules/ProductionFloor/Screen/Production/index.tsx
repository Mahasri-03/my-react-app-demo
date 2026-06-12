import { addDepartment, fetchGetShiftsPerDay, fetchProductionFloors, getDepartments, getPoDetails, getPos, postAddProductionPlan, postProductionFloor } from "@Redux";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { convertToUpperCase, paginationHandler, ADD_DEPARTMENT, ifObjectExist, validate, getValidateError, } from "@Utils";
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

} from "@Components";
import { translate } from "@I18n";
import { icons } from "@Assets";
import { TaskGroups } from "@Modules";
import moment from "moment";

function Production() {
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
  const pos = useDropDown({})

  const [planDetails, setPlanDetails] = useState<any>({
    productId: '',
    OrderItemId: '',
    shiftId: '',
    quantity: '',
    production_date: '',
    expected_fd_out: '',
    expected_fd_out_shift_id: '',
    production_floor_id: ''
  })
  const [getPosDetails, setGetPosDetails] = useState<any>([])
  const [ProductDetails, setProductDetails] = useState<any>([])
  const [shiftDetails, setShiftDetails] = useState<any>([])
  const [poId, setPoId] = useState<any>('')
  const [groupId, setGroupId] = useState<any>([])


  useEffect(() => {
    getShiftPerDay()
    getOrdersList()
  }, [])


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


  let startDate = moment().startOf('week').format('MMMM DD, YYYY');
  let endDate = moment().endOf('week').format('MMMM DD, YYYY');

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
        setPlanDetails({ ...planDetails, OrderItemId: el.id,quantity: el.quantity  })
      }
    })
  }, [planDetails.productId])



  const validateParams = () => {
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


  // const resetter = () => {
  //   setPlanDetails({
  //     productId: '',
  //     OrderItemId: '',
  //     shiftId: '',
  //     quantity: '',
  //     production_date: '',
  //     expected_fd_out: '',
  //     expected_fd_out_shift_id: '',
  //     production_floor_id: ''
  //   })
  // }


  // postAddProductionPlan

  const ProductionPlan = () => {

    if (validateParams()) {
      const params = {
        order_item_id: planDetails.OrderItemId,
        product_id: planDetails.productId.id,
        shift_id: planDetails.shiftId,
        quantity: planDetails.quantity,
        production_date: moment(planDetails.production_date).format("YYYY-MM-DD"),
        expected_fd_out: moment(planDetails.expected_fd_out).format("YYYY-MM-DD"),
        expected_fd_out_shift_id: planDetails.expected_fd_out_shift_id.id,
        production_floor_id: planDetails.production_floor_id
      }

      console.log("=============>", params);

      dispatch(postAddProductionPlan({
        params,
        onSuccess: (success) => () => {
          addSectorModal.hide()
          showToast(success, 'error')

        },
        onError: (error) => () => {
          showToast(error, 'error')
          addSectorModal.hide()
        },
      }))
    }
  }


  const handleAdd = (el) => {
    setPlanDetails({ ...planDetails, shiftId: el.id })
    addSectorModal.show()
  }

  return (
    <div className="mx-4">
      <div className="mt-4">
        <TaskGroups onClick={(code) => {
          setPlanDetails({ ...planDetails, production_floor_id: code })
        }} />
        <div className='card mx--2 p-4' style={{ flexDirection: 'row' }}>
          <div className="h3">{'This Week'}</div>
          <div className="h3  col">{`(${startDate} - ${endDate})`}</div>
        </div>
        {
          getDatesBetween(startDate, endDate) && getDatesBetween(startDate, endDate).length > 0 && getDatesBetween(startDate, endDate).map((el: any) => {
            return (
              <div className="card card-body" key={el.id}>
                <div className="my-3">
                  {'Date : '}{el}
                </div>
                <div className="row">
                  {shiftsPerDay && shiftsPerDay.length && shiftsPerDay.map((el: any) => {
                    return (
                      <Card className="col-3 m-2">
                        <div className="row">
                          <div className="col">
                            <h4>{el.name}</h4>
                          </div>
                          <div className="text-right mr-3 ">
                            <Button
                              text={translate("product.addItem")}
                              size={"sm"}
                              onClick={() =>
                                handleAdd(el)}
                            />
                          </div>
                        </div>
                      </Card>
                    )
                  })
                  }
                </div>
              </div>
            )
          })
        }
      </div>

      <Modal
        isOpen={addSectorModal.visible}
        onClose={() => {
          addSectorModal.hide()
        }}
        title={'Add Plan'}
      >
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
        <DateTimePicker heading={"procution Date"} type="date" onChange={(e) => {
          setPlanDetails({ ...planDetails, production_date: e })
        }} />
        <DateTimePicker heading={"expected Out"} type="date" onChange={(e) => {
          setPlanDetails({ ...planDetails, expected_fd_out: e })
        }} />

        {shiftDetails && shiftDetails.length > 0 && <DropDown
          heading={"expected Out Shift"}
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
    </div>
  )
}

export { Production }