"use client";

import { MarketplaceItem } from "@/types";
import {
  Container,
  Grid,
  Paper,
  Stack,
  Text,
  Group,
  Button,
  Modal,
  Stepper,
  TextInput,
  Select,
  Checkbox,
  Loader,
  ThemeIcon,
} from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import { useState } from "react";
import { ItemCard } from "./ItemCard";
import { MOCK_ITEMS } from "@/utils/mockData";

export function MarketplacePage() {
  const [selectedItem, setSelectedItem] =
    useState<MarketplaceItem | null>(null);
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [checkoutData, setCheckoutData] = useState({
    quantity: "1",
    shippingMethod: "",
    address: "",
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
    agreeTerms: false,
  });

  const handleSelect = (item: MarketplaceItem) => {
    setSelectedItem(item);
    setStep(0);
    setCheckoutData({
      quantity: "1",
      shippingMethod: "",
      address: "",
      cardNumber: "",
      cardName: "",
      expiryDate: "",
      cvv: "",
      agreeTerms: false,
    });
  };

  const handleNextStep = async () => {
    if (step === 3) {
      // Process payment
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setLoading(false);
      setStep(4);
    } else {
      setStep(step + 1);
    }
  };

  const total = selectedItem
    ? (
        parseFloat(checkoutData.quantity) * selectedItem.price
      ).toFixed(2)
    : "0.00";
  const isStepValid =
    step === 0 ||
    (step === 1 && checkoutData.shippingMethod) ||
    (step === 2 && checkoutData.address) ||
    (step === 3 &&
      checkoutData.cardNumber &&
      checkoutData.cardName &&
      checkoutData.agreeTerms);

  return (
    <Container size="xl" py="xl">
      <Stack gap="lg">
        <div>
          <Text size="xl" fw={700}>
            Marketplace
          </Text>
          <Text size="sm" c="dimmed">
            Browse and purchase items from our collection.
          </Text>
        </div>
        <Grid>
          {MOCK_ITEMS.map((item) => (
            <Grid.Col key={item.id} span={{ base: 12, sm: 6, md: 4 }}>
              <ItemCard item={item} onSelect={handleSelect} />
            </Grid.Col>
          ))}
        </Grid>
      </Stack>

      <Modal
        opened={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={`Purchase: ${selectedItem?.name}`}
        size="md"
        closeOnClickOutside={false}
      >
        <Stepper
          active={step}
          onStepClick={setStep}
          allowNextStepsSelect={false}
        >
          <Stepper.Step
            label="Review Order"
            description="Check your order"
          >
            <Stack gap="md">
              <Paper withBorder p="md" radius="md">
                <Group justify="space-between" mb="md">
                  <Text fw={600}>{selectedItem?.name}</Text>
                  <Text fw={700}>${selectedItem?.price}</Text>
                </Group>
                <Select
                  label="Quantity"
                  placeholder="Select quantity"
                  data={["1", "2", "3", "4", "5"]}
                  value={checkoutData.quantity}
                  onChange={(value) =>
                    setCheckoutData({
                      ...checkoutData,
                      quantity: value || "1",
                    })
                  }
                />
                <Group
                  justify="space-between"
                  mt="md"
                  pt="md"
                  style={{
                    borderTop:
                      "1px solid var(--mantine-color-gray-2)",
                  }}
                >
                  <Text fw={600}>Total:</Text>
                  <Text fw={700} size="lg">
                    ${total}
                  </Text>
                </Group>
              </Paper>
              <Button fullWidth onClick={() => setStep(1)}>
                Continue to Shipping
              </Button>
            </Stack>
          </Stepper.Step>

          <Stepper.Step
            label="Shipping & Billing"
            description="Shipping details"
          >
            <Stack gap="md">
              <Select
                label="Shipping Method"
                placeholder="Select shipping method"
                data={[
                  {
                    value: "standard",
                    label: "Standard - 5-7 business days ($5.99)",
                  },
                  {
                    value: "express",
                    label: "Express - 2-3 business days ($12.99)",
                  },
                  { value: "overnight", label: "Overnight ($24.99)" },
                ]}
                value={checkoutData.shippingMethod}
                onChange={(value) =>
                  setCheckoutData({
                    ...checkoutData,
                    shippingMethod: value || "",
                  })
                }
              />
              <TextInput
                label="Shipping Address"
                placeholder="Enter your shipping address"
                value={checkoutData.address}
                onChange={(e) =>
                  setCheckoutData({
                    ...checkoutData,
                    address: e.currentTarget.value,
                  })
                }
              />
              <Group justify="space-between">
                <Button variant="outline" onClick={() => setStep(0)}>
                  Back
                </Button>
                <Button
                  onClick={() => setStep(2)}
                  disabled={
                    !checkoutData.shippingMethod ||
                    !checkoutData.address
                  }
                >
                  Continue to Payment
                </Button>
              </Group>
            </Stack>
          </Stepper.Step>

          <Stepper.Step label="Payment" description="Payment method">
            <Stack gap="md">
              <TextInput
                label="Cardholder Name"
                placeholder="John Doe"
                value={checkoutData.cardName}
                onChange={(e) =>
                  setCheckoutData({
                    ...checkoutData,
                    cardName: e.currentTarget.value,
                  })
                }
              />
              <TextInput
                label="Card Number"
                placeholder="4532 1234 5678 9010"
                value={checkoutData.cardNumber}
                onChange={(e) =>
                  setCheckoutData({
                    ...checkoutData,
                    cardNumber: e.currentTarget.value,
                  })
                }
              />
              <Group grow>
                <TextInput
                  label="Expiry Date"
                  placeholder="MM/YY"
                  value={checkoutData.expiryDate}
                  onChange={(e) =>
                    setCheckoutData({
                      ...checkoutData,
                      expiryDate: e.currentTarget.value,
                    })
                  }
                />
                <TextInput
                  label="CVV"
                  placeholder="123"
                  value={checkoutData.cvv}
                  onChange={(e) =>
                    setCheckoutData({
                      ...checkoutData,
                      cvv: e.currentTarget.value,
                    })
                  }
                />
              </Group>
              <Checkbox
                label="I agree to the terms and conditions"
                checked={checkoutData.agreeTerms}
                onChange={(e) =>
                  setCheckoutData({
                    ...checkoutData,
                    agreeTerms: e.currentTarget.checked,
                  })
                }
              />
              <Group justify="space-between">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button
                  onClick={handleNextStep}
                  disabled={
                    !checkoutData.cardNumber ||
                    !checkoutData.cardName ||
                    !checkoutData.agreeTerms ||
                    loading
                  }
                  leftSection={loading ? <Loader size={16} /> : null}
                >
                  {loading ? "Processing..." : "Complete Purchase"}
                </Button>
              </Group>
            </Stack>
          </Stepper.Step>

          <Stepper.Step label="Success" description="Order confirmed">
            <Stack gap="md" align="center" py="xl">
              <ThemeIcon
                size="xl"
                color="green"
                variant="light"
                radius="xl"
              >
                <IconCheck size={32} />
              </ThemeIcon>
              <Stack gap="xs" align="center">
                <Text fw={700} size="lg">
                  Order Confirmed!
                </Text>
                <Text c="dimmed">
                  Your order has been placed successfully.
                </Text>
                <Text size="sm" c="dimmed">
                  Order #12345 - Tracking number: TRACK123456
                </Text>
              </Stack>
              <Button fullWidth onClick={() => setSelectedItem(null)}>
                Continue Shopping
              </Button>
            </Stack>
          </Stepper.Step>
        </Stepper>
      </Modal>
    </Container>
  );
}
