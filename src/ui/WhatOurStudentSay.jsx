import { useState } from "react";
import {
	MdOutlineKeyboardArrowLeft,
	MdOutlineKeyboardArrowRight,
} from "react-icons/md";

const slides = [
	{
		id: 1,
		image: "/images/testimonial1.webp",
		name: "Sarah Johnson",
		course: "Computer Science Graduate",
		quote:
			"The program exceeded my expectations. The faculty support and research opportunities were incredible.",
	},
	{
		id: 2,
		image: "/images/testimonial2.webp",
		name: "Michael Chen",
		course: "Business Administration Student",
		quote:
			"Campus Pathways provided me with the skills and network I needed for my career.",
	},
	{
		id: 3,
		image: "/images/testimonial3.webp",
		name: "Peter Craig",
		course: "Banking Finance Student",
		quote:
			"Campus Pathways provided me with the skills and network I needed for my career.",
	},
	{
		id: 4,
		image: "/images/testimonial4.webp",
		name: "Abbas Olabode",
		course: "Software Engineering student",
		quote:
			"Campus Pathways provided me with the skills and network I needed for my career.",
	},
];

export default function WhatOurStudentSay() {
	//The state storing the index of the current element.. The state has 0 by default
	const [currentIndex, setCurrentIndex] = useState(0);

	//The function responsible for previous sliding
	const goToPrevious = () => {
		//Checking if the value of the currentIndex is === 0
		const isFirstSlide = currentIndex === 0;
		//If the value of the currentIndex is TRUE i.e first slide (which is 0), then move to the last slide otherwise go to previous slide
		const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
		//update the state with the new value
		setCurrentIndex(newIndex);
	};

	//The function responsible for moving to the next slide
	const goToNext = () => {
		//If the value of the currentSlide is === to the last slide move to the first slide
		const isLastSlide = currentIndex === slides.length - 1;
		//Checking if isLastSlide is TRUE(if the )
		const newIndex = isLastSlide ? 0 : currentIndex + 1;
		//update the state with the new value
		setCurrentIndex(newIndex);
	};

	return (
		<div className="min-w-full items-center flex flex-col gap-7 bd-gradient-to-r min-[24.375rem]:w-[24.375rem] min-[24.375rem]:min-h-[31.875rem] min-[24.375rem]:pt-[3rem] min-[24.375rem]:pb-[3rem] bg-gradient-to-r from-cyan-50 to-blue-100 min-[40rem]:w-[40rem] min-[96rem]:w-[96rem]">
			<div className="flex flex-col justify-center items-center min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[6.25rem] min-[24.375rem]:text-2xl min-[40rem]:w-[37rem] gap-5 min-[40rem]:min-h-[6.75rem] min-[80rem]:w-[76rem]  ">
				<h2 className="text-[2.25rem] font-semibold font-lato text-[#111827] min-h-[2.5rem] min-[24.375rem]:text-2xl text-center lg:font-bold min-[40rem]:font-bold min-[40rem]:text-3xl  min-[80rem]:text-[2.25rem]">
					What Our Students Say
				</h2>
				<p className="text-[#4B5563] text-[1.25rem] text-center  min-[80rem]:text-[1.25rem] ">
					Hear from our community of successful graduates and current students
				</p>
			</div>

			{/* Slider */}
			<div className="relative bg-gradient-to-b from-cyan-400 to-blue-600 rounded-xl p-6 shadow-2xl min-[24.375rem]:w-[23rem] min-[24.375rem]:min-h-[10rem] min-[40rem]:min-h-[18rem] min-[40rem]:min-w-[37rem] min-[80rem]:w-[45rem] min-[80rem]:min-h-[20.25rem]">
				{/* Left Arrow Button */}
				<button
					onClick={goToPrevious}
					className="absolute left-4 min-[24.375rem]:left-1 z-10  top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/40 dark:hover:bg-white/40 text-white dark:text-zinc-200 p-2 rounded-full shadow-md hover:scale-110 transition-all duration-300 "
					aria-label="Previous slide"
				>
					<MdOutlineKeyboardArrowLeft size={24} />
				</button>

				{/* Slide Content */}
				<div className=" p-4">
					<div className="flex justify-center items-center min-h-[5rem] ">
						<img
							src={slides[currentIndex].image}
							alt={slides[currentIndex].name}
							className="w-[4rem] h-[4rem] rounded-full object-cover"
						/>
					</div>
					<div className="text-[0.875rem] flex flex-col gap-3  min-h-[6rem]">
						<p className="font-medium text-center  text-white font-poppins">
							"{slides[currentIndex].quote}"
						</p>
						<div className="text-center">
							<p className="font-medium text-black">
								{slides[currentIndex].name}
							</p>
							<p className="font-medium text-[#4B5563]">
								{slides[currentIndex].course}
							</p>
						</div>
					</div>
				</div>

				{/* Right Arrow Button */}
				<button
					onClick={goToNext}
					className="absolute right-4 min-[24.375rem]:right-1 bg-black/30 sm:right-[-1rem] z-10 md:right-1 lg:right-1 top-1/2 transform -translate-y-1/2 hover:bg-black/40 dark:hover:bg-white/40 text-white dark:text-zinc-200 p-2 rounded-full shadow-md hover:scale-110 transition-all duration-300 "
					aria-label="Next slide"
				>
					<MdOutlineKeyboardArrowRight size={24} />
				</button>
			</div>
		</div>
	);
}
