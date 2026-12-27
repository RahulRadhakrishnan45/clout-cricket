import { useEffect, useState, useCallback } from 'react';

import {
  Box,
  Flex,
  Heading,
  Text,
  Button,
  Input,
  HStack,
  Spinner,
} from '@chakra-ui/react';

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Power,
} from 'lucide-react';

import './Products.css';

import { tokenService,handleUnauthorized } from '../../../services/token.service';

import toast from 'react-hot-toast';

import Pagination from '../../../components/Common/Pagination/Pagination';
import type { Product, Pagination as PaginationType } from '../../../types/product.types';

import useDebounce from '../../../hooks/useDebounce';
import { useNavigate } from 'react-router-dom';

const API_URL = `${import.meta.env.VITE_API_URL}/admin/products`;

const Products = () => {
  const navigate = useNavigate();

  const getAuthHeaders = () => {
    const token = tokenService.getAccessToken()

    if(!token) {
      handleUnauthorized(navigate);
      return null;
    }

    return {
      Authorization: `Bearer ${token}`,
    };
  };

  // States
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const debouncedSearch = useDebounce(search, 500);

  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationType | null>(null);

  const PRODUCTS_PER_PAGE = 9;

  // Fetch products
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const headers = getAuthHeaders()

      if(!headers) return;

      const params = new URLSearchParams({
        page: String(currentPage),
        limit: String(PRODUCTS_PER_PAGE),
        search: debouncedSearch,
      })

      const response = await fetch(`${API_URL}?${params}`, {
        method: 'GET',
        headers,
      })

      if(response.status === 401) {
        handleUnauthorized(navigate)
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      setProducts(result.products);
      setPagination(result.pagination);

    } catch (error) {
      console.error('Fetch products error:', error);
      setError(
        error instanceof Error 
          ? error.message
          : 'Unable to load products'
      );

    } finally {
      setLoading(false);
    }
  },[navigate, currentPage, debouncedSearch]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  // Toggle product status
  const toggleStatus = async (id: string) => {
  try {
    const headers = getAuthHeaders();

    if (!headers) return;

    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers,
    });

    if (response.status === 401) {
      handleUnauthorized(navigate);
      return;
    }

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to update product status');
    }

    setProducts((prev) =>
      prev.map((product) =>
        product._id === id
          ? { ...product, status: !product.status }
          : product
      )
    );

    toast.success('Product status updated successfully!');

  } catch (error) {
    console.error('Toggle status error:', error);

    toast.error(
      error instanceof Error
        ? error.message
        : 'Unable to update product status'
    );
  }
};

  // Delete product
  const deleteProduct = async (id: string) => {
    try {
      const headers = getAuthHeaders();

      if (!headers) return;

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers,
      });

      if (response.status === 401) {
        handleUnauthorized(navigate);
        return;
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete product');
      }

      toast.success('Product deleted successfully!');

      if(products.length ===1 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      } else {
        fetchProducts();
      }

    } catch (error) {
      console.error('Delete product error:', error);

      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to delete product'
      );
    }
  };

  const confirmDeleteProduct = (id: string) => {
    toast.custom(
      (t) => (
        <Box
          bg="white"
          p={4}
          borderRadius="lg"
          boxShadow="0 4px 25px rgba(0,0,0,0.18)"
          border="1px solid"
          borderColor="gray.200"
          width="350px"
        >
          <Text fontWeight="bold" color="gray.800" mb={2}>
            Delete Product?
          </Text>

          <Text fontSize="sm" color="gray.600" mb={4}>
            Are you sure you want to delete this product?
            This action cannot be undone.
          </Text>

          <HStack justify="flex-end" gap={3}>

            {/* Cancel */}
            <Button
              size="sm"
              variant="outline"
              borderColor="gray.300"
              color="gray.700"
              onClick={() => toast.remove(t.id)}
            >
              Cancel
            </Button>

            {/* Delete */}
            <Button
              size="sm"
              variant="solid"
              bg="#DC2626"
              color="#FFFFFF"
              _hover={{ bg: "#B91C1C" }}
              _active={{ bg: "#991B1B" }}
              onClick={() => {
                toast.remove(t.id);
                deleteProduct(id);
              }}
            >
              <Trash2 size={14} />
              Delete
            </Button>

          </HStack>
        </Box>
      ),
      {
        duration: Infinity,
        position: "top-center",
        style: {
          animation: "none",
          opacity: 1,
          transform: "none",
        },
      }
    );
  };

  return (
    <Box className="products-page">

      {/* Page Header */}
      <Flex
        justify="space-between"
        align="center"
        mb={8}
        wrap="wrap"
        gap={4}
      >
        <Box>
          <Heading size="xl" color="#222">
            Products
          </Heading>

          <Text color="gray.500" mt={2}>
            Manage your cricket products
          </Text>
        </Box>

        <Button
          onClick={() => navigate('/admin/products/add')}
          bg="#e87924"
          color="white"
          _hover={{ bg: '#cf6517' }}
        >
          <Plus size={18} />
          Add Product
        </Button>
      </Flex>

      {/* Search and Product Count */}
      <Flex
        justify="space-between"
        align="center"
        mb={6}
        wrap="wrap"
        gap={4}
      >
        <HStack
          border="1px solid #e2e2e2"
          borderRadius="md"
          px={3}
          bg="white"
          w={{ base: '100%', md: '350px' }}
        >
          <Search size={18} color="#888" />

          <Input
            placeholder="Search products..."
            border="none"
            outline="none"
            _focus={{ boxShadow: 'none' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </HStack>

        <Text color="gray.500" fontSize="sm">
          Total Products: {pagination?.totalProducts ?? 0}
        </Text>
      </Flex>

      {/* Loading */}
      {loading && (
        <Flex justify="center" py={10}>
          <Spinner size="xl" color="#e87924" />
        </Flex>
      )}

      {/* Error */}
      {!loading && error && (
        <Text color="red.500" textAlign="center" py={6}>
          {error}
        </Text>
      )}

      {/* Products Table */}
      {!loading && !error && (
        <Box
          bg="white"
          borderRadius="lg"
          border="1px solid #eee"
          overflowX="auto"
        >
          <table className="products-table">

            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {products.map((product) => (

                <tr key={product._id}>

                  <td>
                    <Text fontWeight="600" color="#222">
                      {product.name}
                    </Text>
                  </td>

                  <td>{product.category}</td>

                  <td>
                    ₹{product.price.toLocaleString('en-IN')}
                  </td>

                  <td>
                    <span
                      className={`product-status ${
                        product.status ? 'active' : 'inactive'
                      }`}
                    >
                      {product.status ? 'Active' : 'Inactive'}
                    </span>
                  </td>

                  <td>
                    <HStack gap={2}>

                      {/* Toggle Status */}
                      <Button
                        size="sm"
                        variant="outline"
                        colorPalette="blue"
                        onClick={() => toggleStatus(product._id)}
                        title="Toggle status"
                      >
                        <Power size={15} />
                      </Button>

                      {/* Edit */}
                      <Button
                        size="sm"
                        variant="outline"
                        colorPalette="orange"
                        title="Edit product"
                        onClick={() =>
                          navigate(`/admin/products/edit/${product._id}`)
                        }
                      >
                        <Pencil size={15} />
                      </Button>

                      {/* Delete */}
                      <Button
                        size="sm"
                        variant="outline"
                        colorPalette="red"
                        onClick={() => confirmDeleteProduct(product._id)}
                        title="Delete product"
                      >
                        <Trash2 size={15} />
                      </Button>

                    </HStack>
                  </td>

                </tr>

              ))}

              {products.length === 0 && (
                <tr>
                  <td colSpan={5} className="empty-products">
                    No products found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>
        </Box>
      )}

        {/* Pagination */}
        {!loading && !error && pagination && (
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={setCurrentPage}
          />
        )}

      </Box>
  ); 
};

export default Products;