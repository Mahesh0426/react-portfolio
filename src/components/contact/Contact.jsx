import React from "react";
import Section from "../Section";
import ContactInfo from "./ContactInfo";
import { MessageForm } from "./messageForm";

function Contact() {
  return (
    <Section id="contact" number="07" title="Contact">
      <p className="font-display text-3xl sm:text-4xl leading-tight mb-10">
        Have a project in mind? Let’s talk.
      </p>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <ContactInfo />
        <MessageForm />
      </div>
    </Section>
  );
}

export default Contact;
