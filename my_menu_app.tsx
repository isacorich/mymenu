import { useState } from "react";

const C = {
  accent: "#4a7c59",
  accentLight: "#e8f5ee",
  accentMid: "#2d5a3d",
  cream: "#fafafa",
  border: "#e8e8e8",
  muted: "#888",
  bark: "#1f2e27",
  sand: "#d6e4db",
};

const sampleRecipes = [
  { id: 1, title: "Lemon Garlic Pasta", author: "sofia_cooks", avatar: "SC", calories: 420, time: "25 min", tags: ["pasta", "quick"], image: "🍝", likes: 84, cooked: 12, saved: true, rating: 4 },
  { id: 2, title: "Thai Green Curry", author: "marcus_eats", avatar: "ME", calories: 510, time: "40 min", tags: ["thai", "spicy"], image: "🍛", likes: 132, cooked: 7, saved: false, rating: 5 },
  { id: 3, title: "Avocado Toast Deluxe", author: "you", avatar: "ME", calories: 310, time: "10 min", tags: ["breakfast", "quick"], image: "🥑", likes: 56, cooked: 20, saved: true, rating: 4 },
  { id: 4, title: "Mushroom Risotto", author: "elena.kitchen", avatar: "EK", calories: 480, time: "45 min", tags: ["italian", "comfort"], image: "🍚", likes: 98, cooked: 5, saved: false, rating: 5 },
  { id: 5, title: "Berry Smoothie Bowl", author: "jana_fit", avatar: "JF", calories: 280, time: "10 min", tags: ["breakfast", "healthy"], image: "🫐", likes: 73, cooked: 15, saved: true, rating: 4 },
  { id: 6, title: "Beef Tacos", author: "carlos.chef", avatar: "CC", calories: 560, time: "30 min", tags: ["mexican", "dinner"], image: "🌮", likes: 201, cooked: 34, saved: false, rating: 5 },
];

const feedActivity = [
  { user: "sofia_cooks", avatar: "SC", action: "cooked", recipe: "Lemon Garlic Pasta", time: "2h ago", image: "🍝" },
  { user: "marcus_eats", avatar: "ME", action: "shared", recipe: "Thai Green Curry", time: "4h ago", image: "🍛" },
  { user: "elena.kitchen", avatar: "EK", action: "saved", recipe: "Mushroom Risotto", time: "6h ago", image: "🍚" },
  { user: "jana_fit", avatar: "JF", action: "uploaded", recipe: "Berry Smoothie Bowl", time: "1d ago", image: "🫐" },
];

const myIngredients = ["chicken breast", "garlic", "lemon", "pasta", "olive oil", "tomatoes"];
const suggestedRecipes = [
  { title: "Chicken Aglio e Olio", match: 5, image: "🍝", missing: [] },
  { title: "Garlic Lemon Chicken", match: 4, image: "🍗", missing: ["rosemary"] },
  { title: "Pasta Arrabbiata", match: 4, image: "🍅", missing: ["chili flakes"] },
];

const friends = [
  { name: "Sofia Russo", handle: "sofia_cooks", avatar: "SC", recipes: 48, followers: 312 },
  { name: "Marcus Lee", handle: "marcus_eats", avatar: "ME", recipes: 67, followers: 489 },
  { name: "Elena Koch", handle: "elena.kitchen", avatar: "EK", recipes: 23, followers: 156 },
];

const initialCookLog = [
  { id: 1, recipe: "Lemon Garlic Pasta", image: "🍝", date: "Today", rating: 5, note: "Added extra lemon — perfect!" },
  { id: 2, recipe: "Berry Smoothie Bowl", image: "🫐", date: "Yesterday", rating: 4, note: "Used frozen berries, still great." },
  { id: 3, recipe: "Mushroom Risotto", image: "🍚", date: "Apr 25", rating: 5, note: "Best risotto I've made!" },
];

const TABS = ["Home", "Explore", "Recipes", "Fridge", "Grocery", "Profile"];
const TAB_ICONS = ["🏠", "🔍", "📖", "🧊", "🛒", "👤"];

