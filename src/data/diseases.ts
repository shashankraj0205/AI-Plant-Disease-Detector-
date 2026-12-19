export type SeverityLevel = 'healthy' | 'moderate' | 'high';

export interface DiseaseProfile {
  className: string;
  crop: string;
  condition: string;
  severity: SeverityLevel;
  pathogenType: 'None' | 'Fungal' | 'Bacterial' | 'Viral' | 'Oomycete' | 'Pest';
  symptoms: string;
  cause: string;
  treatment: string;
  timeline: string;
  prevention: string;
}

export const CLASS_NAMES: string[] = [
  'Apple___Apple_scab',
  'Apple___Black_rot',
  'Apple___Cedar_apple_rust',
  'Apple___healthy',
  'Blueberry___healthy',
  'Cherry_(including_sour)___Powdery_mildew',
  'Cherry_(including_sour)___healthy',
  'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
  'Corn_(maize)___Common_rust_',
  'Corn_(maize)___Northern_Leaf_Blight',
  'Corn_(maize)___healthy',
  'Grape___Black_rot',
  'Grape___Esca_(Black_Measles)',
  'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)',
  'Grape___healthy',
  'Orange___Haunglongbing_(Citrus_greening)',
  'Peach___Bacterial_spot',
  'Peach___healthy',
  'Pepper,_bell___Bacterial_spot',
  'Pepper,_bell___healthy',
  'Potato___Early_blight',
  'Potato___Late_blight',
  'Potato___healthy',
  'Raspberry___healthy',
  'Soybean___healthy',
  'Squash___Powdery_mildew',
  'Strawberry___Leaf_scorch',
  'Strawberry___healthy',
  'Tomato___Bacterial_spot',
  'Tomato___Early_blight',
  'Tomato___Late_blight',
  'Tomato___Leaf_Mold',
  'Tomato___Septoria_leaf_spot',
  'Tomato___Spider_mites Two-spotted_spider_mite',
  'Tomato___Target_Spot',
  'Tomato___Tomato_Yellow_Leaf_Curl_Virus',
  'Tomato___Tomato_mosaic_virus',
  'Tomato___healthy',
];

