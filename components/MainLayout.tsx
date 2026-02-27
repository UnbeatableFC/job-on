"use client";

import {
  AppShell,
  Burger,
  Group,
  Title,
  Menu,
  Avatar,
  ActionIcon,
  Switch,
  useMantineColorScheme,
  UnstyledButton,
  Text,
} from "@mantine/core";
import {
  IconMoon,
  IconSun,
  IconSearch,
  IconLogout,
  IconSettings,
} from "@tabler/icons-react";
import { useState } from "react";

// Update props to include the state management props
interface MainLayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function MainLayout({ children, currentPage, onPageChange }: MainLayoutProps) {
  const [opened, setOpened] = useState(false);
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();

  // Changed href to 'id' to match your state-based logic
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "jobs", label: "Jobs", icon: "💼" },
    { id: "marketplace", label: "Marketplace", icon: "🛍️" },
    { id: "transactions", label: "Transactions", icon: "💳" },
  ];

  return (
    <AppShell
      header={{ height: 70 }}
      navbar={{
        width: 250,
        breakpoint: "sm",
        collapsed: { mobile: !opened, desktop: false },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger
              opened={opened}
              onClick={() => setOpened(!opened)}
              hiddenFrom="sm"
              size="sm"
            />
            <Title order={2} size="h3" style={{ fontFamily: 'var(--font-geist-sans)' }}>
              {/* Dynamically show the current page title */}
              {navItems.find(i => i.id === currentPage)?.label || "Dashboard"}
            </Title>
          </Group>
          
          <Group gap="xs">
            <ActionIcon variant="subtle" size="lg" aria-label="Search">
              <IconSearch size={20} />
            </ActionIcon>
            
            <Switch
              checked={colorScheme === "dark"}
              onChange={() => toggleColorScheme()}
              thumbIcon={
                colorScheme === "dark" ? (
                  <IconMoon size={12} stroke={2.5} color="var(--mantine-color-blue-6)" />
                ) : (
                  <IconSun size={12} stroke={2.5} color="var(--mantine-color-yellow-4)" />
                )
              }
              size="md"
            />

            <Menu shadow="md" width={200}>
              <Menu.Target>
                {/* Removed ActionIcon wrapper to prevent double-button nesting issues */}
                <UnstyledButton>
                   <Avatar color="blue" radius="xl">JD</Avatar>
                </UnstyledButton>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item leftSection={<IconSettings size={14} />}>Settings</Menu.Item>
                <Menu.Item leftSection={<IconLogout size={14} />} color="red">Logout</Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        {navItems.map((item) => {
          const active = currentPage === item.id;
          return (
            <UnstyledButton
              key={item.id}
              onClick={() => {
                onPageChange(item.id);
                setOpened(false); // Close mobile menu on click
              }}
              style={{
                display: 'block',
                width: '100%',
                padding: 'var(--mantine-spacing-md)',
                borderRadius: 'var(--mantine-radius-md)',
                backgroundColor: active ? 'var(--mantine-color-blue-light)' : 'transparent',
                color: active ? 'var(--mantine-color-blue-filled)' : 'inherit',
                marginBottom: 4,
              }}
            >
              <Group>
                <span>{item.icon}</span>
                <Text 
                  size="sm" 
                  fw={active ? 600 : 400} 
                  style={{ fontFamily: 'var(--font-geist-sans)' }}
                >
                  {item.label}
                </Text>
              </Group>
            </UnstyledButton>
          );
        })}
      </AppShell.Navbar>

      <AppShell.Main style={{ fontFamily: 'var(--font-geist-sans)' }}>
        {children}
      </AppShell.Main>
    </AppShell>
  );
}