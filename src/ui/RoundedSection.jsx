import { FaUserFriends } from "react-icons/fa";
import { FaBookOpen } from "react-icons/fa6";
import { GiAchievement } from "react-icons/gi";
import { FaLocationDot } from "react-icons/fa6";
import { motion } from "framer-motion";

const roundedSectionIcons = [
	{
		id: 1,
		number: "25,000+",
		title: "Students Enrolled",
		icon: <FaUserFriends />,
	},
	{
		id: 2,
		number: "200+",
		title: "Degree Programs",
		icon: <FaBookOpen />,
	},
	{
		id: 3,
		number: "1,500+",
		title: "Faculty Members",
		icon: <GiAchievement />,
	},
	{
		id: 4,
		number: "50+",
		title: "Research Centers",
		icon: <FaLocationDot />,
	},
];

// Animation variants
const cardVariants = {
	hidden: { opacity: 0, y: 40 },
	visible: (i) => ({
		opacity: 1,
		y: 0,
		transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
	}),
};

export default function RoundedSection() {
	return (
		<main className="min-w-full flex justify-center items-center container mx-auto bg-gradient-to-r from-green-50 to-blue-50 min-[24.375rem]:w-[24.375rem] overflow-hidden min-[40rem]:w-[40rem] min-[80rem]:w-[80rem] min-[96rem]:w-[96rem]">
			<motion.div
				className="grid gap-8 justify-items-center min-[24.375rem]:grid min-[24.375rem]:grid-cols-2 min-[24.375rem]:pt-[3rem] min-[24.375rem]:pb-[3rem] min-[40rem]:w-[37rem] min-[40rem]:min-h-[19rem] min-[80rem]:w-[80rem] min-[80rem]:min-h-[9.25rem] min-[80rem]:flex min-[80rem]:justify-center min-[80rem]:items-center"
				initial="hidden"
				animate="visible"
			>
				{roundedSectionIcons.map((item, i) => (
					<motion.div
						key={item.id}
						custom={i}
						variants={cardVariants}
						whileHover={{
							scale: 1.08,
							y: -8,
							boxShadow: "0px 10px 25px rgba(0,0,0,0.15)",
						}}
						className="w-[17.5rem] h-[9.25rem] flex flex-col items-center justify-center gap-4 
              min-[24.375rem]:w-[10.6875rem] min-[24.375rem]:min-h-[6.75rem]  
              min-[80rem]:w-[17.5rem] 
              bg-white rounded-xl shadow-md 
              transition-all duration-500 ease-in-out 
              hover:bg-gradient-to-br hover:from-green-50 hover:to-blue-50"
					>
						{/* Icon Container */}
						<motion.div
							whileHover={{ rotate: 12 }}
							transition={{ duration: 0.4 }}
							className="w-16 h-16 rounded-full flex justify-center items-center 
                bg-gradient-to-br from-blue-500 to-purple-700 
                min-[24.375rem]:w-[3rem] min-[24.375rem]:h-[3rem]  
                min-[80rem]:w-[4rem] min-[80rem]:h-[4rem]"
						>
							<span className="text-white text-2xl">{item.icon}</span>
						</motion.div>

						{/* Text Content */}
						<div className="w-full text-center flex flex-col gap-2">
							<h2
								className="w-full font-semibold text-3xl text-[#111827]
                min-[24.375rem]:text-[1.25rem]  
                min-[80rem]:text-[1.875rem]"
							>
								{item.number}
							</h2>
							<p
								className="w-full text-[#4B5563] 
                  min-[24.375rem]:text-sm  
                  min-[80rem]:text-[1rem]"
							>
								{item.title}
							</p>
						</div>
					</motion.div>
				))}
			</motion.div>
		</main>
	);
}
