import { FaUserFriends } from "react-icons/fa";
import { FaBookOpen } from "react-icons/fa6";
import { GiAchievement } from "react-icons/gi";
import { motion } from "framer-motion";

const whyPathways = [
	{
		id: 1,
		title: "World-Class Education",
		content: "Access to cutting-edge curriculum and industry-leading faculty",
		icon: <FaBookOpen className="text-white text-2xl" />,
	},
	{
		id: 2,
		title: "Research Excellence",
		content: "Engage in groundbreaking research across multiple disciplines",
		icon: <GiAchievement className="text-white text-2xl" />,
	},
	{
		id: 3,
		title: "Career Support",
		content: "Comprehensive career services and industry connections",
		icon: <FaUserFriends className="text-white text-2xl" />,
	},
];

// Variants for the card animation
const cardVariants = {
	hidden: { opacity: 0, y: 40 },
	visible: (i) => ({
		opacity: 1,
		y: 0,
		transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
	}),
};

export default function WhyChoosePathways() {
	return (
		<main className="min-w-full bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex flex-col items-center min-[24.375rem]:w-[24.375rem] min-[24.375rem]:pt-[3rem] min-[24.375rem]:pb-[3rem] min-[40rem]:w-[40rem] min-[64rem]:min-h-[24.125rem] min-[64rem]:pt-[5rem] min-[64rem]:pb-[5rem] min-[80rem]:w-[80rem] min-[80rem]:min-h-[24.125rem] min-[96rem]:w-[96rem]">
			{/* Header section */}
			<div className="min-w-full text-center px-4 pb-16 min-[40rem]:w-[37rem] min-[40rem]:min-h-[3.75rem] flex flex-col items-center min-[80rem]:w-[76rem]">
				<h2 className="text-4xl font-bold text-[#111827] min-[24.375rem]:w-[20.375rem] min-[24.375rem]:min-h-[4rem] min-[24.375rem]:pl-[1rem] min-[24.375rem]:pr-[1rem] min-[24.375rem]:text-2xl min-[40rem]:w-[35rem]  min-[80rem]:w-full   min-[80rem]:text-4xl">
					Why Choose Campus Pathways?
				</h2>
				<p className="text-xl text-[#4b5563] min-[24.375rem]:w-[22.375rem] min-[24.375rem]:h-[5.25rem] min-[24.375rem]:text-[1.125rem] min-[24.375rem]:pl-[1rem] min-[24.375rem]:pr-[1rem] min-[40rem]:w-[35rem]  min-[80rem]:w-[42rem]">
					Experience excellence in education with our comprehensive programs{" "}
					<br /> and world-class facilities
				</p>
			</div>

			{/* Centered Cards */}
			<motion.div
				className="min-w-full space-y-4 flex flex-col md:flex-row gap-4 justify-center items-center min-[64rem]:w-[60rem] min-[48rem]:w-[45rem]  min-[80rem]:gap-1  min-[80rem]:w-[76rem]"
				initial="hidden"
				animate="visible"
			>
				{whyPathways.map((item, i) => (
					<motion.div
						key={item.id}
						custom={i}
						variants={cardVariants}
						whileHover={{
							scale: 1.05,
							y: -8,
							boxShadow: "0px 12px 25px rgba(0,0,0,0.15)",
						}}
						className="min-h-[10.825rem] rounded-lg shadow-lg bg-white mx-4 min-[40rem]:w-[37rem] 
              transform transition-transform duration-300 ease-in-out 
              cursor-pointer relative z-10"
					>
						<div className="h-full flex flex-col items-center justify-around p-6 gap-4">
							<motion.div
								whileHover={{ rotate: 12, scale: 1.1 }}
								transition={{ type: "spring", stiffness: 300 }}
								className="w-12 h-12 rounded-md flex justify-center items-center bg-gradient-to-br from-blue-500 to-purple-600"
							>
								{item.icon}
							</motion.div>

							<div className="text-center flex-col items-center justify-center">
								<h3 className="text-xl font-semibold  text-[#020817] ">
									{item.title}
								</h3>
								<p className="text-sm text-[#4B5563] mt-2 ">{item.content}</p>
							</div>
						</div>
					</motion.div>
				))}
			</motion.div>
		</main>
	);
}
