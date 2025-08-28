import UtiliButton from "./UtiliButton";

export default function ReadyToBeginJourney({
	academicProgramStyleForReadyToBegin,
}) {
	//UseNavigate for navigating programatically

	return (
		<div
			className={`min-w-full flex flex-col items-center overflow-hidden mx-auto bg-gradient-to-r from-blue-600 to-purple-700 ${academicProgramStyleForReadyToBegin} min-[24.375rem]:min-h-[18rem] min-[24.375rem]:pt-[3rem] min-[24.375rem]:w-[24.375rem] min-[24.375rem]:pb-[3rem] min-[40rem]:w-[40rem] min-[40rem]:h-[23rem] min-[64rem]:w-[13.5rem] min-[96rem]:w-[96rem]`}
		>
			<div className="flex flex-col gap-1 min-[24.375rem]:w-[20.375rem] min-[40rem]:w-[40rem] items-center ">
				<h2 className="text-[2.25rem] font-semibold font-poppins text-center text-white min-[24.375rem]:text-2xl min-[24.375rem]:px-4 min-[24.375rem]:font-bold min-[24.375rem]:min-h-[4rem] min-[40rem]:text-[1.875rem]">
					Ready to Begin Your Journey
				</h2>
				<p className="min-h-[3.5rem] md:min-w-[43rem] md:min-h-[3.5rem] md:pl-[1rem] md:pr-[1rem] text-[1.25rem] text-center font-lato text-white min-[24.375rem]:w-[20.375rem] min-[24.375rem]:min-h-[5.25rem]  min-[24.375rem]:pl-[1rem] min-[24.375rem]:pr-[1rem] min-[24.375rem]:text-lg min-[40rem]:w-[37rem] min-[64rem]:w-[64rem] min-[64rem]:font-medium">
					Join thousands of students who have transformed their lives through
					their quality education
				</p>
			</div>

			{/* Button */}
			<div className=" min-[24.375rem]:w-[20.375rem]  min-[24.375rem]:mt-6 min-[40rem]:w-[37rem]">
				<div
					className="flex items-center justify-center gap-3  min-[24.375rem]:flex  min-[24.375rem]:flex-col min-[24.375rem]:w-[20.375rem] min-[40rem]:flex-row min-[40rem]:w-[37rem]
                "
				>
					{/* Apply Today button */}
					<UtiliButton
						applyTodaybtnStyle="min-[24.375rem]:w-[20.375rem] min-[24.375rem]:pt-[0.75rem] min-[24.375rem]:pb-[0.75rem] min-[24.375rem]:pl-[1.5rem] min-[24.375rem]:pr-[1.5rem] min-[24.375rem]:flex min-[24.375rem]:justify-center "
						moveToApply="/apply"
					>
						<p className="font-semibold ">Apply Today</p>
					</UtiliButton>

					{/* View programs button */}
					<UtiliButton
						classViewProgramStyle="bg-blue-200 opacity-70 hover:bg:bg-blue-500 min-[24.375rem]:w-[20.375rem] min-[24.375rem]:pt-[0.75rem] min-[24.375rem]:pb-[0.75rem] min-[24.375rem]:pl-[1.5rem] min-[24.375rem]:pr-[1.5rem] min-[24.375rem]:flex min-[24.375rem]:justify-center "
						moveToPrograms="/programs"
					>
						<p className="font-semibold">View Programs</p>
					</UtiliButton>
				</div>
			</div>
		</div>
	);
}
