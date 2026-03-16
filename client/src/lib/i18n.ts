export type Language = "en" | "he" | "fr";

export const translations = {
  en: {
    // App name
    appName: "Story It",
    appTagline: "AI-powered writing for the modern story tellers",
    footerCredit: "Vibe coding by Nadav Raviv © 2026",

    // Nav
    getStarted: "Get Started",
    backToHome: "Back to Home",
    back: "Back",

    // Home page
    heroBadge: "AI-Powered Writing Assistant",
    shareButton: "Share",
    heroTitle1: "Need some help crafting",
    heroTitle2: "a story?",
    heroSubtitle: "Gather your scattered ideas across plot, characters, dialogue, and more. Let AI intelligently weave them into a compelling narrative that brings your vision to life.",
    startWriting: "Start",
    learnMore: "Learn",
    kidsButton: "Let your kid... craft a bedtime story tonight!",
    kidsBack: "Back",
    kidsNavTitle: "Bedtime Story Maker",
    kidsHeroTitle: "Every night you read a bedtime story.",
    kidsHeroSubtitle1: "Tonight, you",
    kidsHeroCreate: "create",
    kidsHeroSubtitle2: "one! ✨",
    kidsFormSubtitle: "Answer 3 fun questions and AI will craft your very own bedtime story!",
    kidsHeroLabel: "🦸 Who is your hero?",
    kidsHeroExample: 'e.g. "A brave little rabbit named Luna"',
    kidsHeroPlaceholder: "Describe your hero...",
    kidsSettingLabel: "🏰 Where does the story happen?",
    kidsSettingExample: 'e.g. "A magical forest where the trees can talk"',
    kidsSettingPlaceholder: "Describe the magical place...",
    kidsAdventureLabel: "⚡ What is the adventure?",
    kidsAdventureExample: 'e.g. "Luna must find the missing rainbow before sunrise"',
    kidsAdventurePlaceholder: "What happens in the story?",
    kidsMagicalFriendLabel: "✨ A magical friend?",
    kidsMagicalFriendOptional: "(optional)",
    kidsMagicalFriendExample: 'e.g. "A wise old owl named Oliver"',
    kidsMagicalFriendPlaceholder: "Any special creature or friend?",
    kidsGenerateBtn: "Create My Bedtime Story! 🌙",
    kidsWordCountNote: "📖 The story will be about 200 words — perfect for bedtime!",
    kidsGeneratingTitle: "The magic is happening...",
    kidsGeneratingSubtitle: "AI is weaving your bedtime story! ✨",
    kidsStoryTitle: "Your Bedtime Story",
    kidsAudioLoading: "Preparing audio...",
    kidsAudioStop: "Stop Reading",
    kidsAudioPlay: "Read Aloud to Me",
    kidsAudioPlayAgain: "Play Again",
    kidsAudioNote: "🎙️ AI will read your story in a calm, soothing bedtime voice",
    kidsNewStory: "Create a New Story",
    kidsError: "Oops! Something went wrong. Try again!",
    kidsAudioError: "Could not load audio. Please try again.",
    wantToAddFlavor: "Want to add flavor?",
    getStartedNow: "Get Started Now",

    // Benefits
    whyTitle: "Why Story It?",
    whySubtitle: "Everything you need to transform ideas into polished drafts",
    benefit1Title: "Learn Story Craft",
    benefit1Desc: "Explore 10 essential story ingredients with detailed explanations. Understand pacing, dialogue, conflict, symbolism, and more.",
    benefit2Title: "Organize Ideas",
    benefit2Desc: "Capture every idea across categories. No more scattered notes. Everything stays organized in one place.",
    benefit3Title: "Generate Instantly",
    benefit3Desc: "AI weaves all your ideas into a cohesive first draft. Edit, refine, and make it yours.",
    benefit4Title: "You're in Control",
    benefit4Desc: "You set the narrative, the tempo, and the characters. The AI follows your lead — no random creative anymore.",

    // How it works
    howTitle: "How It Works",
    howSubtitle: "Four simple steps to transform ideas into a finished draft",
    phase1Title: "📚 Ingredients",
    phase1Desc: "Explore 10 story ingredients with detailed guides. Learn about pacing, dialogue, conflict, and more to understand story craft.",
    phase2Title: "🍳 Cooking",
    phase2Desc: "Add your ideas to each ingredient category. Organize thoughts on plot, characters, dialogue, and everything else. Then generate your story.",
    phase3Title: "🔥 Spice Up",
    phase3Desc: "Fine-tune the mood, pace, and ending of your AI draft using flavour sliders. Regenerate until it feels just right.",
    phase4Title: "👀 Preview",
    phase4Desc: "Review the AI draft. Edit and refine it to match your vision. Save as your first draft and export as PDF.",
    howFooter: "Jump between steps anytime. Generate multiple drafts. Your creative control, AI assistance.",

    // FAQ
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Everything you need to know about Story It",
    faqs: [
      {
        id: "1",
        question: "What is Story It?",
        answer: "Story It is an AI-powered writing assistant that helps you organize your story ideas and weave them into a cohesive narrative. Instead of managing scattered notes, you gather ideas across different story ingredients (plot, characters, dialogue, world-building, etc.), and AI creates a draft narrative that brings everything together."
      },
      {
        id: "2",
        question: "How does the 3-phase workflow work?",
        answer: "Step 1 (Ingredients): Learn about 10 essential story elements. Step 2 (Cooking): Add your ideas to each ingredient category. Step 3 (Preview): Review the AI-generated draft, edit it, and save as your first draft. You can jump between phases anytime to refine your story."
      },
      {
        id: "3",
        question: "Can I edit the AI-generated story?",
        answer: "Absolutely! The AI draft is just a starting point. In the Preview phase, you can rewrite any part of the story. Make it yours before saving."
      },
      {
        id: "4",
        question: "What story ingredients are included?",
        answer: "Story It guides you through 10 essential ingredients: Pacing, Dialogue, Conflict, World-Building, Point of View, Symbolism, Theme, Sensory Details, Tension & Stakes, and Character Arc. Each has detailed explanations to help you craft richer stories."
      },
      {
        id: "5",
        question: "Can I generate multiple drafts?",
        answer: "Yes! After saving your first draft, you can return to the Cooking phase, add more ideas, adjust the word count, and generate a new draft. You can create as many versions as you want."
      },
      {
        id: "6",
        question: "How do I export my story?",
        answer: "Story It lets you save your finalized draft as a PDF. You can do this from the Preview phase or your dashboard."
      },
      {
        id: "7",
        question: "Which AI model does Story It use?",
        answer: "Story It uses GPT-5.2, OpenAI's latest model, to generate your story drafts. It's one of the most powerful language models available, ensuring high-quality, creative, and coherent narratives from your ideas."
      }
    ],

    // CTA
    ctaTitle: "Ready to cook your story?",
    ctaSubtitle: "Start with the 3-steps workflow. Gather ideas, let AI weave them together, and refine your masterpiece.",

    // Dashboard
    yourDrafts: "Your Drafts",
    dashboardSubtitle: "Create a new draft and use the 3-phase workflow to weave your ideas into a complete story.",
    startNewStory: "Start a New Story",
    noStoriesTitle: "No stories yet",
    noStoriesDesc: "Every great masterpiece begins with a single idea. Create your first book to get started.",
    writeFirstIdea: "Write your first idea",
    storyReady: "Story Ready",
    deleteStoryTitle: "Delete this story?",
    deleteStoryDesc: "This will permanently delete \"{title}\" and all its associated notes and generated stories. This action cannot be undone.",
    cancel: "Cancel",
    delete: "Delete",

    // Book Editor phases
    ingredients: "Ingredients",
    cooking: "Cooking",
    preview: "Preview",
    flavours: "Spice Up",
    library: "Library",

    // Ingredients phase
    ingredientsGuideTitle: "Story Ingredients Guide",
    ingredientsGuideSubtitle: "Learn about the 10 essential ingredients of great storytelling. Click the \"!\" to read more about each.",
    letsStartCooking: "Let's start cooking!",

    // Cooking phase
    addNewIdea: "Add New Idea",
    addNewIdeaHint: "Don't forget to label your idea — pre Submit.",
    typeIdeaPlaceholder: "Type your idea here...",
    submitIdea: "Submit Idea",
    noIdeasYet: "No ideas yet.",
    wordCount: "Word Count",
    wordCountLabel: "Choose Word Count",
    generateStory: "Generate Story",
    ideaAdded: "Idea added",
    failedAddIdea: "Failed to add idea",
    failedDeleteIdea: "Failed to delete idea",

    // Preview phase
    yourAIDraft: "Your AI Draft",
    backToCooking: "← Back to Cooking",
    saveAsFirstDraft: "Save as First Draft",
    storySaved: "Story saved as first draft",
    failedSave: "Failed to save draft",

    // Library phase
    yourStoryLibrary: "📚 Your Story Library",
    allSavedDrafts: "All your saved story drafts",
    firstDraft: "First Draft",
    noStoriesLibrary: "No stories yet",
    noStoriesLibraryDesc: "Generate your first story in the Cooking phase to see it here.",
    startCooking: "Start Cooking",
    edit: "Edit",

    // Flavours phase
    addFlavoursTitle: "🌶️ Add Flavours to Your Story",
    addFlavoursSubtitle: "Adjust the sliders to reshape your story's tone, pace, and ending — then regenerate.",
    toneLabel: "Tone",
    toneSad: "😢 Sad",
    toneFunny: "😄 Funny",
    paceLabel: "Pace",
    paceSlower: "🐢 Slower plot",
    paceFaster: "🚀 Faster pace",
    endingLabel: "Ending",
    endingOpen: "🌅 Open ending",
    endingSurprise: "💥 Big surprise!",
    regenerateWithFlavours: "Regenerate with Flavours",
    saveToLibrary: "Save to Library",
    flavoursNoDraft: "You need to generate a story first before adding flavours.",
    flavoursGoToCooking: "Go to Cooking",

    // Categories
    categories: {
      plot: "📖 Birdeye View Plot",
      characters: "🎭 Characters",
      styling: "🎨 Styling",
      research: "🔍 Research",
      pacing: "⏱️ Pacing",
      dialogue: "💬 Dialogue",
      conflict: "⚔️ Conflict",
      worldbuilding: "🌍 World-Building",
      pointofview: "👁️ Point of View",
      symbolism: "🔮 Symbolism",
      theme: "💡 Theme",
      sensorydetails: "👃 Sensory Details",
      tension: "⚡ Tension & Stakes",
      characterarc: "🌱 Character Arc",
    },

    // Story ingredients
    ingredients_data: [
      {
        id: "plot",
        title: "📖 Birdeye View Plot",
        description: "The plot is the sequence of events that make up your story — the 'what happens.' A strong plot has a clear arc: an inciting incident that disrupts the normal world, rising action that escalates tension, a climax where everything comes to a head, and a resolution. But plot alone doesn't make a story great — it must be driven by character choices and desires. Think of plot as the skeleton: it gives structure, but what brings it to life is everything else layered on top.",
        example: "e.g. A retired detective receives an anonymous letter containing details only the real killer would know — about her own husband's unsolved murder 10 years ago..."
      },
      {
        id: "characters",
        title: "🎭 Characters",
        description: "Characters are the heart of your story. Readers follow them, root for them, and see the world through their eyes. A compelling character has wants (surface goals), needs (deeper truths they must discover), flaws (human imperfections), and contradictions (they aren't consistent, just like real people). Secondary characters should exist for a reason — they reveal something about the protagonist or move the plot forward. Remember: even antagonists believe they're the hero of their own story.",
        example: "e.g. Maya, 34, a marine biologist who secretly writes romance novels. Fiercely independent but terrified of intimacy. Her dog, Plato, understands her better than any human..."
      },
      {
        id: "styling",
        title: "🎨 Styling",
        description: "Style is your unique voice on the page — the sum of your word choices, sentence rhythms, use of imagery, and tone. Some writers use sparse, declarative sentences (Hemingway). Others write in long, looping, associative prose (Woolf). Neither is better — consistency and intention are what matter. Styling also encompasses genre conventions: literary fiction, thriller, romance each carry different reader expectations. Your style should serve your story's emotional needs, not be imposed upon it.",
        example: "e.g. Dark and lyrical, like Cormac McCarthy — sparse punctuation, poetic landscape descriptions, no dialogue tags. Or warm and witty like Nora Ephron..."
      },
      {
        id: "research",
        title: "🔍 Research",
        description: "Research grounds your story in credibility. Whether you're writing historical fiction, a medical thriller, or a contemporary drama set in a specific city, readers notice when details ring false. Research doesn't mean including everything you learn — it means knowing enough to choose the right details. One authentic, specific detail is worth ten vague ones. Keep a research file as you write, tracking facts, names, dates, places. The goal is confidence: when you know your world, your writing becomes assured.",
        example: "e.g. Set in 1940s Paris — I've researched wartime ration books, the geography of Montmartre, slang used by the French Resistance, and typical café menus of the era..."
      },
      {
        id: "pacing",
        title: "⏱️ Pacing",
        description: "Pacing is the art of controlling *time* — deciding what to linger on and what to rush past. A long, slow sentence does something different to a reader than a short one. A scene that stretches across three pages tells the reader: *this moment matters*. A scene compressed into a single line says: *we're moving, keep up*. In a short story, pacing is everything — because you have so little space. Learn to trust white space, the well-placed line break, the paragraph that ends before the reader expects it to. Pacing is how you make a reader lean forward.",
        example: "e.g. The opening chapter should feel slow, dreamlike. Once she discovers the truth, chapters get shorter and shorter — almost breathless by the final act..."
      },
      {
        id: "dialogue",
        title: "💬 Dialogue",
        description: "Dialogue reveals character through speech patterns, vocabulary, and what remains unsaid. Great dialogue is never just exposition — it moves the story forward while showing relationships between characters. Listen to how real people speak: their rhythms, interruptions, repetitions. But written dialogue is *not* real speech — it's heightened, more purposeful. Every line should either reveal character, advance plot, or both. Silence and subtext matter as much as words spoken aloud.",
        example: "e.g. The father and son never argue directly — they talk about football, weather, anything except what's actually wrong. The tension lives in what isn't said..."
      },
      {
        id: "conflict",
        title: "⚔️ Conflict",
        description: "Conflict is the engine of your story. It can be external (person vs. person, person vs. environment) or internal (person vs. self). The best stories layer conflicts — a character fighting against an antagonist while battling inner doubt creates depth. Your conflict must be clear, meaningful, and escalate as the story progresses. Without real stakes and struggle, readers disengage. Make your character work for every inch of progress.",
        example: "e.g. She wants to expose the pharmaceutical fraud, but the key witness is her terminally ill mother — who took part in the cover-up to pay for her own treatment..."
      },
      {
        id: "worldbuilding",
        title: "🌍 World-Building",
        description: "World-building establishes the rules, geography, history, and culture of your story's setting — whether it's a realistic present-day town or an entirely invented realm. Readers need enough detail to feel immersed but not so much that it overwhelms narrative. Show the world through action and character experience rather than exposition. The best world-building feels inevitable, as if this place couldn't exist any other way. Details should serve the story, not distract from it.",
        example: "e.g. A coastal city where all music was banned 50 years ago after a sound-based weapon destroyed the harbor. People hum only in private, and melody is a form of rebellion..."
      },
      {
        id: "pointofview",
        title: "👁️ Point of View",
        description: "Point of view is the lens through which readers experience your story. First person ('I') creates intimacy but limits what readers can know. Third person limited (following one character's thoughts) balances intimacy with flexibility. Third person omniscient (narrator knows everything) risks distance but allows broad perspective. Each choice shapes what information readers have and when they learn it. Choose deliberately — your POV determines tension, surprise, and connection.",
        example: "e.g. POV can be from any of your characters — or even one character's dog! A cat narrating the family's collapse gives a detached, ironic lens no human narrator could..."
      },
      {
        id: "symbolism",
        title: "🔮 Symbolism",
        description: "Symbols are objects, actions, or settings that carry meaning beyond their literal form. A rainstorm might represent emotional turmoil. A locked door might represent barriers to truth. Effective symbols work on multiple levels and resonate with the story's themes without feeling forced. Don't over-explain symbols — let readers discover them. The best symbolism operates subtly, felt rather than analyzed. It deepens meaning without drawing attention to itself.",
        example: "e.g. A cracked wristwatch that stopped at 3:17 — the exact time her brother died. She still wears it. Every scene it appears, something is about to break..."
      },
      {
        id: "theme",
        title: "💡 Theme",
        description: "Theme is what your story is *about* — the central idea or question you're exploring. It's not the plot (what happens) but the meaning beneath it. A story about a failed relationship might explore themes of loss, resilience, or the nature of connection. Strong themes emerge naturally from character and plot rather than being imposed from above. Avoid being preachy — let readers discover the theme through the story itself. The best themes are complex, allowing multiple interpretations.",
        example: "e.g. The story asks: can you truly forgive someone who never apologized? Every subplot tests a different answer — the sister says yes, the mother says no, the protagonist doesn't know..."
      },
      {
        id: "sensorydetails",
        title: "👃 Sensory Details",
        description: "Sensory details — sight, sound, smell, taste, touch — bring a story alive. Rather than telling readers a character is nervous, show their clammy hands, racing heartbeat, the taste of copper in their mouth. Specific sensory details are more powerful than generic ones. 'The scent of burnt coffee and old paper filled the office' is stronger than 'the office smelled bad.' Sensory writing engages readers' bodies and emotions. It's the difference between reading about an experience and *feeling* it.",
        example: "e.g. The smell of her grandmother's kitchen — cinnamon, burnt sugar, and something medicinal — floods back every time she's afraid. It means both safety and loss at once..."
      },
      {
        id: "tension",
        title: "⚡ Tension & Stakes",
        description: "Tension keeps readers turning pages. It's the uncertainty of whether a character will achieve their goal, survive a threat, or overcome an obstacle. Stakes are what the character stands to lose — emotionally, physically, or spiritually. High stakes don't always mean life-and-death; emotional stakes can be just as powerful. Build tension through obstacles, delays, and reversals. Let readers worry about your characters. Make them care about the outcome, and tension becomes irresistible.",
        example: "e.g. He knows the building will be demolished at noon. She's trapped in the basement. He has one hour, no phone signal, and the foreman won't believe him..."
      },
      {
        id: "characterarc",
        title: "🌱 Character Arc",
        description: "A character arc is the transformation a character undergoes through the story. They begin with one worldview, face challenges that test their beliefs, and emerge changed. The most satisfying arcs feel earned — the character must *work* for their growth. Not every character needs a dramatic arc, but your protagonist usually does. The change should be internal (how they see themselves or the world) and/or external (their circumstances or status). Arcs show why the journey matters.",
        example: "e.g. She begins as someone who says yes to everything — terrified of disappointment. By the end, she learns that 'no' can be the most loving thing you say to someone..."
      }
    ],

    // Language picker
    language: "Language",
    languages: { en: "English", he: "עברית", fr: "Français" },
  },

  he: {
    // App name
    appName: "Story It",
    appTagline: "כתיבה מבוססת AI לכותב המודרני",
    footerCredit: "הופק ע\"י נדב רביב © 2026",

    // Nav
    getStarted: "קדימה",
    backToHome: "חזרה לדף הבית",
    back: "חזרה",

    // Home page
    heroBadge: "עוזר כתיבה מבוסס בינה מלאכותית",
    shareButton: "שתפו אחרים",
    heroTitle1: "צריכים עזרה לתפור סיפור?",
    heroTitle2: "",
    heroSubtitle: "תארגנו את כל הרעיונות המפוזרים שלכם על עלילה, דמויות, דיאלוג ועוד.\nתנו ל-AI לתפור אותם לנרטיב מרתק שמביא את החזון שלכם לחיים.",
    startWriting: "שנתחיל?",
    learnMore: "אני רוצה ללמוד",
    kidsButton: "תנו לילד שלכם לכתוב סיפור לפני השינה!",
    kidsBack: "חזרה",
    kidsNavTitle: "יוצר סיפורי לילה",
    kidsHeroTitle: "כל לילה אתם קוראים סיפור לפני השינה.",
    kidsHeroSubtitle1: "הלילה, אתם",
    kidsHeroCreate: "יוצרים",
    kidsHeroSubtitle2: "אותו! ✨",
    kidsFormSubtitle: "ענו על 3 שאלות כיפיות וה-AI יכתוב את סיפור הלילה שלכם!",
    kidsHeroLabel: "🦸 מי הגיבור שלכם?",
    kidsHeroExample: 'לדוגמה: "ארנב אמיץ קטן בשם לונה"',
    kidsHeroPlaceholder: "תארו את הגיבור...",
    kidsSettingLabel: "🏰 היכן מתרחש הסיפור?",
    kidsSettingExample: 'לדוגמה: "יער קסום שבו העצים מדברים"',
    kidsSettingPlaceholder: "תארו את המקום הקסום...",
    kidsAdventureLabel: "⚡ מה ההרפתקה?",
    kidsAdventureExample: 'לדוגמה: "לונה צריכה למצוא את הקשת הנעלמת לפני הזריחה"',
    kidsAdventurePlaceholder: "מה קורה בסיפור?",
    kidsMagicalFriendLabel: "✨ חבר קסום?",
    kidsMagicalFriendOptional: "(לא חובה)",
    kidsMagicalFriendExample: 'לדוגמה: "ינשוף חכם ישיש בשם אוליבר"',
    kidsMagicalFriendPlaceholder: "יצור מיוחד או חבר?",
    kidsGenerateBtn: "צרו לי סיפור לפני השינה! 🌙",
    kidsWordCountNote: "📖 הסיפור יהיה בערך 200 מילים — מושלם לשינה!",
    kidsGeneratingTitle: "הקסם קורה...",
    kidsGeneratingSubtitle: "ה-AI טווה את סיפור הלילה שלכם! ✨",
    kidsStoryTitle: "סיפור הלילה שלכם",
    kidsAudioLoading: "מכין את האודיו...",
    kidsAudioStop: "הפסק קריאה",
    kidsAudioPlay: "קראו לי את הסיפור",
    kidsAudioPlayAgain: "נגן שוב",
    kidsAudioNote: "🎙️ ה-AI יקרא את הסיפור בקול רגוע ומרגיע לפני השינה",
    kidsNewStory: "צרו סיפור חדש",
    kidsError: "אופס! משהו השתבש. נסו שוב!",
    kidsAudioError: "לא ניתן לטעון את האודיו. נסו שוב.",
    wantToAddFlavor: "רוצים להוסיף תיבול?",
    getStartedNow: "התחל עכשיו",

    // Benefits
    whyTitle: "למה צריך את זה?",
    whySubtitle: "כל מה שצריך כדי להפוך רעיונות לדראפטים מלוטשים",
    benefit1Title: "למדו את מלאכת הסיפור",
    benefit1Desc: "גלו 10 מרכיבי סיפור חיוניים עם הסברים מפורטים. תבינו מה  הקצב, הדיאלוג, הקונפליקט, סמליות ועוד.",
    benefit2Title: "ארגנו רעיונות",
    benefit2Desc: "תעדו כל רעיון לפי קטגוריה. אין יותר פתקים מפוזרים — הכל מאורגן במקום אחד.",
    benefit3Title: "קבלו במיידית",
    benefit3Desc: "הבינה המלאכותית תתפור את כל הרעיונות שלכם לטיוטה ראשונה. ערכו, שפצו והפכו אותה לשלכם.",
    benefit4Title: "אתם בשליטה",
    benefit4Desc: "אתם קובעים את הנרטיב, הקצב והדמויות — ה-AI עוקב אחרי הנרטיב שלכם, לא להיפך.",

    // How it works
    howTitle: "איך זה עובד",
    howSubtitle: "ארבעה שלבים פשוטים להפיכת רעיונות לטיוטה מוכנה",
    phase1Title: "📚 מרכיבים",
    phase1Desc: "תבינו את 10 מרכיבי סיפור עם מדריכים מפורטים. למדו על קצב, דיאלוג, קונפליקט ועוד.",
    phase2Title: "🍳 בישול",
    phase2Desc: "הוסף רעיונות לכל רכיב. ארגנו מחשבות על עלילה, דמויות, דיאלוג וכל השאר. לאחר מכן צרו את הסיפור שלכם.",
    phase3Title: "🔥 תיבול",
    phase3Desc: "כווננו את המצב הרוח, הקצב והסיום של הטיוטה שלכם באמצעות סליידרים. חזרו על האוטומציה עד שמרגיש בדיוק נכון.",
    phase4Title: "👀 תצוגה מקדימה",
    phase4Desc: "תעיפו מבט על הטיוטה שנוצרה על ידי AI. ערכו ושכללו אותה בהתאם לחזון שלכם. שמרו כטיוטה ראשונה ושתפו משפחברים ב-PDF שיקראו ויתנו לכם פידבק.",
    howFooter: "עבור בין שלבים בכל עת. צרו מספר טיוטות. קבלו שליטה מלאה ביצירתיות שלכם, בסיוע של AI.",

    // FAQ
    faqTitle: "שאלות נפוצות",
    faqSubtitle: "כל מה שצריך לדעת על סטורי איט",
    faqs: [
      {
        id: "1",
        question: "מה זה סטורי איט?",
        answer: "סטורי איט הוא עוזר כתיבה מבוסס בינה מלאכותית שעוזר לך לארגן את רעיונות הסיפור שלך ולארוג אותם לנרטיב קוהרנטי. במקום לנהל פתקים מפוזרים, אתה אוסף רעיונות לפי מרכיבי סיפור שונים (עלילה, דמויות, דיאלוג, בניית עולם וכו'), ו-AI יוצר נרטיב טיוטה שמאחד הכל יחד."
      },
      {
        id: "2",
        question: "איך עובד תהליך העבודה בשלושה שלבים?",
        answer: "שלב 1 (מרכיבים): למד על 10 יסודות סיפור חיוניים. שלב 2 (בישול): הוסף רעיונות לכל קטגוריית מרכיב. שלב 3 (תצוגה מקדימה): סקור את הטיוטה שנוצרה על ידי AI, ערוך אותה ושמור כטיוטה ראשונה. אפשר לעבור בין השלבים בכל עת לשכלל את הסיפור. וגם הוספנו שלב תיבלון שתוכלו לשפץ את הסיפור שלכם גם אחרי הבישול."
      },
      {
        id: "3",
        question: "האם אפשר לערוך את הסיפור שנוצר על ידי AI?",
        answer: "בהחלט! טיוטת ה-AI היא רק נקודת התחלה. בשלב התצוגה המקדימה, אפשר לשכתב כל חלק בסיפור. הפוך אותו לשלך לפני השמירה."
      },
      {
        id: "4",
        question: "אילו מרכיבי סיפור כלולים?",
        answer: "סטורי איט מנחה אותך דרך 10 מרכיבים חיוניים: קצב, דיאלוג, קונפליקט, בניית עולם, נקודת מבט, סמליות, נושא, פרטים חושיים, מתח וסיכונים, ועקומת דמות. לכל אחד הסברים מפורטים שיעזרו לך ליצור סיפורים עשירים יותר."
      },
      {
        id: "5",
        question: "האם אפשר ליצור מספר טיוטות?",
        answer: "כן! לאחר שמירת הטיוטה הראשונה, אפשר לחזור לשלב הבישול, להוסיף עוד רעיונות, לשנות את מספר המילים וליצור טיוטה חדשה. אפשר ליצור כמה גרסאות שרוצים."
      },
      {
        id: "6",
        question: "איך מייצאים את הסיפור?",
        answer: "סטורי איט מאפשר לשמור את הטיוטה הסופית כ-PDF. אפשר לעשות זאת משלב התצוגה המקדימה או מלוח הבקרה."
      },
      {
        id: "7",
        question: "איזה מודל AI מפעיל את סטורי איט?",
        answer: "סטורי איט משתמש ב-GPT-5.2, המודל העדכני ביותר של OpenAI, ליצירת טיוטות הסיפור שלך. מדובר באחד ממודלי השפה החזקים ביותר הקיימים, המבטיח נרטיבים יצירתיים וקוהרנטיים באיכות גבוהה מהרעיונות שלך."
      }
    ],

    // CTA
    ctaTitle: "מוכן לתפור את הסיפור שלך?",
    ctaSubtitle: "התחל עם תהליך העבודה בשלושה שלבים. אסוף רעיונות, תן ל-AI לארוג אותם יחד, ושכלל את יצירת המופת שלך.",

    // Dashboard
    yourDrafts: "מדף הסקיצות",
    dashboardSubtitle: "צרו טיוטה חדשה והשתמשו בתהליך העבודה בשלושה שלבים לתפור רעיונות לסיפור שלם.",
    startNewStory: "התחילו סיפור חדש",
    noStoriesTitle: "אין סיפורים עדיין",
    noStoriesDesc: "כל יצירת מופת גדולה מתחילה ברעיון אחד. צור את הספר הראשון שלך כדי להתחיל.",
    writeFirstIdea: "כתוב את הרעיון הראשון שלך",
    storyReady: "הסיפור מוכן",
    deleteStoryTitle: "למחוק את הסיפור הזה?",
    deleteStoryDesc: "פעולה זו תמחק לצמיתות את \"{title}\" וכל ההערות והסיפורים שנוצרו המשויכים אליו. לא ניתן לבטל פעולה זו.",
    cancel: "ביטול",
    delete: "מחק",

    // Book Editor phases
    ingredients: "מרכיבים",
    cooking: "בישול",
    preview: "תצוגה מקדימה",
    flavours: "תיבול",
    library: "ספרייה",

    // Ingredients phase
    ingredientsGuideTitle: "מדריך מרכיבי הסיפור",
    ingredientsGuideSubtitle: "למדו על 10 המרכיבים החיוניים של סיפור טוב. לחצו על כל מרכיב לקרוא עוד על כל אחד.",
    letsStartCooking: "בואו נתחיל לבשל!",

    // Cooking phase
    addNewIdea: "הוסיפו רעיון חדש",
    addNewIdeaHint: "אל תשכחו לתייג את הרעיון — לפני הוספה.",
    typeIdeaPlaceholder: "הקלד את הרעיון שלך כאן...",
    submitIdea: "הוסיפו רעיון",
    noIdeasYet: "אין רעיונות עדיין.",
    wordCount: "מספר מילים",
    wordCountLabel: "בחרו את כמות המילים",
    generateStory: "צור סיפור",
    ideaAdded: "רעיון נוסף",
    failedAddIdea: "הוספת הרעיון נכשלה",
    failedDeleteIdea: "מחיקת הרעיון נכשלה",

    // Preview phase
    yourAIDraft: "הטיוטה שנוצרה על ידי AI",
    backToCooking: "← חזור לבישול",
    saveAsFirstDraft: "שמור כטיוטה ראשונה",
    storySaved: "הסיפור נשמר כטיוטה ראשונה",
    failedSave: "שמירת הטיוטה נכשלה",

    // Library phase
    yourStoryLibrary: "📚 ספריית הסיפורים שלך",
    allSavedDrafts: "כל טיוטות הסיפורים השמורות שלך",
    firstDraft: "טיוטה ראשונה",
    noStoriesLibrary: "אין סיפורים עדיין",
    noStoriesLibraryDesc: "צור את הסיפור הראשון שלך בשלב הבישול כדי לראותו כאן.",
    startCooking: "התחל לבשל",
    edit: "ערוך",

    // Flavours phase
    addFlavoursTitle: "🌶️ הוסיפו תיבול לסיפור שלכם",
    addFlavoursSubtitle: "הזיזו את הסליידרים למטה -  כדי לעצב מחדש את הטון, הקצב והסיום של הסיפור — ואז צרו מחדש.",
    toneLabel: "טון",
    toneSad: "😢 עצוב",
    toneFunny: "😄 מצחיק",
    paceLabel: "קצב",
    paceSlower: "🐢 עלילה איטית",
    paceFaster: "🚀 קצב מהיר",
    endingLabel: "סיום",
    endingOpen: "🌅 סיום פתוח",
    endingSurprise: "💥 הפתעה גדולה!",
    regenerateWithFlavours: "צרו מחדש עם תיבול",
    saveToLibrary: "שמרו לספרייה",
    flavoursNoDraft: "עליכם לצור סיפור תחילה לפני הוספת תיבול.",
    flavoursGoToCooking: "עברו לבישול",

    // Categories
    categories: {
      plot: "📖 עלילה כללית",
      characters: "🎭 דמויות",
      styling: "🎨 סגנון",
      research: "🔍 מחקר",
      pacing: "⏱️ קצב",
      dialogue: "💬 דיאלוג",
      conflict: "⚔️ קונפליקט",
      worldbuilding: "🌍 בניית עולם",
      pointofview: "👁️ נקודת מבט",
      symbolism: "🔮 סמליות",
      theme: "💡 נושא",
      sensorydetails: "👃 פרטים חושיים",
      tension: "⚡ מתח וסיכונים",
      characterarc: "🌱 עקומת דמות",
    },

    // Story ingredients
    ingredients_data: [
      {
        id: "plot",
        title: "📖 עלילה כללית",
        description: "העלילה היא רצף האירועים המרכיבים את הסיפור שלך — ה'מה קורה'. לעלילה חזקה יש קשת ברורה: אירוע מניע שמשבש את העולם הרגיל, עלייה בעצימות המתח, שיא שבו הכל מגיע לנקודת מפנה, ופתרון. אבל עלילה לבדה אינה מספיקה — היא חייבת להיות מונעת על ידי בחירות ורצונות של הדמויות. חשבו על העלילה כעל שלד: היא נותנת מבנה, אך מה שמחייה אותה הוא כל השאר שמונח מעליה.",
        example: "לדוגמה: בלשת בדימוס מקבלת מכתב אנונימי עם פרטים שרק הרוצח האמיתי יכול לדעת — על רצח בעלה שנותר פתוח לפני 10 שנים..."
      },
      {
        id: "characters",
        title: "🎭 דמויות",
        description: "הדמויות הן לב הסיפור שלך. הקוראים עוקבים אחריהן, מאחלים להן, ורואים את העולם דרך עיניהן. לדמות מרתקת יש רצונות (מטרות על פני השטח), צרכים (אמיתות עמוקות שעליה לגלות), פגמים (חולשות אנושיות), וסתירות (היא אינה עקבית, בדיוק כמו אנשים אמיתיים). דמויות משניות צריכות להתקיים מסיבה — הן חושפות משהו על הגיבור או מקדמות את העלילה. זכרו: אפילו האנטגוניסטים מאמינים שהם הגיבורים בסיפור שלהם.",
        example: "לדוגמה: מיה, 34, ביולוגית ים שבסתר כותבת רומנים. עצמאית לחלוטין אך מפחדת ממחויבות. הכלב שלה, אפלטון, מבין אותה יותר מכל אדם..."
      },
      {
        id: "styling",
        title: "🎨 סגנון",
        description: "סגנון הוא הקול הייחודי שלך בדף — סכום בחירות המילים, קצבי המשפטים, שימוש בדימויים, ומנעד הרגש. יש סופרים המשתמשים במשפטים קצרים ועניינים, ואחרים כותבים בפרוזה ארוכה ורב-אסוציאטיבית. אף אחד אינו עדיף — עקביות וכוונתיות הם הקובעים. הסגנון כולל גם מוסכמות ז'אנר: פרוזה ספרותית, מותחן, רומנטיקה — לכל אחד ציפיות קורא שונות. הסגנון צריך לשרת את הצרכים הרגשיים של הסיפור, ולא להיכפות עליו.",
        example: "לדוגמה: כהה ולירי, כמו עמוס עוז — משפטים קצרים, תיאורי נוף פואטיים. או חם ומצחיק כמו אפרים קישון..."
      },
      {
        id: "research",
        title: "🔍 מחקר",
        description: "מחקר מעניק לסיפור שלך אמינות. בין אם אתם כותבים פיקציה היסטורית, מותחן רפואי, או דרמה עכשווית שמתרחשת בעיר ספציפית — הקוראים מבחינים כשפרטים נשמעים לא אמיתיים. מחקר אינו אומר לכלול כל מה שלמדתם — זה אומר לדעת מספיק כדי לבחור את הפרטים הנכונים. פרט אחד אותנטי וספציפי שווה יותר מעשרה פרטים מעורפלים. שמרו קובץ מחקר בזמן הכתיבה. המטרה היא ביטחון: כשאתם מכירים את עולמכם, הכתיבה שלכם הופכת לנחושה.",
        example: "לדוגמה: הסיפור מתרחש בתל אביב של שנות ה-40 — חקרתי את גיאוגרפיית הוויצמן, שפת הרחוב, ספינות המעפילים, ומה שאכלו בבתי הקפה..."
      },
      {
        id: "pacing",
        title: "⏱️ קצב",
        description: "קצב הוא אמנות שליטה ב*זמן* — להחליט על מה להתעכב ומה לדלג. משפט ארוך ואיטי עושה משהו שונה לקורא ממשפט קצר. סצנה המתפרסת על פני שלושה עמודים אומרת לקורא: *הרגע הזה חשוב*. סצנה שנדחסת לשורה אחת אומרת: *אנחנו זזים, קדימה*. בסיפור קצר, הקצב הוא הכל — כי יש לך מעט מקום. למד לסמוך על רווח לבן, ירידת שורה במקום הנכון, הפסקה שנגמרת לפני שהקורא מצפה לה. קצב הוא הדרך לגרום לקורא להתכופף קדימה.",
        example: "לדוגמה: הפרק הראשון יהיה איטי ואטמוספרי. ברגע שהיא מגלה את האמת, הפרקים מתקצרים — כמעט עד לקצב ספרינט לקראת הסוף..."
      },
      {
        id: "dialogue",
        title: "💬 דיאלוג",
        description: "דיאלוג חושף דמות דרך דפוסי דיבור, אוצר מילים, ומה שנשאר לא נאמר. דיאלוג טוב אינו רק חשיפת מידע — הוא מקדם את הסיפור תוך הצגת מערכות היחסים בין הדמויות. הקשב לאיך שאנשים אמיתיים מדברים: קצביהם, הפסקותיהם, חזרותיהם. אך דיאלוג כתוב אינו דיבור אמיתי — הוא מוגבר ותכליתי יותר. כל שורה צריכה לחשוף דמות, לקדם עלילה, או את שניהם. שתיקה ותת-טקסט חשובים לא פחות ממילים שנאמרות.",
        example: "לדוגמה: האב והבן אף פעם לא מתווכחים ישירות — הם מדברים על כדורגל, מזג אוויר, כל דבר חוץ ממה שבאמת כואב..."
      },
      {
        id: "conflict",
        title: "⚔️ קונפליקט",
        description: "קונפליקט הוא המנוע של הסיפור שלך. הוא יכול להיות חיצוני (אדם מול אדם, אדם מול סביבה) או פנימי (אדם מול עצמו). הסיפורים הטובים ביותר שוזרים קונפליקטים — דמות הנלחמת נגד אנטגוניסט תוך כדי מאבק בספק פנימי יוצרת עומק. הקונפליקט שלך חייב להיות ברור, משמעותי ולהתעצם ככל שהסיפור מתקדם. ללא הימורים ומאבק אמיתיים, הקוראים מתנתקים. גרום לדמותך לעבוד קשה על כל אינץ' של התקדמות.",
        example: "לדוגמה: היא רוצה לחשוף את השחיתות, אך עד המפתח הוא אמה החולנית — שהייתה שותפה בהסתר כדי לממן את הטיפול שלה..."
      },
      {
        id: "worldbuilding",
        title: "🌍 בניית עולם",
        description: "בניית עולם מבססת את הכללים, הגיאוגרפיה, ההיסטוריה והתרבות של הגדרת הסיפור שלך — בין אם זו עיירה ריאליסטית בת-זמננו או ממלכה שהומצאה לחלוטין. הקוראים זקוקים למספיק פרטים כדי להרגיש שקועים אך לא כל כך הרבה שזה יכביד על הנרטיב. הראה את העולם דרך פעולה וחוויה של הדמות ולא דרך חשיפת מידע. בניית העולם הטובה ביותר מרגישה בלתי נמנעת, כאילו המקום הזה לא יכול היה להתקיים בדרך אחרת.",
        example: "לדוגמה: עיר חוף שבה כל המוזיקה נאסרה לפני 50 שנה אחרי שנשק קולי השמיד את הנמל. אנשים מנגנים רק בסתר, ומנגינה היא מעשה מרד..."
      },
      {
        id: "pointofview",
        title: "👁️ נקודת מבט",
        description: "נקודת המבט היא העדשה דרכה הקוראים חווים את הסיפור שלך. גוף ראשון ('אני') יוצר אינטימיות אך מגביל את מה שהקוראים יכולים לדעת. גוף שלישי מוגבל (עוקב אחר מחשבות דמות אחת) מאזן אינטימיות עם גמישות. גוף שלישי כל-יודע (המספר יודע הכל) מסכן ריחוק אך מאפשר פרספקטיבה רחבה. כל בחירה מעצבת אילו מידע יש לקוראים ומתי הם לומדים אותו. בחר בכוונה — נקודת המבט שלך קובעת מתח, הפתעה וקשר.",
        example: "לדוגמה: נקודת מבט יכולה להיות של כל דמות — אפילו הכלב של הגיבורה! חתול שמספר על קריסת משפחה נותן עדשה אירונית ומנותקת שאף אדם לא יכול לתת..."
      },
      {
        id: "symbolism",
        title: "🔮 סמליות",
        description: "סמלים הם עצמים, פעולות או הגדרות שנושאים משמעות מעבר לצורתם המילולית. סערת גשם עשויה לייצג סערה רגשית. דלת נעולה עשויה לייצג מחסומים לאמת. סמלים אפקטיביים פועלים על מספר רמות ומהדהדים עם נושאי הסיפור מבלי להרגיש מאולצים. אל תסביר סמלים יתר על המידה — תן לקוראים לגלות אותם. הסמליות הטובה ביותר פועלת בעדינות, מורגשת ולא מנותחת. היא מעמיקה משמעות מבלי למשוך אליה תשומת לב.",
        example: "לדוגמה: שעון יד שבור שעצר ב-3:17 — הרגע שבו אחיה מת. היא עדיין עונדת אותו. בכל סצנה שהוא מופיע, משהו עומד להישבר..."
      },
      {
        id: "theme",
        title: "💡 נושא",
        description: "הנושא הוא מה שהסיפור שלך *עוסק בו* — הרעיון המרכזי או השאלה שאתה חוקר. זה לא העלילה (מה קורה) אלא המשמעות שמתחתיה. סיפור על מערכת יחסים שנכשלה עשוי לחקור נושאי אובדן, חוסן, או טבע הקשר. נושאים חזקים צומחים באופן טבעי מדמות ועלילה ולא מוטלים מלמעלה. הימנע מלהיות מטיף — תן לקוראים לגלות את הנושא דרך הסיפור עצמו. הנושאים הטובים ביותר הם מורכבים, ומאפשרים פרשנויות מרובות.",
        example: "לדוגמה: הסיפור שואל — האם אפשר לסלוח למי שלעולם לא ביקש סליחה? כל תת-עלילה בוחנת תשובה אחרת..."
      },
      {
        id: "sensorydetails",
        title: "👃 פרטים חושיים",
        description: "פרטים חושיים — ראייה, שמיעה, ריח, טעם, מגע — מחיים סיפור. במקום לספר לקוראים שדמות עצבנית, הראה את ידיהם הרטובות, דפיקות הלב המואצות, טעם הנחושת בפה. פרטים חושיים ספציפיים עוצמתיים יותר מפרטים כלליים. 'ריח קפה שרוף ונייר ישן מילא את המשרד' חזק יותר מ'המשרד הריח רע.' כתיבה חושית מפעילה את גוף הקוראים ורגשותיהם. זו ההבדל בין לקרוא על חוויה ל*הרגיש* אותה.",
        example: "לדוגמה: ריח הבושם של סבתא — יסמין ומשהו רפואי — שב בכל פעם שהיא מפחדת. הוא אומר גם בית וגם אובדן בו-זמנית..."
      },
      {
        id: "tension",
        title: "⚡ מתח וסיכונים",
        description: "מתח מניע קוראים להמשיך לדפדף. זו אי-הוודאות האם דמות תשיג את מטרתה, תשרוד איום, או תתגבר על מכשול. סיכונים הם מה שהדמות עומדת להפסיד — רגשית, פיזית או רוחנית. סיכונים גבוהים לא תמיד אומרים חיים-ומוות; סיכונים רגשיים יכולים להיות חזקים לא פחות. בנה מתח דרך מכשולים, עיכובים ותפניות. תן לקוראים לדאוג לדמויות שלך. גרום להם לאכפת מהתוצאה, והמתח הופך לבלתי נמנע.",
        example: "לדוגמה: הוא יודע שהבניין ייהרס בצהריים. היא לכודה במרתף. יש לו שעה אחת, אין קליטה, וקבלן הבנייה לא מאמין לו..."
      },
      {
        id: "characterarc",
        title: "🌱 עקומת דמות",
        description: "עקומת דמות היא הטרנספורמציה שהדמות עוברת בסיפור. היא מתחילה עם השקפת עולם אחת, מתמודדת עם אתגרים הבוחנים את אמונותיה, ויוצאת משתנה. הקשתות המספקות ביותר מרגישות ראויות — הדמות חייבת *לעבוד* על צמיחתה. לא כל דמות צריכה קשת דרמטית, אך הפרוטגוניסט שלך בדרך כלל כן. השינוי צריך להיות פנימי (איך הם רואים את עצמם או את העולם) ו/או חיצוני (נסיבותיהם או מעמדם). קשתות מראות מדוע המסע חשוב.",
        example: "לדוגמה: היא מתחילה כמישהי שתמיד אומרת 'כן' — מפחדת לאכזב. עד הסוף היא לומדת ש'לא' יכול להיות מעשה האהבה הגדול ביותר..."
      }
    ],

    // Language picker
    language: "שפה",
    languages: { en: "English", he: "עברית", fr: "Français" },
  },

  fr: {
    // App name
    appName: "Story It",
    appTagline: "L'écriture assistée par IA pour les conteurs modernes",
    footerCredit: "Créé par Nadav Raviv © 2026",

    // Nav
    getStarted: "Commencer",
    backToHome: "Retour à l'accueil",
    back: "Retour",

    // Home page
    heroBadge: "Assistant d'écriture IA",
    shareButton: "Partager",
    heroTitle1: "Besoin d'aide pour écrire",
    heroTitle2: "une histoire ?",
    heroSubtitle: "Rassemblez vos idées éparses sur l'intrigue, les personnages, les dialogues et plus encore. Laissez l'IA les tisser en un récit captivant qui donne vie à votre vision.",
    startWriting: "Commencer",
    learnMore: "En savoir plus",
    kidsButton: "Laissez votre enfant créer une histoire du soir !",
    kidsBack: "Retour",
    kidsNavTitle: "Créateur d'histoire du soir",
    kidsHeroTitle: "Chaque soir, vous lisez une histoire.",
    kidsHeroSubtitle1: "Ce soir, vous en",
    kidsHeroCreate: "créez",
    kidsHeroSubtitle2: "une ! ✨",
    kidsFormSubtitle: "Répondez à 3 questions amusantes et l'IA créera votre propre histoire du soir !",
    kidsHeroLabel: "🦸 Qui est votre héros ?",
    kidsHeroExample: 'ex. "Un brave petit lapin nommé Luna"',
    kidsHeroPlaceholder: "Décrivez votre héros...",
    kidsSettingLabel: "🏰 Où se passe l'histoire ?",
    kidsSettingExample: 'ex. "Une forêt magique où les arbres peuvent parler"',
    kidsSettingPlaceholder: "Décrivez l'endroit magique...",
    kidsAdventureLabel: "⚡ Quelle est l'aventure ?",
    kidsAdventureExample: 'ex. "Luna doit trouver l\'arc-en-ciel disparu avant le lever du soleil"',
    kidsAdventurePlaceholder: "Que se passe-t-il dans l'histoire ?",
    kidsMagicalFriendLabel: "✨ Un ami magique ?",
    kidsMagicalFriendOptional: "(facultatif)",
    kidsMagicalFriendExample: 'ex. "Un vieux hibou sage nommé Olivier"',
    kidsMagicalFriendPlaceholder: "Une créature spéciale ou un ami ?",
    kidsGenerateBtn: "Créer mon histoire du soir ! 🌙",
    kidsWordCountNote: "📖 L'histoire fera environ 200 mots — parfait pour le coucher !",
    kidsGeneratingTitle: "La magie est en train de se passer...",
    kidsGeneratingSubtitle: "L'IA tisse votre histoire du soir ! ✨",
    kidsStoryTitle: "Votre histoire du soir",
    kidsAudioLoading: "Préparation de l'audio...",
    kidsAudioStop: "Arrêter la lecture",
    kidsAudioPlay: "Lire à voix haute",
    kidsAudioPlayAgain: "Rejouer",
    kidsAudioNote: "🎙️ L'IA lira votre histoire d'une voix douce et apaisante",
    kidsNewStory: "Créer une nouvelle histoire",
    kidsError: "Oups ! Quelque chose s'est mal passé. Réessayez !",
    kidsAudioError: "Impossible de charger l'audio. Veuillez réessayer.",
    wantToAddFlavor: "Envie d'ajouter du piquant ?",
    getStartedNow: "Commencer maintenant",

    // Benefits
    whyTitle: "Pourquoi Story It ?",
    whySubtitle: "Tout ce dont vous avez besoin pour transformer vos idées en ébauches finalisées",
    benefit1Title: "Apprenez l'art du récit",
    benefit1Desc: "Explorez 10 ingrédients essentiels avec des explications détaillées. Comprenez le rythme, le dialogue, le conflit, le symbolisme et bien plus.",
    benefit2Title: "Organisez vos idées",
    benefit2Desc: "Capturez chaque idée par catégorie. Plus de notes éparpillées. Tout reste organisé au même endroit.",
    benefit3Title: "Générez instantanément",
    benefit3Desc: "L'IA tisse toutes vos idées en une première ébauche cohérente. Modifiez, affinez et faites-en votre œuvre.",
    benefit4Title: "Vous gardez le contrôle",
    benefit4Desc: "C'est vous qui définissez le récit, le tempo et les personnages. L'IA suit votre direction — plus de créativité aléatoire.",

    // How it works
    howTitle: "Comment ça marche",
    howSubtitle: "Quatre étapes simples pour transformer vos idées en ébauche finalisée",
    phase1Title: "📚 Ingrédients",
    phase1Desc: "Explorez 10 ingrédients narratifs avec des guides détaillés. Apprenez le rythme, le dialogue, le conflit et plus encore.",
    phase2Title: "🍳 Cuisson",
    phase2Desc: "Ajoutez vos idées à chaque catégorie. Organisez vos pensées sur l'intrigue, les personnages, les dialogues et tout le reste. Puis générez votre histoire.",
    phase3Title: "🔥 Épices",
    phase3Desc: "Affinez l'ambiance, le rythme et la fin de votre ébauche IA à l'aide de curseurs. Regénérez jusqu'à ce que ça vous convienne parfaitement.",
    phase4Title: "👀 Aperçu",
    phase4Desc: "Consultez l'ébauche IA. Modifiez-la pour correspondre à votre vision. Sauvegardez comme première ébauche et exportez en PDF.",
    howFooter: "Passez d'une étape à l'autre à tout moment. Générez plusieurs ébauches. Votre contrôle créatif, assisté par l'IA.",

    // FAQ
    faqTitle: "Questions fréquentes",
    faqSubtitle: "Tout ce que vous devez savoir sur Story It",
    faqs: [
      {
        id: "1",
        question: "Qu'est-ce que Story It ?",
        answer: "Story It est un assistant d'écriture basé sur l'IA qui vous aide à organiser vos idées d'histoire et à les tisser en un récit cohérent. Au lieu de gérer des notes éparpillées, vous rassemblez des idées selon différents ingrédients narratifs (intrigue, personnages, dialogues, construction du monde, etc.), et l'IA crée une ébauche qui réunit tout."
      },
      {
        id: "2",
        question: "Comment fonctionne le processus en 3 étapes ?",
        answer: "Étape 1 (Ingrédients) : Apprenez les 10 éléments essentiels du récit. Étape 2 (Cuisson) : Ajoutez vos idées à chaque catégorie. Étape 3 (Aperçu) : Consultez l'ébauche générée par l'IA, modifiez-la et sauvegardez-la comme première ébauche. Vous pouvez naviguer entre les étapes à tout moment pour affiner votre histoire."
      },
      {
        id: "3",
        question: "Puis-je modifier l'histoire générée par l'IA ?",
        answer: "Absolument ! L'ébauche IA n'est qu'un point de départ. Dans la phase Aperçu, vous pouvez réécrire n'importe quelle partie de l'histoire. Faites-en la vôtre avant de sauvegarder."
      },
      {
        id: "4",
        question: "Quels ingrédients narratifs sont inclus ?",
        answer: "Story It vous guide à travers 10 ingrédients essentiels : Rythme, Dialogue, Conflit, Construction du monde, Point de vue, Symbolisme, Thème, Détails sensoriels, Tension & Enjeux, et Arc du personnage. Chacun a des explications détaillées pour vous aider à créer des histoires plus riches."
      },
      {
        id: "5",
        question: "Puis-je générer plusieurs ébauches ?",
        answer: "Oui ! Après avoir sauvegardé votre première ébauche, vous pouvez retourner à la phase Cuisson, ajouter plus d'idées, ajuster le nombre de mots et générer une nouvelle ébauche. Vous pouvez créer autant de versions que vous le souhaitez."
      },
      {
        id: "6",
        question: "Comment exporter mon histoire ?",
        answer: "Story It vous permet de sauvegarder votre ébauche finalisée en PDF. Vous pouvez le faire depuis la phase Aperçu ou votre tableau de bord."
      },
      {
        id: "7",
        question: "Quel modèle IA utilise Story It ?",
        answer: "Story It utilise GPT-5.2, le dernier modèle d'OpenAI, pour générer vos ébauches. C'est l'un des modèles de langage les plus puissants disponibles, garantissant des récits créatifs, de haute qualité et cohérents à partir de vos idées."
      }
    ],

    // CTA
    ctaTitle: "Prêt à cuisiner votre histoire ?",
    ctaSubtitle: "Commencez avec le processus en 3 étapes. Rassemblez vos idées, laissez l'IA les tisser ensemble, et affinez votre chef-d'œuvre.",

    // Dashboard
    yourDrafts: "Vos ébauches",
    dashboardSubtitle: "Créez une nouvelle ébauche et utilisez le processus en 3 étapes pour tisser vos idées en une histoire complète.",
    startNewStory: "Commencer une nouvelle histoire",
    noStoriesTitle: "Aucune histoire pour l'instant",
    noStoriesDesc: "Chaque grand chef-d'œuvre commence par une seule idée. Créez votre premier livre pour commencer.",
    writeFirstIdea: "Écrivez votre première idée",
    storyReady: "Histoire prête",
    deleteStoryTitle: "Supprimer cette histoire ?",
    deleteStoryDesc: "Cela supprimera définitivement \"{title}\" ainsi que toutes ses notes et histoires générées associées. Cette action est irréversible.",
    cancel: "Annuler",
    delete: "Supprimer",

    // Book Editor phases
    ingredients: "Ingrédients",
    cooking: "Cuisson",
    preview: "Aperçu",
    flavours: "Épices",
    library: "Bibliothèque",

    // Ingredients phase
    ingredientsGuideTitle: "Guide des ingrédients",
    ingredientsGuideSubtitle: "Apprenez les 10 ingrédients essentiels d'un bon récit. Cliquez sur « ! » pour en savoir plus sur chacun.",
    letsStartCooking: "Commençons la cuisson !",

    // Cooking phase
    addNewIdea: "Ajouter une idée",
    addNewIdeaHint: "N'oubliez pas d'étiqueter votre idée — avant de soumettre.",
    typeIdeaPlaceholder: "Tapez votre idée ici...",
    submitIdea: "Soumettre l'idée",
    noIdeasYet: "Aucune idée pour l'instant.",
    wordCount: "Nombre de mots",
    wordCountLabel: "Choisissez le nombre de mots",
    generateStory: "Générer l'histoire",
    ideaAdded: "Idée ajoutée",
    failedAddIdea: "Échec de l'ajout de l'idée",
    failedDeleteIdea: "Échec de la suppression de l'idée",

    // Preview phase
    yourAIDraft: "Votre ébauche IA",
    backToCooking: "← Retour à la cuisson",
    saveAsFirstDraft: "Sauvegarder comme première ébauche",
    storySaved: "Histoire sauvegardée comme première ébauche",
    failedSave: "Échec de la sauvegarde de l'ébauche",

    // Library phase
    yourStoryLibrary: "📚 Votre bibliothèque",
    allSavedDrafts: "Toutes vos ébauches sauvegardées",
    firstDraft: "Première ébauche",
    noStoriesLibrary: "Aucune histoire pour l'instant",
    noStoriesLibraryDesc: "Générez votre première histoire dans la phase Cuisson pour la voir ici.",
    startCooking: "Commencer la cuisson",
    edit: "Modifier",

    // Flavours phase
    addFlavoursTitle: "🌶️ Ajoutez des épices à votre histoire",
    addFlavoursSubtitle: "Ajustez les curseurs pour remodeler le ton, le rythme et la fin de votre histoire — puis regénérez.",
    toneLabel: "Ton",
    toneSad: "😢 Triste",
    toneFunny: "😄 Drôle",
    paceLabel: "Rythme",
    paceSlower: "🐢 Intrigue lente",
    paceFaster: "🚀 Rythme rapide",
    endingLabel: "Fin",
    endingOpen: "🌅 Fin ouverte",
    endingSurprise: "💥 Grande surprise !",
    regenerateWithFlavours: "Regénérer avec les épices",
    saveToLibrary: "Sauvegarder dans la bibliothèque",
    flavoursNoDraft: "Vous devez d'abord générer une histoire avant d'ajouter des épices.",
    flavoursGoToCooking: "Aller à la cuisson",

    // Categories
    categories: {
      plot: "📖 Vue d'ensemble de l'intrigue",
      characters: "🎭 Personnages",
      styling: "🎨 Style",
      research: "🔍 Recherche",
      pacing: "⏱️ Rythme",
      dialogue: "💬 Dialogue",
      conflict: "⚔️ Conflit",
      worldbuilding: "🌍 Construction du monde",
      pointofview: "👁️ Point de vue",
      symbolism: "🔮 Symbolisme",
      theme: "💡 Thème",
      sensorydetails: "👃 Détails sensoriels",
      tension: "⚡ Tension & Enjeux",
      characterarc: "🌱 Arc du personnage",
    },

    // Story ingredients
    ingredients_data: [
      {
        id: "plot",
        title: "📖 Vue d'ensemble de l'intrigue",
        description: "L'intrigue est la séquence d'événements qui compose votre histoire — le « ce qui se passe ». Une intrigue solide a un arc clair : un incident déclencheur qui perturbe le monde ordinaire, une montée en tension, un climax où tout atteint son paroxysme, et une résolution. Mais l'intrigue seule ne fait pas une grande histoire — elle doit être portée par les choix et les désirs des personnages. Pensez à l'intrigue comme un squelette : elle donne la structure, mais ce qui lui donne vie, c'est tout ce qui est superposé.",
        example: "ex. Une détective à la retraite reçoit une lettre anonyme contenant des détails que seul le vrai meurtrier pourrait connaître — sur le meurtre non résolu de son mari, 10 ans plus tôt..."
      },
      {
        id: "characters",
        title: "🎭 Personnages",
        description: "Les personnages sont le cœur de votre histoire. Les lecteurs les suivent, leur veulent du bien et voient le monde à travers leurs yeux. Un personnage convaincant a des désirs (objectifs en surface), des besoins (vérités profondes à découvrir), des défauts (imperfections humaines) et des contradictions (il n'est pas cohérent, tout comme les vraies personnes). Les personnages secondaires doivent exister pour une raison — ils révèlent quelque chose sur le protagoniste ou font avancer l'intrigue. Rappelez-vous : même les antagonistes croient être les héros de leur propre histoire.",
        example: "ex. Maya, 34 ans, biologiste marine qui écrit secrètement des romans romantiques. Farouchement indépendante mais terrifiée par l'intimité. Son chien, Platon, la comprend mieux que n'importe quel être humain..."
      },
      {
        id: "styling",
        title: "🎨 Style",
        description: "Le style est votre voix unique sur la page — la somme de vos choix de mots, rythmes de phrases, utilisation des images et du ton. Certains écrivains utilisent des phrases brèves et déclaratives. D'autres écrivent en longues proses associatives. Aucun n'est meilleur — la cohérence et l'intention sont ce qui compte. Le style englobe aussi les conventions de genre : fiction littéraire, thriller, romance ont chacun des attentes différentes. Votre style doit servir les besoins émotionnels de votre histoire, et non lui être imposé.",
        example: "ex. Sombre et lyrique, comme Patrick Modiano — phrases courtes, descriptions poétiques, atmosphère mélancolique. Ou chaleureux et spirituel comme Anna Gavalda..."
      },
      {
        id: "research",
        title: "🔍 Recherche",
        description: "La recherche ancre votre histoire dans la crédibilité. Que vous écriviez de la fiction historique, un thriller médical ou un drame contemporain dans une ville précise, les lecteurs remarquent quand les détails sonnent faux. La recherche ne signifie pas tout inclure — elle signifie en savoir assez pour choisir les bons détails. Un détail authentique et précis vaut dix détails vagues. Tenez un fichier de recherche pendant que vous écrivez. L'objectif est la confiance : quand vous connaissez votre monde, votre écriture devient assurée.",
        example: "ex. Situé dans le Paris des années 1940 — j'ai recherché les carnets de rationnement, la géographie de Montmartre, l'argot de la Résistance française et les menus typiques des cafés de l'époque..."
      },
      {
        id: "pacing",
        title: "⏱️ Rythme",
        description: "Le rythme est l'art de contrôler le *temps* — décider sur quoi s'attarder et quoi accélérer. Une phrase longue et lente fait quelque chose de différent au lecteur qu'une phrase courte. Une scène qui s'étire sur trois pages dit au lecteur : *ce moment compte*. Une scène compressée en une seule ligne dit : *on avance, suivez*. Dans une nouvelle, le rythme est tout — parce que vous avez si peu d'espace. Apprenez à faire confiance aux espaces blancs, au saut de ligne bien placé, au paragraphe qui se termine avant que le lecteur ne s'y attende. Le rythme, c'est comment vous faites se pencher le lecteur en avant.",
        example: "ex. Le chapitre d'ouverture doit être lent, onirique. Une fois qu'elle découvre la vérité, les chapitres deviennent de plus en plus courts — presque haletants dans l'acte final..."
      },
      {
        id: "dialogue",
        title: "💬 Dialogue",
        description: "Le dialogue révèle le personnage à travers les schémas de parole, le vocabulaire et ce qui reste non dit. Un bon dialogue n'est jamais juste de l'exposition — il fait avancer l'histoire tout en montrant les relations entre les personnages. Écoutez comment les vraies personnes parlent : leurs rythmes, interruptions, répétitions. Mais le dialogue écrit n'est *pas* une vraie parole — il est plus intentionnel. Chaque ligne doit soit révéler un personnage, soit faire avancer l'intrigue, soit les deux. Le silence et le sous-texte comptent autant que les mots prononcés.",
        example: "ex. Le père et le fils ne se disputent jamais directement — ils parlent de football, de la météo, de n'importe quoi sauf de ce qui ne va vraiment pas. La tension vit dans ce qui n'est pas dit..."
      },
      {
        id: "conflict",
        title: "⚔️ Conflit",
        description: "Le conflit est le moteur de votre histoire. Il peut être externe (personne contre personne, personne contre environnement) ou interne (personne contre elle-même). Les meilleures histoires superposent les conflits — un personnage qui combat un antagoniste tout en luttant contre le doute intérieur crée de la profondeur. Votre conflit doit être clair, significatif et s'intensifier à mesure que l'histoire progresse. Sans vrais enjeux et lutte, les lecteurs se désengagent. Faites travailler votre personnage pour chaque centimètre de progrès.",
        example: "ex. Elle veut exposer la fraude pharmaceutique, mais le témoin clé est sa mère mourante — qui a participé à la dissimulation pour payer son propre traitement..."
      },
      {
        id: "worldbuilding",
        title: "🌍 Construction du monde",
        description: "La construction du monde établit les règles, la géographie, l'histoire et la culture du cadre de votre histoire — qu'il s'agisse d'une ville réaliste contemporaine ou d'un royaume entièrement inventé. Les lecteurs ont besoin de suffisamment de détails pour se sentir immergés mais pas au point d'être submergés. Montrez le monde à travers l'action et l'expérience des personnages plutôt que par l'exposition. La meilleure construction du monde semble inévitable, comme si cet endroit ne pouvait exister autrement. Les détails doivent servir l'histoire, pas la distraire.",
        example: "ex. Une ville côtière où toute musique a été interdite il y a 50 ans après qu'une arme sonore a détruit le port. Les gens fredonnent seulement en privé, et la mélodie est une forme de rébellion..."
      },
      {
        id: "pointofview",
        title: "👁️ Point de vue",
        description: "Le point de vue est la lentille à travers laquelle les lecteurs vivent votre histoire. La première personne (« je ») crée de l'intimité mais limite ce que les lecteurs peuvent savoir. La troisième personne limitée (suivant les pensées d'un seul personnage) équilibre intimité et flexibilité. La troisième personne omnisciente (le narrateur sait tout) risque la distance mais permet une large perspective. Chaque choix détermine quelles informations les lecteurs ont et quand ils les apprennent. Choisissez délibérément — votre point de vue détermine la tension, la surprise et la connexion.",
        example: "ex. Le point de vue peut être celui de n'importe quel personnage — même le chien du protagoniste ! Un chat narrant l'effondrement familial donne une lentille détachée et ironique qu'aucun narrateur humain ne pourrait offrir..."
      },
      {
        id: "symbolism",
        title: "🔮 Symbolisme",
        description: "Les symboles sont des objets, des actions ou des décors qui portent une signification au-delà de leur forme littérale. Une tempête de pluie peut représenter une tourmente émotionnelle. Une porte verrouillée peut représenter des obstacles à la vérité. Les symboles efficaces fonctionnent à plusieurs niveaux et résonnent avec les thèmes de l'histoire sans paraître forcés. Ne sur-expliquez pas les symboles — laissez les lecteurs les découvrir. Le meilleur symbolisme opère subtilement, ressenti plutôt qu'analysé. Il approfondit le sens sans attirer l'attention sur lui-même.",
        example: "ex. Une montre fissurée qui s'est arrêtée à 15h17 — exactement quand son frère est mort. Elle la porte toujours. Chaque fois qu'elle apparaît dans une scène, quelque chose est sur le point de se briser..."
      },
      {
        id: "theme",
        title: "💡 Thème",
        description: "Le thème est ce dont parle *vraiment* votre histoire — l'idée centrale ou la question que vous explorez. Ce n'est pas l'intrigue (ce qui se passe) mais le sens en dessous. Une histoire sur une relation ratée peut explorer des thèmes de perte, de résilience ou de la nature de la connexion. Les thèmes forts émergent naturellement des personnages et de l'intrigue plutôt qu'être imposés d'en haut. Évitez d'être moralisateur — laissez les lecteurs découvrir le thème à travers l'histoire elle-même. Les meilleurs thèmes sont complexes, permettant de multiples interprétations.",
        example: "ex. L'histoire demande : peut-on vraiment pardonner à quelqu'un qui ne s'est jamais excusé ? Chaque sous-intrigue teste une réponse différente — la sœur dit oui, la mère dit non, le protagoniste ne sait pas..."
      },
      {
        id: "sensorydetails",
        title: "👃 Détails sensoriels",
        description: "Les détails sensoriels — vue, son, odorat, goût, toucher — donnent vie à une histoire. Plutôt que de dire aux lecteurs qu'un personnage est nerveux, montrez ses mains moites, son cœur qui bat la chamade, le goût du cuivre dans sa bouche. Les détails sensoriels précis sont plus puissants que les génériques. « L'odeur de café brûlé et de vieux papier remplissait le bureau » est plus fort que « le bureau sentait mauvais. » L'écriture sensorielle engage le corps et les émotions des lecteurs. C'est la différence entre lire une expérience et la *ressentir*.",
        example: "ex. L'odeur de la cuisine de sa grand-mère — cannelle, sucre brûlé et quelque chose de médicinal — revient à chaque fois qu'elle a peur. Elle signifie à la fois sécurité et perte..."
      },
      {
        id: "tension",
        title: "⚡ Tension & Enjeux",
        description: "La tension pousse les lecteurs à tourner les pages. C'est l'incertitude de savoir si un personnage atteindra son objectif, survivra à une menace ou surmontera un obstacle. Les enjeux représentent ce que le personnage risque de perdre — émotionnellement, physiquement ou spirituellement. Des enjeux élevés ne signifient pas toujours vie ou mort ; les enjeux émotionnels peuvent être tout aussi puissants. Construisez la tension à travers des obstacles, des délais et des retournements. Laissez les lecteurs s'inquiéter pour vos personnages. Faites-les se soucier du résultat, et la tension devient irrésistible.",
        example: "ex. Il sait que le bâtiment sera démoli à midi. Elle est piégée dans le sous-sol. Il a une heure, pas de signal téléphonique, et le contremaître ne le croit pas..."
      },
      {
        id: "characterarc",
        title: "🌱 Arc du personnage",
        description: "Un arc de personnage est la transformation qu'un personnage subit tout au long de l'histoire. Il commence avec une vision du monde, fait face à des défis qui testent ses croyances, et en ressort transformé. Les arcs les plus satisfaisants semblent mérités — le personnage doit *travailler* pour sa croissance. Tous les personnages n'ont pas besoin d'un arc dramatique, mais votre protagoniste en a généralement un. Le changement doit être interne (comment ils se voient eux-mêmes ou voient le monde) et/ou externe (leurs circonstances ou leur statut). Les arcs montrent pourquoi le voyage compte.",
        example: "ex. Elle commence comme quelqu'un qui dit oui à tout — terrifiée de décevoir. À la fin, elle apprend que « non » peut être la chose la plus aimante que l'on puisse dire à quelqu'un..."
      }
    ],

    // Language picker
    language: "Langue",
    languages: { en: "English", he: "עברית", fr: "Français" },
  }
} as const;

export type Translations = typeof translations.en;
