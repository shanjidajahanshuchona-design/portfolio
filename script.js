document.addEventListener("DOMContentLoaded", function () {


 /* ===== 1. MOBILE MENU ===== */
 const menuBtn = document.getElementById("menuBtn");
 const navLinks = document.getElementById("navLinks");


 if (menuBtn && navLinks) {
   menuBtn.addEventListener("click", function () {
     const isOpen = navLinks.classList.toggle("open");
     menuBtn.textContent = isOpen ? "✕" : "☰";
   });


   navLinks.querySelectorAll("a").forEach(function (link) {
     link.addEventListener("click", function () {
       navLinks.classList.remove("open");
       menuBtn.textContent = "☰";
     });
   });
 }




 /* ===== 2. TYPING EFFECT ===== */
 const typingText = document.getElementById("typingText");


 if (typingText) {
  const roles = [
     "Web Developer",
     "Problem Solver",
     "Front-End Developer"
   ];


   let roleIndex = 0;
   let charIndex = 0;
   let deleting = false;


   function type() {
     const current = roles[roleIndex];


     if (!deleting) {
       charIndex++;
       typingText.textContent = current.substring(0, charIndex);


       if (charIndex === current.length) {
         deleting = true;
         setTimeout(type, 1500);
         return;
       }
     } else {
       charIndex--;
       typingText.textContent = current.substring(0, charIndex);


       if (charIndex === 0) {
         deleting = false;
         roleIndex = (roleIndex + 1) % roles.length;
       }
     }


     setTimeout(type, deleting ? 50 : 100);
   }


   type();
 }


 const sections = document.querySelectorAll("main section[id]");
 const navAnchors = document.querySelectorAll(".nav-links a");


 function setActiveLink() {
   let currentId = "home";
   const scrollPos = window.scrollY + 120;


   sections.forEach(function (section) {
     if (scrollPos >= section.offsetTop) {
       currentId = section.id;
     }
   });


   navAnchors.forEach(function (a) {
     a.classList.toggle(
       "active",
       a.getAttribute("href") === "#" + currentId
     );
   });
 }


 window.addEventListener("scroll", setActiveLink);
 setActiveLink();




 /* ===== 4. SCROLL REVEAL ANIMATION ===== */
 const revealItems = document.querySelectorAll(
   ".section-title, .about-text, .info-card, .skill, .project-card, .timeline-item, .contact-info p, .contact-form"
 );


 revealItems.forEach(function (el) {
   el.classList.add("reveal");
 });


 if ("IntersectionObserver" in window) {
   const observer = new IntersectionObserver(function (entries) {
     entries.forEach(function (entry) {
       if (entry.isIntersecting) {
         entry.target.classList.add("show");
  observer.unobserve(entry.target);
       }
     });
   }, { threshold: 0.15 });


   revealItems.forEach(function (el) {
     observer.observe(el);
   });
 } else {
   revealItems.forEach(function (el) {
     el.classList.add("show");
   });
 }




 /* ===== 5. CONTACT FORM - GMAIL ===== */


 const contactForm = document.getElementById("contactForm");


 // Your personal email address
 const myEmail = "sayemmatubber995@gmail.com";


 if (contactForm) {
   contactForm.addEventListener("submit", function (e) {
     e.preventDefault();


     const name = document.getElementById("name").value.trim();
     const email = document.getElementById("email").value.trim();
     const message = document.getElementById("message").value.trim();


     if (!name || !email || !message) {
       alert("Please fill in all fields.");
       return;
     }


     const subject = encodeURIComponent(
       "Portfolio Contact from " + name
     );


     const body = encodeURIComponent(
   "Hello Shuchona,\n\n" +
       "You have received a new message from your portfolio website.\n\n" +
       "Name: " + name + "\n" +
       "Email: " + email + "\n\n" +
       "Message:\n" + message + "\n\n" +
       "Regards,\n" + name
     );


     const gmailURL =
       "https://mail.google.com/mail/?view=cm&fs=1" +
       "&to=" + encodeURIComponent(myEmail) +
       "&su=" + subject +
       "&body=" + body;


     window.open(gmailURL, "_blank");


     contactForm.reset();
   });
 }


});








