fetch("data/content.json").then(r=>r.json()).then(data=>{const target=new Date(data.date);const now=new Date();const diff=target-now;const days=Math.max(0,Math.floor(diff/86400000));document.getElementById('app').innerHTML=`

<nav class="nav" aria-label="Main navigation">

  <div class="nav-header">
    <a href="#" class="nav-brand">Charlotte & Alex</a>

    <button
      type="button"
      class="menu-toggle"
      id="menuToggle"
      aria-label="Toggle navigation menu"
      aria-expanded="false"
      aria-controls="navLinks">
      ☰ Menu
    </button>
  </div>

  <div class="nav-links" id="navLinks">

    <a href="#">Home</a>

    <a href="${data.rsvp.url}"
       target="_blank"
       rel="noopener noreferrer">RSVP</a>

    <a href="#day">The Big Day</a>

    <a href="#bbq">The Day After BBQ</a>

    <a href="#venue">Venue</a>

    <a href="#travel">Travel & Parking</a>

    <a href="#stay">Accommodation</a>

    <a href="#gallery">Gallery</a>

    <a href="#faq">FAQ</a>

    <a href="#contact">Contact</a>

  </div>

</nav>

<div class="hero"><div class="overlay">

<h1 class="couple-names">
  <span>Charlotte</span>
  <span class="ampersand">&amp;</span>
  <span>Alex</span>
</h1>

<h2>${data.homepage.title}</h2>

<p>${data.homepage.subtitle}</p>

<p class="hero-message">
  ${data.homepage.message}
</p>

<div class="count">

<div class="tile"><strong>${days}</strong><br>Days Until We Say "I Do"</div></div><a class="btn" href="${data.rsvp.url}">RSVP Now</a></div></div><div class="section"><h2 id="story">Our Story</h2><div class="card">${data.story.content}</div>

<h2 id="day">The Big Day</h2>

<div class="wedding-timeline-image">
  <img
    src="images/wedding-timeline.png"
    alt="Wedding day timeline showing the order of events"
    loading="lazy"
  >
</div>

<h2 id="bbq">The Day After</h2>
<div class="card sea-swim-card">

  <div class="sea-swim-decoration">
  <span class="outline-wave" aria-hidden="true"></span>
  </div>

  <h3>${data.seaSwim.title}</h3>

  <p class="sea-swim-date">${data.seaSwim.date}</p>

  <div class="sea-swim-time">
    ${data.seaSwim.time}
  </div>

  <p class="sea-swim-description">
    ${data.seaSwim.description}
  </p>

</div>
<div class="bbq-card">

  <div class="bbq-decoration">❀</div>

  <p class="bbq-date">
    ${data.bbq.date}
  </p>

  <h3>${data.bbq.title}</h3>

  <div class="bbq-time">
    ${data.bbq.time}
  </div>

  <p class="bbq-description">
    ${data.bbq.description}
  </p>
  
  <p class="bbq-location">
  <strong>Location:</strong> ${data.bbq.location}
  </p>
  
  <p class="bbq-parking">
  <strong>Parking:</strong> ${data.bbq.parking}
  </p>
  
  <p class="bbq-reminder">
    Please let us know if you'll be joining us
    when completing your wedding RSVP.
  </p>

  <a class="btn" href="${data.rsvp.url}" target="_blank" rel="noopener noreferrer">
    Wedding & BBQ RSVP
  </a>

</div>

<h2 id='venue'>Venue</h2>

<div class='card'>

<h3>${data.venue.name}</h3>

<p>
${data.venue.address}<br>
${data.venue.postcode}
</p>

<a
  class='btn'
  href='${data.venue.mapsUrl}'
  target='_blank'
>
📍 Open in Google Maps
</a>

</div>

<h2 id="travel">Travel & Parking</h2>

<div class="card">

  <h3>Parking</h3>
  <p>${data.travel.parking}</p>

  <h3>Accessible Drop-Off</h3>
  <p>${data.travel.accessibleDropOff}</p>

  <h3>Camping Access</h3>
  <p>${data.travel.camping}</p>

  <h3>Taxis</h3>
  <p>${data.travel.taxi}</p>

</div>

<h2 id='stay'>Accommodation</h2>

<div class='card camping-card'>
  <h3>🏕 ${data.campingCaravanning.title}</h3>

  <p>${data.campingCaravanning.description}</p>

  <p>
    <strong>Tent Pitch:</strong>
    ${data.campingCaravanning.tentPrice}
  </p>

  <p>
    <strong>Caravan Pitch:</strong>
    ${data.campingCaravanning.caravanPrice}
  </p>

  <p>
    <strong>Electric Hook-Ups Available:</strong>
    ${data.campingCaravanning.electricHookupsAvailable}
  </p>

  <ul>
    ${data.campingCaravanning.facilities.map(
      f => `<li>${f}</li>`
    ).join('')}
  </ul>

  <p>${data.campingCaravanning.notes}</p>

  <a class='btn'
     href='${data.campingCaravanning.url}'
     target='_blank'>
     Request Camping or Caravan Pitch
  </a>
</div>

<div class="card hotel-card">

  <h3>🛏️ ${data.accommodation.title}</h3>

  <p>${data.accommodation.description}</p>

  <a
    class="btn"
    href="${data.accommodation.website}"
    target="_blank"
    rel="noopener noreferrer"
  >
    ${data.accommodation.buttonText}
  </a>

</div>

<h2 id="gallery">Gallery</h2><div class='gallery'>${data.gallery.map(g=>`<img src='${g}'>`).join('')}</div>

<h2 id="faq">Frequently Asked Questions</h2>

<div class="faq-section">

  <h3>💍 Wedding Day</h3>

  ${data.faq.slice(0,5).map(f=>`
    <details>
      <summary>${f.question}</summary>
      <p>${f.answer}</p>
    </details>
  `).join('')}

  <h3>🚗 Travel & Parking</h3>

  ${data.faq.slice(5,7).map(f=>`
    <details>
      <summary>${f.question}</summary>
      <p>${f.answer}</p>
    </details>
  `).join('')}

  <h3>🏕 Accommodation</h3>

  ${data.faq.slice(7,12).map(f=>`
    <details>
      <summary>${f.question}</summary>
      <p>${f.answer}</p>
    </details>
  `).join('')}

  <h3>🍖 The Day After BBQ</h3>

  ${data.faq.slice(12,15).map(f=>`
    <details>
      <summary>${f.question}</summary>
      <p>${f.answer}</p>
    </details>
  `).join('')}

  <h3>🎁 Wedding Gifts</h3>

  ${data.faq.slice(15,16).map(f=>`
    <details>
      <summary>${f.question}</summary>
      <p>${f.answer}</p>
    </details>
  `).join('')}

</div>

<h2>Photo Sharing</h2><div class='card'><a class='btn' href='${data.photoSharing.url}'>Share Photos</a></div>

<h2 id="contact">Contact</h2><div class='card'><a href="mailto:${data.contact.email}" class="contact-email">
  📧 ${data.contact.email}
</a>
</div>
</div>

<footer class="wedding-footer">
  <div class="footer-flower">❀</div>

  <h2>${data.couple}</h2>

  <p>12 June 2027</p>
  <p>Froginwell Vineyard</p>

  <div class="footer-divider"></div>

  <p class="footer-message">${data.footer.line}</p>
</footer>`;

// Mobile hamburger menu

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  navLinks.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", function() {

  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});

navLinks.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", function() {
    closeMenu();
  });

});

document.addEventListener("keydown", function(event) {

  if(event.key === "Escape") {
    closeMenu();
  }

});

});
