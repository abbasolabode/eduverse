/* eslint-disable no-unused-vars */
import { CiMenuBurger } from 'react-icons/ci'
import { MdClose } from 'react-icons/md'
import { AiOutlineHome } from 'react-icons/ai'
import { FcAbout } from 'react-icons/fc'
import { GoBook } from 'react-icons/go'
import { PiNoteThin } from 'react-icons/pi'
import { CiLogin } from 'react-icons/ci'
import { FiUserPlus } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import Logo from './Logo'

const menuVariants = {
  hidden: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.5, ease: [0.25, 0.8, 0.25, 1] }
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.25, 0.8, 0.25, 1] }
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.5, ease: [0.25, 0.8, 0.25, 1] }
  }
}

/* Nav Links */
const navItems = [
  { id: 1, title: 'Home', url: '/', icon: <AiOutlineHome /> },
  { id: 2, title: 'Programs', url: '/programs', icon: <GoBook /> },
  { id: 3, title: 'About', url: '/about', icon: <FcAbout /> },
  { id: 4, title: 'Apply', url: '/apply', icon: <PiNoteThin /> },
  { id: 5, title: 'Login', url: '/login', icon: <CiLogin /> },
  { id: 6, title: 'Sign Up', url: '/signup', icon: <FiUserPlus /> }
]

export default function Navbar () {
  //useState for the opening & closing of the mobile menu
  const [isOpen, setIsOpen] = useState(false)

  return (
		<header className="min-w-full h-[4rem] bg-white fixed top-0 left-0 right-0 ring-2 ring-white/30 shadow-lg transition-shadow duration-300 z-50  min-[64rem]:w-[64rem] min-[64rem]:flex min-[64rem]:items-center min-[64rem]:justify-between min-[64rem]:pl-[2rem] min-[64rem]:pr-[2rem]">
			{/* Container For logo & button */}
			<div className="min-h-[2.25rem] py-[1rem] flex justify-between items-center">
				<Logo />

				{/* Button to open the menu for mobile */}
				<button
					className="flex w-[2rem] min-[64rem]:hidden min-h-[2rem] "
					onClick={() => setIsOpen(true)}
				>
					<CiMenuBurger className="w-full  min-h-full text-[2rem] transition-transform duration-300 hover:rotate-90" />
				</button>
			</div>

			{/* Mobile Menu */}
			<AnimatePresence>
				{isOpen && (
					<motion.div
						variants={menuVariants}
						initial="hidden"
						animate="visible"
						exit="exit"
						className="w-[20.9375rem] z-50 flex flex-col gap-6 fixed right-0 top-0 bg-gradient-to-r from-purple-50 to-blue-50 min-h-screen min-[64rem] min-[48rem]:w-[40rem] min-[48rem]:h-screen "
					>
						<>
							<div className="flex justify-between items-center px-4">
								<Logo mobileNavLogoStyle="w-[9.5rem] min-h-[1.75rem] text-[1rem]" />
								<button
									onClick={() => setIsOpen(false)}
									className="w-[2rem] min-h-[2rem] flex justify-center hover:text-red-500 items-center hover:border hover:rounded-md rounded-md hover:bg-gray-300 mt-3"
								>
									<MdClose />
								</button>
							</div>

							<nav className="min-w-full min-h-full ">
								<ul className="flex flex-col gap-1 min-[24.375rem]:gap-1 min-[24.375rem]:justify-between min-[24.375rem]:min-h-[30rem] min-[24.375rem]:pl-[1.5rem] min-[24.375rem]:pr-[1.5rem] min-[24.375rem]:pt-[1.5rem] min-[24.375rem]:pb-[1.5rem] min-[24.375rem]:items-start min-[40rem]:items-start ">
									{navItems.map((navItem) => (
										<li
											key={navItem.id}
											className="sm:w-[18.9275rem] min-h-[1.5rem] flex justify-center  min-[40rem]:justify-start"
										>
											<Link
												to={navItem.url}
												className="flex items-center gap-2 min-h-full rounded-[0.5rem] hover:bg-[#0F172A] "
											>
												<span className="w-[0.9375rem] min-h-[0.989375rem] text-[#0F172A]">
													{navItem.icon}
												</span>
												<p className="text-[1rem] font-medium font-poppins text-[#0F172A]">
													{navItem.title}
												</p>
											</Link>
										</li>
									))}
								</ul>
							</nav>
						</>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Desktop navigation */}
			<div className="hidden min-[64rem]:flex items-center  justify-end min-[64rem]:w-[64rem] overflow-hidden">
				<div className="items-center justify-around  min-[40rem]:flex min-[64rem]:w-[38.345625rem min-[64rem]:min-h-[2.5rem] gap-10 ">
					{navItems.map((item) => (
						<Link
							key={item.id}
							to={item.url}
							className={`${
								item.id == 1
									? "min-w-[5.9rem] min-[40rem]:w-[5.9rem]  font-medium rounded-md text-[#374151] hover:bg-[#0F172A] flex justify-center items-center pl-[1rem] pr-[1rem] pt-[0.5rem] pb-[0.5rem] "
									: ""
							} ${
								item.id == 2
									? "min-w-[7.310625rem] pl-[1rem] min-[40rem]:w-[7.310625rem] pr-[1rem] flex justify-center hover:bg-[#0F172A] items-center font-medium  pt-[0.5rem] pb-[0.5rem]"
									: ""
							}     flex items-center gap-1 min-w-[5rem] min-h-[2rem] text-[0.875rem] hover:bg-[#0F172A] text-[#374151] font-lato  pl-[1rem] pr-[1rem] pt-[0.5rem] pb-[0.5rem] font-medium`}
						>
							<span>{item.icon}</span>
							{item.title}
						</Link>
					))}
				</div>
			</div>
		</header>
	);
}
