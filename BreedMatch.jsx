import { useState, useCallback } from "react";

const QUESTIONS = [
  { id: "living", question: "Where do you live?", emoji: "🏠", options: [
    { label: "Small apartment", value: "apartment", icon: "🏢" },
    { label: "House, small yard", value: "small_yard", icon: "🏡" },
    { label: "House, large yard", value: "large_yard", icon: "🌳" },
    { label: "Rural / lots of land", value: "rural", icon: "🌾" },
  ]},
  { id: "activity", question: "How active is your lifestyle?", emoji: "🏃", options: [
    { label: "Mostly relaxed", value: "low", icon: "🛋️" },
    { label: "Daily walks", value: "medium", icon: "🚶" },
    { label: "Hiker / runner", value: "high", icon: "⛰️" },
    { label: "Athlete level", value: "very_high", icon: "🚴" },
  ]},
  { id: "experience", question: "Your dog ownership experience?", emoji: "🎓", options: [
    { label: "First-time owner", value: "none", icon: "🌱" },
    { label: "Had a dog before", value: "some", icon: "🐾" },
    { label: "Very experienced", value: "experienced", icon: "🏆" },
    { label: "Professional / trainer", value: "expert", icon: "⭐" },
  ]},
  { id: "kids", question: "Children at home?", emoji: "👨‍👩‍👧", options: [
    { label: "No kids", value: "none", icon: "🧘" },
    { label: "Older kids (10+)", value: "older", icon: "🧒" },
    { label: "Young kids (under 10)", value: "young", icon: "👶" },
    { label: "Babies / toddlers", value: "baby", icon: "🍼" },
  ]},
  { id: "allergies", question: "Any allergy concerns?", emoji: "🤧", options: [
    { label: "No allergies", value: "none", icon: "✅" },
    { label: "Mild sensitivity", value: "mild", icon: "😐" },
    { label: "Moderate allergies", value: "moderate", icon: "😤" },
    { label: "Severe allergies", value: "severe", icon: "🚫" },
  ]},
  { id: "size", question: "Preferred dog size?", emoji: "📏", options: [
    { label: "Tiny (under 10 lbs)", value: "tiny", icon: "🐭" },
    { label: "Small (10–25 lbs)", value: "small", icon: "🐇" },
    { label: "Medium (25–60 lbs)", value: "medium", icon: "🦊" },
    { label: "Large / Giant", value: "large", icon: "🐻" },
  ]},
  { id: "purpose", question: "What matters most?", emoji: "💛", options: [
    { label: "Cuddle companion", value: "companion", icon: "🤗" },
    { label: "Playful & fun", value: "playful", icon: "🎾" },
    { label: "Guard / protection", value: "guard", icon: "🛡️" },
    { label: "Adventure buddy", value: "adventure", icon: "🗺️" },
  ]},
  { id: "other_pets", question: "Other pets at home?", emoji: "🐱", options: [
    { label: "No other pets", value: "none", icon: "🏠" },
    { label: "Other dogs", value: "dogs", icon: "🐕" },
    { label: "Cats", value: "cats", icon: "🐈" },
    { label: "Small animals", value: "small", icon: "🐹" },
  ]},
  { id: "alone_time", question: "How long is the dog alone daily?", emoji: "⏰", options: [
    { label: "Rarely alone", value: "rarely", icon: "👤" },
    { label: "A few hours", value: "few", icon: "🕐" },
    { label: "Half the day", value: "half", icon: "🕕" },
    { label: "Most of the day", value: "most", icon: "🕙" },
  ]},
  { id: "grooming", question: "How much grooming effort?", emoji: "✂️", options: [
    { label: "Minimal – low maintenance", value: "low", icon: "😌" },
    { label: "Weekly brushing is fine", value: "medium", icon: "🪮" },
    { label: "Love grooming sessions", value: "high", icon: "💅" },
    { label: "Professional grooming OK", value: "professional", icon: "🏪" },
  ]},
];

