import React from "react";
import { BsFillTelephoneFill } from "react-icons/bs";
import { CgMail } from "react-icons/cg";
import { MdLocationOn } from "react-icons/md";

const ContactInfo = () => {
  return (
    <div>
      <ContactItem
        icon={<BsFillTelephoneFill size={18} />}
        text="+61 0426182793"
        href="tel:+61415571816"
      />
      <ContactItem
        icon={<CgMail size={18} />}
        text="kunwarmahesh29@gmail.com"
        href="mailto:kunwarmahesh29@gmail.com"
      />
      <ContactItem
        icon={<MdLocationOn size={18} />}
        text="Sydney, NSW Australia"
        href="https://www.google.com/maps/place/Sydney,+NSW,+Australia"
      />
    </div>
  );
};

const ContactItem = ({ icon, text, href }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 py-4 border-b border-line hover:text-accent transition-colors"
    >
      <div className="text-accent">{icon}</div>
      <span className="text-sm">{text}</span>
    </a>
  );
};

export default ContactInfo;
