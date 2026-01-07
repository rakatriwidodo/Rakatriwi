function tampilWaktu() {
  const d = new Date();
  document.getElementById("waktu").innerHTML =
    d.toLocaleDateString("id-ID") + " - " +
    d.toLocaleTimeString("id-ID");
}

setInterval(tampilWaktu, 1000);
