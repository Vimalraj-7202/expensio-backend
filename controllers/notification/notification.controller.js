import { getAllNotifications } from "../../services/notification/notification.service.js";

export const GetNotification = async (req, res) => {
  try {
    const notifications = await getAllNotifications();
    res.status(200).json({ success: true, data: notifications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
