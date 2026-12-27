import { Button, HStack } from "@chakra-ui/react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {

  if (totalPages <= 1) return null;

  return (
    <HStack justify="center" mt={6} gap={2}>

      <Button
        size="sm"
        variant="outline"
        color="#333333"
        bg="white"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </Button>

      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => (
          <Button
            key={page}
            size="sm"
            variant="solid"
            bg={currentPage === page ? "#e87924" : "white"}
            color={currentPage === page ? "white" : "#333333"}
            border="1px solid"
            borderColor={currentPage === page ? "#e87924" : "#d1d5db"}
            _hover={{
              bg: currentPage === page ? "#cf6517" : "#f3f4f6",
              color: currentPage === page ? "white" : "#111111",
            }}
            onClick={() => onPageChange(page)}
          >
            {page}
          </Button>
        )
      )}

      <Button
        size="sm"
        variant="outline"
        color="#333333"
        bg="white"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </Button>

    </HStack>
  );
};

export default Pagination;