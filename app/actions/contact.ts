"use server";

import { writeClient } from "@/lib/write-client";

export async function submitContactMessage(formData: FormData) {
  try {
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      return {
        success: false,
        message: "Please complete all required fields.",
      };
    }

    await writeClient.create({
      _type: "contactMessage",
      name,
      email,
      subject,
      message,
      read: false,
      submittedAt: new Date().toISOString(),
    });

    return {
      success: true,
      message: "Your message has been sent successfully.",
    };
  } catch (error) {
    console.error("Contact Form Error:", error);

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
