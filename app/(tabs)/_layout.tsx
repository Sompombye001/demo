import React from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';
import { Image } from 'react-native';

function TabBarIcon(props: {
  name: React.ComponentProps<typeof MaterialIcons>['name'];
  color: string;
}) {
  return <MaterialIcons size={26} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  return (
    <Tabs
  screenOptions={{
    tabBarActiveTintColor: '#ffffffff',   // Active label & icon color
    tabBarInactiveTintColor: '#777777ff', // Inactive label & icon color
    headerShown: false,
    tabBarStyle: {
      backgroundColor: "#000000ff", // Tab bar background
    },
    tabBarLabelStyle: {
      fontWeight: 'bold',
      fontSize: 10,
    },
  }}
>
     <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('@/assets/tabbaricon.png')}
              style={{
                width: 35,
                height: 35,
                tintColor: focused ? '#ffffffff' : '#777777ff',
              }}
            />
          ),
        }}
      />

      
   <Tabs.Screen
    name="search"
    options={{
      title: 'Search',
      tabBarIcon: ({ color }) => <TabBarIcon name="search" color={color} />,
    }}
  />
  
  <Tabs.Screen
    name="more"
    options={{
      title: 'More',
      tabBarIcon: ({ color }) => <TabBarIcon name="pending" color={color} />,
    }}
  />

</Tabs>



  );
}
  