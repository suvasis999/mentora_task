import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import SignInScreen from "../screens/auth/SignInScreen";
import ParentHome from "../screens/parent/ParentHome";
import StudentHome from "../screens/student/StudentHome";
import MentorHome from "../screens/mentor/MentorHome";

import LessonList from "../screens/lessons/LessonList";
import LessonDetail from "../screens/lessons/LessonDetail";
import SessionDetail from "../screens/lessons/SessionDetail";
import CreateStudent from "../screens/parent/CreateStudent";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { user } = useContext(AuthContext);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="SignIn" component={SignInScreen} />
        ) : (
          <>
            {user.role === "parent" && (
                <>
              <Stack.Screen name="ParentHome" component={ParentHome} />
               <Stack.Screen name="CreateStudent" component={CreateStudent} />
               </>
            )}

            {user.role === "student" && (
              <Stack.Screen name="StudentHome" component={StudentHome} />
            )}

            {user.role === "mentor" && (
              <Stack.Screen name="MentorHome" component={MentorHome} />
            )}

            <Stack.Screen name="LessonList" component={LessonList} />
            <Stack.Screen name="LessonDetail" component={LessonDetail} />
            <Stack.Screen name="SessionDetail" component={SessionDetail} />
           
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}