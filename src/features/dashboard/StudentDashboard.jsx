import { CiHome } from 'react-icons/ci'
import { FaGraduationCap } from 'react-icons/fa6'
import { LuFileSpreadsheet } from 'react-icons/lu'
import { CiCalendar } from 'react-icons/ci'
import { GiOpenBook } from 'react-icons/gi'
import BackHomeButton from '../../ui/BackHomeButton'
import Navbar from '../../ui/Navbar'
import { Link, NavLink, Outlet } from 'react-router-dom'
import Footer from '../../ui/Footer'
import { useBiodata } from '../../hook/useBiodata'
import { useAuthContext } from '../../context/AuthContextProvider'
import LogoutButton from '../../ui/LogoutButton'
import { useEffect, useState } from 'react'

export default function StudentDashboard () {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const [photoPath, setPhotoPath] = useState();
  console.log(photoPath)

  // All students biodata (array of objects)
  const { biodata = [] } = useBiodata()

  // Logged-in user from context
  const { user } = useAuthContext()

  // Find the logged-in student's biodata
  const authenticatedUser = biodata?.find(item => item.email === user.email)

  const fullName = authenticatedUser?.fullName

  // Generate initials if no photo
  const initials = fullName
    ?.split(' ')
    .map(name => name.slice(0, 1))
    .join('')
    .toUpperCase()
    .slice(0, 2)

  useEffect(
    function () {
      if (!authenticatedUser?.photo) return;
      setPhotoPath(authenticatedUser?.photo);
    },
    [authenticatedUser?.photo]
  )

  const studentDashboardLinks = [
    {
      id: 1,
      icon: <FaGraduationCap />,
      link: '/studentDashboard/biodata',
      title: 'Biodata'
    },
    {
      id: 2,
      icon: <GiOpenBook />,
      link: '/studentDashboard/courses',
      title: 'Courses'
    },
    {
      id: 3,
      icon: <LuFileSpreadsheet />,
      link: '/studentDashboard/grades',
      title: 'Grades'
    },
    {
      id: 4,
      icon: <CiCalendar />,
      link: '/studentDashboard/assignments',
      title: 'Assignments'
    }
  ]

  return (
		<>
			<div className="min-w-full min-h-screen flex flex-col min-[24.375rem]:w-[24.375rem] min-[40rem]:w-[4rem] min-[48rem]:w-[48rem] min-[64rem]:w-[64rem] min-[80rem]:w-[80rem]">
				<header className="fixed w-full z-50">
					<Navbar />
				</header>

				{/* Header */}
				<div className="min-w-full mt-16 flex items-center justify-center bg-indigo-100 pt-[0.75rem] pb-[0.75rem] min-[64rem]:min-h-[5.25rem] overflow-hidden">
					<div className="min-w-full flex items-center flex-col justify-between min-[64rem]:flex-row min-[64rem]:pl-[2rem] min-[64rem]:pr-[2rem]">
						{/* Student dashboard header */}
						<div className="flex items-center">
							<FaGraduationCap className="min-w-[1.95375rem] min-h-[2rem] text-indigo-400" />
							<div className="flex flex-col gap-1 ml-2">
								<h3 className="text-[1.5rem] font-lato font-bold text-[#111827]">
									Student Dashboard
								</h3>
								<p className="font-medium text-[0.875rem] text-[#4B5563]">
									Welcome back,
									<span className="pl-1 font-semibold text-indigo-500">
										{authenticatedUser?.fullName || "Student"}!
									</span>
								</p>
							</div>
						</div>

						{/* Avatar & Buttons */}
						<div className="flex items-center justify-between gap-3">
							{/* Avatar */}
							<div className="flex items-center gap-2">
								{photoPath ? (
									<img
										src={photoPath}
										alt="Student profile"
										className="w-10 h-10 rounded-full border shadow-xl"
									/>
								) : (
									<div className="w-10 h-10 rounded-full border text-indigo-400 bg-white font-bold flex items-center justify-center shadow-xl">
										{initials}
									</div>
								)}

								<div className="flex flex-col">
									<p className="font-medium text-[0.875rem] text-[#111827]">
										<span className="font-semibold text-indigo-500">
											{authenticatedUser?.fullName || "Student"}
										</span>
									</p>
									<p className="text-[0.75rem] text-indigo-400">
										{authenticatedUser?.studentId}
									</p>
								</div>
							</div>

							{/* Back home button */}
							<BackHomeButton studentDashboardStyle="shadow-sm bg-white border-indigo-300 hover:shadow-lg transition-all duration-300 hover:ring-2 hover:ring-indigo-400">
								<CiHome className="font-bold" />
							</BackHomeButton>

							{/* Logout button */}
							<LogoutButton />
						</div>
					</div>
				</div>

				{/* Links */}
				<div className="min-w-full bg-gray-500/20 p-2">
					<div className="flex flex-wrap gap-2 justify-around">
						{studentDashboardLinks.map((link) => (
							<NavLink
								key={link.id}
								to={link.link}
								className={({ isActive }) =>
									isActive
										? "flex items-center justify-center gap-2 bg-white text-black rounded-sm shadow-2xl px-4 py-2 hover:ring-2 hover:ring-indigo-400"
										: "flex items-center justify-center gap-2 bg-black text-white rounded-sm shadow-2xl px-4 py-2 hover:ring-2 hover:ring-indigo-400"
								}
							>
								{link.icon}
								<p className="font-bold text-[0.875rem] font-lato">
									{link.title}
								</p>
							</NavLink>
						))}
					</div>
				</div>

				{/* Content area */}
				<div className="mt-10 min-w-full">
					<Outlet />
				</div>

				<Footer />
			</div>
		</>
	);
}
