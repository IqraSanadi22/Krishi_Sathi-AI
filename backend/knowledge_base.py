"""
KrishiSathi AI – Disease Knowledge Base

This module provides a curated, editable knowledge base of crop diseases.
It is intentionally kept simple (plain Python dicts) so that agricultural
experts can add, edit, or remove entries without touching any other code.

HOW TO ADD A NEW DISEASE:
  1. Add a new entry to DISEASE_KB below.
  2. Use the PlantVillage label format as the key (or a close variant).
  3. Fill in all fields. Leave a field as "" if information is not verified.
  4. Add source references so reviewers can verify the information.
  5. Never fabricate chemical names, dosages, or references.

SOURCES:
  - ICAR (Indian Council of Agricultural Research): https://www.icar.org.in/
  - PlantVillage (Penn State): https://plantvillage.psu.edu/
  - CABI Crop Protection Compendium: https://www.cabidigitallibrary.org/
  - FAO (Food and Agriculture Organization): https://www.fao.org/
"""

from typing import Optional

# ── Main knowledge base dictionary ────────────────────────────────────────────
# Keys are matched case-insensitively against classifier labels.
# Multiple key variants can point to the same information.

DISEASE_KB: dict[str, dict] = {

    # ── Tomato ──────────────────────────────────────────────────────────────
    "tomato late blight": {
        "crop": "Tomato",
        "disease": "Late Blight",
        "pathogen": "Phytophthora infestans (water mould)",
        "description": (
            "Late blight is one of the most destructive tomato diseases, capable of "
            "destroying an entire crop in a few days under cool, wet conditions."
        ),
        "symptoms": [
            "Dark, water-soaked spots on leaves, often starting at leaf edges.",
            "White or grey mould visible on the underside of leaves in humid conditions.",
            "Brown to black lesions on stems.",
            "Fruit develops firm, brown patches.",
            "Rapid wilting and collapse of affected plant parts.",
        ],
        "management": [
            "Remove and destroy infected plant parts immediately; do not compost them.",
            "Improve air circulation by proper spacing and staking.",
            "Water at the base of plants; avoid overhead irrigation.",
            "Apply copper-based fungicides as recommended by a certified agronomist.",
            "Consult your local agricultural department or KVK for region-approved fungicides.",
        ],
        "prevention": [
            "Use certified disease-resistant tomato varieties.",
            "Practice crop rotation (avoid planting tomato or potato in the same field for 2–3 seasons).",
            "Plant in well-drained soil with good air circulation.",
            "Monitor fields regularly, especially during cool and humid weather.",
        ],
        "expert_advice": (
            "Late blight can spread very rapidly. Contact your local Krishi Vigyan Kendra (KVK) "
            "or agricultural extension officer immediately for confirmed identification and "
            "guidance on approved fungicide treatments in your region."
        ),
        "sources": [
            "PlantVillage / Penn State Extension: https://plantvillage.psu.edu/topics/tomato/infos",
            "CABI Crop Protection Compendium: Phytophthora infestans",
        ],
    },

    "tomato early blight": {
        "crop": "Tomato",
        "disease": "Early Blight",
        "pathogen": "Alternaria solani (fungus)",
        "description": (
            "Early blight is a common fungal disease that affects tomato leaves, stems, and fruit, "
            "causing significant yield loss if left unmanaged."
        ),
        "symptoms": [
            "Dark brown to black spots with concentric rings (target-board pattern) on older leaves.",
            "Yellow halo surrounding the spots.",
            "Leaves turn yellow and fall prematurely.",
            "Dark, sunken lesions at the stem collar (collar rot) in seedlings.",
            "Dark, leathery spots near the stem end of fruit.",
        ],
        "management": [
            "Remove infected lower leaves to slow spread.",
            "Avoid overhead watering; water in the morning so leaves dry during the day.",
            "Apply mulch to reduce soil splash.",
            "Consult a certified agronomist for approved fungicide recommendations.",
        ],
        "prevention": [
            "Plant resistant or tolerant varieties where available.",
            "Rotate crops to avoid planting tomato in the same location for 2 years.",
            "Maintain plant nutrition; stressed plants are more susceptible.",
            "Ensure adequate spacing for good air movement.",
        ],
        "expert_advice": (
            "If early blight is widespread in your field, consult your local KVK or "
            "agricultural extension officer for a confirmed diagnosis and treatment guidance."
        ),
        "sources": [
            "PlantVillage / Penn State Extension: https://plantvillage.psu.edu/topics/tomato/infos",
        ],
    },

    "tomato healthy": {
        "crop": "Tomato",
        "disease": None,
        "description": (
            "The image classifier suggests the tomato plant appears healthy. "
            "No significant disease symptoms were detected by the model."
        ),
        "symptoms": [],
        "management": [
            "Continue regular monitoring of your crop.",
            "Maintain good agricultural practices: proper watering, fertilisation, and pest monitoring.",
        ],
        "prevention": [
            "Monitor leaves regularly for early signs of disease.",
            "Practice crop rotation and use certified seeds.",
        ],
        "expert_advice": "If you notice unusual symptoms not detected by the model, consult your local KVK.",
        "sources": [],
    },

    "tomato bacterial spot": {
        "crop": "Tomato",
        "disease": "Bacterial Spot",
        "pathogen": "Xanthomonas vesicatoria (bacterium)",
        "description": "Bacterial spot causes spots on leaves, stems, and fruit, reducing marketability and yield.",
        "symptoms": [
            "Small, water-soaked spots that turn dark brown to black with yellow halos.",
            "Spots may merge to form large, irregular lesions.",
            "Severely affected leaves drop early.",
            "Raised, rough, brown spots on green fruit.",
        ],
        "management": [
            "Use copper-based bactericides as directed by a certified agronomist.",
            "Remove and destroy heavily infected plant debris.",
            "Do not handle plants when wet to avoid spreading bacteria.",
        ],
        "prevention": [
            "Use certified disease-free seed or transplants.",
            "Avoid overhead irrigation.",
            "Practice crop rotation.",
        ],
        "expert_advice": "Bacterial diseases are difficult to control once established. Early diagnosis by an expert is important.",
        "sources": ["PlantVillage / Penn State Extension"],
    },

    # ── Potato ──────────────────────────────────────────────────────────────
    "potato late blight": {
        "crop": "Potato",
        "disease": "Late Blight",
        "pathogen": "Phytophthora infestans (water mould)",
        "description": (
            "The same pathogen that caused the Irish Potato Famine. "
            "It is the most serious potato disease worldwide."
        ),
        "symptoms": [
            "Pale green to dark brown, water-soaked spots on leaves, often at the margins.",
            "White, downy fungal growth on the underside of spots in humid conditions.",
            "Lesions spread rapidly, turning brown and black.",
            "Infected tubers show reddish-brown, dry rot internally.",
        ],
        "management": [
            "Destroy infected haulm (tops) before harvest to prevent tuber infection.",
            "Store tubers in cool, dry, well-ventilated conditions.",
            "Consult a certified agronomist for approved fungicide timing in your region.",
        ],
        "prevention": [
            "Plant certified, disease-free seed tubers.",
            "Use resistant varieties.",
            "Avoid irrigation during evening hours.",
            "Monitor crop regularly, especially after rain.",
        ],
        "expert_advice": (
            "Late blight can destroy a potato crop within days under favourable weather. "
            "Contact your local KVK or agricultural extension officer urgently."
        ),
        "sources": ["ICAR – Central Potato Research Institute (CPRI)", "PlantVillage"],
    },

    "potato early blight": {
        "crop": "Potato",
        "disease": "Early Blight",
        "pathogen": "Alternaria solani (fungus)",
        "description": "Early blight reduces photosynthesis and causes premature defoliation in potatoes.",
        "symptoms": [
            "Dark brown circular spots with concentric rings on older leaves.",
            "Yellow tissue surrounding lesions.",
            "Leaves turn yellow and die prematurely.",
            "Shallow, dark, sunken lesions on tuber skin.",
        ],
        "management": [
            "Remove infected lower leaves.",
            "Avoid water stress.",
            "Consult an agronomist for region-appropriate fungicide options.",
        ],
        "prevention": [
            "Use certified seed tubers.",
            "Rotate crops.",
            "Maintain balanced fertilisation to reduce plant stress.",
        ],
        "expert_advice": "Seek expert guidance if defoliation is extensive or spreading rapidly.",
        "sources": ["PlantVillage / Penn State Extension"],
    },

    "potato healthy": {
        "crop": "Potato",
        "disease": None,
        "description": "The classifier suggests the potato plant appears healthy.",
        "symptoms": [],
        "management": ["Continue standard crop monitoring and good agricultural practices."],
        "prevention": ["Monitor regularly; use certified seed tubers; practice crop rotation."],
        "expert_advice": "Consult your local KVK if you notice any unusual symptoms.",
        "sources": [],
    },

    # ── Corn / Maize ─────────────────────────────────────────────────────────
    "corn common rust": {
        "crop": "Corn (Maize)",
        "disease": "Common Rust",
        "pathogen": "Puccinia sorghi (fungus)",
        "description": "Common rust is a widespread fungal disease of maize that reduces photosynthesis and grain yield.",
        "symptoms": [
            "Circular to elongated, brick-red to brown pustules on both leaf surfaces.",
            "Pustules rupture and release powdery, rust-coloured spores.",
            "Severe infections cause leaves to yellow and die early.",
        ],
        "management": [
            "Plant resistant hybrids where available.",
            "Scout fields regularly from early growth stages.",
            "Consult a certified agronomist before applying any fungicide.",
        ],
        "prevention": [
            "Use certified resistant hybrid seed.",
            "Avoid early planting when cool, humid weather promotes rust.",
            "Maintain good field drainage.",
        ],
        "expert_advice": "Seek expert advice if rust appears before silking, as this stage is most critical for yield impact.",
        "sources": ["PlantVillage", "CABI Crop Protection Compendium"],
    },

    "corn gray leaf spot": {
        "crop": "Corn (Maize)",
        "disease": "Gray Leaf Spot",
        "pathogen": "Cercospora zeae-maydis (fungus)",
        "description": "Gray leaf spot is a major maize disease favoured by warm, humid conditions with heavy dew.",
        "symptoms": [
            "Long, rectangular, grey to tan lesions with parallel edges running between leaf veins.",
            "Lesions turn grey with age.",
            "Severe infection causes large areas of leaf tissue to die.",
        ],
        "management": [
            "Plant resistant hybrids.",
            "Rotate with non-host crops.",
            "Consult an agronomist for guidance on fungicide use.",
        ],
        "prevention": [
            "Use resistant hybrid varieties.",
            "Rotate crops.",
            "Avoid dense planting which restricts air circulation.",
        ],
        "expert_advice": "If gray leaf spot is severe before or during silking, seek expert advice promptly.",
        "sources": ["PlantVillage", "CABI Crop Protection Compendium"],
    },

    "corn northern leaf blight": {
        "crop": "Corn (Maize)",
        "disease": "Northern Corn Leaf Blight",
        "pathogen": "Exserohilum turcicum (fungus)",
        "description": "Northern corn leaf blight can cause significant yield loss, especially in cool, humid regions.",
        "symptoms": [
            "Long (5–15 cm), cigar-shaped, greyish-green to tan lesions on leaves.",
            "Lesions may have a water-soaked appearance initially.",
            "Dark sporulation may be visible in lesion centres under humid conditions.",
        ],
        "management": [
            "Use resistant hybrids.",
            "Rotate crops.",
            "Consult an agronomist before any fungicide application.",
        ],
        "prevention": [
            "Plant resistant hybrids.",
            "Practice crop rotation.",
            "Remove crop debris after harvest.",
        ],
        "expert_advice": "If the disease appears above the ear leaf before tasselling, consult an agricultural expert.",
        "sources": ["PlantVillage", "CABI Crop Protection Compendium"],
    },

    "corn healthy": {
        "crop": "Corn (Maize)",
        "disease": None,
        "description": "The classifier suggests the maize plant appears healthy.",
        "symptoms": [],
        "management": ["Continue regular field monitoring and standard agronomic practices."],
        "prevention": ["Use certified seeds; rotate crops; monitor regularly for pests and diseases."],
        "expert_advice": "Contact your local KVK if any unusual symptoms appear.",
        "sources": [],
    },

    # ── Apple ────────────────────────────────────────────────────────────────
    "apple scab": {
        "crop": "Apple",
        "disease": "Apple Scab",
        "pathogen": "Venturia inaequalis (fungus)",
        "description": "Apple scab is one of the most economically important apple diseases worldwide.",
        "symptoms": [
            "Olive-green to dark brown, velvety or scaly spots on leaves and fruit.",
            "Infected leaves may curl and fall early.",
            "Fruit scabs are dark, corky, and may cause cracking.",
        ],
        "management": [
            "Remove fallen leaves and fruit to reduce overwintering inoculum.",
            "Prune to improve air circulation.",
            "Consult an agricultural expert for approved fungicide programmes.",
        ],
        "prevention": [
            "Plant scab-resistant apple varieties.",
            "Rake and destroy fallen leaves.",
            "Avoid overhead irrigation.",
        ],
        "expert_advice": "Apple scab management often requires a seasonal spray programme; consult a horticulture expert.",
        "sources": ["PlantVillage", "CABI Crop Protection Compendium"],
    },

    # ── Grape ────────────────────────────────────────────────────────────────
    "grape black rot": {
        "crop": "Grape",
        "disease": "Black Rot",
        "pathogen": "Guignardia bidwellii (fungus)",
        "description": "Grape black rot is a devastating disease that can destroy entire grape clusters.",
        "symptoms": [
            "Reddish-brown circular spots with dark borders on leaves.",
            "Tiny black spore-producing bodies (pycnidia) visible in lesion centres.",
            "Berries shrivel, turn black, and become mummified.",
        ],
        "management": [
            "Remove mummified berries and infected canes during dormant pruning.",
            "Consult a viticulture expert for approved fungicide use.",
        ],
        "prevention": [
            "Remove mummified fruit.",
            "Prune for open canopy and good air circulation.",
            "Consult a certified agronomist before applying fungicides.",
        ],
        "expert_advice": "Black rot control requires timely action early in the season; consult an expert promptly.",
        "sources": ["PlantVillage", "CABI Crop Protection Compendium"],
    },
}

