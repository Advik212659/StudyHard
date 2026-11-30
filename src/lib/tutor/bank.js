// Offline study knowledge base. Each entry is a small, accurate revision card
// the tutor engine can explain, quiz and turn into flashcards without any
// network call. Points are short on purpose: they are what a student can
// actually memorise.

const g = (subject, topic, keywords, points, rule, tip) => ({
  subject,
  topic,
  keywords: keywords.split(" "),
  points,
  rule,
  tip,
});

export const BOARD_TIPS = {
  CBSE: "In CBSE, open with the NCERT definition, then the formula or law, then one worked example. Examiners award marks for the exact keywords.",
  ICSE: "In ICSE, write a precise definition first, add a labelled diagram or the formula, and finish with the numerical value.",
  "State Board": "In your State Board paper, follow the exact definition and the step order used in your textbook's solved examples.",
  IB: "In IB, state the concept, apply it to a real-world situation and justify every step you take.",
  IGCSE: "In IGCSE, state the definition, substitute the values into the formula, and always give the unit with your answer.",
};

export const GUIDES = [
  // Mathematics
  g(
    "Mathematics",
    "Trigonometry",
    "trigonometry sin cos tan angle ratio identity hypotenuse",
    [
      "sin θ = opposite / hypotenuse, cos θ = adjacent / hypotenuse, tan θ = opposite / adjacent.",
      "sin²θ + cos²θ = 1 holds for every angle θ.",
      "Standard values: sin 30° = ½, sin 45° = 1/√2, sin 60° = √3/2, cos 60° = ½.",
    ],
    "tan θ = sin θ / cos θ and sin²θ + cos²θ = 1",
    "Label opposite, adjacent and hypotenuse on the triangle before choosing a ratio.",
  ),
  g(
    "Mathematics",
    "Quadratic Equations",
    "quadratic equation roots discriminant polynomial solve",
    [
      "Standard form is ax² + bx + c = 0, where a ≠ 0.",
      "The discriminant D = b² − 4ac decides the roots: D > 0 gives two distinct real roots, D = 0 gives equal roots, D < 0 gives no real roots.",
      "The roots are x = (−b ± √D) / 2a.",
    ],
    "x = (−b ± √(b² − 4ac)) / 2a",
    "Calculate D first. It tells you how many roots to expect before you spend time solving.",
  ),
  g(
    "Mathematics",
    "Linear Equations",
    "linear equation variable solve one variable transposition",
    [
      "Move every term with the variable to one side and every number to the other.",
      "Whatever operation you apply to one side, apply exactly the same to the other side.",
      "Substitute your answer back into the original equation to verify it.",
    ],
    "ax + b = c ⇒ x = (c − b) / a",
    "Write one step per line. A dropped minus sign is the most common lost mark.",
  ),
  g(
    "Mathematics",
    "Mensuration",
    "mensuration area perimeter volume surface area circle cylinder sphere",
    [
      "Area of a circle = πr², circumference = 2πr.",
      "Volume of a cylinder = πr²h; volume of a sphere = 4/3 πr³.",
      "Total surface area of a cylinder = 2πr(r + h).",
    ],
    "Area of circle = πr², Volume of cylinder = πr²h",
    "Write the formula, then substitute, then simplify — never substitute into a formula you have not written down.",
  ),
  g(
    "Mathematics",
    "Probability",
    "probability chance favourable outcomes dice coin cards",
    [
      "P(event) = number of favourable outcomes ÷ total number of outcomes.",
      "Probability always lies between 0 and 1.",
      "P(not E) = 1 − P(E).",
    ],
    "P(E) = favourable outcomes / total outcomes",
    "List the full sample space first (all 52 cards, all 6 dice faces) so the denominator is right.",
  ),
  g(
    "Mathematics",
    "Statistics",
    "statistics mean median mode average frequency",
    [
      "Mean = sum of all observations ÷ number of observations.",
      "Median is the middle value once the data is arranged in order.",
      "Mode is the value that appears most often.",
    ],
    "Mean = Σx / n",
    "Always sort the data before finding the median, and check whether n is odd or even.",
  ),
  g(
    "Mathematics",
    "Percentage, Profit and Loss",
    "percentage profit loss discount cost price selling price",
    [
      "Profit = SP − CP; Loss = CP − SP.",
      "Profit % = (Profit ÷ CP) × 100.",
      "Discount is always calculated on the marked price, not the cost price.",
    ],
    "Profit % = (SP − CP) / CP × 100",
    "Write down CP and SP with labels before touching the formula; mixing them is the usual error.",
  ),
  g(
    "Mathematics",
    "Polynomials",
    "polynomial degree zero factor theorem remainder theorem",
    [
      "The degree of a polynomial is its highest power of the variable.",
      "A zero of p(x) is a value of x for which p(x) = 0.",
      "Factor theorem: (x − a) is a factor of p(x) exactly when p(a) = 0.",
    ],
    "Factor theorem: p(a) = 0 ⇒ (x − a) is a factor",
    "Substitute the value into p(x) and show the arithmetic — that is the proof examiners want.",
  ),
  g(
    "Mathematics",
    "Coordinate Geometry",
    "coordinate geometry distance midpoint section formula graph",
    [
      "Distance between (x₁, y₁) and (x₂, y₂) is √((x₂ − x₁)² + (y₂ − y₁)²).",
      "Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).",
      "Slope of a line = (y₂ − y₁) / (x₂ − x₁).",
    ],
    "Distance = √((x₂ − x₁)² + (y₂ − y₁)²)",
    "Sketch the points roughly first — it catches sign mistakes immediately.",
  ),

  // Science (middle school)
  g(
    "Science",
    "Photosynthesis",
    "photosynthesis chlorophyll stomata glucose leaf plants",
    [
      "Green plants make glucose from carbon dioxide and water using sunlight and chlorophyll.",
      "The balanced equation is 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ in the presence of sunlight and chlorophyll.",
      "It happens mainly in the chloroplasts of leaf cells, and oxygen is released as a by-product.",
    ],
    "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (sunlight, chlorophyll)",
    "Mention the three essentials — CO₂, water and sunlight — plus chlorophyll and the site of the reaction.",
  ),
  g(
    "Science",
    "Respiration",
    "respiration breathing aerobic anaerobic glucose energy lungs",
    [
      "Respiration releases energy from glucose inside cells.",
      "Aerobic respiration: glucose + oxygen → carbon dioxide + water + energy.",
      "Anaerobic respiration in muscles produces lactic acid and less energy.",
    ],
    "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy",
    "Keep breathing (gas exchange) and respiration (energy release in cells) separate in your answer.",
  ),
  g(
    "Science",
    "Cell — Structure and Functions",
    "cell nucleus membrane cytoplasm mitochondria plant animal",
    [
      "The cell is the basic structural and functional unit of life.",
      "Plant cells have a cell wall, chloroplasts and a large vacuole; animal cells do not have a cell wall.",
      "The nucleus controls the cell, mitochondria release energy, and the cell membrane controls what enters and leaves.",
    ],
    "Cell membrane → cytoplasm → nucleus → organelles",
    "Draw a labelled diagram: label nucleus, cytoplasm, membrane and at least two organelles.",
  ),
  g(
    "Science",
    "Chemical Reactions and Equations",
    "chemical reaction equation balance reactant product oxidation",
    [
      "In a chemical reaction, reactants change into products and atoms are never created or destroyed.",
      "A balanced equation has the same number of each type of atom on both sides.",
      "Combination, decomposition, displacement and double displacement are the four main types.",
    ],
    "Balance atoms, not molecules: adjust coefficients only, never subscripts",
    "Count each element on both sides and show the count in the margin while balancing.",
  ),
  g(
    "Science",
    "Acids, Bases and Salts",
    "acid base salt ph neutralisation litmus indicator",
    [
      "Acids turn blue litmus red and have pH below 7.",
      "Bases turn red litmus blue and have pH above 7; pH 7 is neutral.",
      "Acid + base → salt + water is called neutralisation.",
    ],
    "pH < 7 acidic, pH = 7 neutral, pH > 7 basic",
    "Quote pH values in the answer and name the salt formed, not just 'salt'.",
  ),
  g(
    "Science",
    "Light — Reflection and Refraction",
    "light reflection refraction mirror lens focal image",
    [
      "Angle of incidence equals angle of reflection, measured from the normal.",
      "Light bends towards the normal when it enters a denser medium.",
      "A convex lens converges light; a concave lens diverges it.",
    ],
    "1/f = 1/v − 1/u (lens formula), magnification m = v/u",
    "Draw the ray diagram with arrows and mark the normal, then substitute into the formula.",
  ),
  g(
    "Science",
    "Electricity and Ohm's Law",
    "electricity current voltage resistance ohm circuit series parallel",
    [
      "Current is the rate of flow of charge: I = Q / t.",
      "Ohm's law: V = IR at constant temperature.",
      "In series, resistance adds (R = R₁ + R₂); in parallel, 1/R = 1/R₁ + 1/R₂.",
    ],
    "V = IR",
    "Write the formula, substitute with units, then state the unit of the answer (V, A or Ω).",
  ),
  g(
    "Science",
    "Force and Laws of Motion",
    "force motion newton law inertia momentum acceleration",
    [
      "Newton's first law: a body keeps its state of rest or uniform motion unless a net force acts.",
      "Second law: F = ma, force equals mass times acceleration.",
      "Third law: every action has an equal and opposite reaction on a different body.",
    ],
    "F = ma, momentum p = mv",
    "Name the law you are using, then substitute values with units in the same line.",
  ),
  g(
    "Science",
    "Life Processes — Digestion",
    "digestion digestive system stomach intestine enzymes absorption",
    [
      "Digestion breaks large food molecules into absorbable nutrients.",
      "Mouth: saliva with amylase digests starch; stomach: acid and pepsin digest protein.",
      "Most absorption happens in the small intestine through villi.",
    ],
    "Mouth → oesophagus → stomach → small intestine → large intestine",
    "A labelled flow diagram plus one line about enzymes earns the full mark.",
  ),
  g(
    "Science",
    "Metals and Non-metals",
    "metal non-metal reactivity displacement alloy oxide",
    [
      "Metals are malleable, ductile and good conductors; non-metals are usually brittle and poor conductors.",
      "Metal + oxygen → metal oxide (basic); non-metal oxide is usually acidic.",
      "A more reactive metal displaces a less reactive one from its salt solution.",
    ],
    "Reactivity series: K > Na > Ca > Mg > Al > Zn > Fe > Pb > Cu > Ag > Au",
    "Learn the reactivity series order — most displacement questions depend on it.",
  ),

  // Physics (senior)
  g(
    "Physics",
    "Kinematics",
    "kinematics motion velocity acceleration displacement equation",
    [
      "Velocity = displacement ÷ time; acceleration = change in velocity ÷ time.",
      "For uniform acceleration: v = u + at, s = ut + ½at², v² = u² + 2as.",
      "Displacement is a vector; distance is a scalar and is always ≥ displacement.",
    ],
    "v = u + at, s = ut + ½at², v² = u² + 2as",
    "List u, v, a, t, s and mark which are known; that tells you which equation to use.",
  ),
  g(
    "Physics",
    "Work, Energy and Power",
    "work energy power joule watt kinetic potential",
    [
      "Work = force × displacement in the direction of the force (W = Fs cos θ).",
      "Kinetic energy = ½mv²; gravitational potential energy = mgh.",
      "Power = work ÷ time, measured in watts.",
    ],
    "W = Fs cos θ, KE = ½mv², P = W/t",
    "Check the angle between force and displacement before using cos θ.",
  ),
  g(
    "Physics",
    "Current Electricity",
    "current electricity resistance resistivity series parallel power",
    [
      "Resistance R = ρl/A, so a longer or thinner wire has more resistance.",
      "Power dissipated P = VI = I²R = V²/R.",
      "Ammeter goes in series, voltmeter in parallel with the component.",
    ],
    "R = ρl/A, P = VI",
    "State the instrument positions in circuit questions; it is a separate mark.",
  ),
  g(
    "Physics",
    "Ray Optics",
    "ray optics mirror lens focal length magnification refraction",
    [
      "Mirror formula: 1/f = 1/v + 1/u; lens formula: 1/f = 1/v − 1/u.",
      "Magnification m = h′/h = −v/u for mirrors and v/u for lenses.",
      "Follow the sign convention: distances measured against the incident light are negative.",
    ],
    "1/f = 1/v − 1/u (lens), m = v/u",
    "Write the sign convention on the answer sheet before starting numericals.",
  ),

  // Chemistry
  g(
    "Chemistry",
    "Periodic Classification",
    "periodic table classification group period trends electronegativity",
    [
      "Elements are arranged in order of increasing atomic number.",
      "Atomic radius decreases across a period and increases down a group.",
      "Metallic character increases down a group and decreases across a period.",
    ],
    "Across a period: size ↓, electronegativity ↑; down a group: size ↑, electronegativity ↓",
    "Say which trend you are using and why, in one sentence each.",
  ),
  g(
    "Chemistry",
    "Chemical Bonding",
    "bonding ionic covalent bond electron octet valence",
    [
      "Ionic bonds form when electrons are transferred from a metal to a non-metal.",
      "Covalent bonds form when electrons are shared between non-metals.",
      "Atoms bond to achieve a stable noble-gas electron configuration.",
    ],
    "Metal + non-metal → ionic; non-metal + non-metal → covalent",
    "Show the electron transfer or sharing with dots and crosses in the diagram.",
  ),
  g(
    "Chemistry",
    "Mole Concept",
    "mole avogadro molar mass stoichiometry concentration",
    [
      "One mole contains 6.022 × 10²³ particles (Avogadro's number).",
      "Number of moles n = given mass ÷ molar mass.",
      "Molarity = moles of solute ÷ volume of solution in litres.",
    ],
    "n = m / M, N = n × 6.022 × 10²³",
    "Always convert mass to moles first; almost every stoichiometry question starts there.",
  ),
  g(
    "Chemistry",
    "Carbon and its Compounds",
    "carbon compounds covalent catenation homologous functional group",
    [
      "Carbon forms four covalent bonds, which lets it build chains and rings (catenation).",
      "A homologous series has the same functional group with CH₂ added each step.",
      "Ethanol (C₂H₅OH) and ethanoic acid (CH₃COOH) are the two most examined compounds.",
    ],
    "Alkane CₙH₂ₙ₊₂, alkene CₙH₂ₙ, alkyne CₙH₂ₙ₋₂",
    "Draw the full structural formula; condensed formulas lose marks in most boards.",
  ),

  // Biology
  g(
    "Biology",
    "Cell Cycle and Cell Division",
    "cell cycle mitosis meiosis division chromosome phases",
    [
      "Mitosis produces two identical diploid cells for growth and repair.",
      "Meiosis produces four haploid gametes and creates genetic variation.",
      "Prophase, metaphase, anaphase and telophase happen in that order.",
    ],
    "Mitosis: 2 identical cells; Meiosis: 4 different cells",
    "Name the phase and one visible event for that phase in every answer.",
  ),
  g(
    "Biology",
    "Genetics and Heredity",
    "genetics heredity mendel gene allele dominant recessive punnett",
    [
      "A gene is a section of DNA that codes for a trait; alleles are its alternative forms.",
      "Dominant alleles show in the phenotype even when only one copy is present.",
      "A Punnett square predicts offspring ratios from parental gametes.",
    ],
    "Monohybrid cross ratio 3:1 (phenotype), 1:2:1 (genotype)",
    "Write the parental genotypes first, then draw the square, then give the ratio.",
  ),
  g(
    "Biology",
    "Human Physiology — Circulation",
    "circulation heart blood vessels arteries veins cardiac",
    [
      "The human heart has four chambers: two atria and two ventricles.",
      "Arteries carry blood away from the heart; veins carry it back.",
      "Double circulation means blood passes through the heart twice in one complete cycle.",
    ],
    "Right side → lungs → left side → body",
    "Trace the path of blood as a flow diagram; label oxygenated and deoxygenated clearly.",
  ),
  g(
    "Biology",
    "Ecology and Environment",
    "ecology ecosystem food chain biodiversity pollution conservation",
    [
      "An ecosystem is a community of organisms interacting with their physical environment.",
      "Energy flows through a food chain and about 90% is lost at each level.",
      "Biodiversity loss is driven by habitat destruction, pollution and climate change.",
    ],
    "10% law: only about 10% of energy passes to the next trophic level",
    "Use a named local example in environment answers; it reads as understanding, not memorising.",
  ),

  // English
  g(
    "English",
    "Tenses",
    "tense present past future perfect continuous grammar verb",
    [
      "Simple present is for habits and facts; present continuous for actions happening now.",
      "Present perfect (has/have + past participle) links a past action to the present.",
      "Past perfect (had + past participle) marks the earlier of two past actions.",
    ],
    "Subject + has/have + past participle = present perfect",
    "Look for the time word (already, yesterday, since) — it usually decides the tense.",
  ),
  g(
    "English",
    "Parts of Speech",
    "noun pronoun verb adjective adverb preposition conjunction interjection",
    [
      "Nouns name people, places or things; pronouns replace nouns.",
      "Verbs show action or state; adverbs describe how, when or where the action happens.",
      "Prepositions show the relation between a noun and the rest of the sentence.",
    ],
    "Noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection",
    "Identify the verb first; every other part of speech is easier to place around it.",
  ),
  g(
    "English",
    "Active and Passive Voice",
    "active passive voice subject object convert grammar",
    [
      "Active voice puts the doer first: 'Riya wrote the essay.'",
      "Passive voice puts the action and receiver first: 'The essay was written by Riya.'",
      "The object of the active sentence becomes the subject of the passive sentence.",
    ],
    "Passive = object + form of be + past participle + by + subject",
    "Keep the tense the same when you convert — only the order changes.",
  ),
  g(
    "English",
    "Writing Skills",
    "essay letter writing paragraph formal informal notice report",
    [
      "Every piece needs three parts: introduction, body and conclusion.",
      "A formal letter uses 'Dear Sir/Madam', a clear subject line and 'Yours faithfully'.",
      "One idea per paragraph, and link paragraphs with words like 'however' and 'therefore'.",
    ],
    "Format + content + expression carries the marks",
    "Spend the first two minutes on a rough outline; it keeps the essay from repeating itself.",
  ),
  g(
    "English",
    "Reading Comprehension",
    "comprehension passage reading inference vocabulary answer",
    [
      "Read the questions before the passage so you know what to look for.",
      "Answer in your own words where asked, and in the passage's words where it says 'quote'.",
      "For vocabulary questions, use the surrounding sentence to judge the meaning.",
    ],
    "Answer in complete sentences that repeat the question's key words",
    "Never copy a whole paragraph as an answer — mark the exact phrase that answers it.",
  ),

  // Hindi
  g(
    "Hindi",
    "संधि (Sandhi)",
    "sandhi hindi संधि स्वर व्यंजन विसर्ग",
    [
      "संधि दो वर्णों के मेल से होने वाला परिवर्तन है।",
      "स्वर संधि, व्यंजन संधि और विसर्ग संधि इसके तीन भेद हैं।",
      "उदाहरण: सूर्य + उदय = सूर्योदय (स्वर संधि)।",
    ],
    "संधि विच्छेद करके भेद लिखें",
    "पहले संधि विच्छेद करें, फिर भेद लिखें — इसी क्रम से पूरे अंक मिलते हैं।",
  ),
  g(
    "Hindi",
    "समास (Samas)",
    "samas hindi समास तत्पुरुष द्वंद्व बहुव्रीहि",
    [
      "समास में दो या दो से अधिक शब्द मिलकर एक शब्द बनाते हैं।",
      "तत्पुरुष, द्वंद्व, बहुव्रीहि, कर्मधारय और द्विगु इसके मुख्य भेद हैं।",
      "उदाहरण: राजपुत्र = राजा का पुत्र (तत्पुरुष)।",
    ],
    "समास विग्रह करके भेद पहचानें",
    "विग्रह में 'का, के, की, और' जैसे शब्द दिखें तो भेद तुरंत स्पष्ट हो जाता है।",
  ),
  g(
    "Hindi",
    "मुहावरे (Idioms)",
    "muhavare hindi मुहावरे अर्थ वाक्य",
    [
      "मुहावरे का अर्थ शब्दों के शाब्दिक अर्थ से नहीं, प्रयोग से निकलता है।",
      "उदाहरण: 'आँख का तारा' का अर्थ है बहुत प्यारा।",
      "उत्तर में मुहावरा और उसका अर्थ दोनों लिखें, फिर वाक्य बनाएँ।",
    ],
    "मुहावरा + अर्थ + वाक्य प्रयोग",
    "हर मुहावरे के साथ एक अपना वाक्य याद रखें; परीक्षा में वही काम आता है।",
  ),

  // Sanskrit
  g(
    "Sanskrit",
    "शब्द रूप (Noun Forms)",
    "shabd roop sanskrit शब्द रूप विभक्ति वचन",
    [
      "शब्द रूप में तीन वचन (एकवचन, द्विवचन, बहुवचन) और आठ विभक्तियाँ होती हैं।",
      "राम शब्द के रूप अकारांत पुल्लिंग के उदाहरण हैं।",
      "वाक्य में विभक्ति के अनुसार सही रूप चुनना पड़ता है।",
    ],
    "प्रथमा से सप्तमी + सम्बोधन",
    "रोज़ एक शब्द के रूप बोलकर दोहराएँ; लिखने से पहले ज़ुबान पर बैठा लें।",
  ),
  g(
    "Sanskrit",
    "धातु रूप (Verb Forms)",
    "dhatu roop sanskrit धातु रूप लट् लृट् लङ् पुरुष",
    [
      "धातु रूप में तीन पुरुष और तीन वचन होते हैं।",
      "लट् लकार वर्तमान काल, लृट् लकार भविष्य काल और लङ् लकार भूत काल के लिए है।",
      "उदाहरण: पठ् धातु — पठति, पठतः, पठन्ति।",
    ],
    "पुरुष + वचन के अनुसार क्रिया रूप बदलता है",
    "लकार का नाम लिखकर रूप लिखें; केवल रूप लिखने पर अंक कटते हैं।",
  ),

  // Social Science
  g(
    "Social Science",
    "Indian Constitution",
    "constitution fundamental rights duties preamble federal secular",
    [
      "The Constitution of India came into effect on 26 January 1950.",
      "It is federal, secular and parliamentary, with a preamble that states its aims.",
      "Fundamental Rights are in Part III and are enforceable in court.",
    ],
    "Preamble: Sovereign, Socialist, Secular, Democratic, Republic",
    "Quote the article or part number where you can — it lifts a general answer to a full-mark one.",
  ),
  g(
    "Social Science",
    "French Revolution",
    "french revolution 1789 bastille estate general liberty equality",
    [
      "The French Revolution began in 1789 with the storming of the Bastille on 14 July.",
      "Its causes included an unequal estate system, heavy taxes and Enlightenment ideas.",
      "Its slogans were liberty, equality and fraternity.",
    ],
    "1789 → Bastille → Declaration of the Rights of Man → 1799 Napoleon",
    "Give dates and cause → event → consequence in order; history answers are marked on sequence.",
  ),
  g(
    "Social Science",
    "Indian Freedom Struggle",
    "freedom struggle independence gandhi non cooperation quit india dandi",
    [
      "The Indian National Congress was founded in 1885.",
      "Gandhi's Dandi March in 1930 began the Civil Disobedience Movement.",
      "The Quit India Movement was launched in 1942, and India became independent in 1947.",
    ],
    "1885 Congress → 1919 Jallianwala Bagh → 1930 Dandi → 1942 Quit India → 1947 Independence",
    "A timeline at the top of your answer keeps the dates straight and reads clearly.",
  ),
  g(
    "Social Science",
    "Climate and Monsoon of India",
    "climate monsoon rainfall season india latitude wind",
    [
      "India has a tropical monsoon climate with four seasons: winter, summer, monsoon and retreating monsoon.",
      "The south-west monsoon brings most of India's rainfall between June and September.",
      "The Western Ghats and the Himalayas strongly influence rainfall patterns.",
    ],
    "Monsoon = seasonal reversal of wind direction",
    "Name the region along with the season; 'it rains in India' earns nothing.",
  ),
  g(
    "Social Science",
    "Map Work",
    "map work locate state river mountain latitude longitude",
    [
      "Map questions are marked on accurate position, not on drawing skill.",
      "Mark the feature, label it clearly, and add the state or region beside the name.",
      "Use the same symbols the textbook legend uses.",
    ],
    "Mark → label → add region",
    "Keep one labelled practice map per chapter and redraw it from memory weekly.",
  ),
  g(
    "Social Science",
    "Resources and Development",
    "resources development renewable sustainable soil land",
    [
      "Resources are classified as renewable and non-renewable, and by ownership and development.",
      "Land degradation is caused by deforestation, overgrazing and over-irrigation.",
      "Sustainable development means using resources without harming future generations.",
    ],
    "Resource + conservation + sustainable use",
    "Give one Indian example for each type of resource; generic answers lose marks.",
  ),

  // History (senior)
  g(
    "History",
    "The Rise of Nationalism in Europe",
    "nationalism europe 1848 nation state italy germany romanticism",
    [
      "Nationalism in Europe grew out of the French Revolution and Napoleonic reforms.",
      "The Revolutions of 1848 spread liberal and nationalist demands across Europe.",
      "Italy and Germany were unified in the 1860s–70s under Cavour, Garibaldi and Bismarck.",
    ],
    "French Revolution → 1848 revolutions → unification of Italy and Germany",
    "Attach one name and one year to each stage of the argument.",
  ),
  g(
    "History",
    "Nationalism in India",
    "nationalism india non cooperation civil disobedience salt march",
    [
      "The Rowlatt Act (1919) and Jallianwala Bagh massacre triggered nationwide protest.",
      "The Non-Cooperation Movement began in 1920 and was withdrawn in 1922.",
      "The Civil Disobedience Movement opened with the Dandi March in 1930.",
    ],
    "1919 Rowlatt → 1920 Non-Cooperation → 1930 Civil Disobedience → 1942 Quit India",
    "Explain the cause, the method and the outcome of each movement in three separate sentences.",
  ),

  // Geography
  g(
    "Geography",
    "Landforms",
    "landforms river glacial wind erosion deposition valley delta",
    [
      "Rivers form V-shaped valleys, meanders and deltas through erosion and deposition.",
      "Glaciers carve U-shaped valleys and deposit moraines.",
      "Wind forms dunes in deserts and loess deposits downwind.",
    ],
    "Erosion → transport → deposition",
    "Name the agent, the process and the landform together: 'river erosion creates a V-shaped valley'.",
  ),
  g(
    "Geography",
    "Population",
    "population density growth migration census sex ratio",
    [
      "Population density = population ÷ area.",
      "India's population is unevenly distributed because of relief, climate and soils.",
      "Migration is pushed by lack of opportunity and pulled by jobs and services.",
    ],
    "Density = population / area (persons per sq km)",
    "Always give a figure and one reason together; geography answers need both.",
  ),

  // Political Science
  g(
    "Political Science",
    "Fundamental Rights",
    "fundamental rights constitution equality freedom article remedy",
    [
      "Fundamental Rights are in Part III of the Constitution, Articles 12 to 35.",
      "They include equality, freedom, against exploitation, religion, cultural and educational rights, and constitutional remedies.",
      "Article 32 lets a citizen move the Supreme Court directly for enforcement.",
    ],
    "Part III, Articles 12–35",
    "Name the article with the right; it is the fastest way to a full-mark answer.",
  ),
  g(
    "Political Science",
    "Parliament",
    "parliament lok sabha rajya sabha bill law legislature",
    [
      "Parliament has two houses: Lok Sabha (elected) and Rajya Sabha (states' representatives).",
      "A bill becomes law after passing both houses and receiving the President's assent.",
      "Lok Sabha controls the executive through the no-confidence motion.",
    ],
    "Bill → both houses → President's assent → Act",
    "Write the stages in order and mention the money bill exception (only Lok Sabha).",
  ),
  g(
    "Political Science",
    "Federalism",
    "federalism centre state union list concurrent powers",
    [
      "India has a federal system with a strong centre, often called quasi-federal.",
      "Powers are divided into Union, State and Concurrent lists.",
      "The judiciary resolves disputes between the centre and states.",
    ],
    "Union List → State List → Concurrent List",
    "Use one real centre–state example to show the division of powers.",
  ),

  // Economics
  g(
    "Economics",
    "Demand and Supply",
    "demand supply elasticity equilibrium price market",
    [
      "Demand is the quantity a consumer will buy at a given price, other things equal.",
      "The demand curve slopes downward; the supply curve slopes upward.",
      "Equilibrium price is where demand equals supply.",
    ],
    "Higher price → lower quantity demanded (law of demand)",
    "Draw the diagram, label both axes, then explain in one line.",
  ),
  g(
    "Economics",
    "National Income",
    "national income gdp gnp circular flow value added",
    [
      "GDP is the market value of all final goods and services produced within a country in a year.",
      "GNP = GDP + net factor income from abroad.",
      "The three methods of measuring national income are product, income and expenditure.",
    ],
    "GNP = GDP + NFIA",
    "Say which method you are using and why double counting is avoided.",
  ),
  g(
    "Economics",
    "Money and Banking",
    "money banking credit reserve repo rbi commercial bank",
    [
      "Money works as a medium of exchange, a measure of value and a store of value.",
      "The RBI controls money supply through the repo rate, CRR and open market operations.",
      "Commercial banks create credit when they lend out deposits.",
    ],
    "RBI → repo rate, CRR, SLR → money supply",
    "Name the policy tool and the direction of its effect, not just the tool.",
  ),

  // Business Studies
  g(
    "Business Studies",
    "Forms of Business Organisation",
    "business organisation sole proprietorship partnership company cooperative",
    [
      "Sole proprietorship is easy to start but has unlimited liability.",
      "A partnership shares risk but also carries unlimited liability for partners.",
      "A company has limited liability and separate legal existence.",
    ],
    "Liability, continuity, capital and control decide the best form",
    "Compare the forms on the same three points — that is exactly how it is marked.",
  ),
  g(
    "Business Studies",
    "Marketing Mix",
    "marketing mix product price place promotion branding",
    [
      "The marketing mix is product, price, place and promotion.",
      "Product decisions cover quality, features, branding and packaging.",
      "Promotion includes advertising, sales promotion, personal selling and publicity.",
    ],
    "Product → Price → Place → Promotion",
    "Use a real brand as the example in each of the four Ps.",
  ),
  g(
    "Business Studies",
    "Functions of Management",
    "management planning organising staffing directing controlling",
    [
      "The five functions are planning, organising, staffing, directing and controlling.",
      "Planning sets objectives and the path to reach them.",
      "Controlling compares actual performance with standards and corrects deviations.",
    ],
    "Plan → Organise → Staff → Direct → Control",
    "Keep the order right; it is a process question, not a list.",
  ),

  // Accountancy
  g(
    "Accountancy",
    "Journal and Ledger",
    "journal ledger debit credit entry posting account",
    [
      "Every transaction has two effects: one account is debited, another credited.",
      "Journal is the book of original entry; ledger is the book of final entry.",
      "Debit the receiver, credit the giver is the traditional rule.",
    ],
    "Assets and expenses ↑ debit; liabilities, capital and income ↑ credit",
    "Write narration for every journal entry — it carries a mark in most papers.",
  ),
  g(
    "Accountancy",
    "Trial Balance",
    "trial balance debit credit balance errors",
    [
      "A trial balance lists ledger balances to check that debits equal credits.",
      "It detects arithmetic errors but not errors of principle.",
      "Total of the debit column must equal the total of the credit column.",
    ],
    "Total debit balances = total credit balances",
    "If it does not tally, look for a one-sided entry or a wrong carry-forward first.",
  ),
  g(
    "Accountancy",
    "Depreciation",
    "depreciation straight line written down value asset",
    [
      "Depreciation is the fall in value of a fixed asset due to use, time or obsolescence.",
      "Straight line method: (Cost − Scrap value) ÷ Useful life each year.",
      "Written down value method charges a fixed percentage on the book value.",
    ],
    "SLM = (Cost − Scrap) / Life",
    "State the method by name before calculating; the formula depends on it.",
  ),

  // Computer Science / IT
  g(
    "Computer Science",
    "Variables and Data Types",
    "variables data types integer string boolean float declaration",
    [
      "A variable is a named store for a value that can change while the program runs.",
      "Common data types are integer, float, string, boolean and list.",
      "Choose the type that matches the data: numbers for marks, text for names.",
    ],
    "name = value, where the type follows the value",
    "Name variables meaningfully — marks are given for readable code.",
  ),
  g(
    "Computer Science",
    "Loops",
    "loops for while iteration repeat range",
    [
      "A loop repeats a block of code while a condition holds or for a set number of times.",
      "A for loop is best when the number of repetitions is known.",
      "A while loop is best when you repeat until a condition changes.",
    ],
    "for i in range(n): … ; while condition: …",
    "Trace the loop with a small example on paper; it exposes off-by-one errors instantly.",
  ),
  g(
    "Computer Science",
    "Functions",
    "functions parameters return arguments definition call",
    [
      "A function is a named block that performs one task and can be reused.",
      "Parameters are the inputs; the return value is the output.",
      "Functions make a program shorter, easier to test and easier to fix.",
    ],
    "def name(parameters): … return value",
    "One function, one job. If you cannot name it in five words, split it.",
  ),
  g(
    "Computer Science",
    "Arrays and Lists",
    "arrays lists index element traversal append length",
    [
      "An array or list stores many values of the same kind under one name.",
      "Indexing usually starts at 0, so the last element is at length − 1.",
      "Traversing a list means visiting each element once, usually with a loop.",
    ],
    "list[index] reads one element; len(list) gives the count",
    "Write the index range before coding a loop; most list bugs are boundary bugs.",
  ),
  g(
    "Computer Science",
    "Algorithms and Flowcharts",
    "algorithm flowchart pseudocode steps logic design",
    [
      "An algorithm is a finite sequence of clear steps that solves a problem.",
      "A flowchart shows the same steps with standard symbols: oval start/end, rectangle process, diamond decision.",
      "Every decision in a flowchart needs a labelled Yes and No path.",
    ],
    "Start → input → process → decision → output → End",
    "Dry-run your algorithm with real numbers before writing code.",
  ),
  g(
    "Computer Science",
    "Databases and SQL",
    "database sql table query select where primary key",
    [
      "A table stores rows of records with named columns.",
      "SELECT column FROM table WHERE condition retrieves matching rows.",
      "A primary key uniquely identifies each row in a table.",
    ],
    "SELECT … FROM … WHERE …",
    "Write the SELECT and FROM lines first, then add WHERE — it keeps queries readable.",
  ),
  g(
    "Computer Science",
    "Object-Oriented Programming",
    "oop class object inheritance encapsulation polymorphism",
    [
      "A class is a blueprint; an object is an instance of that class.",
      "Encapsulation keeps data and the methods that use it together.",
      "Inheritance lets a class reuse another class's behaviour.",
    ],
    "Class → object → attributes + methods",
    "Give one real-world analogy (Student class, student object) in every OOP answer.",
  ),

  // EVS
  g(
    "EVS",
    "Living and Non-living Things",
    "living nonliving growth respiration reproduce features",
    [
      "Living things grow, respire, reproduce and respond to their surroundings.",
      "Non-living things do not grow or reproduce on their own.",
      "Some things look alive but are not, such as a car that moves.",
    ],
    "Growth + respiration + reproduction + response",
    "Give two examples of each and one reason for each example.",
  ),
  g(
    "EVS",
    "Water Cycle",
    "water cycle evaporation condensation precipitation collection rain",
    [
      "The water cycle moves water between oceans, air and land.",
      "Evaporation turns water into vapour; condensation turns vapour back into droplets.",
      "Precipitation returns the water as rain, snow or hail.",
    ],
    "Evaporation → Condensation → Precipitation → Collection",
    "Draw the cycle with arrows and label all four stages.",
  ),
  g(
    "EVS",
    "Our Environment",
    "environment pollution waste conservation trees recycle",
    [
      "Pollution is the addition of harmful substances to air, water or land.",
      "Trees reduce pollution by absorbing carbon dioxide and releasing oxygen.",
      "The three Rs — reduce, reuse, recycle — keep waste out of landfills.",
    ],
    "Reduce → Reuse → Recycle",
    "Add one action you can actually take at home; EVS answers reward practical examples.",
  ),

  // Psychology
  g(
    "Psychology",
    "Learning and Memory",
    "learning memory conditioning reinforcement forgetting recall",
    [
      "Classical conditioning pairs a neutral stimulus with a natural response.",
      "Operant conditioning strengthens behaviour with reinforcement and weakens it with punishment.",
      "Spaced revision improves long-term recall more than one long study session.",
    ],
    "Stimulus → response → reinforcement",
    "Name the theory and its psychologist together (Pavlov, Skinner) for full marks.",
  ),
  g(
    "Psychology",
    "Intelligence",
    "intelligence iq gardner multiple intelligences test",
    [
      "Intelligence is the ability to understand, adapt and solve problems.",
      "Gardner proposed multiple intelligences, including linguistic, logical and musical.",
      "IQ is a score from a standardised test, not a full measure of ability.",
    ],
    "IQ = (mental age / chronological age) × 100",
    "Critique the measure as well as describing it; evaluation marks are easy to lose.",
  ),
  g(
    "Psychology",
    "Personality",
    "personality traits big five freud id ego superego assessment",
    [
      "Personality is the stable pattern of thinking, feeling and behaving.",
      "The Big Five traits are openness, conscientiousness, extraversion, agreeableness and neuroticism.",
      "Freud described the id, ego and superego as parts of the mind.",
    ],
    "OCEAN: Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism",
    "Use a named trait theory, then give one behavioural example of each trait.",
  ),
];

export const SUBJECT_ALIASES = {
  Computer: "Computer Science",
  "Information Technology": "Computer Science",
  IT: "Computer Science",
  Maths: "Mathematics",
  Math: "Mathematics",
  Biology: "Biology",
  EVS: "EVS",
};

export function normaliseSubject(subject) {
  const value = String(subject || "").trim();
  return SUBJECT_ALIASES[value] || value;
}

export function guidesForSubject(subject) {
  const name = normaliseSubject(subject);
  return GUIDES.filter((entry) => entry.subject === name);
}

export function allPoints() {
  return GUIDES.flatMap((entry) => entry.points);
}

export function allRules() {
  return GUIDES.map((entry) => entry.rule);
}

export function findGuides(text, subjects = []) {
  const haystack = String(text || "").toLowerCase();
  const preferred = subjects.map(normaliseSubject);
  return GUIDES.map((entry) => {
    let score = 0;
    if (haystack.includes(entry.topic.toLowerCase())) score += 6;
    entry.keywords.forEach((keyword) => {
      if (haystack.includes(keyword.toLowerCase())) score += 2;
    });
    if (preferred.includes(entry.subject)) score += 1;
    return { entry, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.entry);
}