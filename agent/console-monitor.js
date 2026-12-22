
(() => {
    if (window.__orbitConsoleMonitorInstalled) {
      return;
    }
  
    window.__orbitConsoleMonitorInstalled = true;
  
    const originalConsoleError = console.error;
  
    console.error = function (...args) {
      originalConsoleError.apply(console, args);
  
      const message = args
        .map((value) => {
          if (typeof value === "string") {
            return value;
          }
  
          if (value instanceof Error) {
            return value.message;
          }
  
          return "";
        })
        .join(" ");
  
      if (!message.includes("AUTH_503")) {
        return;
      }
  
      window.dispatchEvent(
        new CustomEvent("orbit-auth-error", {
          detail: {
            errorCode: "AUTH_503",
            message: "Unable to sign in",
            website: window.location.origin,
            timestamp: new Date().toISOString()
          }
        })
      );
    };
  })();
  