import UtiliButton from "./UtiliButton";
import ModalClipButton from "./ModalClipButton";

export default function HeroSection() {
	return (
		<div className="min-w-full flex flex-col justify-center items-center bg-gradient-to-br mt-[-2rem] from-blue-900/100 via-purple-900/100 to-indigo-900/90 min-[24.375rem]:w-[24.375rem] min-[24.375rem]:h-[33.8125rem] min-[40rem]:w-[40rem] min-[40rem]:min-h-[45.5rem] min-[24.375rem]:min-h-[53.125rem] min-[48rem]:w-[48rem] min-[64rem]:w-[64rem] min-[80rem]:w-[80rem] min-[48rem]:min-h-[80rem] min-[96rem]:w-[96rem] overflow-hidden ">
			<div className=" flex flex-col items-center gap-[3rem] text-center min-[24.375rem]:gap-10 min-[40rem]:min-h-[17.75rem] min-[40rem]:w-[37rem] min-[40rem]:gap-30 min-[80rem]:w-[76rem] min-[48rem]:min-h-[21.25rem] min-[80rem]:gap-[10rem] min-[48rem]:w-[45rem] ">
				<div className="flex flex-col items-center gap-[3rem] min-[24.375rem]:w-[22.375rem] min-[24.375rem]:gap-3 min-[40rem]:h-[6.5rem] min-[40rem]:gap-20 min-[48rem]:w-[45rem] ">
					<h1 className="font-bold min-[48rem]:text-[3rem] min-[48rem]:w-[45rem] font-lato min-[48rem]:whitespace-nowrap text-white min-[24.375rem]:min-h-[2.34375rem] min-[24.375rem]:text-[1.875rem] min-[64rem]:min-h-[6.5rem] min-[64rem]:text-[3rem] min-[64rem]:whitespace-nowrap min-[40rem]:text-[3rem] min-[40rem]:w-[37rem] min-[64rem]:w-[37rem] min-[40rem]:min-h-full min-[80rem]:w-[76rem] min-[80rem]:min-h-[9.5rem]">
						Shape Your Future at <br/>{""}
						<span className="text-yellow-500">Campus Pathways</span>
					</h1>
					<p className="font-medium text-[1.2rem] text-white min-[40rem]:w-[37rem]  min-[80rem]:w-[56rem]  min-[80rem]:mr-[10rem] min-[80rem]:ml-[10rem] min-[80rem]:min-h-[4rem] min-[64rem]:whitespace-nowrap  min-[80]:text-[1.5rem] min-[80rem]:tracking-wide min-[64rem]:w-[37rem] min-[48rem]:w-[45rem]">
						Discover endless opportunities with our world-class education,
						cutting-edge <br /> research, and vibrant campus community.
					</p>
				</div>

				{/* Hero buttons */}
				<div className=" flex justify-center items-center gap-5 min-[24.375rem]:flex min-[24.375rem]:flex-col min-[24.375rem]:items-center min-[24.375rem]:min-h-[6.25rem] min-[40rem]:flex-row min-[24.375rem]:w-[22.375rem] mx-auto min-[40rem]:mt-[2rem]">
					{/* Button to navigate the user to the apply route */}
					<UtiliButton
						heroBtnStyle="min-[24.375rem]:w-[17.375rem] min-[24.375rem]:pl-[1.5rem] min-[24.375rem]:pr-[1.5rem] min-[24.375rem]:pt-[0.75rem] min-[24.375rem]:pb-[0.75rem] min-[24.375rem]:flex min-[24.375rem]:justify-center min-[24.375rem]:items-center shrink-0 min-[24.375rem]:w-[20.375rem] "
						moveToApply="/apply"
					/>
					{/* Button for the opening and closing of the modal */}
					<ModalClipButton heroBtnStyle=" min-[24.375rem]:w-[17.375rem] min-[24.375rem]:pl-[1.5rem] min-[24.375rem]:pr-[1.5rem] min-[24.375rem]:pt-[0.75rem] min-[24.375rem]:pb-[0.75rem] min-[24.375rem]:flex min-[24.375rem]:justify-center min-[24.375rem]:items-center shrink-0 backdrop-blur-sm min-[24.375rem]:w-[20.375rem] " />
				</div>
			</div>
		</div>
	);
}
