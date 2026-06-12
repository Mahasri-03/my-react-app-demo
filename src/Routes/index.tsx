import {
  Companies, Broadcast, Tasks, Profile, Setting, Production, TaskDetails, TicketDetails, AddReferenceTicket, CompanyDetails,
  AddReferenceTask, AddTask, AddSubTask, CreateBroadCast, CreateCompany, AddUser, AddTicket, EmployeesList, EmployeesTimeSheet,
  MyPortfolio, Tickets, AdminFeeds, Events, AddEvent, VirtualConference, ScheduleMeeting, VideoConference, PlanningList, AddPlanning,
  AddOrder,
  OrdersList,
  ProductsList,
  AddProduct,
  AddDispatchPlan,
  DispatchList,
  AddPalletDetails,
  ProductionPlaning,
  Planning,
  ProductDetails,
  FGStoreInwardPlan,
  OrderDetails,
  Location,
  Tree,
  DispatchPlan
} from "@Modules"
import { Login, Otp, Landing, Splash } from '@Modules'
import { icons } from '@Assets'
import { Component } from 'react'

export const HOME_PATH = {
  DASHBOARD: "/admin",
  COMPANY: "/company",
  CREATE_COMPANY: "/create-company",
  COMPANY_INFO: "/company-info",
  ADD_USER: "/add-user",
  ISSUE_DETAILS: "/issue-details",
  ADD_REFERENCE_TICKET: '/add-reference-ticket',
  ADD_REFERENCE_TASK: '/add-reference-task',
  ISSUE_TICKET: '/issue-ticket',
  CREATE_BROAD_CAST: '/create-broad-cast',
  ADD_TASK: '/add-task',
  ADD_SUB_TASK: '/add-sub-task',
  TASK_DETAILS: '/task-details',
  TICKET_DETAILS: '/ticket-details',
  ADD_TICKET: './add-ticket',
  EMPLOYEE_TIME_SHEET: './employee-time-sheet'
}

export const ROUTES = {
  'auth-module': {
    login: '/login',
    otp: '/otp',
    splash: '/splash',
    register: '/register',
    landing: '/'
  },
  'task-module': {
    tasks: '/tasks',
    'tasks-details': '/tasks-details',
    'reference-task': '/reference-task',
    'add-task': '/add-task',
    'add-sub-task': '/add-sub-task',
  },
  'ticket-module': {
    tickets: '/tickets',
    'tickets-details': '/tickets-details',
    'add-ticket': '/add-ticket',
    'reference-ticket': '/reference-ticket'
  },
  'user-company-module': {
    companies: '/companies',
    "company-details": '/company-details',
    "add-company": '/add-company',
    "add-user": '/add-user',
    "employee-time-sheet": '/employee-time-sheet',
    profile: '/profile',
    setting: '/setting',
    employee: '/employee-sheet',
    'virtual-conference': '/virtual-conference',
    'video-conference': '/video-conference',
    "scheduled-meeting-list": '/scheduled-meeting-list',
    "schedule-meeting": '/schedule-meeting',
    'my-portfolio': '/my-portfolio',
    'admin-feeds': '/admin-feeds',
    Events: '/events',
    'add-event': '/add-event'
  },
  'message-module': {
    broadcast: '/broadcast',
    'create-broadcast': '/create-broadcast',
  },

  ///////////////////

  'product-module': {
    'product-list': '/product-list',
    'add-product': '/add-product',
    'add-pallet-details': '/add-pallet-details',
    'product-details': '/product-details'
  }
  ,
  'planning-module': {
    planning: '/planning-list',
    'add-planning': '/add-planning',
    productionFloor: '/production-floor',
    productionPlaning: '/production-Planing'
  },

  'production-flow-module': {
    production: '/production',
    'planning': '/planning',
  },
  'orders-module': {
    'orders-list': '/orders-list',
    'add-order': '/add-order',
    'order-details': '/order-details',
    'order-tree': '/order-tree'
  },
  'dispatch-module': {
    'dispatch-list': '/dispatch-list',
    'add-dispatch-plan': '/add-dispatch-plan'
  },
  'fgStore-module': {
    'inward-planning-list': '/inward-planning-list',
    'dispatch-plan': '/dispatch-plan',
    'location': '/location'
  },
}

