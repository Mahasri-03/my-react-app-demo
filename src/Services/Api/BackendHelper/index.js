import { post } from '../ApiHelper';
import * as URL from '../UrlHelper'

export const getAssociatedCompaniesApi = payload =>
  post(URL.GET_ASSOCIATED_COMPANIES, payload, {});
export const getAssociatedCompaniesLApi = payload =>
  post(URL.GET_ASSOCIATED_COMPANIES_L, payload, {});

export const getDashboardApi = payload => post(URL.URL_GET_DASHBOARD, payload, {});
export const raiseNewTicketApi = payload => post(URL.RAISE_NEW_TICKET, payload, {});

export const getTicketsApi = payload => post(URL.GET_TICKETS, payload, {});
export const getTicketEventsApi = payload =>
  post(URL.GET_TICKET_EVENTS, payload, {});
export const getTicketTagsApi = payload => post(URL.GET_TICKET_TAGS, payload, {});
export const addTicketEventApi = payload => post(URL.ADD_TICKET_EVENT, payload, {});

export const validateUserApi = payload => post(URL.VALIDATE_USER, payload, {});
export const validateRegisterUserApi = payload =>
  post(URL.VALIDATE_REGISTER_USER, payload, {});
export const otpRegisterApi = payload => post(URL.OTP_REGISTER, payload, {});
export const otpLoginApi = payload => post(URL.OTP_LOGIN, payload, {});
export const getBusinessPlacesApi = payload =>
  post(URL.GET_BUSINESS_PLACES, payload, {});
export const validateUserBusinessApi = payload =>
  post(URL.VALIDATE_USER_BUSINESS, payload, {});
export const registerAdminApi = payload => post(URL.REGISTER_ADMIN, payload, {});
export const getBrandSectorsApi = payload => post(URL.BRAND_SECTORS, payload, {});
export const getBusinessPlaceDetailsApi = payload =>
  post(URL.BUSINESS_PLACES_DETAILS, payload, {});
export const registerCompanyApi = payload =>
  post(URL.REGISTER_COMPANY, payload, {});
export const SectorServiceTypesApi = payload =>
  post(URL.SECTOR_SERVICE_TYPES, payload, {});
export const getEmployeesApi = payload =>
  post(URL.GET_EMPLOYEES, payload, {})

export const addEmployeeApi = payload =>
  post(URL.ADD_EMPLOYEE, payload, {})
export const getReferenceTicketsApi = payload =>
  post(URL.GET_REFERENCE_TICKETS, payload, {})

export const addBroadCastMessagesApi = payload =>
  post(URL.ADD_BROADCAST_MESSAGES, payload, {})
export const getBroadCastMessagesApi = payload =>
  post(URL.GET_BROADCAST_MESSAGES, payload, {})

export const addTaskApi = payload => post(URL.FETCH_ADD_TASK, payload, {})

export const getTaskApi = (payload) => post(URL.URL_GET_TASKS, payload, {})
export const getSubTaskApi = (payload) => post(URL.FETCH_SUB_TASKS, payload, {})
export const getTaskUsersApi = (payload) => post(URL.FETCH_TASK_USERS, payload, {})

export const getTaskEventsApi = (payload) => post(URL.FETCH_TASK_EVENTS, payload, {})

export const addTaskEventApi = (payload) => post(URL.URL_ADD_TASK_EVENTS, payload, {})


/**
 * setting
 */
export const postAddDepartmentApi = (payload) => post(URL.POST_ADD_DEPARTMENT, payload, {})
export const postAddDesignationApi = (payload) => post(URL.POST_ADD_DESIGNATION, payload, {})
export const fetchDesignationDataApi = (payload) => post(URL.FETCH_DESIGNATION, payload, {})
export const fetchDepartmentDataApi = (payload) => post(URL.FETCH_DEPARTMENT, payload, {})

export const getBrandSectorApi = (payload) => post(URL.GET_BRAND_SECTOR, payload, {})
export const addBrandSectorApi = (payload) => post(URL.ADD_BRAND_SECTOR, payload, {})
export const getTicketTagApi = (payload) => post(URL.GET_TICKET_TAG, payload, {})
export const addTicketTagApi = (payload) => post(URL.ADD_TICKET_TAG, payload, {})
export const getReferenceTasksApi = (payload) => post(URL.GET_REFERENCE_TASKS, payload, {})
export const getTicketUsersApi = (payload) => post(URL.GET_TICKET_USERS, payload, {})
export const getTaskGroupApi = (payload) => post(URL.GET_TASK_GROUP, payload, {})
export const addTaskGroupApi = (payload) => post(URL.ADD_TASK_GROUP, payload, {})
export const updateEmployeeProfilePhotoApi = (payload) => post(URL.UPDATE_EMPLOYEE_PROFILE_PHOTO, payload, {})
export const getTaskEventHistoryApi = (payload) => post(URL.URL_GET_TASK_EVENT_HISTORY, payload, {})
export const getTaskGroupLApi = (payload) => post(URL.URL_GET_TASK_GROUP_L, payload, {})
export const getTaskSubGroupApi = (payload) => post(URL.GET_TASK_SUB_GROUP, payload, {})
export const getTicketEventHistoryApi = (payload) => post(URL.URL_GET_TICKET_EVENT_HISTORY, payload, {})


