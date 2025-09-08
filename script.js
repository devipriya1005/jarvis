// ✅ Joke
document.getElementById("jokeBtn").addEventListener("click", () => {
    const jokes = [
        "Why don’t scientists trust atoms? Because they make up everything!",
        "Why did the computer go to the doctor? Because it caught a virus!",
        "Why was the math book sad? Because it had too many problems.",
        "Why don’t programmers like nature? Too many bugs.",
        "Why did the scarecrow win an award? Because he was outstanding in his field!",
        "Why can’t your nose be 12 inches long? Because then it would be a foot.",
        "Why did the bicycle fall over? Because it was two-tired.",
        "Why don’t skeletons fight each other? They don’t have the guts.",
        "Why did the student eat his homework? Because the teacher said it was a piece of cake.",
        "Why do cows wear bells? Because their horns don’t work."
    ];
    alert(jokes[Math.floor(Math.random() * jokes.length)]);
});

// ✅ YouTube
document.getElementById("songBtn").addEventListener("click", () => {
    let song = document.getElementById("songInput").value;
    if (song.trim() !== "") {
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(song)}`, "_blank");
    } else {
        alert("Please enter a song name!");
    }
});

// ✅ Translate (English → Hindi)
document.getElementById("translateBtn").addEventListener("click", () => {
    let text = document.getElementById("translateInput").value.trim().toLowerCase();

    // Dictionary
    const dictionary = { 
        "hello": "नमस्ते", 
        "good morning": "सुप्रभात", 
        "thank you": "धन्यवाद",
        "good night": "शुभ रात्रि",
        "how are you": "आप कैसे हैं?",
        "yes": "हाँ",
        "no": "नहीं",
        "please": "कृपया",
        "sorry": "माफ़ कीजिए",
        "friend": "मित्र",
        "love": "प्यार",
        "food": "भोजन",
        "water": "पानी",
        "school": "विद्यालय",
        "book": "किताब",
        "teacher": "शिक्षक",
        "family": "परिवार",
        "home": "घर",
        "happy": "खुश",
        "sad": "दुखी",
        "father": "पिता",
        "mother": "माँ",
        "brother": "भाई",
        "sister": "बहन",
        "son": "पुत्र",
        "daughter": "पुत्री",
        "dog": "कुत्ता",
        "cat": "बिल्ली",
        "sun": "सूरज",
        "moon": "चाँद",
        "star": "तारा",
        "earth": "पृथ्वी",
        "sky": "आकाश",
        "car": "गाड़ी",
        "train": "रेलगाड़ी",
        "road": "सड़क",
        "market": "बाज़ार",
        "money": "पैसा",
        "work": "काम",
        "play": "खेलना",
        "sleep": "सोना",
        "eat": "खाना",
        "drink": "पीना",
        "walk": "चलना",
        "run": "दौड़ना",
           "you are welcome": "आपका स्वागत है",
    "please help me": "कृपया मेरी मदद करें",
    "sorry": "माफ़ कीजिए",

    // Daily Use
    "what is your name": "आपका नाम क्या है?",
    "my name is": "मेरा नाम ... है",
    "where are you going": "आप कहाँ जा रहे हैं?",
    "i am going home": "मैं घर जा रहा हूँ",
    "do you speak hindi": "क्या आप हिंदी बोलते हैं?",
    "i don’t understand": "मैं नहीं समझा",
    "how old are you": "आपकी उम्र क्या है?",
    "i am hungry": "मुझे भूख लगी है",
    "i am thirsty": "मुझे प्यास लगी है",
    "i am tired": "मैं थक गया हूँ",

    // Travel & Daily Life
    "where is the bathroom": "बाथरूम कहाँ है?",
    "how much is this": "यह कितने का है?",
    "i need water": "मुझे पानी चाहिए",
    "let’s go": "चलो चलते हैं",
    "see you tomorrow": "कल मिलते हैं",
    "good luck": "शुभकामनाएँ",
    "take care": "ख़्याल रखना",
    "i love india": "मुझे भारत से प्यार है",

    // Feelings
    "i am happy": "मैं खुश हूँ",
    "i am sad": "मैं दुखी हूँ",
    "i am angry": "मैं गुस्से में हूँ",
    "i am excited": "मैं उत्साहित हूँ"
    };

    if (text in dictionary) {
        alert(dictionary[text]);
    } else {
        alert("❌ Translation not available (demo). Try: hello, good morning, thank you, good night, how are you");
    }
});

// ✅ Calculator
document.getElementById("calcBtn").addEventListener("click", () => {
    try {
        let result = eval(document.getElementById("calcInput").value);
        alert("Result: " + result);
    } catch {
        alert("Invalid expression!");
    }
});

// ✅ Save Note (LocalStorage)
document.getElementById("saveNoteBtn").addEventListener("click", () => {
    let note = document.getElementById("noteInput").value;
    if (note.trim() !== "") {
        let notes = JSON.parse(localStorage.getItem("notes")) || [];
        notes.push(note);
        localStorage.setItem("notes", JSON.stringify(notes));
        alert("Note saved!");
    }
});

document.getElementById("showNoteBtn").addEventListener("click", () => {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    alert("Your Notes:\n" + notes.join("\n"));
});

// ✅ Wikipedia
document.getElementById("wikiBtn").addEventListener("click", () => {
    let query = document.getElementById("wikiInput").value;
    if (query.trim() !== "") {
        window.open(`https://en.wikipedia.org/wiki/${encodeURIComponent(query)}`, "_blank");
    }
});

// ✅ Shutdown / Restart (Simulation)
document.getElementById("shutdownBtn").addEventListener("click", () => {
    alert("⚠️ System shutdown simulated. (Real shutdown requires backend)");
});

document.getElementById("restartBtn").addEventListener("click", () => {
    alert("🔄 System restart simulated. (Real restart requires backend)");
});

// ✅ Open App Smart (Sites)
document.getElementById("appBtn").addEventListener("click", () => {
    let app = document.getElementById("appInput").value.toLowerCase();
    const apps = {
        "gmail": "https://mail.google.com",
        "youtube": "https://youtube.com",
        "google": "https://google.com",
        "drive": "https://drive.google.com",
         "facebook": "https://facebook.com",
    "twitter": "https://twitter.com",
    "instagram": "https://instagram.com",
    "linkedin": "https://linkedin.com",
    "whatsapp": "https://web.whatsapp.com",
    "telegram": "https://web.telegram.org",
    "reddit": "https://reddit.com",
    "amazon": "https://amazon.com",
    "flipkart": "https://flipkart.com",
    "netflix": "https://netflix.com",
    "spotify": "https://open.spotify.com",
    "zoom": "https://zoom.us",
    "github": "https://github.com",
    "stackoverflow": "https://stackoverflow.com",
    "wikipedia": "https://wikipedia.org",
    "chatgpt": "https://chat.openai.com"
    };
    if (apps[app]) {
        window.open(apps[app], "_blank");
    } else {
        alert("App not found!");
    }
});
