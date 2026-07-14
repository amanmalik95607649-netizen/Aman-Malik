import os

PAGES = [
    ("index.html", "Home"),
    ("about.html", "About"),
    ("shop.html", "Shop"),
    ("gallery.html", "Gallery"),
    ("testimonials.html", "Reviews"),
    ("contact.html", "Contact"),
]

STITCH_GOLD = '''<div class="stitch gold"><svg viewBox="0 0 1200 14" preserveAspectRatio="none"><path d="M0,7 L1200,7" stroke-width="2" stroke-dasharray="14 12"/></svg></div>'''
STITCH_ROSE = '''<div class="stitch rose"><svg viewBox="0 0 1200 14" preserveAspectRatio="none"><path d="M0,7 L1200,7" stroke-width="2" stroke-dasharray="14 12"/></svg></div>'''

WA_LINK = "https://wa.me/919205417408?text=Hello%20AMAN%20ELITE%2C%20I%27m%20interested%20in%20your%20unstitched%20suits."
IG_LINK = "https://instagram.com/aman.elite_luxe"

def nav(active):
    links = [
        ("index.html", "Home"),
        ("about.html", "About"),
        ("shop.html", "Shop"),
        ("gallery.html", "Gallery"),
        ("testimonials.html", "Reviews"),
        ("order.html", "Order"),
        ("track.html", "Track Order"),
        ("contact.html", "Contact"),
    ]
    items = ""
    mobile_items = ""
    for href, label in links:
        cls = " active" if href == active else ""
        items += f'<li><a href="{href}" class="nav-link{cls}">{label}</a></li>\n'
        mobile_items += f'<a href="{href}">{label}</a>\n'

    return f'''<nav class="nav">
    <div class="container nav-inner">
      <a href="index.html" class="logo"><img src="images/logo-nav.png" alt="Aman Elite" class="logo-mark" />AMAN<span class="dot">&nbsp;·&nbsp;</span>ELITE</a>
      <ul class="nav-links">
        {items}
      </ul>
      <div class="nav-cta">
        <a href="{WA_LINK}" target="_blank" rel="noopener" class="btn btn-whatsapp">WhatsApp</a>
        <button class="nav-toggle" aria-label="Open menu">&#9776;</button>
      </div>
    </div>
  </nav>
  <div class="mobile-nav">
    <button class="close-btn" aria-label="Close menu">&times;</button>
    {mobile_items}
  </div>'''

def footer():
    return f'''<footer>
    <div class="container">
      <div class="footer-top">
        <div>
          <div class="logo"><img src="images/logo-nav.png" alt="Aman Elite" class="logo-mark" />AMAN<span class="dot">&nbsp;·&nbsp;</span>ELITE</div>
          <p>Unstitched suits, handpicked fabric and premium finishing — designed for every woman, delivered from our shelf to your doorstep.</p>
        </div>
        <div class="footer-col">
          <h4>Explore</h4>
          <ul>
            <li><a href="shop.html">Shop Collection</a></li>
            <li><a href="order.html">Place an Order</a></li>
            <li><a href="track.html">Track My Order</a></li>
            <li><a href="about.html">Our Story</a></li>
            <li><a href="gallery.html">Lookbook</a></li>
            <li><a href="testimonials.html">Reviews</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Connect</h4>
          <ul>
            <li><a href="{WA_LINK}" target="_blank" rel="noopener">WhatsApp Order</a></li>
            <li><a href="{IG_LINK}" target="_blank" rel="noopener">Instagram</a></li>
            <li><a href="contact.html">Contact Us</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Info</h4>
          <ul>
            <li><a href="contact.html">Shipping &amp; Orders</a></li>
            <li><a href="contact.html">Size &amp; Fabric Guide</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 Aman Elite. Founded by Aman Malik.</span>
        <span>Crafted with care for every woman.</span>
      </div>
    </div>
  </footer>
  <a href="{WA_LINK}" target="_blank" rel="noopener" class="wa-float" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 32 32"><path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.7 4.61 1.907 6.478L4 29l7.72-1.868A11.94 11.94 0 0016 27c6.628 0 12-5.373 12-12S22.628 3 16.001 3zm6.965 17.145c-.297.836-1.474 1.53-2.412 1.73-.642.135-1.48.243-4.302-.924-3.61-1.495-5.933-5.148-6.113-5.387-.18-.24-1.464-1.95-1.464-3.72 0-1.77.928-2.64 1.257-3.002.328-.36.717-.45.957-.45.24 0 .48.002.69.013.222.012.518-.084.81.618.297.717 1.01 2.475 1.098 2.655.09.18.15.39.03.63-.12.24-.18.39-.36.6-.18.21-.378.469-.54.63-.18.18-.368.375-.158.735.21.36.933 1.54 2.003 2.494 1.376 1.227 2.535 1.607 2.895 1.787.36.18.57.15.78-.09.21-.24.9-1.05 1.14-1.41.24-.36.48-.3.81-.18.33.12 2.087.985 2.445 1.165.358.18.597.27.687.42.09.15.09.87-.207 1.705z"/></svg>
  </a>
  <script src="script.js"></script>'''

