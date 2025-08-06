import { createContext, useReducer } from "react";
import DarkModeReducer from "./darkModeReducer";


const INITIAL_STATE = {
  darkMode: false,
};

export const DarkModeContext = createContext();


export const DarkModeContextProvider  = ({children}) => { 
  // children is a special prop in a React functional component that allows you to pass 
  // components and elements as children to another component(e.g DarkModeContextProvider) (Continue ).

  const [state, dispatch] = useReducer(DarkModeReducer, INITIAL_STATE);

  return (
    //dispatch below is a short form of value={{darkMode:state.darkMode, dispatch: dispatch }} 
    // NOTE(AS IMPORTANT) for object you MUST use double {{}} (value={{}})  to access the values. Single {} will not work!
    // NOTE(AS IMPORTANT) for NON object you MUST use single {} (value={}) to access the values. double {} will not work!
    <DarkModeContext.Provider value={ {darkMode:state.darkMode, dispatch} }>
      {/* any component wrapped arround by DarkModeContextProvider(in any file) will be displayed/rendered here and will have access to whatever is in "value={}" */}
      {/* if children is removed any components wrapped with DarkModeContextProvider will not be displayed/rendered  */}
      {children}
    </DarkModeContext.Provider>
  ); 
 
};

// NOTE: you can consolelog(children) to see what is inside of the provider component!
// children represent the  components that will be using this context data (i.e components that will be wrapped around by DarkModeContextProvider)
// children is a special prop in a React functional component that allows 
// you to pass components and elements as children to another component(e.g DarkModeContextProvider).

// For example, you can render the children prop within the Component3 component like this:
// function DarkModeContextProvider({children}) {
  //   return (
    //     <div>
    //       {children}
    //     </div>
    //   );
    // }
    // This code will render the child components (e.g <App/> etc) or elements inside 
    // a div within the DarkModeContextProvider component when you use it as shown below.
    
// below are the child (children in plural) components(<App/>)
// <DarkModeContextProvider>
//    <App/>
// </DarkModeContextProvider>










