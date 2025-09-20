import {createStackNavigator} from "@react-navigation/stack"
import Home from "../Screens/Home"
import Todo from "../Screens/Todo"

const Stack = createStackNavigator()

import { CardStyleInterpolators } from '@react-navigation/stack';
import Qr from "../Screens/Qr";

const StackNavigator = () => {
    return (
        <Stack.Navigator
            initialRouteName="Qr"
            screenOptions={{
                cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
            }}
        >
            <Stack.Screen name="Home" component={Home}/>
            <Stack.Screen name="Todo" component={Todo}/>
            <Stack.Screen name="Qr" component={Qr}/>
        </Stack.Navigator>
    )
}

export default StackNavigator;