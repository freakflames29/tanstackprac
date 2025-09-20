import {createStackNavigator} from "@react-navigation/stack"
import Home from "../Screens/Home"
import Todo from "../Screens/Todo"

const Stack = createStackNavigator()

import { CardStyleInterpolators } from '@react-navigation/stack';

const StackNavigator = () => {
    return (
        <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
                cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
            }}
        >
            <Stack.Screen name="Home" component={Home}/>
            <Stack.Screen name="Todo" component={Todo}/>
        </Stack.Navigator>
    )
}

export default StackNavigator;