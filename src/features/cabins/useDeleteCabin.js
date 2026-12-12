import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCabin  as deleteCabinApi} from "../../services/apiCabins";
import { toast } from "react-hot-toast";


export function useDeleteCabin() {
  const queryClient = useQueryClient();

  const { mutate :deleteCabin, isLoading: isDeleting } = useMutation({
    mutationFn: deleteCabinApi,
    onSuccess: () => {
      toast.success("Cabin deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
    },
    onError: (error) => {
      console.error(error);
      toast.error("Cabin could not be deleted");
    },
  });


  return { deleteCabin, isDeleting };
}
