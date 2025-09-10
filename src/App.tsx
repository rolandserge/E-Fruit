import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './app/home'
import RootLayout from './layout/rootLayout'
import Shop from './app/shop'
import ShoppingCart from './app/shoppingCart'
import Checkout from './app/checkout/checkout'
import OrderFinish from "./app/orderFinish"
import Wishlist from './app/wishlist'
import TrackOrder from './app/track-order'
import Contact from './app/contact'
import MyAccount from './app/account'
import InfoPerso from './app/account/infoPerso'
import Order from './app/account/order'
import PasswordManager from './app/account/passwordManager'
import Logout from './app/account/logout'
import SignIn from './app/auth/signIn'
import SignUp from './app/auth/signUp'
import CompleteSignUp from './app/auth/completeSignUp'
import PasswordForgot from './app/auth/passwordForgot'
import CodeOtp from './app/auth/codeOtp'
import SetPassword from './app/auth/setPassword'
import ErrorPage from './app/404'
import ComingSoon from './app/comingSoon'
import DetailProduct from './app/[product]'
import PayementMode from './app/checkout/payementMode'
import ScrollToTop from './scrollToTop'


function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <ScrollToTop />,
      children: [
        {
          path: "/",
          element: <ComingSoon />
        },
        {
          path: "/auth/connexion",
          element: <SignIn />
        },
        {
          path: "/auth/inscription",
          element: <SignUp />
        },
        {
          path: "/auth/finalisation-inscription",
          element: <CompleteSignUp />
        },
        {
          path: "/auth/mot-passe-oublie",
          element: <PasswordForgot />
        },
        {
          path: "auth/code-otp",
          element: <CodeOtp />
        },
        {
          path: "auth/modification-mot-passe",
          element: <SetPassword />
        },
        {
          path: "/",
          element: <RootLayout />,
          children: [
            {
              path: "*",
              element: <ErrorPage />
            },
            {
              path: "/accueil",
              element: <Home />
            },
            {
              path: "/Boutique",
              element: <Shop />
            },
            {
              path: "/panier-achat",
              element: <ShoppingCart />
            },
            {
              path: "/caisse",
              element: <Checkout />
            },
            {
              path: "/mode-paiement",
              element: <PayementMode />
            },
            {
              path: "/finalisation-commande",
              element: <OrderFinish />
            },
            {
              path: "/favoris",
              element: <Wishlist />
            },
            {
              path: "/tracer-commande",
              element: <TrackOrder />
            },
            {
              path: "/nous-contacter",
              element: <Contact />
            },
            {
              path: "/produit/:id",
              element: <DetailProduct />
            },
            {
              path: "/",
              element: <MyAccount />,
              children: [
                {
                  path: "/mon-compte",
                  element: <InfoPerso />
                },
                {
                  path: "/commandes",
                  element: <Order />
                },
                {
                  path: "/gestionnaire-mot-passe",
                  element: <PasswordManager />
                },
                {
                  path: "/deconnexion",
                  element: <Logout />
                }
              ]
            }
          ]
        }
      ]
    }
  ])

  return <RouterProvider router={router} />
}

export default App