export const AUTH_ROUTES = [

  {
    key: 1,
    path: ROUTES['auth-module'].landing,
    component: <Landing />
  },
  {
    key: 2,
    path: ROUTES['auth-module'].login,
    component: <Login />
  },
  {
    key: 3,
    path: ROUTES['auth-module'].otp,
    component: <Otp />
  },
  {
    key: 4,
    path: ROUTES['auth-module'].splash,
    component: <Splash />
  },

];


export const HOME_ROUTES = [
  // {
  //   path: ROUTES['task-module'].tasks,
  //   name: "Tasks",
  //   icon: icons.task,
  //   layout: "",
  //   component: <Tasks />
  // },
  // {
  //   path: ROUTES['ticket-module'].tickets,
  //   name: "Tickets",
  //   icon: icons.issue,
  //   layout: "",
  //   component: <Tickets />
  // },
  {
    path: ROUTES['user-company-module'].companies,
    name: "Clients",
    icon: icons.company,
    layout: "",
    component: <Companies />
  },
  {
    collapse: true,
    state: "dashboardsCollapse",
    name: "Planning",
    icon: icons.company,
    views: [
      {
        path: ROUTES['planning-module'].productionPlaning,
        name: "Production",
        miniName: "EP",
        component: <ProductionPlaning />,
        layout: '',
      },
      {
        path: ROUTES['user-company-module']['my-portfolio'],
        name: "Dispatch",
        miniName: "TS",
        component: <MyPortfolio />,
        layout: '',
      },
    ],

  },
  {
    collapse: true,
    name: "Production Floor",
    icon: icons.company,
    views: [
      {
        path: ROUTES['production-flow-module']["planning"],
        name: "Planning",
        miniName: "PL",
        component: <Planning />,
        layout: '',
      },
      {
        path: ROUTES['user-company-module']['my-portfolio'],
        name: "Dispatch",
        miniName: "TS",
        // component: <MyPortfolio />,
      },
    ],

  },
  // {
  //   path: ROUTES['message-module'].broadcast,
  //   name: "Feeds",
  //   icon: icons.broadCast,
  //   layout: "",
  //   component: <Broadcast />
  // },
  {
    path: ROUTES['user-company-module'].profile,
    name: "Profile",
    icon: icons.profile,
    layout: "",
    component: <Profile />
  },
  {
    collapse: true,
    state: "FgCollapse",
    name: "FG Store",
    icon: icons.company,
    views: [
      {
        path: ROUTES['fgStore-module']['inward-planning-list'],
        name: "Inward Plan",
        miniName: "IP",
        component: <FGStoreInwardPlan />,
        layout: '',
      },
      {
        path: ROUTES['fgStore-module']['dispatch-plan'],
        name: "Dispatch Schedule",
        miniName: "DP",
        component: <DispatchPlan />,
        layout: '',
      },
      {
        path: ROUTES['fgStore-module']['location'],
        name: "Location",
        miniName: "DP",
        component: <Location />,
        layout: '',
      },
    ],

  },
  {
    path: ROUTES['user-company-module'].setting,
    name: "Settings",
    icon: icons.setting,
    layout: "",
    component: <Setting />
  },

  {
    path: ROUTES['product-module']['product-list'],
    name: "Product",
    icon: icons.setting,
    layout: "",
    component: <ProductsList />
  },
  {
    path: ROUTES['orders-module']['orders-list'],
    name: "Orders",
    icon: icons.setting,
    layout: "",
    component: <OrdersList />
  },
  {
    path: ROUTES['dispatch-module']['dispatch-list'],
    name: "Dispatch",
    icon: icons.setting,
    layout: "",
    component: <DispatchList />
  },
];

export const TASK_ROUTES = [
  {
    key: 1,
    path: ROUTES['task-module']['tasks-details'] + '/:id',
    component: <TaskDetails />
  },
  {
    key: 2,
    path: ROUTES['task-module']['reference-task'],
    component: <AddReferenceTask />
  },

  {
    key: 3,
    path: ROUTES['task-module']['add-task'],
    component: <AddTask />
  },

  {
    key: 4,
    path: ROUTES['task-module']['add-sub-task'],
    component: <AddSubTask />
  },

];

export const TICKET_ROUTES = [
  {
    key: 1,
    path: ROUTES['ticket-module']['tickets-details'] + '/:id',
    component: <TicketDetails />
  },
  {
    key: 2,
    path: ROUTES['ticket-module']['reference-ticket'],
    component: <AddReferenceTicket />
  },
  {
    key: 3,
    path: ROUTES['ticket-module']['add-ticket'],
    component: <AddTicket />
  }


];


