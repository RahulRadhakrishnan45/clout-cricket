import { useState } from 'react';
import {
  Box,
  Flex,
  Heading,
  Text,
  Button,
  Input,
  HStack,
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


const initialProducts: Product[] = [
  {
    _id: '1',
    name: 'English Willow Bat',
    category: 'Cricket Bats',
    price: 12000,
    image: 'https://example.com/english-willow-bat.jpg',
    brand: 'SG',
    status: true,
  },
  {
    _id: '2',
    name: 'Kashmir Willow Bat',
    category: 'Cricket Bats',
    price: 4500,
    image: 'https://example.com/kashmir-willow-bat.jpg',
    brand: 'SG',
    status: true,
  },
  {
    _id: '3',
    name: 'Batting Gloves',
    category: 'Accessories',
    price: 1800,
    image: 'https://example.com/batting-gloves.jpg',
    brand: 'SG',
    status: false,
  },
];

const Products = () => {
  const navigate = useNavigate();
  
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  // Toggle product status
  const toggleStatus = (id: string) => {
    setProducts((prev) =>
      prev.map((product) =>
        product._id === id
          ? { ...product, status: !product.status }
          : product
      )
    );
  };

  // Delete product
  const deleteProduct = (id: string) => {
    setProducts((prev) =>
      prev.filter((product) => product._id !== id)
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

        <Button onClick={() => navigate('/admin/products/add')}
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

      {/* Products Table */}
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

                    <Button
                      size="sm"
                      variant="outline"
                      colorPalette="blue"
                      onClick={() => toggleStatus(product._id)}
                      title="Toggle status"
                    >
                      <Power size={15} />
                    </Button>

                    <Button
                      size="sm"
                      variant="outline"
                      colorPalette="orange"
                      title="Edit product"
                    >
                      <Pencil size={15} />
                    </Button>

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

    </Box>
  );
};

export default Products;