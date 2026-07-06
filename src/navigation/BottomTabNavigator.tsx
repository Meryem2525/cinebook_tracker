import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FavoritesScreen } from "../screens/FavoritesScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { SearchScreen } from "../screens/SearchScreen";
import { colors } from "../theme/colors";
import type { MainTabParamList } from "../types/navigation";

const Tab = createBottomTabNavigator<MainTabParamList>();
type IconName = keyof typeof Ionicons.glyphMap;

function getIconName(routeName: keyof MainTabParamList, focused: boolean): IconName {
  const icons: Record<keyof MainTabParamList, [IconName, IconName]> = {
    Home: ["planet-outline", "planet"],
    Search: ["search-outline", "search"],
    Favorites: ["heart-outline", "heart"],
  };

  return focused ? icons[routeName][1] : icons[routeName][0];
}

export function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSubtle,
        tabBarStyle: {
          position: "absolute",
          left: 16,
          right: 16,
          bottom: 16,
          height: 68,
          borderRadius: 28,
          borderTopWidth: 0,
          backgroundColor: "rgba(16,20,38,0.96)",
          borderWidth: 1,
          borderColor: colors.border,
          paddingBottom: 10,
          paddingTop: 9,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "800",
        },
        tabBarIcon: ({ color, focused, size }) => (
          <Ionicons name={getIconName(route.name, focused)} size={size + 1} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: "Keşfet" }} />
      <Tab.Screen name="Search" component={SearchScreen} options={{ title: "Ara" }} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} options={{ title: "Favoriler" }} />
    </Tab.Navigator>
  );
}
