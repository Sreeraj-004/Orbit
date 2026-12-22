
(() => {
    let popupVisible = false;
  
    console.log("[Orbit] Popup monitor injected.");
  
    window.addEventListener("orbit-auth-error", (event) => {
      console.log("[Orbit] AUTH_503 event received:", event.detail);
  
      if (popupVisible) return;
  
      popupVisible = true;
  
      const errorDetails = event.detail;
  
      const overlay = document.createElement("div");
      overlay.id = "orbit-cache-alert";
  
      Object.assign(overlay.style, {
        position: "fixed",
        inset: "0",
        background: "rgba(0, 0, 0, 0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: "2147483647",
        fontFamily: "Arial, sans-serif"
      });
  
      const modal = document.createElement("div");
  
      Object.assign(modal.style, {
        width: "380px",
        maxWidth: "calc(100vw - 40px)",
        padding: "28px",
        borderRadius: "12px",
        background: "#ffffff",
        color: "#222222",
        boxShadow: "0 10px 40px rgba(0,0,0,0.2)"
      });
  
      const title = document.createElement("h2");
      title.textContent = "Experiencing sign-in problems?";
  
      const description = document.createElement("p");
      description.textContent =
        "Orbit detected repeated sign-in failures. Would you like to clear your browser cache to resolve the issue?";
  
      Object.assign(description.style, {
        lineHeight: "1.5",
        color: "#555555",
        fontSize: "14px"
      });
  
      const buttonContainer = document.createElement("div");
  
      Object.assign(buttonContainer.style, {
        display: "flex",
        justifyContent: "flex-end",
        gap: "10px",
        marginTop: "24px"
      });
  
      const noButton = document.createElement("button");
      noButton.textContent = "No";
  
      const yesButton = document.createElement("button");
      yesButton.textContent = "Yes";
  
      [noButton, yesButton].forEach((button) => {
        Object.assign(button.style, {
          padding: "10px 20px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "14px"
        });
      });
  
      Object.assign(yesButton.style, {
        background: "#d4af65",
        color: "#171717",
        fontWeight: "600"
      });
  
      noButton.onclick = () => {
        overlay.remove();
        popupVisible = false;
      };
  
      yesButton.onclick = () => {
        yesButton.disabled = true;
        noButton.disabled = true;
        yesButton.textContent = "Sending...";
  
        console.log("[Orbit] Sending browser error to background.");
  
        chrome.runtime.sendMessage(
          {
            type: "REPORT_BROWSER_ERROR",
            payload: errorDetails
          },
          (response) => {
            if (chrome.runtime.lastError || !response?.success) {
              console.error(
                "[Orbit] Browser error reporting failed:",
                chrome.runtime.lastError?.message || response?.error
              );
  
              yesButton.disabled = false;
              noButton.disabled = false;
              yesButton.textContent = "Retry";
  
              return;
            }
  
            console.log("[Orbit] Browser error report accepted by background.");
  
            overlay.remove();
            popupVisible = false;
          }
        );
      };
  
      buttonContainer.append(noButton, yesButton);
      modal.append(title, description, buttonContainer);
      overlay.appendChild(modal);
  
      document.documentElement.appendChild(overlay);
  
      console.log("[Orbit] Popup displayed.");
    });
  })();
  