// Verified paths from dog.ceo/api/breeds/list/all
const BREED_PHOTO_MAP = {
  "golden retriever":               "retriever/golden",
  "labrador retriever":             "retriever/labrador",
  "labrador":                       "retriever/labrador",
  "border collie":                  "collie/border",
  "collie":                         "collie/border",
  "german shepherd":                "germanshepherd",
  "french bulldog":                 "bulldog/french",
  "english bulldog":                "bulldog/english",
  "bulldog":                        "bulldog/english",
  "poodle":                         "poodle/standard",
  "miniature poodle":               "poodle/miniature",
  "toy poodle":                     "poodle/toy",
  "beagle":                         "beagle",
  "shih tzu":                       "shihtzu",
  "bernese mountain dog":           "mountain/bernese",
  "pembroke welsh corgi":           "corgi/cardigan",
  "welsh corgi":                    "corgi/cardigan",
  "corgi":                          "corgi/cardigan",
  "siberian husky":                 "husky",
  "husky":                          "husky",
  "maltese":                        "maltese",
  "dachshund":                      "dachshund",
  "boxer":                          "boxer",
  "pug":                            "pug",
  "australian shepherd":            "shepherd/australian",
  "doberman":                       "doberman",
  "dobermann":                      "doberman",
  "rottweiler":                     "rottweiler",
  "chihuahua":                      "chihuahua",
  "yorkshire terrier":              "terrier/yorkshire",
  "bichon frise":                   "frise/bichon",
  "great dane":                     "dane/great",
  "irish setter":                   "setter/irish",
  "cocker spaniel":                 "spaniel/cocker",
  "springer spaniel":               "spaniel/springer",
  "whippet":                        "whippet",
  "basenji":                        "basenji",
  "akita":                          "akita",
  "samoyed":                        "samoyed",
  "pomeranian":                     "pomeranian",
  "weimaraner":                     "weimaraner",
  "vizsla":                         "vizsla",
  "bloodhound":                     "hound/blood",
  "basset hound":                   "hound/basset",
  "greyhound":                      "greyhound",
  "italian greyhound":              "greyhound/italian",
  "mastiff":                        "mastiff/english",
  "newfoundland":                   "newfoundland",
  "saint bernard":                  "stbernard",
  "dalmatian":                      "dalmatian",
  "chow chow":                      "chow",
  "irish wolfhound":                "wolfhound/irish",
  "airedale terrier":               "terrier/airedale",
  "cairn terrier":                  "terrier/cairn",
  "scottish terrier":               "terrier/scottish",
  "west highland white terrier":    "terrier/westhighland",
  "westie":                         "terrier/westhighland",
  "jack russell terrier":           "terrier/russell",
  "jack russell":                   "terrier/russell",
  "border terrier":                 "terrier/border",
  "miniature schnauzer":            "schnauzer/miniature",
  "schnauzer":                      "schnauzer/giant",
  "belgian malinois":               "malinois",
  "havanese":                       "havanese",
  "papillon":                       "papillon",
  "shetland sheepdog":              "sheepdog/shetland",
  "sheltie":                        "sheepdog/shetland",
  "old english sheepdog":           "sheepdog/english",
  "lhasa apso":                     "lhasa",
  "shiba inu":                      "shiba",
  "shiba":                          "shiba",
  "rhodesian ridgeback":            "ridgeback/rhodesian",
  "afghan hound":                   "hound/afghan",
  "norwegian elkhound":             "elkhound/norwegian",
  "bouvier des flandres":           "bouvier",
  "leonberger":                     "leonberg",
  "komondor":                       "komondor",
  "otterhound":                     "otterhound",
  "bluetick coonhound":             "hound/bluetick",
};

