
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  ChefHat,
  Trophy,
  MapPin,
  CalendarDays,
  Flame,
  Menu,
  X,
  Utensils,
  Star,
  CookingPot,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./App.css";
import competitionTeam from "./assets/competition-team.jpg";
import competitionJudging from "./assets/competition-judging.jpg";
import galleryImage1 from "./assets/g1.png";
import galleryImage2 from "./assets/g2.png";
import galleryImage3 from "./assets/g3.png";
import galleryImage4 from "./assets/g4.png";
import galleryImage5 from "./assets/g5.png";
import foodGalleryPhoto from "./assets/gallery/food-gallery.jpg";
import cookingMomentsPhoto from "./assets/gallery/cooking-moments.jpg";
import behindScenesPhoto from "./assets/gallery/behind-the-scenes.jpg";
import districtHighlightsPhoto from "./assets/gallery/district-highlights.jpg";

const galleryImages = [
  { src: galleryImage1, alt: "Participants cooking together at a culinary competition", title: "Cooking with passion" },
  { src: galleryImage2, alt: "Traditional Tamil Nadu feast served on a banana leaf", title: "A feast of Tamil flavours" },
  { src: galleryImage3, alt: "Home cooks preparing dishes at a competition", title: "Celebrating every cook" },
  { src: galleryImage4, alt: "Contestants sharing a cooking moment with a chef", title: "Moments on the grand stage" },
  { src: galleryImage5, alt: "A joyful moment from a cooking competition", title: "Memories made together" },
];

const categories = [
  {
    number: "01",
    title: "Traditional Heritage Cooking",
    tamil: "பாரம்பரிய நாட்டு சமையல்",
    description:
      "Celebrate the timeless recipes of Tamil Nadu — from மண்பானை சமையல் and village-style dishes to secret family recipes passed down through generations.",
    icon: "🍲",
  },
  {
    number: "02",
    title: "Chettinad & Regional Delicacies",
    tamil: "செட்டிநாடு மற்றும் வட்டார உணவுகள்",
    description:
      "Bring the bold flavours of செட்டிநாடு மசாலா, Kongu cuisine and authentic regional specialties to the competition stage.",
    icon: "🌶️",
  },
  {
    number: "03",
    title: "Grand Feast & Biryani",
    tamil: "விருந்து மற்றும் பிரியாணி",
    description:
      "Showcase your signature பிரியாணி, traditional விருந்து and festive dishes with creativity, taste and beautiful presentation.",
    icon: "🍛",
  },
  {
    number: "04",
    title: "Millets, Wellness & Sweets",
    tamil: "சிறுதானியங்கள் மற்றும் பாரம்பரிய பலகாரங்கள்",
    description:
      "Celebrate healthy cooking with கம்பு, கேழ்வரகு, தினை and traditional sweets such as அதிரசம் and பணியாரம்.",
    icon: "🥗",
  },
];

const stages = [
  {
    number: "01",
    title: "Digital Registration",
    tamil: "இணையதளப் பதிவு",
    description:
      "Register online and share your details, district and signature dish.",
  },
  {
    number: "02",
    title: "District Review",
    tamil: "மாவட்ட அளவிலான சரிபார்ப்பு",
    description:
      "Registration details are reviewed by the competition team.",
  },
  {
    number: "03",
    title: "Live Cooking",
    tamil: "நேரடி சமையல் போட்டி",
    description:
      "Prepare your special dish and showcase your சமையல் திறமை before the judges.",
  },
  {
    number: "04",
    title: "District Finals",
    tamil: "மாவட்ட இறுதிச்சுற்று",
    description:
      "Selected contestants compete to represent their district.",
  },
  {
    number: "05",
    title: "Grand Finale",
    tamil: "மாபெரும் இறுதிப்போட்டி",
    description:
      "District winners come together for the ultimate culinary championship.",
  },
];

const districts = [
  "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore",
  "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kancheepuram",
  "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam",
  "Kanniyakumari", "Namakkal", "Perambalur", "Pudukkottai", "Ramanathapuram",
  "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur",
  "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur",
  "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore",
  "Viluppuram", "Virudhunagar", "The Nilgiris",
];

