export const scrollToContact = () => {
  // Check if we're on the home page
  if (window.location.pathname === "/") {
    // Scroll to contact section on current page
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  } else {
    // Navigate to home page with contact hash
    window.location.href = "/#contact";
  }
};
