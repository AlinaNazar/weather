import {applyMiddleware, legacy_createStore as createStore} from 'redux'

import {thunk} from "redux-thunk";
import logger from "redux-logger";
import {rootReducer} from "../reducer/rootReducer.js";


//type State = {
//weatherInfo: Object,
//message: String

// const initialState = {
//     weatherInfo: {},
//     message: 'Enter your city name'
// }

export const store = createStore(rootReducer, applyMiddleware(thunk, logger));