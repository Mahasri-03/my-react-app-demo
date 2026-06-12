import * as ActionTypes from '../ActionTypes'
export type { RadioItem } from '@Components'



//post production details

export const postProductionFloor = (params: any) => {
  return {
    type: ActionTypes.POST_PRODUCTION_FLOOR,
    payload: params,
  };
};

export const postProductionFloorSuccess = (response: any) => {
  return {
    type: ActionTypes.POST_PRODUCTION_FLOOR_SUCCESS,
    payload: response,
  };
};

export const postProductionFloorFailure = (error: any) => {
  return {
    type: ActionTypes.POST_PRODUCTION_FLOOR_FAILURE,
    payload: error,
  };
};

//get production details


export const fetchProductionFloors = (params: any) => {
  return {
    type: ActionTypes.FETCH_PRODUCTION_FLOORS,
    payload: params,
  };
};

export const fetchProductionFloorsSuccess = (response: any) => {
  return {
    type: ActionTypes.FETCH_PRODUCTION_FLOORS_SUCCESS,
    payload: response,
  };
};

export const fetchProductionFloorsFailure = (error: any) => {
  return {
    type: ActionTypes.FETCH_PRODUCTION_FLOORS_FAILURE,
    payload: error,
  };
}



export const postAddProduct = (params: any) => {
  return {
    type: ActionTypes.POST_ADD_PRODUCT,
    payload: params,
  };
};
export const postAddProductSuccess = (response: any) => {
  return {
    type: ActionTypes.POST_ADD_PRODUCT_SUCCESS,
    payload: response,
  };
};
export const postAddProductFailure = (error: any) => {
  return {
    type: ActionTypes.POST_ADD_PRODUCT_FAILURE,
    payload: error,
  };
};

/**
 * Get products
 */

export const getProducts = (params: any) => {
  return {
    type: ActionTypes.GET_PRODUCTS,
    payload: params,
  };
};
export const getProductsSuccess = (response: any) => {
  return {
    type: ActionTypes.GET_PRODUCTS_SUCCESS,
    payload: response,
  };
};
export const getProductsFailure = (error: any) => {
  return {
    type: ActionTypes.GET_PRODUCTS_FAILURE,
    payload: error,
  };
};

// addPlanning
export const postAddPlanning = (params: any) => {
  return {
    type: ActionTypes.POST_ADD_PLANNING,
    payload: params,
  };
};
export const postAddPlanningSuccess = (response: any) => {
  return {
    type: ActionTypes.POST_ADD_PLANNING_SUCCESS,
    payload: response,
  };
};
export const postAddPlanningFailure = (error: any) => {
  return {
    type: ActionTypes.POST_ADD_PLANNING_FAILURE,
    payload: error,
  };
};

// getPlanning
export const fetchGetPlanning = (params: any) => {
  return {
    type: ActionTypes.FETCH_GET_PLANNING,
    payload: params,
  };
};
export const fetchGetPlanningSuccess = (response: any) => {
  return {
    type: ActionTypes.FETCH_GET_PLANNING_SUCCESS,
    payload: response,
  };
};
export const fetchGetPlanningFailure = (error: any) => {
  return {
    type: ActionTypes.FETCH_GET_PLANNING_FAILURE,
    payload: error,
  };
};

// addShiftPerDay
export const postAddShiftPerDay = (params: any) => {
  return {
    type: ActionTypes.POST_ADD_SHIFT_PER_DAY,
    payload: params,
  };
};
export const postAddShiftPerDaySuccess = (response: any) => {
  return {
    type: ActionTypes.POST_ADD_SHIFT_PER_DAY_SUCCESS,
    payload: response,
  };
};
export const postAddShiftPerDayFailure = (error: any) => {
  return {
    type: ActionTypes.POST_ADD_SHIFT_PER_DAY_FAILURE,
    payload: error,
  };
};

// getShiftsPerDay
export const fetchGetShiftsPerDay = (params: any) => {
  return {
    type: ActionTypes.FETCH_GET_SHIFTS_PER_DAY,
    payload: params,
  };
};
export const fetchGetShiftsPerDaySuccess = (response: any) => {
  return {
    type: ActionTypes.FETCH_GET_SHIFTS_PER_DAY_SUCCESS,
    payload: response,
  };
};
export const fetchGetShiftsPerDayFailure = (error: any) => {
  return {
    type: ActionTypes.FETCH_GET_SHIFTS_PER_DAY_FAILURE,
    payload: error,
  };
};
/**
 * setting selected product item
 */

export const settingSelectedProductItem = (value: any) => {
  console.log("valueeee", value);

  return {
    type: ActionTypes.SELECTED_PRODUCT_ITEM,
    payload: value,
  };
};

/**
 *Add po
 */

