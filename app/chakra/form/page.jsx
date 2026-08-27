"use client";

import {
  ChakraProvider,
  defaultSystem,
  Box,
  Button,
  Card,
  Field,
  Heading,
  Input,
  NativeSelect,
  Stack,
  Text,
  Checkbox,
} from "@chakra-ui/react";

export default function ChakraForm() {
  return (
    <ChakraProvider value={defaultSystem}>
      <Box
        minH="100vh"
        bg="gray.900"
        color="white"
        py={10}
        px={4}
      >
        <Card.Root
          maxW="600px"
          mx="auto"
          bg="gray.800"
          color="white"
        >
          <Card.Body p={8}>
            <Stack gap={5}>
              <Box>
                <Heading size="lg">
                  User Registration
                </Heading>

                <Text color="gray.400" mt={2}>
                  Create a new user account.
                </Text>
              </Box>

              <Field.Root>
                <Field.Label>
                  Full Name
                </Field.Label>

                <Input
                  placeholder="Enter your full name"
                  bg="gray.700"
                />
              </Field.Root>

              <Field.Root>
                <Field.Label>
                  Email Address
                </Field.Label>

                <Input
                  type="email"
                  placeholder="Enter your email"
                  bg="gray.700"
                />
              </Field.Root>

              <Field.Root>
                <Field.Label>
                  Select Role
                </Field.Label>

                <NativeSelect.Root>
                  <NativeSelect.Field bg="gray.700">
                    <option value="">
                      Select a role
                    </option>
                    <option value="developer">
                      Developer
                    </option>
                    <option value="designer">
                      Designer
                    </option>
                    <option value="manager">
                      Manager
                    </option>
                  </NativeSelect.Field>

                  <NativeSelect.Indicator />
                </NativeSelect.Root>
              </Field.Root>

              <Checkbox.Root>
                <Checkbox.HiddenInput />
                <Checkbox.Control />
                <Checkbox.Label>
                  I agree to the terms and conditions
                </Checkbox.Label>
              </Checkbox.Root>

              <Button
                colorPalette="blue"
                size="lg"
                width="full"
              >
                Register
              </Button>
            </Stack>
          </Card.Body>
        </Card.Root>
      </Box>
    </ChakraProvider>
  );
}