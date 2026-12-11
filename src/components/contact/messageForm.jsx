import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const MessageForm = () => {
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const ServiceID = import.meta.env.VITE_YOUR_SERVICE_ID;
  const TemplateID = import.meta.env.VITE_YOUR_TEMPLATE_ID;
  const PublicKey = import.meta.env.VITE_YOUR_PUBLIC_KEY;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!senderName || !senderEmail || !message) {
      toast.error("Please enter all fields.", {
        position: "bottom-right",
        autoClose: 3000,
      });
      return;
    }

    const templateParams = {
      from_name: senderName,
      from_email: senderEmail,
      to_email: "kunwarmahesh29@gmail.com",
      subject: "New message from your Website",
      message: message,
    };

    emailjs
      .send(ServiceID, TemplateID, templateParams, PublicKey)
      .then(() => {
        toast.success("Message sent successfully! ✅", {
          position: "bottom-right",
          autoClose: 3000,
        });
        setSenderName("");
        setSenderEmail("");
        setMessage("");
      })
      .catch(() => {
        toast.error("Error sending message. ❌", {
          position: "bottom-right",
          autoClose: 3000,
        });
      });
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="w-full"
      >
        <div className="mb-4">
          <label className="block text-sm text-muted mb-1.5">Your Name</label>
          <input
            type="text"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            className="w-full p-3 rounded-lg bg-card border border-line focus:outline-none focus:border-ink text-sm"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm text-muted mb-1.5">Your Email</label>
          <input
            type="email"
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            className="w-full p-3 rounded-lg bg-card border border-line focus:outline-none focus:border-ink text-sm"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm text-muted mb-1.5">Your Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="5"
            className="w-full p-3 rounded-lg bg-card border border-line focus:outline-none focus:border-ink text-sm"
          ></textarea>
        </div>
        <button
          type="submit"
          className="btn-primary w-full justify-center"
        >
          Send Message
        </button>
        <ToastContainer />
      </form>
    </div>
  );
};
