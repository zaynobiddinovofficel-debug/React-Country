import { HStack, Button } from "@chakra-ui/react";

export default function Pagination({ page, setPage, totalPages }) {
  return (
    <HStack mt={6}>
      <Button isDisabled={page === 1} onClick={() => setPage(page - 1)}>Prev</Button>
      <Button>{page}</Button>
      <Button isDisabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</Button>
    </HStack>
  );
}