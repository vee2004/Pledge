import React, { useState } from "react";
import "../styles/TrainingVideos3.css";
import ViewPoliceIcon from "../assets/svg/viewpolice.svg";

const TrainingVideos = () => {
  const [isComplianceChecked, setIsComplianceChecked] = useState(false);

  const handleComplianceCheck = () => {
    setIsComplianceChecked(!isComplianceChecked);
  };

  return (
    <div className="training-videos-container">
      {/* Main Blue Rectangle Container */}
      <div className="main-rectangle">
        {/* White Text Area */}
        <div className="white-text-area">
          <div className="text-content">
            <h2 className="section-title">CONFIDENTIALITY PLEDGE</h2>
            <p className="section-subtitle">
              Aenean aliquet lectus vestibulum gravida sed vulputate vitae.
            </p>
            <div className="main-text">
              <p>
                Contrary to popular belief, Lorem Ipsum is not simply random
                text. It has roots in a piece of classical Latin literature from
                45 BC, making it over 2000 years old. Richard McClintock, a
                Latin professor at Hampden-Sydney College in Virginia, looked up
                one of the more obscure Latin words, consectetur, from a Lorem
                Ipsum passage, and going through the cites of the word in
                classical literature, discovered the undoubtable source. Lorem
                Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus
                Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero,
                written in 45 BC. This book is a treatise on the theory of
                ethics, very popular during the Renaissance. The first line of
                Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line
                in section 1.10.32.
              </p>
              <p>
                The standard chunk of Lorem Ipsum used since the 1500s is
                reproduced below for those interested. Sections 1.10.32 and
                1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also
                reproduced in their exact original form, accompanied by English
                versions from the 1914 translation by H. Rackham
              </p>
              <p>
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form, by
                injected humour, or randomised words which don't look even
                slightly believable. If you are going to use a passage of Lorem
                Ipsum, you need to be sure there isn't anything embarrassing
                hidden in the middle of text. All the Lorem Ipsum generators on
                the Internet tend to repeat predefined chunks as necessary,
                making this the first true generator on the Internet. It uses a
                dictionary of over 200 Latin words, combined with a handful of
                model sentence structures, to generate Lorem Ipsum which looks
                reasonable. The generated Lorem Ipsum is therefore always free
                from repetition, injected humour, or non-characteristic words
                etc.
              </p>
              <p>
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form, by
                injected humour, or randomised words which don't look even
                slightly believable. If you are going to use a passage of Lorem
                Ipsum, you need to be sure there isn't anything embarrassing
                hidden in the middle of text. All the Lorem Ipsum generators on
                the Internet tend to repeat predefined chunks as necessary.
              </p>
            </div>
          </div>
        </div>

        {/* Compliance Checkbox */}
        <div className="compliance-checkbox">
          <label className="checkbox-container">
            <input
              type="checkbox"
              checked={isComplianceChecked}
              onChange={handleComplianceCheck}
              className="checkbox-input"
            />
            <span className="checkbox-text">I agree</span>
          </label>
        </div>
      </div>

      {/* Submit Button - Outside blue rectangle, above View Policies */}
      <div className="submit-section-outside">
        <button className="submit-button">Submit</button>
      </div>

      {/* Action Bar - Below the light blue rectangle */}
      <div className="action-bar">
        <div className="view-policies-link">
          <img
            src={ViewPoliceIcon}
            alt="View policies"
            width="20"
            height="20"
          />
          <span>View Policies</span>
        </div>
      </div>
    </div>
  );
};

export default TrainingVideos;
