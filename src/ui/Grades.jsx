export default function Grades() {
	return (
		<div className="min-w-full flex flex-col gap-6 items-center  min-[24.375rem]:w-[23.25rem] min-[24.375rem]:pl-2 min-[24.375rem]:pr-2 min-[24.375rem]:pt-3 min-[24.375rem]:pb-3 min-[40rem]:w-[37.875rem] min-[40rem]:pl-[1rem] min-[40rem]:pr-[1rem] min-[64rem]:w-[59.875rem] min-[80rem]:w-[76rem] ">
			<div className="w-full shadow-lg bg-white rounded-md min-[64rem]:w-[60rem] min-[80rem]:w-[76rem]  border border-gray-300">
				<div className=" flex justify-between items-center p-4">
					<span className="flex flex-col gap-2">
						<h3 className="text-[1.5rem] text-[#020817] font-lato font-semibold">
							Advanced Mathematics
						</h3>
						<p className="text-[#64748B] text-[0.875rem] font-lato font-semibold">
							MATH301
						</p>
					</span>

					<p className="rounded-full border font-lato min-h-[1.5rem] w-[1.5rem] text-center font-bold bg-indigo-500 text-white ">
						A
					</p>
				</div>

				<div className="flex justify-between items-center text-white font-medium bg-indigo-400 p-4 border-t ">
					<div className="flex flex-col gap-2 font-lato">
						<p>Midterm:</p>
						<p>85%</p>
					</div>

					<div>
						<p>Assignments:</p>
						<p>92%</p>
					</div>

					<div>
						<p>Final:</p>
						<p>88%</p>
					</div>

					<div>
						<p>Overall:</p>
						<p>A-</p>
					</div>
				</div>
			</div>

			{/* Recent Grade Updates */}
			<div className="w-full min-[40rem]:w-[37.875rem] shadow-xl border border-gray-200 bg-white/90 min-[24.375rem]:w-[23.25rem] pl-[1.5rem] pr-[1.5rem] pb-[1.5rem] pt-[1.5rem] rounded-md min-[64rem]:w-[59.875rem] min-[80rem]:w-[76rem]">
				<div className="min-[24.375rem]: flex flex-col gap-2 min-[80rem]:w-[76rem]">
					<div className=" flex flex-col gap-1">
						<h2 className="text-[1.5rem] font-semibold">
							Recent Grade Updates
						</h2>
						<p className="text-sm">Your latest grades from lecturers</p>
					</div>

					<div className="flex flex-col gap-3 border pl-4 pt-4 pr-4 pb-4 rounded-md bg-green-50 border-green-400 min-[64rem]:w-[56.875rem] min-[80rem]:w-[70rem]">
						<div className="min-[24.375rem] flex items-center min-[40rem]:w-[21.5rem] gap-2">
							<span className="min-[24.375rem]:w-[13rem] font-semibold min-[40rem]:whitespace-nowrap">
								Advanced Mathematics - <br /> Final Exam
							</span>
							<p className="min-[24.375rem]: font-semibold w-[4.875rem] text-center rounded-full py-0.5 px-2.5 border text-xs border-gray-300">
								MATH301
							</p>
						</div>

						<div className="w-full min-[40rem]:flex min-[40rem]:gap-27 min-[64rem]:justify-between min-[64rem]:w-[52.875rem] min-[80rem]:w-[65rem]">
							<div className="flex flex-col">
								<span className="text-sm font-semibold text-[#6B7280]">
									Dr. Smith
								</span>
								<span className="text-xs text-[#6B7280]">
									Feedback Excellent work on problem solving technique
								</span>
							</div>

							<div className="flex gap-3 items-center min-[24.375rem]:w-[6.11rem]">
								<span className="inline-flex items-center justify-center min-h-2.5 px-4 py-0.5 rounded-full border text-sm text-white font-semibold bg-green-800">
									A
								</span>

								<p className="text-sm whitespace-nowrap text-[#6B7280]">
									2 hours ago
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
