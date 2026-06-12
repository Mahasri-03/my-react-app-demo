import React, { useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from "react-redux";
import { ROUTES } from '@Routes'
import { Sidebar } from '@Components'
import { icons } from '@Assets'
import { FCM_TOKEN, getDeviceInfo } from '@Utils'
import { addPushNotification } from '@Redux'
import { DispatchPlan, PushNotification } from "@Modules";
import {
    Companies, Profile, Setting,
    MyPortfolio,
    OrdersList,
    ProductsList,
    ProductionPlaning,
    Planning,
    FGStoreInwardPlan,
    DispatchList,
    Location
} from '@Modules'


type RequireAuthProps = {
    children: React.ReactNode;
}

export const RequireAuth = ({ children }: RequireAuthProps) => {
    const dispatch = useDispatch()

    const { dashboardDetails } = useSelector((state: any) => state.UserCompanyReducer);

    const { is_fg_admin, is_plan_admin, is_store_admin, is_pf_admin } = dashboardDetails?.permission_details?.admin_rights || {}


    const HOME_ROUTES = [

        // {
        //     path: ROUTES['dispatch-module']['dispatch-list'],
        //     name: "Dispatch",
        //     icon: icons.setting,
        //     layout: "",
        //     component: <DispatchList />
        //   },
        {
            path: ROUTES['user-company-module'].companies,
            name: "Clients",
            icon: icons.clients,
            layout: "",
            component: <Companies />
        },
        {
            path: ROUTES['product-module']['product-list'],
            name: "Product",
            icon: icons.product,
            layout: "",
            component: <ProductsList />
        },
        ...(is_plan_admin ? [{
            collapse: true,
            state: "dashboardsCollapse",
            name: "Planning",
            icon: icons.planning,
            views: [
                {
                    path: ROUTES['planning-module'].productionPlaning,
                    name: "Production",
                    miniName: "EP",
                    component: <ProductionPlaning />,
                    layout: '',
                },
                {
                    path: ROUTES['dispatch-module']['dispatch-list'],
                    name: "Dispatch",
                    miniName: "DT",
                    component: <DispatchList variant={'default'}/>,
                    layout: '',
                },

            ],

        }] : []),
        ...(is_pf_admin ? [{
            collapse: true,
            name: "Production Floor",
            icon: icons.productionFloor,
            views: [
                {
                    path: ROUTES['production-flow-module'].planning,
                    name: "Schedule",
                    miniName: "PL",
                    component: <Planning />,
                    layout: '',
                },
                // {
                //     path: ROUTES['user-company-module']['my-portfolio'],
                //     name: "Dispatch",
                //     miniName: "TS",
                //     // component: <MyPortfolio />,
                //     layout: '',
                // },
            ],

        }] : []), {
            path: ROUTES['orders-module']['orders-list'],
            name: "Orders",
            icon: icons.order,
            layout: "",
            component: <OrdersList />
        },

        ...(is_fg_admin ? [{
            collapse: true,
            state: "FgCollapse",
            name: "FG Store",
            icon: icons.fgStores,
            views: [
                {
                    path: ROUTES['fgStore-module']['inward-planning-list'],
                    name: "Inward schedule",
                    miniName: "IP",
                    component: <FGStoreInwardPlan />,
                    layout: '',
                },
                {
                    path: ROUTES['fgStore-module']['dispatch-plan'],
                    name: "Dispatch schedule",
                    miniName: "DS",
                    component: <DispatchPlan />,
                    layout: '',
                },
                {
                    path: ROUTES['fgStore-module']['location'],
                    name: "Locations",
                    miniName: "DP",
                    component: <Location />,
                    layout: '',
                },
            ],

        }] : []),
        {
            path: ROUTES['user-company-module'].profile,
            name: "Profile",
            icon: icons.user,
            layout: "",
            component: <Profile />
        },
        {
            path: ROUTES['user-company-module'].setting,
            name: "Settings",
            icon: icons.setting,
            layout: "",
            component: <Setting />
        },

    ];







    const [sideNavOpen, setSideNavOpen] = useState(true);
    const mainContentRef = React.useRef<HTMLDivElement | null>(null);
    const location = useLocation();



    const fcmToken = localStorage.getItem(FCM_TOKEN)

    const { loginDetails, token } = useSelector(
        (state: any) => state.AppReducer
    );


    useEffect(() => {
        if (loginDetails && loginDetails.isLoggedIn && token) {
            getPushNotification()
        }
    }, [token])


    function getPushNotification() {
        const params = {
            device_model: getDeviceInfo()?.model,
            device_platform: getDeviceInfo()?.platform,
            device_brand: getDeviceInfo()?.brand,
            device_token: fcmToken
        }

        dispatch(addPushNotification({
            params,
            onSuccess: () => () => {
            },
            onError: () => () => {
            }
        }))
    }

    useEffect(() => {
        document.documentElement.scrollTop = 0;
        document.scrollingElement!.scrollTop = 0;
        if (mainContentRef.current) {
            mainContentRef.current.scrollTop = 0;
        }
    }, [location]);



    if (!loginDetails?.isLoggedIn) {
        return <Navigate to={ROUTES['auth-module'].login} state={{ path: location.pathname }} />
    }


    const toggleSideNav = () => {

        if (document.body.classList.contains("g-sidenav-pinned")) {
            document.body.classList.remove("g-sidenav-pinned");
            document.body.classList.add("g-sidenav-hidden");
        } else {
            document.body.classList.add("g-sidenav-pinned");
            document.body.classList.remove("g-sidenav-hidden");
        }

        setSideNavOpen(!sideNavOpen);
    };

    return (
        <>
            <Sidebar
                routes={HOME_ROUTES}
                toggleSideNav={toggleSideNav}
                sideNavOpen={sideNavOpen}
                logo={{
                    innerLink: "/",
                    imgSrc: icons.logo,
                    imgAlt: "...",
                }}
            />
            <div className='main-content' ref={mainContentRef}>
                <PushNotification />
                {children}
            </div>


            {sideNavOpen ? (
                <div className={"backdrop d-xl-none"} onClick={toggleSideNav} />
            ) : null}
        </>
    )
}

export default RequireAuth;