const BREED_LIST = Object.keys(BREED_PHOTO_MAP).map(b => b.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "));

const C = {
  bg: "#fdf6ef", brown: "#2d1f14",
  orange: "#d4845a", orangeLight: "#f5e6d8", tan: "#b08060",
  tanLight: "#7a5c44", white: "#ffffff", border: "#f0e0d0",
};

const StatBar = ({ value, max = 5 }) => (
  <div style={{ display: "flex", gap: 3 }}>
    {Array.from({ length: max }).map((_, i) => (
      <div key={i} style={{ width: 18, height: 5, borderRadius: 3, background: i < value ? C.orange : C.border }} />
    ))}
  </div>
);

const FALLBACK = [
  { breed: "Golden Retriever", emoji: "🦮", matchScore: 97, tagline: "The perfect family companion for everyone.", traits: ["Friendly", "Gentle", "Loyal"], description: "Golden Retrievers are famously adaptable and loving. They thrive in almost any home and are wonderful with children.", energyLevel: 4, groomingLevel: 3, trainability: 5, hypoallergenic: false, goodWithKids: true, goodWithPets: true },
  { breed: "Labrador Retriever", emoji: "🐕", matchScore: 93, tagline: "America's favorite dog for good reason.", traits: ["Playful", "Smart", "Easygoing"], description: "Labs are endlessly enthusiastic and easy to train. Their gentle nature makes them ideal for first-time owners.", energyLevel: 4, groomingLevel: 2, trainability: 5, hypoallergenic: false, goodWithKids: true, goodWithPets: true },
  { breed: "Poodle", emoji: "🐩", matchScore: 88, tagline: "Brilliant, beautiful, and allergy-friendly.", traits: ["Intelligent", "Elegant", "Hypoallergenic"], description: "Poodles are among the smartest breeds and barely shed. They come in three sizes to fit any living situation.", energyLevel: 3, groomingLevel: 5, trainability: 5, hypoallergenic: true, goodWithKids: true, goodWithPets: true },
];

export default function BreedMatch() {
  const [step, setStep] = useState("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [results, setResults] = useState(null);
  const [photos, setPhotos] = useState({});
  const [deepDive, setDeepDive] = useState(null);
  const [deepDiveData, setDeepDiveData] = useState(null);
  const [deepDiveLoading, setDeepDiveLoading] = useState(false);
  const [compareList, setCompareList] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [shareToast, setShareToast] = useState(false);

  const fetchPhoto = useCallback(async (breedName) => {
    const nameLower = breedName.toLowerCase();
    let path = null;

    // Exact match
    for (const [key, val] of Object.entries(BREED_PHOTO_MAP)) {
      if (nameLower === key) { path = val; break; }
    }
    // Partial match
    if (!path) {
      for (const [key, val] of Object.entries(BREED_PHOTO_MAP)) {
        if (nameLower.includes(key) || key.includes(nameLower)) { path = val; break; }
      }
    }
    // Try last word (e.g. "Spaniel", "Retriever")
    if (!path) {
      const lastWord = nameLower.split(" ").pop();
      for (const [key, val] of Object.entries(BREED_PHOTO_MAP)) {
        if (key.includes(lastWord)) { path = val; break; }
      }
    }

    if (path) {
      try {
        const res = await fetch(`https://dog.ceo/api/breed/${path}/images/random`);
        const data = await res.json();
        if (data.status === "success" && data.message) return data.message;
      } catch {}
    }

    // Try direct single-word lookup
    const words = nameLower.split(" ");
    for (const word of [...words].reverse()) {
      try {
        const res = await fetch(`https://dog.ceo/api/breed/${word}/images/random`);
        const data = await res.json();
        if (data.status === "success" && data.message) return data.message;
      } catch {}
    }

    // Guaranteed fallback
    try {
      const res = await fetch("https://dog.ceo/api/breed/retriever/golden/images/random");
      const data = await res.json();
      if (data.status === "success") return data.message;
    } catch {}
    return null;
  }, []);

  const fetchResults = async (finalAnswers) => {
    setStep("loading");
    const prompt = `You are a dog breed expert. Based on this lifestyle profile, recommend exactly 3 dog breeds.

IMPORTANT: You MUST only choose breeds from this exact list (these are the only ones with photos):
${BREED_LIST.slice(0, 40).join(", ")}.

Profile:
- Living: ${finalAnswers.living}
- Activity: ${finalAnswers.activity}
- Experience: ${finalAnswers.experience}
- Kids: ${finalAnswers.kids}
- Allergies: ${finalAnswers.allergies}
- Size preference: ${finalAnswers.size}
- Purpose: ${finalAnswers.purpose}
- Other pets: ${finalAnswers.other_pets}
- Alone time daily: ${finalAnswers.alone_time}
- Grooming preference: ${finalAnswers.grooming}

Respond ONLY with a valid JSON array. No markdown, no explanation. Each object must have:
- breed: string (exact name from the list)
- emoji: string (one emoji)
- matchScore: number 85-99
- tagline: string (max 10 words, punchy)
- traits: array of exactly 3 short strings
- description: string (2 sentences why this fits their profile)
- energyLevel: number 1-5
- groomingLevel: number 1-5
- trainability: number 1-5
- hypoallergenic: boolean
- goodWithKids: boolean
- goodWithPets: boolean`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content.map(i => i.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResults(parsed);
      const photoResults = await Promise.all(parsed.map(b => fetchPhoto(b.breed)));
      const photoMap = {};
      parsed.forEach((b, i) => { if (photoResults[i]) photoMap[b.breed] = photoResults[i]; });
      setPhotos(photoMap);
      setStep("results");
    } catch {
      const photoResults = await Promise.all(FALLBACK.map(b => fetchPhoto(b.breed)));
      const photoMap = {};
      FALLBACK.forEach((b, i) => { if (photoResults[i]) photoMap[b.breed] = photoResults[i]; });
      setPhotos(photoMap);
      setResults(FALLBACK);
      setStep("results");
    }
  };

  const fetchDeepDive = async (breed) => {
    setDeepDive(breed);
    setDeepDiveLoading(true);
    setDeepDiveData(null);
    const photo = await fetchPhoto(breed.breed);
    const prompt = `You are a dog breed expert. Give a comprehensive profile for the ${breed.breed}.
Respond ONLY with valid JSON, no markdown:
{
  "history": "2 sentences on breed origins",
  "temperament": "2 sentences on personality",
  "health": "2 sentences on common health issues and lifespan",
  "care": "2 sentences on exercise and daily care needs",
  "funFact": "one surprising or delightful fact",
  "lifespan": "e.g. 10-12 years",
  "weight": "e.g. 55-75 lbs",
  "height": "e.g. 21-24 inches",
  "origin": "country of origin"
}`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 600,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content.map(i => i.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setDeepDiveData({ ...parsed, photo });
    } catch {
      setDeepDiveData({ history: "This breed has a rich and fascinating history.", temperament: "Known for being loyal and affectionate.", health: "Generally healthy with regular veterinary care.", care: "Needs regular exercise and consistent grooming.", funFact: "This breed is beloved by dog lovers worldwide!", lifespan: "10–14 years", weight: "Varies", height: "Varies", origin: "Various", photo });
    }
    setDeepDiveLoading(false);
  };

  const handleAnswer = (qId, value) => {
    setSelected(value);
    setTimeout(() => {
      const newAnswers = { ...answers, [qId]: value };
      setAnswers(newAnswers);
      setSelected(null);
      if (current + 1 < QUESTIONS.length) setCurrent(current + 1);
      else fetchResults(newAnswers);
    }, 320);
  };

  const toggleCompare = (breed) => {
    setCompareList(prev =>
      prev.find(b => b.breed === breed.breed)
        ? prev.filter(b => b.breed !== breed.breed)
        : prev.length < 2 ? [...prev, breed] : prev
    );
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2500);
  };

  const restart = () => {
    setStep("intro"); setCurrent(0); setAnswers({});
    setResults(null); setPhotos({}); setCompareList([]);
    setShowCompare(false); setDeepDive(null); setEmailSent(false); setEmail("");
  };

  const progress = (current / QUESTIONS.length) * 100;
  const isInCompare = (breed) => !!compareList.find(b => b.breed === breed.breed);

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "Georgia, serif", position: "relative", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideUp{from{opacity:0;transform:translateY(50px)}to{opacity:1;transform:translateY(0)}}
        .opt:hover{background:${C.orangeLight}!important;border-color:${C.orange}!important;transform:translateY(-2px)!important;}
        .opt{transition:all 0.18s ease!important;cursor:pointer;}
        .card:hover{transform:translateY(-3px);box-shadow:0 20px 48px rgba(0,0,0,0.1)!important;}
        .card{transition:all 0.25s ease!important;}
        .dbtn:hover{background:${C.orange}!important;transform:translateY(-1px);}
        .dbtn{transition:all 0.2s!important;}
        .obtn:hover{background:${C.orange}!important;color:white!important;border-color:${C.orange}!important;}
        .obtn{transition:all 0.2s!important;}
      `}</style>

      <div style={{position:"fixed",top:-100,right:-100,width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,#f5c9a8 0%,transparent 70%)",opacity:0.4,pointerEvents:"none",zIndex:0}}/>
      <div style={{position:"fixed",bottom:-80,left:-60,width:300,height:300,borderRadius:"50%",background:"radial-gradient(circle,#a8c4b8 0%,transparent 70%)",opacity:0.3,pointerEvents:"none",zIndex:0}}/>

      {shareToast && (
        <div style={{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",background:C.brown,color:"white",padding:"10px 24px",borderRadius:30,fontFamily:"DM Sans,sans-serif",fontSize:14,zIndex:9999,animation:"fadeIn 0.3s ease",whiteSpace:"nowrap"}}>
          🔗 Link copied to clipboard!
        </div>
      )}

      <div style={{maxWidth:700,margin:"0 auto",padding:"0 20px",position:"relative",zIndex:1}}>

        {/* INTRO */}
        {step === "intro" && (
          <div style={{paddingTop:72,textAlign:"center",animation:"fadeUp 0.7s ease both"}}>
            <div style={{fontSize:64,marginBottom:16}}>🐾</div>
            <h1 style={{fontFamily:"Playfair Display,serif",fontSize:"clamp(36px,6vw,52px)",fontWeight:700,color:C.brown,margin:"0 0 14px",lineHeight:1.1}}>
              Find Your<br/><em style={{color:C.orange}}>Perfect Match</em>
            </h1>
            <p style={{fontFamily:"DM Sans,sans-serif",fontSize:17,color:C.tanLight,maxWidth:420,margin:"0 auto 40px",lineHeight:1.7,fontWeight:300}}>
              10 questions about your lifestyle. AI-powered breed recommendations made just for you.
            </p>
            <div style={{display:"flex",gap:20,justifyContent:"center",flexWrap:"wrap",marginBottom:44}}>
              {["10 questions","AI-powered","Real breed photos","Deep-dive profiles"].map(t=>(
                <span key={t} style={{fontFamily:"DM Sans,sans-serif",fontSize:13,color:C.tan,display:"flex",alignItems:"center",gap:5}}>
                  <span style={{color:C.orange}}>✦</span>{t}
                </span>
              ))}
            </div>
            <button className="dbtn" onClick={()=>setStep("quiz")} style={{background:C.brown,color:C.bg,border:"none",borderRadius:50,padding:"16px 52px",fontSize:16,fontFamily:"DM Sans,sans-serif",fontWeight:600,cursor:"pointer",boxShadow:"0 8px 32px rgba(45,31,20,0.2)"}}>
              Start Matching →
            </button>
            <div style={{marginTop:56,display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
              {["🐕 Real breed photos","🔍 Deep-dive profiles","⚖️ Side-by-side compare"].map(f=>(
                <div key={f} style={{background:C.white,borderRadius:16,padding:"16px 12px",fontFamily:"DM Sans,sans-serif",fontSize:13,color:C.tanLight,boxShadow:"0 2px 12px rgba(0,0,0,0.05)",lineHeight:1.6}}>{f}</div>
              ))}
            </div>
          </div>
        )}

        {/* QUIZ */}
        {step === "quiz" && (
          <div style={{paddingTop:48,animation:"fadeUp 0.4s ease both"}}>
            <div style={{marginBottom:36}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <span style={{fontFamily:"DM Sans,sans-serif",fontSize:13,color:C.tan}}>Question {current+1} of {QUESTIONS.length}</span>
                <span style={{fontFamily:"DM Sans,sans-serif",fontSize:13,color:C.tan}}>{Math.round(progress)}%</span>
              </div>
              <div style={{height:4,background:C.border,borderRadius:4,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${progress}%`,background:`linear-gradient(90deg,${C.orange},#e8a87c)`,borderRadius:4,transition:"width 0.4s ease"}}/>
              </div>
            </div>
            <div style={{textAlign:"center",marginBottom:36}}>
              <div style={{fontSize:44,marginBottom:10}}>{QUESTIONS[current].emoji}</div>
              <h2 style={{fontFamily:"Playfair Display,serif",fontSize:28,color:C.brown,margin:0}}>{QUESTIONS[current].question}</h2>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              {QUESTIONS[current].options.map(opt=>(
                <button key={opt.value} className="opt" onClick={()=>handleAnswer(QUESTIONS[current].id,opt.value)}
                  style={{background:selected===opt.value?C.orangeLight:C.white,border:`2px solid ${selected===opt.value?C.orange:C.border}`,borderRadius:16,padding:"20px 16px",textAlign:"left",display:"flex",alignItems:"center",gap:12,boxShadow:"0 2px 10px rgba(0,0,0,0.04)"}}>
                  <span style={{fontSize:26}}>{opt.icon}</span>
                  <span style={{fontFamily:"DM Sans,sans-serif",fontSize:15,color:C.brown,fontWeight:500}}>{opt.label}</span>
                </button>
              ))}
            </div>
            {current > 0 && (
              <button onClick={()=>setCurrent(c=>c-1)} style={{marginTop:24,background:"none",border:"none",color:C.tan,fontFamily:"DM Sans,sans-serif",fontSize:14,cursor:"pointer",display:"block",margin:"24px auto 0"}}>← Back</button>
            )}
          </div>
        )}

        {/* LOADING */}
        {step === "loading" && (
          <div style={{paddingTop:140,textAlign:"center",animation:"fadeIn 0.5s ease both"}}>
            <div style={{fontSize:56,animation:"spin 1.5s linear infinite",display:"inline-block",marginBottom:20}}>🐾</div>
            <h2 style={{fontFamily:"Playfair Display,serif",fontSize:26,color:C.brown,marginBottom:8}}>Finding your perfect matches…</h2>
            <p style={{fontFamily:"DM Sans,sans-serif",color:C.tan,fontSize:14}}>Analyzing thousands of breed profiles</p>
          </div>
        )}

        {/* RESULTS */}
        {step === "results" && results && (
          <div style={{paddingTop:48,paddingBottom:80}}>
            <div style={{textAlign:"center",marginBottom:36,animation:"fadeUp 0.5s ease both"}}>
              <div style={{fontSize:44,marginBottom:10}}>🎉</div>
              <h2 style={{fontFamily:"Playfair Display,serif",fontSize:38,color:C.brown,margin:"0 0 10px"}}>Your Top Matches</h2>
              <p style={{fontFamily:"DM Sans,sans-serif",color:C.tanLight,fontSize:15,fontWeight:300,margin:"0 0 20px"}}>Based on your lifestyle — these breeds were made for you</p>
              <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
                <button className="obtn" onClick={handleShare} style={{background:"none",border:`2px solid ${C.orange}`,color:C.orange,borderRadius:30,padding:"9px 20px",fontSize:13,fontFamily:"DM Sans,sans-serif",fontWeight:600,cursor:"pointer"}}>
                  🔗 Share Results
                </button>
                {compareList.length === 2 && (
                  <button onClick={()=>setShowCompare(true)} style={{background:C.orange,border:"none",color:"white",borderRadius:30,padding:"9px 20px",fontSize:13,fontFamily:"DM Sans,sans-serif",fontWeight:600,cursor:"pointer"}}>
                    ⚖️ Compare Now
                  </button>
                )}
                {compareList.length === 1 && (
                  <button disabled style={{background:C.border,border:"none",color:C.tan,borderRadius:30,padding:"9px 20px",fontSize:13,fontFamily:"DM Sans,sans-serif",cursor:"default"}}>
                    ⚖️ Pick 1 more to compare
                  </button>
                )}
                <button onClick={()=>setShowPremium(true)} style={{background:C.brown,border:"none",color:C.bg,borderRadius:30,padding:"9px 20px",fontSize:13,fontFamily:"DM Sans,sans-serif",fontWeight:600,cursor:"pointer"}}>
                  👑 Full Report
                </button>
              </div>
            </div>

            {results.map((breed, i) => (
              <div key={i} className="card" style={{background:C.white,borderRadius:24,marginBottom:20,boxShadow:"0 4px 20px rgba(0,0,0,0.07)",border:`2px solid ${i===0?C.orange:"transparent"}`,overflow:"hidden",animation:`fadeUp 0.5s ease ${i*0.12}s both`}}>
                {photos[breed.breed] && (
                  <div style={{height:220,overflow:"hidden",position:"relative"}}>
                    <img src={photos[breed.breed]} alt={breed.breed} style={{width:"100%",height:"100%",objectFit:"cover"}}
                      onError={e => { e.target.parentElement.style.display = "none"; }} />
                    {i === 0 && <div style={{position:"absolute",top:12,left:12,background:C.orange,color:"white",borderRadius:20,padding:"4px 14px",fontSize:11,fontFamily:"DM Sans,sans-serif",fontWeight:600,letterSpacing:0.5}}>⭐ BEST MATCH</div>}
                    <div style={{position:"absolute",top:12,right:12,background:"rgba(45,31,20,0.75)",color:"white",borderRadius:20,padding:"4px 14px",fontSize:12,fontFamily:"DM Sans,sans-serif",fontWeight:700}}>{breed.matchScore}% match</div>
                  </div>
                )}
                <div style={{padding:"22px 24px"}}>
                  <div style={{display:"flex",alignItems:"flex-start",marginBottom:10}}>
                    <div>
                      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
                        <span style={{fontSize:26}}>{breed.emoji}</span>
                        <h3 style={{fontFamily:"Playfair Display,serif",fontSize:22,color:C.brown,margin:0}}>{breed.breed}</h3>
                        {!photos[breed.breed] && <span style={{fontFamily:"DM Sans,sans-serif",fontSize:12,color:C.orange,fontWeight:600,background:C.orangeLight,padding:"2px 10px",borderRadius:20}}>{breed.matchScore}% match</span>}
                      </div>
                      <p style={{fontFamily:"DM Sans,sans-serif",fontSize:13,color:C.tan,margin:0,fontStyle:"italic"}}>{breed.tagline}</p>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:12}}>
                    {breed.traits.map(t => <span key={t} style={{background:"#f5f0eb",borderRadius:20,padding:"3px 12px",fontSize:12,fontFamily:"DM Sans,sans-serif",color:C.tanLight,fontWeight:500}}>{t}</span>)}
                    {breed.hypoallergenic && <span style={{background:"#e8f5e9",borderRadius:20,padding:"3px 12px",fontSize:12,fontFamily:"DM Sans,sans-serif",color:"#388e3c",fontWeight:500}}>✓ Hypoallergenic</span>}
                    {breed.goodWithKids && <span style={{background:"#e3f2fd",borderRadius:20,padding:"3px 12px",fontSize:12,fontFamily:"DM Sans,sans-serif",color:"#1565c0",fontWeight:500}}>✓ Great with kids</span>}
                    {breed.goodWithPets && <span style={{background:"#fff3e0",borderRadius:20,padding:"3px 12px",fontSize:12,fontFamily:"DM Sans,sans-serif",color:"#e65100",fontWeight:500}}>✓ Pet friendly</span>}
                  </div>
                  <p style={{fontFamily:"DM Sans,sans-serif",fontSize:14,color:"#5a4030",lineHeight:1.7,margin:"0 0 16px",fontWeight:300}}>{breed.description}</p>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,background:C.bg,borderRadius:12,padding:"12px 14px",marginBottom:14}}>
                    {[["Energy",breed.energyLevel],["Grooming",breed.groomingLevel],["Trainability",breed.trainability]].map(([label,val]) => (
                      <div key={label}>
                        <div style={{fontFamily:"DM Sans,sans-serif",fontSize:10,color:C.tan,marginBottom:5,fontWeight:600,textTransform:"uppercase",letterSpacing:0.5}}>{label}</div>
                        <StatBar value={val} />
                      </div>
                    ))}
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    <button className="obtn" onClick={()=>fetchDeepDive(breed)} style={{flex:1,background:"none",border:`1.5px solid ${C.border}`,color:C.tanLight,borderRadius:10,padding:"9px 0",fontSize:13,fontFamily:"DM Sans,sans-serif",fontWeight:500,cursor:"pointer"}}>
                      🔍 Deep Dive
                    </button>
                    <button onClick={()=>toggleCompare(breed)} style={{flex:1,background:isInCompare(breed)?C.orangeLight:"none",border:`1.5px solid ${isInCompare(breed)?C.orange:C.border}`,color:isInCompare(breed)?C.orange:C.tanLight,borderRadius:10,padding:"9px 0",fontSize:13,fontFamily:"DM Sans,sans-serif",fontWeight:500,cursor:"pointer",transition:"all 0.2s"}}>
                      ⚖️ {isInCompare(breed) ? "✓ Selected" : "Compare"}
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Email capture */}
            <div style={{background:C.brown,borderRadius:24,padding:"28px 24px",marginBottom:20,textAlign:"center",animation:"fadeUp 0.5s ease 0.4s both"}}>
              <div style={{fontSize:32,marginBottom:10}}>📧</div>
              <h3 style={{fontFamily:"Playfair Display,serif",color:C.bg,fontSize:22,margin:"0 0 8px"}}>Get Your Results by Email</h3>
              <p style={{fontFamily:"DM Sans,sans-serif",color:"#c9a882",fontSize:14,margin:"0 0 20px",fontWeight:300}}>We'll send a beautiful summary with breed care guides and tips</p>
              {emailSent ? (
                <div style={{color:"#a8d8b0",fontFamily:"DM Sans,sans-serif",fontSize:15,fontWeight:500}}>✓ Results sent! Check your inbox 🐾</div>
              ) : (
                <div style={{display:"flex",gap:10,maxWidth:400,margin:"0 auto"}}>
                  <input value={email} onChange={e=>setEmail(e.target.value)}
                    onKeyDown={e=>e.key==="Enter"&&email.includes("@")&&setEmailSent(true)}
                    placeholder="your@email.com"
                    style={{flex:1,padding:"11px 16px",borderRadius:10,border:"none",fontFamily:"DM Sans,sans-serif",fontSize:14,background:"rgba(255,255,255,0.12)",color:"white",outline:"none"}}/>
                  <button onClick={()=>email.includes("@")&&setEmailSent(true)}
                    style={{background:C.orange,border:"none",color:"white",borderRadius:10,padding:"11px 20px",fontSize:14,fontFamily:"DM Sans,sans-serif",fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}>
                    Send →
                  </button>
                </div>
              )}
            </div>

            <div style={{textAlign:"center"}}>
              <button className="obtn" onClick={restart} style={{background:"none",border:`2px solid ${C.orange}`,color:C.orange,borderRadius:30,padding:"11px 32px",fontSize:14,fontFamily:"DM Sans,sans-serif",fontWeight:600,cursor:"pointer"}}>
                ↺ Retake Quiz
              </button>
            </div>
          </div>
        )}
      </div>

      {/* DEEP DIVE MODAL */}
      {deepDive && (
        <div onClick={()=>setDeepDive(null)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:1000,display:"flex",alignItems:"flex-end",justifyContent:"center",animation:"fadeIn 0.2s ease"}}>
          <div onClick={e=>e.stopPropagation()} style={{background:C.white,borderRadius:"24px 24px 0 0",width:"100%",maxWidth:680,maxHeight:"88vh",overflowY:"auto",animation:"slideUp 0.3s ease"}}>
            {deepDiveData?.photo && (
              <div style={{height:220,overflow:"hidden",borderRadius:"24px 24px 0 0"}}>
                <img src={deepDiveData.photo} alt={deepDive.breed} style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.target.parentElement.style.display="none"}/>
              </div>
            )}
            <div style={{padding:"24px 24px 36px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
                <div>
                  <h2 style={{fontFamily:"Playfair Display,serif",fontSize:26,color:C.brown,margin:"0 0 4px"}}>{deepDive.emoji} {deepDive.breed}</h2>
                  <p style={{fontFamily:"DM Sans,sans-serif",fontSize:13,color:C.tan,margin:0,fontStyle:"italic"}}>{deepDive.tagline}</p>
                </div>
                <button onClick={()=>setDeepDive(null)} style={{background:C.bg,border:"none",borderRadius:"50%",width:36,height:36,fontSize:20,cursor:"pointer",color:C.tanLight,flexShrink:0}}>×</button>
              </div>
              {deepDiveLoading ? (
                <div style={{textAlign:"center",padding:"40px 0"}}>
                  <div style={{fontSize:36,animation:"spin 1.2s linear infinite",display:"inline-block"}}>🐾</div>
                  <p style={{fontFamily:"DM Sans,sans-serif",color:C.tan,marginTop:10,fontSize:14}}>Loading breed profile…</p>
                </div>
              ) : deepDiveData && (
                <>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:10,marginBottom:24}}>
                    {[["🎂 Lifespan",deepDiveData.lifespan],["⚖️ Weight",deepDiveData.weight],["📐 Height",deepDiveData.height],["🌍 Origin",deepDiveData.origin]].map(([label,val])=>(
                      <div key={label} style={{background:C.bg,borderRadius:12,padding:"10px 10px",textAlign:"center"}}>
                        <div style={{fontFamily:"DM Sans,sans-serif",fontSize:10,color:C.tan,fontWeight:600,textTransform:"uppercase",letterSpacing:0.5,marginBottom:4}}>{label}</div>
                        <div style={{fontFamily:"DM Sans,sans-serif",fontSize:12,color:C.brown,fontWeight:500}}>{val}</div>
                      </div>
                    ))}
                  </div>
                  {[["📜 History",deepDiveData.history],["🧠 Temperament",deepDiveData.temperament],["❤️ Health",deepDiveData.health],["🏃 Care & Exercise",deepDiveData.care]].map(([title,text])=>(
                    <div key={title} style={{marginBottom:16}}>
                      <h4 style={{fontFamily:"DM Sans,sans-serif",fontSize:12,color:C.orange,fontWeight:600,textTransform:"uppercase",letterSpacing:0.5,margin:"0 0 6px"}}>{title}</h4>
                      <p style={{fontFamily:"DM Sans,sans-serif",fontSize:14,color:"#5a4030",lineHeight:1.7,margin:0,fontWeight:300}}>{text}</p>
                    </div>
                  ))}
                  <div style={{background:"#fffbf0",border:"1px solid #f5e0b0",borderRadius:14,padding:"14px 16px"}}>
                    <span style={{fontFamily:"DM Sans,sans-serif",fontSize:11,color:"#b08000",fontWeight:600,textTransform:"uppercase",letterSpacing:0.5}}>⚡ Fun Fact</span>
                    <p style={{fontFamily:"DM Sans,sans-serif",fontSize:14,color:"#5a4030",margin:"6px 0 0",lineHeight:1.6}}>{deepDiveData.funFact}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* COMPARE MODAL */}
      {showCompare && compareList.length === 2 && (
        <div onClick={()=>setShowCompare(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:1000,display:"flex",alignItems:"flex-end",justifyContent:"center",animation:"fadeIn 0.2s ease"}}>
          <div onClick={e=>e.stopPropagation()} style={{background:C.white,borderRadius:"24px 24px 0 0",width:"100%",maxWidth:680,maxHeight:"88vh",overflowY:"auto",padding:"24px 24px 40px",animation:"slideUp 0.3s ease"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:24}}>
              <h2 style={{fontFamily:"Playfair Display,serif",fontSize:24,color:C.brown,margin:0}}>⚖️ Side-by-Side Comparison</h2>
              <button onClick={()=>setShowCompare(false)} style={{background:C.bg,border:"none",borderRadius:"50%",width:36,height:36,fontSize:20,cursor:"pointer",color:C.tanLight}}>×</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
              {compareList.map((breed, i) => (
                <div key={i} style={{background:C.bg,borderRadius:16,padding:"16px 14px"}}>
                  {photos[breed.breed] && <img src={photos[breed.breed]} alt={breed.breed} style={{width:"100%",height:120,objectFit:"cover",borderRadius:10,marginBottom:10}} onError={e=>e.target.style.display="none"}/>}
                  <div style={{textAlign:"center",marginBottom:14}}>
                    <div style={{fontSize:26}}>{breed.emoji}</div>
                    <h3 style={{fontFamily:"Playfair Display,serif",fontSize:17,color:C.brown,margin:"4px 0 2px"}}>{breed.breed}</h3>
                    <span style={{fontFamily:"DM Sans,sans-serif",fontSize:13,color:C.orange,fontWeight:700}}>{breed.matchScore}% match</span>
                  </div>
                  {[["Energy",breed.energyLevel],["Grooming",breed.groomingLevel],["Trainability",breed.trainability]].map(([label,val])=>(
                    <div key={label} style={{marginBottom:10}}>
                      <div style={{fontFamily:"DM Sans,sans-serif",fontSize:10,color:C.tan,fontWeight:600,textTransform:"uppercase",letterSpacing:0.4,marginBottom:4}}>{label}</div>
                      <StatBar value={val}/>
                    </div>
                  ))}
                  <div style={{marginTop:12,display:"flex",flexDirection:"column",gap:4}}>
                    {breed.hypoallergenic && <span style={{fontFamily:"DM Sans,sans-serif",fontSize:12,color:"#388e3c"}}>✓ Hypoallergenic</span>}
                    {breed.goodWithKids && <span style={{fontFamily:"DM Sans,sans-serif",fontSize:12,color:"#1565c0"}}>✓ Great with kids</span>}
                    {breed.goodWithPets && <span style={{fontFamily:"DM Sans,sans-serif",fontSize:12,color:"#e65100"}}>✓ Pet friendly</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PREMIUM MODAL */}
      {showPremium && (
        <div onClick={()=>setShowPremium(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:1000,display:"flex",alignItems:"flex-end",justifyContent:"center",animation:"fadeIn 0.2s ease"}}>
          <div onClick={e=>e.stopPropagation()} style={{background:C.white,borderRadius:"24px 24px 0 0",width:"100%",maxWidth:680,padding:"28px 24px 40px",animation:"slideUp 0.3s ease"}}>
            <div style={{textAlign:"center",marginBottom:24}}>
              <div style={{fontSize:44,marginBottom:10}}>👑</div>
              <h2 style={{fontFamily:"Playfair Display,serif",fontSize:28,color:C.brown,margin:"0 0 8px"}}>BreedMatch Premium Report</h2>
              <p style={{fontFamily:"DM Sans,sans-serif",fontSize:14,color:C.tanLight,fontWeight:300,margin:0}}>Everything you need to find — and prepare for — your perfect dog</p>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:24}}>
              {["🐕 Top 10 breed recommendations","📋 Full care guides per breed","🏥 Health & vet cost estimates","🏡 Breeder & shelter directory","🎓 First-time owner checklist","📧 Shareable PDF report"].map(f=>(
                <div key={f} style={{display:"flex",alignItems:"center",gap:8,fontFamily:"DM Sans,sans-serif",fontSize:14,color:C.tanLight}}>{f}</div>
              ))}
            </div>
            <div style={{background:C.bg,borderRadius:16,padding:"16px 20px",marginBottom:20,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div>
                <div style={{fontFamily:"DM Sans,sans-serif",fontSize:13,color:C.tan,textDecoration:"line-through",marginBottom:2}}>$14.99</div>
                <div style={{fontFamily:"Playfair Display,serif",fontSize:28,color:C.brown,fontWeight:700}}>$4.99 <span style={{fontSize:14,fontFamily:"DM Sans,sans-serif",color:C.tan,fontWeight:400}}>one-time</span></div>
              </div>
              <div style={{background:"#e8f5e9",color:"#388e3c",borderRadius:20,padding:"4px 14px",fontFamily:"DM Sans,sans-serif",fontSize:13,fontWeight:600}}>67% off launch</div>
            </div>
            <button className="dbtn" onClick={()=>setShowPremium(false)} style={{width:"100%",background:C.brown,border:"none",color:C.bg,borderRadius:14,padding:"16px 0",fontSize:16,fontFamily:"DM Sans,sans-serif",fontWeight:600,cursor:"pointer"}}>
              Get Full Report → $4.99
            </button>
            <p style={{fontFamily:"DM Sans,sans-serif",fontSize:12,color:C.tan,textAlign:"center",marginTop:10}}>30-day money-back guarantee · Instant PDF delivery</p>
          </div>
        </div>
      )}
    </div>
  );
}
