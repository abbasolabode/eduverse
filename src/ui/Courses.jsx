import { useCourses } from '../hook/useCourses'
import Spinner from './Spinner'

export default function Courses () {
  const { courses = [], isLoading } = useCourses()

  if (isLoading)
    return (
      <Spinner loadingCourse='Please wait while loading your academic courses' />
    )

  return (
		<div className="min-w-full min-[24.375rem]:w-[23.375rem] pl-2 pr-2 pb-28 flex flex-col justify-center gap-4 bg-gradient-to-br from-blue-300/20 via-purple-300/20 to-pink-300/20 min-[40rem]:w-[40rem] min-[40rem]:grid min-[40rem]:grid-cols-2 min-[48rem]:w-[48rem] min-[64rem]:w-[60rem] min-[64rem]:mx-auto items-center min-[64rem]:pl-[2rem] min-[64rem]:pt-[2rem] min-[64rem]:pb-[2rem] min-[64rem]:pr-[2rem] min-[80rem]:w-[80rem] min-[80rem]:grid-cols-3 ">
			{courses.map((course) => (
				<div
					key={course?.id}
					className="w-full mt-4 rounded-md shadow-lg bg-white min-[24.375rem]:w-[23.375rem] flex flex-col gap-10 min-[40rem]:w-[18.375rem] min-[48rem]:w-[22.375rem] min-[64rem]:w-[29.125rem] min-[80rem]:w-[24.2rem]"
				>
					<div className="min-w-full flex flex-col gap-1 px-4 py-2">
						<h3 className=" text-[#020817] font-semibold font-lato text-[1.125rem] ">
							{course?.courseTitle}
						</h3>
						<p className="text-[#64748B] font-lato text-[0.875rem] font-semibold">
							{course?.courseCode}
						</p>
					</div>

					<div className="">
						<span className="flex justify-between gap-4 text-[0.875rem] font-lato px-4 py-2  bg-indigo-100">
							<p className=" text-[#64748B] font-normal">Instructor</p>
							<p className=" font-semibold  text-indigo-500">
								{course?.instructor}
							</p>
						</span>

						<span className="flex justify-between items-center gap-4 text-[0.875rem] px-4 py-2">
							<p className="text-[#64748B] font-normal">Credits</p>
							<p className="text-white font-semibold font-lato flex justify-center items-center rounded-full min-h-[1.5rem] min-w-[1.5rem] bg-indigo-500 shadow-sm">
								{course?.credits}
							</p>
						</span>

						<span className="flex justify-between gap-4 text-[0.875rem] px-4 py-2  bg-indigo-100">
							<p className=" text-[#64748B] font-normal">Schedule</p>
							<p className="text-[#020817] font-semibold font-lato  min-h-[1.3rem] min-w-[1.3rem] pl-0.5 pr-0.5 pt-0.5 pb-0.5 whitespace-nowrap">
								{course?.schedule}
							</p>
						</span>
					</div>
				</div>
			))}
		</div>
	);
}
