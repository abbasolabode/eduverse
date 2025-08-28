import { FaUserFriends } from 'react-icons/fa'
import Navbar from './Navbar'
import Footer from './Footer'
import { FaBookOpen } from 'react-icons/fa6'
import { GiAchievement } from 'react-icons/gi'
import { FaGlobe } from 'react-icons/fa6'
import { MdOutlineWifiTethering } from 'react-icons/md'
import { CiHeart } from 'react-icons/ci'
import { CiStar } from 'react-icons/ci'
import { GrTrophy } from 'react-icons/gr'

const cards = [
  {
    id: 1,
    icon: <FaUserFriends />,
    number: 25000,
    title: 'Students Enrolled'
  },
  {
    id: 2,
    icon: <FaBookOpen />,
    number: 150,
    title: 'Programs Offered'
  },
  {
    id: 3,
    icon: <GiAchievement />,
    number: 75,
    title: 'Years of Excellence'
  },
  {
    id: 4,
    icon: <FaGlobe />,
    number: 80,
    title: 'Countries Represented'
  }
]

const schoolAim = [
  {
    id: 1,
    url: '/images/graduate2.jpg',
    header: 'Our Mission',
    purpose:
      'To provide transformative educational experiences that empower students to become innovative leaders, critical thinkers, and global citizens who make meaningful contributions to society. We are dedicated to fostering an inclusive learning environment that celebrates diversity and promotes academic excellence.'
  },
  {
    id: 2,
    url: '/images/graduate1.jpg',
    header: 'Our Vision',
    purpose:
      'To be recognized as a world-class institution that sets the standard for educational innovation, research excellence, and student success. We envision a future where our graduates lead positive change in their communities and industries around the globe.'
  }
]

const coreValueCards = [
  {
    id: 1,
    icon: <MdOutlineWifiTethering />,
    header: 'Excellence',
    text: 'We strive for academic excellence and innovation in everything we do.'
  },
  {
    id: 2,
    icon: <CiHeart />,
    header: 'Integrity',
    text: 'We uphold the highest standards of honesty and ethical behavior.'
  },
  {
    id: 3,
    icon: <CiStar />,
    header: 'Innovation',
    text: 'We embrace new ideas and technologies to enhance learning.'
  },
  {
    id: 4,
    icon: <GrTrophy />,
    header: 'Achievement',
    text: "We celebrate success and support every student's journey to greatness."
  }
]

const whyChoosePathways = [
  {
    id: 1,
    url: '/images/gym.jpg',
    header: 'World-Class Faculty',
    purpose:
      'Learn from distinguished professors and industry experts who are passionate about teaching and committed to your success.'
  },
  {
    id: 2,
    url: '/images/building.jpg',
    header: 'Cutting-Edge Facilities',
    purpose:
      'Access state-of-the-art laboratories, libraries, and technology that enhance your learning experience and prepare you for the future.'
  },
  {
    id: 3,
    url: '/images/graduate1.jpg',
    header: 'Vibrant Campus Life',
    purpose:
      'Join a diverse community with over 200 student organizations, sports teams, and cultural activities that enrich your college experience.'
  }
]

