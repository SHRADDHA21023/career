// header.js - Simple fix
fetch("header.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("header").innerHTML = data;
     
    // Highlight current page with better logic
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    
    document.querySelectorAll("#navmenu a").forEach(link => {
      const linkPage = link.getAttribute("href");
      
      // Remove active class first
      link.classList.remove("active");
      
      // Add active class based on current page
      if ((currentPage === "index.html" && linkPage === "index.html") ||
          (currentPage === linkPage) ||
          (currentPage === "" && linkPage === "index.html")) {
        link.classList.add("active");
      }
    });
  })
  .catch(error => {
    console.error('Error loading header:', error);
  });