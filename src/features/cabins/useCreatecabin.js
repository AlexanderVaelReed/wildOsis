  
  import { useMutation, useQueryClient } from "@tanstack/react-query";
  import { createEditCabin } from "../../services/apiCabins";
  import { toast } from "react-hot-toast";
  
  
  export function useCreateCabin(onClose) {
  
  
  
  
  
  const queryClient = useQueryClient();
  const { mutate: createCabin, isLoading: isCreating } = useMutation({
    mutationFn: createEditCabin,
    onSuccess: () => {
      toast.success("Cabin created successfully");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
      onClose?.();
    },
    onError: (error) => {
      toast.error("Failed to create cabin");
    },
  });



  return { createCabin, isCreating };

}