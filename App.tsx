import { AuthProvider } from "./src/context/AuthContext";
import AppNavigator from "./src/navigation/Navigator";


export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}