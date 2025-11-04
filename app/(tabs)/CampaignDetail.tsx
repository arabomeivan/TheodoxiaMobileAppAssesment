import {
	View,
	Text,
	ScrollView,
	Image,
	TouchableOpacity,
	Dimensions,
	ImageBackground,
} from "react-native";
import {
	ArrowLeft,
	Clock,
	Package,
	GraduationCap,
	Building2,
	Ellipsis,
	BadgeCheck,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const mockCampaign = {
	tag: "Healthcare Initiative",
	heroImage:
		"https://images.pexels.com/photos/4031867/pexels-photo-4031867.jpeg?auto=compress&cs=tinysrgb&w=800",
	creator: {
		name: "Adrian Carter",
		avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200",
		verified: true,
	},
	timeLeft: "12h left",
	title: "Hope and Healing for Cancer Patients",
	raised: 50000,
	goal: 100000,
	donorCount: 234,
	donorAvatars: [
		"https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100",
		"https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100",
		"https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100",
	],
	description:
		"This campaign aims to provide financial support to cancer patients struggling with the high costs of treatment, medication, and supportive care. Funds raised will be used to help cover medical bills, provide comfort items at treatment centers, and essential living expenses for patients and their families during their fight against cancer.",
	secondaryImage:
		"https://images.pexels.com/photos/7176325/pexels-photo-7176325.jpeg?auto=compress&cs=tinysrgb&w=800",
	impact: [
		{
			id: "1",
			icon: "medical",
			title: "Medical Supplies for 5 Patients",
			subtitle: "Essential medications and first aid",
			amount: "$25",
		},
		{
			id: "2",
			icon: "school",
			title: "School Supplies for 10 Children",
			subtitle: "Books, pencils, and learning materials",
			amount: "$50",
		},
		{
			id: "3",
			icon: "building",
			title: "Building materials for clinic",
			subtitle: "Concrete, tools, and construction supplies",
			amount: "$100",
		},
	],
};

const IconComponent = ({ type }: { type: string }) => {
	switch (type) {
		case "medical":
			return <Package size={24} color="#6366f1" />;
		case "school":
			return <GraduationCap size={24} color="#6366f1" />;
		case "building":
			return <Building2 size={24} color="#6366f1" />;
		default:
			return <Package size={24} color="#6366f1" />;
	}
};

export default function CampaignDetailScreen() {
	const router = useRouter();
	const [activeTab, setActiveTab] = useState<"about" | "share" | "analytics">(
		"about"
	);
	const progressPercentage = (mockCampaign.raised / mockCampaign.goal) * 100;

	return (
		<View className="flex-1">
			<ImageBackground
				source={{ uri: mockCampaign.heroImage }}
				resizeMode="cover"
				className="h-full w-full rounded-b-3xl overflow-hidden"
			>
				<ScrollView>
					<View className="relative">
						<View style={{ width, height: 300 }} />
						<View className="absolute top-12 left-0 right-0 px-6 flex-row justify-between items-center">
							<TouchableOpacity
								onPress={() => router.back()}
								className="w-10 h-10 bg-white/10 rounded-full items-center justify-center"
							>
								<ArrowLeft size={20} color="#fff" />
							</TouchableOpacity>
							<TouchableOpacity className="w-10 h-10 bg-white/10 rounded-full items-center justify-center">
								<Ellipsis size={20} color="#fff" />
							</TouchableOpacity>
						</View>
						{/* <View className="absolute bottom-4 left-6">
							<View className="bg-transparent px-4 py-2 rounded-full">
								<Text className="text-[13px] font-semibold text-white">
									{mockCampaign.tag}
								</Text>
							</View>
						</View> */}
					</View>

					<View className="px-6 py-6 rounded-t-3xl bg-white">
						<View className="rounded-2xl p-4 mb-6 flex-row items-center justify-between">
							<View className="flex-row items-center flex-1">
								<Image
									source={{
										uri: mockCampaign.creator.avatar,
									}}
									className="w-12 h-12 rounded-full mr-3"
								/>
								<View>
									<Text className="text-[15px] font-semibold text-gray-900">
										{mockCampaign.creator.name}
									</Text>
									<Text className="text-[11px] text-gray-500 mt-1">
										<BadgeCheck
											className="mr-4"
											size={12}
										/>
										Campaign is verified
									</Text>
								</View>
							</View>
							<View className="bg-gray-100 p-2 rounded-lg flex-row items-center">
								<Clock size={14} color="#111827" />
								<Text className="text-[11px] text-gray-900 ml-1">
									{mockCampaign.timeLeft}
								</Text>
							</View>
						</View>

						<Text className="text-2xl font-bold text-gray-900 mb-4">
							{mockCampaign.title}
						</Text>

						<View className="mb-4">
							<View className="h-3 bg-gray-300 rounded-[6px] overflow-hidden mb-3">
								<LinearGradient
									colors={["#ef4444", "#a855f7", "#3b82f6", "#38bdf8"]}
									start={{ x: 0, y: 0 }}
									end={{ x: 1, y: 0 }}
									style={{ width: `${progressPercentage}%`, height: "100%", borderRadius: 6 }}
								/>
							</View>
							<View className="flex-row justify-between mb-2">
								<Text className="text-[13px] font-semibold text-gray-900">
									Raised: $
									{mockCampaign.raised.toLocaleString()}
								</Text>
								<Text className="text-[13px] text-gray-500">
									Target: $
									{mockCampaign.goal.toLocaleString()}
								</Text>
							</View>
						</View>

						<View className="flex-row items-center mb-6">
							<View className="flex-row mr-3">
								{mockCampaign.donorAvatars.map(
									(avatar, index) => (
										<Image
											key={index}
											source={{ uri: avatar }}
											className="w-8 h-8 rounded-full border-2 border-white"
											style={{
												marginLeft: index > 0 ? -8 : 0,
											}}
										/>
									)
								)}
							</View>
							<Text className="text-[13px] text-gray-500">
								{mockCampaign.donorCount}+ People Donated
							</Text>
						</View>

						<View className="flex-row bg-gray-100 rounded-full p-1 mb-6 h-14">
							<TouchableOpacity
								onPress={() => setActiveTab("about")}
								className="flex-1 rounded-full overflow-hidden"
								style={{ height: "100%" }}
							>
								{activeTab === "about" ? (
									<LinearGradient
										colors={["#ef4444", "#a855f7", "#3b82f6", "#38bdf8"]}
										start={{ x: 0, y: 0 }}
										end={{ x: 1, y: 0 }}
										style={{ borderRadius: 16, flex: 1, height: "100%", alignItems: "center", justifyContent: "center" }}
									>
										<Text className="text-[14px] font-medium text-white">About</Text>
									</LinearGradient>
								) : (
									<View className="flex-1 items-center justify-center" style={{ height: "100%" }}>
										<Text className="text-[14px] font-medium text-gray-500">About</Text>
									</View>
								)}
							</TouchableOpacity>
							<TouchableOpacity
								onPress={() => setActiveTab("share")}
								className="flex-1 rounded-full overflow-hidden"
								style={{ height: "100%" }}
							>
								{activeTab === "share" ? (
									<LinearGradient
										colors={["#ef4444", "#a855f7", "#3b82f6", "#38bdf8"]}
										start={{ x: 0, y: 0 }}
										end={{ x: 1, y: 0 }}
										style={{ borderRadius: 16, flex: 1, height: "100%", alignItems: "center", justifyContent: "center" }}
									>
										<Text className="text-[14px] font-medium text-white">Share</Text>
									</LinearGradient>
								) : (
									<View className="flex-1 items-center justify-center" style={{ height: "100%" }}>
										<Text className="text-[14px] font-medium text-gray-500">Share</Text>
									</View>
								)}
							</TouchableOpacity>
							<TouchableOpacity
								onPress={() => setActiveTab("analytics")}
								className="flex-1 rounded-full overflow-hidden"
								style={{ height: "100%" }}
							>
								{activeTab === "analytics" ? (
									<LinearGradient
										colors={["#ef4444", "#a855f7", "#3b82f6", "#38bdf8"]}
										start={{ x: 0, y: 0 }}
										end={{ x: 1, y: 0 }}
										style={{ borderRadius: 16, flex: 1, height: "100%", alignItems: "center", justifyContent: "center" }}
									>
										<Text className="text-[14px] font-medium text-white">Analytics</Text>
									</LinearGradient>
								) : (
									<View className="flex-1 items-center justify-center" style={{ height: "100%" }}>
										<Text className="text-[14px] font-medium text-gray-500">Analytics</Text>
									</View>
								)}
							</TouchableOpacity>
						</View>

						<Text className="text-[14px] text-gray-600 leading-[22px] mb-6">
							{mockCampaign.description}
						</Text>

						<Image
							source={{ uri: mockCampaign.secondaryImage }}
							className="rounded-xl mb-6 bg-gray-200"
							style={{ width: width - 48, height: 200 }}
						/>

						<TouchableOpacity className="bg-black py-4 rounded-3xl mb-8">
							<Text className="text-white text-center font-semibold text-[15px]">
								Donate
							</Text>
						</TouchableOpacity>

						<Text className="text-[20px] font-bold text-gray-900 mb-4">
							Impact
						</Text>

						{mockCampaign.impact.map((item) => (
							<View
								key={item.id}
								className="flex-row bg-gray-50 rounded-xl p-2 mb-3 items-center shadow-lg shadow-gray-500/20 border border-gray-200"
							>
								<View className="w-16 h-16 bg-gray-100 rounded-xl items-center justify-center mr-4">
									<IconComponent type={item.icon} />
								</View>
								<View className="flex-1">
									<Text className="text-[15px] font-semibold text-gray-900 mb-1">
										{item.title}
									</Text>
									<Text className="text-[11px] text-gray-500">
										{item.subtitle}
									</Text>
									<MaskedView
										maskElement={
											<Text className="text-[15px] font-bold mt-2">
												{item.amount}
											</Text>
										}
									>
										<LinearGradient
											colors={["#ef4444", "#a855f7", "#3b82f6", "#38bdf8"]}
											start={{ x: 0, y: 0 }}
											end={{ x: 1, y: 0 }}
											style={{ width: "20%" }}
										>
											<Text style={{ opacity: 0 }} className="text-[15px] font-bold mt-2">
												{item.amount}
											</Text>
										</LinearGradient>
									</MaskedView>
								</View>
							</View>
						))}
					</View>
				</ScrollView>
			</ImageBackground>
		</View>
	);
}
