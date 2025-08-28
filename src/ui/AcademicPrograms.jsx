/* eslint-disable no-unused-vars */
import { FaGraduationCap } from 'react-icons/fa6'
import { FaStar } from 'react-icons/fa'
import { IoMdTime } from 'react-icons/io'
import { FaUserFriends } from 'react-icons/fa'
import Navbar from './Navbar'
import UtiliButton from './UtiliButton'
import Footer from './Footer'
import ReadyToBeginJourney from './ReadyToBeginJourney'
import { useAcademicPrograms } from '../hook/useAcademicPrograms'
import Spinner from './Spinner'

export default function AcademicPrograms () {
  const { academicPrograms = [], isLoadingAcademicPrograms } =
    useAcademicPrograms()

  //Load a spinner while fetching data
  if (isLoadingAcademicPrograms)
    return (
      <Spinner academicPrograms='Loading Academic Programs, Please wait...' />
    )

  return (
		<div className="min-w-full min-h-screen flex flex-col items-center overflow-hidden min-[40rem]:w-[40rem] min-[48rem]:w-[48rem] ">
			{/* Navbar & Hero Section - Now takes full width up to 48rem at md breakpoint */}
			<div className="min-w-full bg-gradient-to-r from-blue-900/90 to-purple-900/100 min-[24.375rem]:[24.375rem] min-[24.375rem]:w-[24.375rem] min-[40rem]:w-[40rem]  ">
				<header>
					<Navbar />
				</header>

				{/* Hero Section */}
				<section className="mt-[7rem] min-w-full mx-auto min-[24.375rem]:pb-[2rem] min-[24.375rem]:pt-[2rem] min-[40rem]:w-[12.25rem] ">
					<div className="min-w-full flex flex-col items-center justify-start lg:items-center gap-5 min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-h-[9.75rem] min-[40rem]:w-[40rem] min-[40rem]:min-h-[12.25rem]">
						<div>
							<FaGraduationCap className="w-[4rem] min-h-[4rem] text-yellow-500 mt-2" />
						</div>
						<h1 className="text-[3rem] font-bold font-lato text-white min-[24.375rem]:text-2xl">
							Academic Programs
						</h1>
						<p className="text-[1.25rem] font-lato  text-center text-white min-[24.375rem]:text-[1rem] min-[40rem]:w-[38rem] min-[40rem]:pl-[1rem] min-[40rem]:pr-[1rem]">
							Discover world-class education programs designed to shape the
							leaders of tomorrow
						</p>
					</div>
				</section>
			</div>

			{/* Main Content - Courses Section */}
			<main className=" min-[40rem]:bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-100 min-[96rem]:bg-white  min-w-full flex-1 flex flex-col items-center justify-center gap-6  pt-[4rem] min-[24.375rem]:w-[24.375rem] min-[24.375rem]:pt-[2rem] min-[24.375rem]:pb-[2rem] min-[24.375rem]:pl-[0.5rem] min-[24.375rem]:pr-[0.5rem] min-[48rem]:w-[48rem] min-[64rem]:w-[64rem] min-[64rem]:grid min-[64rem]:grid-cols-2 min-[64rem]:pl-[2rem] min-[64rem]:pr-[2rem] min-[64rem]:pt-[4rem] min-[64rem]:pb-[4rem] min-[80rem]:w-[80rem] min-[80rem]:grid-cols-3 min-[96rem]:min-w-[76rem] [96rem]:pr-[2rem] min-[96rem]:pt-[4rem] min-[96rem]:pb-[4rem] min-[96rem]:gap-[1rem]">
				{academicPrograms?.map((program) => (
					<div
						key={program.id}
						className=" flex flex-col items-center rounded-md border-white/40 md:min-h-[20rem] hover:shadow-xl shadow-2xl hover:duration-300 hover:animation hover:transition-all border-4 min-[24.375rem]:w-[23.375rem] min-[24.375rem]:pt-[1.5rem] min-[24.375rem]:pb-[1rem] min-[24.375rem]:pl-[1.5rem] min-[24.375rem]:pr-[1.5rem] min-[40rem]:w-[38rem] min-[48rem]:w-[46rem] min-[48rem]:pl-[1.5rem] min-[48rem]:pr-[1.5rem] min-[48rem]:pt-[1rem] min-[48rem]:pb-[1rem] min-[64rem]:w-[29rem]  min-[80rem]:w-[24rem]  "
					>
						<div className=" flex justify-between items-center min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[64rem]:w-[26rem] min-[64rem]:min-h-[1.375rem] min-[80rem]:w-[21rem] min-[80rem]:">
							<div className="flex gap-1 min-[24.375rem]:w-[17.5rem] ">
								<p
									className={` rounded-full text-xs whitespace-nowrap flex justify-center font-lato min-[24.375rem]:text-[0.6rem] min-[24.375rem]:w-[4.5rem] min-[24.75rem]:pl-[0.75rem] min-[24.375rem]:pr-[0.75rem] min-[24.375rem]:flex min-[24.375rem]:justify-center min-[24.375rem]:items-center min-[24.375rem]:pl-2 ${
										program.field !== "Technology"
											? "bg-gradient-to-r from-blue-100 to-purple-100 font-medium text-purple-300"
											: "bg-gradient-to-r from-blue-100 to-yellow-100 font-medium text-blue-500"
									}`}
								>
									{program.field}
								</p>
								<p className=" whitespace-nowrap rounded-full font-lato flex justify-center items-center text-center bg-gradient-to-r from-blue-300 to-purple-300 font-medium text-xs text-purple-500 min-[24.375rem]:text-[0.65rem]  min-[24.75rem]:pl-[0.75rem] min-[24.375rem]:pr-[0.75rem] min-[24.375rem]:flex min-[24.375rem]:justify-center min-[24.375rem]:items-center min-[24.375rem]:pl-2 ">
									{program.program}
								</p>
							</div>

							<div className="flex justify-end gap-2 items-center ">
								<span>
									<FaStar className="text-yellow-500" />
								</span>
								<p className="font-lato font-medium">
									{Number((program.rating / 10).toFixed(1))}
								</p>
							</div>
						</div>
						<div className=" min-[24.375rem]: min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[64rem]:w-[26rem]  min-[80rem]:w-[24rem] min-[80rem]:pt-[1.5rem] min-[80rem]:pb-[1.5rem] min-[80rem]:pr-[1.5rem] min-[80rem]:pl-[1.5rem]">
							<p className="font-lato text-[#020817] text-[1.25rem] font-bold md:font-semibold">
								{program.course}
							</p>
							<p className="text-[#4B5563] text-[0.875rem] font-lato  ">
								{program.detail}
							</p>
							<div className="flex mt-2  min-[24.375rem]:gap-3 min-[40rem]:gap-[13rem] ">
								<span className="flex items-center gap-2 ">
									<IoMdTime className="w-[1rem] min-h-[1rem] text-[#4B5563]" />
									<p className="text-[0.875rem] font-lato font-medium text-[#020817]  ">
										{program.duration}
										{program.duration >= 18 ? "months" : "years"}
									</p>
								</span>
								<span className="flex gap-2 items-center  ">
									<FaUserFriends className="w-[1rem] min-h-[1rem] text-[#4B5563]" />
									<p className="text-[0.875rem] font-lato font-medium text-[#020817]">
										{program.numEnrollment}+
									</p>
								</span>
							</div>

							<div className=" mt-[1rem] flex flex-col gap-3 ">
								<p className=" font-medium font-lato text-[#111827]">
									{program.programHeader}:
								</p>
								<span className="flex gap-2 flex-wrap ">
									<p className="whitespace-nowrap border-2 border-white text-[0.75rem] text-[#020817] rounded-full font-semibold shadow-lg min-[24.375rem]:w-[10rem] min-[24.375rem]:flex min-[24.375rem]:justify-center">
										{program.highlight1}
									</p>
									<p
										className="whitespace-nowrap border-2 border-white text-[0.75rem] text-[#020817] rounded-full font-semibold shadow-lg min-[24.375rem]:w-[8rem] min-[24.375rem]:flex
							min-[24.375rem]:justify-center"
									>
										{program.highlight2}
									</p>
									<p
										className=" whitespace-nowrap border-2 border-white text-[0.75rem] text-[#020817] rounded-full font-semibold shadow-lg min-[24.375rem]:w-[7rem] min-[24.375rem]:flex
							min-[24.375rem]:justify-center"
									>
										{program.highlight3}
									</p>
									<p
										className="whitespace-nowrap border-2 border-white text-[0.75rem] text-[#020817] rounded-full font-semibold shadow-lg min-[24.375rem]:w-[7rem] min-[24.375rem]:flex
							min-[24.375rem]:justify-center"
									>
										{program.highlight4}
									</p>
								</span>
							</div>
						</div>

						<div className="flex min-h-[5rem] items-center min-[24.375rem]:w-[20rem] min-[24.375rem]:min-h-[2.2rem] mt-6 min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[64rem]:w-[26rem] min-[80rem]:w-[24rem] min-[80rem]:pr-[1.5rem] min-[80rem]:pl-[1.5rem]">
							<UtiliButton
								academicProgramStyle="rounded-md flex min-w-full justify-center text-white hover:bg-purple-700 cursor transition-all bg-gradient-to-r from-blue-600 to-purple-700 min-[24.375rem]:w-[20rem] min-[24.375rem]:min-h-[2.2rem] min-[40rem]:w-[35rem] min-[40rem]:min-h-[2.5rem] min-[48rem]:w-[43rem]  min-[64rem]:w-[26rem] min-[80rem]:w-[24rem]"
								moveToApply="/apply"
							/>
						</div>
					</div>
				))}
			</main>

			{/* Footer Section */}
			<div className=" min-w-full">
				<ReadyToBeginJourney academicProgramStyleForReadyToBegin="bg-gradient-to-r from-green-600 to-blue-600 " />
				<Footer />
			</div>
		</div>
	);
}
