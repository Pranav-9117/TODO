import React from "react";
import { AppRegistry } from "react-native";
import { Provider } from "react-redux";
import { enableScreens } from "react-native-screens";

import App from "./App";
import { store } from "./store/store";
import { name as appName } from "./app.json";

enableScreens();

const Root = () => (
  <Provider store={store}>
    <App />
  </Provider>
);

AppRegistry.registerComponent(appName, () => Root);
