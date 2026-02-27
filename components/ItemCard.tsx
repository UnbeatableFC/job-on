import { ItemCardProps } from "@/types";
import { Badge, Button, Group, Paper, Stack, Text } from "@mantine/core";

export function ItemCard({ item, onSelect }: ItemCardProps) {
  return (
    <Paper withBorder p="md" radius="md" style={{ cursor: 'pointer' }}>
      <Stack gap="md">
        <Group justify="center">
          <Text size="48px">{item.image}</Text>
        </Group>
        <Stack gap="xs">
          <Group justify="space-between">
            <Text fw={600}>{item.name}</Text>
            <Badge size="sm">{item.category}</Badge>
          </Group>
          <Text size="sm" c="dimmed">{item.description}</Text>
          <Group justify="space-between" align="center">
            <Text fw={700} size="lg">${item.price}</Text>
            <Text size="xs" c="dimmed">Stock: {item.stock}</Text>
          </Group>
        </Stack>
        <Button fullWidth onClick={() => onSelect(item)}>
          Add to Cart
        </Button>
      </Stack>
    </Paper>
  )
}