export const DISEASE_DATABASE: Record<string, DiseaseProfile> = {
  Apple___Apple_scab: {
    className: 'Apple___Apple_scab',
    crop: 'Apple',
    condition: 'Apple Scab',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'Olive-green to dark brown velvety spots appear on upper and lower leaf surfaces, later thickening into corky lesions that cause yellowing and premature leaf drop.',
    cause:
      'Caused by the fungus Venturia inaequalis, which overwinters in fallen apple leaves and releases spores during cool, wet spring weather.',
    treatment:
      'Remove and dispose of severely infected leaves. Apply a sulfur, copper-based, or captan fungicide every 7 to 14 days during wet spring growth stages following label directions.',
    timeline:
      'Days 1–7: Prune crowded canopy limbs and begin protectant sprays.\nWeeks 2–4: New shoots should emerge free of velvety lesions.\nWeeks 5–8: Maintain airflow and monitor after prolonged rain events.\nAutumn: Rake and destroy fallen leaves to halt overwintering spores.',
    prevention:
      'Select scab-resistant cultivars, prune annually for sunlight penetration, and water at the soil line rather than overhead.',
  },
  Apple___Black_rot: {
    className: 'Apple___Black_rot',
    crop: 'Apple',
    condition: 'Black Rot',
    severity: 'high',
    pathogenType: 'Fungal',
    symptoms:
      'Small purple flecks enlarge into circular tan-to-brown "frogeye" leaf spots with crisp purple borders, accompanied by sunken limb cankers and rotting fruit.',
    cause:
      'Caused by Botryosphaeria obtusa, which enters through pruning wounds, winter injury, or dead wood and spreads via rain splash.',
    treatment:
      'Prune out dead wood, mummified fruit, and cankered branches at least 15 cm below visible damage. Disinfect shears between cuts and apply a registered fungicide from green tip through summer.',
    timeline:
      'Days 1–5: Remove infected twigs and mummified fruit from tree and ground.\nWeeks 2–3: Apply copper or captan protectant before wet spells.\nWeeks 4–8: Inspect fruit and inner canopy for secondary frogeye spots.',
    prevention:
      'Keep trees vigorous with balanced fertilization, sterilize pruning tools, and clear orchard floor debris each season.',
  },
  Apple___Cedar_apple_rust: {
    className: 'Apple___Cedar_apple_rust',
    crop: 'Apple',
    condition: 'Cedar Apple Rust',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'Bright yellow-orange spots appear on upper leaf surfaces, gradually developing small black dots at the center and tubular spore structures underneath.',
    cause:
      'Caused by Gymnosporangium juniperi-virginianae, a heteroecious fungus cycling between apple trees and eastern red cedar or juniper hosts.',
    treatment:
      'Apply myclobutanil, sulfur, or mancozeb sprays at pink bud stage and continue at 7- to 10-day intervals through petal fall. Remove nearby juniper galls if practical.',
    timeline:
      'Days 1–7: Check nearby cedars for orange gelatinous galls after spring rain.\nWeeks 2–4: Protect emerging apple foliage with targeted fungicide.\nWeeks 5–6: Spore release concludes; inspect foliage for lesion arrest.',
    prevention:
      'Plant rust-resistant apple varieties and maintain physical distance from susceptible ornamental junipers.',
  },
  Apple___healthy: {
    className: 'Apple___healthy',
    crop: 'Apple',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Uniform deep green foliage with crisp serrated margins, intact venation, and no spotting, bronzing, mildew, or edge necrosis.',
    cause: 'Optimal horticultural care, balanced soil nutrition, and low pathogen pressure.',
    treatment: 'No chemical or curative intervention is required. Continue routine orchard scouting.',
    timeline:
      'Ongoing: Inspect new growth weekly during spring rains.\nSeasonal: Maintain balanced compost mulch and dormant-season structural pruning.',
    prevention:
      'Keep base soil mulched without touching the trunk, irrigate deeply during dry periods, and prune for open airflow.',
  },
  Blueberry___healthy: {
    className: 'Blueberry___healthy',
    crop: 'Blueberry',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Glossy green oval leaves with clean edges, strong shoot vigor, and no chlorosis, scorch, or fungal spotting.',
    cause: 'Proper acidic soil pH (4.5–5.2), consistent moisture, and healthy root-zone aeration.',
    treatment: 'No treatment needed. Maintain pine-bark mulch and acidic irrigation balance.',
    timeline:
      'Ongoing: Test soil pH twice yearly.\nSeasonal: Prune older non-productive canes after dormancy sets in.',
    prevention:
      'Avoid alkaline fertilizers, protect shallow roots with organic mulch, and ensure rapid drainage after heavy rain.',
  },
  'Cherry_(including_sour)___Powdery_mildew': {
    className: 'Cherry_(including_sour)___Powdery_mildew',
    crop: 'Cherry',
    condition: 'Powdery Mildew',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'White powdery fungal coating develops primarily on young shoots and leaf undersides, causing upward leaf curling, puckering, and stunted tips.',
    cause:
      'Caused by Podosphaera clandestina, thriving in warm days, cool nights, high humidity, and dense shaded foliage.',
    treatment:
      'Thin dense shoots to boost airflow. Apply wettable sulfur, potassium bicarbonate, or horticultural neem oil early in the morning or evening, repeating every 7 to 10 days.',
    timeline:
      'Days 1–5: Prune heavily infected shoot tips and bag debris.\nWeeks 2–3: Apply organic or synthetic protectant to new unfurling leaves.\nWeeks 4–6: Reassess leaf undersides for fresh white mycelium.',
    prevention:
      'Avoid excess nitrogen fertilizer that spurs soft susceptible shoots, and avoid overhead irrigation late in the day.',
  },
  'Cherry_(including_sour)___healthy': {
    className: 'Cherry_(including_sour)___healthy',
    crop: 'Cherry',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Vibrant, smooth serrated cherry leaves with healthy petiole glands and zero powdery coating, shot-hole lesions, or leaf curl.',
    cause: 'Good canopy airflow, consistent irrigation, and effective seasonal sanitation.',
    treatment: 'No intervention required. Maintain standard orchard monitoring.',
    timeline:
      'Ongoing: Check tender shoot tips during humid late-spring spells.\nAnnual: Conduct light summer pruning after harvest to maintain light penetration.',
    prevention:
      'Irrigate at soil level, clear fallen foliage after autumn leaf drop, and avoid unnecessary high-nitrogen feeding.',
  },
  'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot': {
    className: 'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
    crop: 'Corn (Maize)',
    condition: 'Gray Leaf Spot',
    severity: 'high',
    pathogenType: 'Fungal',
    symptoms:
      'Narrow, rectangular tan-to-gray lesions strictly bordered by parallel leaf veins; lesions coalesce under humidity and cause severe blighting.',
    cause:
      'Caused by Cercospora zeae-maydis, overwintering in corn crop residue and splashing upward during warm, prolonged humid conditions.',
    treatment:
      'For high-value fields above economic threshold near tasseling, apply a foliar strobilurin or triazole fungicide. Avoid applying nitrogen stress-free late in infection.',
    timeline:
      'Days 1–7: Scout lower canopy leaves to estimate percentage of leaf area affected.\nWeeks 2–3: Protect ear leaf if lesions advance above the third leaf below the ear.\nPost-harvest: Incorporate or rotate crop residue away from the next season.',
    prevention:
      'Plant resistant maize hybrids, rotate away from corn for 1–2 years, and manage surface residue through balanced tillage.',
  },
  'Corn_(maize)___Common_rust_': {
    className: 'Corn_(maize)___Common_rust_',
    crop: 'Corn (Maize)',
    condition: 'Common Rust',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'Small, oval-to-elongated cinnamon-brown raised pustules appear on both upper and lower leaf surfaces, rupturing to release powdery spores.',
    cause:
      'Caused by Puccinia sorghi, carried long distances on wind currents and favored by cool temperatures (16–25°C) and heavy morning dew.',
    treatment:
      'Healthy field corn often tolerates mild infections. For sweet corn or severe early-stage outbreaks, apply a labeled azoxystrobin or pyraclostrobin fungicide promptly.',
    timeline:
      'Days 1–5: Monitor pustule density on upper leaves during cool damp weeks.\nWeeks 2–3: Re-check new foliage after warming temperatures slow spore germination.\nWeeks 4–6: Assess ear fill and stalk strength before harvest.',
    prevention:
      'Select rust-resistant hybrid seed and plant early to escape peak windborne spore arrival.',
  },
  'Corn_(maize)___Northern_Leaf_Blight': {
    className: 'Corn_(maize)___Northern_Leaf_Blight',
    crop: 'Corn (Maize)',
    condition: 'Northern Leaf Blight',
    severity: 'high',
    pathogenType: 'Fungal',
    symptoms:
      'Long, elliptical cigar-shaped gray-green to tan lesions (2.5 to 15 cm) developing on lower leaves first and moving upward.',
    cause:
      'Caused by the fungus Exserohilum turcicum, thriving in moderate temperatures with extended leaf wetness from dew or rain.',
    treatment:
      'Apply a foliar fungicide at tasseling/silking if lesions appear on or just below the ear leaf in susceptible varieties. Remove isolated garden stalks if heavily blighted.',
    timeline:
      'Days 1–7: Quantify lesion progression relative to the ear leaf.\nWeeks 2–4: Protect upper photosynthetic leaf area during grain fill.\nPost-harvest: Bury or compost residual stalks away from next season plots.',
    prevention:
      'Prioritize resistant corn hybrids, practice 2-year crop rotation, and improve row airflow.',
  },
  'Corn_(maize)___healthy': {
    className: 'Corn_(maize)___healthy',
    crop: 'Corn (Maize)',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Clean, turgid deep green blades with intact parallel veins and zero rust pustules, cigar-shaped lesions, or chlorotic streaking.',
    cause: 'Adequate soil nitrogen, optimal planting density, and resilient genetics.',
    treatment: 'No treatment needed. Continue periodic scouting through silking and grain fill.',
    timeline:
      'Ongoing: Inspect lower third of the canopy weekly during cool wet periods.\nPre-tassel: Verify balanced moisture and nutrient uptake.',
    prevention:
      'Rotate crops annually, maintain proper row spacing, and eliminate volunteer corn plants.',
  },
  Grape___Black_rot: {
    className: 'Grape___Black_rot',
    crop: 'Grape',
    condition: 'Black Rot',
    severity: 'high',
    pathogenType: 'Fungal',
    symptoms:
      'Reddish-brown circular leaf spots containing dark borders and rings of tiny black fruiting bodies; grapes shrivel into hard black mummies.',
    cause:
      'Caused by Guignardia bidwellii, surviving winter inside mummified berries and infected canes before spreading in warm spring rain.',
    treatment:
      'Strip and destroy mummified fruit and infected leaves immediately. Apply protective sprays (mancozeb, captan, or copper/sulfur options) from early shoot growth through 4 weeks post-bloom.',
    timeline:
      'Days 1–5: Remove all visible mummies and heavily spotted leaves.\nWeeks 2–4: Maintain consistent spray interval around bloom and fruit set.\nWeeks 5–8: Monitor berry clusters closely for dark pinpoint pits.',
    prevention:
      'Train vines for open air movement, keep weeds cleared beneath the trellis, and sanitize dormant prunings.',
  },
  'Grape___Esca_(Black_Measles)': {
    className: 'Grape___Esca_(Black_Measles)',
    crop: 'Grape',
    condition: 'Esca (Black Measles)',
    severity: 'high',
    pathogenType: 'Fungal',
    symptoms:
      'Distinctive interveinal "tiger-stripe" chlorosis and scorching on leaves, dark streaking inside cut wood, and small dark spots on ripening berries.',
    cause:
      'A complex of trunk-invading fungi (including Phaeomoniella and Phaeoacremonium) entering primarily through large pruning wounds.',
    treatment:
      'There is no curative foliar spray once established. Prune back visibly dead cordons to healthy wood during dry weather, paint large wounds with pruning sealant, and isolate heavily declined vines.',
    timeline:
      'Days 1–7: Flag affected vines to avoid cross-contaminating healthy vines during pruning.\nWeeks 2–6: Optimize irrigation and reduce heat stress during summer.\nDormant season: Re-train healthy basal shoots or remove severely dead trunks.',
    prevention:
      'Prune late in winter during dry conditions, disinfect shears between vines, and avoid unnecessarily large trunk cuts.',
  },
  'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)': {
    className: 'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)',
    crop: 'Grape',
    condition: 'Leaf Blight (Isariopsis Spot)',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'Irregular reddish-brown to dark brown angular blotches with faint yellow halos on mature leaves, causing premature late-season defoliation.',
    cause:
      'Caused by Pseudocercospora vitis, encouraged by warm humid weather, stagnant canopy air, and lingering leaf wetness.',
    treatment:
      'Prune excessive leafy shoots to open the canopy. Apply a copper-based fungicide or targeted vineyard protectant if defoliation threatens ripening clusters.',
    timeline:
      'Days 1–7: Collect shed infected leaves and trim inner canopy congestion.\nWeeks 2–4: Verify lesion arrest on newly exposed mid-shoot leaves.\nAutumn: Rake vineyard floor thoroughly after drop.',
    prevention:
      'Practice balanced canopy management, drip irrigation instead of overhead watering, and thorough fall sanitation.',
  },
  Grape___healthy: {
    className: 'Grape___healthy',
    crop: 'Grape',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Broad, cleanly lobed green leaves with uniform color and crisp veins, free from tiger-striping, spots, or powdery residue.',
    cause: 'Well-managed trellis airflow, sunlight exposure, and clean pruning hygiene.',
    treatment: 'No treatment required. Maintain routine vineyard canopy scouting.',
    timeline:
      'Ongoing: Inspect lower shaded leaves after humid nights.\nSeasonal: Execute shoot positioning and post-harvest leaf cleanup.',
    prevention:
      'Sterilize pruning tools between blocks, maintain drip irrigation, and remove mummified berries each winter.',
  },
  'Orange___Haunglongbing_(Citrus_greening)': {
    className: 'Orange___Haunglongbing_(Citrus_greening)',
    crop: 'Orange (Citrus)',
    condition: 'Huanglongbing (Citrus Greening)',
    severity: 'high',
    pathogenType: 'Bacterial',
    symptoms:
      'Asymmetrical blotchy yellowing (mottling) across the leaf midrib that does not mirror both sides, followed by twig dieback and bitter misshapen fruit.',
    cause:
      'Caused by the phloem-limited bacterium Candidatus Liberibacter asiaticus, vectored by the Asian citrus psyllid insect.',
    treatment:
      'No known cure exists for infected trees. Notify local agricultural extension authorities immediately, control psyllid vectors rigorously, and remove confirmed trees to protect neighboring groves.',
    timeline:
      'Days 1–3: Quarantine suspect trees and inspect tender flushes for psyllid nymphs.\nWeeks 1–2: Submit laboratory PCR confirmation via extension services.\nFollow-up: Implement regional vector suppression and remove confirmed sources.',
    prevention:
      'Source only certified disease-free nursery stock, monitor new shoots regularly, and manage psyllid populations early.',
  },
  Peach___Bacterial_spot: {
    className: 'Peach___Bacterial_spot',
    crop: 'Peach',
    condition: 'Bacterial Spot',
    severity: 'high',
    pathogenType: 'Bacterial',
    symptoms:
      'Small water-soaked angular spots turn dark purple-black and drop out, leaving a ragged "shot-hole" appearance along with yellowing and fruit pitting.',
    cause:
      'Caused by Xanthomonas arboricola pv. pruni, thriving in warm, breezy, wet spring conditions and entering through natural leaf stomata.',
    treatment:
      'Apply copper-based bactericides at dormant/bud-swell stage and low-rate protectants only as labeled for active foliage to avoid phytotoxicity. Remove heavily blighted twigs.',
    timeline:
      'Days 1–7: Stop overhead watering and thin crowded limbs.\nWeeks 2–4: Monitor leaf drop and newly expanding shoots.\nPost-harvest: Plan dormant copper applications before leaf fall and bud break.',
    prevention:
      'Choose resistant peach cultivars, avoid sandy wind-scoured planting sites, and maintain moderate balanced nitrogen.',
  },
  Peach___healthy: {
    className: 'Peach___healthy',
    crop: 'Peach',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Long, lance-shaped deep green leaves with clean pointed tips and no shot-hole perforations, curling, or yellowing.',
    cause: 'Well-drained soil, adequate sunlight in an open-center canopy, and preventive sanitation.',
    treatment: 'No treatment required. Continue regular monitoring of new spring growth.',
    timeline:
      'Ongoing: Inspect tips after warm wind-driven rain.\nDormant season: Maintain open vase pruning structure.',
    prevention:
      'Provide morning sunlight to dry dew quickly, apply organic mulch around the drip line, and avoid over-fertilizing.',
  },
  'Pepper,_bell___Bacterial_spot': {
    className: 'Pepper,_bell___Bacterial_spot',
    crop: 'Bell Pepper',
    condition: 'Bacterial Spot',
    severity: 'high',
    pathogenType: 'Bacterial',
    symptoms:
      'Small water-soaked spots expand into dark brown-black circular lesions with yellow halos, leading to yellowed leaves that drop prematurely and scabby fruit.',
    cause:
      'Caused by Xanthomonas campestris pv. vesicatoria, spreading quickly via rain splash, infected seeds, and wet handling tools.',
    treatment:
      'Remove severely affected lower leaves while foliage is dry. Apply copper hydroxide tank-mixed with mancozeb (where labeled) every 7 days during wet spells to suppress bacterial spread.',
    timeline:
      'Days 1–5: Switch strictly to drip irrigation and avoid working in wet rows.\nWeeks 2–3: Remove infected plant debris from the bed perimeter.\nWeeks 4–6: Assess upper foliage canopy for clean new leaf sets.',
    prevention:
      'Use certified disease-free seed, rotate away from solanaceous crops for 3 years, and stake plants to prevent soil splash.',
  },
  'Pepper,_bell___healthy': {
    className: 'Pepper,_bell___healthy',
    crop: 'Bell Pepper',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Smooth, glossy medium-to-dark green leaves with clean margins and robust branching, free of dark spots or yellowing.',
    cause: 'Warm soil, steady drip moisture, and clean transplant sourcing.',
    treatment: 'No intervention required. Maintain consistent watering to prevent blossom-end stress.',
    timeline:
      'Ongoing: Scout leaf undersides twice weekly during humid weather.\nHarvest phase: Support heavy fruiting branches cleanly off the soil.',
    prevention:
      'Mulch beds with straw or film to reduce splash, space plants generously, and sanitize pruning knives.',
  },
  Potato___Early_blight: {
    className: 'Potato___Early_blight',
    crop: 'Potato',
    condition: 'Early Blight',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'Dark brown circular lesions showing classic concentric target-like rings on older lower leaves, gradually surrounded by yellow tissue.',
    cause:
      'Caused by Alternaria solani, attacking stressed or aging foliage during alternating wet and dry warm weather.',
    treatment:
      'Remove badly affected lower leaves to reduce inoculum. Apply chlorothalonil, copper, or azoxystrobin fungicide on a 7- to 10-day schedule if disease advances toward the upper canopy.',
    timeline:
      'Days 1–7: Check soil moisture and nitrogen nutrition; remove lower blighted foliage.\nWeeks 2–4: Protect mid-canopy foliage through tuber bulking.\nPre-harvest: Allow vines to die back cleanly before digging tubers.',
    prevention:
      'Plant certified seed tubers, rotate fields every 3 years, mulch soil surface, and avoid evening overhead watering.',
  },
  Potato___Late_blight: {
    className: 'Potato___Late_blight',
    crop: 'Potato',
    condition: 'Late Blight',
    severity: 'high',
    pathogenType: 'Oomycete',
    symptoms:
      'Irregular water-soaked pale green-to-black blotches rapidly expand from leaf tips with delicate white downy growth along undersides in cool damp air.',
    cause:
      'Caused by Phytophthora infestans, an aggressive oomycete capable of wiping out entire potato canopies within days under cool wet conditions.',
    treatment:
      'Act immediately: destroy isolated infected plants by bagging them (do not compost). Apply targeted oomycete fungicides (e.g., copper protectant preventively or mandated systemic products locally) and halt overhead irrigation.',
    timeline:
      'Hours 1–24: Bag and remove severely blighted plants immediately to halt spore release.\nDays 2–7: Treat surrounding healthy plants preventively and inspect daily.\nWeeks 2–3: Wait 2 weeks after vine kill before harvesting tubers to prevent storage rot.',
    prevention:
      'Plant certified blight-free seed potatoes, eliminate cull piles and volunteer plants, and maintain high airflow.',
  },
  Potato___healthy: {
    className: 'Potato___healthy',
    crop: 'Potato',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Lush, deep green compound leaflets with clean edges, strong upright stems, and zero target rings or water-soaked blotches.',
    cause: 'Disease-free seed tubers, optimal hilling, balanced moisture, and cool root zone.',
    treatment: 'No treatment required. Continue monitoring lower leaves during cool rainy fronts.',
    timeline:
      'Ongoing: Check lower canopy weekly for early spots.\nHilling stage: Keep developing tubers well covered from light.',
    prevention:
      'Rotate outside the nightshade family, water at base level in the morning, and ensure brisk drainage.',
  },
  Raspberry___healthy: {
    className: 'Raspberry___healthy',
    crop: 'Raspberry',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Bright green toothed compound leaves with crisp ribs, balanced cane growth, and no mosaic mottling, rust, or leaf scorch.',
    cause: 'Good trellis ventilation, clean nursery canes, and consistent drip watering.',
    treatment: 'No treatment required. Keep rows weed-free and neatly trellised.',
    timeline:
      'Ongoing: Inspect underside of lower leaves during damp periods.\nPost-harvest: Cut out spent floricanes promptly at soil level.',
    prevention:
      'Avoid overhead sprinkling, maintain 45–60 cm row widths for airflow, and refresh organic mulch each spring.',
  },
  Soybean___healthy: {
    className: 'Soybean___healthy',
    crop: 'Soybean',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Vibrant trifoliate leaves with even coloration, sturdy petioles, and zero bacterial blight, rust pustules, or mosaic crinkling.',
    cause: 'Healthy soil inoculation, well-drained seedbed, and balanced micronutrient availability.',
    treatment: 'No intervention required. Continue standard scouting through pod fill.',
    timeline:
      'Ongoing: Scout field margins weekly during flowering and pod set.\nMid-season: Check soil moisture to avoid drought stress during pod expansion.',
    prevention:
      'Rotate with non-legume grains such as corn, use treated clean seed, and control weed hosts.',
  },
  Squash___Powdery_mildew: {
    className: 'Squash___Powdery_mildew',
    crop: 'Squash',
    condition: 'Powdery Mildew',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'Talcum-like white powdery patches develop on both upper and lower leaf surfaces and petioles, eventually turning foliage yellow, brittle, and dry.',
    cause:
      'Caused mainly by Podosphaera xanthii, favored by warm dry days, humid nights, and crowded maturing squash vines.',
    treatment:
      'Prune oldest heavily coated leaves to boost airflow. Spray potassium bicarbonate, wettable sulfur (avoiding temperatures above 32°C), or horticultural neem oil thoroughly over both leaf surfaces every 7 days.',
    timeline:
      'Days 1–5: Remove severely shaded or whitened bottom leaves.\nWeeks 2–3: Repeat foliar sprays after rain and monitor new crown leaves.\nWeeks 4–6: Maintain steady soil moisture to preserve healthy fruit development.',
    prevention:
      'Plant powdery-mildew-resistant squash varieties, space vines widely, and deliver full sun.',
  },
  Strawberry___Leaf_scorch: {
    className: 'Strawberry___Leaf_scorch',
    crop: 'Strawberry',
    condition: 'Leaf Scorch',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'Numerous small irregular dark purple blotches without white centers merge across the leaf, causing margins to curl upward and appear burnt or scorched.',
    cause:
      'Caused by Diplocarpon earlianum, thriving in wet spring weather and splashing rapidly from old overwintered strawberry leaves.',
    treatment:
      'Remove heavily scorched leaves after harvest or during renovation. Apply a copper-based or labeled captan fungicide during cool damp periods to shield emerging foliage.',
    timeline:
      'Days 1–7: Shear and dispose of heavily infected old foliage without burying it.\nWeeks 2–4: Encourage vigorous new leaf emergence with light balanced feeding.\nOngoing: Keep beds clear of matted weeds for fast leaf drying.',
    prevention:
      'Use drip irrigation, select resistant cultivars, mulch cleanly with straw, and thin dense runner mats.',
  },
  Strawberry___healthy: {
    className: 'Strawberry___healthy',
    crop: 'Strawberry',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Fresh, bright green trifoliate leaves with crisp serrated borders and zero purple blotches, edge scorching, or dusty webbing.',
    cause: 'Elevated airflow, clean straw mulch, and balanced soil moisture.',
    treatment: 'No treatment required. Continue regular runner management.',
    timeline:
      'Ongoing: Check crowns and older leaves after cool rainy stretches.\nAnnual: Renovate beds post-harvest to keep crowns vigorous.',
    prevention:
      'Water strictly at ground level in the morning, avoid overcrowding crowns, and replace beds every 3–4 years.',
  },
  Tomato___Bacterial_spot: {
    className: 'Tomato___Bacterial_spot',
    crop: 'Tomato',
    condition: 'Bacterial Spot',
    severity: 'high',
    pathogenType: 'Bacterial',
    symptoms:
      'Small dark brown water-soaked leaf spots (1–3 mm) surrounded by yellow halos; spots may merge, causing scorched tissue and raised scabby pits on green fruit.',
    cause:
      'Caused by Xanthomonas species, spread readily via splashing water, windblown rain, wet clothing, and contaminated seed.',
    treatment:
      'Prune lower affected leaves using sanitized shears once dry. Apply copper hydroxide combined with mancozeb (following product labels) weekly during wet conditions to curb spread.',
    timeline:
      'Days 1–5: Eliminate overhead watering and sanitize stakes and tools.\nWeeks 2–3: Bag clipped foliage rather than composting.\nWeeks 4–6: Inspect new upper trusses to ensure fresh leaves emerge clean.',
    prevention:
      'Plant certified disease-free seed, mulch around stems, maintain generous spacing, and rotate away from tomatoes/peppers for 3 years.',
  },
  Tomato___Early_blight: {
    className: 'Tomato___Early_blight',
    crop: 'Tomato',
    condition: 'Early Blight',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'Dark brown lesions with distinct concentric bullseye rings start on lower mature leaves, surrounded by bright yellow chlorotic halos that trigger defoliation.',
    cause:
      'Caused by Alternaria solani, overwintering on crop debris and splashing onto lower foliage during warm, humid weather.',
    treatment:
      'Prune affected bottom leaves up to 30 cm off the soil. Apply chlorothalonil, copper fungicide, or Bacillus subtilis biofungicide every 7 to 10 days after rain.',
    timeline:
      'Days 1–5: Strip lower spotted branches and refresh straw mulch.\nWeeks 2–3: Begin protective spray cadence targeting remaining clean foliage.\nWeeks 4–6: Confirm new upper leaves remain ring-free during fruit ripening.',
    prevention:
      'Stake or cage tomatoes for air circulation, water exclusively at the root zone, and rotate garden beds every 2–3 years.',
  },
  Tomato___Late_blight: {
    className: 'Tomato___Late_blight',
    crop: 'Tomato',
    condition: 'Late Blight',
    severity: 'high',
    pathogenType: 'Oomycete',
    symptoms:
      'Large irregular dark olive-to-brown water-soaked patches rapidly kill foliage, with pale white fuzzy sporulation visible on undersides during humid mornings.',
    cause:
      'Caused by Phytophthora infestans, an oomycete spreading swiftly by wind and cool, wet weather across tomato and potato plots.',
    treatment:
      'Immediately remove and bag severely blighted plants to protect neighboring crops. Spray unaffected tomatoes with labeled copper or targeted protectant fungicides ahead of rain.',
    timeline:
      'Hours 1–24: Isolate and dispose of badly infected vines in sealed bags.\nDays 2–7: Monitor remaining vines daily for fresh dark stem lesions.\nWeeks 2–3: Maintain preventive shield through any cool misty stretch.',
    prevention:
      'Plant resistant tomato varieties, avoid planting near potatoes, space generously, and keep leaves strictly dry.',
  },
  Tomato___Leaf_Mold: {
    className: 'Tomato___Leaf_Mold',
    crop: 'Tomato',
    condition: 'Leaf Mold',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'Pale greenish-yellow blotches appear on upper leaf surfaces, corresponding directly to velvety olive-green to purplish fungal mold on the underside.',
    cause:
      'Caused by Passalora fulva, thriving in high humidity (>85%) inside greenhouses, high tunnels, or dense outdoor canopies.',
    treatment:
      'Increase ventilation immediately (open vents, add oscillating fans in greenhouses). Remove heavily molded lower leaves and apply copper or chlorothalonil fungicide as needed.',
    timeline:
      'Days 1–4: Reduce ambient humidity below 80% and prune dense suckers.\nWeeks 2–3: Scout leaf undersides daily to confirm mold drying.\nWeeks 4–6: Maintain morning irrigation and open foliage spacing.',
    prevention:
      'Select leaf-mold-resistant hybrids, keep plants widely spaced, and avoid trapping damp air overnight.',
  },
  Tomato___Septoria_leaf_spot: {
    className: 'Tomato___Septoria_leaf_spot',
    crop: 'Tomato',
    condition: 'Septoria Leaf Spot',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'Clusters of tiny circular spots (2–5 mm) with pale gray-white centers and dark brown borders speckle lower leaves, leading to rapid yellowing and drop.',
    cause:
      'Caused by Septoria lycopersici, persisting in soil debris and splashing upward during wet warm spring and summer rainstorms.',
    treatment:
      'Pick off spotted bottom leaves cleanly and dispose of them off-site. Apply chlorothalonil, copper, or potassium bicarbonate sprays every 7 to 10 days to halt upward climb.',
    timeline:
      'Days 1–5: Strip lower spotted leaflets and spread clean mulch to block soil splash.\nWeeks 2–4: Maintain consistent spray interval after wet weather.\nWeeks 5–6: Evaluate fruit load protection in upper healthy foliage.',
    prevention:
      'Clear garden debris every autumn, avoid wetting leaves when watering, and rotate out of nightshades for 3 years.',
  },
  'Tomato___Spider_mites Two-spotted_spider_mite': {
    className: 'Tomato___Spider_mites Two-spotted_spider_mite',
    crop: 'Tomato',
    condition: 'Two-Spotted Spider Mite',
    severity: 'moderate',
    pathogenType: 'Pest',
    symptoms:
      'Fine yellow or silvery stippling covers leaves, turning them bronze and dry, accompanied by delicate silk webbing and tiny moving specks on undersides.',
    cause:
      'Infestation by Tetranychus urticae, accelerating explosively in hot, dry, dusty conditions with low natural predator populations.',
    treatment:
      'Rinse leaf undersides firmly with a steady stream of water to dislodge mites and webbing. Apply insecticidal soap, horticultural neem oil, or release predatory mites (Phytoseiulus persimilis).',
    timeline:
      'Days 1–3: Spray undersides thoroughly with water and insecticidal soap.\nDays 5–10: Re-apply to eliminate newly hatched larvae.\nWeeks 3–4: Maintain moderate soil moisture to reduce heat stress.',
    prevention:
      'Keep foliage clean of heavy dust, avoid broad-spectrum insecticides that wipe out beneficial predators, and water consistently.',
  },
  Tomato___Target_Spot: {
    className: 'Tomato___Target_Spot',
    crop: 'Tomato',
    condition: 'Target Spot',
    severity: 'moderate',
    pathogenType: 'Fungal',
    symptoms:
      'Small pinpoint brown spots enlarge into circular lesions with subtle concentric rings and faint yellow halos on leaves, stems, and ripe fruit.',
    cause:
      'Caused by Corynespora cassiicola, thriving in warm temperatures (20–30°C) paired with frequent dew or prolonged overhead moisture.',
    treatment:
      'Improve row airflow by pruning crowded inner suckers. Apply azoxystrobin, chlorothalonil, or copper protectant sprays following label intervals when spotting spreads.',
    timeline:
      'Days 1–5: Prune lower dense shoots and remove heavily pitted fruit.\nWeeks 2–3: Apply targeted protectant spray across the mid-canopy.\nWeeks 4–6: Scout lower and upper leaves weekly for new lesions.',
    prevention:
      'Rotate crops away from tomatoes and cucumbers, use drip irrigation, and remove all vine residues after harvest.',
  },
  Tomato___Tomato_Yellow_Leaf_Curl_Virus: {
    className: 'Tomato___Tomato_Yellow_Leaf_Curl_Virus',
    crop: 'Tomato',
    condition: 'Yellow Leaf Curl Virus',
    severity: 'high',
    pathogenType: 'Viral',
    symptoms:
      'Leaves curl tightly upward into cup shapes, turn yellow along margins, shrink markedly, and plants become severely stunted with flower drop.',
    cause:
      'A geminivirus transmitted strictly by the silverleaf whitefly (Bemisia tabaci), not by casual handling.',
    treatment:
      'Viral infections cannot be cured. Remove and bag infected plants immediately so they cannot serve as a virus source. Control whiteflies with yellow sticky traps, insecticidal soap, or fine mesh netting.',
    timeline:
      'Days 1–3: Isolate and remove confirmed plants to safeguard nearby vines.\nWeeks 1–2: Inspect remaining plants under leaf tips for whitefly clouds.\nOngoing: Maintain sticky trap monitoring and weed control around borders.',
    prevention:
      'Plant TYLCV-resistant tomato varieties, install insect-exclusion netting on seedlings, and eliminate reservoir weeds.',
  },
  Tomato___Tomato_mosaic_virus: {
    className: 'Tomato___Tomato_mosaic_virus',
    crop: 'Tomato',
    condition: 'Tomato Mosaic Virus',
    severity: 'high',
    pathogenType: 'Viral',
    symptoms:
      'Irregular light- and dark-green mosaic mottling across leaflets, occasional fern-like narrowing, leaf distortion, and stunted fruit yield.',
    cause:
      'Caused by Tomato mosaic virus (ToMV), an extraordinarily persistent mechanically transmitted virus carried on hands, tools, seed coats, and soil debris.',
    treatment:
      'No chemical cure exists for viral infections. Pull and dispose of infected plants (do not compost). Wash hands thoroughly with soap and sanitize all tools with 10% bleach or trisodium phosphate solution.',
    timeline:
      'Days 1–2: Bag infected plants carefully without brushing healthy foliage.\nDays 3–7: Disinfect stakes, trellises, and shears completely.\nFollow-up: Monitor neighboring vines closely for 2–3 weeks for latent mottling.',
    prevention:
      'Use certified resistant tomato cultivars, sanitize pruning shears between plants, and avoid handling tobacco products near seedlings.',
  },
  Tomato___healthy: {
    className: 'Tomato___healthy',
    crop: 'Tomato',
    condition: 'Healthy',
    severity: 'healthy',
    pathogenType: 'None',
    symptoms:
      'Vibrant compound green foliage with clean serrated edges, strong turgor, crisp venation, and no concentric rings, mottling, spots, or curling.',
    cause: 'Consistent root-zone irrigation, strong air movement, balanced nutrition, and low pathogen pressure.',
    treatment: 'No curative action needed. Continue weekly preventive scouting and clean pruning practices.',
    timeline:
      'Ongoing: Inspect lower canopy leaves weekly after humid nights or rain.\nSeasonal: Refresh mulch layer and maintain sturdy vertical trellising.',
    prevention:
      'Water early at the soil line, sterilize pruning tools, rotate beds annually, and keep adequate spacing between vines.',
  },
};

export const ALL_CROPS: string[] = Array.from(
  new Set(Object.values(DISEASE_DATABASE).map((d) => d.crop))
).sort();
