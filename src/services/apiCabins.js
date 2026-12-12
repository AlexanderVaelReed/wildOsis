import supabase from "./supabase";

export async function getCabins() {
  const { data, error } = await supabase.from("cabins").select("*");

  if (error) {
    console.error(error);
    throw new Error("Cabins could not be loaded");
  }

  return data;
}


export async function createCabin(newCabin) {

// https://jmfkunvcsoypdqqxeifi.supabase.co/storage/v1/object/public/cabins-images/cabin-001.jpg


  const { data, error } = await supabase.from("cabins").insert([newCabin]);

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be created");
  }

  return data;
}

// export async function updateCabin(id, updatedData) {
//   const { data, error } = await supabase.from("cabins").update(updatedData).eq("id", id);

//   if (error) {
//     console.error(error);
//     throw new Error("Cabin could not be updated");
//   }

//   return data;
// }



export async function deleteCabin(id) {
  const { data, error } = await supabase.from("cabins").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Cabin could not be deleted");
  }

  return data;
}