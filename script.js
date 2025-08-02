// Data zona waktu
const timeZones = [
  { city: "Jakarta", country: "Indonesia", timezone: "Asia/Jakarta", flag: "🇮🇩" },
  { city: "London", country: "United Kingdom", timezone: "Europe/London", flag: "🇬🇧" },
  { city: "New York", country: "United States", timezone: "America/New_York", flag: "🇺🇸" },
  { city: "Tokyo", country: "Japan", timezone: "Asia/Tokyo", flag: "🇯🇵" },
  { city: "Sydney", country: "Australia", timezone: "Australia/Sydney", flag: "🇦🇺" },
  { city: "Dubai", country: "UAE", timezone: "Asia/Dubai", flag: "🇦🇪" },
  { city: "Paris", country: "France", timezone: "Europe/Paris", flag: "🇫🇷" },
  { city: "Singapore", country: "Singapore", timezone: "Asia/Singapore", flag: "🇸🇬" },
  { city: "Los Angeles", country: "United States", timezone: "America/Los_Angeles", flag: "🇺🇸" },
  { city: "Mumbai", country: "India", timezone: "Asia/Kolkata", flag: "🇮🇳" },
  { city: "Berlin", country: "Germany", timezone: "Europe/Berlin", flag: "🇩🇪" },
  { city: "São Paulo", country: "Brazil", timezone: "America/Sao_Paulo", flag: "🇧🇷" },
]

// Fungsi untuk format waktu
function formatTime(timezone) {
  const now = new Date()

  const timeFormatter = new Intl.DateTimeFormat("id-ID", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  })

  const dateFormatter = new Intl.DateTimeFormat("id-ID", {
    timeZone: timezone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return {
    time: timeFormatter.format(now),
    date: dateFormatter.format(now),
  }
}

// Fungsi untuk membuat card jam
function createClockCard(timezone) {
  const { time, date } = formatTime(timezone.timezone)

  return `
        <div class="clock-card">
            <div class="clock-header">
                <div class="city-info">
                    <span class="flag">${timezone.flag}</span>
                    <div class="city-details">
                        <h3>${timezone.city}</h3>
                        <p>${timezone.country}</p>
                    </div>
                </div>
                <i class="fas fa-clock clock-icon"></i>
            </div>
            <div class="time-display" data-timezone="${timezone.timezone}">${time}</div>
            <div class="date-display" data-timezone="${timezone.timezone}-date">${date}</div>
        </div>
    `
}

// Fungsi untuk update semua waktu
function updateAllTimes() {
  const now = new Date()

  // Update waktu lokal
  document.getElementById("localTime").textContent = now.toLocaleTimeString("id-ID")
  document.getElementById("localDate").textContent = now.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  // Update last updated
  document.getElementById("lastUpdated").textContent = `Terakhir diperbarui: ${now.toLocaleString("id-ID")}`

  // Update semua zona waktu
  timeZones.forEach((timezone) => {
    const { time, date } = formatTime(timezone.timezone)
    const timeElement = document.querySelector(`[data-timezone="${timezone.timezone}"]`)
    const dateElement = document.querySelector(`[data-timezone="${timezone.timezone}-date"]`)

    if (timeElement) timeElement.textContent = time
    if (dateElement) dateElement.textContent = date
  })
}

// Fungsi toggle theme
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme")
  const newTheme = currentTheme === "dark" ? "light" : "dark"

  document.documentElement.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
}

// Fungsi untuk load theme dari localStorage
function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "light"
  document.documentElement.setAttribute("data-theme", savedTheme)
}

// Inisialisasi aplikasi
function init() {
  // Load theme
  loadTheme()

  // Generate clock cards
  const clockGrid = document.getElementById("clockGrid")
  clockGrid.innerHTML = timeZones.map((timezone) => createClockCard(timezone)).join("")

  // Update waktu pertama kali
  updateAllTimes()

  // Set interval untuk update setiap detik
  setInterval(updateAllTimes, 1000)

  console.log("🌍 Jam Dunia berhasil dimuat!")
}

// Jalankan aplikasi saat DOM loaded
document.addEventListener("DOMContentLoaded", init)

// Handle keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + D untuk toggle theme
  if ((e.ctrlKey || e.metaKey) && e.key === "d") {
    e.preventDefault()
    toggleTheme()
  }
})
