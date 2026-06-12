/**
 * sample api
 */


const COMPANY = '/company/';
const TICKET = '/ticket/';
const AUTH = '/authentication/';
const EMPLOYEE = '/employee/'
const TASK = '/task/'
const AUTHENTICATION = '/authentication/'
const PRODUCT = '/product/'


export const GET_ASSOCIATED_COMPANIES = COMPANY + 'getAssociatedCompanies';
export const GET_ASSOCIATED_COMPANIES_L = COMPANY + 'getAssociatedCompaniesl';
export const URL_GET_DASHBOARD = AUTH + 'dashboard';

export const RAISE_NEW_TICKET = TICKET + 'raiseNewTicket';
export const GET_TICKETS = TICKET + 'getTickets';
export const GET_TICKET_TAGS = TICKET + 'getTicketTags';
export const ADD_TICKET_EVENT = TICKET + 'addTicketEvent';
export const GET_TICKET_EVENTS = TICKET + 'getTicketEvents';
export const GET_REFERENCE_TICKETS = TICKET + 'getReferenceTickets';
export const ADD_BROADCAST_MESSAGES = TICKET + 'addBroadcastMessages';
export const GET_BROADCAST_MESSAGES = TICKET + 'getBroadcastMessages';


export const VALIDATE_USER = AUTH + 'validateUser';
export const VALIDATE_REGISTER_USER = AUTH + 'validateRegistrationUser';
export const OTP_REGISTER = AUTH + 'otpRegister';
export const OTP_LOGIN = AUTH + 'otpLogin';
export const GET_BUSINESS_PLACES = AUTH + 'getBusinessPlaces';
export const VALIDATE_USER_BUSINESS = AUTH + 'validateUserBusiness';
export const BUSINESS_PLACES_DETAILS = AUTH + 'getBusinessPlaceDetails';
export const REGISTER_COMPANY = AUTH + 'registerCompany';
export const REGISTER_ADMIN = AUTH + 'registerAdmin';
export const GET_EMPLOYEES = EMPLOYEE + 'getEmployees';
export const ADD_EMPLOYEE = EMPLOYEE + 'addEmployee';
export const GET_EMPLOYEESL = EMPLOYEE + 'getEmployeesl';
export const URL_GET_TASKS = TASK + 'getTasks';
export const FETCH_TASK_USERS = TASK + 'getTaskUsers';
export const FETCH_TASK_EVENTS = TASK + 'getTaskEvents';
export const GET_TICKET_USERS = TICKET + 'getTicketUsers';
export const URL_ADD_TASK_EVENTS = TASK + 'addTaskEvent'

/**
 *  Company
 */

export const BRAND_SECTORS = COMPANY + 'getBrandSectors';
export const UPDATE_EMPLOYEE_PROFILE_PHOTO = EMPLOYEE + 'updateEmployeeProfilePhoto';


/**
 * SETTING
 */
export const POST_ADD_DEPARTMENT = COMPANY + 'addDepartment';
export const POST_ADD_DESIGNATION = EMPLOYEE + 'addDesignation';
export const FETCH_DESIGNATION = EMPLOYEE + 'getDesignations';
export const FETCH_DEPARTMENT = COMPANY + 'getDepartments';

export const GET_BRAND_SECTOR = COMPANY + 'getBrandSectors';
export const ADD_BRAND_SECTOR = COMPANY + 'addBrandSectors';
export const GET_TICKET_TAG = TICKET + 'getTicketTags';
export const ADD_TICKET_TAG = TICKET + 'addTicketTags';

/**
 *  Service
 */
const SERVICE = '/service/';

export const SECTOR_SERVICE_TYPES = SERVICE + 'getSectorServiceTypes';


/* ADD TASK */

export const FETCH_ADD_TASK = TASK + 'raiseNewTask'
export const GET_ASSIGNED_TASK = TASK + 'getAssingedTask'

/* GET SUB TASK */

export const GET_REFERENCE_TASKS = TASK + 'getReferenceTasks'
export const FETCH_SUB_TASKS = TASK + 'getSubTasks'
export const ADD_TASK_GROUP = TASK + 'addTaskGroup'
export const GET_TASK_GROUP = TASK + 'getTaskGroup'
export const URL_GET_TASK_GROUP_L = TASK + 'getTaskGroupl'

/* GET TASK HISTORY */

export const URL_GET_TASK_EVENT_HISTORY = TASK + 'getTaskHistory'

