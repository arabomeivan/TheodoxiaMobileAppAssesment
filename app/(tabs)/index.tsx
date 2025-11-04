import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";
import { useRouter } from "expo-router";

const mockData = {
	user: {
		name: "John",
		avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200",
	},
	stats: {
		totalDonated: 1250,
		causesSupported: 8,
		livesImpacted: 45,
	},
	goal: {
		current: 1250,
		target: 2000,
	},
	recentDonations: [
		{
			id: "1",
			title: "Education for All",
			date: "Oct 15, 2024",
			amount: 100,
			status: "Active" as const,
			image: "https://images.pexels.com/photos/159844/cellular-education-classroom-159844.jpeg?auto=compress&cs=tinysrgb&w=200",
		},
		{
			id: "2",
			title: "Clean Water Project",
			date: "Oct 8, 2025",
			amount: 75,
			status: "Completed" as const,
			image: "https://images.pexels.com/photos/4917848/pexels-photo-4917848.jpeg?auto=compress&cs=tinysrgb&w=200",
		},
		{
			id: "3",
			title: "Local Food Bank",
			date: "Oct 1, 2025",
			amount: 50,
			status: "Active" as const,
			image: "https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=200",
		},
	],
};

export default function MyGivingScreen() {
	const router = useRouter();
	const progressPercentage =
		(mockData.goal.current / mockData.goal.target) * 100;

	return (
		<ScrollView className="flex-1 bg-white">
			<View className="px-6 pt-14 pb-6">
				<View className="flex-row justify-between items-center mb-6">
					<Text className="text-[28px] font-bold text-gray-900">
						My Giving
					</Text>
					<TouchableOpacity className="p-2 bg-gray-100 rounded-full">
						<Feather name="settings" size={24} color="#6b7280" />
					</TouchableOpacity>
				</View>

				<View className="bg-[#F8F5FE] rounded-2xl p-5 mb-6 shadow-lg shadow-gray-500/20">
					<View className="flex-row items-center">
						<Image
							source={{ uri: mockData.user.avatar }}
							className="w-12 h-12 rounded-full mr-3"
						/>
						<View>
							<Text className="text-xl font-bold text-gray-900 mb-1">
								Hi, {mockData.user.name} 👋
							</Text>
							<Text className="text-[13px] text-gray-500">
								Here's your impact so far this year.
							</Text>
						</View>
					</View>
				</View>

				<View className="flex-row justify-between mb-6 gap-2">
					<View className="flex-1 rounded-xl p-4 bg-gray-50 shadow-lg shadow-gray-500/20">
						<Text className="text-2xl font-black mb-1.5 text-center text-[#4a29ee]">
							${mockData.stats.totalDonated.toLocaleString()}
						</Text>
						<Text className="text-[15px] text-gray-500 text-center">
							Total Donated
						</Text>
					</View>
					<View className="flex-1 rounded-xl p-4 bg-gray-50 shadow-lg shadow-gray-500/20">
						<Text className="text-2xl font-black mb-1.5 text-center text-[#806bec]">
							{mockData.stats.causesSupported}
						</Text>
						<Text className="text-[15px] text-gray-500 text-center">
							Causes Supported
						</Text>
					</View>
					<View className="flex-1 rounded-xl p-4 bg-gray-50 shadow-lg shadow-gray-500/20">
						<Text className="text-2xl font-black mb-1.5 text-center text-[#3bcd71]">
							{mockData.stats.livesImpacted}+
						</Text>
						<Text className="text-[15px] text-gray-500 text-center">
							Lives Impacted
						</Text>
					</View>
				</View>

				<View className="bg-gray-50 rounded-2xl p-5 mb-6 shadow-lg shadow-gray-500/20">
					<Text className="text-xl font-extrabold text-gray-900 mb-3">
						2025 Giving Goal Progress
					</Text>
					<Text className="text-[13px] text-gray-500 mb-2">
						${mockData.goal.current.toLocaleString()} of $
						{mockData.goal.target.toLocaleString()} goal
					</Text>
					<View className="h-3 bg-gray-200 rounded-[6px] overflow-hidden">
						<View
							className="h-full bg-[#4a29ee] rounded-[6px]"
							style={{ width: `${progressPercentage}%` }}
						/>
					</View>
					<Text className="text-[13px] text-[#4a29ee] mt-2 text-right font-extrabold">
						{progressPercentage.toFixed(0)}%
					</Text>
				</View>

				<Text className="text-[22px] font-extrabold text-gray-900 mb-4">
					Recent Donations
				</Text>

				{mockData.recentDonations.map((donation) => (
					<TouchableOpacity
						key={donation.id}
						onPress={() => router.push("/campaignDetail")}
						className="flex-row bg-white rounded-xl p-4 mb-3 shadow-lg shadow-gray-500/20"
					>
						<Image
							source={{ uri: donation.image }}
							className="w-[60px] h-[60px] rounded-xl mr-4"
						/>
						<View className="flex-1 flex-row justify-between items-center">
							<View>
								<Text className="text-[15px] font-semibold text-gray-900 mb-1">
									{donation.title}
								</Text>
								<Text className="text-[11px] text-gray-400 mb-2">
									{donation.date}
								</Text>
							</View>
							<View className="flex-col items-center justify-between">
								<Text className="text-[16px] font-bold text-[#6B52EF] mb-2">
									${donation.amount}
								</Text>
								<View
									className={`px-3 py-1 rounded-[12px] ${donation.status === "Active" ? "bg-emerald-100" : "bg-[#e0e8ff]"}`}
								>
									<Text
										className={`text-[11px] font-medium ${donation.status === "Active" ? "text-[#065f46]" : "text-[#3c8dff]"}`}
									>
										{donation.status}
									</Text>
								</View>
							</View>
						</View>
					</TouchableOpacity>
				))}

				<TouchableOpacity className="mt-4 mb-8 rounded-2xl overflow-hidden">
					<LinearGradient
						colors={["#6366f1", "#8b5cf6"]}
						start={{ x: 0, y: 0 }}
						end={{ x: 1, y: 0 }}
						className="shadow-lg shadow-gray-500/20"
					>
						<Text className="text-white text-center font-black text-[18px] py-4">
							Discover New Causes
						</Text>
					</LinearGradient>
				</TouchableOpacity>
			</View>
		</ScrollView>
	);
}