const districtFoods = {
  Ariyalur: "Cashew & thinai pongal",
  Chengalpattu: "Seafood & kothu parotta",
  Chennai: "Vada curry, idli & dosa",
  Coimbatore: "Arisi paruppu sadam",
  Cuddalore: "Panruti cashews & fish curry",
  Dharmapuri: "Millet dishes & tamarind rice",
  Dindigul: "Dindigul biryani",
  Erode: "Erode turmeric & mutton curry",
  Kallakurichi: "Rice dishes & vazhaipoo vadai",
  Kancheepuram: "Kanchipuram idli, adai & avial",
  Kanniyakumari: "Nendran chips & fish curry",
  Karur: "Moringa leaves & murukku",
  Krishnagiri: "Mangoes & puttu",
  Madurai: "Jigarthanda & kari dosa",
  Mayiladuthurai: "Delta fish dishes & elai sapadu",
  Nagapattinam: "Meen kuzhambu",
  Namakkal: "Pallipalayam chicken & egg dishes",
  "The Nilgiris": "Ooty varkey & chocolate fudge",
  Perambalur: "Shallots (chinna vengayam)",
  Pudukkottai: "Muttai maas",
  Ramanathapuram: "Meen kuzhambu & crab fry",
  Ranipet: "Arcot biryani & sweet poli",
  Salem: "Salem sago & mango varieties",
  Sivaganga: "Chettinad chicken & kuzhi paniyaram",
  Tenkasi: "Border parotta",
  Thanjavur: "Tavana adai & Thalai Atti Vaal Kari",
  Theni: "Bananas & mutton chukka",
  Thoothukudi: "Macaroons & Kovilpatti kadalai mittai",
  Tiruchirappalli: "Puliyodarai & Manapparai murukku",
  Tirunelveli: "Tirunelveli halwa",
  Tirupathur: "Ambur biryani",
  Tiruppur: "Kongu nattu kozhi",
  Tiruvallur: "Pongal & idli",
  Tiruvannamalai: "Temple prasadam & elladai",
  Tiruvarur: "Sakkarai pongal & dumroot",
  Vellore: "Arcot Makkan peda",
  Viluppuram: "Peanut dishes & idiyappam",
  Virudhunagar: "Ennai parotta & Aruppukottai sevu",
};