export default function AboutCampusPathways () {
  return (
		<div className="min-w-full min-h-screen flex flex-col relative z-0 overflow-hidden  min-[24.375rem]:w-[24.375rem] min-[40rem]:w-[40rem] min-[80rem]:w-[80rem] min-[64rem]:w-[64rem] min-[96rem]:w-[96rem]">
			{/* Navbar - fixed with high z-index */}
			<header className="fixed min-w-full z-50">
				<Navbar />
			</header>
			{/* Hero Section - added margin-top to account for fixed navbar */}
			<div className="flex flex-col items-center min-w-full min-h-[30rem] opacity-80 bg-gradient-to-br from-blue-900/100 via-purple-900/100 to-indigo-900/80 mt-16 overflow-hidden min-[24.375rem]:w-[24.375rem] min-[24.375rem]:min-h-[21.5rem] min-[40rem]:w-[40rem] min-[80rem]:w-[80rem] min-[64rem]:w-[64rem] border">
				<div className="min-w-full min-[40rem]:w-[38rem] min-[80rem]:w-[78rem] min-[64rem]:w-[64rem]">
					<div className="mt-[4rem] flex flex-col items-center mx-auto min-h-[12.625rem] px-4  min-[40rem]:w-[38rem] min-[40rem]:min-h-[11rem] ">
						{/* Added px-4 for mobile padding */}
						<div className="min-w-full flex flex-col gap-5 items-center min-[24.375rem]:min-h-[15.25rem] min-[40rem]:w-[38rem] min-[40rem]:min-h-[11rem]">
							<h1 className="text-center min-w-full text-[3rem] min-h-[3rem] font-lato font-bold text-white  min-[24.375rem]:w-[23.5rem] min-[24.375rem]:text-4xl  min-[40rem]:w-[40rem]">
								About Campus Pathways
							</h1>
							<p className="min-w-full text-center text-[1.25rem] text-white font-lato min-[24.375rem]:text-base min-[24.375rem]:w-[23.5rem] min-[24.375rem]:leading-6 min-[24.375rem]:pl-[1rem] min-[24.375rem]:pr-[1rem] min-[40rem]:w-[40rem] min-[40rem]:min-h-[7rem]">
								For over 75 years, Campus Pathways University has been a beacon
								of academic excellence, innovation, and student success. We're
								committed to providing world-class education that prepares
								students for the challenges and opportunities of tomorrow.
							</p>
						</div>
					</div>
				</div>
			</div>
			{/* Stats Cards */}
			<div className="min-w-full min-h-[40rem] mx-auto container z-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-[24.375rem]:pl-[2rem] min-[24.375rem]:pr-[2rem] min-[24.375rem]:pt-[2rem] min-[24.375rem]:pb-[2rem] min-[24.375rem]:items-center min-[24.375rem]:justify-center min-[80rem]:w-[80rem] min-[80rem]:min-h-[20.25rem] min-[64rem]:w-[64rem] min-[64rem]:min-h-[21.75rem]">
				<div className="min-w-full h-[40rem] gap-3 z-0 mx-auto flex flex-col mt-6 min-[24.375rem]:grid min-[24.375rem]:grid-cols-2 min-[24.375rem]:items-center min-[80rem]:w-[78rem] min-[80rem]:min-h-[12.25rem] min-[80rem]:flex min-[80rem]:flex-row min-[80rem]:gap-4 min-[64rem]:w-[62rem] min-[64rem]:h-[13.75rem] min-[64rem]:flex min-[64rem]:flex-row min-[64rem]:justify-center ">
					{cards.map((card) => (
						<div
							key={card.id}
							className="w-full min-h-[8.25rem] rounded-md duration-300 transition-all translate-y-2 flex flex-col items-center shadow-xl hover:shadow-xl min-[24.375rem]:min-h-[13.75rem] min-[80rem]:justify-center min-[64rem]:w-[14rem]"
						>
							<small className="w-[3rem] min-h-[3rem] text-[3rem] text-blue-500 ">
								{card.icon}
							</small>
							<p className=" text-[1.875rem] min-h-[2.25rem] text-[#111827] font-semibold">
								{card.number}+
							</p>
							<p className="text-[#4B5563] font-medium max-w-full flex justify-center min-[24.375rem]:text-center ">
								{card.title}
							</p>
						</div>
					))}
				</div>
			</div>
			{/* Mission & Vision */}
			<div className="min-w-full min-h-[66.9rem] mx-auto px-4 py-16 z-0  min-[80rem]:w-[78rem] min-[80rem]:min-h-[28.89rem] min-[64rem]:w-[62rem] min-[64rem]:min-h-[40.5rem] min-[96rem]:w-[96rem]">
				<section className="w-full flex flex-col items-center gap-10 min-[80rem]:w-[78rem] min-[80rem]:max-h-[28.89rem] min-[80rem]:flex-row min-[80rem]:justify-center min-[64rem]:flex-row min-[64rem]:min-h-[40.5rem] min-[96rem]:w-[80rem] min-[96rem]:flex-row min-[96rem]:justify-center min-[96rem]:mx-auto">
					{schoolAim.map((aim) => (
						<div
							key={aim.id}
							className="w-full rounded-xl shadow-lg hover:shadow-xl pb-6 duration-300 transition-all lg:w-[29.5rem] lg:min-h-[18rem]  min-[24.375rem]:min-h-[13rem] min-[80rem]:w-[37.5rem]"
						>
							<div className="min-w-full min-h-[12rem] overflow-hidden lg:min-w-full lg:min-h-[12rem]">
								<img
									className="w-full h-full object-cover"
									src={aim.url}
									alt=""
								/>
							</div>
							<div className="min-w-full min-h-[12.89rem] flex flex-col gap-3 min-[24.375rem]:w-[18.375rem]  min-[24.375rem]:m-h-[14rem]  min-[24.375rem]:pl-[2rem]  min-[24.375rem]:pt-[2rem]  min-[24.375rem]:pr-[2rem]  min-[24.375rem]:pb-[2rem]">
								<h3 className="w-full font-bold text-lato text-[1.875rem] text-[#111827]">
									{aim.header}
								</h3>
								<p className="min-w-full text-[#4B5563] text-lato text-[1.14rem]">
									{aim.purpose}
								</p>
							</div>
						</div>
					))}
				</section>
			</div>
			{/* Our Core Values */}
			<div className="min-w-full min-h-[40.75rem] mx-auto flex flex-col gap-10 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 z-0 min-[24.375rem]:min-h-[68rem]: min-[24.375rem]:gap-10 min-[24.375rem]:items-center min-[22.375rem]:pb-[7rem] min-[40rem]:w-[38rem] min-[80rem]:w-[78rem] min-[80rem]:h-[23.625rem] min-[64rem]:w-[62rem] min-[64rem]:h-[25.25rem] ">
				<div className="min-h-20 flex flex-col items-center gap-6 md:min-h-[5.25rem] min-[24.375rem]:w-[22.375rem]  min-[22.375rem]:pt-[4rem] min-[40rem]:min-h-[5.25rem] min-[40rem]:w-[38rem] ">
					<h3 className="text-[#111827] min-w-full min-h-[1.75rem] text-[2.25rem] font-bold text-center font-lato">
						Our Core Value
					</h3>
					<p className="min-w-full min-h-[1.75rem] text-[#4B5563] text-[1.25rem] font-lato min-[24.375rem]:text-center">
						The principles that guide everything we do
					</p>
				</div>
				<div className="min-w-full h-[40.5rem] flex flex-col gap-8 min-[22.375rem]:pl-[1rem] min-[22.375rem]:pr-[1rem] min-[22.375rem]:pt-[1rem] min-[22.375rem]:pb-[1rem] min-[40rem]:w-[38rem] min-[40rem]:min-h-[32.25rem] min-[40rem]:grid min-[40rem]:grid-cols-2 min-[80rem]:flex min-[80rem]:flex-row min-[80rem]:justify-center min-[80rem]:min-h-[23.625rem] min-[64rem]:flex min-[64rem]:flex-row min-[64rem]:justify-center min-[64rem]:items-center  ">
					{coreValueCards.map((value) => (
						<div
							key={value.id}
							className="w-full rounded-lg shadow-xl bg-white hover:shadow-xl pb-6 duration-300 transition-all translate-y-2 min-[22.375rem]:pl-[2rem] min-[22.375rem]:pr-[2rem] min-[22.375rem]:pt-[2rem]  min-[22.375rem]:pb-[2rem] min-[80rem]:w-[18rem] min-[80rem]:h-[15.375rem] min-[64rem]:w-[14rem] min-[64rem]:min-h-[17rem]"
						>
							<div className="min-w-full min-h-full">
								<div className="flex flex-col items-center gap-2">
									<span className="w-[2.5rem] min-h-[2.5rem] text-[2.5rem] text-purple-700">
										{value.icon}
									</span>
									<h3 className="text-[1.25rem] font-lato max-w-full min-h-[1.75rem] font-bold">
										{value.header}
									</h3>
									<p className="text-[#4B5563] font-lato max-w-full min-[22.375rem]:text-center">
										{value.text}
									</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
			{/* Our Rich History */}
			<div className="min-w-full mx-auto min-[22.375rem]:pl-[1rem]  min-[22.375rem]:pr-[1rem]  min-[22.375rem]:pt-[1rem] min-[22.375rem]:pb-[1rem] min-[40rem]:w-[38rem] min-[40rem]:min-h-[16rem] min-[80rem]:w-[78rem] min-[64rem]:w-[62rem] min-[64rem]:min-h-[42.125rem] min-[96rem]:w-[80rem] min-[96rem]:pl-[1rem] min-[96rem]:pt-[4rem] min-[96rem]:pb-[4rem] min-[96rem]:pr-[1rem] min-[96rem]:h-[22rem]">
				<div className="w-full rounded-2xl min-[80rem]:h-[16.125rem] min-[96rem]:w-[80rem] min-[96rem]:mx-auto">
					<div className="min-w-full min-h-[16rem] bg-gradient-to-r from-blue-900/90 to-purple-900/90 bg-transparent shadow-2xl rounded-md min-[80rem]:h-[16rem] min-[64rem]:h-[12rem] min-[96rem]:h-[19rem]">
						<img
							src="/images/building-2.jpg"
							alt=""
							className="w-full h-full object-cover "
						/>
					</div>

					<div className="min-w-full min-h-[18.21875rem] mx-auto bg-gradient-to-r from-blue-600 to-purple-600 flex flex-col gap-6 min-[24.375rem]:min-h-[34.9375rem] min-[24.375rem]:flex min-[24.375rem]:justify-around min-[24.375rem]:pt-[3rem] min-[24.375rem]:pr-[3rem] min-[24.375rem]:pl-[3rem] min-[24.375rem]:pb-[3rem] min-[40rem]:w-[38rem] min-[40rem]:min-h-[24.21875rem] min-[80rem]:h-[12.125rem] min-[64rem]:min-h-[12.125rem] min-[96rem]:min-h-[19.125rem]">
						<h3 className=" text-white font-bold min-h-[2.5rem] text-[2.25rem] font-lato text-center">
							Our Rich History
						</h3>

						<p className="min-w-full h-[14.21875rem] text-[#DBEAFE] text-[1.25rem] text-center min-[22.375rem]:w-[16.375rem] min-[24.375rem]:mx-auto min-[80rem]:max-h-[12.125rem] min-[64rem]:h-[12.125rem]">
							Founded in 1949, Campus Pathways University began as a small
							liberal arts college with just 200 students. Today, we've grown
							into a comprehensive research university serving over 25,000
							students from around the world. Our journey has been marked by
							continuous innovation, academic achievement, and an unwavering
							commitment to student success.
						</p>
					</div>
				</div>
			</div>
			{/* Why Choose Campus Pathways */}
			<div className="min-w-full min-h-[79rem] flex flex-col gap-10 mx-auto  min-[24.375rem]:pt-[4rem] min-[24.375rem]:pb-[4rem] min-[24.375rem]:pl-[1rem] min-[24.375rem]:pr-[1rem] min-[80rem]:w-[78rem] min-[80rem]:min-h-[33.75rem] min-[64rem]:min-h-[37.375rem] min-[64rem]:w-[62rem] min-[96rem]:w-[96rem]">
				<div className="min-w-full min-h-[5.25rem] flex flex-col items-center gap-3 min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[7.75rem] min-[24.375rem]:text-center min-[24.375rem]:mx-auto min-[24.375rem]:items-center ">
					<h2 className="min-w-full min-h-[2.5rem] font-bold font-lato text-[2.25rem] text-[#111827] ">
						Why Choose Campus Pathways
					</h2>
					<p className="text-[#4B5563] text-[1.25rem] font-lato">
						Discover what makes us special
					</p>
				</div>

				<div className="min-w-full min-h-[22.25rem] min-[80rem]:w-[78rem] min-[80rem]:min-h-[25.5rem] min-[64rem]:w-[19.333rem] min-[80rem]:h-[29.125rem]">
					<div className="w-full min-h-[22.25rem] flex gap-5 flex-col min-[80rem]:flex-row min-[80rem]:min-h-[25.5rem] min-[64rem]:flex min-[64rem]:flex-row min-[96rem]:mx-auto min-[96rem]:w-[80rem]">
						{whyChoosePathways.map((item) => (
							<div
								key={item.id}
								className=" min-h-full shadow-xl hover:shadow-2xl duration-300 transition-all translate-y-2 rounded-xl min-[80rem]:w-[24.66625rem] min-[64rem]:w-[19.333rem] "
							>
								<div className="min-w-full min-h-[12rem] min-[64rem]:h-[12rem] ">
									<img
										src={item.url}
										alt=""
										className="w-full h-full object-fit"
									/>
								</div>

								<div className="min-w-full min-h-[10.25rem] flex flex-col min-[40rem]:w-[38rem] min-[40rem]:pl-[2rem]  min-[40rem]:pr-[2rem] min-[40rem]:pt-[2rem] min-[40rem]:pb-[2rem] min-[80rem]:w-[24.66625rem] min-[80rem]:gap-4 min-[64rem]:w-[19.333rem] ">
									<h3 className="text-[1.5rem] text-[#111827] min-h-[2rem] font-bold font-lato ">
										{item.header}
									</h3>
									<p className="w-full text-[#4B5563] ">{item.purpose}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
			{/* Footer component */}
			<Footer />
		</div>
	);
}
