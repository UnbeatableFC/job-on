'use client';

import { Stack, Text, Button, Group, ThemeIcon } from '@mantine/core';
import { IconPackageOff } from '@tabler/icons-react';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <Stack align="center" justify="center" gap="lg" py="xl">
      <ThemeIcon size="xl" radius="xl" variant="light" color="gray">
        <IconPackageOff size={32} />
      </ThemeIcon>
      <div style={{ textAlign: 'center' }}>
        <Text fw={600} size="lg" mb="xs">
          {title}
        </Text>
        <Text c="dimmed" size="sm">
          {description}
        </Text>
      </div>
      {action && (
        <Button onClick={action.onClick}>{action.label}</Button>
      )}
    </Stack>
  );
}
