import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import List from "./pages/list/List";
import Single from "./pages/single/Single";
import New from "./pages/new/New";
import { userInputs, productInputs } from "./formSource";
import "./style/dark.scss";
import { useContext } from "react";
import { DarkModeContext } from "./context/darkModeContext";
 

function App() {
// here, we use destructuring{} to extract darkMode ({darkMode}) from the values({darkMode:xxx, dispatch} ) passed into the "DarkModeContext";
  const {darkMode} = useContext(DarkModeContext)

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <BrowserRouter>
        <Routes >
            <Route path='/'>
              <Route index element={<Home />}/>

              <Route path="login" element={<Login />}/>

              <Route path="users">
                <Route index element={<List />} />
                <Route path=":myUserId" element={<Single />} />
                <Route path="new" element={<New inputs={userInputs} title="Add New User"/>} />
              </Route>

              <Route path="products">
                <Route index element={<List />} />
                <Route path=":myProductId" element={<Single />} />
                <Route path="new" element={<New inputs={productInputs} title="Add New Product"/>} />
              </Route>

            </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};
// Note: in the above the path="new" under <Route path="users"> and the path="new" <New path="products">
// are both point to the same page </New>, what will be display in page </New> will depend on the 
// props/arguements (<New inputs={userInputs}/> / <New inputs={productInputs}/>) passed into </New> from them.



// under <Route path="products"> are used to create a new entry. 
//The :myUserId or :myProductId is a placeholder for an actual id that will be passed when creating a new record.

export default App;



