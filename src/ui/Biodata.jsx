import { FiEdit } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useBiodata } from "../hook/useBiodata";
import { useAuthContext } from "../context/AuthContextProvider";

export default function Biodata() {
	//The useNavigate function to programatically navigate
	const navigate = useNavigate();

	// Get the user from the AuthContext
	// This will provide the user information to the component
	const { user: authenticatedUser = {} } = useAuthContext();

	// Fetch the biodata using the useBiodata hook
	// This will return the biodata of all the users which is an array of objects
	const { biodata } = useBiodata();
	

	// Find the authenticated user in the biodata array
	// This will match the user email with the biodata email
	const authUser = biodata?.find(
		(item) => item?.email === authenticatedUser?.email
	);


	return (
		<div className="min-[24.375rem]:w-[24.375rem] mb-5 min-h-[30rem] min-[40rem]:w-[40rem] min-[48rem]:w-[48rem] min-[64rem]:w-[64rem] min-[80rem]:w-[80rem] min-[80rem]:min-h-[22.25rem] mx-auto">
			{/* Navigation button to biodata Form */}
			<div className="min-w-full min-[64rem]:flex min-[64rem]:justify-end min-[24.375rem]:w-[24.375rem] min-[24.375rem]:min-h-[2.5rem] min-[40rem]:w-[40rem] min-[48rem]:w-[48rem] min-[80rem]:w-[76rem]">
				<div className="min-[24.375rem]:min-h-[2.5rem] flex justify-end items-center mr-4 mt-2 min-[40rem]:">
					<button
						onClick={() => navigate("/studentDashboard/biodataForm")}
						className="flex gap-2 justify-center items-center text-white bg-[#111827] rounded-md font-lato font-medium min-[24.375rem]:min-h-[2.5rem] pl-[1rem] pt-[0.5rem] pr-[1rem] pb-[0.5rem] "
					>
						<span>
							<FiEdit />
						</span>
						<p>Edit Biodata</p>
					</button>
				</div>
			</div>

			{/* Information details of the student */}
			<div
				className="min-[24.375rem]:w-[23rem] max-w-full mt-8 
                grid min-[64rem]:grid-cols-3 gap-4 
                mx-auto min-[40rem]:w-[39rem] min-[48rem]:w-[45.875rem] 
                min-[64rem]:w-[60rem] min-[80rem]:w-[76rem]"
			>
				{/* Personal Information */}
				<div className="w-full h-full rounded-md p-5 shadow-2xl bg-white/50 flex flex-col">
					<h3 className="font-semibold font-lato">Personal Information</h3>
					<div className="flex flex-col gap-4 pt-4 flex-grow">
						<span className="flex items-center justify-between w-full text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Full Name:
							</p>
							<p className="font-semibold font-lato">{authUser?.fullName}</p>
						</span>
						<span className="flex items-center justify-between w-full text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Student ID:
							</p>
							<p className="font-semibold font-lato">{authUser?.studentId}</p>
						</span>
						<span className="flex items-center justify-between w-full text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">Email:</p>
							<p className="font-semibold font-lato">{authUser?.email}</p>
						</span>
						<span className="flex items-center justify-between w-full text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">Phone:</p>
							<p className="font-semibold font-lato">{authUser?.phone}</p>
						</span>
						<span className="flex items-center justify-between w-full text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Date of Birth:
							</p>
							<p className="font-semibold font-lato">{authUser?.dob}</p>
						</span>
						<span className="flex items-center justify-between w-full text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Gender:
							</p>
							<p className="font-semibold font-lato">{authUser?.gender}</p>
						</span>
						<span className="flex items-center justify-between w-full text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Nationality:
							</p>
							<p className="font-semibold font-lato">{authUser?.nationality}</p>
						</span>
					</div>
				</div>

				{/* Academic Information */}
				<div className="w-full h-full rounded-md p-5 shadow-2xl bg-white/50 flex flex-col">
					<h3 className="font-semibold font-lato">Academic Information</h3>
					<div className="flex flex-col gap-4 pt-4 flex-grow">
						<span className="flex items-center justify-between text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Program:
							</p>
							<p className="font-semibold font-lato">{authUser?.program}</p>
						</span>
						<span className="flex items-center justify-between text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">Level:</p>
							<p className="font-semibold font-lato">{authUser?.level}</p>
						</span>
						<span className="flex items-center justify-between text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">Year:</p>
							<p className="font-semibold font-lato">{authUser?.year}</p>
						</span>
						<span className="flex items-center justify-between text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Semester:
							</p>
							<p className="font-semibold font-lato">{authUser?.semester}</p>
						</span>
						<span className="flex items-center justify-between text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">GPA:</p>
							<p className="font-semibold font-lato">-</p>
						</span>
						<span className="flex items-center justify-between text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Total Credits:
							</p>
							<p className="font-semibold font-lato">-</p>
						</span>
						<span className="flex items-center justify-between text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Expected Graduation:
							</p>
							<p className="font-semibold font-lato">May 2026</p>
						</span>
					</div>
				</div>

				{/* Contact Information */}
				<div className="w-full h-full rounded-md p-5 shadow-2xl bg-white/50 flex flex-col">
					<h3 className="font-semibold font-lato">Contact Information</h3>
					<div className="flex flex-col gap-4 pt-2 flex-grow">
						<span className="flex items-center justify-between w-full text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Permanent Address:
							</p>
							<p className="font-semibold font-lato">
								{authUser?.permanentAddress}
							</p>
						</span>
						<span className="flex items-center justify-between w-full text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Current Address:
							</p>
							<p className="font-semibold font-lato">
								{authUser?.currentAddress}
							</p>
						</span>
						<span className="flex items-center justify-between w-full text-[0.875rem]">
							<p className="min-h-[1.25rem] text-[#4B5563] font-lato">
								Emergency Contact:
							</p>
							<p className="font-semibold font-lato">
								{authUser?.emergencyContact}
							</p>
						</span>
					</div>
				</div>
			</div>
		</div>
	);
}
