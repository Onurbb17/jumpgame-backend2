function sendScoreToAPI(score) {
  // Shopify müşteri ID'sini otomatik almak için Liquid ile window.customerId ekleyebilirsin (Shopify entegrasyonunda)
  // Şimdilik test için sabit bir ID
  const customerId = window.customerId || 1234567890;
  fetch('http://localhost:3000/api/score', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ customerId: customerId, score: score })
  })
  .then(r => r.json())
  .then(data => {
    if (data.success && data.coupon) {
      document.getElementById('couponArea').innerHTML =
        `<strong>Tebrikler! Kupon kodun:</strong><br><span class="coupon">${data.coupon}</span>`;
    } else if (data.success) {
      document.getElementById('couponArea').innerHTML = "Skorun kaydedildi!";
    } else {
      document.getElementById('couponArea').innerHTML = "Skor gönderilemedi!";
    }
  })
  .catch(() => {
    document.getElementById('couponArea').innerHTML = "Sunucuya ulaşılamadı.";
  });
}