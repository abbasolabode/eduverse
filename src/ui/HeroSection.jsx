import { motion } from "framer-motion";
import UtiliButton from "./UtiliButton";
import ModalClipButton from "./ModalClipButton";

const bgHeroImage = "/images/building-2.jpg";

// Variants for staggering
const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { staggerChildren: 0.3 },
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 40 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.8, ease: "easeOut" },
	},
};

export default function HeroSection() {
	return (
		<div
			className="w-full min-h-screen flex flex-col justify-center items-center bg-cover bg-center bg-no-repeat"
			style={{ backgroundImage: `url(${bgHeroImage})` }}
		>
			{/* Animate container */}
			<motion.div
				className="flex flex-col items-center gap-10 text-center w-[90%] max-w-[80rem]"
				variants={containerVariants}
				initial="hidden"
				animate="visible"
			>
				{/* Animate heading & text */}
				<motion.div
					className="flex flex-col items-center gap-6"
					variants={itemVariants}
				>
					<motion.h1
						className="font-bold text-white text-3xl sm:text-5xl lg:text-6xl font-lato"
						variants={itemVariants}
					>
						Shape Your Future at <br />
						<span className="text-yellow-500">Campus Pathways</span>
					</motion.h1>

					<motion.p
						className="font-medium text-white text-lg sm:text-xl lg:text-2xl"
						variants={itemVariants}
					>
						Discover endless opportunities with our world-class education,
						cutting-edge research, and vibrant campus community.
					</motion.p>
				</motion.div>

				{/* Animate buttons */}
				<motion.div
					className="flex flex-col sm:flex-row gap-5 mt-6"
					variants={containerVariants}
				>
					<motion.div variants={itemVariants}>
						<UtiliButton
							heroBtnStyle="w-72 px-6 py-3 flex justify-center items-center"
							moveToApply="/apply"
						/>
					</motion.div>
					<motion.div variants={itemVariants}>
						<ModalClipButton heroBtnStyle="w-72 px-6 py-3 flex justify-center items-center backdrop-blur-sm" />
					</motion.div>
				</motion.div>
			</motion.div>
		</div>
	);
}
