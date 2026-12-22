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

import type { Product } from '../../../types/product.types';

import useDebounce from '../../../hooks/useDebounce';
import { useNavigate } from 'react-router-dom';

const API_URL = `${import.meta.env.VITE_API_URL}/admin/products`;

const Products = () => {
  const navigate = useNavigate();

  // States
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const debouncedSearch = useDebounce(search, 500);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const result = await response.json();

      const productList = Array.isArray(result)
        ? result
        : result.products ?? result.data ?? [];

      setProducts(productList);

    } catch (error) {
      console.error('Fetch products error:', error);
      setError('Unable to load products. Please try again.');

    } finally {
      setLoading(false);
    }
  },[]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    },0);
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  // Search products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // Toggle product status
  const toggleStatus = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
      });

      if (!response.ok) {
        throw new Error('Failed to update product status');
      }

      // Update UI after successful API request
      setProducts((prev) =>
        prev.map((product) =>
          product._id === id
            ? { ...product, status: !product.status }
            : product
        )
      );

    } catch (error) {
      console.error('Toggle status error:', error);
      alert('Unable to update product status');
    }
  };

  // Delete product
  const deleteProduct = async (id: string) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete product');
      }

      // Remove product from UI
      setProducts((prev) =>
        prev.filter((product) => product._id !== id)
      );

    } catch (error) {
      console.error('Delete product error:', error);
      alert('Unable to delete product');
    }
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
          Total Products: {products.length}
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

              {filteredProducts.map((product) => (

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
                        onClick={() => deleteProduct(product._id)}
                        title="Delete product"
                      >
                        <Trash2 size={15} />
                      </Button>

                    </HStack>
                  </td>

                </tr>

              ))}

              {filteredProducts.length === 0 && (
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

    </Box>
  );
};

export default Products;