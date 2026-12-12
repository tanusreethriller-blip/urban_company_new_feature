const services = [
  { id: 1, name: "Salon for women", category: "beauty", tag: "Most booked", description: "Haircut, styling, waxing and beauty rituals.", price: 499, rating: "4.8", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=700&q=85" },
  { id: 2, name: "Home cleaning", category: "home", tag: "Top rated", description: "Deep cleaning for kitchens, bathrooms and homes.", price: 799, rating: "4.9", image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=700&q=85" },
  { id: 3, name: "AC repair", category: "repairs", tag: "Fast service", description: "Diagnosis, repair and maintenance by experts.", price: 299, rating: "4.7", image: "https://images.unsplash.com/photo-1631545806609-82df0f6597e1?auto=format&fit=crop&w=700&q=85" },
  { id: 4, name: "Massage for men", category: "beauty", tag: "Relax & unwind", description: "Professional massage therapy at your doorstep.", price: 999, rating: "4.8", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=700&q=85" },
  { id: 5, name: "Electrician", category: "repairs", tag: "Verified expert", description: "Switches, wiring, fans and electrical repairs.", price: 249, rating: "4.8", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=700&q=85" },
  { id: 6, name: "Bathroom cleaning", category: "home", tag: "Sparkling clean", description: "Deep scrub, descaling and complete sanitisation.", price: 449, rating: "4.7", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=700&q=85" },
  { id: 7, name: "Plumber", category: "repairs", tag: "Quick help", description: "Leaks, taps, pipes and complete plumbing care.", price: 279, rating: "4.6", image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=700&q=85" },
  { id: 8, name: "Spa at home", category: "beauty", tag: "Self care", description: "A calming spa experience in the comfort of home.", price: 1299, rating: "4.9", image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=85" }
];

const history = [
  { id: 1, name: "Women's haircut", last: "32 days ago", professional: "Riya S.", image: services[0].image },
  { id: 6, name: "Bathroom deep clean", last: "76 days ago", professional: "Sneha P.", image: services[5].image },
  { id: 3, name: "AC service", last: "86 days ago", professional: "Arjun K.", image: services[2].image }
];

const preferredPros = [
  { name: "Riya S.", specialty: "Salon · 4.9 ★", next: "Unavailable this weekend", image: "https://i.pravatar.cc/120?img=47", unavailable: true },
  { name: "Sneha P.", specialty: "Cleaning · 4.8 ★", next: "Next free: Sun, 12:00 PM", image: "https://i.pravatar.cc/120?img=32" },
  { name: "Arjun K.", specialty: "AC repair · 4.7 ★", next: "Next free: Fri, 5:00 PM", image: "https://i.pravatar.cc/120?img=12" }
];

const alternativePros = [
  { name: "Aisha M.", specialty: "Salon · 4.8 ★", jobs: "1,240+ jobs", slots: ["Sat, 11:00 AM", "Sun, 4:30 PM"], image: "https://i.pravatar.cc/120?img=44" },
  { name: "Neha R.", specialty: "Salon · 4.7 ★", jobs: "980+ jobs", slots: ["Sat, 2:30 PM", "Sun, 10:00 AM"], image: "https://i.pravatar.cc/120?img=25" },
  { name: "Kavya D.", specialty: "Salon · 4.6 ★", jobs: "760+ jobs", slots: ["Sat, 5:00 PM", "Sun, 1:30 PM"], image: "https://i.pravatar.cc/120?img=49" }
];

let activeCategory = "all";
let searchTerm = "";
let cart = [];
let selectedSlot = "";
let addonSelected = false;

const grid = document.querySelector("#serviceGrid");
const noResults = document.querySelector("#noResults");
const searchInput = document.querySelector("#serviceSearch");
const cartDrawer = document.querySelector("#cartDrawer");
const drawerOverlay = document.querySelector("#drawerOverlay");
const cartItems = document.querySelector("#cartItems");
const cartEmpty = document.querySelector("#cartEmpty");
const cartSummary = document.querySelector("#cartSummary");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");
const toast = document.querySelector("#toast");
const aiChatPanel = document.querySelector("#aiChatPanel");
const aiChatLauncher = document.querySelector("#aiChatLauncher");
const aiChatMessages = document.querySelector("#aiChatMessages");
const aiChatInput = document.querySelector("#aiChatInput");

function appendAiMessage(role, text) {
  const message = document.createElement("div");
  message.className = `ai-message ${role}`;
  message.textContent = text;
  aiChatMessages.appendChild(message);
  aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
  return message;
}

function getAiRecommendation(query) {
  const text = query.toLowerCase();
  if (text.includes("upcoming") || text.includes("next booking") || text.includes("how often") || text.includes("frequently")) {
    return {
      intro: "I found your next useful booking from your 90-day history and usual service rhythm.",
      title: "Upcoming: Women's haircut + eyebrow threading",
      detail: "Recommended within the next 7 days · saved address and UPI are ready",
      why: "Your last haircut was 32 days ago. Your usual 30-day grooming cycle is due, and eyebrow threading is frequently added with it.",
      frequency: "Every 30 days · 3 bookings in the last 90 days",
      action: "Book this upcoming service",
      serviceId: 1
    };
  }
  if (text.includes("pro") || text.includes("professional") || text.includes("available")) {
    return {
      intro: "Riya S. is unavailable this weekend, but three customer-rated alternatives are available nearby.",
      title: "Aisha M. · Salon · 4.8 ★",
      detail: "Available Sat 11:00 AM or Sun 4:30 PM · 1,240+ completed jobs",
      why: "Riya S. is unavailable this weekend, so a highly rated nearby alternative keeps your usual grooming cycle on track.",
      frequency: "Your usual salon rhythm is every 30 days",
      action: "View available professionals",
      target: "alternatives"
    };
  }
  if (text.includes("hair") || text.includes("salon") || text.includes("beauty") || text.includes("usual")) {
    return {
      intro: "You usually book a women's haircut every 30 days. Your preferred professional is Riya S.",
      title: "Women's haircut + eyebrow threading",
      detail: "Your usual 32-day cycle is due · Riya's weekend slots are unavailable",
      why: "A haircut is useful now because it has been 32 days since your last visit, while your usual cycle is 30 days.",
      frequency: "Every 30 days · eyebrow threading is added 3 of 3 times",
      action: "Repeat with an alternative",
      serviceId: 1
    };
  }
  if (text.includes("ac") || text.includes("heat") || text.includes("repair")) {
    return {
      intro: "Your AC was last serviced 86 days ago, which is close to the preventive 75–90 day window.",
      title: "AC service before peak heat",
      detail: "Suggested now to reduce the chance of a breakdown · Arjun K. is next free Friday",
      why: "The AC was last serviced 86 days ago, close to the 75–90 day preventive window before peak heat.",
      frequency: "Every 75–90 days · preventive seasonal maintenance",
      action: "Add AC service",
      serviceId: 3
    };
  }
  if (text.includes("clean") || text.includes("home") || text.includes("bathroom") || text.includes("due")) {
    return {
      intro: "Your bathroom deep clean was 76 days ago. This is a useful time for a maintenance reset.",
      title: "Bathroom deep cleaning",
      detail: "A practical companion service for a clean, guest-ready home",
      why: "Your last bathroom deep clean was 76 days ago, around the normal maintenance point for buildup and hygiene.",
      frequency: "Every 75–90 days · routine deep-clean cycle",
      action: "Add bathroom cleaning",
      serviceId: 6
    };
  }
  if (text.includes("weekend") || text.includes("slot") || text.includes("saturday") || text.includes("sunday")) {
    return {
      intro: "Your usual salon service has convenient weekend previews based on your 30-day cycle.",
      title: "Saturday 10:30 AM or 4:00 PM",
      detail: "Choose from the weekend slot previews shown on your home screen",
      why: "A weekend slot avoids moving your usual 30-day grooming routine and removes the need to browse dates.",
      frequency: "Every 30 days · weekend preference",
      action: "View weekend slots",
      target: "weekend"
    };
  }
  return {
    intro: "I checked your 90-day history. Your next most useful booking is a familiar service, with a companion need based on your routine.",
    title: "Women's haircut + eyebrow threading",
    detail: "Your usual grooming cycle is due in 32 days · saved address and UPI are ready",
    why: "You are approaching your usual 30-day grooming cycle, so booking now keeps the routine consistent.",
    frequency: "Every 30 days · 3 salon bookings in the last 90 days",
    action: "Repeat your usual booking",
    serviceId: 1
  };
}

function respondToAi(query) {
  appendAiMessage("user", query);
  aiChatInput.value = "";
  const typing = document.createElement("div");
  typing.className = "ai-typing";
  typing.textContent = "Urban AI is checking your history...";
  aiChatMessages.appendChild(typing);
  aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

  window.setTimeout(() => {
    typing.remove();
    const recommendation = getAiRecommendation(query);
    appendAiMessage("bot", recommendation.intro);
    const message = appendAiMessage("bot", "Here is the most relevant option:");
    const card = document.createElement("div");
    card.className = "ai-recommendation";
    const name = document.createElement("strong");
    name.textContent = recommendation.title;
    const description = document.createElement("span");
    description.textContent = recommendation.detail;
    const insights = document.createElement("div");
    insights.className = "ai-insight";
    const whyRow = document.createElement("div");
    const whyLabel = document.createElement("small");
    whyLabel.textContent = "Why now";
    const whyText = document.createElement("p");
    whyText.textContent = recommendation.why;
    whyRow.append(whyLabel, whyText);
    const frequencyRow = document.createElement("div");
    const frequencyLabel = document.createElement("small");
    frequencyLabel.textContent = "Frequency";
    const frequencyText = document.createElement("p");
    frequencyText.textContent = recommendation.frequency;
    frequencyRow.append(frequencyLabel, frequencyText);
    insights.append(whyRow, frequencyRow);
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = recommendation.action;
    if (recommendation.serviceId) button.dataset.aiService = String(recommendation.serviceId);
    if (recommendation.target) button.dataset.aiTarget = recommendation.target;
    card.append(name, description, insights, button);
    message.appendChild(card);
  }, 550);
}

function setAiChat(open) {
  aiChatPanel.hidden = !open;
  aiChatLauncher.setAttribute("aria-expanded", String(open));
  if (open) {
    aiChatInput.focus();
    if (!aiChatMessages.children.length) {
      appendAiMessage("bot", "Hi! I'm Urban AI. I recommend upcoming bookings by explaining why they are needed and how frequently they should be booked.");
      appendAiMessage("bot", "Your haircut cycle is due soon, and your bathroom deep clean is also around its usual maintenance window.");
    }
  }
}

function renderServices() {
  const filtered = services.filter(service => {
    const categoryMatch = activeCategory === "all" || service.category === activeCategory;
    const searchMatch = !searchTerm || `${service.name} ${service.description} ${service.category}`.toLowerCase().includes(searchTerm);
    return categoryMatch && searchMatch;
  });
  grid.innerHTML = filtered.map(service => `
    <article class="service-card">
      <div class="service-card-image"><img src="${service.image}" alt="${service.name}" loading="lazy"><span class="service-tag">${service.tag}</span></div>
      <div class="service-card-body">
        <h3>${service.name}</h3><p>${service.description}</p>
        <div class="service-meta"><span class="price">₹${service.price} <small>onwards</small></span><span class="rating"><span>★</span> ${service.rating}</span></div>
        <button class="add-button" type="button" data-add="${service.id}">Add to cart</button>
      </div>
    </article>
  `).join("");
  noResults.hidden = filtered.length > 0;
}

function renderHistory() {
  document.querySelector("#historyGrid").innerHTML = history.map(item => `
    <article class="history-item">
      <img src="${item.image}" alt="">
      <div><h4>${item.name}</h4><p>${item.last} · ${item.professional}</p></div>
      <button type="button" data-history="${item.id}">Rebook</button>
    </article>
  `).join("");
}

function renderPros() {
  document.querySelector("#proGrid").innerHTML = preferredPros.map(pro => `
    <article class="pro-card ${pro.unavailable ? "unavailable" : ""}">
      <img src="${pro.image}" alt="${pro.name}">
      <div><h4>${pro.name}</h4><p>${pro.specialty}</p><p class="availability">${pro.next}</p></div>
      <button type="button" data-pro="${pro.name}" ${pro.unavailable ? 'data-unavailable="true"' : ""}>
        ${pro.unavailable ? "See available alternatives" : `Book ${pro.name.split(" ")[0]}`}
      </button>
    </article>
  `).join("");
}

function renderAlternatives() {
  document.querySelector("#alternativeGrid").innerHTML = alternativePros.map(pro => `
    <article class="alternative-card">
      <div class="alternative-pro">
        <img src="${pro.image}" alt="${pro.name}">
        <div><h4>${pro.name}</h4><p>${pro.specialty} · ${pro.jobs}</p><span>Available near you</span></div>
      </div>
      <div class="alternative-slots">
        ${pro.slots.map(slot => `<button type="button" data-alternative="${pro.name}" data-slot="${slot}">${slot}</button>`).join("")}
      </div>
    </article>
  `).join("");
}

function renderCart() {
  cartCount.textContent = cart.length;
  cartEmpty.hidden = cart.length > 0;
  cartSummary.hidden = cart.length === 0;
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="">
      <div><h4>${item.name}</h4><p>₹${item.price}</p></div>
      <button class="remove-item" type="button" data-remove="${item.id}" aria-label="Remove ${item.name}">×</button>
    </div>
  `).join("");
  cartTotal.textContent = `₹${cart.reduce((sum, item) => sum + item.price, 0)}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function openCart() {
  cartDrawer.classList.add("open");
  drawerOverlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  drawerOverlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function openBooking() {
  closeCart();
  document.querySelector("#modalOverlay").hidden = false;
  document.querySelector("#bookingForm input").focus();
}

function closeModal() {
  document.querySelector("#modalOverlay").hidden = true;
}

function addService(service, openDrawer = false) {
  cart.push(service);
  renderCart();
  showToast(`${service.name} added to cart`);
  if (openDrawer) openCart();
}

document.querySelector("#categoryPills").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll("#categoryPills button").forEach(item => item.classList.toggle("active", item === button));
  renderServices();
});

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  addService(services.find(item => item.id === Number(button.dataset.add)));
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  const index = cart.findIndex(item => item.id === Number(button.dataset.remove));
  if (index >= 0) cart.splice(index, 1);
  renderCart();
});

document.querySelector("#searchButton").addEventListener("click", () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  renderServices();
  document.querySelector("#services").scrollIntoView({ behavior: "smooth" });
});
searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") document.querySelector("#searchButton").click();
});
document.querySelector(".popular-searches").addEventListener("click", event => {
  const button = event.target.closest("[data-search]");
  if (!button) return;
  searchInput.value = button.dataset.search;
  document.querySelector("#searchButton").click();
});

document.querySelector("#historyGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-history]");
  if (!button) return;
  const service = services.find(item => item.id === Number(button.dataset.history));
  addService(service, true);
});

