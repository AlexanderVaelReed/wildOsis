import styled from "styled-components";
import { formatCurrency } from "../../utils/helpers";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCabin } from "../../services/apiCabins";
import { toast } from "react-hot-toast";
import { useState } from "react";
import { createPortal } from "react-dom";
import CreateCabinForm from "./CreateCabinForm";

const EditOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  padding: 2rem;
  background-color: var(--backdrop-color);
  backdrop-filter: blur(4px);
`;

const EditDialog = styled.div`
  position: relative;
  width: min(80rem, 100%);
  max-height: calc(100vh - 4rem);
  overflow-y: auto;
  border-radius: var(--border-radius-lg);
  background-color: var(--color-grey-0);
  box-shadow: var(--shadow-lg);
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1.2rem;
  right: 1.6rem;
  z-index: 1;
  border: none;
  background: none;
  color: var(--color-grey-600);
  cursor: pointer;
`;
const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  /* transform: scale(1.66666) translateX(-2px); */
  transform: scale(1.5) translateX(-7px);
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 1fr;
  column-gap: 2.4rem;
  align-items: center;
  padding: 1.2rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }
`;

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

const Price = styled.div`
  font-family: "Sono";
  font-weight: 600;
`;

const Discount = styled.div`
  font-family: "Sono";
  font-weight: 500;
  color: var(--color-green-700);
`;

function CabinRow({ cabin }) {
  const [showForm, setShowForm] = useState(false);
  const {
    id: cabinId,
    name,
    image,
    maxCapacity,
    regularPrice,
    discount,
  } = cabin;

  const queryClient = useQueryClient();

  const { mutate, isLoading: isDeleting } = useMutation({
    mutationFn: deleteCabin,
    onSuccess: () => {
      toast.success("Cabin deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
    },
    onError: (error) => {
      console.error(error);
      toast.error("Cabin could not be deleted");
    },
  });

  return (
    <>
    <TableRow role="row">
      <Img src={image} alt={name} />
      <Cabin>{name}</Cabin>
      <div>Fits up to {maxCapacity} guests</div>
      <Price>{formatCurrency(regularPrice)}</Price>
      <Discount>{formatCurrency(discount)}</Discount>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button type="button" onClick={() => mutate(cabinId)} disabled={isDeleting}>
          Delete
        </button>
        <button type="button" onClick={() => setShowForm(true)} disabled={isDeleting}>
          Edit
        </button>
      </div>
    </TableRow>
    {showForm &&
      createPortal(
        <EditOverlay
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowForm(false);
          }}
        >
          <EditDialog role="dialog" aria-modal="true" aria-label={`Edit ${name}`}>
            <CloseButton
              type="button"
              aria-label="Close edit form"
              onClick={() => setShowForm(false)}
            >
              Close
            </CloseButton>
            <CreateCabinForm
              cabinToEdit={cabin}
              onClose={() => setShowForm(false)}
            />
          </EditDialog>
        </EditOverlay>,
        document.body
      )}
    </>
  );
}

export default CabinRow;
