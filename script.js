  // Navbar Toggle for Mobile
const toggleBtn = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

toggleBtn.addEventListener("click", ()=>{
  navLinks.classList.toggle("show");
});

  
  // Testimonials slider
    const slide = document.getElementById("testimonial-slide");
    let index = 0;
    setInterval(()=>{
      index = (index+1)%3;
      slide.style.transform = `translateX(-${index*100}%)`;
    }, 3000);

    // FAQ toggle
    document.querySelectorAll(".faq-item h4").forEach(h=>{
      h.addEventListener("click",()=>{
        const p = h.nextElementSibling;
        p.style.display = p.style.display==="block" ? "none" : "block";
      });
    });

    // Scroll animations
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("visible");
        }
      });
    },{threshold:0.2});

    document.querySelectorAll(".card, .gallery img, .animate").forEach(el=>{
      observer.observe(el);
    });