import React from "react";
import {
  FaRegUserCircle,
  FaRegClock,
  FaRegStar,
  FaGripLines,
  FaExternalLinkAlt,FaPlus
} from "react-icons/fa";

import { HiMiniSquaresPlus } from "react-icons/hi2";
import { BiPlanet } from "react-icons/bi";
import { PiSlidersHorizontalBold } from "react-icons/pi";
import { RiBarChartHorizontalLine } from "react-icons/ri";
import { AiTwotoneAppstore } from "react-icons/ai";
import { FiSidebar } from "react-icons/fi"; 
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

import {MdSpaceDashboard,MdFilterList,MdMoreHoriz} from "react-icons/md";

import { SiJira } from "react-icons/si";

function First() {
  return (
    <div className="sidebar">

     
      <div className="sidebar-top">
        <div className="sidebar-top-left">
          <AiTwotoneAppstore className="app-store-icon" />
          <div className="jira-logo">
            <SiJira color="white"/>
          </div>
          <span className="jira-text">Jira</span>
        </div>
        
        
        <div className="collapse-icon">
          <FiSidebar />
        </div>
      </div>

  <div className="side">    
      <div className="menu-item">
        <FaRegUserCircle fontSize={"24px"} />
        <span>For you</span>
      </div>

      <div className="menu-item">
        <FaRegClock  fontSize={"24px"} />
        <span>Recent</span> <MdOutlineKeyboardArrowRight fontSize={"24px"} />

      </div>

      <div className="menu-item">
        <FaRegStar  fontSize={"24px"} />
        <span>Starred</span> <MdOutlineKeyboardArrowRight fontSize={"24px"} />

      </div>

      <div className="menu-item">
        <HiMiniSquaresPlus fontSize={"24px"}  />
        <span>Apps</span>
      </div>

      <div className="menu-item">
        <RiBarChartHorizontalLine fontSize={"24px"}  />
        <span>Plans</span><MdOutlineKeyboardArrowRight fontSize={"26px"} />

      </div>

      <div className="menu-item">
        <BiPlanet  fontSize={"24px"} />
        <span>Spaces</span>
        <FaPlus/>
        <MdMoreHoriz  fontSize={"24px"} />
      </div>

      <p className="section-title">Recent</p>

      <div className="recent-item">
         Bank app
      </div>

      <div className="menu-item">
        <FaGripLines  fontSize={"24px"}/>
        <span>More spaces</span> <MdOutlineKeyboardArrowRight fontSize={"24px"} />

      </div>

      <div className="menu-item">
        <MdFilterList  fontSize={"24px"}/>
        <span>Filters</span>
      </div>

      <div className="menu-item">
        <MdSpaceDashboard fontSize={"24px"} />
        <span>Dashboards</span>
      </div>

      <div className="menu-item">
        <AiTwotoneAppstore fontSize={"24px"}/>
        <span>Teams</span>
        <FaExternalLinkAlt />
      </div>

      <div className="menu-item">
        <PiSlidersHorizontalBold fontSize={"24px"}/>
        <span>Customise sidebar</span>
      </div>
</div>
    </div>
  );
}

export default First;