export const MESSAGE_ROUTES = [
  {
    key: 1,
    path: ROUTES['message-module']['create-broadcast'],
    component: <CreateBroadCast />
  },
];

export const USER_COMPANY_ROTES = [
  {
    key: 1,
    path: ROUTES['user-company-module']['company-details'],
    component: <CompanyDetails />
  },
  {
    key: 2,
    path: ROUTES['user-company-module']['add-company'],
    component: <CreateCompany />
  },
  {
    key: 3,
    path: ROUTES['user-company-module']['add-user'],
    component: <AddUser />
  },
  {
    key: 4,
    path: ROUTES['user-company-module']['employee-time-sheet'],
    component: <EmployeesTimeSheet />
  },
  {
    key: 5,
    path: ROUTES['user-company-module']['admin-feeds'],
    component: <AdminFeeds />
  },
  {
    key: 6,
    path: ROUTES['user-company-module'].Events,
    component: <Events />
  },
  {
    key: 7,
    path: ROUTES['user-company-module']['add-event'],
    component: <AddEvent />
  },
  {
    key: 8,
    path: ROUTES['user-company-module']['schedule-meeting'],
    component: <ScheduleMeeting />
  },
  {
    key: 9,
    path: ROUTES['user-company-module']['video-conference'],
    component: <VideoConference />
  },
];


export const ADMIN_ROUTES = [

  {
    path: "/profile",
    name: "Profile",
    icon: "bi bi-person-circle text-primary",
    layout: "",
    component: <Profile />
  },
  {
    path: "/tasks",
    name: "Tasks",
    icon: "bi bi-list-task text-primary",
    layout: "",
    component: <Tasks />
  },

  {
    path: "/issues",
    name: "Tickets",
    icon: "bi bi-bell text-primary",
    layout: "",
    component: <Tickets />
  },
  {
    path: "/companies",
    name: "Companies",
    icon: "bi bi-geo-alt text-primary",
    layout: "",
    component: <Companies />
  },
  {
    path: "/broadCast",
    name: "Broadcast",
    icon: "bi bi-megaphone text-primary",
    layout: "",
    component: <Broadcast />
  },

  {
    path: "/settings",
    name: "Settings",
    icon: "bi bi-gear text-primary",
    layout: "",
    component: <Setting />
  }
];


export const PRODUCT_ROUTES = [
  {
    key: 1,
    path: ROUTES['product-module']['product-list'] + '/:id',
    component: <ProductsList />
  },
  {
    key: 2,
    path: ROUTES['product-module']['add-product'],
    component: <AddProduct />
  },
  {
    key: 3,
    path: ROUTES['product-module']['add-pallet-details'],
    component: <AddPalletDetails />
  },
  {
    key: 4,
    path: ROUTES['product-module']['product-details'],
    component: <ProductDetails />
  },
];

export const ORDERS_ROUTES = [
  {
    key: 1,
    path: ROUTES['orders-module']['orders-list'] + '/:id',
    component: <OrdersList />
  },
  {
    key: 2,
    path: ROUTES['orders-module']['add-order'],
    component: <AddOrder />
  },
  {
    key: 3,
    path: ROUTES['orders-module']['order-tree'],
    component: <Tree/>
  },
  {
    key: 3,
    path: ROUTES['orders-module']['order-details'],
    component: <OrderDetails/>
  },
];

export const PLANNING_ROUTES = [
  {
    key: 1,
    path: ROUTES['planning-module']['planning-list'] + '/:id',
    component: <PlanningList />
  },
  {
    key: 2,
    path: ROUTES['planning-module']['add-planning'],
    component: <AddPlanning />
  },
];

export const DISPATCH_ROUTES = [
  {
    key: 1,
    path: ROUTES['dispatch-module']['dispatch-list'] + '/:id',
    component: <DispatchList />
  },
  {
    key: 2,
    path: ROUTES['dispatch-module']['add-dispatch-plan'],
    component: <AddDispatchPlan />
  },
];

// 'planning-module': {
//   planning: '/planning',
//   'add-Planning': '/add-planning',
//   productionFloor:'/production-floor'
// },
export * from "./RequireAuth";
export * from "./RequireHome";