function Avatar({ initials, size = 36 }) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: C.accentLight, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, fontSize: size * 0.33, color: C.accent, flexShrink: 0 }}>
      {initials}
    </div>
  );
}

function Stars({ n }) {
  return <span style={{ color: "#4a7c59", fontSize: 12 }}>{"★".repeat(n)}{"☆".repeat(5 - n)}</span>;
}

function RecipeCard({ r, onOpen }) {
  const [saved, setSaved] = useState(r.saved);
  const [likes, setLikes] = useState(r.likes);
  const [liked, setLiked] = useState(false);
  return (
    <div onClick={() => onOpen(r)} style={{ background: "#fff", border: `0.5px solid ${C.border}`, borderRadius: 16, overflow: "hidden", cursor: "pointer" }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.08)"}
      onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
    >
      {r.photo
        ? <img src={r.photo} alt={r.title} style={{ width: "100%", height: 110, objectFit: "cover", display: "block" }} />
        : <div style={{ background: C.accentLight, fontSize: 44, textAlign: "center", padding: "16px 0" }}>{r.image}</div>
      }
      <div style={{ padding: "10px 12px" }}>
        <div style={{ fontWeight: 500, fontSize: 14, color: C.bark, marginBottom: 4 }}>{r.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 5 }}>
          <Avatar initials={r.avatar} size={18} />
          <span style={{ fontSize: 11, color: C.muted }}>@{r.author}</span>
        </div>
        <Stars n={r.rating} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 6 }}>
          {r.tags.map(t => <span key={t} style={{ fontSize: 11, background: C.accentLight, color: C.accentMid, borderRadius: 20, padding: "2px 8px" }}>{t}</span>)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
          <span style={{ fontSize: 11, color: C.muted }}>{r.calories} cal · {r.time}</span>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={e => { e.stopPropagation(); setLiked(!liked); setLikes(l => liked ? l - 1 : l + 1); }} style={{ background: "none", border: "none", cursor: "pointer", color: liked ? "#e05" : C.muted, fontSize: 12, padding: 0 }}>♥ {likes}</button>
            <button onClick={e => { e.stopPropagation(); setSaved(!saved); }} style={{ background: "none", border: "none", cursor: "pointer", color: saved ? C.accent : C.muted, fontSize: 14, padding: 0 }}>{saved ? "★" : "☆"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Modal({ r, onClose }) {
  const [cooked, setCooked] = useState(false);
  if (!r) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "flex-end", zIndex: 999 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "1.5rem", width: "100%", maxHeight: "80vh", overflowY: "auto", boxSizing: "border-box" }}>
        <div style={{ width: 40, height: 4, background: C.border, borderRadius: 4, margin: "0 auto 16px" }} />
        <div style={{ fontSize: 56, textAlign: "center", background: C.accentLight, borderRadius: 16, padding: "14px 0", marginBottom: 14 }}>{r.image}</div>
        <div style={{ fontWeight: 500, fontSize: 20, color: C.bark, marginBottom: 4 }}>{r.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <Avatar initials={r.avatar} size={22} />
          <span style={{ fontSize: 12, color: C.muted }}>@{r.author}</span>
          <Stars n={r.rating} />
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 12, color: C.muted, marginBottom: 14 }}>
          <span>{r.calories} cal</span><span>{r.time}</span><span>♥ {r.likes}</span><span>Cooked {r.cooked}x</span>
        </div>
        <div style={{ background: C.accentLight, borderRadius: 14, padding: "12px 14px", marginBottom: 12 }}>
          <div style={{ fontWeight: 500, fontSize: 13, color: C.bark, marginBottom: 4 }}>Ingredients</div>
          <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.8 }}>Pasta, garlic, olive oil, lemon, parmesan, black pepper, salt, fresh parsley</div>
        </div>
        <div style={{ background: C.accentLight, borderRadius: 14, padding: "12px 14px", marginBottom: 16 }}>
          <div style={{ fontWeight: 500, fontSize: 13, color: C.bark, marginBottom: 4 }}>Instructions</div>
          <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.8 }}>Cook pasta al dente. Sauté garlic in olive oil. Toss with lemon zest and parmesan. Season and serve with fresh parsley.</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => setCooked(true)} style={{ flex: 1, background: cooked ? C.accentMid : C.accent, color: "#fff", border: "none", borderRadius: 14, padding: "12px 0", fontWeight: 500, cursor: "pointer", fontSize: 14 }}>{cooked ? "✓ Cooked!" : "Mark as cooked"}</button>
          <button onClick={onClose} style={{ flex: 1, background: "#f5f5f5", color: "#333", border: "none", borderRadius: 14, padding: "12px 0", cursor: "pointer", fontSize: 14 }}>Close</button>
        </div>
      </div>
    </div>
  );
}

