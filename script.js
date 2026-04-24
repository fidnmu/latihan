// navbar pinned
document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section");

// Navbar scroll effect
    window.addEventListener("scroll", function () {
        const navbar = document.querySelector(".navbar");
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
// Efek underline navbar
    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navLinks.forEach(item => item.classList.remove("active"));
            this.classList.add("active");
        });
    });
// Saat scroll: aktifkan berdasarkan posisi
    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 80; // sesuaikan offset header
            if (pageYOffset >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });
});

// typing effect
    const words = ["Designing UI/UX.", 
                "Creating Websites.",
                "Developing Apps.",
                "Building Brands."];
    let index = 0;
    const dynamicText = document.querySelector(".dynamic-text");

    function typeEffect(word, callback) {
        let i = 0;
        dynamicText.textContent = ""; // Kosongkan teks
        dynamicText.style.width = "0"; // Reset lebar

        let typing = setInterval(() => {
            dynamicText.textContent += word[i];
            dynamicText.style.width = dynamicText.scrollWidth + "px"; // Ubah lebar sesuai teks
            i++;

            if (i === word.length) {
                clearInterval(typing);
                setTimeout(callback, 500); // Tunggu sebelum menghapus teks
            }
        }, 30); // Kecepatan mengetik
    }

    function deleteEffect(callback) {
        let word = dynamicText.textContent;
        let i = word.length;

        let deleting = setInterval(() => {
            dynamicText.textContent = word.substring(0, i);
            dynamicText.style.width = dynamicText.scrollWidth + "px";
            i--;

            if (i < 0) {
                clearInterval(deleting);
                setTimeout(callback, 600); // Tunggu sebelum mengetik kata baru
            }
        }, 20);
    }

    function changeText() {
        typeEffect(words[index], () => {
            deleteEffect(() => {
                index = (index + 1) % words.length;
                changeText();
            });
        });
    }

    changeText(); // Jalankan efek ketik-menghapus berulang kali

// hamburger menu
    document.addEventListener("DOMContentLoaded", function () {
        const menuIcon = document.querySelector(".menu-icon");
        const mobileMenu = document.querySelector(".mobile-menu");
        let subMenu = document.getElementById("subMenu");

        function toggleMenu(){
            subMenu.classList.toggle("active");
        }

        menuIcon.addEventListener("click", function () {
            mobileMenu.classList.toggle("active");
        });
    });

// data target
    document.addEventListener("DOMContentLoaded", () => {
        const counters = document.querySelectorAll(".counter");

        counters.forEach(counter => {
            let target = +counter.getAttribute("data-target");
            let count = 0;
            let increment = target / 100;

            function updateCounter() {
                count += increment;
                if (count < target) {
                    counter.innerText = Math.ceil(count);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            }

            updateCounter();
        });
    });

// work
    document.addEventListener("DOMContentLoaded", function() {
    const filterItems = document.querySelectorAll(".work-menu li");
    const workItems = document.querySelectorAll(".work-items .item");

    filterItems.forEach(filter => {
        filter.addEventListener("click", function() {
            document.querySelector(".work-menu .active").classList.remove("active");
            this.classList.add("active");

            const filterValue = this.getAttribute("data-filter");

            workItems.forEach(item => {
                if (filterValue === "all" || item.classList.contains(filterValue)) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });

// Add underline effect
    const underline = document.querySelector(".filter-underline");
    underline.style.width = `${this.offsetWidth}px`;
    underline.style.left = `${this.offsetLeft}px`;

    const filter = this.getAttribute("data-filter");
    workItems.forEach(item => {
        if (filter === "all" || item.classList.contains(filter)) {
            item.style.transform = "scale(1)";
            item.style.opacity = "1";
        } else {
            item.style.transform = "scale(0.8)";
            item.style.opacity = "0";
        }
    });

// testi
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');

    function changeSlide(index) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        currentSlide = index;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function autoSlide() {
        let nextSlide = (currentSlide + 1) % slides.length;
        changeSlide(nextSlide);
    }

    setInterval(autoSlide, 5000); // Ganti slide otomatis setiap 5 detik

// contact
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Mencegah pengiriman form
    
    let isValid = true;
    
    document.querySelectorAll(".form-group input, .form-group textarea").forEach(input => {
        if (input.value.trim() === "") {
            input.classList.add("error");
            isValid = false;
        } else {
            input.classList.remove("error");
        }
    });

    if (isValid) {
        alert("Form berhasil dikirim!");
        document.getElementById("contactForm").reset();
    }
});
});

// error
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault(); // cegah reload halaman
  
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
  
    let isValid = true;
  
    // Reset error
    document.querySelectorAll(".form-group").forEach(group => group.classList.remove("error"));
  
    if (name === "") {
      document.getElementById("name").parentElement.classList.add("error");
      isValid = false;
    }
    if (email === "" || !email.includes("@")) {
      document.getElementById("email").parentElement.classList.add("error");
      isValid = false;
    }
    if (message === "") {
      document.getElementById("message").parentElement.classList.add("error");
      isValid = false;
    }
  
    if (isValid) {
      // Tampilkan popup sukses
      const popup = document.getElementById("successMessage");
      popup.style.display = "block";
  
      setTimeout(() => {
        popup.style.display = "none";
      }, 5000);
  
      this.reset();
    }
  });