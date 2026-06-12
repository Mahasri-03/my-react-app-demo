import * as ActionTypes from '../ActionTypes';
import { ProductStateProps } from '../../Interface';
import { log } from 'console';

const initialState: ProductStateProps = {
  product: undefined,
  productionDetails: undefined,
  productNumOfPages: undefined,
  productCurrentPages: undefined,
  planningList: undefined,
  shiftsPerDay: undefined,
  shiftsPerDayNumOfPages: undefined,
  shiftsPerDayCurrentPages: undefined,
  createProductionDetails: undefined,
  productsDataList: [],
  selectedProductItem: undefined,
  selectedOrderDetails: undefined,
  storedLocationData: undefined,
  shiftWorkOrderData: undefined,
  posListData: [],
  posNumOfPages: undefined,
  posCurrentPages: undefined,
  poDetails: undefined,
  productItemDetail: [],
  shiftDispatchWorkOrdersList: [],
  shiftDispatchWorkOrdersNumOfPages: undefined,
  shiftDispatchWorkOrdersCurrentPages: undefined,
  selectedDispatchPlanItem: undefined,
  shiftWorkOrderDetails: undefined,
  poItem: undefined,
  treeData: undefined,
  prodWorkOrderPalletList: [],
  selectedDispatchDate:undefined,
};

