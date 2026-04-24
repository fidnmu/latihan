// navbar pinned
document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".nav-links a");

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
});

// post comment
    document.getElementById("commentForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const commentText = document.getElementById("comment").value.trim();

    if (!name || !commentText) return;

    const commentList = document.getElementById("commentList");

    const commentBox = document.createElement("div");
    commentBox.className = "comment-box";

    commentBox.innerHTML = `
      <img src="https://randomuser.me/api/portraits/lego/1.jpg" alt="User Avatar" />
      <div class="comment-content">
        <h4>${name}</h4>
        <span class="date">${new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}</span>
        <p>${commentText}</p>
      </div>
      <div class="comment-reply">Reply</div>
    `;

    // Tambah di paling atas
    commentList.prepend(commentBox);

    // Reset form
    document.getElementById("commentForm").reset();
  });