export const postAddPo = (params: any) => {
  return {
    type: ActionTypes.POST_ADD_PO,
    payload: params,
  };
};
export const postAddPoSuccess = (response: any) => {
  return {
    type: ActionTypes.POST_ADD_PO_SUCCESS,
    payload: response,
  };
};
export const postAddPoFailure = (error: any) => {
  return {
    type: ActionTypes.POST_ADD_PO_FAILURE,
    payload: error,
  };
};

/**
 *Get pos
 */

export const getPos = (params: any) => {
  return {
    type: ActionTypes.GET_POS,
    payload: params,
  };
};
export const getPosSuccess = (response: any) => {
  console.log("response===========", response);

  return {
    type: ActionTypes.GET_POS_SUCCESS,
    payload: response,
  };
};
export const getPosFailure = (error: any) => {
  return {
    type: ActionTypes.GET_POS_FAILURE,
    payload: error,
  };
};


/**
 *Get po details
 */

export const getPoDetails = (params: any) => {
  return {
    type: ActionTypes.GET_PO_DETAILS,
    payload: params,
  };
};
export const getPoDetailsSuccess = (response: any) => {
  console.log("response===========", response);

  return {
    type: ActionTypes.GET_PO_DETAILS_SUCCESS,
    payload: response,
  };
};
export const getPoDetailsFailure = (error: any) => {
  return {
    type: ActionTypes.GET_PO_DETAILS_FAILURE,
    payload: error,
  };
};


/**
 *  selected order item
 */

export const selectedOderDetails = (value: any) => {
  console.log("valueeee", value);

  return {
    type: ActionTypes.SELECTED_ORDER_DETAILS,
    payload: value,
  };
};


/**
 *add production plan
 */

export const postAddProductionPlan = (params: any) => {
  return {
    type: ActionTypes.POST_ADD_PRODUCTION_PLAN,
    payload: params,
  };
};
export const postAddProductionPlanSuccess = (response: any) => {
  console.log("response===========", response);

  return {
    type: ActionTypes.POST_ADD_PRODUCTION_PLAN_SUCCESS,
    payload: response,
  };
};
export const postAddProductionPlanFailure = (error: any) => {
  return {
    type: ActionTypes.POST_ADD_PRODUCTION_PLAN_FAILURE,
    payload: error,
  };
};

/**
 * Dispatch - add dispatch plan
 */


export const postAddDispatchPlan = (params: any) => {
  return {
    type: ActionTypes.POST_ADD_DISPATCH_PLAN,
    payload: params,
  };
};
export const postAddDispatchPlanSuccess = (response: any) => {
  console.log("response===========", response);

  return {
    type: ActionTypes.POST_ADD_DISPATCH_PLAN_SUCCESS,
    payload: response,
  };
};
export const postAddDispatchPlanFailure = (error: any) => {
  return {
    type: ActionTypes.POST_ADD_DISPATCH_PLAN_FAILURE,
    payload: error,
  };
};

/**
 * Dispatch - get shift dispatch work orders
 */

export const getShiftDispatchWorkOrders = (params: any) => {
  return {
    type: ActionTypes.GET_SHIFT_DISPATCH_WORK_ORDERS,
    payload: params,
  };
};
export const getShiftDispatchWorkOrdersSuccess = (response: any) => {
  console.log("response===========", response);

  return {
    type: ActionTypes.GET_SHIFT_DISPATCH_WORK_ORDERS_SUCCESS,
    payload: response,
  };
};
export const getShiftDispatchWorkOrdersFailure = (error: any) => {
  return {
    type: ActionTypes.GET_SHIFT_DISPATCH_WORK_ORDERS_FAILURE,
    payload: error,
  };
};

/**
 * Dispatch setting Selected Dispatch Plan Item
 */

export const settingSelectedDispatchPlanItem = (params: any) => {
  return {
    type: ActionTypes.SELECTED_DISPATCH_PLAN_ITEM,
    payload: params,
  };
};




/**
 * add store location
 */

export const postStoreLocation = (params: any) => {
  return {
    type: ActionTypes.POST_STORE_LOCATION,
    payload: params,
  };
};
export const postStoreLocationSuccess = (response: any) => {
  console.log("response===========", response);

  return {
    type: ActionTypes.POST_STORE_LOCATION_SUCCESS,
    payload: response,
  };
};
export const postStoreLocationFailure = (error: any) => {
  return {
    type: ActionTypes.POST_STORE_LOCATION_FAILURE,
    payload: error,
  };
};



/**
 *Get store location
 */

export const fetchStoreLocation = (params: any) => {
  return {
    type: ActionTypes.FETCH_STORE_LOCATION,
    payload: params,
  };
};
export const fetchStoreLocationSuccess = (response: any) => {
  console.log("response===========", response);

  return {
    type: ActionTypes.FETCH_STORE_LOCATION_SUCCESS,
    payload: response,
  };
};
export const fetchStoreLocationFailure = (error: any) => {
  return {
    type: ActionTypes.FETCH_STORE_LOCATION_FAILURE,
    payload: error,
  };
};


/**
 *get shift work order
 */