function CookLogModal({ onClose, onSave }) {
  const [recipe, setRecipe] = useState("");
  const [note, setNote] = useState("");
  const [rating, setRating] = useState(5);
  const [emoji, setEmoji] = useState("🍝");
  const emojis = ["🍝","🍛","🥑","🍚","🫐","🌮","🍗","🥗","🍜","🥘"];
  const iStyle = { width: "100%", borderRadius: 10, border: `0.5px solid ${C.border}`, padding: "9px 12px", fontSize: 14, background: "#fff", color: C.bark, boxSizing: "border-box" };
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "flex-end", zIndex: 999 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "24px 24px 0 0", padding: "1.5rem", width: "100%", boxSizing: "border-box" }}>
        <div style={{ width: 40, height: 4, background: C.border, borderRadius: 4, margin: "0 auto 16px" }} />
        <div style={{ fontWeight: 500, fontSize: 17, color: C.bark, marginBottom: 14 }}>Log a cook 🍳</div>
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 5 }}>What did you make?</div>
          <input value={recipe} onChange={e => setRecipe(e.target.value)} placeholder="Recipe name..." style={iStyle} />
        </div>
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 5 }}>Pick an emoji</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {emojis.map(em => (
              <div key={em} onClick={() => setEmoji(em)} style={{ fontSize: 24, cursor: "pointer", background: emoji === em ? C.accentLight : "transparent", borderRadius: 10, padding: 4, border: `1.5px solid ${emoji === em ? C.accent : "transparent"}` }}>{em}</div>
            ))}
          </div>
        </div>
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 5 }}>Your rating</div>
          <div style={{ display: "flex", gap: 6 }}>
            {[1,2,3,4,5].map(n => (
              <span key={n} onClick={() => setRating(n)} style={{ fontSize: 26, cursor: "pointer", color: n <= rating ? C.accent : C.sand }}>★</span>
            ))}
          </div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 5 }}>Add a note (optional)</div>
          <input value={note} onChange={e => setNote(e.target.value)} placeholder="How did it go? Any tweaks?" style={iStyle} />
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => { if (recipe.trim()) { onSave({ recipe, note, rating, image: emoji, date: "Just now", id: Date.now() }); onClose(); }}} style={{ flex: 1, background: C.accent, color: "#fff", border: "none", borderRadius: 14, padding: "12px 0", fontWeight: 500, cursor: "pointer", fontSize: 14 }}>Log it!</button>
          <button onClick={onClose} style={{ flex: 1, background: "#f5f5f5", color: "#333", border: "none", borderRadius: 14, padding: "12px 0", cursor: "pointer", fontSize: 14 }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

function HomeTab() {
  return (
    <div>
      <div style={{ background: C.accent, borderRadius: 18, padding: "16px 18px", marginBottom: 20, color: "#fff" }}>
        <div style={{ fontSize: 13, opacity: 0.85, marginBottom: 2 }}>Good morning!</div>
        <div style={{ fontWeight: 500, fontSize: 17 }}>What are you cooking today?</div>
      </div>
      <div style={{ fontWeight: 500, fontSize: 16, color: C.bark, marginBottom: 12 }}>Friend activity</div>
      {feedActivity.map((a, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: `0.5px solid ${C.border}` }}>
          <Avatar initials={a.avatar} size={40} />
          <div style={{ flex: 1 }}>
            <span style={{ fontWeight: 500, fontSize: 14, color: C.bark }}>@{a.user}</span>
            <span style={{ fontSize: 14, color: C.muted }}> {a.action} </span>
            <span style={{ fontWeight: 500, fontSize: 14, color: C.bark }}>{a.recipe}</span>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{a.time}</div>
          </div>
          <div style={{ fontSize: 34, background: C.accentLight, borderRadius: 12, width: 50, height: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>{a.image}</div>
        </div>
      ))}
    </div>
  );
}

function ExploreTab({ onOpen }) {
  const [filter, setFilter] = useState("all");
  const tags = ["all", "quick", "healthy", "pasta", "breakfast", "spicy"];
  const filtered = filter === "all" ? sampleRecipes : sampleRecipes.filter(r => r.tags.includes(filter));
  return (
    <div>
      <div style={{ fontWeight: 500, fontSize: 16, color: C.bark, marginBottom: 12 }}>Explore recipes</div>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 16, paddingBottom: 4 }}>
        {tags.map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{ whiteSpace: "nowrap", background: filter === t ? C.accent : C.accentLight, color: filter === t ? "#fff" : C.accentMid, border: "none", borderRadius: 20, padding: "6px 14px", fontSize: 13, cursor: "pointer", fontWeight: filter === t ? 500 : 400 }}>{t}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12 }}>
        {filtered.map(r => <RecipeCard key={r.id} r={r} onOpen={onOpen} />)}
      </div>
    </div>
  );
}

