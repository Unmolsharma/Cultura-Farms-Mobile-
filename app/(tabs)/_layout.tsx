import { Redirect, Stack, Tabs } from "expo-router";

import { useAuth } from "../../components/AuthContext";
import { FontAwesome, FontAwesome5, Ionicons, Feather } from "@expo/vector-icons";
import { ActivityIndicator, View } from "react-native";

export default function AppLayout() {
  const { authState } = useAuth();

  // You can keep the splash screen open, or render a loading screen like we do here.
  if (authState?.loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // Only require authentication within the (app) group's layout as users
  // need to be able to access the (auth) group and sign in again.
  if (!authState?.authenticated) {
    // On web, static rendering will stop here as the user is not authenticated
    // in the headless Node process that the pages are rendered in.
    console.log({ authState });
    return <Redirect href="/Login" />;
  }

  // This layout can be deferred because it's not the root layout.
  return (
    <Tabs>
      <Tabs.Screen
        name="Home"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="home" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="Crops"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="seedling" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="Analytics"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="bar-chart" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="Weather"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="cloud-sun" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="More"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Feather name="more-horizontal" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="Crop/[crop]"
        options={{
          href: null,
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="AddCrop"
        options={{
          href: null,
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="Profile"
        options={{
          href: null,
          headerShown: false,
        }}
        />
      <Tabs.Screen 
        name="AddFinance"
        options={{
          href: null,
          headerShown: false,
        }}
        />
      <Tabs.Screen 
        name="index"
        options={{
          href: null,
          headerShown: false,
        }}
        />
      <Tabs.Screen
        name="Notes"
        options={{
          href: null,
          headerShown: false,
        }}
        />
      <Tabs.Screen
        name="Note"
        options={{
          href: null,
          headerShown: false,
        }}
        />
      <Tabs.Screen 
        name="ComingSoon"
        options={{
          href: null,
          headerShown: false,
        }}
        />
      <Tabs.Screen 
        name="AddNote"
        options={{
          href: null,
          headerShown: false,
        }}
        />
      <Tabs.Screen 
        name="Aigron"
        options={{
          href: null,
          headerShown: false,
        }}
        />  

    </Tabs>
  );
}
