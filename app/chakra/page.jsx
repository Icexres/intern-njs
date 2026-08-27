"use client";

import {
  ChakraProvider,
  defaultSystem,
  Box,
  Button,
  Card,
  Heading,
  Text,
  Badge,
  Avatar,
  Stack,
  HStack,
} from "@chakra-ui/react";

export default function ChakraPage() {
  return (
    <ChakraProvider value={defaultSystem}>
      <Box
        minH="100vh"
        bg="gray.900"
        display="flex"
        alignItems="center"
        justifyContent="center"
        p={6}
      >
        <Card.Root
          maxW="400px"
          bg="gray.800"
          color="white"
          borderRadius="xl"
          overflow="hidden"
          boxShadow="xl"
        >
          <Card.Body p={8}>
            <Stack align="center" gap={4}>
              <Avatar.Root size="xl">
                <Avatar.Fallback name="John Doe" />
                <Avatar.Image src="https://i.pravatar.cc/150?img=12" />
              </Avatar.Root>

              <Heading size="lg">
                John Doe
              </Heading>

              <Badge colorPalette="blue">
                Frontend Developer
              </Badge>

              <Text textAlign="center" color="gray.400">
                Passionate frontend developer interested in
                creating modern and responsive web applications.
              </Text>

              <HStack gap={3}>
                <Button colorPalette="blue">
                  Follow
                </Button>

                <Button variant="outline">
                  Message
                </Button>
              </HStack>
            </Stack>
          </Card.Body>
        </Card.Root>
      </Box>
    </ChakraProvider>
  );
}