const emojis = ["🍝","🍛","🥑","🍚","🫐","🌮","🍗","🥗","🍜","🥘","🍲","🥞","🧆","🍣","🥙"];

function RecipeForm({ initial = {}, onSave, onCancel }) {
  const [title, setTitle] = useState(initial.title || "");
  const [calories, setCalories] = useState(initial.calories || "");
  const [time, setTime] = useState(initial.time || "");
  const [ingredients, setIngredients] = useState(initial.ingredients || "");
  const [instructions, setInstructions] = useState(initial.instructions || "");
  const [image, setImage] = useState(initial.image || "🍝");
  const [photo, setPhoto] = useState(initial.photo || null);
  const [tags, setTags] = useState(initial.tags || "");
  const fileRef = useState(null);

  const iStyle = { width: "100%", marginBottom: 8, borderRadius: 10, border: `0.5px solid ${C.border}`, padding: "9px 12px", fontSize: 14, background: "#fff", color: C.bark, boxSizing: "border-box" };

  const handlePhoto = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setPhoto(ev.target.result);
    reader.readAsDataURL(file);
  };

  const save = () => {
    if (!title.trim()) return;
    onSave({ title, calories: Number(calories) || 0, time, ingredients, instructions, image, photo, tags: tags.split(",").map(t => t.trim()).filter(Boolean), id: initial.id || Date.now(), author: "you", avatar: "ME", likes: initial.likes || 0, cooked: initial.cooked || 0, saved: true, rating: initial.rating || 5 });
  };

  return (
    <div style={{ background: C.accentLight, borderRadius: 16, padding: "1rem", marginBottom: 16 }}>
      <div style={{ fontWeight: 500, color: C.bark, marginBottom: 12 }}>{initial.id ? "Edit recipe" : "New recipe"}</div>

      {/* Photo upload */}
      <div style={{ marginBottom: 10 }}>
        <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Photo</div>
        <label style={{ display: "block", cursor: "pointer" }}>
          <input type="file" accept="image/*" onChange={handlePhoto} style={{ display: "none" }} />
          {photo
            ? <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", height: 140 }}>
                <img src={photo} alt="recipe" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 500 }}>Tap to change</div>
              </div>
            : <div style={{ background: "#fff", border: `1.5px dashed ${C.sand}`, borderRadius: 12, height: 100, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, color: C.muted, fontSize: 13 }}>
                <span style={{ fontSize: 24 }}>📷</span> Upload a photo
              </div>
          }
        </label>
      </div>

      {/* Emoji fallback */}
      {!photo && (
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Or pick an emoji cover</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {emojis.map(em => (
              <div key={em} onClick={() => setImage(em)} style={{ fontSize: 22, cursor: "pointer", background: image === em ? "#fff" : "transparent", borderRadius: 8, padding: 4, border: `1.5px solid ${image === em ? C.accent : "transparent"}` }}>{em}</div>
            ))}
          </div>
        </div>
      )}

      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Recipe title *" style={iStyle} />
      <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
        <input value={calories} onChange={e => setCalories(e.target.value)} placeholder="Calories" style={{ ...iStyle, marginBottom: 0, flex: 1 }} />
        <input value={time} onChange={e => setTime(e.target.value)} placeholder="Cook time" style={{ ...iStyle, marginBottom: 0, flex: 1 }} />
      </div>
      <input value={tags} onChange={e => setTags(e.target.value)} placeholder="Tags (e.g. pasta, quick, vegan)" style={iStyle} />
      <textarea value={ingredients} onChange={e => setIngredients(e.target.value)} placeholder="Ingredients (one per line)" rows={3} style={{ ...iStyle, resize: "none" }} />
      <textarea value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Instructions" rows={3} style={{ ...iStyle, resize: "none", marginBottom: 12 }} />
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={save} style={{ flex: 1, background: C.accent, color: "#fff", border: "none", borderRadius: 10, padding: "11px 0", fontWeight: 500, cursor: "pointer" }}>{initial.id ? "Save changes" : "Post recipe"}</button>
        <button onClick={onCancel} style={{ flex: 1, background: "#f0f0f0", color: "#333", border: "none", borderRadius: 10, padding: "11px 0", cursor: "pointer" }}>Cancel</button>
      </div>
    </div>
  );
}

