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

import PrivateRoute from "./app/PrivateRoute";

const App = () => {

    return (
        <>
        <Provider store={store}>
          <BrowserRouter>
            <Routes>
              <Route path='/' >
                <Route index element={<Home/>}></Route>
                <Route path='/login' element={<Login/>}></Route>
                <Route path='/users' element={<PrivateRoute />}>
                  <Route index element={<List />}></Route>
                  <Route path=':userId' element={<View />}></Route>
                  <Route path='new' element={<New />}></Route>
                </Route>
                <Route path='/products'>
                  <Route index element={<Products />}></Route>
                  <Route path=':productId' element={<View />}></Route>
                  <Route path='new' element={<New />}></Route>
                </Route>
              </Route>          
            </Routes>
          </BrowserRouter>     
        </Provider>
      </>  
    )
}

export default App;