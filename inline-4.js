(function () {
    const interval = setInterval(() => {
      const productIcons = document.querySelectorAll('a[href*="#prompt"]'); 
      const targetSection = document.querySelector("#prompt-input");
  
      if (productIcons.length && targetSection) {
        productIcons.forEach(link => {
          if (!link._listenerAttached) {
            link.addEventListener("click", function (e) {
              e.preventDefault();
              targetSection.scrollIntoView({ behavior: "smooth" });
            });
            link._listenerAttached = true; // Prevent attaching multiple times
          }
        });
  
        clearInterval(interval); 
      }
    }, 1000);
  })();