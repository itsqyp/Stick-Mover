document.addEventListener("DOMContentLoaded", function () {
  const headerTitle = document.querySelector(".header h1");
  if (headerTitle) {
    headerTitle.addEventListener("click", function () {
      window.location.reload();
    });
  }

  const footer = document.querySelector(".footer");
  if (footer) {
    const yearSpan = footer.querySelector("span");
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
      const footerText = footer.querySelector("h1, p");
      if (footerText) {
        const footerStyle = window.getComputedStyle(footerText);
        yearSpan.style.fontFamily = footerStyle.fontFamily;
        yearSpan.style.fontSize = footerStyle.fontSize;
        yearSpan.style.fontWeight = footerStyle.fontWeight;
        yearSpan.style.lineHeight = footerStyle.lineHeight;
      }
    }
  }

  const theme = document.querySelector(".theme");
  const follower = theme ? theme.querySelector("div") : null;
  if (theme && follower) {
    const themeStyle = window.getComputedStyle(theme);
    if (themeStyle.position === "static") {
      theme.style.position = "relative";
    }

    follower.style.position = "absolute";
    follower.style.top = "50%";
    follower.style.left = "50%";
    follower.style.transformOrigin = "50% 50%";
    follower.style.willChange = "transform";

    let mouseX = theme.clientWidth / 2;
    let mouseY = theme.clientHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let currentAngle = 0;
    const ease = 0.14;

    theme.addEventListener("mousemove", function (event) {
      const rect = theme.getBoundingClientRect();
      mouseX = event.clientX - rect.left;
      mouseY = event.clientY - rect.top;
    });

    function normalizeAngle(angle) {
      const normalized = ((angle % 360) + 360) % 360;
      return normalized > 180 ? normalized - 360 : normalized;
    }

    function animate() {
      currentX += (mouseX - currentX) * ease;
      currentY += (mouseY - currentY) * ease;

      const dx = currentX - theme.clientWidth / 2;
      const dy = currentY - theme.clientHeight / 2;
      const targetAngle = normalizeAngle(Math.atan2(dy, dx) * (180 / Math.PI));
      let angleDelta = targetAngle - currentAngle;
      if (angleDelta > 180) {
        angleDelta -= 360;
      } else if (angleDelta < -180) {
        angleDelta += 360;
      }
      currentAngle += angleDelta * ease;
      currentAngle = normalizeAngle(currentAngle);

      follower.style.transform = `translate(-50%, -50%) rotate(${currentAngle}deg)`;

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }
});
