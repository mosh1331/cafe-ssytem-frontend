import { Provider } from "react-redux";
import React from 'react'
import RootRoute from "./routes/RootRoute";
import { store } from "./app/store";
import { BrowserRouter } from "react-router-dom";


export const App = () => {
    return (
        <Provider store={store}>
            <BrowserRouter>
                <RootRoute />
            </BrowserRouter>
        </Provider>

    )
}
