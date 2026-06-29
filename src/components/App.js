import ReactDOM from 'react-dom/client'
import "../App.css";
import HeaderComponent  from './components/Header';
import BodyComponent  from './components/Body';
import { createBrowserRouter , Outlet, RouterProvider} from 'react-router-dom';
import AboutComponent from './components/About';
import ContactUsComponent from './components/ContactUs';
import ErrorComponent from './components/Error';
import RestroMenuComponent from './components/RestroMenu';

const AppComponent = () => {
  return <div className="app">
    <HeaderComponent/>
    <Outlet/>
  </div>;
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppComponent />,
    children: [
      {
        path: "/",
        element: <BodyComponent />,
      },
      {
        path: "/about",
        element: <AboutComponent />,
      },
      {
        path: "/contact-us",
        element: <ContactUsComponent />,
      },
       {
        path: "/restaurents/:restId",
        element: <RestroMenuComponent />,
      },
    ],
    errorElement: <ErrorComponent />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter}/>)
