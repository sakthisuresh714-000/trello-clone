import React, { useState } from "react"; 
import {
  FiBell, FiHelpCircle, FiSettings,
  FiChevronDown, FiChevronUp
} from "react-icons/fi";
import { BsArrowsAngleContract ,BsCheckCircleFill } from "react-icons/bs";

import { IoDiamondOutline } from "react-icons/io5";
import imgg from "./assets/board.png";

function Third({ userRole }) {
  const [activeAccordion, setActiveAccordion] = useState("viewProgress");

  const toggleAccordion = (section) => {
    if (activeAccordion === section) {
      setActiveAccordion(null); 
    } else {
      setActiveAccordion(section);  
    }
  };

  return (
    <div className="third-panel">

     
      <div className="third-top">
        <button className="upgrade-btn">
          <IoDiamondOutline /> Upgrade
        </button>

        <FiBell />
        <FiHelpCircle />
        <FiSettings />

      
        <div className="profile">
          {userRole === "TM" ? "TM" : "TL"}
        </div>
      </div>

      
      <div className="quickstart">

        <div className="expand-btn">
          <BsArrowsAngleContract />
        </div>

        <h1>Quickstart</h1>

        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>

        <div className="accordion">

         
          <div 
            className={`accordion-head ${activeAccordion === "sort" ? "active" : ""}`}
            onClick={() => toggleAccordion("sort")}
          >
            <span><BsCheckCircleFill/> Sort and prioritize with ease</span>
            {activeAccordion === "sort" ? <FiChevronUp /> : <FiChevronDown />}
          </div>
          
          {activeAccordion === "sort" && (
            <div className="accordion-body">
              <p style={{ padding: "8px 0", fontSize: "13px", color: "#44546f" }}>
                Organize your tasks efficiently. Drag and drop items to shift priorities instantly on your workflow stack.
              </p>
            </div>
          )}

          
          <div 
            className={`accordion-head ${activeAccordion === "viewProgress" ? "active" : ""}`}
            onClick={() => toggleAccordion("viewProgress")}
          >
            <span><BsCheckCircleFill/> View progress at a glance</span>
            {activeAccordion === "viewProgress" ? <FiChevronUp /> : <FiChevronDown />}
          </div>

          {activeAccordion === "viewProgress" && (
            <div className="accordion-body">
              <div className="card-image">
                <img src={imgg} alt="Board Preview" />
              </div>

              <p>
                Track work on the board, all the way
                from start to finish. Easily monitor
                workload, and spot bottlenecks.
              </p>
            </div>
          )}

        </div>

      </div>

      <div className="dismiss">
        Dismiss Quickstart
      </div>

    </div>
  );
}

export default Third;