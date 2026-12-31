document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("bookingForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const consoleName = document.getElementById("consoleChoice").value;
  const type = document.getElementById("rentalType").value;
  const pickup = document.getElementById("pickupDate").value;
  const ret = document.getElementById("returnDate").value || "Not specified";
  const extra = document.getElementById("extraMessage").value.trim() || "None";
  const msg = `Hi GS VIWORLD! I would like to request a rental booking.%0AName: ${encodeURIComponent(name)}%0AMobile: ${encodeURIComponent(phone)}%0AConsole: ${encodeURIComponent(consoleName)}%0ARental type: ${encodeURIComponent(type)}%0APickup date: ${encodeURIComponent(pickup)}%0AReturn date: ${encodeURIComponent(ret)}%0AMessage: ${encodeURIComponent(extra)}%0APlease confirm availability and price.`;
  window.open("https://wa.me/919514151778?text="+msg, "_blank", "noopener");
});
