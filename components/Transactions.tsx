"use client";

import { MOCK_TRANSACTIONS } from "@/utils/mockData";
import {
  Container,
  Stack,
  Text,
  Table,
  Badge,
  Paper,
  Group,
  Input,
  Select,
  Button,
  TextInput,
} from "@mantine/core";
import { IconSearch, IconDownload } from "@tabler/icons-react";
import { useState } from "react";

function StatusBadge({ status }: { status: string }) {
  const statusConfig = {
    completed: { color: "green", label: "Completed" },
    pending: { color: "yellow", label: "Pending" },
    failed: { color: "red", label: "Failed" },
  };
  const config = statusConfig[status as keyof typeof statusConfig];
  return <Badge color={config.color}>{config.label}</Badge>;
}

function TypeBadge({
  type,
  amount,
}: {
  type: "income" | "expense" | string;
  amount: number;
}) {
  const isIncome = type === "income";

  return (
    <Badge
      color={isIncome ? "teal" : "red"}
      variant="light"
      // Using your Geist font for the numbers
      style={{ fontFamily: "var(--font-geist-mono)" }}
    >
      {isIncome ? "+" : "-"}${Math.abs(amount).toLocaleString()}
    </Badge>
  );
}

export function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<string | null>(null);

  const filteredTransactions = MOCK_TRANSACTIONS.filter((t) => {
    const matchesSearch =
      t.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      t.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = !filter || t.type === filter;
    return matchesSearch && matchesFilter;
  });

  const totalIncome = MOCK_TRANSACTIONS.filter(
    (t) => t.type === "income" && t.status === "completed",
  ).reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = MOCK_TRANSACTIONS.filter(
    (t) => t.type === "expense" && t.status === "completed",
  ).reduce((sum, t) => sum + t.amount, 0);

  return (
    <Container size="xl" py="xl">
      <Stack gap="lg">
        <div>
          <Text size="xl" fw={700}>
            Transactions
          </Text>
          <Text size="sm" c="dimmed">
            View all your income and expenses.
          </Text>
        </div>

        <Group grow>
          <Paper withBorder p="md" radius="md">
            <Stack gap="xs">
              <Text size="sm" c="dimmed">
                Total Income
              </Text>
              <Text size="xl" fw={700} c="green">
                ${totalIncome.toFixed(2)}
              </Text>
            </Stack>
          </Paper>
          <Paper withBorder p="md" radius="md">
            <Stack gap="xs">
              <Text size="sm" c="dimmed">
                Total Expenses
              </Text>
              <Text size="xl" fw={700} c="red">
                ${totalExpense.toFixed(2)}
              </Text>
            </Stack>
          </Paper>
          <Paper withBorder p="md" radius="md">
            <Stack gap="xs">
              <Text size="sm" c="dimmed">
                Net Balance
              </Text>
              <Text
                size="xl"
                fw={700}
                c={totalIncome - totalExpense > 0 ? "green" : "red"}
              >
                ${(totalIncome - totalExpense).toFixed(2)}
              </Text>
            </Stack>
          </Paper>
        </Group>

        <Paper withBorder p="md" radius="md">
          <Stack gap="md">
            <Group gap="sm">
              <TextInput
                placeholder="Search transactions..."
                // Change 'icon' to 'leftSection'
                leftSection={<IconSearch size={16} stroke={1.5} />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.currentTarget.value)}
                // Using flex: 1 for layout
                style={{ flex: 1 }}
                // Apply Geist font for a consistent dashboard look
                styles={{
                  input: { fontFamily: "var(--font-geist-sans)" },
                }}
              />
              <Select
                placeholder="Filter by type"
                data={[
                  { value: "income", label: "Income" },
                  { value: "expense", label: "Expenses" },
                ]}
                value={filter}
                onChange={setFilter}
                clearable
                w={200}
              />
              <Button
                leftSection={<IconDownload size={16} />}
                variant="light"
              >
                Export
              </Button>
            </Group>

            <div style={{ overflowX: "auto" }}>
              <Table striped>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Transaction ID</Table.Th>
                    <Table.Th>Date</Table.Th>
                    <Table.Th>Description</Table.Th>
                    <Table.Th>Category</Table.Th>
                    <Table.Th>Amount</Table.Th>
                    <Table.Th>Status</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {filteredTransactions.map((txn) => (
                    <Table.Tr key={txn.id}>
                      <Table.Td>
                        <Text size="sm" fw={500}>
                          {txn.id}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm">
                          {new Date(txn.date).toLocaleDateString()}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm">{txn.description}</Text>
                      </Table.Td>
                      <Table.Td>
                        <Badge size="sm" variant="light">
                          {txn.category}
                        </Badge>
                      </Table.Td>
                      <Table.Td>
                        <Text
                          size="sm"
                          fw={600}
                          c={txn.type === "income" ? "green" : "red"}
                        >
                          {txn.type === "income" ? "+" : "-"}$
                          {txn.amount.toFixed(2)}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <StatusBadge status={txn.status} />
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </div>
          </Stack>
        </Paper>
      </Stack>
    </Container>
  );
}