const ProductReducer = (
  state: ProductStateProps = initialState,
  action: any,
) => {
  switch (action.type) {


    //post production details

    case ActionTypes.POST_PRODUCTION_FLOOR:
      state = {
        ...state,
        createProductionDetails: undefined,
      };
      break;
    case ActionTypes.POST_PRODUCTION_FLOOR_SUCCESS:
      state = {
        ...state,
      };
      break;
    case ActionTypes.POST_PRODUCTION_FLOOR_FAILURE:
      state = { ...state, createProductionDetails: action.payload };
      break;

    //get production details

    case ActionTypes.FETCH_PRODUCTION_FLOORS:
      state = {
        ...state,
        productionDetails: undefined,
      };
      break;
    case ActionTypes.FETCH_PRODUCTION_FLOORS_SUCCESS:
      state = {
        ...state,
        productionDetails: action.payload.details,
      };
      break;
    case ActionTypes.FETCH_PRODUCTION_FLOORS_FAILURE:
      state = { ...state, productionDetails: action.payload };
      break;


    //addPlanning

    case ActionTypes.POST_ADD_PLANNING:
      state = { ...state };
      break;
    case ActionTypes.POST_ADD_PLANNING_SUCCESS:
      state = { ...state };
      break;
    case ActionTypes.POST_ADD_PLANNING_FAILURE:
      state = { ...state };
      break;

    //getPlanning

    case ActionTypes.FETCH_GET_PLANNING:
      state = { ...state };
      break;
    case ActionTypes.FETCH_GET_PLANNING_SUCCESS:
      state = { ...state, planningList: action.payload };
      break;
    case ActionTypes.FETCH_GET_PLANNING_FAILURE:
      state = { ...state };
      break;

    //addShiftPerDay

    case ActionTypes.POST_ADD_SHIFT_PER_DAY:
      state = { ...state };
      break;
    case ActionTypes.POST_ADD_SHIFT_PER_DAY_SUCCESS:
      state = { ...state };
      break;
    case ActionTypes.POST_ADD_SHIFT_PER_DAY_FAILURE:
      state = { ...state };
      break;

    //getShiftsPerDay

    case ActionTypes.FETCH_GET_SHIFTS_PER_DAY:
      state = {
        ...state, shiftsPerDay: undefined,
      };
      break;
    case ActionTypes.FETCH_GET_SHIFTS_PER_DAY_SUCCESS:
      state = {
        ...state,
        shiftsPerDay: action.payload
      };
      break;
    case ActionTypes.FETCH_GET_SHIFTS_PER_DAY_FAILURE:
      state = { ...state, };
      break;


    /**
* Add product
*/

    case ActionTypes.POST_ADD_PRODUCT:
      state = { ...state };
      break;
    case ActionTypes.POST_ADD_PRODUCT_SUCCESS:
      state = { ...state };
      break;
    case ActionTypes.POST_ADD_PRODUCT_FAILURE:
      state = { ...state };
      break;

    /**
         * Get product
         */

    case ActionTypes.GET_PRODUCTS:
      state = {
        ...state,
        productsDataList: undefined,
        productNumOfPages: 0,
        productCurrentPages: 1,
      };
      break;
    case ActionTypes.GET_PRODUCTS_SUCCESS:
      console.log("action.payload=>", action.payload);

      state = {
        ...state,
        productsDataList: action.payload.details.data,
        productNumOfPages: action.payload?.details.num_pages,
        productCurrentPages:
          action.payload?.details.next_page === -1
            ? action?.payload?.details.num_pages
            : action?.payload?.details.next_page - 1,
      };
      break;
    case ActionTypes.GET_PRODUCTS_FAILURE:
      state = { ...state, productsDataList: [] };
      break;

    /**
     * setting selected product item
     */

    case ActionTypes.SELECTED_PRODUCT_ITEM:
      state = { ...state, selectedProductItem: action.payload };
      break;

    /**
     * Add po
     */

    case ActionTypes.POST_ADD_PO:
      state = { ...state };
      break;
    case ActionTypes.POST_ADD_PO_SUCCESS:
      state = { ...state };
      break;
    case ActionTypes.POST_ADD_PO_FAILURE:
      state = { ...state };
      break;

    /**
    * get pos
    */

    case ActionTypes.GET_POS:
      state = {
        ...state,
        posListData: undefined,
        posNumOfPages: 0,
        posCurrentPages: 1,
      };
      break;
    case ActionTypes.GET_POS_SUCCESS:
      console.log("action.payload ", action.payload);

      state = {
        ...state,
        posListData: action.payload.details.data,
        posNumOfPages: action.payload?.details.num_pages,
        posCurrentPages:
          action.payload?.details.next_page === -1
            ? action?.payload?.details.num_pages
            : action?.payload?.details.next_page - 1,
      };
      break;
    case ActionTypes.GET_POS_FAILURE:
      state = { ...state, posListData: [] };
      break;

    /**
<<<<<<< HEAD
=======
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> f1785d8dbbcaf12649bcd553bff8210104c64817
>>>>>>> 3b0e259cf77962293b148e377d1b5903bb07718f
    * add production plan
    */

    case ActionTypes.POST_ADD_PRODUCTION_PLAN:
      state = { ...state };
      break;
    case ActionTypes.POST_ADD_PRODUCTION_PLAN_SUCCESS:
      state = { ...state, posListData: action.payload };
      break;
    case ActionTypes.POST_ADD_PRODUCTION_PLAN_FAILURE:
      state = { ...state };
      break;

    /**
<<<<<<< HEAD
=======
<<<<<<< HEAD
=======
>>>>>>> 50491b8d59c6e019dbe68651dcf273b04f2f78c3
=======
>>>>>>> f1785d8dbbcaf12649bcd553bff8210104c64817
>>>>>>> 3b0e259cf77962293b148e377d1b5903bb07718f
  * get po details
  */

    case ActionTypes.GET_PO_DETAILS:
      state = { ...state };
      break;
    case ActionTypes.GET_PO_DETAILS_SUCCESS:
      state = { ...state, poDetails: action.payload };
      break;
    case ActionTypes.GET_PO_DETAILS_FAILURE:
      state = { ...state };
      break;


    /**
  * setting selected order item
  */

    case ActionTypes.SELECTED_ORDER_DETAILS:
      console.log("action.payload====> ", action.payload);
      state = { ...state, selectedOrderDetails: action.payload };
      break;



    /**
     * Dispatch - add dispatch plan
     */

    case ActionTypes.POST_ADD_DISPATCH_PLAN:
      state = { ...state };
      break;
    case ActionTypes.POST_ADD_DISPATCH_PLAN_SUCCESS:
      state = { ...state };
      break;
    case ActionTypes.POST_ADD_DISPATCH_PLAN_FAILURE:
      state = { ...state };
      break;

    /**
 * Dispatch - get shift dispatch work orders
 */

    case ActionTypes.GET_SHIFT_DISPATCH_WORK_ORDERS:
      state = {
        ...state,
        shiftDispatchWorkOrdersList: undefined,
        shiftDispatchWorkOrdersNumOfPages: 0,
        shiftDispatchWorkOrdersCurrentPages: 1,
      };
      break;
    case ActionTypes.GET_SHIFT_DISPATCH_WORK_ORDERS_SUCCESS:
      console.log("action.payload==>", action.payload);

      state = {
        ...state,
        shiftDispatchWorkOrdersList: action.payload.details,
        shiftDispatchWorkOrdersNumOfPages: action.payload?.details.num_pages,
        shiftDispatchWorkOrdersCurrentPages:
          action.payload?.details.next_page === -1
            ? action?.payload?.details.num_pages
            : action?.payload?.details.next_page - 1,
      };
      break;
    case ActionTypes.GET_SHIFT_DISPATCH_WORK_ORDERS_FAILURE:
      state = { ...state, shiftDispatchWorkOrdersList: [] };
      break;

    /**
  * Dispatch - selected dispatch plan item
  */

    case ActionTypes.SELECTED_DISPATCH_PLAN_ITEM:
      state = { ...state, selectedDispatchPlanItem: action.payload };
      break;

    /**
* add store location
*/

    case ActionTypes.POST_STORE_LOCATION:
      state = { ...state };
      break;
    case ActionTypes.POST_STORE_LOCATION_SUCCESS:
      state = { ...state };
      break;
    case ActionTypes.POST_STORE_LOCATION_FAILURE:
      state = { ...state };
      break;


    /**
* get store location
*/

    case ActionTypes.FETCH_STORE_LOCATION:
      state = { ...state };
      break;
    case ActionTypes.FETCH_STORE_LOCATION_SUCCESS:
      state = { ...state, storedLocationData: action.payload };
      break;
    case ActionTypes.FETCH_STORE_LOCATION_FAILURE:
      state = { ...state };
      break;


    /**
* get shift work order
*/

    case ActionTypes.FETCH_SHIFT_WORK_ORDERS:
      state = { ...state };
      break;
    case ActionTypes.FETCH_SHIFT_WORK_ORDERS_SUCCESS:
      state = { ...state, shiftWorkOrderData: action.payload };
      break;
    case ActionTypes.FETCH_SHIFT_WORK_ORDERS_FAILURE:
      state = { ...state };
      break;

    // get product item detail

    case ActionTypes.GET_PRODUCT_ITEM_DETAIL:
      // console.log("actionnnn====>", action.payload)
      state = { ...state, productItemDetail: action.payload };
      break;

    /**
*  selected shift Work order details
*/

    case ActionTypes.SELECTED_SHIFT_WORK_ORDER_DETAILS:
      // console.log('cameSELECTED_SHIFT_WORK_ORDER_DETAILS');

      state = { ...state, shiftWorkOrderDetails: action.payload };
      break;



    /**
* add fg out
*/

    case ActionTypes.POST_FG_OUT:
      state = { ...state };
      break;
    case ActionTypes.POST_FG_OUT_SUCCESS:
      state = { ...state, };
      break;
    case ActionTypes.POST_FG_OUT_FAILURE:
      state = { ...state };
      break;


    /**
* getProductionWorkOrderPallets api
*/

    case ActionTypes.FETCH_PRODUCTION_WORK_ORDER_PALLETS:
      state = { ...state };
      break;
    case ActionTypes.FETCH_PRODUCTION_WORK_ORDER_PALLETS_SUCCESS:
      state = { ...state, prodWorkOrderPalletList: action.payload };
      break;
    case ActionTypes.FETCH_PRODUCTION_WORK_ORDER_PALLETS_FAILURE:


    /**
* get po items
*/

    case ActionTypes.FETCH_PO_ITEM:
      state = { ...state };
      break;
    case ActionTypes.FETCH_PO_ITEM_SUCCESS:
      state = {
        ...state, poItem: action.payload
      }
      break;
    case ActionTypes.FETCH_PO_ITEM_FAILURE:
      state = { ...state };
      break;
      
    /**
* update pallet details
*/

    case ActionTypes.POST_UPDATE_PALLET_DETAILS:
      state = { ...state };
      break;
    case ActionTypes.POST_UPDATE_PALLET_DETAILS_SUCCESS:
      state = {
        ...state
      }
      break;
    case ActionTypes.POST_UPDATE_PALLET_DETAILS_FAILURE:
      state = { ...state };
      break;

    /**
     * setting selected dispatch date
     */

    case ActionTypes.SELECTED_DISPATCH_DATE:
      console.log("aaaaaaaaaaaaaaaaa", action.payload );
      
      state = { ...state, selectedDispatchDate: action.payload };
      break;




    // GET_PRODUCTION_PLANS

    case ActionTypes.GET_PRODUCTION_PLANS:
      state = { ...state };
      break;
    case ActionTypes.GET_PRODUCTION_PLANS_SUCCESS:
      state = {
        ...state, poItem: action.payload
      }
      break;
    case ActionTypes.GET_PRODUCTION_PLANS_FAILURE:
      state = { ...state };
      break;


    case ActionTypes.GET_ORDER_WORK_TREE:
      state = { ...state };
      break;
    case ActionTypes.GET_ORDER_WORK_TREE_SUCCESS:
      state = {
        ...state, treeData: action.payload
      }
      break;
    case ActionTypes.GET_ORDER_WORK_TREE_FAILURE:
      state = { ...state };
      break;

    default:
      state = state;
      break;
  }
  return state;
};

export { ProductReducer };