export const GET_TASK_SUB_GROUP = TASK + 'getTaskSubGroup'

export const ADD_PUSH_NOTIFICATION = AUTHENTICATION + 'webAppConfig'

/* GET TICKET  HISTORY */

export const URL_GET_TICKET_EVENT_HISTORY = TICKET + 'getTicketHistory'
/* GET TASK DETAILS */

export const FETCH_TASK_DETAILS = TASK + 'getTaskDetails';
export const URL_SUB_TASK_GROUPS = TASK + 'getTaskSubGroupl';

export const ADD_EMPLOYEE_TIMELINE = TASK + 'addEmployeeTimeline';
export const GET_EMPLOYEE_TIMELINE = TASK + 'getEmployeeTimeline';

/* GET TICKET DETAILS */

export const URL_FETCH_TICKET_DETAILS = TICKET + 'getTicketDetails';

/* Events */

export const URL_GET_EVENTS = TASK + 'getEmployeeEvents'
export const URL_ADD_EVENTS = TASK + 'addEmployeeEvent'
/*POST VIDEO CONFERENCE */

export const POSE_VIDEO_CONFERENCE = TASK + 'addVideoConference';

/*GET VIDEO CONFERENCE LIST */

export const GET_VIDEO_CONFERENCE_LIST = TASK + 'getVideoConferenceList';

/*GET AUTH TOKEN FOR VIDEO CONFERENCE */

export const GET_TOKEN_BY_USER = TASK + 'getTokenByUser';




/**
 * IERPA-FG url helpers Planning
 */

export const POST_ADD_PLANNING = PRODUCT + 'addPlanning';
export const FETCH_GET_PLANNING = PRODUCT + 'getPlanning';

export const POST_ADD_PRODUCTION_PLAN = PRODUCT + 'addProductionPlan';

export const POST_ADD_SHIFT_PER_DAY = PRODUCT + 'addShiftPerDay';
export const FETCH_GET_SHIFTS_PER_DAY = PRODUCT + 'getShiftsPerDay';

/*
 * IERPA
 */

export const POST_ADD_PRODUCT_URL = PRODUCT + 'addProduct';

export const GET_PRODUCTS_URL = PRODUCT + 'getProducts';

export const POST_ADD_PO_URL = PRODUCT + 'addPo'

export const GET_POS_URL = PRODUCT + 'getPos'

export const CHANGE_EMPLOYEE_STATUS_URL = EMPLOYEE + 'changeEmployeeRights'

/**
 * production floor
 */

export const POST_PRODUCTION_FLOOR = PRODUCT + 'addProductionFloor';

export const GET_PRODUCTION_FLOORS = PRODUCT + 'getProductionFloors';

/**
 * get po details
 */

export const GET_PO_DETAILS = PRODUCT + 'getPoDetails';


/**
 * Dispatch
 */

export const POST_ADD_DISPATCH_PLAN_URL = PRODUCT + 'addDispatchPlan'
export const GET_SHIFT_DISPATCH_WORK_ORDERS_URL = PRODUCT + 'getShiftDispatchWorkOrders'
/**
 * add store location
 */

export const POST_STORE_LOCATION = PRODUCT + 'addStoreLocation';

/**
 * get store location getShiftWorkOrders
 */

export const FETCH_STORE_LOCATION = PRODUCT + 'getStoreLocations';

/**
 * get shift work order
 */

export const FETCH_SHIFT_WORK_ORDERS = PRODUCT + 'getShiftWorkOrders';

/**
 * add fg out
 */

export const POST_FG_OUT = PRODUCT + 'addFgOut';

/**
 * get production work order pallet
 */

export const FETCH_PRODUCTION_WORK_ORDER_PALLETS = PRODUCT + 'getProductionWorkOrderPallets'


/**
 * get po items
 */

export const FETCH_PO_ITEM = PRODUCT + 'getPoItem';

/**
 * update pallet details product/getStoreLocations
 */

export const POST_UPDATE_PALLET_DETAILS = PRODUCT + 'updatePalletDetails';


/**
 * update pallet details product/getStoreLocations
 */

export const GET_STORE_LOCATIONS = PRODUCT + 'getStoreLocations';



export const FETCH_PRODUCTIONS_PLANS = PRODUCT + 'getProductionPlans';

// getOrderWorkTree

export const FETCH_ORDER_WORK_TREE = PRODUCT + 'getOrderWorkTree';




