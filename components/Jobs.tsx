"use client";

import { useState } from "react";
import {
  Stack,
  SimpleGrid,
  Paper,
  Group,
  Text,
  Badge,
  Button,
  Drawer,
  TextInput,
  FileInput,
  Select,
  Textarea,
  LoadingOverlay,
} from "@mantine/core";
import {
  IconMapPin,
  IconClock,
  IconReceiptDollar,
  IconUpload,
} from "@tabler/icons-react";
import { Job } from "@/types";
import { MOCK_JOBS } from "@/utils/mockData";
import { showSuccessNotification } from "@/utils/notifications";

export function Jobs() {
  const [selectedJob, setSelectedJob] = useState<
    string | number | null
  >(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    resume: null as File | null,
    experience: "",
    coverLetter: "",
  });

  const handleApply = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsLoading(false);
    setSelectedJob(null);
    showSuccessNotification(
      "Application Submitted",
      "Your application has been sent successfully!",
    );
    setFormData({
      name: "",
      email: "",
      resume: null,
      experience: "",
      coverLetter: "",
    });
  };

  return (
    <Stack gap="lg">
      <div>
        <Text size="xl" fw={600} mb="md">
          Featured Job Opportunities
        </Text>
        <Text c="dimmed" size="sm">
          Browse and apply to open positions
        </Text>
      </div>

      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
        {MOCK_JOBS.map((job: Job) => (
          <Paper
            key={job.id}
            p="lg"
            radius="md"
            withBorder
            style={{ cursor: "pointer", transition: "all 0.2s" }}
            className="hover:shadow-md"
            onClick={() => setSelectedJob(job.id)}
          >
            <Stack gap="md">
              <div>
                <Group justify="space-between" mb="xs">
                  <Text fw={600} size="lg">
                    {job.title}
                  </Text>
                  <Badge size="lg">{job.company}</Badge>
                </Group>
                <Text c="dimmed" size="sm">
                  {job.company}
                </Text>
              </div>

              <Stack gap="xs">
                <Group gap="sm">
                  <IconReceiptDollar size={16} />
                  <Text size="sm">{job.salary}</Text>
                </Group>
                <Group gap="sm">
                  <IconMapPin size={16} />
                  <Text size="sm">{job.location}</Text>
                </Group>
                <Group gap="sm">
                  <IconClock size={16} />
                  <Text size="sm" c="dimmed">
                    {job.posted}
                  </Text>
                </Group>
              </Stack>

              <Button
                fullWidth
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedJob(job.id);
                }}
              >
                Apply Now
              </Button>
            </Stack>
          </Paper>
        ))}
      </SimpleGrid>

      <Drawer
        opened={selectedJob !== null}
        onClose={() => setSelectedJob(null)}
        title="Apply for Position"
        size="md"
        position="right"
      >
        <LoadingOverlay
          visible={isLoading}
          zIndex={1000}
          overlayProps={{ radius: "sm", blur: 2 }}
        />
        <Stack gap="md">
          <TextInput
            label="Full Name"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.currentTarget.value,
              })
            }
            required
          />

          <TextInput
            label="Email"
            placeholder="your@email.com"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.currentTarget.value,
              })
            }
            required
          />

          <FileInput
            label="Upload Resume"
            placeholder="Select your resume"
            leftSection={<IconUpload size={16} stroke={1.5} />}
            value={formData.resume}
            onChange={(file) =>
              setFormData({ ...formData, resume: file })
            }
            accept=".pdf,.doc,.docx"
            clearable
            withAsterisk
            mt="md"
            // Use your Geist font for the input text
            styles={{
              input: { fontFamily: "var(--font-geist-sans)" },
            }}
          />

          <Select
            label="Experience Level"
            placeholder="Select level"
            data={[
              { value: "entry", label: "Entry Level" },
              { value: "mid", label: "Mid Level" },
              { value: "senior", label: "Senior Level" },
              { value: "lead", label: "Lead/Manager" },
            ]}
            value={formData.experience}
            onChange={(val) =>
              setFormData({ ...formData, experience: val || "" })
            }
          />

          <Textarea
            label="Cover Letter"
            placeholder="Tell us why you're a great fit..."
            minRows={4}
            value={formData.coverLetter}
            onChange={(e) =>
              setFormData({
                ...formData,
                coverLetter: e.currentTarget.value,
              })
            }
          />

          <Group grow>
            <Button
              variant="default"
              onClick={() => setSelectedJob(null)}
            >
              Cancel
            </Button>
            <Button onClick={handleApply} loading={isLoading}>
              Submit Application
            </Button>
          </Group>
        </Stack>
      </Drawer>
    </Stack>
  );
}
