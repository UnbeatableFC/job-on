import { notifications } from '@mantine/notifications';
import { IconCheck } from '@tabler/icons-react';

/**
 * Displays a styled success notification using Mantine
 * @param title - The bold header of the notification
 * @param message - The descriptive text below the header
 */
export const showSuccessNotification = (title: string, message: string) => {
  notifications.show({
    title,
    message,
    color: 'teal', // Standard success green/teal
    icon: <IconCheck size={18} />,
    loading: false,
    autoClose: 4000, // Closes after 4 seconds
    withCloseButton: true,
    styles: (theme) => ({
      root: {
        '&::before': { backgroundColor: theme.colors.teal[6] },
      },
      title: { fontWeight: 700, fontFamily: 'var(--font-geist-sans)' },
      description: { fontFamily: 'var(--font-geist-sans)' },
    }),
  });
};