export const fetchShiftWorkOrders = (params: any) => {
  return {
    type: ActionTypes.FETCH_SHIFT_WORK_ORDERS,
    payload: params,
  };
};
export const fetchShiftWorkOrdersSuccess = (response: any) => {
  console.log("response===========", response);

  return {
    type: ActionTypes.FETCH_SHIFT_WORK_ORDERS_SUCCESS,
    payload: response,
  };
};
export const fetchShiftWorkOrdersFailure = (error: any) => {
  return {
    type: ActionTypes.FETCH_SHIFT_WORK_ORDERS_FAILURE,
    payload: error,
  };
};

// get product item detail
export const getProductItemDetail = (response: any) => {
  // console.log("responseeee===>", response)
  return {
    type: ActionTypes.GET_PRODUCT_ITEM_DETAIL,
    payload: response,
  };
};

/**
 *  selected order item
 */

export const selectedShiftWorkOrderDetails = (value: any) => {
  console.log("valee================>", value);

  return {
    type: ActionTypes.SELECTED_SHIFT_WORK_ORDER_DETAILS,
    payload: value,
  };
};


/**
 *add fg out
 */

export const postFgOut = (params: any) => {
  return {
    type: ActionTypes.POST_FG_OUT,
    payload: params,
  };
};
export const postFgOutSuccess = (response: any) => {
  console.log("response===========", response);

  return {
    type: ActionTypes.POST_FG_OUT_SUCCESS,
    payload: response,
  };
};
export const postFgOutFailure = (error: any) => {
  return {
    type: ActionTypes.POST_FG_OUT_FAILURE,
    payload: error,
  };
};

/**
 *get production work order pallets
 */

 export const fetchProductionWorkOrderPallets = (params: any) => {
  return {
    type: ActionTypes.FETCH_PRODUCTION_WORK_ORDER_PALLETS,
    payload: params,
  };
};
export const fetchProductionWorkOrderPalletsSuccess = (response: any) => {
  return {
    type: ActionTypes.FETCH_PRODUCTION_WORK_ORDER_PALLETS_SUCCESS,
    payload: response,
  };
};
export const fetchProductionWorkOrderPalletsFailure = (error: any) => {
  return {
    type: ActionTypes.FETCH_PRODUCTION_WORK_ORDER_PALLETS_FAILURE,
    payload: error,
  };
};

/**
 *get po item
 */

export const fetchPoItem = (params: any) => {
  return {
    type: ActionTypes.FETCH_PO_ITEM,
    payload: params,
  };
};
export const fetchPoItemSuccess = (response: any) => {
  console.log("response===========", response);

  return {
    type: ActionTypes.FETCH_PO_ITEM_SUCCESS,
    payload: response,
  };
};
export const fetchPoItemFailure = (error: any) => {
  return {
    type: ActionTypes.FETCH_PO_ITEM_FAILURE,
    payload: error,
  };
};


// GET_PRODUCTION_PLANS

export const fetchProductionPlans = (params: any) => {
  return {
    type: ActionTypes.GET_PRODUCTION_PLANS,
    payload: params,
  };
};
export const fetchProductionPlansSuccess = (response: any) => {
  console.log("response===========", response);

  return {
    type: ActionTypes.GET_PRODUCTION_PLANS_SUCCESS,
    payload: response,
  };
};
export const fetchProductionPlansFailure = (error: any) => {
  return {
    type: ActionTypes.GET_PRODUCTION_PLANS_FAILURE,
    payload: error,
  };
};

//  getOrderWorkTree


export const fetchOrderWorkTree = (params: any) => {
  return {
    type: ActionTypes.GET_ORDER_WORK_TREE,
    payload: params,
  };
};
export const fetchOrderWorkTreeSuccess = (response: any) => {

  return {
    type: ActionTypes.GET_ORDER_WORK_TREE_SUCCESS,
    payload: response,
  };
};
export const fetchOrderWorkTreeFailure = (error: any) => {
  return {
    type: ActionTypes.GET_ORDER_WORK_TREE_FAILURE,
    payload: error,
  };
};
/** selected dispatch date */

export const settingSelectedDispatchDate = (value: any) => {
  console.log("valueeeeeeeeeeeeee",value);
  
  return {
    type: ActionTypes.SELECTED_DISPATCH_DATE,
    payload: value,
  }
}
/**
 *update pallet details
 */

 export const postUpdatePalletDetails = (params: any) => {
  return {
    type: ActionTypes.POST_UPDATE_PALLET_DETAILS,
    payload: params,
  };
};
export const postUpdatePalletDetailsSuccess = (response: any) => {
  return {
    type: ActionTypes.POST_UPDATE_PALLET_DETAILS_SUCCESS,
    payload: response,
  };
};
export const postUpdatePalletDetailsFailure = (error: any) => {
  return {
    type: ActionTypes.POST_UPDATE_PALLET_DETAILS_FAILURE,
    payload: error,
  };
};