document.querySelector("#proGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-pro]");
  if (!button) return;
  if (button.dataset.unavailable) {
    document.querySelector("#alternativesPanel").scrollIntoView({ behavior: "smooth", block: "center" });
    showToast(`${button.dataset.pro} is unavailable — showing highly rated alternatives`);
  } else {
    showToast(`${button.dataset.pro} is available in your area`);
  }
});

document.querySelector("#alternativeGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-alternative]");
  if (!button) return;
  selectedSlot = button.dataset.slot;
  cart = [services[0]];
  renderCart();
  openBooking();
  showToast(`${button.dataset.alternative} selected for ${selectedSlot}`);
});

document.querySelector("#repeatBookingButton").addEventListener("click", () => {
  const booking = services[0];
  cart = [booking];
  if (addonSelected) cart.push({ ...booking, id: 101, name: "Eyebrow threading", price: 199 });
  renderCart();
  openBooking();
});

document.querySelector("#toggleAddon").addEventListener("click", event => {
  addonSelected = !addonSelected;
  event.currentTarget.textContent = addonSelected ? "Added" : "Add";
  event.currentTarget.classList.toggle("selected", addonSelected);
  event.currentTarget.setAttribute("aria-pressed", String(addonSelected));
  document.querySelector("#repeatBookingButton").textContent = addonSelected ? "Repeat last booking · ₹1,147" : "Repeat last booking · ₹948";
});

