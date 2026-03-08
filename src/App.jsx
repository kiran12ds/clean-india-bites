import React, { useEffect, useState } from "react";

const COLORS = {
  bg: "#f5f3ee",
  card: "#fffdf9",
  border: "#e4d6c7",
  text: "#2d2a26",
  muted: "#6c6258",
  accent: "#b64b2a",
  accent2: "#1a6d73",
  soft: "#f3e4d7",
  deep: "#1c1a17",
};

export default function App() {
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState("");
  const [captionIndex, setCaptionIndex] = useState(0);

  const brand = {
    name: "Clean Indian Bites",
    tagline:
      "South Indian-first recipes - minimal oil, no seed oils (by default), real-life simplicity.",
    freePdf: "/books/clean-indian-bites-15-free-recipes.pdf",
    disclaimer:
      "Educational content only. Not medical advice. Nutrition needs vary. For baby feeding readiness/allergies, consult your pediatrician.",
    oilNote:
      "Cooking style: almost oil-less. Default: no seed oils (soybean, canola, corn, sunflower). When needed we use ghee, coconut oil, or olive oil.",
  };

  const captions = [
    "When you crave biryani but your brain says: calories - download my 15 free clean recipes.",
    "Want comfort food without the food-coma? Try these minimal-oil South Indian recipes.",
    "Seed-oil free + almost oil-less Indian meals that still taste like home.",
    "Busy mom/dad meals: 20 minutes, simple ingredients, clean cooking vibes.",
  ];

  const recipes = [
    {
      title: "Minimal-Oil Chicken Biryani",
      time: "45 min",
      tags: ["Basmati only", "Family meal", "Weekend prep"],
      note: "Classic biryani flavors with basmati rice and a light hand on oil.",
      ingredients: [
        "Basmati rice",
        "Chicken thighs or breast",
        "Onion, tomato, ginger, garlic",
        "Mint, cilantro, whole spices",
        "Yogurt + lemon (or coconut yogurt)",
      ],
      cleanWhy:
        "Uses a small ghee tempering + yogurt marinade instead of heavy oil.",
    },
    {
      title: "Rice + Quinoa Comfort Bowl",
      time: "20 min",
      tags: ["Staple rice eaters", "Fiber boost", "Meal prep"],
      note: "A 50/50 rice + quinoa base that feels like rice but eats lighter.",
      ingredients: [
        "Basmati rice + quinoa",
        "Cumin + curry leaves",
        "Lemon zest + cilantro",
        "Steamed veggies",
        "Ghee or coconut oil (1 tsp)",
      ],
      cleanWhy:
        "Quinoa increases protein and fiber while keeping the familiar rice texture.",
    },
    {
      title: "Tofu Chutney",
      time: "10 min",
      tags: ["No cook", "Protein boost", "Dosa ready"],
      note: "Creamy tofu blended with coconut, green chilies, and curry leaves.",
      ingredients: [
        "Extra-firm tofu",
        "Fresh or frozen coconut",
        "Green chilies + ginger",
        "Curry leaves + cilantro",
        "Salt + lemon",
      ],
      cleanWhy:
        "No cooking needed; tofu replaces heavy coconut-only chutney for extra protein.",
    },
    {
      title: "Paneer Curry with Pumpkin-Seed Gravy",
      time: "30 min",
      tags: ["No cashews", "Creamy", "Dinner"],
      note: "Rich, silky gravy using pumpkin seeds instead of cashews.",
      ingredients: [
        "Paneer cubes",
        "Pumpkin seeds (soaked)",
        "Onion + tomato + garlic",
        "Kashmiri chili + coriander",
        "Ghee or olive oil (1 tsp)",
      ],
      cleanWhy:
        "Pumpkin seeds give body without heavy nuts; minimal oil keeps it light.",
    },
    {
      title: "Ragi Hot Chocolate",
      time: "8 min",
      tags: ["Warm drink", "Kid friendly", "Iron rich"],
      note: "Cozy cocoa with ragi for a nourishing evening drink.",
      ingredients: [
        "Ragi flour",
        "Milk or nut milk",
        "Cocoa powder",
        "Jaggery or maple syrup",
        "Cardamom",
      ],
      cleanWhy:
        "Ragi adds minerals and fiber; sweetened gently without heavy additives.",
    },
    {
      title: "Ragi Veggie Soup",
      time: "25 min",
      tags: ["One pot", "Fiber boost", "Light dinner"],
      note: "Creamy soup thickened with ragi and blended veggies.",
      ingredients: [
        "Ragi flour",
        "Carrot + pumpkin",
        "Onion + garlic",
        "Black pepper",
        "Lemon + cilantro",
      ],
      cleanWhy:
        "Ragi thickens naturally, so you skip cream and heavy oils.",
    },
    {
      title: "One-Pot Chicken Rasam",
      time: "25 min",
      tags: ["Minimal oil", "Comforting", "One pot"],
      note: "Light rasam with shredded chicken for extra protein.",
      ingredients: [
        "Chicken pieces",
        "Tomatoes + tamarind",
        "Garlic + black pepper",
        "Cumin + coriander",
        "Curry leaves + cilantro",
      ],
      cleanWhy:
        "Simmered in one pot with a tiny tempering; no heavy oils.",
    },
    {
      title: "Mutton Curry with Mutton Fat",
      time: "55 min",
      tags: ["Traditional", "No seed oils", "Slow simmer"],
      note: "Deep flavor from mutton fat instead of added cooking oils.",
      ingredients: [
        "Mutton pieces",
        "Onion + tomato + garlic",
        "Whole spices",
        "Curry leaves + cilantro",
        "Mutton fat (rendered)",
      ],
      cleanWhy:
        "Rendered mutton fat replaces added oil; slow simmer builds flavor.",
    },
    {
      title: "Millet Lemon Rice",
      time: "20 min",
      tags: ["South Indian", "Lunchbox", "Low oil"],
      note: "Toasted peanuts, curry leaves, and lemon zest over fluffy millet.",
      ingredients: [
        "Cooked millet",
        "Mustard + cumin",
        "Curry leaves + green chili",
        "Lemon juice + zest",
        "Peanuts + cilantro",
      ],
      cleanWhy:
        "Millet boosts fiber and minerals; seasoning uses just a teaspoon of oil.",
    },
    {
      title: "Sambar with Pumpkin",
      time: "35 min",
      tags: ["Family meal", "Fiber rich", "No seed oils"],
      note: "Comforting dal + veggies, finished with a light tempering.",
      ingredients: [
        "Toor dal",
        "Pumpkin + mixed veggies",
        "Sambar powder",
        "Tamarind + jaggery",
        "Mustard + curry leaves",
      ],
      cleanWhy:
        "Dal-based protein with a light tempering instead of heavy oil.",
    },
    {
      title: "Air-Fried Masala Idli",
      time: "15 min",
      tags: ["Snack", "Kid friendly", "No fry"],
      note: "Mini idlis tossed with onion, tomato, and spice.",
      ingredients: [
        "Mini idlis",
        "Onion + tomato",
        "Idli podi + chili",
        "Curry leaves",
        "Lemon + cilantro",
      ],
      cleanWhy:
        "Air-fried finish gives crisp edges without deep frying.",
    },
    {
      title: "Coconut Veg Kurma",
      time: "30 min",
      tags: ["Dinner", "Creamy", "Dairy optional"],
      note: "A gentle, coconut-forward curry with mixed veggies.",
      ingredients: [
        "Mixed veggies",
        "Coconut + fennel",
        "Green chilies + ginger",
        "Garam masala",
        "Cilantro + lime",
      ],
      cleanWhy:
        "Coconut-based richness without cream; uses minimal oil.",
    },
    {
      title: "Tomato Rasam",
      time: "12 min",
      tags: ["Quick", "Soothing", "Minimal oil"],
      note: "Peppery rasam with garlic and coriander.",
      ingredients: [
        "Tomatoes",
        "Tamarind",
        "Garlic + black pepper",
        "Cumin + coriander",
        "Curry leaves",
      ],
      cleanWhy:
        "Fast simmered broth with a tiny tempering for flavor.",
    },
    {
      title: "Palak Moong Dal",
      time: "25 min",
      tags: ["Protein", "One pot", "Weeknight"],
      note: "Spinach + moong dal, light and satisfying.",
      ingredients: [
        "Moong dal",
        "Spinach",
        "Garlic + cumin",
        "Turmeric + chili",
        "Lemon",
      ],
      cleanWhy:
        "One-pot dal with greens and minimal oil.",
    },
  ];

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  }

  function submitEmail(e) {
    e.preventDefault();
    if (!email.includes("@")) {
      showToast("Enter a valid email");
      return;
    }
    showToast("Subscribed!");
    setEmail("");
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCaptionIndex((prev) => (prev + 1) % captions.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [captions.length]);

  return (
    <div className="page">
      {/* NAV */}
      <header className="top">
        <div className="topInner">
          <div>
            <div className="brand">{brand.name}</div>
            <div className="tagline">{brand.tagline}</div>
          </div>

          <a className="btn" href={brand.freePdf} download>
            Download Free Recipes
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="container hero">
        <span className="chip">Minimal oil - No seed oils - South Indian-first</span>

        <h1>
          Clean Indian comfort food -
          <span className="accent"> lighter</span>, simpler, still delicious.
        </h1>

        <p className="lead">
          Steam, pressure cook, roast, air-fry - and use minimal oil when needed.
          Start with our <b>15 free clean recipes</b>.
        </p>

        <div className="captionHighlight" aria-live="polite">
          <span className="captionLabel">Today’s caption:</span>
          <span className="captionText">{captions[captionIndex]}</span>
        </div>

        <div className="ctaRow">
          <a className="btn" href={brand.freePdf} download>
            Get 15 Free Recipes
          </a>
        </div>

        <div className="note">
          <strong>Our cooking style</strong>
          <p>{brand.oilNote}</p>
          <small>{brand.disclaimer}</small>
        </div>
      </section>

      {/* RECIPES */}
      <section className="container section" id="recipes">
        <div className="sectionHeader">
          <div>
            <p className="sectionKicker">Everyday Recipes</p>
            <h2>Your Clean Indian Favorites</h2>
            <p className="sectionSub">
              Simple, clean South Indian recipes built for busy nights and easy
              meal prep.
            </p>
          </div>
          <a className="btnGhost" href={brand.freePdf} download>
            Get the free recipe pack
          </a>
        </div>

        <div className="recipeGrid">
          {recipes.map((recipe) => (
            <article key={recipe.title} className="recipeCard">
              <div className="recipeTop">
                <h3>{recipe.title}</h3>
                <span className="recipeTime">{recipe.time}</span>
              </div>
              <p className="recipeNote">{recipe.note}</p>
              {recipe.ingredients && (
                <ul className="recipeList">
                  {recipe.ingredients.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {recipe.cleanWhy && (
                <p className="recipeClean">
                  <strong>Why it is clean:</strong> {recipe.cleanWhy}
                </p>
              )}
              <div className="recipeTags">
                {recipe.tags.map((tag) => (
                  <span key={tag} className="recipeTag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="container section">
        <h2>Newsletter</h2>
        <form onSubmit={submitEmail} className="newsletter">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <button className="btn">Subscribe</button>
        </form>
      </section>

      <footer className="container footer">
        (c) {new Date().getFullYear()} - {brand.name}
      </footer>

      {toast && <div className="toast">{toast}</div>}

      {/* STYLES */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Brygada+1918:wght@500;600;700&family=Outfit:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        body {
          margin: 0;
          font-family: "Outfit", "Segoe UI", sans-serif;
          background:
            radial-gradient(900px 520px at 10% -10%, #f6e3d2 0%, transparent 60%),
            radial-gradient(700px 440px at 90% 0%, #dce8e6 0%, transparent 60%),
            linear-gradient(180deg, #f5f3ee 0%, #fffdf9 100%);
          color: ${COLORS.text};
        }

        #root {
          width: 100%;
        }

        .page {
          width:100%;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .page > * {
          width: 100%;
        }

        .page::before,
        .page::after {
          content: "";
          position: absolute;
          width: 360px;
          height: 360px;
          background: radial-gradient(circle at 30% 30%, rgba(194, 65, 12, 0.15), transparent 65%);
          filter: blur(10px);
          z-index: 0;
        }

        .page::before { top: 120px; left: -120px; }
        .page::after {
          top: 620px;
          right: -140px;
          background: radial-gradient(circle at 30% 30%, rgba(26, 109, 115, 0.16), transparent 65%);
        }

        .top {
          position: sticky;
          top: 0;
          width: 100%;
          background: rgba(245, 243, 238, 0.95);
          border-bottom: 1px solid ${COLORS.border};
          z-index: 10;
        }

        .topInner {
          max-width: 1100px;
          width: 100%;
          margin: 0 auto;
          padding: 14px 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 18px;
          text-align: center;
          flex-wrap: wrap;
        }

        .brand {
          font-weight: 700;
          font-family: "Brygada 1918", serif;
          font-size: 21px;
          letter-spacing: 0.3px;
        }
        .tagline { font-size: 12px; color: ${COLORS.muted}; }

        .container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 40px 20px;
          text-align: center;
          position: relative;
          z-index: 1;
        }

        h1 {
          font-family: "Brygada 1918", serif;
          font-size: 46px;
          max-width: 100%;
          margin: 18px auto 0;
          line-height: 1.05;
        }

        h2, h3 { font-family: "Brygada 1918", serif; }

        .accent { color: ${COLORS.accent}; }

        .lead {
          max-width: 100%;
          color: ${COLORS.muted};
          margin-top: 12px;
          margin-left: auto;
          margin-right: auto;
        }

        .chip {
          display: inline-block;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid ${COLORS.border};
          font-weight: 700;
          font-size: 12px;
          margin-bottom: 12px;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(6px);
        }

        .ctaRow {
          display: flex;
          gap: 12px;
          margin-top: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn {
          background: linear-gradient(135deg, ${COLORS.accent}, #e08a5e);
          color: white;
          padding: 12px 18px;
          border-radius: 14px;
          font-weight: 700;
          text-decoration: none;
          border: none;
          box-shadow: 0 10px 24px rgba(182, 75, 42, 0.25);
          transition: transform 180ms ease, box-shadow 180ms ease;
        }

        .btnGhost {
          border: 1px solid ${COLORS.border};
          padding: 12px 18px;
          border-radius: 14px;
          background: white;
          font-weight: 700;
          text-decoration: none;
          color: ${COLORS.text};
          transition: transform 180ms ease, border-color 180ms ease;
        }

        .btn:hover,
        .btnGhost:hover {
          transform: translateY(-2px);
        }

        .note {
          margin-top: 24px;
          max-width: 720px;
          padding: 16px;
          border-radius: 16px;
          border: 1px solid ${COLORS.border};
          background: ${COLORS.card};
          margin-left: auto;
          margin-right: auto;
          box-shadow: 0 14px 30px rgba(31, 41, 55, 0.08);
        }

        .captionHighlight {
          margin: 18px auto 0;
          max-width: 760px;
          border: 1px solid ${COLORS.border};
          background: ${COLORS.card};
          padding: 14px 18px;
          border-radius: 16px;
          box-shadow: 0 12px 24px rgba(28, 26, 23, 0.08);
          display: grid;
          gap: 6px;
        }

        .captionLabel {
          font-size: 12px;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: ${COLORS.accent2};
          font-weight: 700;
        }

        .captionText {
          font-weight: 600;
          color: ${COLORS.deep};
        }

        .sectionHeader {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
          text-align: center;
          margin-bottom: 20px;
        }

        .sectionKicker {
          text-transform: uppercase;
          font-size: 12px;
          letter-spacing: 2px;
          color: ${COLORS.accent2};
          font-weight: 600;
          margin: 0 0 8px;
        }

        .sectionSub {
          max-width: 520px;
          color: ${COLORS.muted};
          margin: 8px auto 0;
        }

        .recipeGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 18px;
        }

        .recipeCard {
          max-width: 100%;
          border: 1px solid ${COLORS.border};
          border-radius: 18px;
          padding: 18px;
          background: ${COLORS.card};
          margin: 0 auto;
          box-shadow: 0 16px 34px rgba(28, 26, 23, 0.08);
          text-align: left;
        }

        .recipeTop {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: baseline;
        }

        .recipeTime {
          font-size: 12px;
          font-weight: 600;
          color: ${COLORS.accent2};
          border: 1px solid rgba(26, 109, 115, 0.25);
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(26, 109, 115, 0.08);
        }

        .recipeNote {
          color: ${COLORS.muted};
          margin: 10px 0 14px;
        }

        .recipeList {
          list-style: none;
          padding: 0;
          margin: 0 0 12px;
          display: grid;
          gap: 6px;
          color: ${COLORS.text};
          font-weight: 500;
        }

        .recipeList li::before {
          content: "• ";
          color: ${COLORS.accent};
          font-weight: 700;
        }

        .recipeClean {
          margin: 0 0 14px;
          color: ${COLORS.muted};
          font-size: 13px;
          border-left: 3px solid ${COLORS.accent2};
          padding-left: 10px;
        }

        .recipeTags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .recipeTag {
          font-size: 12px;
          padding: 6px 10px;
          border-radius: 999px;
          background: ${COLORS.soft};
          border: 1px solid ${COLORS.border};
          font-weight: 600;
          color: ${COLORS.deep};
        }

        .newsletter {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
        }

        input {
          padding: 10px 12px;
          border-radius: 12px;
          border: 1px solid ${COLORS.border};
          min-width: 240px;
          font-family: "Outfit", "Segoe UI", sans-serif;
        }

        .footer {
          color: ${COLORS.muted};
          font-size: 13px;
        }

        .toast {
          position: fixed;
          left: 50%;
          bottom: 18px;
          transform: translateX(-50%);
          background: white;
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid ${COLORS.border};
          font-weight: 700;
          box-shadow: 0 14px 28px rgba(31, 41, 55, 0.15);
        }

        .hero,
        .section,
        .footer {
          animation: fadeUp 550ms ease both;
        }

        .section { animation-delay: 80ms; }
        .footer { animation-delay: 120ms; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          h1 { font-size: 34px; }
        }
      `}</style>
    </div>
  );
}
