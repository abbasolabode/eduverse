import Logo from "./Logo";
import {
	SlSocialFacebook,
	SlSocialTwitter,
	SlSocialInstagram,
	SlSocialYoutube,
} from "react-icons/sl";
import { FiLinkedin } from "react-icons/fi";
import { CiLocationOn } from "react-icons/ci";
import { CiPhone } from "react-icons/ci";
import { CiMail } from "react-icons/ci";
import { Link } from "react-router-dom";
import { useStayUpdated } from "../hook/useStayUpdated";
import { useForm } from "react-hook-form";

const socialIcons = [
	{
		id: 1,
		socialIcon: (
			<SlSocialFacebook className="w-[1.25rem] min-h-[1.25rem] text-[#D1D5DB] text-[1.25rem]" />
		),
	},
	{
		id: 2,
		socialIcon: (
			<SlSocialTwitter className="w-[1.25rem] min-h-[1.25rem] text-[#D1D5DB] text-[1.25rem]" />
		),
	},
	{
		id: 3,
		socialIcon: (
			<SlSocialInstagram className="w-[1.25rem] min-h-[1.25rem] text-[#D1D5DB] text-[1.25rem]" />
		),
	},
	{
		id: 4,
		socialIcon: (
			<FiLinkedin className="w-[1.25rem] min-h-[1.25rem] text-[#D1D5DB] text-[1.25rem]" />
		),
	},
	{
		id: 5,
		socialIcon: (
			<SlSocialYoutube className="w-[1.25rem] min-h-[1.25rem] text-[#D1D5DB] text-[1.25rem]" />
		),
	},
];

const quickLinks = [
	{
		id: 1,
		title: "Home",
		url: "/",
	},

	{
		id: 2,
		title: "About Us",
		url: "/about",
	},

	{
		id: 3,
		title: "Programs",
		url: "/program",
	},

	{
		id: 4,
		title: "Apply Now",
		url: "/apply",
	},

	{
		id: 5,
		title: "Student Portal",
		url: "/login",
	},
];

const programs = [
	{
		id: 1,
		course: "Computer Science",
		url: "/",
	},

	{
		id: 2,
		course: "Business Admistration",
		url: "/",
	},

	{
		id: 3,
		course: "Engineering",
		url: "/",
	},

	{
		id: 4,
		course: "Data Science",
		url: "/",
	},

	{
		id: 5,
		course: "Psychology",
		url: "/",
	},

	{
		id: 6,
		course: "Medicine",
		url: "/",
	},
];

