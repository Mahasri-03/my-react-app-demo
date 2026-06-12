import { takeLatest, put, call, takeEvery } from 'redux-saga/effects';
import * as Action from '../Store'
import * as Services from '@Services'


// getTaskGroupL

function* postProductionDetailsSaga(action) {
    try {
        const response = yield call(Services.postProductionFloorApi, action.payload.params);
        if (response.success) {
            yield put(Action.postProductionFloorSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {
            yield put(Action.postProductionFloorFailure(response));
            yield call(action.payload.onError(response));
        }
    } catch (error) {
        yield put(Action.postProductionFloorFailure(error));
        yield call(action.payload.onError(error));
    }
}



function* getProductionDetailsSaga(action) {
    try {
        const response = yield call(Services.getProductionFloorsApi, action.payload.params);
        if (response.success) {
            yield put(Action.fetchProductionFloorsSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {
            yield put(Action.fetchProductionFloorsFailure(response));
            yield call(action.payload.onError(response));
        }
    } catch (error) {
        yield put(Action.fetchProductionFloorsFailure(error));
        yield call(action.payload.onError(error));
    }


}

//addPlanning saga
function* postAddPlanningSaga(action) {
    try {
        // yield put(showLoader());
        const response = yield call(Services.postAddPlanningApi, action.payload.params);
        if (response.success) {
            // yield put(hideLoader());
            yield put(Action.postAddPlanningSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {
            // yield put(hideLoader());
            yield put(Action.postAddPlanningFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {
        // yield put(hideLoader());
        yield put(Action.postAddPlanningFailure(error));
        yield call(action.payload.onError);
    }

}

//getPlanning saga
function* fetchGetPlanningSaga(action) {
    try {
        // yield put(showLoader());
        const response = yield call(Services.fetchGetPlanningApi, action.payload.params);
        if (response.success) {
            // yield put(hideLoader());
            yield put(Action.fetchGetPlanningSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {
            // yield put(hideLoader());
            yield put(Action.fetchGetPlanningFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {
        // yield put(hideLoader());
        yield put(Action.fetchGetPlanningFailure(error));
        yield call(action.payload.onError);
    }

}

//addShiftPerDay saga
function* postAddShiftPerDaySaga(action) {
    try {
        // yield put(showLoader());
        const response = yield call(Services.postAddShiftPerDayApi, action.payload.params);
        if (response.success) {
            // yield put(hideLoader());
            yield put(Action.postAddShiftPerDaySuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {
            // yield put(hideLoader());
            yield put(Action.postAddShiftPerDayFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {
        // yield put(hideLoader());
        yield put(Action.postAddShiftPerDayFailure(error));
        yield call(action.payload.onError);
    }

}

//getShiftsPerDay saga
function* fetchGetShiftsPerDaySaga(action) {
    try {
        // yield put(showLoader());
        const response = yield call(Services.fetchGetShiftsPerDayApi, action.payload.params);
        if (response.success) {
            // yield put(hideLoader());
            yield put(Action.fetchGetShiftsPerDaySuccess(response.details));
            yield call(action.payload.onSuccess(response));
        } else {
            // yield put(hideLoader());
            yield put(Action.fetchGetShiftsPerDayFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {
        // yield put(hideLoader());
        yield put(Action.fetchGetShiftsPerDayFailure(error));
        yield call(action.payload.onError);
    }
}

/**
 * post product
 */


function* postAddProductSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.postAddProductApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.postAddProductSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.postAddProductFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.postAddProductFailure(error));
        yield call(action.payload.onError(error));
    }
}


/**
 * Get products 
 */

function* getProductsSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.getProductsApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.getProductsSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.getProductsFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.getProductsFailure(error));
        yield call(action.payload.onError(error));
    }
}

/**
 * Add po
 */

function* postAddPoSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.postAddPoApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.postAddPoSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.postAddPoFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.postAddPoFailure(error));
        yield call(action.payload.onError(error));
    }
}

/**
 * get pos
 */

function* getPosSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.getPosApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.getPosSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.getPosFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.getPosFailure(error));
        yield call(action.payload.onError(error));
    }
}

// postAddProductionPlanSaga

function* postAddProductionPlanSaga(action) {
    try {
        const response = yield call(Services.postAddProductionPlanApi, action.payload.params);
        if (response.success) {

            yield put(Action.postAddProductionPlanSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.postAddProductionPlanFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.postAddProductionPlanFailure(error));
        yield call(action.payload.onError(error));
    }
}


/**
 * get po details
 */

function* getPoDetailsSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.getPoDetailsApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.getPoDetailsSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.getPoDetailsFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.getPoDetailsFailure(error));
        yield call(action.payload.onError(error));
    }
}

/**
 * Dispatch
 */

function* postAddDispatchPlan(action) {
    console.log('called');
    try {
        const response = yield call(Services.postAddDispatchPlanApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.postAddDispatchPlanSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.postAddDispatchPlanFailure(response.error_message));
            yield call(action.payload.onError(response));

        }
    }
    catch (error) {

        yield put(Action.postAddDispatchPlanFailure(error));
        yield call(action.payload.onError(error));
    }
}


//  * add store location
//  */

function* postStoreLocationSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.postStoreLocationApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.postStoreLocationSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.postStoreLocationFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.postStoreLocationFailure(error));
        yield call(action.payload.onError(error));
    }
}

/**
 * Dispatch - get shift dispatch work orders 
 */

function* getShiftDispatchjWorkOrders(action) {
    console.log('called');
    try {
        const response = yield call(Services.fetchShiftDispatchWorkOrdersApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.getShiftDispatchWorkOrdersSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.getShiftDispatchWorkOrdersFailure(response.error_message));
            yield put(Action.getShiftDispatchWorkOrdersFailure(response));
        }
    }
    catch (error) {

        yield put(Action.getShiftDispatchWorkOrdersFailure(error));
        yield call(action.payload.onError(error));
    }
}

//  * get po details
//  */

function* fetchStoreLocationSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.fetchStoreLocationApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.fetchStoreLocationSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.fetchStoreLocationFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.fetchStoreLocationFailure(error));
        yield call(action.payload.onError(error));
    }
}

