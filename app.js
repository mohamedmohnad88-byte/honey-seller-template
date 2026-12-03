// بيقرا البيانات من config.js ويرسم الصفحة. مش محتاج تعدل هنا.
const B = window.BRAND;
const $ = (id) => document.getElementById(id);
const wa = (msg) => "https://wa.me/" + B.whatsapp + "?text=" + encodeURIComponent(msg);

document.documentElement.style.setProperty("--c", B.color);
document.title = B.name;
$("brandName").textContent = B.name;
$("tagline").textContent = B.tagline;
$("delivery").textContent = B.delivery + " - " + B.city;
$("footerText").textContent = "© " + B.name;
$("heroBtn").href = wa("أهلاً، عايز أطلب عسل");
$("floatBtn").href = wa("أهلاً، عايز أطلب عسل");

$("products").innerHTML = B.products.map(p => `
  <div class="card">
    ${p.note ? `<span class="badge">${p.note}</span>` : ""}
    <h3>${p.name}</h3>
    <div class="size">${p.size}</div>
    <div class="price">${p.price} جنيه</div>
    <a href="${wa("عايز أطلب " + p.name + " " + p.size)}" target="_blank" rel="noopener">اطلب</a>
  </div>`).join("");

$("trust").innerHTML = B.trust.map(t => `
  <div class="card"><div class="ic">${t.icon}</div><h3>${t.title}</h3><p>${t.text}</p></div>`).join("");

$("reviews").innerHTML = B.reviews.map(r => `
  <div class="review">⭐⭐⭐⭐⭐<p>${r.text}</p><b>- ${r.name}</b></div>`).join("");

$("faq").innerHTML = B.faq.map(f => `
  <details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");
