import { createBrowserRouter } from "react-router";
import Login from "../../pages/auth/login/login";
import ForgetPassword from "../../pages/auth/forgetPasswrod/ForgetPassword";
import Verifications from "../../pages/auth/verifications/verifications";
import ResetPassword from "../../pages/auth/resetPassword/resetPassword";
import SignUp from "../../pages/auth/signUp/SignUp";
import Settings from "../../pages/settings/settings";
import Profile from "../../pages/settings/pages/profile";
import Orders from "../../pages/order/orders";
import MyAddress from "../../pages/settings/pages/myAddress";
import ChangePassword from "../../pages/settings/pages/changePassword";
import Offers from "../../pages/settings/pages/offers";
import ShowStore from "../../pages/showStore/showStore";
import ProductDetails from "../../pages/productDetails/ProductDetails";
import Favorite from "../../pages/favorite/favorite";
import ProductsFilter from "../../pages/productsFilter/ProductsFilter";
import Faqs from "../../pages/faqs/faqs";
import NotificationsPage from "../../pages/notifications/notificationsPage";
import FavStore from "../../pages/settings/pages/favStore";
import ContactUs from "../../pages/contactUs/contactUs";
import MissingError from "../../pages/Errrors/missingError";
import Forbidden from "../../pages/Errrors/forbidden";
import NotAuthenticated from "../../pages/Errrors/notAuthenticated";
import NotFound from "../../pages/Errrors/notFound";
import ProblemPage from "../../pages/Errrors/problemPage";
import UnderConstruction from "../../pages/Errrors/underConstruction";
import Cart from "../../pages/cart/cart";
import OrderdSuccessfully from "../../pages/orderSuccessfully/orderSuccessfully";
import OrderFailed from "../../pages/orderFailed/orderFailed";
import Categories from "../../pages/category/categories";
import ChildCategories from "../../pages/category/childCategories";
// import NewHome from "../../pages/home/newHome";
import NewViewOrder from "../../pages/order/viewOrder/newViewOrder";
import OrderCompleted from "../../pages/order/orderCompleted/orderCompleted";
import NewTrackOrder from "../../pages/order/trackOrder/newTrackOrder";
import Store from "../../pages/stores/store";
import Reviews from "../../pages/reviews/reviews";
import AiChat from "../../pages/AiChat/AiChat";
import AiMainChat from "../../pages/AiChat/AiMainChat";
import Privacy from "../../pages/settings/pages/termsAndPrivacy";
import Terms from "../../pages/terms/terms";
import TryNewHome from "../../pages/home/tryNewHome";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <TryNewHome />,
    },
    // {
    //     path: "/new-home",
    //     element: <NewHome />,
    // },
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: '/forgot-password',
        element: <ForgetPassword />
    },
    {
        path: '/verifications',
        element: <Verifications />
    },
    {
        path: '/reset-password',
        element: <ResetPassword />
    },
    {
        path: '/sign-up',
        element: <SignUp />
    },

    {
        path: '/settings',
        element: <Settings />,
        children: [
            {
                path: '',
                element: <Profile />
            },
            {
                path: 'orders',
                element: <Orders />
            },
            {
                path: 'addresses',
                element: <MyAddress />
            },
            {
                path: 'change-password',
                element: <ChangePassword />
            },
            {
                path: 'offers',
                element: <Offers />
            },
            {
                path: 'fav-store',
                element: <FavStore />
            },

        ]
    },
    {
        path: 'terms',
        element: <Terms />
    },
    {
        path: 'privacy',
        element: <Privacy />
    },
    {
        path: '/reviews/:id',
        element: <Reviews />
    },
    {
        path: '/store/:id',
        element: <ShowStore />
    },
    {
        path: '/notifications',
        element: <NotificationsPage />
    },
    {
        path: '/orders/:id/details',
        element: <NewViewOrder />
    },
    {
        path: '/orders/:id/tracking',
        element: <NewTrackOrder />
    },
    {
        path: '/orders/:id/order-completed',
        element: <OrderCompleted />
    },
    {
        path: 'products/:id',
        element: <ProductDetails />
    },
    {
        path: 'favorite',
        element: <Favorite />
    },
    {
        path: 'products-filters/:id?',
        element: <ProductsFilter />
    },
    {
        path: 'faqs',
        element: <Faqs />
    },
    {
        path: 'contact-us',
        element: <ContactUs />
    },
    // Error Pages
    {
        path: 'missing-error',
        element: <MissingError />
    },
    {
        path: 'forbidden',
        element: <Forbidden />
    },
    {
        path: 'not-authenticated',
        element: <NotAuthenticated />
    },
    {
        path: '*',
        element: <NotFound />
    },
    {
        path: 'not-found',
        element: <ProblemPage />
    },
    {
        path: 'under-construction',
        element: <UnderConstruction />
    },
    {
        path: 'cart',
        element: <Cart />
    },
    {
        path: '/successfully-ordered/:id',
        element: <OrderdSuccessfully />
    },
    {
        path: '/order-failed/:id',
        element: <OrderFailed />
    },
    {
        path: '/categories',
        element: <Categories />
    },
    {
        path: '/categories/:id',
        element: <ChildCategories />
    },
    {
        path: '/stores-categories/:id',
        element: <Store />
    },
    {
        path: 'ai-chat',
        element: <AiChat />
    },
    {
        path: 'ai-chat/:id?',
        element: <AiMainChat />
    }
]);