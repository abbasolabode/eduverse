import { MdClose } from "react-icons/md";
import { IoPlayOutline } from "react-icons/io5";
import { useModalClip } from "../context/OpenModalContext";
import { createPortal } from "react-dom";
import { useEffect } from "react";
import { useOutsideClick } from "../hook/useOutsideClick";

export default function ModalClip() {
	//Extracting data object from useModalClip Hook in the OpenModalContext
	const { closeModal, isOpenModal } = useModalClip();
	
	//The useOutsideClick custom hook is called with closeModal
	const ref = useOutsideClick(closeModal);

	// Close on Escape key
	useEffect(() => {
		//Return if isOpenModal does not exist
		if (!isOpenModal) return;

		//e.key is actually the key that's being pressed and passed to the handleKeyDown function
		function handleKeyDown(e) {
			//checks if the e.key (the key pressed) is equal to escape key, close the modal
			e.key === "Escape" && closeModal();
		}
		//Listening for the keydown event
		document.addEventListener("keydown", handleKeyDown);
		//Cleanup function
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [isOpenModal, closeModal]);

	return createPortal(
		<>
			{isOpenModal && (
				<div className="fixed min-w-full inset-0 z-[1000] flex items-center justify-center bg-gray-200 backdrop-blur-sm  bg-opacity-30 min-[40rem]:w-[40rem] ">
					<div
						className="mx-4 rounded-lg bg-white p-6 shadow-4xl min-[24.375rem]:h-[20.8925625rem] min-[36rem]:min-h-[25.367187rem] min-[80rem]:w-[52.875rem] min-[80rem]:min-h-[40.6875rem]"
						ref={ref}
					>
						<div className="flex justify-between min-[24.375rem]:w-[20rem] min-[24.375rem]:h-[4.625rem] min-[40rem]:justify-evenly min-[40rem]:w-[34.875rem] min-[40rem]:gap-3 min-[80rem]:w-[50.875rem] min-[80rem]: min-[80rem]:justify-between min-[80rem]:gap-8">
							<div className="min-[24.375rem]:text-center min-[40rem]:text-start">
								<h2 className="text-lg font-medium text-[#020817]">
									Virtual Campus Tour
								</h2>
								<p className="text-sm text-[#64748B]">
									Explore our beautiful campus from the comfort of your home
								</p>
							</div>
							{/* Close modal button */}
							<button
								onClick={() => closeModal()}
								className="flex justify-center text-center "
							>
								<MdClose className="cursor-pointer text-red-500 w-4 " />
							</button>
						</div>

						<div className="mt-6 rounded-md bg-gray-200 min-[40rem]:min-h-[15rem] ">
							{/* Video container  */}
							<div className="w-full overflow-hidden rounded-md  min-[40rem]:min-h-[15rem] min-[80rem]:min-h-[29.7425rem]">
								<video
									className="w-full  min-[40rem]:min-h-[15rem] min-[80rem]:min-h-[29.7425rem]"
									controls
									autoPlay
									muted
									playsInline
								>
									<source src="images/video.mp4" type="video/mp4" />
									Your browser does not support the video tag.
								</video>
							</div>
						</div>
					</div>
				</div>
			)}
		</>,
		document.body
	);
}
