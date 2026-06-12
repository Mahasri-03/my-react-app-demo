export interface ProductStateProps {
   product: any;
   planningList: any;
   productNumOfPages?: number;
   productCurrentPages?: number;
   shiftsPerDay: any;
   shiftsPerDayNumOfPages: any;
   shiftsPerDayCurrentPages: any;
   createProductionDetails: any;
   productionDetails: any;
   productsDataList?: any;
   selectedProductItem?: any;
   posListData?: any;
 
   shiftWorkOrderDetails: any;
   posNumOfPages?:number;
   posCurrentPages?:number;
   poDetails?:any;
   shiftDispatchWorkOrdersList?:any;
   shiftDispatchWorkOrdersNumOfPages?:number;
   shiftDispatchWorkOrdersCurrentPages?:number;
   selectedDispatchPlanItem?:any
   selectedOrderDetails:any;
   storedLocationData:any;
   shiftWorkOrderData:any;
   productItemDetail: any;
   prodWorkOrderPalletList?: any;
   poItem:any
   treeData:any,
   selectedDispatchDate?:any
  }