export default function Footer() {
	//Destructuring the useForm hook from react hook form
	const { handleSubmit, register, reset, formState } = useForm();
	const { errors } = formState;

	//destructuring the useStayUpdated
	const { stayUpdated, isStayingUpdated } = useStayUpdated();

	//This is the function responsible for calling the mutate function(stayUpdated) to send the data to the API function
	function onSubmit(email) {
		//Return data if the data does not exist i.e email
		if (!email.email) return;
		//This is the mutate function that gets called by the onSubmit function with the data passed from the form input field, and then in turn calls the API function with the data received 0000
		stayUpdated(email, {
			//The onSettled function gets called either when the mutation is successful or failed
			onSettled: () => {
				//The reset function is responsible for resetting the input fields to their initial state
				reset();
			},
		});
	}

	return (
		<footer className="min-w-full min-h-[76.84375rem] bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 md:min-w-full overflow-hidden min-[24.375rem]:w-[24.375rem] min-[24.375rem]:pl-[1rem] min-[24.375rem]:pr-[1rem] min-[64rem]:w-[64rem] min-[64rem]:min-h-[38rem] min-[64rem]:pr-[2rem] min-[64rem]:pl-[2rem] min-[48rem]:w-[48rem]  min-[48rem]:min-h-[52.25rem]  min-[80rem]:w-[80rem] border">
			<div className=" min-h-[49.34rem] mx-auto gap-2 min-[24.375rem]:pt-[4rem] min-[24.375rem]:pb-[4rem] min-[64rem]:w-[60rem] min-[64rem]:flex min-[64rem]:min-h-[12.75rem] min-[64rem]:items-center min-[64rem]:gap-10  min-[48rem]:w-[45rem] min-[48rem]:grid min-[48rem]:grid-cols-2 min-[48rem]:min-h-[27rem] min-[80rem]:w-[76rem] min-[80rem]:gap-22">
				{/* Campus Pathways */}
				<div className=" min-h-[15.28rem] min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[9rem] min-[64rem]:w-[13.5rem] min-[64rem]:min-h-[12.75rem] ">
					<div className="w-full min-h-full flex flex-col gap-7 min-[64rem]:w-[13.5rem]  ">
						{/* Logo component */}
						<Logo footerLogoStyle="text-blue-500 min-h-[1.75rem] min-[64rem]:min-h-[2rem]" />
						<p className=" text-[#D1D5DB] font-lato min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[2.84375rem] min-[24.375rem]:text-sm min-[64rem]:w-[13.5rem]  min-[48rem]:w-[21.5rem]  min-[48rem]:leading-6">
							Empowering students to achieve their academic dreams through
							innovative programs and exceptional education.
						</p>

						{/* Social Icons */}
						<span className="flex gap-8  min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[2.25rem]">
							{socialIcons.map((item) => {
								return <Link key={item.id}>{item.socialIcon}</Link>;
							})}
						</span>
					</div>
				</div>

				{/* Quick Links */}
				<div className=" min-h-[12.25rem] flex flex-col gap-5 min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[12.25rem] min-[24.375rem]:gap-3 min-[24.375rem]:mt-5 min-[64rem]:w-[13.5rem] min-[64rem]:min-h-[12.75rem] ">
					<h3 className="min-h-[1.75rem] text-[1.125rem] font-semibold text-[#60A5FA] lg:w-[13.5rem]">
						Quick Links
					</h3>

					<nav className=" min-h-[9.5rem] ">
						<ul className="flex flex-col gap-4 text-[#D1D5D8]  min-[24.375rem]:gap-2 min-[48rem]:text-[0.875rem]">
							{quickLinks.map((item) => {
								return (
									<li
										key={item.id}
										className="font-lato hover:underline w-[7.3125rem] min-h-[1.15625rem] "
									>
										<Link to={item.url} className="lg:text-[0.875rem]">
											{item.title}
										</Link>
									</li>
								);
							})}
						</ul>
					</nav>
				</div>

				{/*Academic Programs */}
				<div className=" min-h-[12.75rem] flex flex-col gap-5 mt-5 min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[12.25rem] min-[24.375rem]:gap-2  min-[64rem]:w-[13.5rem] min-[64rem]:min-h-[12.75rem] min-[64rem]:mt-12 min-[48rem]:mt-1">
					<h3 className=" min-h-[1.75rem] font-semibold text-[1.125rem] text-[#60A5FA] ">
						Academic Programs
					</h3>

					<nav className=" min-h-[12.75rem] ">
						<ul className="flex flex-col gap-4 font-lato text-[#D1D5D8] min-[24.375rem]:gap-2 min-[48rem]:text-[0.875rem]">
							{programs.map((item) => {
								return (
									<li
										key={item.id}
										className="hover:underline sm:w-[37rem] min-h-[1.25rem]"
									>
										<Link className="">{item.course}</Link>
									</li>
								);
							})}
						</ul>
					</nav>
				</div>

				{/* Contact Us */}
				<div className="min-h-[7.25rem] flex flex-col gap-3 min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[6.5rem] min-[24.375rem]:gap-1 min-[64rem]:w-[13.5rem] min-[64rem]:min-h-[12.75rem] min-[64rem]:mt-4 min-[48rem]:gap-1">
					<h3 className=" min-h-[1.75rem] font-semibold text-[1.125rem] text-[#60A5FA] ">
						Contact Us
					</h3>
					<span className="min-h-[2.5rem] flex gap-2 min-[24.375rem]:mt-2">
						<CiLocationOn className="w-[1rem] min-h-[1rem] text-[#60A5FA] " />
						<p className=" min-h-[2.5rem] text-[0.875rem] text-[#D1D5D8] font-lato">
							123 University Ave Academic City, AC 12345
						</p>
					</span>

					<span className="min-h-[2.5rem] flex gap-2  min-[48rem]:mt-[-0.5rem]  min-[80rem]:mt-[0.7rem]">
						<CiPhone className="w-[1rem] min-h-[1rem] sm:mt-1 text-[#60A5FA]   " />{" "}
						<p className="min-h-[2.5rem] text-[0.875rem] text-[#D1D5D8] font-lato">
							+1 (5555) 123-4567
						</p>
					</span>

					<span className=" min-h-[2.5rem] flex gap-2  min-[48rem]:mt-[-0.5rem]">
						<CiMail className="text-[#60A5FA]" />{" "}
						<p className=" min-h-[2.5rem] text-[0.875rem] text-[#D1D5D8] font-lato">
							info@campuspathways.edu
						</p>
					</span>
				</div>
			</div>

			{/* Horizontal rule */}
			<hr className="border text-[#D1D5D8] opacity-20 mx-auto " />

			{/* Stay Updated - input form for only email */}
			<div
				className="flex flex-col gap-5 items-center mx-auto min-[24.375rem]:min-h-[11.875rem] min-[40rem]:w-[37rem]
			
			"
			>
				<div className="text-center">
					<h3 className=" min-h-[1.75rem] mt-4 font-lato text-[1.25rem] font-semibold text-[#60A5FA] ">
						Stay Updated
					</h3>
					<p className="min-h-[2.5rem] text-[#D1D5D8] text-[0.875rem] font-lato min-[40rem]:w-[28rem]">
						Subscribe to our newsletter for the latest updates on programs,
						events and opportunities.
					</p>
				</div>

				{/* Email input and button  */}
				<form
					onSubmit={handleSubmit(onSubmit)}
					className="min-h-20 flex justify-center items-center gap-1.5 min-[24.375rem]:min-h-[5.625rem] min-[24.375rem]:flex min-[24.375rem]:flex-col min-[24.375rem]:justify-center min-[40rem]:flex-row min-[40rem]:gap-2 min-[40rem]:w-[28rem] "
				>
					<div className="flex flex-col items-center justify-center min-h-12 min-[24.375rem]:w-[22.375rem]">
						<input
							type="email"
							id="email"
							disabled={isStayingUpdated}
							className="min-h-9 focus:outline-none bg-white/10  border-white/20 min-[24.375rem]:min-h-[1.5rem] focus:border-blue-400 placeholder:-gray-400 focus:ring-blue-500 text-white rounded-lg sm:pr-[1rem] ring-0 outline-0 flex-1 transparent-30 opacity-60 min-[24.375rem]:w-[22.375rem] min-[24.375rem]:placeholder:pl-3 min-[24.375rem]:hover:ring min-[24.375rem]:focus:hover:ring-blue-200 "
							placeholder="Enter your email"
							{...register("email", {
								pattern: {
									value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
									message: "Invalid email address",
								},
							})}
						/>
						<small className="italic font-poppins font-semibold text-red-500">
							{errors && errors?.email?.message}
						</small>
					</div>
					<button
						disabled={isStayingUpdated}
						className="hover:bg-blue-600 min-[40rem]:w-7.3rem] rounded-md font-lato items-center flex justify-center font-poppins bg-gradient-to-r from-blue-600 to-purple-600 text-white min-[40rem]:pt-[0.5rem] min-[40rem]:pl-[1.5rem]  min-[40rem]:pr-[1.5rem] min-[40rem]:pb-[0.5rem] min-[24.375rem]:w-[22.375rem] min-[24.375rem]:pt-[0.5rem] min-[24.375rem]:pb-[0.5rem]"
					>
						{isStayingUpdated ? "Subscribing..." : "Subscribe"}
					</button>
				</form>
			</div>

			{/* Horizontal rule */}
			<hr className="border text-[#D1D5D8] opacity-20  mx-auto  min-[24.375rem]:mt-5  " />
			<div className="flex flex-col gap-5 items-center md:mx-auto lg:min-w-[60rem] lg:flex-row lg:items-center lg:justify-between min-[24.375rem]:flex min-[24.375rem]:flex-col min-[48rem]:w-[45rem] min-[48rem]:flex-row  min-[48rem]:items-center  min-[48rem]:min-h-[4.3125rem]  min-[48rem]:justify-between min-[48rem]:gap-6 font-light  min-[80rem]:w-[76rem]">
				{/* All right reserved */}
				<p className="text-[#D1D5D8] font-lato min-[24.375rem]:text-sm min-[24.375rem]:mt-5">
					@2024 Campus Pathways University. All right reserved
				</p>
				{/* Policy */}
				<div className="flex gap-3 text-[#D1D5D8] min-[24.375rem]:flex min-[24.375rem]:gap-5 min-[24.375rem]:text-sm  min-[48rem]:mt-5">
					<Link>Privacy Policy</Link>
					<Link>Terms of Service</Link>
					<Link>Accessibility</Link>
				</div>
			</div>
		</footer>
	);
}
