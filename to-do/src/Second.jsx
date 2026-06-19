import { useState } from "react";
import {
  FiSearch, FiShare2, FiZap, FiLogOut, FiMaximize2,
  FiPlus, FiSliders, FiMoreHorizontal, FiGlobe, FiX,
  FiAlignLeft, FiCheckSquare, FiUser, FiClock, FiTag, FiCalendar, FiActivity, FiBell, FiImage
} from "react-icons/fi";

import {
  MdOutlineDashboard, MdOutlineViewList, MdOutlineCalendarMonth, MdOutlineTimeline,
  MdOutlineDescription, MdOutlineFormatAlignLeft, MdGroups
} from "react-icons/md";
import { CiBank } from "react-icons/ci";
import { FaChevronDown } from "react-icons/fa";
import { FaLayerGroup as FaLayerGroupIcon } from "react-icons/fa";

function Second({ userRole, tasks, onCreateTask, onUpdateTask, onLogout }) {
  const [activeTab, setActiveTab] = useState("Board");

  const [showInput, setShowInput] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");

  const [selectedTask, setSelectedTask] = useState(null);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [modalTitleText, setModalTitleText] = useState("");
  const [descText, setDescText] = useState("");
  const [showDescButtons, setShowDescButtons] = useState(false);
  const [newChecklistItem, setNewChecklistItem] = useState("");
  
  const [showLabelDropdown, setShowLabelDropdown] = useState(false);
  const [showGlobalDatePicker, setShowGlobalDatePicker] = useState(false);

  const [itemAssignee, setItemAssignee] = useState("");
  const [itemDueDate, setItemDueDate] = useState("");

  const safeTasks = Array.isArray(tasks) ? tasks : [];
  const todoTasks = safeTasks.filter(t => t.status === "To Do" || !t.status); // Default status fallback
  const inProgressTasks = safeTasks.filter(t => t.status === "In Progress");
  const doneTasks = safeTasks.filter(t => t.status === "Done");

  const currentTask = safeTasks.find(t => t.id === selectedTask?.id || t._id === selectedTask?._id) || selectedTask;

  const handleDragStart = (e, id) => {
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();  
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    if (userRole === "TL") {
      alert("Access Denied! Only Team Members (TM) can shift or drop task card states.");
      return;
    }
    const draggedTaskId = e.dataTransfer.getData("text/plain");
    const foundTask = safeTasks.find(t => t.id === draggedTaskId || t._id === draggedTaskId);
    if (foundTask) {
      onUpdateTask(foundTask.id || foundTask._id, { status: targetStatus }); 
    }
  };

  const handleAddTaskSubmit = () => {
    if (!taskTitle.trim()) return;
    onCreateTask(taskTitle); 
    setTaskTitle("");
    setShowInput(false);
  };

  const openTaskModal = (task) => {
    setSelectedTask(task);
    setModalTitleText(task.title);
    setDescText(task.description || "");
    setShowDescButtons(false);
    setIsEditingTitle(false);
    setShowLabelDropdown(false);
    setShowGlobalDatePicker(false);
  };

  const handleSaveModalTitle = () => {
    if (!modalTitleText.trim() || modalTitleText === currentTask?.title) {
      setIsEditingTitle(false);
      return;
    }
    onUpdateTask(currentTask.id || currentTask._id, { title: modalTitleText });
    setIsEditingTitle(false);
  };

  const handleSaveDescription = () => {
    onUpdateTask(currentTask.id || currentTask._id, { description: descText });
    setShowDescButtons(false);
  };

  const handleAddChecklistItem = () => {
    if (!newChecklistItem.trim()) return;
    
    const mainTaskDueDate = currentTask && currentTask.dueDate && currentTask.dueDate.trim() !== "" 
      ? currentTask.dueDate 
      : null;

    const finalDueDate = itemDueDate && itemDueDate.trim() !== "" 
      ? itemDueDate 
      : mainTaskDueDate;

    const newItem = {
      itemId: "ITEM-" + Date.now(),
      text: newChecklistItem,
      completed: false,
      assignee: itemAssignee.trim() !== "" ? itemAssignee : null,
      dueDate: finalDueDate
    };
    
    const updatedChecklist = [...(currentTask?.checklist || []), newItem];
    onUpdateTask(currentTask.id || currentTask._id, { checklist: updatedChecklist });
    
    setNewChecklistItem("");
    setItemAssignee("");
    setItemDueDate("");
  };

  const handleToggleChecklistItem = (itemId) => {
    const updatedChecklist = (currentTask?.checklist || []).map(item => 
      item.itemId === itemId ? { ...item, completed: !item.completed } : item
    );
    onUpdateTask(currentTask.id || currentTask._id, { checklist: updatedChecklist });
  };

  const handleDeleteChecklist = () => {
    onUpdateTask(currentTask.id || currentTask._id, { checklist: [] });
  };

  const handleSelectLabel = (colorCode) => {
    let currentLabels = currentTask?.labels || [];
    if (currentLabels.includes(colorCode)) {
      currentLabels = currentLabels.filter(l => l !== colorCode);
    } else {
      currentLabels = [...currentLabels, colorCode];
    }
    onUpdateTask(currentTask.id || currentTask._id, { labels: currentLabels });
  };

const handleGlobalDateChange = (dateVal) => {
  if (!currentTask) return;
  
  alert(`Task IDs check -> id: ${currentTask.id}, _id: ${currentTask._id}`);
  
  onUpdateTask(currentTask.id, { dueDate: dateVal });
  
  setSelectedTask(prev => ({ ...prev, dueDate: dateVal }));
  setShowGlobalDatePicker(false);
};
  const calculateProgress = () => {
    const items = currentTask?.checklist || [];
    if (items.length === 0) return 0;
    const completedItems = items.filter(i => i.completed).length;
    return Math.round((completedItems / items.length) * 100);
  };

  const renderCardBadges = (task, isDoneColumn) => {
    const totalChecklist = task.checklist?.length || 0;
    const completedChecklist = task.checklist?.filter(item => item.completed).length || 0;

    console.log("Task objects data check:", task);

    const actualDate = task.dueDate || task.date || task.duedate;

    let displayDate = "";
    if (actualDate) {
      try {
        const dateObj = new Date(actualDate);
        if (!isNaN(dateObj.getTime())) {
displayDate = new Date().toLocaleString("en-IN", {
  timeZone: "Asia/Kolkata",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});        } else {
          displayDate = String(actualDate); 
        }
      } catch (e) {
        displayDate = String(actualDate); 
      }
    }

console.log("actualDate", actualDate);
console.log("displayDate", displayDate);

    return (
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "8px", flexWrap: "wrap", color: "#44546f", justifyContent: "flex-start" }}>
        
        {actualDate && (
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "4px", 
            fontSize: "12px",
            background: isDoneColumn ? "#e3fcef" : "#f1f2f4", 
            color: isDoneColumn ? "#1f845a" : "#44546f",
            padding: "2px 6px",
            borderRadius: "3px",
            fontWeight: "500"
          }}>
            <FiClock size={14} style={{ color: isDoneColumn ? "#1f845a" : "#44546f" }} />
            <span>{displayDate || actualDate}</span>
          </div>
        )}

        {totalChecklist > 0 && (
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "4px", 
            fontSize: "12px",
            background: (completedChecklist === totalChecklist || isDoneColumn) ? "#e3fcef" : "transparent",
            color: (completedChecklist === totalChecklist || isDoneColumn) ? "#1f845a" : "#44546f",
            padding: (completedChecklist === totalChecklist || isDoneColumn) ? "2px 6px" : "0",
            borderRadius: "3px",
            fontWeight: (completedChecklist === totalChecklist || isDoneColumn) ? "600" : "normal"
          }}>
            <FiCheckSquare size={14} style={{ color: (completedChecklist === totalChecklist || isDoneColumn) ? "#1f845a" : "#44546f" }} />
            <span>{completedChecklist}/{totalChecklist}</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="page" style={{ position: "relative" }}>
      <nav className="top-navbar">
        <div className="search-wrapper"><FiSearch /><input placeholder="Search" /></div>
        <button className="create-btn"><FiPlus /> Create</button>
      </nav>

      <div className="workspace">
        <p className="spaces">Spaces</p>

        <div className="workspace-header">
          <div className="left-header">
            <div className="logo"><CiBank fontSize={"30px"} /></div>
            <h2>Bank app</h2>
            <button className="small-btn"><MdGroups fontSize={"20px"} /></button>
            <FiMoreHorizontal />
          </div>
          <div className="right-header">
            <button><FiShare2 fontSize={"20px"}/></button>
            <button><FiZap fontSize={"20px"}/></button>
            <button onClick={onLogout} title="Logout Session" style={{ cursor: "pointer", color: "#dc3545" }}>
              <FiLogOut fontSize={"20px"} />
            </button>
            <button><FiMaximize2 fontSize={"20px"}/></button>
          </div>
        </div>
        
        <div className="tabs">
          {["Summary", "Board", "List", "Calendar", "Timeline", "Forms", "Docs"].map((tab) => {
            const icons = {
              Summary: <FiGlobe fontSize={"20px"} />,
              Board: <MdOutlineDashboard fontSize={"20px"} />,
              List: <MdOutlineViewList fontSize={"20px"} />,
              Calendar: <MdOutlineCalendarMonth fontSize={"20px"}/>,
              Timeline: <MdOutlineTimeline fontSize={"20px"}/>,
              Forms: <MdOutlineFormatAlignLeft fontSize={"20px"}/>,
              Docs: <MdOutlineDescription fontSize={"20px"}/>
            };
            return (
              <div key={tab} className={`tab ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
                {icons[tab]} <span>{tab}</span>
              </div>
            );
          })}
          <div className="tab">
            <span>More <FiPlus /></span>
          </div>
        </div>

        {activeTab === "Summary" && (
          <div className="tab-content-view" style={{ marginTop: "20px", padding: "10px" }}>
            <h3>Summary View</h3>
            <p>Welcome to Bank App Summary Dashboard.</p>
          </div>
        )}

        {activeTab === "Board" && (
          <>
            <div className="toolbar">
              <div className="board-search"><FiSearch /><input placeholder="Search board" /></div>
              <div className="avatar">{userRole || "TL"}</div>
              <button className="toolbar-btn">Filter <FaChevronDown /></button>
              <button className="toolbar-btn">Group <FaLayerGroupIcon /></button>
              <div className="toolbar-right"><button><FiSliders /></button><button><FiMoreHorizontal /></button></div>
            </div>

            <div className="board">
              {[
                { title: "To Do", tasks: todoTasks, status: "To Do" },
                { title: "In Progress", tasks: inProgressTasks, status: "In Progress" },
                { title: "Done", tasks: doneTasks, status: "Done" }
              ].map((col) => (
                <div key={col.status} className="column" onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, col.status)}>
                  <div className="column-head">
                    <span>{col.title}</span>
                    <span className="count">{col.tasks.length}</span>
                  </div>
                  
                  {col.status === "To Do" && userRole === "TL" && !showInput && (
                    <div className="create-task" onClick={() => setShowInput(true)} style={{ cursor: "pointer", marginBottom: "10px" }}>
                      <FiPlus /> Add a card
                    </div>
                  )}

                  {col.status === "To Do" && showInput && (
                    <div className="inline-add-box" style={{ padding: "10px", background: "#fff", borderRadius: "8px", boxShadow: "0 1px 4px rgba(0,0,0,0.15)", marginBottom: "12px" }}>
                      <textarea 
                        placeholder="Enter a title for this card..." 
                        value={taskTitle}
                        onChange={(e) => setTaskTitle(e.target.value)}
                        style={{ width: "100%", border: "none", resize: "none", outline: "none", fontFamily: "inherit", fontSize: "14px", color: "#172b4d" }}
                        rows={2}
                        autoFocus
                      />
                      <div style={{ display: "flex", gap: "8px", marginTop: "8px", alignItems: "center" }}>
                        <button onClick={handleAddTaskSubmit} style={{ background: "#0c66e4", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer", fontWeight: "500", fontSize: "13px" }}>Add card</button>
                        <button onClick={() => setShowInput(false)} style={{ background: "transparent", border: "none", fontSize: "22px", cursor: "pointer", color: "#44546f", lineHeight: "1" }}>×</button>
                      </div>
                    </div>
                  )}

                  {col.tasks.map((task) => (
                    <div 
                      className="task-card" 
                      key={task.id || task._id}
                      draggable={userRole === "TM"} 
                      onDragStart={(e) => handleDragStart(e, task.id || task._id)}
                      onClick={() => openTaskModal(task)}
                      style={{ 
                        cursor: "pointer", 
                        padding: "12px", 
                        background: "#fff", 
                        borderRadius: "8px", 
                        boxShadow: "0 1px 3px rgba(0,0,0,0.12)", 
                        marginBottom: "10px",
                        textAlign: "left"
                      }}
                    >
                      <div style={{ display: "flex", gap: "4px", marginBottom: "6px", justifyContent: "flex-start" }}>
                        {(task.labels || []).map((c, i) => <div key={i} style={{ width: "30px", height: "6px", borderRadius: "3px", background: c }} />)}
                      </div>
                      
                      <h4 style={{ margin: "0 0 4px 0", fontSize: "14px", fontWeight: "500", color: "#172b4d", textAlign: "left" }}>
                        {task.title}
                      </h4>
                      
                      {renderCardBadges(task, col.status === "Done")}

                      <div className="card-footer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "8px" }}>
                        <span className="task-id" style={{ fontSize: "12px", color: "#44546f", fontWeight: "500" }}>
                          {task.id || "TASK"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab !== "Board" && activeTab !== "Summary" && (
          <div className="tab-content-view" style={{ marginTop: "20px", padding: "10px" }}>
            <h3>{activeTab} View</h3>
          </div>
        )}
      </div>

      {selectedTask && currentTask && (
        <div className="jira-modal-overlay" style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: "rgba(9, 30, 66, 0.49)", display: "flex", justifyContent: "center", alignItems: "start", paddingTop: "50px", zIndex: 99999, overflowY: "auto" }}>
          <div className="jira-modal-container" style={{ background: "#ffffff", width: "1040px", borderRadius: "8px", boxShadow: "0px 8px 12px rgba(9, 30, 66, 0.15)", padding: "20px 24px", color: "#172b4d", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', minHeight: "560px" }}>
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div style={{ background: "#f1f2f4", padding: "4px 10px", borderRadius: "4px", fontSize: "13px", fontWeight: "500", color: "#44546f", display: "flex", alignItems: "center", gap: "4px" }}>
                <span>{currentTask.status || "To Do"}</span> <FaChevronDown size={10} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "#44546f" }}>
                <FiBell size={18} style={{ cursor: "pointer" }} />
                <FiImage size={18} style={{ cursor: "pointer" }} />
                <FiMoreHorizontal size={20} style={{ cursor: "pointer" }} />
                <FiX size={22} style={{ cursor: "pointer" }} onClick={() => setSelectedTask(null)} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "62% 38%", gap: "32px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                  <div style={{ width: "18px", height: "18px", borderRadius: "50%", border: "2px solid #44546f" }}></div>
                  {isEditingTitle ? (
                    <input 
                      type="text" 
                      value={modalTitleText}
                      onChange={(e) => setModalTitleText(e.target.value)}
                      onBlur={handleSaveModalTitle}
                      onKeyDown={(e) => e.key === "Enter" && handleSaveModalTitle()}
                      style={{ fontSize: "24px", fontWeight: "600", width: "100%", border: "2px solid #388bff", borderRadius: "4px", padding: "2px 6px", outline: "none" }}
                      autoFocus
                    />
                  ) : (
                    <h1 onClick={() => setIsEditingTitle(true)} style={{ margin: 0, fontSize: "24px", fontWeight: "600", color: "#091e42", cursor: "pointer" }}>
                      {currentTask.title}
                    </h1>
                  )}
                </div>

                <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap", position: "relative" }}>
                  <button style={{ display: "flex", alignItems: "center", gap: "6px", background: "#f1f2f4", border: "none", padding: "6px 12px", borderRadius: "4px", fontSize: "14px", fontWeight: "500", color: "#172b4d" }}><FiPlus /> Add</button>
                  <button onClick={() => { setShowLabelDropdown(!showLabelDropdown); setShowGlobalDatePicker(false); }} style={{ display: "flex", alignItems: "center", gap: "6px", background: "#f1f2f4", border: "none", padding: "6px 12px", borderRadius: "4px", fontSize: "14px", fontWeight: "500", color: "#172b4d", cursor: "pointer" }}><FiTag /> Labels</button>
                  <button onClick={() => { setShowGlobalDatePicker(!showGlobalDatePicker); setShowLabelDropdown(false); }} style={{ display: "flex", alignItems: "center", gap: "6px", background: "#f1f2f4", border: "none", padding: "6px 12px", borderRadius: "4px", fontSize: "14px", fontWeight: "500", color: "#172b4d", cursor: "pointer" }}><FiClock /> Dates</button>
                  <button style={{ display: "flex", alignItems: "center", gap: "6px", background: "#f1f2f4", border: "none", padding: "6px 12px", borderRadius: "4px", fontSize: "14px", fontWeight: "500", color: "#172b4d" }}><FiCheckSquare /> Checklist</button>
                  <button style={{ display: "flex", alignItems: "center", gap: "6px", background: "#f1f2f4", border: "none", padding: "6px 12px", borderRadius: "4px", fontSize: "14px", fontWeight: "500", color: "#172b4d" }}><FiUser /> Members</button>

                  {showLabelDropdown && (
                    <div style={{ position: "absolute", top: "100%", left: "70px", background: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.15)", borderRadius: "6px", padding: "8px", zIndex: 9999, display: "flex", flexDirection: "column", gap: "4px", width: "130px", marginTop: "4px" }}>
                      {["#4bce97", "#f5cd47", "#fea362", "#f87168", "#579dff"].map((c) => (
                        <div key={c} onClick={() => handleSelectLabel(c)} style={{ background: c, height: "22px", borderRadius: "3px", cursor: "pointer", border: (currentTask?.labels || []).includes(c) ? "2px solid #000" : "none" }} />
                      ))}
                    </div>
                  )}

                  {showGlobalDatePicker && (
                    <div style={{ position: "absolute", top: "100%", left: "160px", background: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.15)", borderRadius: "6px", padding: "10px", zIndex: 9999, marginTop: "4px" }}>
                      <input 
                        type="date" 
                        value={currentTask.dueDate ? currentTask.dueDate.split("T")[0] : ""} 
                        onChange={(e) => handleGlobalDateChange(e.target.value)} 
                        style={{ padding: "4px", borderRadius: "4px", border: "1px solid #ccc" }} 
                      />
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", gap: "6px", marginBottom: "16px" }}>
                  {(currentTask?.labels || []).map((col, idx) => (
                    <div key={idx} style={{ background: col, width: "40px", height: "16px", borderRadius: "3px" }} />
                  ))}
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "600", fontSize: "14px", color: "#44546f", marginBottom: "8px" }}>
                    <FiAlignLeft /> <span>Description</span>
                  </div>
                  <textarea 
                    placeholder="Add a more detailed description..." 
                    value={descText}
                    onChange={(e) => setDescText(e.target.value)}
                    onFocus={() => setShowDescButtons(true)}
                    style={{ width: "100%", minHeight: "64px", borderRadius: "4px", border: "1px solid #091e4224", padding: "10px", resize: "none", outline: "none", fontSize: "14px", fontFamily: "inherit" }}
                  />
                  {showDescButtons && (
                    <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
                      <button onClick={handleSaveDescription} style={{ background: "#0c66e4", color: "#fff", border: "none", padding: "6px 14px", borderRadius: "3px", cursor: "pointer" }}>Save</button>
                      <button onClick={() => { setDescText(currentTask?.description || ""); setShowDescButtons(false); }} style={{ background: "transparent", border: "none", padding: "6px 14px", cursor: "pointer", color: "#44546f" }}>Cancel</button>
                    </div>
                  )}
                </div>

                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "600", fontSize: "14px", color: "#44546f" }}>
                      <FiCheckSquare /> <span>Checklist</span>
                    </div>
                    <button onClick={handleDeleteChecklist} style={{ background: "#f1f2f4", border: "none", padding: "4px 10px", borderRadius: "4px", cursor: "pointer", fontSize: "12px", color: "#172b4d", fontWeight: "500" }}>Delete</button>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                    <span style={{ fontSize: "11px", color: "#44546f", fontWeight: "600", width: "24px" }}>{calculateProgress()}%</span>
                    <div style={{ background: "#f1f2f4", height: "6px", width: "100%", borderRadius: "3px", overflow: "hidden" }}>
                      <div style={{ background: calculateProgress() === 100 ? "#1f845a" : "#0c66e4", width: `${calculateProgress()}%`, height: "100%", transition: "width 0.2s ease" }}></div>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginBottom: "10px" }}>
                    {(currentTask?.checklist || []).map((item) => (
                      <div key={item.itemId} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "6px 8px", background: "#f1f2f4", borderRadius: "4px", marginBottom: "4px" }}>
                        <input type="checkbox" checked={item.completed} onChange={() => handleToggleChecklistItem(item.itemId)} style={{ width: "15px", height: "15px", cursor: "pointer" }} />
                        <span style={{ fontSize: "14px", textDecoration: item.completed ? "line-through" : "none", color: item.completed ? "#44546f" : "#172b4d", flex: 1 }}>{item.text}</span>
                        {item.assignee && <span style={{ fontSize: "11px", background: "#fff", padding: "2px 6px", borderRadius: "3px", color: "#0c66e4" }}>👤 {item.assignee}</span>}
                        {item.dueDate && <span style={{ fontSize: "11px", background: "#fff", padding: "2px 6px", borderRadius: "3px", color: "#44546f" }}> {item.dueDate}</span>}
                      </div>
                    ))}
                  </div>

                  <div style={{ border: "2px solid #388bff", borderRadius: "4px", padding: "8px", background: "#ffffff", marginTop: "8px" }}>
                    <input 
                      type="text" 
                      placeholder="Add an item" 
                      value={newChecklistItem}
                      onChange={(e) => setNewChecklistItem(e.target.value)}
                      style={{ width: "100%", border: "none", outline: "none", fontSize: "14px", color: "#172b4d", marginBottom: "12px", fontFamily: "inherit" }}
                    />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button onClick={handleAddChecklistItem} style={{ background: "#0c66e4", color: "#fff", border: "none", padding: "6px 14px", borderRadius: "3px", cursor: "pointer", fontSize: "14px", fontWeight: "500" }}>Add</button>
                        <button onClick={() => setNewChecklistItem("")} style={{ background: "transparent", border: "none", padding: "6px 14px", cursor: "pointer", color: "#44546f", fontSize: "14px" }}>Cancel</button>
                      </div>
                      
                      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px", color: "#44546f" }}>
                          <FiUser size={14} />
                          <input type="text" placeholder="Assign" value={itemAssignee} onChange={(e) => setItemAssignee(e.target.value)} style={{ border: "none", background: "transparent", fontSize: "12px", width: "60px", outline: "none" }} />
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px", color: "#44546f" }}>
                          <FiCalendar size={14} />
                          <input type="date" value={itemDueDate} onChange={(e) => setItemDueDate(e.target.value)} style={{ border: "none", background: "transparent", fontSize: "12px", width: "95px", outline: "none", color: "#44546f" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ borderLeft: "1px solid #dcdfe4", paddingLeft: "24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "600", fontSize: "14px", color: "#44546f" }}>
                    <FiActivity /> <span>Comments and activity</span>
                  </div>
                </div>
                <div style={{ marginBottom: "20px" }}>
                  <input type="text" placeholder="Write a comment..." style={{ width: "100%", padding: "8px 12px", borderRadius: "4px", border: "1px solid #091e4224", fontSize: "14px", outline: "none" }} />
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "start" }}>
                  <div style={{ background: "#6554c0", color: "#fff", width: "28px", height: "28px", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "12px", fontWeight: "600" }}>T</div>
                  <div>
                    <div style={{ fontSize: "13px", color: "#172b4d" }}>
                      <strong>Team Member</strong> <span style={{ color: "#44546f", fontSize: "12px" }}>just now</span>
                    </div>
                    <div style={{ fontSize: "14px", marginTop: "4px" }}>Working on this task updates.</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Second;