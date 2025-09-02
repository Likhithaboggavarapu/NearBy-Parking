  let bookings = [];
  let currentBooking = {};

  function showParking() {
    const location = document.getElementById("location").value;
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    
    if (!location || !from || !to) {
      alert("Please fill in all fields");
      return;
    }
    
    document.getElementById("parkingList").classList.remove("hidden");
    
    // Scroll to results
    document.getElementById("parkingList").scrollIntoView({ behavior: 'smooth' });
  }

  function goCheckout(place, cost) {
    document.getElementById("checkoutPage").classList.remove("hidden");
    document.getElementById("parkingDetails").innerText = "Parking: " + place;
    document.getElementById("total").innerText = cost;
    showPage("checkoutPage","Checkout");
    currentBooking = { place, cost };
  }

  function confirmBooking() {
    let name = document.getElementById("fullname").value;
    let vehicle = document.getElementById("vehicle").value;
    let email = document.getElementById("email").value;
    let total = document.getElementById("total").innerText;

    if (!name || !vehicle || !email) {
      alert("Please fill in all details");
      return;
    }

    let booking = { 
      name, 
      vehicle, 
      email, 
      place: currentBooking.place, 
      cost: total,
      date: new Date().toLocaleDateString()
    };
    
    bookings.push(booking);

    document.getElementById("checkoutPage").classList.add("hidden");
    document.getElementById("confirmation").classList.remove("hidden");
    showPage("confirmation","Booking Confirmed");

    updateBookings();
    
    // Clear form
    document.getElementById("fullname").value = "";
    document.getElementById("vehicle").value = "";
    document.getElementById("email").value = "";
  }

  function updateBookings() {
    let list = document.getElementById("bookingList");
    
    if (bookings.length === 0) {
      list.innerHTML = "<p>No bookings yet.</p>";
      return;
    }
    
    list.innerHTML = "";
    bookings.forEach((b, index) => {
      list.innerHTML += `<div class="parking-card">
        <b>${b.place}</b><br>
        Name: ${b.name}<br>
        Vehicle: ${b.vehicle}<br>
        Email: ${b.email}<br>
        Amount: ₹${b.cost}<br>
        <small>Booked on: ${b.date}</small>
      </div>`;
    });
  }

  function doRecharge() {
    let vehicle = document.getElementById("fastagVehicle").value;
    let amount = document.getElementById("fastagAmount").value;
    
    if(vehicle && amount) {
      alert("Recharge successful for " + vehicle + " with ₹" + amount);
      document.getElementById("fastagVehicle").value = "";
      document.getElementById("fastagAmount").value = "";
    } else {
      alert("Please enter all details");
    }
  }

  function showPage(pageId, title, btn = null) {
    const pages = ["homePage", "fastagPage", "bookingPage", "checkoutPage", "confirmation"];
    pages.forEach(p => document.getElementById(p).classList.add("hidden"));
    document.getElementById(pageId).classList.remove("hidden");
    document.getElementById("pageTitle").innerText = title;

    if (btn) {
      document.querySelectorAll(".bottom-nav button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
    
    // Scroll to top when changing pages
    window.scrollTo(0, 0);
  }