function RecipesTab({ onOpen }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [myRecipes, setMyRecipes] = useState(sampleRecipes.filter(r => r.saved || r.author === "you"));

  const addRecipe = r => { setMyRecipes([r, ...myRecipes]); setShowForm(false); };
  const updateRecipe = r => { setMyRecipes(myRecipes.map(m => m.id === r.id ? r : m)); setEditingId(null); };
  const deleteRecipe = id => { setMyRecipes(myRecipes.filter(m => m.id !== id)); };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontWeight: 500, fontSize: 16, color: C.bark }}>My recipes</div>
        <button onClick={() => { setShowForm(true); setEditingId(null); }} style={{ background: C.accent, color: "#fff", border: "none", borderRadius: 12, padding: "8px 16px", fontWeight: 500, cursor: "pointer", fontSize: 13 }}>+ Add recipe</button>
      </div>

      {showForm && <RecipeForm onSave={addRecipe} onCancel={() => setShowForm(false)} />}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12 }}>
        {myRecipes.map(r => (
          <div key={r.id}>
            {editingId === r.id
              ? <RecipeForm initial={r} onSave={updateRecipe} onCancel={() => setEditingId(null)} />
              : <div style={{ position: "relative" }}>
                  <RecipeCard r={r} onOpen={onOpen} />
                  {r.author === "you" && (
                    <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                      <button onClick={() => setEditingId(r.id)} style={{ flex: 1, fontSize: 11, background: C.accentLight, color: C.accent, border: "none", borderRadius: 8, padding: "5px 0", cursor: "pointer", fontWeight: 500 }}>✏️ Edit</button>
                      <button onClick={() => deleteRecipe(r.id)} style={{ flex: 1, fontSize: 11, background: "#fff0f0", color: "#c0392b", border: "none", borderRadius: 8, padding: "5px 0", cursor: "pointer", fontWeight: 500 }}>🗑 Delete</button>
                    </div>
                  )}
                </div>
            }
          </div>
        ))}
      </div>
    </div>
  );
}

