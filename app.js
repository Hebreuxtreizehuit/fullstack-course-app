// app.js

// Start Quiz Function
function startQuiz(module) {
  alert("Starting quiz for " + module);
  // Here, you would load questions dynamically based on the module content
}

// This will simulate module content loading
function loadModuleContent(moduleId) {
  // Sample data (can be replaced with dynamic content from a backend API or file)
  const moduleData = {
    "module-1": {
      title: "Introduction to Full-Stack Development",
      description: "Learn about the scope and tools in full-stack development."
    },
    // Add other modules here
  };
  
  document.getElementById(moduleId).innerHTML = `
    <h2>${moduleData[moduleId].title}</h2>
    <p>${moduleData[moduleId].description}</p>
    <button onclick="startQuiz('${moduleId}')">Start Quiz</button>
  `;
}

// On Page Load: load content for Module 1
window.onload = function() {
  loadModuleContent("module-1");
}