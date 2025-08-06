
const DarkModeReducer = (state, action) => {
  switch(action.type) {
    // we are not adding "break" statement because the return statement will break it for us if there is a match
      case 'LIGHT':
        return {
         darkMode: false
        };
      case 'DARK':
        return {
          darkMode: true
        };
      case 'TOGGLE':
        return {
          darkMode: !state.darkMode
        };
        default: 
          return state;
    }
}; 

export default DarkModeReducer;




