// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function () {
  // ===== ANIMATIONS =====

  // Animate elements on scroll
  const animateOnScroll = () => {
    const elements = document.querySelectorAll("table, form, a");
    elements.forEach((el, index) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      setTimeout(() => {
        el.style.transition = "all 0.6s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, index * 100);
    });
  };
  animateOnScroll();

  // ===== FORM VALIDATION =====

  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      const inputs = form.querySelectorAll(
        'input[type="text"], input[type="email"], input[type="number"]'
      );
      let isValid = true;

      inputs.forEach((input) => {
        // Remove previous error styling
        input.style.border = "2px solid #e0e0e0";

        // Check if empty
        if (input.value.trim() === "" && input.name !== "id") {
          e.preventDefault();
          isValid = false;
          input.style.border = "2px solid #f5576c";

          // Shake animation
          input.animate(
            [
              { transform: "translateX(0)" },
              { transform: "translateX(-10px)" },
              { transform: "translateX(10px)" },
              { transform: "translateX(-10px)" },
              { transform: "translateX(0)" },
            ],
            {
              duration: 400,
              easing: "ease-in-out",
            }
          );

          // Show error message
          showNotification("Mohon isi semua field!", "error");
        }

        // Validate email
        if (input.type === "email" && input.value !== "") {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(input.value)) {
            e.preventDefault();
            isValid = false;
            input.style.border = "2px solid #f5576c";
            showNotification("Format email tidak valid!", "error");
          }
        }

        // Validate mobile number
        if (input.type === "number" && input.value !== "") {
          if (input.value.length < 10) {
            e.preventDefault();
            isValid = false;
            input.style.border = "2px solid #f5576c";
            showNotification("Nomor HP minimal 10 digit!", "error");
          }
        }
      });

      if (isValid && form.name !== "update_user") {
        showNotification("Data sedang diproses...", "success");
      }
    });

    // Real-time validation feedback
    const inputs = form.querySelectorAll(
      'input[type="text"], input[type="email"], input[type="number"]'
    );
    inputs.forEach((input) => {
      input.addEventListener("input", function () {
        if (this.value.trim() !== "") {
          this.style.border = "2px solid #38ef7d";
        } else {
          this.style.border = "2px solid #e0e0e0";
        }
      });
    });
  });

  // ===== CONFIRM DELETE WITH CUSTOM MODAL =====

  const deleteLinks = document.querySelectorAll(
    'a[onclick*="confrim"], a[href*="delete"]'
  );
  deleteLinks.forEach((link) => {
    link.removeAttribute("onclick");
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const href = this.getAttribute("href");

      // Create custom modal
      const modal = document.createElement("div");
      modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.7);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            `;

      const modalContent = document.createElement("div");
      modalContent.style.cssText = `
                background: white;
                padding: 30px;
                border-radius: 15px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
                text-align: center;
                max-width: 400px;
                animation: slideDown 0.3s ease;
            `;

      modalContent.innerHTML = `
                <h3 style="color: #f5576c; margin-bottom: 15px;">⚠️ Konfirmasi Hapus</h3>
                <p style="color: #666; margin-bottom: 25px;">Apakah Anda yakin ingin menghapus data ini?<br>Data yang dihapus tidak dapat dikembalikan.</p>
                <button id="confirmYes" style="
                    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                    color: white;
                    padding: 12px 30px;
                    border: none;
                    border-radius: 8px;
                    margin: 0 5px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.3s ease;
                ">Ya, Hapus</button>
                <button id="confirmNo" style="
                    background: #e0e0e0;
                    color: #666;
                    padding: 12px 30px;
                    border: none;
                    border-radius: 8px;
                    margin: 0 5px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.3s ease;
                ">Batal</button>
            `;

      modal.appendChild(modalContent);
      document.body.appendChild(modal);

      // Add hover effects
      const buttons = modalContent.querySelectorAll("button");
      buttons.forEach((btn) => {
        btn.addEventListener("mouseenter", function () {
          this.style.transform = "translateY(-2px)";
          this.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.2)";
        });
        btn.addEventListener("mouseleave", function () {
          this.style.transform = "translateY(0)";
          this.style.boxShadow = "none";
        });
      });

      document
        .getElementById("confirmYes")
        .addEventListener("click", function () {
          modal.style.animation = "fadeOut 0.3s ease";
          setTimeout(() => {
            window.location.href = href;
          }, 300);
        });

      document
        .getElementById("confirmNo")
        .addEventListener("click", function () {
          modal.style.animation = "fadeOut 0.3s ease";
          setTimeout(() => {
            modal.remove();
          }, 300);
        });

      // Close on outside click
      modal.addEventListener("click", function (e) {
        if (e.target === modal) {
          modal.style.animation = "fadeOut 0.3s ease";
          setTimeout(() => {
            modal.remove();
          }, 300);
        }
      });
    });
  });

  // ===== TABLE ROW HOVER EFFECT =====

  const tableRows = document.querySelectorAll("table tr:not(:first-child)");
  tableRows.forEach((row) => {
    row.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.01)";
      this.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
      this.style.transition = "all 0.3s ease";
    });
    row.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)";
      this.style.boxShadow = "none";
    });
  });

  // ===== BUTTON RIPPLE EFFECT =====

  const buttons = document.querySelectorAll('input[type="submit"], a');
  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;

      this.style.position = "relative";
      this.style.overflow = "hidden";
      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });

  // ===== NOTIFICATION SYSTEM =====

  function showNotification(message, type) {
    // Remove existing notifications
    const existingNotif = document.querySelector(".custom-notification");
    if (existingNotif) existingNotif.remove();

    const notification = document.createElement("div");
    notification.className = "custom-notification";
    notification.textContent = message;

    const colors = {
      success: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
      error: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      info: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    };

    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${colors[type] || colors.info};
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
            z-index: 9999;
            font-weight: 600;
            animation: slideInRight 0.4s ease;
        `;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = "slideOutRight 0.4s ease";
      setTimeout(() => notification.remove(), 400);
    }, 3000);
  }

  // ===== LOADING OVERLAY =====

  const allLinks = document.querySelectorAll('a[href$=".php"]');
  allLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      if (!this.hasAttribute("onclick")) {
        const loader = document.createElement("div");
        loader.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(102, 126, 234, 0.9);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 9999;
                    animation: fadeIn 0.3s ease;
                `;
        loader.innerHTML = `
                    <div style="text-align: center;">
                        <div style="
                            border: 5px solid rgba(255, 255, 255, 0.3);
                            border-top: 5px solid white;
                            border-radius: 50%;
                            width: 50px;
                            height: 50px;
                            animation: spin 1s linear infinite;
                            margin: 0 auto 20px;
                        "></div>
                        <p style="color: white; font-weight: 600; font-size: 18px;">Loading...</p>
                    </div>
                `;
        document.body.appendChild(loader);
      }
    });
  });

  // ===== AUTO-HIDE SUCCESS MESSAGE =====

  const successMessages = document.querySelectorAll("body > *");
  successMessages.forEach((msg) => {
    if (
      msg.textContent.includes("successfully") ||
      msg.textContent.includes("berhasil")
    ) {
      setTimeout(() => {
        msg.style.animation = "fadeOut 0.5s ease";
        setTimeout(() => msg.remove(), 500);
      }, 3000);
    }
  });

  // ===== SMOOTH SCROLL =====

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});

// ===== ADD CSS ANIMATIONS =====

const style = document.createElement("style");
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    @keyframes slideDown {
        from { transform: translateY(-50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    @keyframes slideInRight {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); }
        to { transform: translateX(100%); }
    }
    @keyframes ripple {
        from { transform: scale(0); opacity: 1; }
        to { transform: scale(2); opacity: 0; }
    }
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);