function FridgeTab() {
  const [ingredients, setIngredients] = useState(myIngredients);
  const [input, setInput] = useState("");
  const add = () => { if (input.trim()) { setIngredients([...ingredients, input.trim().toLowerCase()]); setInput(""); } };
  return (
    <div>
      <div style={{ fontWeight: 500, fontSize: 16, color: C.bark, marginBottom: 4 }}>What's in my fridge?</div>
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 14 }}>Add what you have and get recipe ideas</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && add()} placeholder="Add ingredient..." style={{ flex: 1, borderRadius: 10, border: `0.5px solid ${C.border}`, padding: "9px 12px", fontSize: 14 }} />
        <button onClick={add} style={{ background: C.accent, color: "#fff", border: "none", borderRadius: 10, padding: "9px 16px", fontWeight: 500, cursor: "pointer" }}>Add</button>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {ingredients.map((ing, i) => (
          <span key={i} style={{ background: C.accentLight, color: C.accentMid, borderRadius: 20, padding: "5px 12px", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
            {ing}
            <span onClick={() => setIngredients(ingredients.filter((_, j) => j !== i))} style={{ cursor: "pointer", color: C.muted, fontSize: 16 }}>×</span>
          </span>
        ))}
      </div>
      <div style={{ fontWeight: 500, fontSize: 15, color: C.bark, marginBottom: 12 }}>Suggested for you</div>
      {suggestedRecipes.map((r, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: `0.5px solid ${C.border}` }}>
          <div style={{ fontSize: 34, background: C.accentLight, borderRadius: 12, width: 50, height: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>{r.image}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 500, fontSize: 14, color: C.bark }}>{r.title}</div>
            <div style={{ fontSize: 12, color: C.accent, marginTop: 2 }}>Matches {r.match} ingredients</div>
            {r.missing.length > 0 && <div style={{ fontSize: 12, color: C.muted }}>Missing: {r.missing.join(", ")}</div>}
          </div>
          <button style={{ background: C.accentLight, color: C.accent, border: "none", borderRadius: 10, padding: "6px 12px", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>View</button>
        </div>
      ))}
    </div>
  );
}