document.querySelector("#slotList").addEventListener("click", event => {
  const button = event.target.closest("[data-slot]");
  if (!button) return;
  selectedSlot = button.dataset.slot;
  document.querySelectorAll("#slotList button").forEach(item => item.classList.toggle("selected", item === button));
});
document.querySelector("#weekendButton").addEventListener("click", () => {
  if (!selectedSlot) {
    showToast("Choose a weekend slot first");
    return;
  }
  cart = [services[0]];
  renderCart();
  openBooking();
  showToast(`${selectedSlot} selected`);
});

document.querySelectorAll("[data-reminder]").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.reminder;
    const service = services.find(item => item.name.toLowerCase().includes(name.toLowerCase())) || services[5];
    addService(service, true);
  });
});

document.querySelector("#prepTipsButton").addEventListener("click", () => {
  document.querySelector("#prepCard").scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("Prep checklist ready");
});
document.querySelector("#recoveryButton").addEventListener("click", () => {
  showToast("Priority recovery requested — our care team will call you shortly");
});

aiChatLauncher.addEventListener("click", () => setAiChat(aiChatPanel.hidden));
document.querySelector("#aiChatClose").addEventListener("click", () => setAiChat(false));
document.querySelector("#aiChatForm").addEventListener("submit", event => {
  event.preventDefault();
  const query = aiChatInput.value.trim();
  if (query) respondToAi(query);
});
document.querySelector("#aiQuickPrompts").addEventListener("click", event => {
  const button = event.target.closest("[data-prompt]");
  if (button) respondToAi(button.dataset.prompt);
});
aiChatMessages.addEventListener("click", event => {
  const button = event.target.closest("[data-ai-service], [data-ai-target]");
  if (!button) return;
  if (button.dataset.aiService) {
    const service = services.find(item => item.id === Number(button.dataset.aiService));
    if (service) {
      cart = [service];
      renderCart();
      setAiChat(false);
      openBooking();
      showToast(`${service.name} selected from Urban AI`);
    }
  }
  if (button.dataset.aiTarget === "alternatives") {
    setAiChat(false);
    document.querySelector("#alternativesPanel").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (button.dataset.aiTarget === "weekend") {
    setAiChat(false);
    document.querySelector(".weekend-card").scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

document.querySelector("#cartButton").addEventListener("click", openCart);
document.querySelector("#closeCart").addEventListener("click", closeCart);
drawerOverlay.addEventListener("click", closeCart);
document.querySelector("#checkoutButton").addEventListener("click", openBooking);
document.querySelector("#modalClose").addEventListener("click", closeModal);
document.querySelector("#modalOverlay").addEventListener("click", event => {
  if (event.target === event.currentTarget) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (!document.querySelector("#modalOverlay").hidden) closeModal();
  if (!aiChatPanel.hidden) setAiChat(false);
});

document.querySelector("#bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  closeModal();
  event.target.reset();
  cart = [];
  renderCart();
  showToast("Booking confirmed! We'll call you shortly.");
});

document.querySelector("#locationButton").addEventListener("click", () => {
  const locations = ["Mumbai", "Delhi", "Bangalore", "Pune"];
  const current = document.querySelector("#locationLabel").textContent;
  document.querySelector("#locationLabel").textContent = locations[(locations.indexOf(current) + 1) % locations.length];
  showToast("Location updated");
});

const dateInput = document.querySelector('input[name="date"]');
dateInput.min = new Date().toISOString().split("T")[0];

renderServices();
renderHistory();
renderPros();
renderAlternatives();
renderCart();
