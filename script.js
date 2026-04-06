let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
    dots[i].classList.toggle('active', i === index);
  });
  currentSlide = index;
}

function autoSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

setInterval(autoSlide, 5000); // Auto change every 5 seconds
document.querySelectorAll('.slide').forEach((img, i) => {
    img.onload = () => console.log(`Image ${i + 1} loaded`);
    img.onerror = () => console.error(`Image ${i + 1} failed to load`);
  });
  function sendLocation() {
    alert("Location sharing triggered.");
  }
  
  function sendEmergencyAlert() {
    alert("Emergency alert sent.");
  }
  
  function callToHelp() {
    alert("Calling nearby help center...");
  }
  // Registration Popup
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("registrationModal");
  const form = document.getElementById("registerForm");

  if (!sessionStorage.getItem("comrade_registered")) {
    modal.style.display = "flex";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim();

    if (name && email) {
      sessionStorage.setItem("comrade_registered", "true");
      modal.style.display = "none";
      alert("✅ Thank you for registering, " + name + "!");
    } else {
      alert("❌ Please fill out both fields.");
    }
  });
  document.getElementById('callHelp').addEventListener('click', () => {
    const isMobile = /Mobi|Android|iPhone/i.test(navigator.userAgent);
  
    if (isMobile) {
      // For mobile phones – open dialer
      window.location.href = "tel:100";
    } else {
      // For desktops – open Google Maps to find police station
      window.open("https://www.google.com/maps/search/police+station+near+me", "_blank");
    }
  });
  
  
// Location Sharing
document.getElementById('sendLocation').addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      const mapLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
      window.open(mapLink, "_blank");
    }, () => {
      alert('Unable to fetch location. Please allow location access.');
    });
  } else {
    alert('Geolocation is not supported by your browser.');
  }
});

// Emergency Alert
document.getElementById('sendAlert').addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      const mapLink = `https://www.google.com/maps?q=${latitude},${longitude}`;

      emailjs.send("service_rr1m7l4", "template_n3j228k", {
        user_name: "🚨 Emergency Alert",
        message: `This is an emergency! Please assist immediately.\nLocation: ${mapLink}`,
        reply_to: "youremail@example.com"
      }).then(() => {
        alert("🚨 Emergency alert sent!");
      }).catch((err) => {
        alert("❌ Failed to send alert: " + err.text);
      });
    }, () => {
      alert("Could not get location.");
    });
  } else {
    alert("Geolocation is not supported by your browser.");
  }
});
  // Call to Help
  document.getElementById('callHelp').addEventListener('click', () => {
    window.open('tel:100');
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const callHelpBtn = document.getElementById("callHelp");

  // This handles clicks on Police Station or Hospital
  document.querySelectorAll(".trigger-help").forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      callHelpBtn.click(); // simulate "Call To Help"
    });
  });

  // This is the actual Call To Help action
  callHelpBtn.addEventListener("click", () => {
    alert("🚨 Emergency help triggered!");
    // Optional: Add your location sharing or EmailJS code here
  });
});


// send location and alert
document.addEventListener("DOMContentLoaded", () => {
  const sendLocationBtn = document.getElementById("sendLocation");
  const sendAlertBtn = document.getElementById("sendAlert");

  // Send Location Email
  document.getElementById("sendLocation").addEventListener("click", () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const accuracy = position.coords.accuracy;
          const locationUrl = `https://www.google.com/maps?q=${lat},${lon}`;
  
          emailjs.send("service_rr1m7l4", "template_n3j228k", {
            subject: "📍 Live Location",
            message: `Latitude: ${lat}\nLongitude: ${lon}\nAccuracy: ${accuracy} meters\nGoogle Maps: ${locationUrl}`,
          })
          .then(() => alert("✅ Location sent!"))
          .catch((err) => alert("❌ Failed to send: " + err));
        },
        (error) => {
          alert("❌ Error getting location: " + error.message);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  });
  

  // Send Emergency Alert Email
  sendAlertBtn.addEventListener("click", () => {
    emailjs.send("service_rr1m7l4", "template_n3j228k", {
      subject: "🚨 Emergency Alert",
      message: "An emergency alert has been triggered by the user. Immediate action is recommended.",
    }).then(
      () => {
        alert("🚨 Emergency alert sent!");
      },
      (error) => {
        alert("❌ Failed to send alert. " + JSON.stringify(error));
      }
    );
  });
});
navigator.geolocation.getCurrentPosition(success, error, {
  enableHighAccuracy: true, // 🔥 Requests the best possible location
  timeout: 10000,            // ⏱ 10 seconds max
  maximumAge: 0              // 🧭 Don't use cached location
});
// contact.us.js

// Popup animation for "coming soon" menu items
document.addEventListener("DOMContentLoaded", function () {
  const popup = document.getElementById("popupMessage");
  const links = document.querySelectorAll(".coming-soon");

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      // Show the popup
      popup.classList.add("show");

      // Hide after 3 seconds
      setTimeout(() => {
        popup.classList.remove("show");
      }, 3000);
    });
  });
});
