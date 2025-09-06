import { FaGraduationCap, FaBook, FaUser } from "react-icons/fa6";
import Navbar from "../../ui/Navbar";
import Footer from "../../ui/Footer";
import { NavLink, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useSignup } from "../../hook/useSignUp";


export default function StudentSignupForm() {

	//Destructured values from useForm
	//This hook provides methods to handle form submission, validation, and state management
	//It returns an object with methods like handleSubmit, register, reset, and formState
	//These methods are used to manage the form state and handle user input
	//handleSubmit is used to handle form submission
	const { handleSubmit, reset, register, getValues, formState } = useForm();

	//Extracting errors from formState;
	const { errors } = formState; // formState contains the state of the form, including validation errors

	//Destructured values from the useSignup custom hook
	const { signup, isPending } = useSignup();

	//The function responsible for calling the mutation function with the data passed from the handleSubmit function
	//Destructured the data passed to onSubmit function
	function onSubmit(formData) {
		if (!formData) return;
		//Determine if the user is a student
		const userType = "student";
		//Call the signup function from the useSignup hook with the data and userType
		//The signup function will send the data to the API and handle the response
		signup({ ...formData, userType },
			{
				onSettled: () => reset(),// Reset the form after submission
			}
		);
	}

	//Return the JSX for the Student Signup Form
	//This form allows students to create an account by providing their details
	return (
		<div className="min-w-full min-h-screen flex flex-col gap-4 mx-auto items-center bg-gradient-to-br from-green-900/80 via-blue-900/70 to-purple-900/80 min-[40rem]:w-[40rem] ">
			<div className="fixed w-full z-50">
				<Navbar />
			</div>

			{/* Heading */}
			<div className="w-full min-[24.375rem]:w-[23.375rem] mt-20  min-[40rem]:w-[32rem] min-[40rem]:min-h-[9.25rem]">
				<div className="w-full flex flex-col items-center text-center">
					<div className="w-[3rem] min-h-[3rem] flex items-center justify-center rounded-full bg-gradient-to-br from-green-600 to-blue-600 ">
						<FaGraduationCap className="w-[2rem] min-h-[2rem] text-white" />
					</div>
					<h2 className="min-w-full text-white min-h-[2.25rem] text-[1.875rem] font-bold font-lato  min-[40rem]:text-[1.875em]">
						Join Campus Pathways
					</h2>
					<p className="min-w-full text-white min-h-[1.5rem] font-lato font-light">
						Create your account to get started
					</p>
				</div>
			</div>

			{/* Form section */}
			<form
				onSubmit={handleSubmit(onSubmit)}
				className="min-w-full mt-8 min-[24.375rem]:min-h-screen min-[24.375rem]:w-[24.375rem] flex flex-col items-center mx-auto min-[40rem]:w-[40rem] min-[40rem]:min-h-[40.25rem]"
			>
				<div className=" w-full  min-[24.375rem]:w-[22.375rem] flex flex-col mx-auto items-center gap-4 pl-[1rem] pt-[1.5rem] pb-[1rem] pr-[1rem] bg-white/80 rounded-xl shadow-2xl min-[40rem]:w-[32rem] min-[40rem]:pl-[1.5rem] min-[40rem]:pr-[1.5rem]">
					<div className="min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[3.25rem] flex flex-col items-center justify-center  min-[40rem]:w-[32rem]  min-[40rem]:min-h-[6.75rem] ">
						<h2 className="text-2xl font-semibold">Create Account</h2>
						<p className="text-sm text-gray-600">
							Choose your account type and fill in your details
						</p>
					</div>

					{/* Links for student and lecturer */}
					<div className="min-[24.375rem]:w-[19.875rem] justify-center gap-3 flex items-center pl-[0.25rem] pt-[0.25rem] pb-[0.25rem] pr-[0.25rem] bg-gray-200/80 rounded-md  min-[40rem]:w-[29rem] min-[40rem]:pl-[1.5rem] min-[40rem]:pr-[1.5rem]  ">
						{/* Student Link */}

						<div className="min-[24.375rem]:w-[8.4375rem] min-[24.375rem]:min-h-[1.25rem] rounded-md  min-[40rem]:w-[14.25rem] ">
							<NavLink
								role="tab"
								to="/studentSignup"
								className={({ isActive }) =>
									`flex items-center justify-center gap-1 ${
										isActive
											? " bg-white/80 rounded-md px-2 py-1 text-gray-600 shadow-2xl"
											: "text-gray-600"
									}`
								}
							>
								<FaUser />
								<p className="font-semibold">Student</p>
							</NavLink>
						</div>
						{/* Lecturer Link */}
						<div className="min-[24.375rem]:w-[8.4375rem] min-[24.375rem]:min-h-[1.25rem] rounded-md min-[40rem]:w-[14.25rem] ">
							<NavLink
								role="tab"
								to="/lecturerSignup"
								className={({ isActive }) =>
									`flex items-center gap-1 justify-center ${
										isActive
											? "text-gray-600 bg-white/80 rounded-md px-2 py-1 shadow-2xl"
											: "text-gray-600"
									}`
								}
							>
								<FaBook />
								<p className="font-semibold">Lecturer</p>
							</NavLink>
						</div>
					</div>

					{/* Form input fields */}
					<div className="min-[24.375rem]:w-[20.375rem] min-[24.375em]:min-h-[47.9rem] min-[40rem]:w-[32rem]  min-[40rem]:pl-[1.5rem] min-[40rem]:pr-[1.5rem] ">
						{/* Fist name */}
						<div className="min-[24.375rem]:w-[20.375rem] min-[24.375rem]:min-h-[4.5rem] flex flex-col gap-3 min-[40rem]:w-[32rem] min-[40rem]:flex-row items-center ">
							<div className="min-[24.375rem]:w-[20.375rem] flex flex-col gap-3 min-[40rem]:w-[14rem]  ">
								<label htmlFor="firstName" className="font-semibold">
									First Name
								</label>
								<input
									type="text"
									placeholder="John"
									id="firstName"
									// This input field is disabled when the form is submitting or when the user is signing up
									disabled={formState.isSubmitting || isPending}
									//react-hook-form's register function is used to register the input field
									{...register("firstName", {
										required: "This field is required",
									})}
									className="min-[24.375rem]:w-[20.375rem] pl-[2.5rem] pt-[0.5rem] pb-[0.5rem] pr-[0.75rem] rounded-sm outline-none hover:ring-black hover:ring bg-white/80 min-[40rem]:w-[14rem]"
								/>
								<small className="">
									{errors?.firstName && errors?.firstName?.message}
								</small>
							</div>

							{/* Last name */}
							<div className="min-[24.375rem]:w-[20.375rem] flex flex-col gap-3  min-[40rem]:w-[14rem]">
								<label htmlFor="lastName" className="font-semibold">
									Last Name
								</label>
								<input
									type="text"
									placeholder="Doe"
									id="lastName"
									disabled={formState.isSubmitting || isPending}
									{...register("lastName", {
										required: "This field is required",
									})}
									className="min-[24.375rem]:w-[20.375rem] pl-[2.5rem] pt-[0.5rem] pb-[0.5rem] pr-[0.75rem] rounded-sm outline-none hover:ring-black hover:ring bg-white/80  min-[40rem]:w-[14rem]  "
								/>
								<small className="font-lato text-[0.85rem] text-red-500">
									{errors?.lastName && errors?.lastName?.message}
								</small>
							</div>
						</div>

						{/* email */}
						<div className="min-[24.375rem]:w-[20.375rem] flex flex-col gap-3 min-[40rem]:w-[29rem]">
							<label htmlFor="email" className="font-semibold">
								email
							</label>
							<input
								type="text"
								placeholder="John.doe@email.com"
								id="email"
								disabled={formState.isSubmitting || isPending}
								{...register("email", {
									required: "This field is required",
									pattern: {
										value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
										message: "Invalid email address",
									},
								})}
								className="min-[24.375rem]:w-[20.375rem] pl-[2.5rem] pt-[0.5rem] pb-[0.5rem] pr-[0.75rem] rounded-sm outline-none hover:ring-black hover:ring bg-white/80 min-[40rem]:w-[29rem]"
							/>
							<small className="font-lato text-[0.85rem] text-red-500">
								{errors?.email && errors?.email?.message}
							</small>
						</div>

						{/* student Id */}
						<div className="min-[24.375rem]:w-[20.375rem] flex flex-col gap-3 min-[40rem]:w-[29rem]">
							<label htmlFor="studentId" className="font-semibold">
								Student ID
							</label>
							<input
								type="text"
								placeholder="STU2024001"
								id="studentId"
								disabled={formState.isSubmitting || isPending}
								{...register("studentId", {
									required: "This field is required",
								})}
								className="min-[24.375rem]:w-[20.375rem] pl-[2.5rem] pt-[0.5rem] pb-[0.5rem] pr-[0.75rem] rounded-sm outline-none hover:ring-black hover:ring bg-white/80 min-[40rem]:w-[29rem]"
							/>
							<small className="font-lato text-[0.85rem] text-red-500">
								{errors?.studentId && errors?.studentId?.message}
							</small>
						</div>

						{/* Date of Birth*/}
						<div className="min-[24.375rem]:w-[20.375rem] flex flex-col gap-3 min-[40rem]:w-[29rem]">
							<label htmlFor="dob" className="font-semibold">
								Date of Birth
							</label>
							<input
								type="date"
								id="dob"
								disabled={formState.isSubmitting || isPending}
								{...register("dob", {
									required: "This field is required",
								})}
								className="min-[24.375rem]:w-[20.375rem] pl-[2.5rem] pt-[0.5rem] pb-[0.5rem] pr-[0.75rem] rounded-sm outline-none hover:ring-black hover:ring bg-white/80 min-[40rem]:w-[29rem]"
							/>
							<small className="font-lato text-[0.85rem] text-red-500">
								{errors?.dob && errors?.dob?.message}
							</small>
						</div>

						<div className="min-[24.375rem]:w-[20.375rem] flex flex-col gap-2 min-[40rem]:w-[29rem]">
							<label htmlFor="password" className="font-semibold">
								password (min 6 characters)
							</label>
							<input
								type="password"
								placeholder="Create a strong password"
								autoComplete="password"
								id="password"
								disabled={formState.isSubmitting || isPending}
								{...register("password", {
									required: "This field is required",
									minLength: {
										value: 6,
										message: "Password needs a minimum of 6 characters",
									},
								})}
								className="min-[24.375rem]:w-[20.375rem] pl-[2.5rem] pt-[0.5rem] pb-[0.5rem] pr-[0.75rem] rounded-sm outline-none hover:ring-black hover:ring bg-white/80 min-[40rem]:w-[29rem]"
							/>
							<small className="font-lato text-[0.85rem] text-red-500">
								{errors?.password && errors?.password?.message}
							</small>
						</div>

						<div className="min-[24.375rem]:w-[20.375rem] flex flex-col gap-2  min-[40rem]:w-[29rem]">
							<label htmlFor="confirmPassword" className="font-semibold">
								Confirm Password
							</label>

							<input
								type="password"
								placeholder="Confirm your password"
								autoComplete="password"
								id="confirmPassword"
								disabled={formState.isSubmitting || isPending}
								//react-hook-form's register function is used to register the input field
								// This input field is used to confirm the password entered in the password field
								{...register("confirmPassword", {
									required: "This field is required",
									// This validation checks if the confirmPassword matches the password field
									validate: (value) =>
										value === getValues().password || "Passwords need to match",
								})}
								className="min-[24.375rem]:w-[20.375rem] pl-[2.5rem] pt-[0.5rem] pb-[0.5rem] pr-[0.75rem] rounded-sm outline-none hover:ring-black hover:ring bg-white/80  min-[40rem]:w-[29rem]"
							/>
							<small className="font-lato text-[0.85rem] text-red-500">
								{errors?.confirmPassword && errors?.confirmPassword?.message}
							</small>
						</div>

						{/* Button */}
						<div className="min-[24.375rem]:w-[20.375rem] flex flex-col items-center mt-5 gap-2 min-[40rem]:w-[29rem]">
							<button
								disabled={formState.isSubmitting || isPending}
								className="bg-gradient-to-r from-blue-600 to-purple-600 
             min-[24.375rem]:w-[18.375rem] 
             pl-[2.5rem] pt-[0.5rem] pb-[0.5rem] pr-[0.75rem] 
             rounded-md font-semibold text-white 
             hover:from-blue-700 hover:to-purple-700 
             disabled:opacity-50 disabled:cursor-not-allowed
             transition-all duration-300  min-[40rem]:w-[29rem]"
							>
								{isPending || formState.isSubmitting
									? "Creating account... please wait"
									: "Create Student Account"}
							</button>
						</div>
						<span className="min-w-full text-center flex justify-center mt-8 gap-1">
							Already have an account?{" "}
							<Link to="/studentLogin" className="text-blue-600 font-semibold">
								Sign in here
							</Link>
						</span>
					</div>
				</div>
			</form>

			<Footer />
		</div>
	);
}
