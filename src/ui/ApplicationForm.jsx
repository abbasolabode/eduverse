/* eslint-disable no-unused-vars */
import { FaGraduationCap } from "react-icons/fa6";
import { CiUser } from "react-icons/ci";
import { CiMail } from "react-icons/ci";
import { GoUpload } from "react-icons/go";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useState } from "react";
import React, { memo } from "react";
import { useApplicationForm } from "../hook/useApplicationForm";
import { useForm, Controller } from "react-hook-form";
import toast from "react-hot-toast";
import BackHomeButton from "./BackHomeButton";

const preferredPrograms = [
	{
		id: 1,
		option: "Computer Science",
	},
	{
		id: 2,
		option: "Psychology",
	},
	{
		id: 3,
		option: "Nursing",
	},
	{
		id: 4,
		option: "Business Administration",
	},
	{
		id: 5,
		option: "Medicine and Surgery",
	},
];

const ApplicationForm = memo(function ApplicationForm() {
	//useForm Hook from react
	const { handleSubmit, register, reset, control, formState } = useForm();
	//Extracting errors
	const { errors } = formState;
	//useState for managing date input
	const [selectedDate, setSelectedDate] = useState("");
	const [confirmed, setConfirmed] = useState(false);

	//The Custom Hook responsible for calling the API function
	const { applyForm, isPending } = useApplicationForm();

	//Function for responsible for sending data to the useMutation function
	function onSubmit(formData) {
		if (!formData.fileResume || !formData.fileTranscript) {
			return toast.error("Please upload the necessary files");
		}

		if (!confirmed)
			return toast.error("Please tick the checkbox for confirmation");

		applyForm(
			{ ...formData, confirmation: confirmed },
			{
				onSettled: () => {
					setSelectedDate(""), reset();
				},
			}
		);
	}
	/* bg-gradient-to-r from-blue-600 to-purple-600  */
	return (
		<div className="min-w-full min-[24.375rem]:w-[24.375rem] min-[40rem]:w-[40rem] min-[48rem]:w-[48rem] min-[64rem]:w-[64rem] min-[80rem]:w-[80rem] ">
			{/* Navbar*/}
			<div className="fixed w-full z-50">
				<Navbar />
			</div>

			<div className="min-w-full mt-20 min-[24.375rem]:w-[24.375rem] min-[24.375rem]:min-h-[9.75rem] flex flex-col gap-8 items-center justify-center min-[40rem]:w-[40rem] shadow-lg min-[48rem]:w-[48rem] min-[64rem]:w-[64rem] min-[80rem]:w-[78rem] ">
				<div className="min-w-full pt-[0.75rem] flex flex-col items-center pb-[0.75rem] pr-[0.5rem] pl-[0.5rem] min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-h-[5.75rem] min-[40rem]:w-[40rem] min-[48rem]:w-[48rem] min-[48rem]:items-start min-[64rem]:w-[64rem]  min-[80rem]:flex-row ">
					<div className="w-full min-[24.375rem]:w-[24.375rem] flex flex-col items-center justify-center gap-2  border-gray-100 min-[24.375rem]:min-h-[2.25rem] min-[40rem]:w-[38rem] min-[40rem]:flex-row min-[40rem]:items-center min-[40rem]:justify-start min-[40rem]:gap-8 min-[48rem]:w-[46rem] ">
						{/* Go to home button */}
						<BackHomeButton applyFormStyle="pl-[0.75rem] pr-[0.75rem] border min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-h-[2.25rem] " />

						<div className="min-[24.375rem]:w-[23.375rem] ">
							<h3 className="min-[24.375rem]:w-[23.375rem] font-bold text-[1.25rem] text-[#111827] min-[80rem]:text-[1.875rem]">
								Apply to EduVerse
							</h3>
							<p className="text-[#4B5563] min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-h-[1.25rem] ">
								Start your journey with us today
							</p>
						</div>
					</div>

					{/* School logo */}
					<div className="flex items-center min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-h-[1.75rem] gap-2 min-[40rem]:justify-start min-[40rem]:w-[38rem] min-[64rem]:w-[62rem] min-[64rem]:justify-end min-[80rem]:">
						<FaGraduationCap className="w-[1.5rem] min-h-[1.5rem]" />
						<p className="text-[1.125rem] font-semibold font-lato min-[64rem]:text-[1.5rem]   min-[64rem]:w-[7rem] min-[64rem]:min-h-[2rem] min-[80rem]:w-[8.92625rem]">
							EduVerse
						</p>
					</div>
				</div>
			</div>

			{/* Form */}
			<form
				onSubmit={handleSubmit(onSubmit)}
				className=" min-[24.375rem]:w-[23.375rem] flex flex-col items-center mx-auto shadow-4xl min-[40rem]:w-[40rem] min-[48rem]:w-[48rem] min-[48rem]:shadow-none min-[64rem]:w-[64rem] min-[64]:pl-[1rem] min-[64]:pr-[1rem] min-[64]:pt-[1rem] min-[64]:pb-[1rem] min-[64rem]:shadow-none overflow-hidden "
			>
				<div className="flex pb-4 flex-col items-center min-[24.375rem]:w-[23.375rem] min-[40rem]:w-[38rem] min-[40rem]:pl-[1.5rem] min-[40rem]:pr-[1.5rem] min-[40rem]:pt-[1.5rem] min-[40rem]:pb-[1.5rem] min-[48rem]:w-[46rem] min-[48rem]:shadow-xl min-[64rem]:w-[56rem] min-[64rem]:shadow-xl min-[64]:pl-[1rem] min-[64]:pr-[1rem] min-[64]:pt-[1rem] min-[64]:pb-[1rem]">
					{/* Form Header */}
					<div className="bg-gradient-to-r from-blue-50 to-purple-50 min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-h-[7.625rem] flex flex-col items-center pl-[1rem] pr-[1rem] pt-[1.5rem] pb-[1.5rem] min-[40rem]:w-[38rem] min-[40rem]:min-h-[6.875rem] min-[48rem]:w-[46rem] min-[64rem]:w-[56rem]  min-[64rem]:min-h-[6.875rem]">
						<h3 className="font-bold text-[1.25rem] min-[40rem]:text-[1.5rem] ">
							Application Form
						</h3>
						<p className="text-center text-[#4B5563]">
							Please fill out all required fields to complete your application
						</p>
					</div>

					{/* Form body */}
					<div className=" ">
						<div className=" min-[48rem]:w-[46rem] min-[64rem]:w-[56rem] flex flex-col items-center mx-auto pl-4">
							{/* Personal Information */}
							<div className="min-w-full min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-h-[12rem] flex flex-col gap-4 mx-auto min-[40rem]:w-[38rem] min-[40rem]:min-h-[9.5rem] min-[40rem]:pl-6 min-[48rem]:w-[46rem] min-[64rem]:w-[52rem] min-[64rem]:items-start min-[64rem]:pl- min-[64rem]:pt-[2rem] min-[64rem]:pr-[2rem] min-[64rem]:pb-[2rem]">
								<div className="flex items-center gap-2 pt-4 ">
									<CiUser className="w-[1.25rem] min-h-[1.25rem] text-blue-700" />
									<p className="font-semibold text-[1.125rem] ">
										Personal Information
									</p>
								</div>
								<div className="min-w-full min-h-full min-[40rem]:w-[35rem] min-[40rem]:mx-auto min-[48rem]:w-[46rem] min-[64rem]:flex min-[64rem]:justify-center min-[64rem]:flex-row min-[64rem]:gap-3 min-[64rem]:items-center">
									{/* input fields for personal information... 1 First Name*/}
									<div className="min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-[4.25rem] flex flex-col gap-1 min-[48rem]:w-[46rem] min-[64rem]:w-[25.5rem]">
										<label
											htmlFor="firstName"
											className="block text-sm font-medium text-gray-700"
										>
											First Name
										</label>
										<input
											id="firstName"
											type="text"
											disabled={formState.isSubmitting || isPending}
											{...register("firstName", {
												required: "This field is required",
											})}
											className=" w-full min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[1.375rem] pt-2 pb-2 pl-3 pr-3 rounded-md border border-gray-400 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-gray-900 disabled:opacity-50 min-[40rem]:w-[35rem]  min-[48rem]:w-[43rem] min-[64rem]:w-[25.5rem]"
										/>

										<small className="text-[0.875rem] font-lato mt-1 text-red-500">
											{errors?.firstName && errors?.firstName?.message}
										</small>
									</div>

									{/* input fields for personal information... 2 Last Name*/}
									<div className="min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-[4.25rem] flex flex-col gap-1 min-[48rem]:w-[43rem] min-[64rem]:w-[25.5rem]">
										<label
											htmlFor="lastName"
											className="font-semibold font-lato"
										>
											Last Name <span className="text-red-500">*</span>
										</label>
										<input
											type="text"
											id="lastName"
											disabled={formState.isSubmitting || isPending}
											{...register("lastName", {
												required: "This field is required",
											})}
											className="ring ring-[#4B5563] focus:visible outline-none bg-transparent min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[1.375rem] pt-2 pb-2 pl-3 pr-3 rounded-md min-[40rem]:w-[35rem] min-[48rem]:w-[43rem]  min-[64rem]:w-[25.5rem]"
										/>
										<small className="text-[0.875rem] font-lato mt-1 text-red-500">
											{errors?.lastName && errors?.lastName?.message}
										</small>
									</div>
								</div>
							</div>

							{/* Contact Information */}
							<div className="mt-3 min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-h-[12rem] flex flex-col gap-4 min-[40rem]:w-[38rem] min-[40rem]:min-h-[9.5rem] min-[48rem]:w-[46rem]  min-[64rem]:w-[56rem] min-[64rem]:items-start min-[64rem]: min-[64rem]:pt-[2rem] min-[64rem]:pr-[2rem] min-[64rem]:pb-[2rem] min-[64rem]:mx-auto">
								<div className="flex items-center gap-2 min-[40rem]:pl-5 min-[64rem]:pl-0">
									<CiMail className="w-[1.25rem] min-h-[1.25rem] text-blue-700" />
									<p className="font-semibold text-[1.125rem]">
										Contact Information
									</p>
								</div>
								<div className="max-w-full flex flex-col gap-2 min-[40rem]:w-[35rem] min-[40rem]:mx-auto min-[48rem]:w-[43rem] min-[48rem]:items-start min-[64rem]:w-[56rem] min-[64rem]:flex-row min-[64rem]:items-center min-[64rem]: min-[64rem]:justify-center min-[64rem]:">
									{/* input fields for personal information... 2 First Name*/}
									<div className="min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-[4.25rem] flex flex-col gap-1 min-[64rem]:w-[25.5rem]">
										<label
											htmlFor="email"
											className="font-semibold font-lato flex gap-1"
										>
											Email Address<span className="text-red-500">*</span>
										</label>
										<input
											id="email"
											disabled={formState.isSubmitting || isPending}
											{...register("email", {
												required: "This field is required",
												pattern: {
													value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
													message: "Invalid email address",
												},
											})}
											className="ring ring-[#4B5563] focus:visible outline-none bg-transparent min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[1.375rem] pt-2 pb-2 pl-3 pr-3 rounded-md min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[64rem]:w-[25.5rem]"
										/>
										<small className="text-red-500 font-lato">
											{errors?.email && errors?.email?.message}
										</small>
									</div>

									{/* input fields for personal information... 2 Last Name*/}
									<div className="flex flex-col gap-2 min-[24.375rem]:w-[23.375rem] min-[40rem]:w-[35rem] min-[40rem]:mx-auto min-[48rem]:w-[43rem] min-[64rem]:w-[25.5rem]">
										<label
											htmlFor="phoneNumber"
											className="font-semibold font-lato flex gap-1"
										>
											Phone <span className="text-red-500">*</span>
										</label>

										<input
											type="text"
											id="phoneNumber"
											disabled={formState.isSubmitting || isPending}
											{...register("phoneNumber", {
												required: "This field is required",
											})}
											className="ring ring-[#4B5563] focus:visible outline-none bg-transparent min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[1.375rem] pt-2 pb-2 pl-3 pr-3 rounded-md min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[64rem]:w-[25.5rem]"
										/>

										{errors.phoneNumber && (
											<small className="text-red-500 text-sm font-lato">
												{errors.phoneNumber.message}
											</small>
										)}
									</div>
								</div>
							</div>

							{/* Address */}
							<div className="mt-5 min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-h-[12rem] flex flex-col gap-4 min-[40rem]:w-[38rem] min-[40rem]:min-h-[9.5rem] min-[40rem]:items-center min-[48rem]:w-[43rem] min-[48rem]:items-start min-[48rem]:mx-auto   min-[64rem]:w-[56rem] min-[64rem]:items-start min-[64rem]: min-[64rem]:pt-[2rem] min-[64rem]:pr-[2rem] min-[64rem]:pb-[2rem] min-[64rem]:mx-auto min-[64rem]:flex ">
								<div className="flex items-center gap-2 min-[40rem]:w-[38rem] min-[40rem]:flex min-[40rem]:pl-5 min-[48rem]:w-[43rem]min-[64rem]:p-0">
									<CiMail className="w-[1.25rem] min-h-[1.25rem] text-blue-700" />
									<p className="font-semibold text-[1.125rem]">Address</p>
								</div>
								{/*Home Address */}
								<div className="flex flex-col gap-2 min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[64rem]:w-[52rem]">
									<label
										htmlFor="streetAddress"
										className="font-semibold font-lato flex gap-1"
									>
										Street Address <span className="text-red-500">*</span>
									</label>

									<input
										type="text"
										id="streetAddress"
										disabled={formState.isSubmitting || isPending}
										{...register("streetAddress", {
											required: "This field is required",
										})}
										className="ring ring-[#4B5563] focus:visible outline-none bg-transparent min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[1.375rem] pt-2 pb-2 pl-3 pr-3 rounded-md min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[64rem]:w-[52rem] "
									/>

									{errors.streetAddress && (
										<small className="text-red-500 text-sm font-lato">
											{errors.streetAddress.message}
										</small>
									)}
								</div>

								{/* For City, State, Zip code */}
								<div
									className="
    min-w-full 
    min-[24.375rem]:w-[23.375rem] 
    min-[24.375rem]:min-[4.25rem] 
    flex flex-col gap-3 
    min-[40rem]:w-[35rem] 
    min-[40rem]:grid min-[40rem]:grid-cols-2 min-[40rem]:gap-3 
    min-[48rem]:w-[43rem] 
    min-[64rem]:w-[52rem] min-[64rem]:flex min-[64rem]:flex-row min-[64rem]:gap-4
  "
								>
									{/* City */}
									<div className="flex flex-col gap-1 min-[64rem]:flex-1">
										<label
											htmlFor="city"
											className="font-semibold font-lato flex gap-1"
										>
											City <span className="text-red-500">*</span>
										</label>
										<input
											type="text"
											id="city"
											disabled={formState.isSubmitting || isPending}
											{...register("city", {
												required: "This field is required",
											})}
											className="
        ring ring-[#4B5563] outline-none bg-transparent 
        pt-2 pb-2 pl-3 pr-3 rounded-md 
        min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[1.375rem]
        min-[40rem]:w-[17.5rem] min-[48rem]:w-[21rem] min-[64rem]:w-full
      "
										/>
										{errors.city && (
											<small className="text-red-500 text-sm font-lato">
												{errors.city.message}
											</small>
										)}
									</div>

									{/* State */}
									<div className="flex flex-col gap-1 min-[64rem]:flex-1">
										<label
											htmlFor="state"
											className="font-semibold font-lato flex gap-1"
										>
											State <span className="text-red-500">*</span>
										</label>
										<input
											type="text"
											id="state"
											disabled={formState.isSubmitting || isPending}
											{...register("state", {
												required: "This field is required",
											})}
											className="
        ring ring-[#4B5563] outline-none bg-transparent 
        pt-2 pb-2 pl-3 pr-3 rounded-md 
        min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[1.375rem]
        min-[40rem]:w-[17.5rem] min-[48rem]:w-[21rem] min-[64rem]:w-full
      "
										/>
										<small className="text-[0.875rem] font-lato mt-1 text-red-500">
											{errors?.state && errors?.state?.message}
										</small>
									</div>

									{/* Zip code */}
									<div className="flex flex-col gap-1 min-[64rem]:flex-1">
										<label
											htmlFor="zipCode"
											className="font-semibold font-lato flex gap-1"
										>
											Zip Code <span className="text-red-500">*</span>
										</label>
										<input
											type="text"
											id="zipCode"
											disabled={formState.isSubmitting || isPending}
											{...register("zipCode", {
												required: "This field is required",
											})}
											className="
        ring ring-[#4B5563] outline-none bg-transparent 
        pt-2 pb-2 pl-3 pr-3 rounded-md 
        min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[1.375rem]
        min-[40rem]:w-[17.5rem] min-[48rem]:w-[21rem] min-[64rem]:w-full
      "
										/>
										<small className="text-[0.875rem] font-lato mt-1 text-red-500">
											{errors?.zipCode && errors?.zipCode?.message}
										</small>
									</div>
								</div>
							</div>
						</div>

						{/* Academic Information */}
						<div className="w-full mt-5 min-[24.375rem]:w-[23.375rem] min-[24.375rem]:min-h-[12rem] flex flex-col gap-4 mx-auto min-[40rem]:w-[38rem] min-[40rem]:min-h-[20rem] min-[48rem]:w-[43rem]  min-[48rem]:items-start min-[64rem]:w-[56rem] min-[64rem]:items-start min-[64rem]: min-[64rem]:pt-[2rem] min-[64rem]:pr-[2rem] min-[64rem]:pb-[2rem] min-[64rem]:mx-auto min-[80rem]:w-[52rem]">
							<div className="min-w-full flex items-center gap-2 min-[40rem]:pl-5  min-[48rem]:justify-start min-[48rem]:w-[43rem] min-[48rem]:pl-0 ">
								<FaGraduationCap className="w-[1.25rem] min-h-[1.25rem] text-blue-700" />
								<p className="font-semibold text-[1.125rem]">
									Academic Information
								</p>
							</div>
							{/*Preferred program & Preferred start date...  min-[40rem]:w-[38rem] min-[40rem]:min-h-[20rem]*/}
							<div className=" min-w-full min-[40rem]:w-[38rem] min-[40rem]:flex min-[40rem]:flex-col min-[40rem]:items-center min-[40rem]:gap-4 min-[48rem]:w-[43rem] min-[48rem]:items-start min-[64rem]:w-[52rem] min-[64rem]:flex-row min-[64rem]:items-center min-[64rem]:gap-3 min-[80rem]:w-[52rem] min-[80rem]:">
								{/* Preferred Program */}
								<div className="w-full flex flex-col min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[64rem]:w-[25.5rem]">
									<label
										className="w-full font-lato font-semibold min-h-[1.15625rem]"
										htmlFor="preferredProgram"
									>
										Preferred Program <span className="text-red-500 ">*</span>
									</label>

									<select
										id="preferredProgram"
										disabled={formState.isSubmitting || isPending}
										{...register("preferredProgram", {
											required: "Select a program",
										})}
										className="ring ring-[#4B5563] focus:visible outline-none bg-transparent min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[1.375rem] pt-2 pb-2 pl-3 pr-3 rounded-md min-[48rem]:w-[43rem] min-[64rem]:w-[25.5rem]"
									>
										<option value="" className="text-xs">
											Select a program
										</option>
										{preferredPrograms.map((program) => (
											<option
												className="text-xs font-lato"
												key={program.id}
												value={program.option}
											>
												{program.option}
											</option>
										))}
									</select>
									<small className="text-[0.875rem] font-lato mt-1 text-red-500">
										{errors?.preferredProgram &&
											errors?.preferredProgram?.message}
									</small>
								</div>

								{/* Preferred Start Date */}
								<div className="min-w-full flex flex-col min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[64rem]:w-[25.5rem]">
									<label
										htmlFor="PreferredDate"
										className="w-full font-lato font-semibold min-h-[1.15625rem]"
									>
										Preferred Start Date <span className="text-red-500">*</span>
									</label>
									<input
										disabled={formState.isSubmitting || isPending}
										type="date"
										id="preferredDate"
										{...register("preferredDate", {
											required: "Select a date",
										})}
										value={selectedDate}
										onChange={(e) => setSelectedDate(e.target.value)}
										className="ring ring-[#4B5563] focus:visible outline-none bg-transparent min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[1.375rem] pt-2 pb-2 pl-3 pr-3 rounded-md min-[48rem]:w-[43rem] min-[64rem]:w-[25.5rem]"
									/>
									<small className="text-[0.875rem] font-lato mt-1 text-red-500">
										{errors?.preferredDate && errors?.preferredDate?.message}
									</small>
								</div>
							</div>

							{/* Previous education */}
							<div className=" min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[6.75rem] mt-3 flex flex-col mx-auto min-[40rem]:flex min-[40rem]:flex-col min-[40rem]:w-[38rem] min-[40rem]:items-start min-[40rem]:pl-4 min-[48rem]:w-[43rem] min-[48rem]:pl-0 min-[64rem]:w-[52rem]  min-[80rem]:w-[52rem]">
								<label
									htmlFor="previousEducation"
									className="min-w-full font-lato font-semibold min-h-[1.15625rem]"
								>
									Previous Education <span className="text-red-500">*</span>
								</label>
								<textarea
									id="prevEducation"
									disabled={formState.isSubmitting || isPending}
									{...register("prevEducation", {
										required: "This field is required",
									})}
									minLength="4"
									maxLength="500"
									placeholder="Please describe your educational background"
									className="ring ring-[#4B5563] focus:visible outline-none bg-transparent min-[24.375rem]:w-[22.375rem] pt-2 pb-2 pl-3 pr-3 rounded-md min-[24.375rem]:min-h-[4.875rem] min-[40rem]:w-[35rem] min-[48rem]:w-[43rem]  min-[64rem]:w-[52rem] min-[64rem]:min-h-[7.375rem]"
								></textarea>
								<small className="text-[0.875rem] font-lato mt-1 text-red-500 ">
									{errors?.prevEducation && errors?.prevEducation?.message}
								</small>
							</div>
						</div>
					</div>

					{/* Personal Statement */}
					<div className="min-[24.375rem]:w-[22.375rem] min-[24.375rem]:min-h-[6.75rem] mt-8 flex flex-col mx-auto min-[40rem]:w-[38rem] pl min-[48rem]:w-[43rem] min-[48rem]:pl-0 min-[64rem]:w-[56rem] min-[64rem]:items-center  min-[80rem]:w-[52rem]">
						<div className="min-[64rem]:w-[52rem]">
							<p className="min-w-full font-lato font-semibold min-h-[1.15625rem] ">
								Personal Statement
							</p>
						</div>
						<div className="flex flex-col gap-2 pr-4 ">
							<label htmlFor="previousEducation">
								Why do you want to join EduVerse{" "}
								<span className="text-red-500">*</span>
							</label>
							<textarea
								id="personalStatement"
								{...register("personalStatement", {
									required: "Please upload a file",
								})}
								minLength=""
								maxLength="500"
								disabled={formState.isSubmitting || isPending}
								placeholder="Tell us about your goals and why you choose EduVerse..."
								className="ring ring-[#4B5563] focus:visible outline-none bg-transparent min-[24.375rem]:w-[22.375rem] pt-2 pb-2 pl-3 pr-3 rounded-sm min-[24.375rem]:min-h-[6.875rem] min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[64rem]:w-[52rem] "
							></textarea>
							<small className="text-[0.875rem] font-lato mt-1 text-red-500 ">
								{errors?.prevEducation && errors?.prevEducation?.message}
							</small>
						</div>
					</div>

					{/* Supporting documents */}
					<div className="min-[24.375rem]:w-[21.375rem] min-[24.375rem]:min-h-[17.5rem] flex flex-col gap-3 items-center mx-auto min-[40rem]:w-[38rem] min-[48rem]:w-[43rem] min-[48rem]:items-start min-[64rem]:w-[56rem] min-[80rem]:w-[52rem]">
						<div className="min-[24.375rem]:w-[21.375rem] min-[24.375rem]:min-h-[1.75rem] flex items-center gap-1 min-[40rem]:w-[35rem] min-[40rem]:pt-5 min-[64rem]:w-[52rem] min-[64rem]:pl-5 ">
							<GoUpload className="text-blue-600 font-bold w-[1.25rem] min-h-[1.125rem]" />
							<p className="font-semibold min-h-[1.15625rem] font-lato">
								Supporting Documents
							</p>
						</div>

						<div className="flex flex-col gap-4 min-[40rem]:w-[35rem] min-[64rem]:w-[52rem] min-[64rem]:flex-row min-[64rem]:justify-center min-[64rem]:mx-auto min-[64rem]:min-h-[7rem]">
							{/* documents 1... Upload Transcript */}
							<div className="relative border min-[24.375rem]:w-[21.375rem] flex flex-col items-center mx-auto pl-4 pr-4 pt-4 pb-8 border-dotted min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[80rem]:w-[25.5rem] min-[80rem]:min-h-[4.75rem] rounded-md">
								<label
									htmlFor="fileTranscript"
									className=" mx-auto flex flex-col justify-center items-center min-h-full "
								>
									<span className="w-[2rem] min-h-[2rem] h-[2rem] ">
										<GoUpload className=" min-h-full text-gray-500 w-full" />
									</span>
									<p className="text-[0.875rem] text-[#020817] font-semibold font-lato">
										Upload Transcript
									</p>
									<p className="text-[0.75rem] font-light font-lato text-gray-400">
										PDF, DOC, <span>or</span> DOCX
									</p>
								</label>

								<Controller
									name="fileTranscript"
									control={control}
									rules={{ required: "Please upload your transcript" }}
									render={({
										field: { onChange, ref },
										fieldState: { error },
									}) => (
										<>
											<input
												type="file"
												id="fileTranscript"
												disabled={formState.isSubmitting || isPending}
												ref={ref}
												onChange={(e) => {
													const file = e.target.files?.[0];
													if (file) {
														onChange(file);
													} else {
														onChange(null);
													}
												}}
												value={undefined}
												accept=".pdf,.doc,.docx"
												className="min-w-full outline-none opacity-0 absolute inset-0 w-full h-full cursor-pointer min-h-[4.75rem] mx-auto container min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] overflow-hidden min-[80rem]:w-[25.5rem] min-[80rem]:min-h-[4.75rem]"
											/>
											{error && (
												<small className="text-[0.875rem] font-lato mt-1 text-red-500">
													{error?.message}
												</small>
											)}
										</>
									)}
								/>
							</div>

							{/* documents 2... Upload Resume*/}
							<div className="relative min-[24.375rem]:w-[21.375rem] flex flex-col items-center mx-auto pl-4 pr-4 pt-4 pb-8 border border-dotted min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] rounded-md min-[80rem]:w-[25.5rem] min-[80rem]:min-h-[4.75rem]">
								<label
									htmlFor="fileResume"
									className=" mx-auto flex flex-col justify-center items-center min-h-full "
								>
									<span className="w-[2rem] min-h-[2rem] h-[2rem] ">
										<GoUpload className=" min-h-full text-gray-500 w-full" />
									</span>
									<p className="text-[0.875rem] text-[#020817] font-semibold font-lato">
										Upload Resume
									</p>
									<p className="text-[0.75rem] font-light font-lato text-gray-400">
										PDF, DOC, <span>or</span> DOCX
									</p>
								</label>

								<Controller
									name="fileResume"
									control={control}
									rules={{ required: "Please upload your resume" }}
									render={({
										field: { onChange, value, ...field },
										fieldState: { error },
									}) => (
										<>
											<input
												type="file"
												id="fileResume"
												disabled={formState.isSubmitting || isPending}
												{...field}
												onChange={(e) => {
													const file = e.target.files?.[0];
													onChange(file);
												}}
												accept=".pdf,.doc,.docx"
												className="min-w-full opacity-0 absolute inset-0 w-full h-full cursor-pointer min-h-[4.75rem] mx-auto container min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[80rem]:w-[25.5rem] min-[80rem]:min-h-[4.75rem]"
											/>
											{error && (
												<small className="text-[0.875rem] font-lato mt-1 text-red-500">
													{error.message}
												</small>
											)}
										</>
									)}
								/>
							</div>
						</div>
					</div>

					{/* Horizontal rule */}
					<hr className="min-[24.375rem]:w-[21.375rem] mt-5 mb-3 mx-auto min-[40rem]:w-[35rem] min-[40rem]:pb-5 border-gray-200 min-[48rem]:w-[43rem] min-[64rem]:w-[52rem] " />
					{/* Button */}
					<div className="min-[24.375rem]:w-[21.375rem] mx-auto flex flex-col-reverse gap-4 min-[40rem]:w-[35rem] min-[40rem]: min-[40rem]:items-center ">
						<button
							disabled={isPending}
							className={`text-white w-auto min-w-full bg-gradient-to-r from-blue-600 to-purple-600  hover:to-purple-700 sm:max-w-[24.25rem] min-h-[2.75rem] rounded-md font-lato sm:px-2 font-semibold text-sm md:min-h-[3.75rem] lg:min-w-[11.619375rem] lg:min-h-[2.75rem] min-[40rem]:w-[35rem] min-[48rem]:w-[43rem] min-[64rem]:w-[11.61rem] ${
								isPending && "hover:bg-blue-300"
							} `}
						>
							{isPending ? "Submitting..." : "Submit Application"}
						</button>

						{/* Checkbox */}
						<div className="flex gap-1">
							<input
								id="checkBox"
								type="checkbox"
								disabled={isPending}
								checked={confirmed}
								onChange={() => setConfirmed((confirm) => !confirm)}
								className={` w-5 h-5 rounded-md border border-gray-400 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer`}
							/>

							<small className="text-xs font-light">
								By clicking this box, you agree to our terms of Service and
								Privacy Policy
							</small>
						</div>
					</div>
				</div>
			</form>

			{/* Footer */}
			<div className="mt-5">
				<Footer />
			</div>
		</div>
	);
});

export default ApplicationForm;
