import { createStore } from "redux";

// 1. Initial State
const initialState = {
  loggedInUser: null,
};

// 2. Action Types
const LOGIN = "LOGIN";
const LOGOUT = "LOGOUT";

// 3. Reducer
const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN:
      return {
        ...state,
        loggedInUser: action.payload,
      };

    case LOGOUT:
      return {
        ...state,
        loggedInUser: null,
      };

    default:
      return state;
  }
};

// 4. Action Creators
export const loginUser = (user) => {
  return {
    type: LOGIN,
    payload: user,
  };
};

export const logoutUser = () => {
  return {
    type: LOGOUT,
  };
};

// 5. Create Store
const store = createStore(authReducer);

export default store;