def head(title, desc):
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{title} — Aman Elite | Ladies Unstitched Suits</title>
<meta name="description" content="{desc}" />
<link rel="icon" type="image/png" sizes="32x32" href="images/favicon-32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="images/favicon-16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="images/apple-touch-icon.png" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css" />
<script>
!function(f,b,e,v,n,t,s){{if(f.fbq)return;n=f.fbq=function(){{n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)}};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
</script>
<script src="config.js"></script>
<script>
  if (window.APP_CONFIG && window.APP_CONFIG.META_PIXEL_ID && window.APP_CONFIG.META_PIXEL_ID !== "YOUR_PIXEL_ID_HERE") {{
    fbq('init', window.APP_CONFIG.META_PIXEL_ID);
    fbq('track', 'PageView');
  }}
</script>
</head>
<body>'''

def wrap(title, desc, active, body):
    corner_logo = ""
    if active != "index.html":
        corner_logo = '<img src="images/logo-full-v2.png" alt="Aman Elite" class="corner-logo" />'
    return f'''{head(title, desc)}
  <div class="ambient-glow"><span class="blob-1"></span><span class="blob-2"></span><span class="blob-3"></span></div>
  {nav(active)}
  {corner_logo}
  {body}
  {footer()}
</body>
</html>'''

def swatch(cls, badge, label, img=None):
    inner = f'<img src="{img}" alt="{label}" loading="lazy" />' if img else f'<span class="fabric-label">{label}</span>'
    return f'''<div class="swatch {cls}">
            <span class="badge">{badge}</span>
            {inner}
          </div>'''

def product_card(cls, badge, name, fabric, colours, price, img=None):
    if isinstance(colours, str):
        colours_html = f'<span class="colour-single">{colours}</span>'
    else:
        colours_html = "".join(f'<li>{c}</li>' for c in colours)
        colours_html = f'<ul class="colour-list">{colours_html}</ul>'
    return f'''<div class="card reveal">
          {swatch(cls, badge, name, img)}
          <div class="card-body">
            <h3>{name}</h3>
            <div class="fabric-line"><span class="fabric-key">Fabric</span> {fabric}</div>
            <div class="colour-block">
              <span class="fabric-key">Colour Options</span>
              {colours_html}
            </div>
            <div class="price">&#8377;{price}</div>
            <div class="card-actions">
              <a href="{WA_LINK}" target="_blank" rel="noopener" class="btn btn-whatsapp">Order</a>
              <a href="shop.html" class="btn btn-outline">Details</a>
            </div>
          </div>
        </div>'''

INDEX_BODY = f'''
  <header class="hero">
    <div class="container hero-split">
      <div>
        <img src="images/logo-full-v2.png" alt="Aman Elite" class="hero-logo" />
        <span class="eyebrow">Aman Elite &nbsp;&middot;&nbsp; Ladies Unstitched Suits</span>
        <h1 class="reveal in">Designed for<br/>Every&nbsp;Woman</h1>
        <p class="sub reveal in">Luxury You Can Stitch</p>
        <p style="color:var(--muted);font-size:14px;letter-spacing:0.04em;margin:-8px 0 20px;">Unstitched suits starting at &#8377;1,050 per set</p>
        <div style="display:inline-flex;align-items:center;gap:10px;border:1px solid var(--gold-dim);background:rgba(201,162,77,0.08);padding:12px 20px;margin-bottom:26px;">
          <span style="color:var(--gold-soft);font-size:18px;">&#10003;</span>
          <span style="font-family:var(--sans);font-weight:600;font-size:16px;letter-spacing:0.06em;text-transform:uppercase;color:var(--gold-soft);">Cash on Delivery Available</span>
        </div>
        <br/>
        <div class="hero-actions">
          <a href="shop.html" class="btn btn-gold">Shop the Collection</a>
          <a href="{WA_LINK}" target="_blank" rel="noopener" class="btn btn-whatsapp">Order on WhatsApp</a>
        </div>
      </div>
      <div class="hero-photo">
        <div>
          <div class="hero-name-above">AMAN MALIK</div>
          <div class="hero-photo-frame">
            <img src="images/founder-aman-malik.png" alt="Aman Malik, Founder of Aman Elite" />
          </div>
          <div class="hero-caption">
            <span class="role">Founder, Aman Elite</span>
          </div>
        </div>
      </div>
    </div>
    {STITCH_GOLD}
  </header>

  <div class="marquee">
    <div class="marquee-track">
      <span>Pure Cotton <em>&middot;</em></span>
      <span>Chiffon <em>&middot;</em></span>
      <span>Georgette <em>&middot;</em></span>
      <span>Cotton Silk <em>&middot;</em></span>
      <span>Handblock Print <em>&middot;</em></span>
      <span>Embroidered <em>&middot;</em></span>
      <span>Pure Cotton <em>&middot;</em></span>
      <span>Chiffon <em>&middot;</em></span>
      <span>Georgette <em>&middot;</em></span>
      <span>Cotton Silk <em>&middot;</em></span>
      <span>Handblock Print <em>&middot;</em></span>
      <span>Embroidered <em>&middot;</em></span>
    </div>
  </div>

  <section>
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">The Edit</span>
        <h2>Featured Collection</h2>
        <p>A rotating edit of our most-loved unstitched sets, picked fresh from our Instagram drops.</p>
      </div>
      <div class="grid">
        {product_card("sw-1", "New", "Rose Noir Suit", "Glass Organza", ["Red","White","Black","Yellow"], "1,750", img="images/rose-noir.jpg")}
        {product_card("sw-2", "Bestseller", "Golden Hour Cotton", "Glass Organza", ["Pink","Blue","Golden","Green"], "1,650", img="images/golden-hour.jpg")}
        {product_card("sw-3", "Limited", "Ivory Thread Georgette", "Organza", ["Light Orange","Light Pink","Light Blue","White"], "1,650", img="images/ivory-thread.jpg")}
      </div>
    </div>
  </section>

  {STITCH_ROSE}

  <section>
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Why Aman Elite</span>
        <h2>Every Stitch, <span class="italic-accent">Considered</span></h2>
      </div>
      <div class="pillars reveal">
        <div class="pillar">
          <span class="num">Fabric</span>
          <h3>Handpicked Sourcing</h3>
          <p>Every bale is chosen by hand for drape, weight and colourfastness before it earns a place in the edit.</p>
        </div>
        <div class="pillar">
          <span class="num">Fit</span>
          <h3>Made to Stitch</h3>
          <p>Unstitched by design, take it to your tailor and shape a fit that's entirely yours.</p>
        </div>
        <div class="pillar">
          <span class="num">Service</span>
          <h3>Direct on WhatsApp</h3>
          <p>Real replies from a real person. Ask, customise and order without ever leaving the chat.</p>
        </div>
      </div>
    </div>
  </section>

  <section style="padding-top:0;">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">@aman.elite_luxe</span>
        <h2>From the &lsquo;Gram</h2>
        <p>Our latest drops and reels, straight from Instagram.</p>
      </div>
      <div class="insta-grid reveal">
        <div class="insta-tile"><span>&#9670;</span></div>
        <div class="insta-tile"><span>&#9670;</span></div>
        <div class="insta-tile"><span>&#9670;</span></div>
        <div class="insta-tile"><span>&#9670;</span></div>
        <div class="insta-tile"><span>&#9670;</span></div>
      </div>
      <div style="text-align:center;margin-top:36px;">
        <a href="{IG_LINK}" target="_blank" rel="noopener" class="btn btn-outline">Follow @aman.elite_luxe</a>
      </div>
    </div>
  </section>

  <div class="cta-band">
    <div class="container">
      <span class="eyebrow">Ready When You Are</span>
      <h2 class="reveal in">Your Next Suit Is<br/><span class="italic-accent">One Message Away</span></h2>
      <div class="hero-actions">
        <a href="{WA_LINK}" target="_blank" rel="noopener" class="btn btn-gold">Chat on WhatsApp</a>
        <a href="shop.html" class="btn btn-outline">Browse Collection</a>
      </div>
    </div>
  </div>
'''

ABOUT_BODY = f'''
  <header class="page-hero">
    <div class="container">
      <span class="eyebrow">Our Story</span>
      <h1>Designed for Every Woman</h1>
      <p class="lead">Aman Elite began on Instagram reels, one fabric drop at a time, and grew into a home for women who want unstitched suits that feel considered, not mass-made.</p>
    </div>
  </header>

  <section>
    <div class="container">
      <div class="split reveal">
        <div class="media" style="display:flex;align-items:flex-end;justify-content:center;background:linear-gradient(160deg, var(--surface-2), var(--bg-alt));">
          <img src="images/founder-about-malik.png" alt="Aman Malik, Founder of Aman Elite" style="width:auto;height:96%;object-fit:contain;" />
        </div>
        <div>
          <span class="eyebrow">The Beginning</span>
          <h2>From Reels to a Real Shelf</h2>
          <p>Aman Elite was founded by <strong style="color:var(--ivory);font-weight:500;">Aman Malik</strong>, who started sharing fabric finds on Instagram and Facebook &mdash; soon, requests were coming in faster than a DM could keep up with.</p>
          <p>What began as reels and ads became a proper collection: unstitched suits sourced fabric-first, so every set arrives ready for your tailor to shape into something that's yours alone.</p>
        </div>
      </div>
    </div>
  </section>

  {STITCH_GOLD}

  <section>
    <div class="container">
      <div class="split reverse reveal">
        <div>
          <span class="eyebrow">The Philosophy</span>
          <h2>Luxury You Can <span class="italic-accent">Stitch</span></h2>
          <p>We keep our suits unstitched on purpose. It means the fabric, the print and the fall are the stars, and the final fit is written by your tailor, for your body, your way.</p>
          <p>Every piece is checked for weave, weight and colour before it's added to the edit, nothing goes out that we wouldn't wear ourselves.</p>
        </div>
        <div class="media"><img src="images/about-fabric.jpg" alt="Aman Elite fabric detail" loading="lazy" /></div>
      </div>
    </div>
  </section>

  <section style="padding-top:0;">
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Good to Know</span>
        <h2>Our Delivery &amp; Order Promise</h2>
      </div>
      <div class="reveal" style="max-width:620px;margin:0 auto;">
        <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:40px;">
          <div style="border:1px solid var(--gold-dim);background:rgba(201,162,77,0.08);padding:18px 22px;text-align:center;">
            <span style="font-family:var(--sans);font-weight:600;font-size:18px;letter-spacing:0.03em;text-transform:uppercase;color:var(--gold-soft);">We Provide Cash on Delivery</span>
          </div>
          <div style="border:1px solid var(--rose);background:rgba(185,112,124,0.08);padding:18px 22px;text-align:center;">
            <span style="font-family:var(--sans);font-weight:600;font-size:18px;letter-spacing:0.03em;text-transform:uppercase;color:var(--rose-soft);">All Over India Delivery Available</span>
          </div>
        </div>
        <ol style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:18px;">
          <li style="display:flex;gap:16px;align-items:flex-start;border-bottom:1px solid var(--line);padding-bottom:18px;">
            <span style="font-family:var(--serif);font-style:italic;color:var(--gold);font-size:22px;min-width:30px;">01</span>
            <span style="color:var(--ivory);font-size:16px;padding-top:2px;">Free Shipping Charges</span>
          </li>
          <li style="display:flex;gap:16px;align-items:flex-start;border-bottom:1px solid var(--line);padding-bottom:18px;">
            <span style="font-family:var(--serif);font-style:italic;color:var(--gold);font-size:22px;min-width:30px;">02</span>
            <span style="color:var(--ivory);font-size:16px;padding-top:2px;">Free Delivery Charges</span>
          </li>
          <li style="display:flex;gap:16px;align-items:flex-start;border-bottom:1px solid var(--line);padding-bottom:18px;">
            <span style="font-family:var(--serif);font-style:italic;color:var(--gold);font-size:22px;min-width:30px;">03</span>
            <span style="color:var(--ivory);font-size:16px;padding-top:2px;">Free Cash on Delivery Charges</span>
          </li>
          <li style="display:flex;gap:16px;align-items:flex-start;border-bottom:1px solid var(--line);padding-bottom:18px;">
            <span style="font-family:var(--serif);font-style:italic;color:var(--gold);font-size:22px;min-width:30px;">04</span>
            <span style="color:var(--ivory);font-size:16px;padding-top:2px;">Parcel Delivered within 4-5 Working Days</span>
          </li>
          <li style="display:flex;gap:16px;align-items:flex-start;">
            <span style="font-family:var(--serif);font-style:italic;color:var(--gold);font-size:22px;min-width:30px;">05</span>
            <span style="color:var(--ivory);font-size:16px;padding-top:2px;">No Return &amp; Replace Policy</span>
          </li>
        </ol>
      </div>
    </div>
  </section>

  {STITCH_ROSE}

  <section style="padding-top:0;">
    <div class="container">
      <div class="pillars reveal">
        <div class="pillar">
          <span class="num">01</span>
          <h3>Sourced with Intent</h3>
          <p>Fabric is chosen for how it drapes and wears, not just how it photographs.</p>
        </div>
        <div class="pillar">
          <span class="num">02</span>
          <h3>Priced Honestly</h3>
          <p>Premium doesn't mean inflated, our margins stay fair on every set.</p>
        </div>
        <div class="pillar">
          <span class="num">03</span>
          <h3>Built on Trust</h3>
          <p>Every order is confirmed personally over WhatsApp, no bots, no guesswork.</p>
        </div>
      </div>
    </div>
  </section>

  <div class="cta-band">
    <div class="container">
      <h2 class="reveal in">Meet the Collection</h2>
      <div class="hero-actions">
        <a href="shop.html" class="btn btn-gold">Shop Now</a>
        <a href="{IG_LINK}" target="_blank" rel="noopener" class="btn btn-outline">See Reels</a>
      </div>
    </div>
  </div>
'''

def shop_grid():
    items = [
        ("sw-1", "New", "Rose Noir Suit", "Glass Organza", ["Red","White","Black","Yellow"], "1,750", "images/rose-noir.jpg"),
        ("sw-2", "Bestseller", "Golden Hour Cotton", "Glass Organza", ["Pink","Blue","Golden","Green"], "1,650", "images/golden-hour.jpg"),
        ("sw-3", "Limited", "Ivory Thread Georgette", "Organza", ["Light Orange","Light Pink","Light Blue","White"], "1,650", "images/ivory-thread.jpg"),
        ("sw-4", "New", "Maroon Bloom Set", "Maslin Fabric", "Single Colour", "1,550", "images/maroon-bloom.jpg"),
        ("sw-5", "Bestseller", "Indigo Handblock Suit", "Cotton", ["Yellow","Brown","Pink","Blue"], "1,550", "images/indigo-handblock.jpg"),
        ("sw-6", "Limited", "Midnight Embroidered", "Organza", "Single Colour", "1,550", "images/midnight-embroidered.jpg"),
        ("sw-4", "New", "Blush Bloom Suit", "Malcotton", ["Light Green","Light Blue","Light Pink","Light Purple"], "1,650", "images/blush-bloom.jpg"),
        ("sw-2", "Bestseller", "Sapphire Zari Suit", "Organza", "Single Colour", "1,650", "images/sapphire-zari.jpg"),
        ("sw-5", "New", "Marigold Print Suit", "Cotton", ["Pink","Yellow","Green","Blue"], "1,050", "images/marigold-print.jpg"),
        ("sw-3", "Limited", "Emerald Vine Suit", "Cotton", ["Orange","Blue","Purple","Green"], "1,550", "images/emerald-vine.jpg"),
        ("sw-3", "New", "Emerald Bloom Suit", "Bandhej Collection Simar Fabric", ["Red","Pink","Yellow","Green"], "1,750", "images/emerald-bloom.jpg"),
        ("sw-2", "Bestseller", "Sunflower Yellow Suit", "Malcotton", ["Yellow","Pink"], "1,550", "images/sunflower-yellow.jpg"),
        ("sw-5", "New", "Sky Blue Floral Suit", "Organza", ["Green","Blue","Light Brown","Pink"], "1,650", "images/sky-blue-floral.jpg"),
        ("sw-4", "Limited", "Blush Ivory Suit", "Cotton", ["Blue","Purple","Red"], "1,650", "images/blush-ivory.jpg"),
        ("sw-1", "New", "Orchid Bandhani Suit", "Cotton", ["Orange","Yellow","Pink"], "1,250", "images/orchid-bandhani.jpg"),
        ("sw-3", "Bestseller", "Lime Zest Suit", "Malcotton", ["Carrot","Yellow","Green","Purple"], "1,650", "images/lime-zest.jpg"),
        ("sw-6", "Limited", "Snow White Suit", "Organza", "Single Colour", "1,350", "images/snow-white.jpg"),
    ]
    cards = "\n".join(
        product_card(cls, badge, name, fabric, colours, price, img)
        for cls, badge, name, fabric, colours, price, img in items
    )
    return cards

def shop_gallery_strip():
    items = [
        ("sw-1", "images/gallery-teal.jpg", "Teal Embroidered Suit", "Malcotton", ["Purple","Blue","Yellow","Pink"], "1,650"),
        ("sw-2", "images/gallery-red-bandhani.jpg", "Red Bandhani Suit", "Bandhej Collection Simar Fabric", ["Red","Blue","Yellow","Pink"], "1,750"),
        ("sw-3", "images/gallery-orange-park.jpg", "Orange Festive Suit", "Simar Fabric", ["Green","Yellow","Pink","Orange"], "1,750"),
        ("sw-4", "images/gallery-lavender.jpg", "Lavender Embroidered Suit", "Malcotton", ["Pink","Green","Yellow","Purple"], "1,650"),
        ("sw-5", "images/gallery-pink-royal.jpg", "Pink Royal Suit", "Organza", ["Yellow","Cream"], "1,650"),
        ("sw-6", "images/gallery-white-teal.jpg", "White & Teal Suit", "Crunchy Fabric", ["Yellow","Rust","Green","Blue"], "1,250"),
        ("sw-1", "images/gallery-emerald-outdoor.jpg", "Emerald Vine Outdoor", "Cotton", ["Orange","Blue","Green","Purple"], "1,050"),
    ]
    return "\n".join(
        product_card(cls, "New", name, fabric, colours, price, img)
        for cls, img, name, fabric, colours, price in items
    )


SHOP_BODY = f'''
  <script>
    if (window.fbq) {{ fbq('track', 'ViewContent', {{ content_category: 'suits' }}); }}
  </script>
  <header class="page-hero">
    <div class="container">
      <span class="eyebrow">The Collection</span>
      <h1>Shop Unstitched Suits</h1>
      <p class="lead">Every set below is unstitched and sold as fabric only. Prices start at &#8377;1,050 per suit. Message us on WhatsApp with the design name to place an order or ask for more photos.</p>
    </div>
  </header>

  <div style="background:var(--bg-alt);border-bottom:1px solid var(--line);border-top:1px solid var(--line);padding:50px 0;">
    <div class="container">
      <div class="split reveal" style="align-items:center;">
        <div class="media" style="aspect-ratio:auto;display:flex;align-items:flex-end;justify-content:center;background:none;border:none;">
          <img src="images/founder-shop.png" alt="Aman Malik, Founder of Aman Elite" style="width:auto;max-height:420px;object-fit:contain;" />
        </div>
        <div>
          <p style="color:var(--muted);font-size:14.5px;line-height:1.7;margin:0;">
            <span style="color:var(--gold-soft);font-weight:600;">Aman Elite is a 100% online business.</span>
            Every suit is sold only through our website, WhatsApp and Instagram &mdash; we do not run a physical store, so all articles are online-exclusive. You can place your order directly on this website, or message us on WhatsApp or Instagram, whichever is easiest for you. Please note we currently follow a <span style="color:var(--rose-soft);">no return &amp; no replacement policy</span> on all orders.
          </p>
        </div>
      </div>
    </div>
  </div>

  <section>
    <div class="container">
      <div class="grid reveal">
        {shop_grid()}
      </div>
      <p class="form-note" style="text-align:center;margin-top:40px;">Prices are indicative &mdash; confirm exact rate and stock on WhatsApp before ordering.</p>
    </div>
  </section>

  {STITCH_GOLD}

  <section>
    <div class="container">
      <div class="split reveal">
        <div class="media"><img src="images/whatsinside-maroon.jpg" alt="What's inside an Aman Elite unstitched set" loading="lazy" /></div>
        <div>
          <span class="eyebrow">Good to Know</span>
          <h2>What's Inside an <span class="italic-accent">Unstitched Set</span></h2>
          <p>Every order arrives as fabric, not a finished garment. You get three unstitched pieces: the main body length, both sleeves and the bottom (salwar/pant) fabric &mdash; each cut and ready for your tailor.</p>
          <p>This is exactly why the price stays honest: you're paying for fabric and print quality, and choosing your own fit through your local tailor.</p>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Just In</span>
        <h2>More Suits From The Gallery</h2>
        <p>Freshly added designs from our lookbook &mdash; now with full fabric, colour and price details.</p>
      </div>
      <div class="grid">
        {shop_gallery_strip()}
      </div>
    </div>
  </section>

  <div class="cta-band">
    <div class="container">
      <span class="eyebrow">Can't Decide?</span>
      <h2 class="reveal in">Tell Us What You're<br/>Looking For</h2>
      <div class="hero-actions">
        <a href="{WA_LINK}" target="_blank" rel="noopener" class="btn btn-gold">Ask on WhatsApp</a>
      </div>
    </div>
  </div>
'''

def gallery_tile(cls, label, img):
    return f'''<div class="swatch {cls} reveal" style="aspect-ratio:1;">
          <img src="{img}" alt="{label}" loading="lazy" />
        </div>'''

GALLERY_BODY = f'''
  <header class="page-hero">
    <div class="container">
      <span class="eyebrow">Lookbook</span>
      <h1>The Gallery</h1>
      <p class="lead">A visual edit of drapes, prints and finishes, pulled from our reels and photoshoots.</p>
    </div>
  </header>

  <section>
    <div class="container">
      <div class="grid">
        {gallery_tile("sw-1", "Teal Embroidered Suit", "images/gallery-teal.jpg")}
        {gallery_tile("sw-2", "Red Bandhani Suit", "images/gallery-red-bandhani.jpg")}
        {gallery_tile("sw-3", "Orange Festive Suit", "images/gallery-orange-park.jpg")}
        {gallery_tile("sw-4", "Lavender Embroidered Suit", "images/gallery-lavender.jpg")}
        {gallery_tile("sw-5", "Pink Royal Suit", "images/gallery-pink-royal.jpg")}
        {gallery_tile("sw-6", "White &amp; Teal Suit", "images/gallery-white-teal.jpg")}
        {gallery_tile("sw-3", "Emerald Vine Outdoor", "images/gallery-emerald-outdoor.jpg")}
        {gallery_tile("sw-5", "Lavender Heavy Embroidery", "images/gallery-lavender-heavy.jpg")}
      </div>
    </div>
  </section>

  {STITCH_ROSE}

  <div class="cta-band">
    <div class="container">
      <span class="eyebrow">Follow Along</span>
      <h2 class="reveal in">New Drops Every Week<br/>on Instagram</h2>
      <div class="hero-actions">
        <a href="{IG_LINK}" target="_blank" rel="noopener" class="btn btn-gold">@aman.elite_luxe</a>
      </div>
    </div>
  </div>
'''

def testi_card(quote, who):
    return f'''<div class="testi reveal">
          <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p class="quote">&ldquo;{quote}&rdquo;</p>
          <div class="who">{who}</div>
        </div>'''

def review_shot(img, alt):
    return f'''<div class="review-shot reveal">
          <img src="{img}" alt="{alt}" loading="lazy" />
        </div>'''

TESTIMONIALS_BODY = f'''
  <header class="page-hero">
    <div class="container">
      <span class="eyebrow">Customer Love</span>
      <h1>What Women Are Saying</h1>
      <p class="lead">Real conversations from real customers, straight from our WhatsApp and Instagram DMs.</p>
    </div>
  </header>

  <section>
    <div class="container">
      <div class="review-grid">
        {review_shot("images/review-1.jpg", "Customer feedback screenshot 1")}
        {review_shot("images/review-3.jpg", "Customer feedback screenshot 3")}
        {review_shot("images/review-4.jpg", "Customer feedback screenshot 4")}
        {review_shot("images/review-5.jpg", "Customer feedback screenshot 5")}
        {review_shot("images/review-6.jpg", "Customer feedback screenshot 6")}
        {review_shot("images/review-7.jpg", "Customer feedback screenshot 7")}
        {review_shot("images/review-8.jpg", "Customer feedback screenshot 8")}
        {review_shot("images/review-9.jpg", "Customer feedback screenshot 9")}
        {review_shot("images/review-10.jpg", "Customer feedback screenshot 10")}
        {review_shot("images/review-11.jpg", "Customer feedback screenshot 11")}
        {review_shot("images/review-12.jpg", "Customer feedback screenshot 12")}
        {review_shot("images/review-13.jpg", "Customer feedback screenshot 13")}
        {review_shot("images/review-14.jpg", "Customer feedback screenshot 14")}
        {review_shot("images/review-16.jpg", "Customer feedback screenshot 16")}
      </div>

      <div class="reveal" style="max-width:700px;margin:56px auto 0;text-align:center;">
        <p style="font-size:15.5px;line-height:1.8;">Every one of our customers leaves us with good feedback &mdash; the fabric quality is consistently called out as better than expected, the colours match what's shown, and the finished suits are described as beautiful, elegant and comfortable to wear. Many of our buyers come back to order again, and quite a few have become repeat customers who trust us with every new drop. We're grateful for every kind word, and we work hard to keep that trust with every single order.</p>
      </div>
    </div>
  </section>

  <div class="cta-band">
    <div class="container">
      <h2 class="reveal in">Join Our Happy Customers</h2>
      <div class="hero-actions">
        <a href="shop.html" class="btn btn-gold">Shop the Collection</a>
      </div>
    </div>
  </div>
'''

CONTACT_BODY = f'''
  <header class="page-hero">
    <div class="container">
      <span class="eyebrow">Get in Touch</span>
      <h1>Let's Talk Fabric</h1>
      <p class="lead">Questions about a design, sizing or an order, reach us directly, no forms required if you'd rather just message.</p>
    </div>
  </header>

  <section>
    <div class="container">
      <div class="contact-grid">
        <div class="reveal">
          <div class="contact-card">
            <div class="contact-row">
              <div class="ic">&#9742;</div>
              <div>
                <div class="label">WhatsApp</div>
                <div class="value"><a href="{WA_LINK}" target="_blank" rel="noopener">+91 92054 17408</a></div>
              </div>
            </div>
            <div class="contact-row">
              <div class="ic">&#9993;</div>
              <div>
                <div class="label">Instagram</div>
                <div class="value"><a href="{IG_LINK}" target="_blank" rel="noopener">@aman.elite_luxe</a></div>
              </div>
            </div>
            <div class="contact-row">
              <div class="ic">&#9679;</div>
              <div>
                <div class="label">Founder</div>
                <div class="value">Aman Malik</div>
              </div>
            </div>
            <div class="contact-row">
              <div class="ic">&#9200;</div>
              <div>
                <div class="label">Response Time</div>
                <div class="value">Usually within a few hours</div>
              </div>
            </div>
          </div>
          <p class="form-note">Prefer to order directly? Tap the WhatsApp button anytime, it's the fastest way to reach us.</p>
        </div>

        <div class="reveal">
          <form id="orderForm">
            <div class="form-field">
              <label for="name">Your Name</label>
              <input id="name" name="name" type="text" required placeholder="Full name" />
            </div>
            <div class="form-field">
              <label for="phone">Phone Number</label>
              <input id="phone" name="phone" type="tel" required placeholder="10-digit mobile number" />
            </div>
            <div class="form-field">
              <label for="product">Which Design? (optional)</label>
              <input id="product" name="product" type="text" placeholder="e.g. Rose Noir Suit" />
            </div>
            <div class="form-field">
              <label for="message">Message</label>
              <textarea id="message" name="message" required placeholder="Tell us what you're looking for..."></textarea>
            </div>
            <button type="submit" class="btn btn-gold" style="width:100%;justify-content:center;">Send via WhatsApp</button>
            <p class="form-note">This opens WhatsApp with your message pre-filled, nothing is stored on this site.</p>
          </form>
        </div>
      </div>
    </div>
  </section>
'''

ORDER_BODY = f'''
  <header class="page-hero">
    <div class="container">
      <span class="eyebrow">Place Your Order</span>
      <h1>Fill the Details</h1>
      <p class="lead">Fill in your address and suit details below. When you tap "Send Order on WhatsApp", it opens WhatsApp with everything filled in &mdash; just hit send and your order reaches us instantly.</p>
    </div>
  </header>

  <section>
    <div class="container" style="max-width:640px;">
      <form id="fullOrderForm" class="reveal">
        <div class="contact-card" style="margin-bottom:0;">
          <div class="form-field">
            <label for="o_name">Name</label>
            <input id="o_name" name="o_name" type="text" required placeholder="Full name" />
          </div>
          <div class="form-field">
            <label for="o_contact">Contact</label>
            <input id="o_contact" name="o_contact" type="tel" required placeholder="10-digit mobile number" />
          </div>
          <div class="form-field">
            <label for="o_alt_contact">Alternate Contact (optional)</label>
            <input id="o_alt_contact" name="o_alt_contact" type="tel" placeholder="Alternate mobile number" />
          </div>
          <div class="form-field">
            <label for="o_state">State</label>
            <input id="o_state" name="o_state" type="text" required placeholder="State" />
          </div>
          <div class="form-field">
            <label for="o_city">City</label>
            <input id="o_city" name="o_city" type="text" required placeholder="City" />
          </div>
          <div class="form-field">
            <label for="o_house">House No.</label>
            <input id="o_house" name="o_house" type="text" required placeholder="House / Flat number" />
          </div>
          <div class="form-field">
            <label for="o_area">Area Name</label>
            <input id="o_area" name="o_area" type="text" required placeholder="Area / Street / Colony" />
          </div>
          <div class="form-field">
            <label for="o_landmark">Landmark (optional)</label>
            <input id="o_landmark" name="o_landmark" type="text" placeholder="Nearby landmark" />
          </div>
          <div class="form-field">
            <label for="o_pincode">Pincode</label>
            <input id="o_pincode" name="o_pincode" type="text" required placeholder="6-digit pincode" />
          </div>
          <div class="stitch gold" style="margin:26px 0;"><svg viewBox="0 0 1200 14" preserveAspectRatio="none"><path d="M0,7 L1200,7" stroke-width="2" stroke-dasharray="14 12"/></svg></div>
          <div class="form-field">
            <label for="o_suit">Suit Name</label>
            <input id="o_suit" name="o_suit" type="text" required placeholder="e.g. Rose Noir Suit" />
          </div>
          <div class="form-field">
            <label for="o_fabric">Fabric</label>
            <input id="o_fabric" name="o_fabric" type="text" required placeholder="e.g. Georgette, Cotton" />
          </div>
          <div class="form-field">
            <label for="o_colour">Colour</label>
            <input id="o_colour" name="o_colour" type="text" required placeholder="e.g. Maroon" />
          </div>
        </div>
        <button type="submit" class="btn btn-gold" style="width:100%;justify-content:center;margin-top:24px;">Send Order on WhatsApp</button>
        <p class="form-note" style="text-align:center;">Cash on Delivery available. Nothing is charged here &mdash; this only sends your order details to us on WhatsApp for confirmation.</p>
      </form>
    </div>
  </section>
'''

pages = {
    "index.html": ("Home", "Aman Elite, premium ladies unstitched suits. Designed for every woman, luxury you can stitch.", INDEX_BODY),
    "about.html": ("About", "The story of Aman Elite, founded by Aman Malik, unstitched suits sourced fabric-first.", ABOUT_BODY),
    "shop.html": ("Shop", "Shop premium unstitched ladies suits from Aman Elite. Order directly on WhatsApp.", SHOP_BODY),
    "gallery.html": ("Gallery", "Lookbook and gallery of Aman Elite unstitched suit collections.", GALLERY_BODY),
    "testimonials.html": ("Reviews", "Read what customers say about Aman Elite unstitched suits.", TESTIMONIALS_BODY),
    "contact.html": ("Contact", "Contact Aman Elite on WhatsApp or Instagram to order unstitched suits.", CONTACT_BODY),
    # NOTE: order.html, admin.html and track.html are now hand-written standalone
    # files (with Supabase + Razorpay integration) and are NOT generated here.
}

for fname, (title, desc, body) in pages.items():
    html = wrap(title, desc, fname, body)
    with open(fname, "w", encoding="utf-8") as f:
        f.write(html)

print("Generated:", ", ".join(pages.keys()))
