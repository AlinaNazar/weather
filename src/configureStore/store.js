import {applyMiddleware, legacy_createStore as createStore} from 'redux'
import {weatherReducer} from "../reducer/weatherReducer.js";
import {thunk} from "redux-thunk";
import logger from "redux-logger";


//type State = {
//weatherInfo: Object,
//message: String

const initialState = {
    weatherInfo: {},
    message: 'Enter your city name'
}

export const store = createStore(weatherReducer, initialState, applyMiddleware(thunk, logger));