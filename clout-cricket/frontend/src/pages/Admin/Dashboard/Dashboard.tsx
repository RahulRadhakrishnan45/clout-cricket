
import {
  Box,
  Flex,
  Grid,
  Heading,
  Text,
  Button,
  SimpleGrid,
} from '@chakra-ui/react';

import {
  Package,
  CheckCircle,
  EyeOff,
  Layers,
  Plus,
  ExternalLink,
  ShoppingBag,
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  // Temporary data - We will connect this to the backend later.
  const stats = [
    {
      title: 'Total Products',
      value: '24',
      icon: Package,
      color: '#3B82F6',
    },
    {
      title: 'Active Products',
      value: '18',
      icon: CheckCircle,
      color: '#16A34A',
    },
    {
      title: 'Inactive Products',
      value: '6',
      icon: EyeOff,
      color: '#F59E0B',
    },
    {
      title: 'Categories',
      value: '8',
      icon: Layers,
      color: '#8B5CF6',
    },
  ];

  const recentProducts = [
    {
      name: 'English Willow Bat',
      category: 'Cricket Bats',
      status: 'Active',
      date: '08 Dec 2026',
    },
    {
      name: 'Leather Cricket Ball',
      category: 'Cricket Balls',
      status: 'Active',
      date: '07 Dec 2026',
    },
    {
      name: 'Batting Gloves',
      category: 'Accessories',
      status: 'Inactive',
      date: '06 Dec 2026',
    },
  ];

  return (
    <Box>
      {/* Welcome Section */}
      <Flex
        justify="space-between"
        align="center"
        wrap="wrap"
        gap={4}
        mb={8}
      >
        <Box>
          <Heading size="xl" mb={2}>
            Dashboard
          </Heading>

          <Text color="gray.500">
            Welcome back! Here's what's happening with your store.
          </Text>
        </Box>

        <Button
          colorPalette="orange"
          onClick={() => navigate('/admin/products/add')}
        >
          <Plus size={18} />
          Add Product
        </Button>
      </Flex>

      {/* Overview Cards */}
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap={5} mb={10}>
        {stats.map((stat) => {
          const StatIcon = stat.icon;

          return (
            <Box
              key={stat.title}
              bg="white"
              p={5}
              borderRadius="lg"
              border="1px solid"
              borderColor="gray.200"
              boxShadow="sm"
            >
              <Flex justify="space-between" align="center" mb={4}>
                <Text color="gray.500" fontSize="sm" fontWeight="medium">
                  {stat.title}
                </Text>

                <Box
                  p={2}
                  borderRadius="md"
                  bg={`${stat.color}15`}
                  color={stat.color}
                >
                  <StatIcon size={20} />
                </Box>
              </Flex>

              <Heading size="2xl">{stat.value}</Heading>
            </Box>
          );
        })}
      </SimpleGrid>

      {/* Quick Actions */}
      <Box mb={10}>
        <Heading size="lg" mb={5}>
          Quick Actions
        </Heading>

        <SimpleGrid columns={{ base: 1, md: 3 }} gap={5}>
          <Button
              variant="outline"
              color="gray.800"
              borderColor="gray.300"
              bg="white"
              h="100px"
              justifyContent="flex-start"
              p={5}
              _hover={{
                bg: 'gray.100',
                borderColor: 'orange.400',
              }}
              onClick={() => navigate('/admin/products/add')}
            >
              <Plus size={24} color="#EA580C" />

              <Box textAlign="left">
                <Text fontWeight="semibold" color="gray.800">
                  Add New Product
                </Text>
                <Text fontSize="xs" color="gray.500">
                  Add products to your store
                </Text>
              </Box>
          </Button>

          <Button
            variant="outline"
            color="gray.800"
            borderColor="gray.300"
            bg="white"
            h="100px"
            justifyContent="flex-start"
            p={5}
            _hover={{
              bg: 'gray.100',
              borderColor: 'orange.400',
            }}
            onClick={() => navigate('/admin/products')}
          >
            <ShoppingBag size={24} />
            <Box textAlign="left">
              <Text fontWeight="semibold">Manage Products</Text>
              <Text fontSize="xs" color="gray.500">
                Edit, activate or deactivate products
              </Text>
            </Box>
          </Button>

          <Button
            variant="outline"
            color="gray.800"
            borderColor="gray.300"
            bg="white"
            h="100px"
            justifyContent="flex-start"
            p={5}
            _hover={{
              bg: 'gray.100',
              borderColor: 'orange.400',
            }}
            onClick={() => window.open('/', '_blank')}
          >
            <ExternalLink size={24} />
            <Box textAlign="left">
              <Text fontWeight="semibold">View Website</Text>
              <Text fontSize="xs" color="gray.500">
                Visit the Clout Cricket website
              </Text>
            </Box>
          </Button>
        </SimpleGrid>
      </Box>

      {/* Recent Products */}
      <Box
        bg="white"
        border="1px solid"
        borderColor="gray.200"
        borderRadius="lg"
        p={5}
        boxShadow="sm"
      >
        <Flex justify="space-between" align="center" mb={5}>
          <Box>
            <Heading size="lg">Recent Products</Heading>
            <Text color="gray.500" fontSize="sm" mt={1}>
              Recently added products to your store.
            </Text>
          </Box>

          <Button
            variant="outline"
            size="sm"
            color="gray.800"
            borderColor="gray.300"
            bg="white"
            _hover={{
              bg: 'gray.100',
              borderColor: 'orange.400',
            }}
            onClick={() => navigate('/admin/products')}
          >
            View All
          </Button>
        </Flex>

        <Box overflowX="auto">
          <Box minW="600px">
            {/* Table Header */}
            <Grid
              templateColumns="2fr 1.5fr 1fr 1.5fr"
              p={3}
              bg="gray.50"
              borderRadius="md"
              fontWeight="semibold"
              fontSize="sm"
            >
              <Text>Product</Text>
              <Text>Category</Text>
              <Text>Status</Text>
              <Text>Date Added</Text>
            </Grid>

            {/* Table Rows */}
            {recentProducts.map((product, index) => (
              <Grid
                key={index}
                templateColumns="2fr 1.5fr 1fr 1.5fr"
                p={3}
                borderBottom="1px solid"
                borderColor="gray.100"
                alignItems="center"
                fontSize="sm"
              >
                <Text fontWeight="medium">{product.name}</Text>

                <Text color="gray.500">{product.category}</Text>

                <Text
                  fontSize="xs"
                  fontWeight="semibold"
                  color={product.status === 'Active' ? 'green.600' : 'orange.600'}
                >
                  {product.status}
                </Text>

                <Text color="gray.500">{product.date}</Text>
              </Grid>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;