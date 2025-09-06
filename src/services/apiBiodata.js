import supabase, { supabaseUrl } from "./supabase";

// Function to fetch the biodata form
export async function getBiodataForm() {
	const { data, error } = await supabase.from("biodataForm").select("*");
  
  if(!data) return null;

	if (error) {
		console.error("Error fetching biodata:", error);
		throw new Error(error?.message || "Failed to fetch biodata");
	}

	return data;
}



//// Function to update the biodata form
export async function updateBiodataForm(biodataForm) {
  // 1. Validate file.. Check if the file is a File object
  if (!(biodataForm.photo instanceof File)) {
    throw new Error("Invalid file object");
  }

  // 2. Generate filename
  const imageName = `${Date.now()}-${biodataForm.photo.name.replace(/\//g, '')}`;

  // 3. Upload with error handling
  const { error: uploadError } = await supabase.storage
    .from('biodataformphoto')
    .upload(imageName, biodataForm?.photo, { //The imageName represent the key in the supabse bucket storage
      contentType: biodataForm.photo.type,
    });

  //If there's an error while uploading the image throw some error
  if (uploadError) {
    console.error("Storage error:", uploadError);
    throw new Error(`Upload failed: ${uploadError.message}`);
  }


  // 4. Save imageUrl
  //	https://rcxyqdqxoxuysuvwgfog.supabase.co/storage/v1/object/public/biodataformphoto/1754702793370-FB_IMG_1688810904320.jpg
  const imageUrl = `${supabaseUrl}/storage/v1/object/public/biodataformphoto/${imageName}`;
  const { data, error } = await supabase
    .from('biodataForm')
    .insert([{...biodataForm, photo: imageUrl }]);

  if (error) throw error;
  
  return data;
}


