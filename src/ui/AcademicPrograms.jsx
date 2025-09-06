/* eslint-disable no-unused-vars */
import { FaGraduationCap } from "react-icons/fa6";
import { FaStar, FaUserFriends } from "react-icons/fa";
import { IoMdTime } from "react-icons/io";
import Navbar from "./Navbar";
import UtiliButton from "./UtiliButton";
import Footer from "./Footer";
import ReadyToBeginJourney from "./ReadyToBeginJourney";
import { useAcademicPrograms } from "../hook/useAcademicPrograms";
import Spinner from "./Spinner";
import { motion } from "framer-motion";

export default function AcademicPrograms() {
	const { academicPrograms = [], isLoadingAcademicPrograms } =
		useAcademicPrograms();

	//
	if (isLoadingAcademicPrograms) {
		return (
			<Spinner academicPrograms="Loading Academic Programs, Please wait..." />
		);
	}

	//
	if (!academicPrograms.length) {
		return (
			<div className="flex justify-center items-center min-h-screen">
				<p className="text-xl text-gray-600">
					No academic programs available right now.
				</p>
			</div>
		);
	}

	return (
		<div className="min-w-full min-h-screen flex flex-col gap-10 items-center overflow-hidden min-[40rem]:w-[40rem] min-[48rem]:w-[48rem] mb-10 ">
			{/* Navbar & Hero */}
			<div className="min-w-full bg-gradient-to-r from-blue-900/90 to-purple-900/100">
				<header>
					<Navbar />
				</header>

				<section className="mt-[7rem] min-w-full mx-auto pb-[2rem] pt-[2rem]">
					<div className="flex flex-col items-center gap-5 w-full">
						<FaGraduationCap className="w-[4rem] h-[4rem] text-yellow-500 mt-2" />
						<h1 className="text-[3rem] font-bold font-lato text-white min-[24.375rem]:text-2xl">
							Academic Programs
						</h1>
						<p className="text-[1.25rem] font-lato text-center text-white px-4 max-w-2xl">
							Discover world-class education programs designed to shape the
							leaders of tomorrow
						</p>
					</div>
				</section>
			</div>

			{/* Main Programs Section */}
			<main
				className="mx-auto w-full flex-1 flex flex-col items-center justify-center gap-6 pt-[4rem] 
        min-[24.375rem]:w-[24.375rem] min-[48rem]:w-[48rem] 
        min-[64rem]:w-[64rem] min-[64rem]:grid min-[64rem]:grid-cols-2 
        min-[80rem]:w-[80rem] min-[80rem]:grid-cols-3"
			>
				{academicPrograms.map((program, index) => (
					<motion.div
						key={program.id}
						className="flex flex-col items-center justify-center rounded-md border-white/40 border-4 shadow-xl p-6 
              min-[24.375rem]:w-[23.375rem] min-[40rem]:w-[38rem] min-[48rem]:w-[46rem] 
              min-[64rem]:w-[29rem] min-[80rem]:w-[24rem] bg-white"
						whileHover={{ scale: 1.05, y: -5 }}
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: index * 0.2, duration: 0.6, type: "spring" }}
					>
						{/* Top Info Row */}
						<div className="flex justify-between items-center w-full">
							<div className="flex gap-2">
								<p
									className={`px-2 py-1 rounded-full text-xs font-lato ${
										program.field !== "Technology"
											? "bg-gradient-to-r from-blue-100 to-purple-100 text-purple-600"
											: "bg-gradient-to-r from-blue-100 to-yellow-100 text-blue-600"
									}`}
								>
									{program.field}
								</p>
								<p className="px-2 py-1 rounded-full text-xs font-lato bg-gradient-to-r from-blue-300 to-purple-300 text-purple-700">
									{program.program}
								</p>
							</div>
							<div className="flex items-center gap-2">
								<FaStar className="text-yellow-500" />
								<p className="font-lato font-medium">
									{Number((program.rating / 10).toFixed(1))}
								</p>
							</div>
						</div>

						{/* Course Info */}
						<div className="mt-3 w-full">
							<p className="font-lato text-[#020817] text-[1.25rem] font-bold">
								{program.course}
							</p>
							<p className="text-[#4B5563] text-sm font-lato">
								{program.detail}
							</p>
							<div className="flex justify-between mt-3 text-sm text-[#020817]">
								<span className="flex items-center gap-2">
									<IoMdTime className="text-[#4B5563]" />
									<p>
										{program.duration}{" "}
										{program.duration >= 18 ? "months" : "years"}
									</p>
								</span>
								<span className="flex items-center gap-2">
									<FaUserFriends className="text-[#4B5563]" />
									<p>{program.numEnrollment}+</p>
								</span>
							</div>
						</div>

						{/* Highlights */}
						<div className="mt-4 w-full">
							<p className="font-medium font-lato text-[#111827]">
								{program.programHeader}:
							</p>
							<div className="flex flex-wrap gap-2 mt-2">
								{[
									program.highlight1,
									program.highlight2,
									program.highlight3,
									program.highlight4,
								]
									.filter(Boolean)
									.map((highlight, i) => (
										<p
											key={i}
											className="px-3 py-1 border-2 border-white rounded-full text-xs font-semibold shadow-lg text-[#020817] bg-gray-50"
										>
											{highlight}
										</p>
									))}
							</div>
						</div>

						{/* CTA Button */}
						<div className="mt-6 w-full">
							<UtiliButton
								academicProgramStyle="min-w-full rounded-md py-2 text-white flex justify-center hover:bg-purple-700 transition-all bg-gradient-to-r from-blue-600 to-purple-700"
								moveToApply="/apply"
							/>
						</div>
					</motion.div>
				))}
			</main>

			{/* Footer */}
			<div className="min-w-full">
				<ReadyToBeginJourney academicProgramStyleForReadyToBegin="bg-gradient-to-r from-green-600 to-blue-600 " />
				<Footer />
			</div>
		</div>
	);
}
