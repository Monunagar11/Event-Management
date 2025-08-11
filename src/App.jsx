import  {createBrowserRouter, RouterProvider } from 'react-router'
import AppLayout from './Component/Layout/AppLayout'
import Home from './Pages/Home'
import Events from './Pages/Events'
import About from './Pages/About'
import ContactUs from './Pages/ContactUs'
import Login from './Pages/Login'
import Register from './Pages/Register'
import CreateEvent from './Pages/CreateEvent'
import RSVP from './Pages/RSVP'

function App() {
  const router = createBrowserRouter([{
    path:'/',
             element:<AppLayout />,
             children:[
                {
                   path:"",
                   element:<Home />
                },
                {
                   path:"/events",
                   element:<Events />
                },
                {
                   path:"/about",
                   element:<About />
                },
                {
                   path:"/contactus",
                   element:<ContactUs />
                },
                {
                  path:"/login",
                  element:<Login />
                },
                {
                  path:"/register",
                  element:<Register />
                },
                {
                  path:"/createevent",
                  element:<CreateEvent />
                },
                {
                  path:"/rsvp",
                  element:<RSVP />
                }


             ]
  }])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
