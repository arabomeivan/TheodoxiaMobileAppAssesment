import { Tabs } from "expo-router";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";

export default function TabLayout() {
	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarActiveTintColor: "#6366f1",
				tabBarInactiveTintColor: "#9ca3af",
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: "My Giving",
					tabBarIcon: ({ size, color }) => (
						<Feather name="gift" size={size} color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="campaignDetail"
				options={{
					title: "Campaign",
					tabBarIcon: ({ size, color }) => (
						<AntDesign name="home" size={size} color={color} />
					),
				}}
			/>
		</Tabs>
	);
}
