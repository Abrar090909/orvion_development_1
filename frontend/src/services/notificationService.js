import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

/**
 * Create a new notification for a user
 * @param {string} userId - The user ID to send notification to
 * @param {object} notificationData - Notification data
 * @returns {Promise<string>} - The created notification ID
 */
export const createNotification = async (userId, notificationData) => {
    try {
        const { type, title, message, link, priority = 'normal' } = notificationData;

        const notificationRef = await addDoc(collection(db, 'notifications'), {
            userId,
            type, // 'project', 'payment', 'license', 'message', 'system'
            title,
            message,
            link, // Optional link to navigate to
            priority, // 'normal' or 'high'
            read: false,
            deleted: false,
            createdAt: serverTimestamp(),
        });

        return notificationRef.id;
    } catch (error) {
        console.error('Error creating notification:', error);
        throw error;
    }
};

/**
 * Create notifications for multiple users
 * @param {string[]} userIds - Array of user IDs
 * @param {object} notificationData - Notification data
 */
export const createBulkNotifications = async (userIds, notificationData) => {
    try {
        const promises = userIds.map((userId) =>
            createNotification(userId, notificationData)
        );
        await Promise.all(promises);
    } catch (error) {
        console.error('Error creating bulk notifications:', error);
        throw error;
    }
};

// Notification templates for common scenarios
export const NotificationTemplates = {
    projectAssigned: (projectTitle) => ({
        type: 'project',
        title: 'New Project Assigned',
        message: `You have been assigned to "${projectTitle}". Check it out!`,
        link: '/my-projects',
        priority: 'normal',
    }),

    projectDeadline: (projectTitle, daysLeft) => ({
        type: 'project',
        title: 'Project Deadline Reminder',
        message: `"${projectTitle}" is due in ${daysLeft} days. Don't forget to submit your work.`,
        link: '/my-projects',
        priority: daysLeft <= 3 ? 'high' : 'normal',
    }),

    projectApproved: (projectTitle) => ({
        type: 'project',
        title: 'Project Approved',
        message: `Your "${projectTitle}" project has been approved and marked as complete.`,
        link: '/my-projects',
        priority: 'normal',
    }),

    paymentReceived: (amount, projectTitle) => ({
        type: 'payment',
        title: 'Payment Received',
        message: `₹${amount.toLocaleString()} has been credited to your account for "${projectTitle}".`,
        link: '/payments',
        priority: 'normal',
    }),

    licenseExpiring: (daysLeft) => ({
        type: 'license',
        title: 'License Expiry Warning',
        message: `Your vendor license will expire in ${daysLeft} days. Please renew to continue.`,
        link: '/profile',
        priority: 'high',
    }),

    newMessage: (senderName, projectTitle) => ({
        type: 'message',
        title: 'New Message from Client',
        message: `${senderName} has sent you a message regarding "${projectTitle}".`,
        link: '/my-projects',
        priority: 'normal',
    }),

    systemUpdate: (title, message) => ({
        type: 'system',
        title,
        message,
        link: null,
        priority: 'normal',
    }),
};