/* PUSH NOTIFICATION */

export const addPushNotificationApi = payload => post(URL.ADD_PUSH_NOTIFICATION, payload, {});

/* GET TASK DETAILS */

export const getTaskDetailsApi = (payload) => post(URL.FETCH_TASK_DETAILS, payload, {})
export const getSubTaskGroupsApi = (payload) => post(URL.URL_SUB_TASK_GROUPS, payload, {})
export const getEmployeeslApi = (payload) => post(URL.GET_EMPLOYEESL, payload, {})

export const addEmployeeTimeLineApi = (payload) => post(URL.ADD_EMPLOYEE_TIMELINE, payload, {})
export const getEmployeeTimeLineApi = (payload) => post(URL.GET_EMPLOYEE_TIMELINE, payload, {})
export const getAssignedTaskApi = (payload) => post(URL.GET_ASSIGNED_TASK, payload, {})

/* GET TICKET DETAILS */

export const getTicketDetailsApi = (payload) => post(URL.URL_FETCH_TICKET_DETAILS, payload, {})

/* Events */


export const getEventsApi = (payload) => post(URL.URL_GET_EVENTS, payload, {})
export const addEventApi = (payload) => post(URL.URL_ADD_EVENTS, payload, {})

/**
 * POST VIDEO CONFERENCE
 */

export const postVideoConferenceApi = (payload) => post(URL.POSE_VIDEO_CONFERENCE, payload, {})

/* GET VIDEO CONFERENCE LIST */

export const getVideoConferenceListApi = (payload) => post(URL.GET_VIDEO_CONFERENCE_LIST, payload, {})

/* GET TOKEN BY USER */

export const getTokenByUserApi = (payload) => post(URL.GET_TOKEN_BY_USER, payload, {})



/**
 *  IERPA - FG Backend helper
 */


export const postAddPlanningApi = (payload) => post(URL.POST_ADD_PLANNING, payload, {})
export const fetchGetPlanningApi = (payload) => post(URL.FETCH_GET_PLANNING, payload, {})

export const postAddProductionPlanApi = (payload) => post(URL.POST_ADD_PRODUCTION_PLAN, payload, {})

export const postAddShiftPerDayApi = (payload) => post(URL.POST_ADD_SHIFT_PER_DAY, payload, {})
export const fetchGetShiftsPerDayApi = (payload) => post(URL.FETCH_GET_SHIFTS_PER_DAY, payload, {})


// product/addShiftPerDay
/*
 * IERPA
 */
export const postAddProductApi = (payload) => post(URL.POST_ADD_PRODUCT_URL, payload, {})
export const getProductsApi = (payload) => post(URL.GET_PRODUCTS_URL, payload, {})
export const postAddPoApi = (payload) => post(URL.POST_ADD_PO_URL, payload, {})
export const getPosApi = (payload) => post(URL.GET_POS_URL, payload, {})
export const changeEmployeeRightsApi = (payload) => post(URL.CHANGE_EMPLOYEE_STATUS_URL, payload, {})


/**
 * post product creation 
 */

export const postProductionFloorApi = (payload) => post(URL.POST_PRODUCTION_FLOOR, payload, {})

//get production details

export const getProductionFloorsApi = (payload) => post(URL.GET_PRODUCTION_FLOORS, payload, {})

/**
 * get po details
 */

export const getPoDetailsApi = (payload) => post(URL.GET_PO_DETAILS, payload, {})

/**
 * Dispatch
 */
export const postAddDispatchPlanApi = (payload) => post(URL.POST_ADD_DISPATCH_PLAN_URL, payload, {})
export const fetchShiftDispatchWorkOrdersApi = (payload) => post(URL.GET_SHIFT_DISPATCH_WORK_ORDERS_URL, payload, {})



//  * add store location
//  */

export const postStoreLocationApi = (payload) => post(URL.POST_STORE_LOCATION, payload, {})

/**
 * get store location 
 */

export const fetchStoreLocationApi = (payload) => post(URL.FETCH_STORE_LOCATION, payload, {})

/**
 * get shift work order POST_FG_OUT
 */

export const fetchShiftWorkOrdersApi = (payload) => post(URL.FETCH_SHIFT_WORK_ORDERS, payload, {})


/**
 * add fg out 
 */

export const postFgOutApi = (payload) => post(URL.POST_FG_OUT, payload, {})

/**
 * get production work order pallets
 */

export const fetchProductionWorkOrderPalletsApi = (payload) => post(URL.FETCH_PRODUCTION_WORK_ORDER_PALLETS, payload, {})

//  * get po items
//  */

export const fetchPoItemApi = (payload) => post(URL.FETCH_PO_ITEM, payload, {})

//  * update pallet details GET_STORE_LOCATIONS
//  */

export const postUpdatePalletDetailsApi = (payload) => post(URL.POST_UPDATE_PALLET_DETAILS, payload, {})


//  * get store location


export const getStoreLocationApi = (payload) => post(URL.GET_STORE_LOCATIONS, payload, {})


export const fetchProductionPlansApi = (payload) => post(URL.FETCH_PRODUCTIONS_PLANS, payload, {})


export const fetchOrderWorkTreeApi = (payload) => post(URL.FETCH_ORDER_WORK_TREE, payload, {})









