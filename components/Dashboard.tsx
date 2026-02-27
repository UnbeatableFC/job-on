'use client';

import { stats } from '@/utils/mockData';
import { Grid, Paper, Stack, Group, Text, ThemeIcon, Progress, SimpleGrid } from '@mantine/core';




export function Dashboard() {
  return (
    <Stack gap="lg">
      <div>
        <Text size="xl" fw={600} mb="md">
          Welcome back! Here&apos;s your overview
        </Text>
      </div>

      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="lg">
        {stats.map((stat) => (
          <Paper key={stat.title} p="md" radius="md" withBorder>
            <Group justify="space-between" mb="md">
              <Text c="dimmed" size="sm" fw={500}>
                {stat.title}
              </Text>
              <ThemeIcon size="lg" variant="light" radius="md" color={stat.color}>
                <stat.icon size={18} />
              </ThemeIcon>
            </Group>
            <Group align="flex-end" gap="xs" mb="md">
              <div>
                <Text fw={600} size="lg">
                  {stat.value}
                </Text>
              </div>
              <Text c={stat.diff > 0 ? 'teal' : 'red'} fw={500} size="sm">
                <span>{stat.diff > 0 ? '+' : ''}{stat.diff}%</span>
              </Text>
            </Group>
            <Progress value={stat.diff > 0 ? stat.diff * 5 : 50} color={stat.color} size="sm" />
          </Paper>
        ))}
      </SimpleGrid>

      <Paper p="lg" radius="md" withBorder>
        <Stack gap="md">
          <Text fw={600} size="lg">
            Quick Stats
          </Text>
          <Group grow>
            <div>
              <Text c="dimmed" size="sm" mb="xs">
                Platform Performance
              </Text>
              <Progress value={72} color="blue" size="md" />
            </div>
            <div>
              <Text c="dimmed" size="sm" mb="xs">
                User Engagement
              </Text>
              <Progress value={85} color="cyan" size="md" />
            </div>
            <div>
              <Text c="dimmed" size="sm" mb="xs">
                Revenue Growth
              </Text>
              <Progress value={62} color="teal" size="md" />
            </div>
          </Group>
        </Stack>
      </Paper>
    </Stack>
  );
}
