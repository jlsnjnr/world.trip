import { Box, Button, Container, Flex, Image, Link as ChakraLink, useBreakpointValue, useDisclosure, VStack, HStack, IconButton, Drawer, DrawerBody, DrawerOverlay, DrawerContent, DrawerCloseButton } from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import NextLink from "next/link";

export default function Header() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const isMobile = useBreakpointValue({ base: true, md: false });

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "Sobre", href: "#about" },
    { label: "Propriedades", href: "#properties" },
    { label: "Contato", href: "#contact" },
  ];

  const MenuLinks = ({ isMobileMenu = false }: { isMobileMenu?: boolean }) => (
    <HStack spacing={isMobileMenu ? "0" : "40px"} direction={isMobileMenu ? "column" : "row"} align={isMobileMenu ? "flex-start" : "center"} w={isMobileMenu ? "100%" : "auto"}>
      {menuItems.map((item) => (
        <NextLink key={item.label} href={item.href} passHref legacyBehavior>
          <ChakraLink
            fontSize={isMobileMenu ? "18px" : "16px"}
            fontWeight="500"
            color="white"
            _hover={{ color: "#C5A059", transition: "color 0.3s ease" }}
            onClick={isMobileMenu ? onClose : undefined}
          >
            {item.label}
          </ChakraLink>
        </NextLink>
      ))}
    </HStack>
  );

  return (
    <Box
      position="sticky"
      top="0"
      zIndex="1000"
      bg="#1B263B"
      boxShadow="0 2px 8px rgba(0, 0, 0, 0.1)"
      w="100%"
    >
      <Container maxW="1160px" py="16px">
        <Flex align="center" justify="space-between" w="100%">
          {/* Logo */}
          <Flex align="center" w={isMobile ? "auto" : "auto"}>
            <NextLink href="/" passHref legacyBehavior>
              <ChakraLink _hover={{ opacity: 0.8 }} transition="opacity 0.3s ease">
                <Image
                  src="/images/Logo.png"
                  alt="Logo"
                  h="40px"
                  objectFit="contain"
                />
              </ChakraLink>
            </NextLink>
          </Flex>

          {/* Desktop Menu */}
          {!isMobile && (
            <Flex align="center" justify="center" flex="1">
              <MenuLinks />
            </Flex>
          )}

          {/* Desktop CTA Button */}
          {!isMobile && (
            <Button
              bg="#C5A059"
              color="#1B263B"
              fontWeight="600"
              fontSize="14px"
              px="24px"
              py="12px"
              borderRadius="8px"
              _hover={{ bg: "#B8944A", transform: "translateY(-2px)", boxShadow: "0 4px 12px rgba(197, 160, 89, 0.3)" }}
              transition="all 0.3s ease"
              cursor="pointer"
            >
              Falar com Corretor
            </Button>
          )}

          {/* Mobile Hamburger Menu */}
          {isMobile && (
            <IconButton
              icon={<HamburgerIcon />}
              onClick={onOpen}
              variant="ghost"
              color="white"
              fontSize="24px"
              _hover={{ bg: "rgba(197, 160, 89, 0.1)" }}
            />
          )}
        </Flex>
      </Container>

      {/* Mobile Drawer Menu */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent bg="#1B263B">
          <DrawerCloseButton color="white" />
          <DrawerBody pt="40px">
            <VStack spacing="24px" align="flex-start">
              <MenuLinks isMobileMenu={true} />
              <Button
                w="100%"
                bg="#C5A059"
                color="#1B263B"
                fontWeight="600"
                fontSize="14px"
                py="12px"
                borderRadius="8px"
                _hover={{ bg: "#B8944A" }}
                transition="all 0.3s ease"
                cursor="pointer"
              >
                Falar com Corretor
              </Button>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}