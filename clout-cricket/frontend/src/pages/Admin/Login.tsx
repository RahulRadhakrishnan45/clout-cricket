import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { tokenService } from "../../services/token.service";

import {
    Box,
    Flex,
    VStack,
    Heading,
    Text,
    Image,
    Input,
    InputGroup,
    Button,
    Field,
    IconButton,
} from "@chakra-ui/react";

import { adminLogin } from "../../services/auth.service";
import toast from "react-hot-toast";

const Login = () => {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: FormEvent) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const data = await adminLogin({
                username,
                password
            });

            tokenService.saveTokens(data.accessToken, data.refreshToken)

            toast.success("Welcome back! Login successfull.");

            navigate("/admin");

        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Flex
            minH={{ base: "100dvh", md: "100vh" }}
            bg="#080808"
            align="center"
            justify="center"
            px={4}
            py={{ base: 3, md: 10 }}
        >

            <Box
                w="100%"
                maxW="420px"
                bg="#141414"
                border="1px solid"
                borderColor="#292929"
                borderRadius="xl"
                p={{ base: 5, sm:6, md: 10 }}
                boxShadow="0 15px 50px rgba(0,0,0,0.5)"
            >

                <VStack gap={{base: 4, md: 7}}>

                    {/* Clout Cricket Logo */}
                    <Image
                        src="/images/clout-cricket-dark-logo.png"
                        alt="Clout Cricket"
                        w={{ base: "190px", sm: "220px", md: "250px" }}
                        objectFit="contain"
                    />

                    {/* Heading */}
                    <VStack gap={1}>
                        <Heading
                            color="white"
                            fontSize="2xl"
                            fontWeight="semibold"
                        >
                            Admin Login
                        </Heading>

                        <Text
                            color="gray.400"
                            fontSize="sm"
                            textAlign="center"
                        >
                            Sign in to access your dashboard
                        </Text>
                    </VStack>

                    {/* Login Form */}
                    <Box
                        as="form"
                        w="100%"
                        onSubmit={handleLogin}
                    >

                        <VStack gap={{ base: 3, md: 5 }}>

                            {/* Username */}
                            <Field.Root required>

                                <Field.Label color="gray.300">
                                    Username
                                </Field.Label>

                                <Input
                                    type="text"
                                    placeholder="Enter your username"
                                    value={username}
                                    onChange={(e) =>
                                        setUsername(e.target.value)
                                    }
                                    bg="#202020"
                                    borderColor="#333"
                                    color="white"
                                    _placeholder={{
                                        color: "gray.500"
                                    }}
                                    _focus={{
                                        borderColor: "white",
                                        boxShadow: "none"
                                    }}
                                />

                            </Field.Root>

                            {/* Password */}
                            <Field.Root required>

                                <Field.Label color="gray.300">
                                    Password
                                </Field.Label>

                                <InputGroup
                                    endElement={
                                        <IconButton
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            size="xs"
                                            variant="ghost"
                                            color="gray.400"
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                        >
                                            {showPassword ? "Hide" : "Show"}
                                        </IconButton>
                                    }
                                >

                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        bg="#202020"
                                        borderColor="#333"
                                        color="white"
                                        _placeholder={{
                                            color: "gray.500"
                                        }}
                                        _focus={{
                                            borderColor: "white",
                                            boxShadow: "none"
                                        }}
                                    />

                                </InputGroup>

                            </Field.Root>

                            {/* Error Message */}
                            {error && (
                                <Box
                                    w="100%"
                                    bg="rgba(220,38,38,0.12)"
                                    border="1px solid"
                                    borderColor="red.700"
                                    borderRadius="md"
                                    p={3}
                                >
                                    <Text
                                        color="red.400"
                                        fontSize="sm"
                                    >
                                        {error}
                                    </Text>
                                </Box>
                            )}

                            {/* Login Button */}
                            <Button
                                type="submit"
                                w="100%"
                                bg="white"
                                color="black"
                                size="lg"
                                loading={loading}
                                loadingText="Signing in..."
                                disabled={loading}
                                _hover={{
                                    bg:"gray.300"
                                }}
                                _active={{
                                    bg:"gray.400"
                                }}
                            >
                                Login
                            </Button>

                        </VStack>

                    </Box>

                    {/* Footer */}
                    <Text
                        color="gray.600"
                        fontSize="xs"
                    >
                        © {new Date().getFullYear()} Clout Cricket
                    </Text>

                </VStack>

            </Box>

        </Flex>
    );
};

export default Login;