# ── Aliases (alternative label formats) ───────────────────────────────────────
# Maps alternative spellings or formats to the canonical keys above.
_ALIASES: dict[str, str] = {
    "tomato___late_blight": "tomato late blight",
    "tomato___early_blight": "tomato early blight",
    "tomato___healthy": "tomato healthy",
    "tomato___bacterial_spot": "tomato bacterial spot",
    "potato___late_blight": "potato late blight",
    "potato___early_blight": "potato early blight",
    "potato___healthy": "potato healthy",
    "corn_(maize)___common_rust": "corn common rust",
    "corn_(maize)___gray_leaf_spot": "corn gray leaf spot",
    "corn_(maize)___northern_leaf_blight": "corn northern leaf blight",
    "corn_(maize)___healthy": "corn healthy",
    "apple___apple_scab": "apple scab",
    "grape___black_rot": "grape black rot",
}


# ── Public API ─────────────────────────────────────────────────────────────────
def get_disease_info(label: str) -> str:
    """
    Returns a formatted knowledge-base summary for the given classifier label.
    Returns a generic 'not found' message if the label is not in the KB.

    The label is normalised (lowercased, underscores → spaces) before lookup.
    """
    if not label:
        return "No prediction label provided."

    # Normalise: lowercase, underscores to spaces
    normalised = label.lower().replace("___", " ").replace("_", " ").strip()

    # Check aliases first, then direct lookup
    canonical = _ALIASES.get(normalised, normalised)
    # Also try with triple-underscore alias after normalising
    if canonical not in DISEASE_KB:
        canonical = _ALIASES.get(label.lower(), normalised)

    info = DISEASE_KB.get(canonical)
    if info is None:
        return (
            f"No specific knowledge-base entry is available for '{label}'. "
            "The image classifier may have identified a condition outside the current knowledge base. "
            "Please consult your local Krishi Vigyan Kendra (KVK) or agricultural extension officer "
            "for guidance specific to your crop and region."
        )

    # Format as readable text for the Gemini prompt
    crop = info.get("crop", "")
    disease = info.get("disease") or "Healthy / No Disease Detected"
    description = info.get("description", "")
    symptoms = info.get("symptoms", [])
    management = info.get("management", [])
    prevention = info.get("prevention", [])
    expert = info.get("expert_advice", "")
    sources = info.get("sources", [])

    lines = [
        f"Crop: {crop}",
        f"Condition: {disease}",
        f"Description: {description}",
    ]
    if symptoms:
        lines.append("Symptoms: " + "; ".join(symptoms))
    if management:
        lines.append("Management: " + "; ".join(management))
    if prevention:
        lines.append("Prevention: " + "; ".join(prevention))
    if expert:
        lines.append(f"Expert Advice: {expert}")
    if sources:
        lines.append("Sources: " + ", ".join(sources))

    return "\n".join(lines)