const districtFoodPhotos = import.meta.glob("./assets/district-foods/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showRegisterPrompt, setShowRegisterPrompt] = useState(false);
  const [activeGalleryImage, setActiveGalleryImage] = useState(0);
  const normalizedPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const isRegisterPage = normalizedPath === "/register";
  const requestedPage = normalizedPath.split("/").filter(Boolean)[0] || "home";
  const validPages = ["home", "about", "competition", "journey", "districts", "gallery", "contact"];
  const currentPage = validPages.includes(requestedPage) ? requestedPage : "home";

  const playWelcome = useCallback(() => {
    if (!("speechSynthesis" in window)) return;

    const speech = window.speechSynthesis;
    let started = false;
    let voiceTimer;
    const startSpeaking = () => {
      if (started) return;
      started = true;
      window.clearTimeout(voiceTimer);
      speech.removeEventListener("voiceschanged", startSpeaking);
      speech.cancel();

      const voices = speech.getVoices();
      const englishVoice = voices.find((voice) => voice.lang.toLowerCase() === "en-in")
        || voices.find((voice) => voice.lang.toLowerCase().startsWith("en"));
      const utterance = new SpeechSynthesisUtterance("Welcome to Thezar Cooking Competition.");
      utterance.lang = "en-IN";
      utterance.rate = 0.72;
      utterance.pitch = 1;
      utterance.volume = 1;
      if (englishVoice) utterance.voice = englishVoice;
      speech.speak(utterance);
    };

    if (speech.getVoices().length) {
      startSpeaking();
    } else {
      speech.addEventListener("voiceschanged", startSpeaking, { once: true });
      voiceTimer = window.setTimeout(startSpeaking, 1800);
    }
  }, []);

  useEffect(() => {
    if (isRegisterPage || !("speechSynthesis" in window)) return undefined;
    const timer = window.setTimeout(playWelcome, 850);
    return () => window.clearTimeout(timer);
  }, [isRegisterPage, playWelcome]);

  useEffect(() => {
    if (isRegisterPage) return undefined;
    const timer = window.setTimeout(() => setShowRegisterPrompt(true), 5000);
    return () => window.clearTimeout(timer);
  }, [isRegisterPage]);

  useEffect(() => {
    if (isRegisterPage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

    document.querySelectorAll("main > section:not(.hero), .section-heading, .track-card, .stage, .heritage-item, .prize-card")
      .forEach((element) => {
        element.classList.add("scroll-reveal");
        observer.observe(element);
      });

    return () => observer.disconnect();
  }, [isRegisterPage]);

  const closeMenu = () => setMenuOpen(false);
  if (isRegisterPage) {
    return (
      <main className="registration-page">
        <a href="/" className="registration-back"><ArrowRight size={16} /> Back to THEZAR</a>
        <section className="registration-form-card">
          <a href="/" className="logo registration-logo">
            <span className="logo-icon"><ChefHat size={28} /></span>
            <span>THEZAR<span className="logo-dot">.</span></span>
          </a>
          <p className="section-tag">THEZAR 2026 • DISTRICT REGISTRATION</p>
          <h1>Choose Your <span>District</span></h1>
          <p className="registration-intro">Select your district to register for the THEZAR Tamil Nadu Culinary Championship.</p>
          <div className="district-register-grid" aria-label="Register by district">
            {districts.map((district) => {
              const food = districtFoods[district];
              const photo = districtFoodPhotos[`./assets/district-foods/${district.toLowerCase().replaceAll(" ", "-")}.jpg`];
              return (
              <article
                className={`district-register-card has-photo${district === "Tirunelveli" ? " is-featured" : ""}`}
                key={district}
              >
                <img className="district-food-image" src={photo} alt={`${food}, a famous food from ${district}`} loading="lazy" />
                <div className="district-register-details">
                  <div>
                    <h4>{district}</h4>
                    <p>{food}</p>
                  </div>
                  <a
                    className="district-register-button"
                    href={`mailto:thezarevents@gmail.com?subject=${encodeURIComponent(`THEZAR 2026 Registration - ${district}`)}`}
                    aria-label={`Register for ${district} district`}
                  >
                    Register Now <ArrowRight size={15} />
                  </a>
                </div>
              </article>
              );
            })}
          </div>
        </section>
      </main>
    );
  }

  return (
    <div className={`website page-${currentPage}`}>

      {/* NAVBAR */}
      <header className="navbar">
        <a href="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon">
            <ChefHat size={28} />
          </span>
          <span>THEZAR<span className="logo-dot">.</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="/" onClick={closeMenu}>Home</a>
          <a href="/about" onClick={closeMenu}>About</a>
          <a href="/competition" onClick={closeMenu}>Competition</a>
          <a href="/journey" onClick={closeMenu}>Journey</a>
          <a href="/districts" onClick={closeMenu}>Districts</a>
          <a href="/gallery" onClick={closeMenu}>Gallery</a>
          <a href="/contact" onClick={closeMenu}>Contact</a>
          <a href="/register" className="nav-register" onClick={closeMenu}>
            Register <ArrowRight size={16} />
          </a>
        </nav>
      </header>

      <section className="competition-ticker" aria-label="Competition updates">
        <span className="ticker-label">COMPETITION UPDATES</span>
        <div className="ticker-window">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <div className="ticker-group" key={copy} aria-hidden={copy === 1}>
                <span>THEZAR Tamil Nadu Culinary Championship 2026</span>
                <span className="ticker-new">LIVE</span>
                <span>Registrations are open across 38 districts</span>
                <span className="ticker-new">JOIN NOW</span>
                <span>Showcase your signature dish on the grand stage</span>
                <span className="ticker-new">THEZAR 2026</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main>

        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <p className="hero-tamil-title">
              {"\u0baa\u0bbe\u0bb0\u0bae\u0bcd\u0baa\u0bb0\u0bbf\u0baf \u0b9a\u0bae\u0bc8\u0baf\u0bb2\u0bcd \u0ba4\u0bbf\u0bb0\u0bc1\u0bb5\u0bbf\u0bb4\u0bbe"}
            </p>

            <h1>
              THE ROYAL TASTE
              <br />
              <span>OF TAMIL NADU</span>
            </h1>

            <p className="hero-description">
              Discovering Tamil Nadu's finest home cooks and culinary
              talents across 38 districts. From the traditional அடுப்படி
              சமையல் to extraordinary culinary creations, THEZAR brings
              every flavour to one grand stage.
            </p>

            <div className="hero-buttons">
              <a href="#register" className="button button-gold">
                Register for the Competition
                <ArrowRight size={18} />
              </a>

              <a href="#about" className="button button-outline">
                Explore THEZAR
              </a>
            </div>
          </div>


        </section>

        {/* ABOUT */}
        <section className="about section" id="about">
          <div className="about-image">
            <img
              src={competitionTeam}
              alt="Chefs presenting dishes at a cooking competition"
            />
            <div className="image-caption">
              <CookingPot size={24} />
              <span>THE ART OF பாரம்பரிய சமையல்</span>
            </div>
          </div>

          <div className="about-content">
            <p className="section-tag">
              CULINARY MISSION • பாரம்பரிய சுவை
            </p>

            <h2>
              Bringing Tamil Nadu's Timeless
              <span> Culinary Heritage</span> to the World Stage
            </h2>

            <p>
              Tamil Nadu's culinary heritage is filled with unique flavours,
              regional ingredients and recipes treasured for generations.
              From the aromatic spices of செட்டிநாடு to the traditional
              dishes of நெல்லை, every region has a story to share.
            </p>

            <p>
              THEZAR brings passionate home cooks, traditional recipe
              creators and talented cooking enthusiasts onto one exciting
              platform. It is a celebration of நம் மண்ணின் மணம்,
              உணவின் சுவை and the creativity of every contestant.
            </p>

            <a href="#tracks" className="text-link">
              Discover the Competition <ArrowRight size={17} />
            </a>
          </div>
        </section>

        {/* COMPETITION TRACKS */}
        <section className="tracks section" id="tracks">
          <div className="section-heading">
            <div>
              <p className="section-tag">
                CULINARY TRACKS • அறுசுவை பிரிவுகள்
              </p>

              <h2>
                Official Competition
                <span> Tracks</span>
              </h2>
            </div>

            <p className="heading-description">
              Four exciting culinary tracks celebrating authentic recipes,
              regional specialities, traditional cooking and creative
              presentation. ஒவ்வொரு சுவைக்கும் ஒரு மேடை!
            </p>
          </div>

          <div className="track-grid">
            {categories.map((item) => (
              <article className="track-card" key={item.number}>
                <div className="track-top">
                  <span className="track-number">{item.number}</span>
                  <span className="track-emoji">{item.icon}</span>
                </div>

                <h3>{item.title}</h3>
                <h4>{item.tamil}</h4>

                <p>{item.description}</p>

                <a href="#register" aria-label={`Register for ${item.title}`}>
                  Explore Track <ArrowRight size={17} />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="journey section" id="journey">
          <div className="journey-heading">
            <p className="section-tag">
              PATH TO THE CHAMPIONSHIP • வெற்றிப் பயணம்
            </p>

            <h2>
              How the Competition
              <span> Works</span>
            </h2>

            <p>
              From your local district to the grand stage — உங்கள் சமையல்
              பயணத்தின் ஐந்து முக்கிய நிலைகள்.
            </p>
          </div>

          <div className="timeline">
            {stages.map((stage) => (
              <article className="stage" key={stage.number}>
                <div className="stage-number">{stage.number}</div>
                <h3>{stage.title}</h3>
                <h4>{stage.tamil}</h4>
                <p>{stage.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* DISTRICTS */}
        <section className="districts section" id="districts">
          <div className="district-content">
            <p className="section-tag">
              STATEWIDE FOOTPRINT • தமிழகம் முழுவதும்
            </p>

            <h2>
              All 38 Districts
              <span> of Tamil Nadu</span>
            </h2>

            <h3>ஒவ்வொரு மாவட்டத்திலும் ஒரு சமையல் திறமை!</h3>

            <p>
              From the southern kitchens of திருநெல்வேலி to the vibrant
              food culture of சென்னை, THEZAR aims to bring talented
              contestants from every district into the spotlight.
            </p>

            <p>
              Local flavours, regional recipes and extraordinary cooking
              talents — one statewide celebration of நம் தமிழ் உணவு மரபு.
            </p>

            <div className="district-stat">
              <MapPin size={30} />
              <div>
                <strong>38</strong>
                <span>Districts • மாவட்டங்கள்</span>
              </div>
            </div>
          </div>

          <div className="district-image">
            <img
              src={competitionJudging}
              alt="Contestants preparing dishes for competition judges"
            />
            <div className="district-image-caption">
              <span>REGIONAL PRIDE • வட்டார சுவைகள்</span>
            </div>
          </div>
        </section>

        {/* CULINARY HERITAGE */}
        <section className="heritage section">
          <div className="heritage-heading">
            <p className="section-tag">
              TASTE THE HERITAGE • நம் மண்ணின் மணம்
            </p>

            <h2>
              Every Region Has a
              <span> Signature Flavour</span>
            </h2>

            <p>
              A celebration of the dishes, ingredients and food traditions
              that make Tamil Nadu special.
            </p>
          </div>

          <div className="heritage-grid">
            <div className="heritage-item">
              <span>01</span>
              <h3>Tirunelveli</h3>
              <p>அல்வா • சொதி</p>
            </div>

            <div className="heritage-item">
              <span>02</span>
              <h3>Madurai</h3>
              <p>கறி தோசை • ஜிகர்தண்டா</p>
            </div>

            <div className="heritage-item">
              <span>03</span>
              <h3>Chettinad</h3>
              <p>மசாலா • பாரம்பரிய குழம்பு</p>
            </div>

            <div className="heritage-item">
              <span>04</span>
              <h3>Dindigul</h3>
              <p>திண்டுக்கல் பிரியாணி</p>
            </div>
          </div>
        </section>

        {/* PRIZE */}
        <section className="prize section">
          <div className="prize-card">
            <div className="prize-content">
              <p className="section-tag">
                THE GRAND FINALE • மாபெரும் இறுதிப்போட்டி
              </p>

              <h2>
                Cook with Passion.
                <span> Win with Pride.</span>
              </h2>

              <h3>உங்கள் திறமைக்கு ஒரு மாபெரும் மேடை!</h3>

              <p>
                Bring your signature recipes, showcase your cooking
                creativity and take your place on the THEZAR championship
                stage. உங்கள் சமையல் திறமையே உங்கள் அடையாளம்!
              </p>

              <div className="prize-places" aria-label="Competition prizes">
                <div className="prize-place prize-first">
                  <span>1st Prize</span>
                  <strong>₹1,00,000</strong>
                </div>
                <div className="prize-place">
                  <span>2nd Prize</span>
                  <strong>₹50,000</strong>
                </div>
                <div className="prize-place">
                  <span>3rd Prize</span>
                  <strong>₹25,000</strong>
                </div>
              </div>
              <a href="#register" className="button button-gold">
                Join the Journey <ArrowRight size={18} />
              </a>
            </div>

            <div className="prize-icon">
              <Trophy size={105} strokeWidth={1} />
              <Star size={28} className="prize-star" />
            </div>
          </div>
        </section>

        {/* THEZAR MOMENTS GALLERY */}
        <section className="gallery-section section" id="gallery">
          <div className="gallery-heading">
            <p className="section-tag">THEZAR MOMENTS • தேஸாரின் திருவிழா தருணங்கள்</p>
            <h2>Every Dish Has a Story,<br /><span>Every Moment Has a Memory!</span></h2>
            <p>Celebrate the flavours, creativity and traditions of Tamil Nadu through Thezar. Explore the beautiful moments of our cooking competitions, talented participants, traditional recipes and district-level celebrations.</p>
          </div>

          <div className="gallery-carousel" aria-label="Thezar moments photo gallery">
            <img
              key={galleryImages[activeGalleryImage].src}
              className="gallery-slide-image"
              src={galleryImages[activeGalleryImage].src}
              alt={galleryImages[activeGalleryImage].alt}
            />
            <div className="gallery-slide-shade" />
            <div className="gallery-slide-caption">
              <span>THEZAR • TAMIL NADU</span>
              <h3>{galleryImages[activeGalleryImage].title}</h3>
              <p>Taste the tradition. Celebrate the talent. Create memories.</p>
            </div>
            <button
              className="gallery-arrow gallery-arrow-left"
              type="button"
              aria-label="Previous gallery photo"
              onClick={() => setActiveGalleryImage((activeGalleryImage + galleryImages.length - 1) % galleryImages.length)}
            ><ChevronLeft size={30} /></button>
            <button
              className="gallery-arrow gallery-arrow-right"
              type="button"
              aria-label="Next gallery photo"
              onClick={() => setActiveGalleryImage((activeGalleryImage + 1) % galleryImages.length)}
            ><ChevronRight size={30} /></button>
            <div className="gallery-dots" aria-label="Choose a gallery photo">
              {galleryImages.map((photo, index) => (
                <button
                  key={photo.src}
                  className={index === activeGalleryImage ? "gallery-dot active" : "gallery-dot"}
                  type="button"
                  aria-label={`Show photo ${index + 1}`}
                  aria-current={index === activeGalleryImage ? "true" : undefined}
                  onClick={() => setActiveGalleryImage(index)}
                />
              ))}
            </div>
          </div>

          <div className="gallery-details" id="gallery-categories">
            <div className="gallery-details-heading">
              <p className="section-tag">OUR GALLERY CATEGORIES</p>
              <h3>Choose a gallery to explore</h3>
            </div>
            <div className="gallery-category-grid">
              <details className="gallery-category-card"><summary><span>🍲</span><h4>Food Gallery <small>உணவுத் திருவிழா</small></h4><ChevronDown size={18} /></summary><img className="gallery-category-image" src={foodGalleryPhoto} alt="Traditional Tamil food served on a banana leaf" /><p>Explore delicious traditional dishes, regional specialities and unique culinary creations from across Tamil Nadu.</p></details>
              <details className="gallery-category-card"><summary><span>🎥</span><h4>Cooking Moments <small>சமையல் தருணங்கள்</small></h4><ChevronDown size={18} /></summary><img className="gallery-category-image" src={cookingMomentsPhoto} alt="A contestant plating a dish during a cooking competition" /><p>Watch the passion, creativity and cooking skills of participants as they showcase their culinary talents.</p></details>
              <details className="gallery-category-card"><summary><span>📸</span><h4>Behind the Scenes <small>போட்டியின் பின்னணிக் காட்சிகள்</small></h4><ChevronDown size={18} /></summary><img className="gallery-category-image" src={behindScenesPhoto} alt="Cooks preparing dishes together behind the scenes" /><p>Discover the excitement, preparations, teamwork and unforgettable moments behind every competition.</p></details>
              <details className="gallery-category-card"><summary><span>🏆</span><h4>District Highlights <small>மாவட்ட விழாக்கள்</small></h4><ChevronDown size={18} /></summary><img className="gallery-category-image" src={districtHighlightsPhoto} alt="Participants celebrating at a district event" /><p>Celebrate district-level competitions, talented participants, special performances and winning moments.</p></details>
            </div>
            <div className="gallery-cta">
              <a className="button button-gold" href="/gallery">Explore Gallery <ArrowRight size={18} /></a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq section" id="faq">
          <div className="faq-inner">
            <div className="faq-heading">
              <p className="section-tag">GOOD TO KNOW • FAQ</p>
              <h2>Frequently Asked <span>Questions</span></h2>
              <p>Quick answers about taking part in THEZAR.</p>
            </div>
            <div className="faq-list">
              <details className="faq-item">
                <summary>Who can register for the competition?<ChevronDown size={19} /></summary>
                <p>Home cooks and cooking enthusiasts from across Tamil Nadu can register through their district.</p>
              </details>
              <details className="faq-item">
                <summary>How do I choose my district?<ChevronDown size={19} /></summary>
                <p>Open the registration page and select your district using its Register Now button.</p>
              </details>
              <details className="faq-item">
                <summary>Can I present a traditional or original recipe?<ChevronDown size={19} /></summary>
                <p>Yes. You can showcase a traditional family recipe or an original dish that reflects your cooking.</p>
              </details>
              <details className="faq-item">
                <summary>When will competition details be announced?<ChevronDown size={19} /></summary>
                <p>Updates about the competition stages and schedule will be shared by the THEZAR team.</p>
              </details>
            </div>
          </div>
        </section>

        {/* REGISTRATION */}
        <section className="register-section section" id="register">
          <div className="register-content">
            <p className="section-tag">
              YOUR STAGE IS WAITING • உங்கள் மேடை காத்திருக்கிறது
            </p>

            <h2>
              Ready to Show the World
              <span> Your Flavour?</span>
            </h2>

            <h3>உங்கள் சமையல் திறமையை வெளிப்படுத்தத் தயாரா?</h3>

            <p>
              Whether it is a family recipe or your own signature creation,
              bring your passion to THEZAR. உங்கள் சமையல் கதை இங்கே தொடங்கட்டும்!
            </p>

            <a href="/register" className="button button-dark">
              Register Now <ArrowRight size={18} />
            </a>

            <span className="register-note">
              <CalendarDays size={15} />
              Official registration details will be announced soon.
            </span>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-icon">
                <ChefHat size={26} />
              </span>
              <span>THEZAR<span className="logo-dot">.</span></span>
            </a>

            <p>
              Celebrating Tamil Nadu's culinary heritage, traditional
              recipes and extraordinary cooking talents.
            </p>

            <p className="footer-tamil">
              நம் மண்ணின் மணம், பாரம்பரியத்தின் சுவை,
              சமையல் திறமைகளின் கொண்டாட்டம்!
            </p>
          </div>

          <div className="footer-column">
            <h4>Explore • தெரிந்துகொள்ள</h4>
            <a href="#about">About THEZAR</a>
            <a href="#tracks">Competition Tracks</a>
            <a href="#journey">Competition Journey</a>
            <a href="#districts">38 Districts</a>
          </div>

          <div className="footer-column">
            <h4>Connect • தொடர்புக்கு</h4>
            <a href="mailto:thezarevents@gmail.com">Email Us</a>
            <a href="#register">Registration</a>
            <a href="#home">Back to Home</a>
          </div>
        </div>

        <div className="footer-food-line">
          நெல்லை அல்வா • மதுரை கறி தோசை • செட்டிநாடு மசாலா •
          திண்டுக்கல் பிரியாணி • கொங்கு நாட்டு உணவுகள்
        </div>

        <div className="footer-bottom">
          <span>© 2026 THEZAR. All rights reserved.</span>
          <span>தமிழ்நாட்டின் சுவையை உலகிற்கு கொண்டு செல்வோம்!</span>
        </div>
      </footer>

      {showRegisterPrompt && (
        <aside className="register-prompt" aria-label="Competition registration reminder">
          <button
            className="register-prompt-close"
            type="button"
            onClick={() => setShowRegisterPrompt(false)}
            aria-label="Close registration reminder"
          >
            <X size={17} />
          </button>
          <span className="register-prompt-tag">THEZAR 2026 • 38 DISTRICTS</span>
          <h2>Your cooking deserves a grand stage.</h2>
          <p>Choose your district and register for the competition.</p>
          <a className="register-prompt-link" href="/register">
            Register Now <ArrowRight size={16} />
          </a>
        </aside>
      )}
    </div>
  );
}

export default App;
