import React, { useState } from "react";
import "../styles/TrainingVideos2.css";
import ViewPoliciesIcon from "../assets/svg/viewpolice.svg";

const TrainingVideos = () => {
  const [isComplianceChecked, setIsComplianceChecked] = useState(false);

  const handleComplianceCheck = () => {
    setIsComplianceChecked(!isComplianceChecked);
  };

  return (
    <div className="training-videos-container">
      {/* Main Blue Rectangle Container */}
      <div className="main-rectangle">
        {/* Training Progress Bar */}
        <div className="training-progress-bar">
          {/* New Icon Above First Loader */}
          <div className="above-loader-icon">
            <svg
              width="51"
              height="25"
              viewBox="0 0 51 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="51" height="19" rx="9.5" fill="#E7E7E7" />
              <path
                d="M14.2587 12.494C14.5107 12.8953 14.7674 13.1753 15.0287 13.334C15.29 13.4927 15.5934 13.572 15.9387 13.572C16.3307 13.572 16.662 13.4507 16.9327 13.208C17.2034 12.9653 17.3387 12.62 17.3387 12.172C17.3387 11.892 17.292 11.6447 17.1987 11.43C17.1147 11.206 16.9654 11.0193 16.7507 10.87C16.536 10.7207 16.2467 10.6087 15.8827 10.534C15.528 10.45 15.0847 10.408 14.5527 10.408H13.3487V5.816H18.7667V7.384H15.0147V8.924H15.0707C15.668 8.924 16.2187 8.98467 16.7227 9.106C17.2267 9.218 17.6607 9.4 18.0247 9.652C18.398 9.904 18.6874 10.2307 18.8927 10.632C19.098 11.0333 19.2007 11.5187 19.2007 12.088C19.2007 12.592 19.1074 13.0353 18.9207 13.418C18.7434 13.8007 18.5054 14.1227 18.2067 14.384C17.908 14.636 17.5627 14.8273 17.1707 14.958C16.788 15.0887 16.3867 15.154 15.9667 15.154C15.668 15.154 15.3694 15.1213 15.0707 15.056C14.772 15 14.4827 14.9067 14.2027 14.776C13.932 14.636 13.6707 14.454 13.4187 14.23C13.176 14.006 12.9567 13.7307 12.7607 13.404L14.2587 12.494ZM24.2693 15.154C23.6066 15.154 23.0513 15.014 22.6033 14.734C22.1553 14.4447 21.7959 14.0713 21.5253 13.614C21.2546 13.1567 21.0586 12.648 20.9373 12.088C20.8159 11.5187 20.7553 10.9587 20.7553 10.408C20.7553 9.85733 20.8159 9.302 20.9373 8.742C21.0586 8.17267 21.2546 7.664 21.5253 7.216C21.7959 6.75867 22.1553 6.38533 22.6033 6.096C23.0513 5.80667 23.6066 5.662 24.2693 5.662C24.9226 5.662 25.4733 5.80667 25.9213 6.096C26.3786 6.38533 26.7426 6.75867 27.0133 7.216C27.2839 7.664 27.4799 8.17267 27.6013 8.742C27.7226 9.302 27.7833 9.85733 27.7833 10.408C27.7833 10.9587 27.7226 11.5187 27.6013 12.088C27.4799 12.648 27.2839 13.1567 27.0133 13.614C26.7426 14.062 26.3786 14.4307 25.9213 14.72C25.4733 15.0093 24.9226 15.154 24.2693 15.154ZM22.6733 10.408C22.6733 10.8373 22.7013 11.2433 22.7573 11.626C22.8226 11.9993 22.9159 12.3307 23.0373 12.62C23.1679 12.9 23.3313 13.124 23.5273 13.292C23.7326 13.46 23.9799 13.544 24.2693 13.544C24.5493 13.544 24.7873 13.46 24.9833 13.292C25.1886 13.124 25.3566 12.9 25.4873 12.62C25.6179 12.3307 25.7113 11.9993 25.7673 11.626C25.8326 11.2433 25.8653 10.8373 25.8653 10.408C25.8653 9.97867 25.8326 9.57267 25.7673 9.19C25.7113 8.80733 25.6179 8.476 25.4873 8.196C25.3659 7.90667 25.2026 7.68267 24.9973 7.524C24.7919 7.356 24.5493 7.272 24.2693 7.272C23.9893 7.272 23.7466 7.356 23.5413 7.524C23.3359 7.68267 23.1679 7.90667 23.0373 8.196C22.9159 8.476 22.8226 8.80733 22.7573 9.19C22.7013 9.57267 22.6733 9.97867 22.6733 10.408ZM31.0878 10.352C30.4251 10.352 29.9305 10.128 29.6038 9.68C29.2771 9.232 29.1138 8.658 29.1138 7.958C29.1138 7.64067 29.1511 7.33733 29.2258 7.048C29.3098 6.75867 29.4311 6.50667 29.5898 6.292C29.7578 6.068 29.9631 5.89533 30.2058 5.774C30.4578 5.64333 30.7518 5.578 31.0878 5.578C31.4238 5.578 31.7131 5.64333 31.9558 5.774C32.2078 5.90467 32.4178 6.082 32.5858 6.306C32.7538 6.52067 32.8751 6.77267 32.9498 7.062C33.0338 7.342 33.0758 7.64067 33.0758 7.958C33.0758 8.30333 33.0338 8.62067 32.9498 8.91C32.8658 9.19933 32.7398 9.45133 32.5718 9.666C32.4038 9.88067 32.1938 10.0487 31.9418 10.17C31.6991 10.2913 31.4145 10.352 31.0878 10.352ZM30.2898 7.958C30.2898 8.10733 30.3038 8.26133 30.3318 8.42C30.3598 8.56933 30.4018 8.70467 30.4578 8.826C30.5231 8.94733 30.6071 9.04533 30.7098 9.12C30.8125 9.19467 30.9385 9.232 31.0878 9.232C31.2371 9.232 31.3631 9.19467 31.4658 9.12C31.5685 9.04533 31.6525 8.94733 31.7178 8.826C31.7831 8.70467 31.8298 8.56933 31.8578 8.42C31.8858 8.26133 31.8998 8.10733 31.8998 7.958C31.8998 7.80867 31.8858 7.65933 31.8578 7.51C31.8298 7.36067 31.7831 7.22533 31.7178 7.104C31.6525 6.98267 31.5685 6.88467 31.4658 6.81C31.3631 6.73533 31.2371 6.698 31.0878 6.698C30.9385 6.698 30.8125 6.73533 30.7098 6.81C30.6071 6.88467 30.5231 6.98267 30.4578 7.104C30.4018 7.22533 30.3598 7.36067 30.3318 7.51C30.3038 7.65933 30.2898 7.80867 30.2898 7.958ZM31.7738 15.098L30.6118 14.426L35.7358 5.564L36.9398 6.208L31.7738 15.098ZM36.4358 15.056C35.7731 15.056 35.2785 14.832 34.9518 14.384C34.6251 13.936 34.4618 13.362 34.4618 12.662C34.4618 12.3447 34.4991 12.0413 34.5738 11.752C34.6578 11.4627 34.7791 11.2107 34.9378 10.996C35.1058 10.772 35.3111 10.5993 35.5538 10.478C35.8058 10.3473 36.0998 10.282 36.4358 10.282C36.7718 10.282 37.0611 10.3473 37.3038 10.478C37.5558 10.6087 37.7658 10.786 37.9338 11.01C38.1018 11.2247 38.2231 11.4767 38.2978 11.766C38.3818 12.046 38.4238 12.3447 38.4238 12.662C38.4238 13.0073 38.3818 13.3247 38.2978 13.614C38.2138 13.9033 38.0878 14.1553 37.9198 14.37C37.7518 14.5847 37.5418 14.7527 37.2898 14.874C37.0471 14.9953 36.7625 15.056 36.4358 15.056ZM35.6378 12.662C35.6378 12.8113 35.6518 12.9653 35.6798 13.124C35.7078 13.2733 35.7498 13.4087 35.8058 13.53C35.8711 13.6513 35.9551 13.7493 36.0578 13.824C36.1605 13.8987 36.2865 13.936 36.4358 13.936C36.5851 13.936 36.7111 13.8987 36.8138 13.824C36.9165 13.7493 37.0005 13.6513 37.0658 13.53C37.1311 13.4087 37.1778 13.2733 37.2058 13.124C37.2338 12.9653 37.2478 12.8113 37.2478 12.662C37.2478 12.5127 37.2338 12.3633 37.2058 12.214C37.1778 12.0647 37.1311 11.9293 37.0658 11.808C37.0005 11.6867 36.9165 11.5887 36.8138 11.514C36.7111 11.4393 36.5851 11.402 36.4358 11.402C36.2865 11.402 36.1605 11.4393 36.0578 11.514C35.9551 11.5887 35.8711 11.6867 35.8058 11.808C35.7498 11.9293 35.7078 12.0647 35.6798 12.214C35.6518 12.3633 35.6378 12.5127 35.6378 12.662Z"
                fill="#006FFD"
              />
              <path
                d="M24.866 23.5C24.4811 24.1667 23.5189 24.1667 23.134 23.5L20.5359 19C20.151 18.3333 20.6321 17.5 21.4019 17.5L26.5981 17.5C27.3679 17.5 27.849 18.3333 27.4641 19L24.866 23.5Z"
                fill="#E7E7E7"
              />
            </svg>
          </div>

          {/* Single Background Container */}
          <div className="progress-bar-container">
            {/* Understanding Compliance - Active/Completed (Blue) */}
            <div className="progress-module active">
              <span className="progress-module-text">
                Understanding Compliance
              </span>
            </div>

            {/* Understanding Compliance Generative AI - In Progress */}
            <div className="progress-module">
              <span className="progress-module-text">
                Understanding Compliance Generative AI & AI Ethics (R&D)
              </span>
              <div className="progress-icon">
                <svg
                  width="27"
                  height="27"
                  viewBox="0 0 27 27"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="13.5"
                    cy="13.5"
                    r="10.5"
                    transform="rotate(-90 13.5 13.5)"
                    stroke="#1C3454"
                    strokeOpacity="0.26"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13.5 3C14.8789 3 16.2443 3.27159 17.5182 3.79927C18.7921 4.32694 19.9496 5.10036 20.9246 6.07538C21.8996 7.05039 22.6731 8.20791 23.2007 9.48182C23.7284 10.7557 24 12.1211 24 13.5C24 14.8789 23.7284 16.2443 23.2007 17.5182C22.6731 18.7921 21.8996 19.9496 20.9246 20.9246C19.9496 21.8996 18.7921 22.6731 17.5182 23.2007C16.2443 23.7284 14.8789 24 13.5 24"
                    stroke="#006FFD"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M10 8L17 13.5L10 19V8Z" fill="#434343" />
                </svg>
              </div>
            </div>

            {/* Privacy Training - In Progress */}
            <div className="progress-module">
              <span className="progress-module-text">Privacy Training</span>
              <div className="progress-icon">
                <svg
                  width="27"
                  height="27"
                  viewBox="0 0 27 27"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="13.5"
                    cy="13.5"
                    r="10.5"
                    transform="rotate(-90 13.5 13.5)"
                    stroke="#1C3454"
                    strokeOpacity="0.26"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13.5 3C14.8789 3 16.2443 3.27159 17.5182 3.79927C18.7921 4.32694 19.9496 5.10036 20.9246 6.07538C21.8996 7.05039 22.6731 8.20791 23.2007 9.48182C23.7284 10.7557 24 12.1211 24 13.5C24 14.8789 23.7284 16.2443 23.2007 17.5182C22.6731 18.7921 21.8996 19.9496 20.9246 20.9246C19.9496 21.8996 18.7921 22.6731 17.5182 23.2007C16.2443 23.7284 14.8789 24 13.5 24"
                    stroke="#006FFD"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M10 8L17 13.5L10 19V8Z" fill="#434343" />
                </svg>
              </div>
            </div>

            {/* SRI-B POSH Training - Completed */}
            <div className="progress-module">
              <span className="progress-module-text">SRI-B POSH Training</span>
              <div className="completion-icon">
                <svg
                  width="27"
                  height="27"
                  viewBox="0 0 27 27"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="13.5"
                    cy="13.5"
                    r="10.5"
                    transform="rotate(-90 13.5 13.5)"
                    stroke="#E8E9F1"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="13.5"
                    cy="13.5"
                    r="10.5"
                    transform="rotate(-90 13.5 13.5)"
                    stroke="#158444"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Contract Management - Completed */}
            <div className="progress-module">
              <span className="progress-module-text">Contract Management</span>
              <div className="completion-icon">
                <svg
                  width="27"
                  height="27"
                  viewBox="0 0 27 27"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="13.5"
                    cy="13.5"
                    r="10.5"
                    transform="rotate(-90 13.5 13.5)"
                    stroke="#E8E9F1"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="13.5"
                    cy="13.5"
                    r="10.5"
                    transform="rotate(-90 13.5 13.5)"
                    stroke="#158444"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Training Videos Text Section */}
        <div className="training-videos-text-section">
          <div className="training-videos-title">
            Self Essential Training Videos
          </div>
          <div className="training-videos-description">
            Aenean aliquet lectus vestibulum gravida sed vulputate vitae.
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
            <span className="checkbox-text">
              I have attended the online annual compliance training videos and
              hereby ensure compliance of the same
            </span>
          </label>
        </div>
      </div>

      {/* Action Bar - Below the light blue rectangle */}
      <div className="action-bar">
        <div className="view-policies-link">
          <img
            src={ViewPoliciesIcon}
            alt="View Policies"
            width="20"
            height="20"
          />
          <span>View Policies</span>
        </div>
        <button className="submit-button">Submit</button>
      </div>
    </div>
  );
};

export default TrainingVideos;
