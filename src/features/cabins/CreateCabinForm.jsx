import { useForm } from "react-hook-form";
import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import { Textarea } from "../../ui/Textarea";
import { useMutation } from "@tanstack/react-query";
import { createEditCabin } from "../../services/apiCabins";
import { toast } from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import FormRow from "../../ui/FormRow";

function CreateCabinForm() {
  const queryClient = useQueryClient();

  const { register, handleSubmit, reset, getValues, formState } = useForm();

  const { errors } = formState;
  const imageField = register("image", {
    required: "Cabin photo is required",
  });

  const { mutate, isLoading: isCreating } = useMutation({
    mutationFn: createEditCabin,
    onSuccess: () => {
      toast.success("Cabin created successfully");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
    },
    onError: (error) => {
      toast.error("Failed to create cabin");
    },
  });

  function onSubmit(data) {
    const image = data.image?.[0] ?? data.image;
    if (!image) {
      toast.error("Cabin photo is required");
      return;
    }

    const cabin = { ...data, image };
    console.log(cabin);
    mutate(cabin);
    reset();
  }
  function onError(errors) {
    const values = getValues();
    console.log({ ...values, image: values.image?.[0], errors });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit, onError)}>
      <FormRow label="Cabin name" error={errors?.name?.message} disabled={isCreating}>
        <Input
          type="text"
          id="name"
          {...register("name", {
            required: "Cabin name is required",
          })}
        />
      </FormRow>

      <FormRow label="Maximum capacity" error={errors?.maxCapacity?.message} disabled={isCreating}>
        <Input
          type="number"
          id="maxCapacity"
          {...register("maxCapacity", {
            required: "Capacity is required",
            valueAsNumber: true,
            min: { value: 1, message: "Capacity must be at least 1" },
            max: { value: 10, message: "Capacity cannot exceed 10" },
          })}
        />
      </FormRow>

      <FormRow label="Regular price" error={errors?.regularPrice?.message} disabled={isCreating}>
        <Input
          type="number"
          id="regularPrice"
          {...register("regularPrice", {
            required: "Regular price is required",
            valueAsNumber: true,
            min: {
              value: 0,
              message: "Regular price must be a positive number",
            },
          })}
        />
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message} disabled={isCreating}>
        <Input
          type="number"
          id="discount"
          defaultValue={0}
          {...register("discount", {
            required: "Discount is required",
            valueAsNumber: true,
            validate: (value) =>
              value <= getValues().regularPrice ||
              "Discount cannot exceed regular price",
          })}
        />
      </FormRow>
      <FormRow
        label="Description for website"
        error={errors?.description?.message}
        disabled={isCreating}
      >
        <Textarea
          id="description"
          {...register("description", {
            required: "Description is required",
          })}
        />
      </FormRow>

      <FormRow
        label="Cabin photo"
        error={errors?.image?.message}
        disabled={isCreating}
      >
        <FileInput
          id="image"
          accept="image/*"
          {...imageField}
        />
      </FormRow>

      <FormRow>
        <Button varition="secondary" type="reset">
          Cancel
        </Button>
        <Button disabled={isCreating}>Add cabin</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
