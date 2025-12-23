import {configureStore} from "@reduxjs/toolkit";
import weather from '../weather/weatherSlice.js'
import message from '../message/messageSlice.js'


//type State = {
//weatherInfo: Object,
//message: String

// const initialState = {
//     weatherInfo: {},
//     message: 'Enter your city name'
// }

export const store = configureStore({
    reducer: {
        weather, message
    }
});