/**
 * get shift work order postFgOutApi
 */

function* fetchShiftWorkOrdersSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.fetchShiftWorkOrdersApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.fetchShiftWorkOrdersSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.fetchShiftWorkOrdersFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.fetchShiftWorkOrdersFailure(error));
        yield call(action.payload.onError(error));
    }
}

/**
 * ADD Fg OutApi fetchPoItem
 */

function* postFgOutSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.postFgOutApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.postFgOutSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.postFgOutFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.postFgOutFailure(error));
        yield call(action.payload.onError(error));
    }
}

/**
 * get production work order pallets
 */

function* fetchProductionWorkOrderPalletsSaga(action) {
    try {
        const response = yield call(Services.fetchProductionWorkOrderPalletsApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.fetchProductionWorkOrderPalletsSuccess(response.details));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.fetchProductionWorkOrderPalletsFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    }
    catch (error) {

        yield put(Action.fetchProductionWorkOrderPalletsFailure(error));
        yield call(action.payload.onError(error));
    }
}

/**
 * get po item  getStoreLocationApi
 */

function* fetchPoItemSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.fetchPoItemApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.fetchPoItemSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.fetchPoItemFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    }
    catch (error) {
        yield put(Action.fetchPoItemFailure(error));
        yield call(action.payload.onError(error));
    }
}

/**
 * update pallet details
 */

function* postUpdatePalletDetailsSaga(action) {
    try {
        const response = yield call(Services.postUpdatePalletDetailsApi, action.payload.params);
        if (response.success) {

            yield put(Action.postUpdatePalletDetailsSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.postUpdatePalletDetailsFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    }
    catch (error) {
        yield put(Action.postUpdatePalletDetailsFailure(error));
        yield call(action.payload.onError(error));
    }
}

/**
 *   get Store LocationApi
 */




function* fetchProductionPlansSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.fetchProductionPlansApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.fetchProductionPlansSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.fetchProductionPlansFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.fetchProductionPlansFailure(error));
        yield call(action.payload.onError(error));
    }
}



function* fetchOrderWorkTreeSaga(action) {
    console.log('called');
    try {
        const response = yield call(Services.fetchOrderWorkTreeApi, action.payload.params);
        console.log("responseeeeeesagaa==>", response)
        if (response.success) {

            yield put(Action.fetchOrderWorkTreeSuccess(response));
            yield call(action.payload.onSuccess(response));
        } else {

            yield put(Action.fetchOrderWorkTreeFailure(response.error_message));
            yield call(action.payload.onError(response));
        }
    } catch (error) {

        yield put(Action.fetchOrderWorkTreeFailure(error));
        yield call(action.payload.onError(error));
    }
}


function* ProductSaga() {
    yield takeLatest(Action.POST_PRODUCTION_FLOOR, postProductionDetailsSaga)
    yield takeLatest(Action.FETCH_PRODUCTION_FLOORS, getProductionDetailsSaga)
    yield takeLatest(Action.POST_ADD_PLANNING, postAddPlanningSaga);
    yield takeLatest(Action.FETCH_GET_PLANNING, fetchGetPlanningSaga);
    yield takeLatest(Action.POST_ADD_SHIFT_PER_DAY, postAddShiftPerDaySaga);
    yield takeLatest(Action.FETCH_GET_SHIFTS_PER_DAY, fetchGetShiftsPerDaySaga);
    yield takeLatest(Action.POST_ADD_PRODUCT, postAddProductSaga);
    yield takeLatest(Action.GET_PRODUCTS, getProductsSaga);
    yield takeLatest(Action.POST_ADD_PO, postAddPoSaga);
    yield takeLatest(Action.GET_POS, getPosSaga);
    yield takeLatest(Action.GET_PO_DETAILS, getPoDetailsSaga);

    yield takeLatest(Action.POST_ADD_DISPATCH_PLAN, postAddDispatchPlan);
    yield takeLatest(Action.GET_SHIFT_DISPATCH_WORK_ORDERS, getShiftDispatchjWorkOrders);


    yield takeLatest(Action.POST_STORE_LOCATION, postStoreLocationSaga);
    yield takeLatest(Action.FETCH_STORE_LOCATION, fetchStoreLocationSaga);
    yield takeLatest(Action.FETCH_SHIFT_WORK_ORDERS, fetchShiftWorkOrdersSaga);
    yield takeLatest(Action.POST_ADD_PRODUCTION_PLAN, postAddProductionPlanSaga);
    yield takeLatest(Action.POST_FG_OUT, postFgOutSaga);
    yield takeLatest(Action.FETCH_PRODUCTION_WORK_ORDER_PALLETS, fetchProductionWorkOrderPalletsSaga);

    yield takeLatest(Action.FETCH_PO_ITEM, fetchPoItemSaga);
    yield takeLatest(Action.GET_PRODUCTION_PLANS, fetchProductionPlansSaga);
    yield takeLatest(Action.GET_ORDER_WORK_TREE, fetchOrderWorkTreeSaga);
    yield takeLatest(Action.POST_UPDATE_PALLET_DETAILS, postUpdatePalletDetailsSaga);


}

export default ProductSaga;
