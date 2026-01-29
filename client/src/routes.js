import Admin from "./pages/Admin";
import Auth from "./pages/Auth/Auth";
import CardDoc from "./pages/CardDoc";
import Main from "./pages/Main/Main";
import Profile from "./pages/Profile";
import ReestrDoc from "./pages/ReestrDoc";
import { 
    ADMIN_ROUTE, 
    MAIN_ROUTE, 
    CARD_ROUTE, 
    REESTR_ROUTE, 
    PROFILE_ROUTE, 
    LOGIN_ROUTE, 
    REGISTRATION_ROUTE } from "./utils/consts";

export const authRoutes = [
    {
        path:ADMIN_ROUTE,
        Component: Admin
    },
    {
        path:MAIN_ROUTE,
        Component: Main
    },
    {
        path:CARD_ROUTE,
        Component: CardDoc
    },
    {
        path:REESTR_ROUTE,
        Component: ReestrDoc
    },
    {
        path:PROFILE_ROUTE,
        Component: Profile
    },
]

export const publicRoutes = [
    {
        path:LOGIN_ROUTE,
        Component: Auth
    },
    {
        path:REGISTRATION_ROUTE,
        Component: Auth
    },
]
