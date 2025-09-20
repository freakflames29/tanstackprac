/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import {startNetworkLogging} from "react-native-network-logger"
startNetworkLogging()
if (__DEV__) {
  require('./ReactotronConfig');
}
AppRegistry.registerComponent(appName, () => App);