function GroceryTab() {
  const [items, setItems] = useState([
    { text: "Cherry tomatoes", done: false },
    { text: "Parmesan", done: true },
    { text: "Fresh basil", done: false },
    { text: "Chicken thighs", done: false },
  ]);
  const [input, setInput] = useState("");
  const add = () => { if (input.trim()) { setItems([...items, { text: input.trim(), done: false }]); setInput(""); } };
  const toggle = i => setItems(items.map((it, j) => j === i ? { ...it, done: !it.done } : it));
  const remove = i => setItems(items.filter((_, j) => j !== i));
  return (
    <div>
      <div style={{ fontWeight: 500, fontSize: 16, color: C.bark, marginBottom: 4 }}>Grocery list</div>
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 14 }}>{items.filter(i => !i.done).length} items remaining</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && add()} placeholder="Add item..." style={{ flex: 1, borderRadius: 10, border: `0.5px solid ${C.border}`, padding: "9px 12px", fontSize: 14 }} />
        <button onClick={add} style={{ background: C.accent, color: "#fff", border: "none", borderRadius: 10, padding: "9px 16px", fontWeight: 500, cursor: "pointer" }}>Add</button>
      </div>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: `0.5px solid ${C.border}` }}>
          <div onClick={() => toggle(i)} style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${item.done ? C.accent : C.border}`, background: item.done ? C.accent : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, flexShrink: 0 }}>
            {item.done && "✓"}
          </div>
          <span style={{ flex: 1, fontSize: 15, color: item.done ? C.muted : C.bark, textDecoration: item.done ? "line-through" : "none" }}>{item.text}</span>
          <span onClick={() => remove(i)} style={{ color: C.muted, cursor: "pointer", fontSize: 18 }}>×</span>
        </div>
      ))}
    </div>
  );
}

function ProfileTab() {
  const [tab, setTab] = useState("cooked");
  const [log, setLog] = useState(initialCookLog);
  const [showLogModal, setShowLogModal] = useState(false);
  const addLog = entry => setLog([entry, ...log]);

  return (
    <div>
      {showLogModal && <CookLogModal onClose={() => setShowLogModal(false)} onSave={addLog} />}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
        <Avatar initials="ME" size={66} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 500, fontSize: 20, color: C.bark }}>My Menu</div>
          <div style={{ fontSize: 13, color: C.muted }}>@me · Home cook & food lover</div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", justifyContent: "space-around", background: C.accentLight, borderRadius: 16, padding: "14px 8px", marginBottom: 16 }}>
        {[["24", "recipes"], [String(log.length), "cooked"], ["312", "followers"], ["🔥 12", "streak"]].map(([val, label], i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontWeight: 500, fontSize: 18, color: C.bark }}>{val}</div>
            <div style={{ fontSize: 11, color: C.muted }}>{label}</div>
          </div>
        ))}
      </div>

      <button onClick={() => setShowLogModal(true)} style={{ width: "100%", background: C.accent, color: "#fff", border: "none", borderRadius: 14, padding: "13px 0", fontWeight: 500, fontSize: 15, cursor: "pointer", marginBottom: 16 }}>
        🍳 Log a cook
      </button>

      <div style={{ display: "flex", borderBottom: `0.5px solid ${C.border}`, marginBottom: 16 }}>
        {["cooked", "recipes", "friends"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ flex: 1, background: "none", border: "none", borderBottom: tab === t ? `2px solid ${C.accent}` : "2px solid transparent", padding: "10px 0", fontWeight: tab === t ? 500 : 400, color: tab === t ? C.accent : C.muted, cursor: "pointer", fontSize: 13, textTransform: "capitalize" }}>{t}</button>
        ))}
      </div>

      {tab === "cooked" && log.map(entry => (
        <div key={entry.id} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px 0", borderBottom: `0.5px solid ${C.border}` }}>
          <div style={{ fontSize: 34, background: C.accentLight, borderRadius: 12, width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{entry.image}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 500, fontSize: 14, color: C.bark }}>{entry.recipe}</div>
            <div style={{ color: C.accent, fontSize: 13, margin: "2px 0" }}>{"★".repeat(entry.rating)}{"☆".repeat(5 - entry.rating)}</div>
            {entry.note && <div style={{ fontSize: 13, color: C.muted, fontStyle: "italic" }}>"{entry.note}"</div>}
          </div>
          <div style={{ fontSize: 11, color: C.muted, whiteSpace: "nowrap" }}>{entry.date}</div>
        </div>
      ))}

      {tab === "recipes" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          {sampleRecipes.filter(r => r.saved).map((r, i) => (
            <div key={i} style={{ aspectRatio: "1", background: C.accentLight, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>{r.image}</div>
          ))}
        </div>
      )}

      {tab === "friends" && friends.map((f, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `0.5px solid ${C.border}` }}>
          <Avatar initials={f.avatar} size={40} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 500, fontSize: 14, color: C.bark }}>{f.name}</div>
            <div style={{ fontSize: 12, color: C.muted }}>@{f.handle} · {f.recipes} recipes</div>
          </div>
          <button style={{ background: C.accentLight, color: C.accent, border: "none", borderRadius: 10, padding: "6px 14px", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>Following</button>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState(0);
  const [modal, setModal] = useState(null);
  const render = () => {
    if (tab === 0) return <HomeTab />;
    if (tab === 1) return <ExploreTab onOpen={setModal} />;
    if (tab === 2) return <RecipesTab onOpen={setModal} />;
    if (tab === 3) return <FridgeTab />;
    if (tab === 4) return <GroceryTab />;
    if (tab === 5) return <ProfileTab />;
  };
  return (
    <div style={{ maxWidth: 480, margin: "0 auto", fontFamily: "var(--font-sans)", background: C.cream, minHeight: "100vh", paddingBottom: 80 }}>
      <div style={{ background: "#fff", borderBottom: `0.5px solid ${C.border}`, padding: "14px 20px 10px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
        <span style={{ fontWeight: 500, fontSize: 22, color: C.accent }}>my menu</span>
        <div style={{ background: C.accentLight, borderRadius: 20, padding: "4px 12px", fontSize: 12, color: C.accentMid }}>Spring 2026</div>
      </div>
      <div style={{ padding: "20px 16px" }}>{render()}</div>
      {modal && <Modal r={modal} onClose={() => setModal(null)} />}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: "#fff", borderTop: `0.5px solid ${C.border}`, display: "flex", zIndex: 200 }}>
        {TABS.map((t, i) => (
          <button key={i} onClick={() => setTab(i)} style={{ flex: 1, background: "none", border: "none", padding: "10px 0 8px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <span style={{ fontSize: 20 }}>{TAB_ICONS[i]}</span>
            <span style={{ fontSize: 10, color: tab === i ? C.accent : C.muted, fontWeight: tab === i ? 500 : 400 }}>{t}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
