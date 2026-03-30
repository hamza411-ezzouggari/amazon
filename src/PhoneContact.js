import React from "react";
import "./PhoneContact.css";
import PhoneIcon from "@material-ui/icons/Phone";

function PhoneContact() {
  const moroccanNumber = "+212 6XX XX XX XX";

  return (
    <div className="phoneContact">
      <div className="phoneContact__container">
        <PhoneIcon className="phoneContact__icon" />
        <a href={`tel:${moroccanNumber.replace(/\s/g, '')}`} className="phoneContact__number">
          {moroccanNumber}
        </a>
      </div>
    </div>
  );
}

export default PhoneContact;
