import { useContext } from 'react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import './index.css';
import "./style/dark.scss";
import {
  BrowserRouter,
  Route,
  Routes
} from "react-router-dom";
import Login from './Pages/login/Login';
import Home from './Pages/home/Home';
import List from './Pages/list/List';
import View from './Pages/view/View';
import New from './Pages/new/New';
import Products from './Pages/products/Products';
import { ToastContainer, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import PrivateRoute from "./app/PrivateRoute";
import Profile from './Pages/profile/Profile';
import Rbac from './Pages/rbac/Rbac';
import NewPermission from './Pages/rbac/NewPermission';

const App = () => {

    return (
        <>
        <Provider store={store}>
          <ToastContainer position="top-center"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss={false}
            draggable
            pauseOnHover
            transition={Slide}
             />
          <BrowserRouter>
            <Routes>
            <Route path='/' element={<Login/>}></Route>
            <Route path='/login' element={<Login/>}></Route>
              <Route path='usr' element={<PrivateRoute />}>                
                <Route path='dashboard' element={<Home/>}></Route>
                <Route path='profile' element={<Profile/>}></Route>
                {/* Private Routes */}
                <Route path='users'>
                  <Route index element={<List />}></Route>
                  <Route path=':userId' element={<View />}></Route>
                  <Route path='new' element={<New />}></Route>
                </Route>
                <Route path='products'>
                  <Route index element={<Products />}></Route>
                  <Route path=':productId' element={<View />}></Route>
                  <Route path='new' element={<New />}></Route>
                </Route>
              </Route>  
              <Route path='/manageaccess' element={<PrivateRoute />}>
                <Route index element={<Rbac />}></Route>
              </Route>   
              <Route path='/permissions' element={<PrivateRoute />}>
                <Route path='addnew' index element={<NewPermission />}></Route>
              </Route>    
            </Routes>
          </BrowserRouter>     
        </Provider>
      </>  
    )
}

export default App;