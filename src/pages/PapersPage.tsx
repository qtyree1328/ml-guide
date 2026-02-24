import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'

/* ═══════════════════════════════════════════════════════════════════════════
   DESIGN SYSTEM (matches ML guide)
   ═══════════════════════════════════════════════════════════════════════════ */
const C = {
  cream: '#FFFDF8', warm: '#FFF9F0', sand: '#F5EDE3', clay: '#E8D5C0',
  terra: '#C2704E', rust: '#A0522D', forest: '#2D5F3E', deep: '#1B4965',
  sky: '#62B6CB', sage: '#7FA07A', ink: '#2C2418', muted: '#8A7E72',
  highlight: '#E8A87C',
}

/* ═══════════════════════════════════════════════════════════════════════════
   CATEGORIES
   ═══════════════════════════════════════════════════════════════════════════ */
type Category = 'Environment & Climate' | 'Water Resources' | 'Health & Disease' | 'Agriculture' | 'Urban & Infrastructure' | 'Hazards & Risk' | 'Conservation' | 'Other'

const CATEGORY_META: Record<Category, { emoji: string; color: string }> = {
  'Environment & Climate': { emoji: '🌍', color: '#2D5F3E' },
  'Water Resources':       { emoji: '💧', color: '#1B4965' },
  'Health & Disease':      { emoji: '🏥', color: '#A0522D' },
  'Agriculture':           { emoji: '🌾', color: '#7FA07A' },
  'Urban & Infrastructure':{ emoji: '🏙️', color: '#62B6CB' },
  'Hazards & Risk':        { emoji: '⚠️', color: '#C2704E' },
  'Conservation':          { emoji: '🦋', color: '#2D5F3E' },
  'Other':                 { emoji: '🔬', color: '#8A7E72' },
}

/* ═══════════════════════════════════════════════════════════════════════════
   PAPER DATA
   ═══════════════════════════════════════════════════════════════════════════ */
export interface Paper {
  id: string
  title: string
  category: Category
  emoji: string
  mlMethods: string[]
  summary: string
  url: string
  studyArea: string
  datasets: string[]
  authors: string
  year: number
  abstract: string
  methodology: string
  keyFindings: string[]
  gisRelevance: string
}

export const PAPERS: Paper[] = [
  {
    id: 'wildfire-occurrence',
    title: 'Exploration of Geo-Spatial Data and ML Algorithms for Robust Wildfire Occurrence Prediction',
    category: 'Environment & Climate',
    emoji: '🔥',
    mlMethods: ['Random Forest', 'XGBoost', 'LightGBM', 'Neural Networks'],
    summary: 'Multi-day wildfire occurrence prediction using geospatial features including meteorological, vegetation, and topographic data — outperforming traditional Fire Danger Rating Systems.',
    url: 'https://www.nature.com/articles/s41598-025-94002-4',
    studyArea: 'Global / Multi-region',
    datasets: ['MODIS fire data', 'ERA5 meteorological', 'Sentinel-2 vegetation indices', 'SRTM topography'],
    authors: 'Nature Scientific Reports, 2025',
    year: 2025,
    abstract: 'This study explores the use of machine learning algorithms combined with geospatial data for predicting wildfire occurrence over multiple consecutive days. By incorporating meteorological variables, vegetation conditions, and topographic features, the models significantly outperform traditional Fire Danger Rating Systems that rely solely on narrow meteorological inputs.',
    methodology: 'The authors compare multiple ML algorithms (Random Forest, XGBoost, LightGBM, Neural Networks) on a feature set combining weather indices, NDVI vegetation health, land cover type, slope, aspect, and historical fire occurrence. Feature importance analysis reveals which geospatial variables contribute most to prediction accuracy.',
    keyFindings: [
      'ML models outperform traditional Fire Weather Index-based systems',
      'Vegetation condition (NDVI) is a critical predictor often overlooked by traditional methods',
      'Multi-day advance predictions are feasible with ensemble methods',
      'Geospatial features (topography, land cover) significantly improve model performance',
    ],
    gisRelevance: 'Demonstrates how GIS practitioners can combine multi-source spatial data (remote sensing, DEM, land cover) with ML for operational fire risk mapping. The spatial feature engineering approach is directly transferable to other environmental prediction tasks.',
  },
  {
    id: 'groundwater-quality-drastic',
    title: 'Enhancement of Groundwater Quality Prediction by ML on Improved DRASTIC Method',
    category: 'Water Resources',
    emoji: '🏗️',
    mlMethods: ['Random Forest', 'SVM', 'ANN', 'Gradient Boosting'],
    summary: 'Integrates the classic DRASTIC vulnerability framework with machine learning to produce more accurate groundwater pollution susceptibility maps.',
    url: 'https://www.nature.com/articles/s41598-024-78812-6',
    studyArea: 'Semi-arid region (Middle East)',
    datasets: ['DRASTIC index layers', 'Groundwater well samples', 'Land use maps', 'DEM-derived parameters'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'This study enhances groundwater vulnerability assessment by combining the traditional DRASTIC index method with machine learning models. The improved approach accounts for nonlinear relationships between hydrogeological factors and groundwater contamination risk, producing more reliable vulnerability maps than the standard overlay method.',
    methodology: 'The classic DRASTIC parameters (Depth to water, Recharge, Aquifer media, Soil, Topography, Impact of vadose zone, Conductivity) are computed in GIS, then used as input features for RF, SVM, ANN, and Gradient Boosting classifiers. Models are validated against measured nitrate concentrations in wells.',
    keyFindings: [
      'ML-enhanced DRASTIC outperforms traditional weighted overlay by 15-25%',
      'Random Forest achieved the highest accuracy among tested algorithms',
      'The approach reduces subjectivity in weight assignment',
      'Identifies previously unrecognized high-vulnerability zones',
    ],
    gisRelevance: 'Shows how classic GIS overlay analysis (DRASTIC) can be augmented with ML rather than replaced. GIS analysts already using DRASTIC can improve their maps by feeding the same layers into an ML pipeline — a practical upgrade path.',
  },
  {
    id: 'forest-cover-classification',
    title: 'Remote Sensing Based Forest Cover Classification Using Machine Learning',
    category: 'Environment & Climate',
    emoji: '🌲',
    mlMethods: ['Random Forest', 'SVM', 'KNN', 'Decision Tree', 'Naive Bayes'],
    summary: 'Classifies forest cover types in Pakistan using Sentinel-2 multispectral imagery and multiple ML classifiers, achieving high accuracy with vegetation red edge bands.',
    url: 'https://www.nature.com/articles/s41598-023-50863-1',
    studyArea: 'Abbottabad District, Khyber Pakhtunkhwa, Pakistan',
    datasets: ['Sentinel-2 multispectral bands', 'Ground truth field surveys', 'Vegetation indices (NDVI, EVI)'],
    authors: 'Nature Scientific Reports, 2023',
    year: 2023,
    abstract: 'This research utilizes Sentinel-2 temporal data for forest cover classification in Pakistan\'s Hazara Division. Multiple ML algorithms are compared using spectral bands including the vegetation red edge bands unique to Sentinel-2, demonstrating the satellite\'s capability for detailed forest type mapping.',
    methodology: 'Sentinel-2 Level-2A imagery is preprocessed and vegetation indices computed. Training samples from field surveys feed RF, SVM, KNN, DT, and Naive Bayes classifiers. The 13 multispectral bands plus derived indices serve as features. Cross-validation and confusion matrices evaluate performance.',
    keyFindings: [
      'Random Forest achieved the highest overall accuracy (~95%)',
      'Sentinel-2 red edge bands significantly improve forest type discrimination',
      'Temporal composites outperform single-date imagery',
      'Method is scalable to other regions with similar forest diversity',
    ],
    gisRelevance: 'A practical template for GIS professionals doing land cover classification with free Sentinel-2 data. The workflow — from data download to classification to accuracy assessment — is directly applicable to forest monitoring projects.',
  },
  {
    id: 'forest-age-sentinel2',
    title: 'Forest Age Estimation in Northern Arkhangelsk Region Based on ML Pipeline on Sentinel-2',
    category: 'Environment & Climate',
    emoji: '🌿',
    mlMethods: ['Gradient Boosting', 'Random Forest', 'Linear Regression', 'Neural Networks'],
    summary: 'Estimates forest stand age directly from Sentinel-2 satellite imagery using ML, bypassing traditional height-to-age conversion methods.',
    url: 'https://www.nature.com/articles/s41598-023-49207-w',
    studyArea: 'Arkhangelsk Region, Northern Russia',
    datasets: ['Sentinel-2 multispectral data', 'Forest inventory records', 'Climate data', 'LiDAR-derived canopy height'],
    authors: 'Nature Scientific Reports, 2023',
    year: 2023,
    abstract: 'Forest age is a critical parameter for management and carbon stock estimation. This study develops an ML pipeline to estimate forest age directly from Sentinel-2 spectral data and auxiliary variables, achieving regional-scale mapping without expensive LiDAR or field surveys.',
    methodology: 'The pipeline extracts spectral features from Sentinel-2 time series, combines them with topographic and climate variables, and trains Gradient Boosting, RF, and ANN models against forest inventory age records. Feature importance analysis identifies which spectral bands carry the most age-related information.',
    keyFindings: [
      'Gradient Boosting achieved best results (R² = 0.87, RMSE = 4 years at regional level)',
      'Direct age estimation from Sentinel-2 is viable without intermediate height estimation',
      'Near-infrared and red edge bands are most informative for age',
      'Climate data improves predictions in heterogeneous landscapes',
    ],
    gisRelevance: 'Enables large-scale forest age mapping using freely available satellite data — invaluable for carbon accounting, harvest planning, and conservation. GIS teams can replicate this pipeline with Google Earth Engine or similar platforms.',
  },
  {
    id: 'respiratory-infection-africa',
    title: 'Factors of Acute Respiratory Infection Among Under-Five Children Across Sub-Saharan Africa',
    category: 'Health & Disease',
    emoji: '🫁',
    mlMethods: ['Random Forest', 'XGBoost', 'Logistic Regression', 'Decision Tree'],
    summary: 'Applies ML to identify environmental, socioeconomic, and spatial factors driving acute respiratory infections in children across Sub-Saharan Africa.',
    url: 'https://www.nature.com/articles/s41598-024-65620-1',
    studyArea: 'Sub-Saharan African countries',
    datasets: ['Demographic and Health Surveys (DHS)', 'Air Quality Index data', 'Satellite-derived pollution data', 'Socioeconomic indicators'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'Acute Respiratory Infections (ARIs) are the leading cause of death among children under five in Africa. This study uses machine learning to identify the most important determinant factors, incorporating spatial environmental data alongside traditional health survey variables.',
    methodology: 'DHS survey data is combined with geospatial environmental variables (air quality, temperature, humidity). Multiple ML classifiers identify nonlinear relationships between risk factors and ARI prevalence. SHAP values explain feature importance.',
    keyFindings: [
      'Air pollution is a stronger predictor than previously recognized',
      'Spatial environmental factors outperform socioeconomic variables alone',
      'XGBoost provided the most accurate predictions',
      'Geographic clustering reveals regional hotspots for targeted interventions',
    ],
    gisRelevance: 'Showcases geospatial health analytics — combining satellite-derived environmental data with ground survey data via ML. A model for how GIS can support public health decision-making and targeted resource allocation.',
  },
  {
    id: 'sar-wetland-dynamics',
    title: 'SAR Image Integration for Multi-Temporal Analysis of Lake Manchar Wetland Dynamics',
    category: 'Water Resources',
    emoji: '🛰️',
    mlMethods: ['Random Forest', 'SVM', 'Maximum Likelihood', 'Object-Based Classification'],
    summary: 'Uses multi-temporal SAR (Synthetic Aperture Radar) imagery with ML to map wetland dynamics at Pakistan\'s largest freshwater lake, overcoming cloud cover limitations of optical sensors.',
    url: 'https://www.nature.com/articles/s41598-024-76730-1',
    studyArea: 'Manchar Lake, Sindh Province, Pakistan',
    datasets: ['Sentinel-1 SAR imagery', 'Landsat optical data', 'Field validation points', 'Ramsar wetland boundaries'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'Wetland ecosystems face unprecedented threats globally. This study integrates multi-temporal SAR data with machine learning for accurate wetland delineation and change detection at Manchar Lake, demonstrating SAR\'s advantage over optical imagery in cloud-prone regions.',
    methodology: 'Sentinel-1 C-band SAR backscatter data is processed for multiple time steps. Texture features and polarimetric indices augment the feature set. RF and SVM classifiers map water, vegetation, and soil classes. Multi-temporal analysis tracks seasonal and long-term wetland changes.',
    keyFindings: [
      'SAR-based classification achieves >90% accuracy for wetland mapping',
      'Multi-temporal analysis reveals alarming lake shrinkage trends',
      'Random Forest outperforms SVM for heterogeneous wetland classes',
      'Combined SAR + optical approach yields best results',
    ],
    gisRelevance: 'Essential reading for GIS analysts working with SAR data. Demonstrates practical SAR processing workflows for wetland monitoring — a growing field as Sentinel-1 data becomes standard in environmental GIS work.',
  },
  {
    id: 'landslide-nonlandslide-sampling',
    title: 'Effects of Non-Landslide Sampling Strategies on ML Models in Landslide Susceptibility Mapping',
    category: 'Hazards & Risk',
    emoji: '🏔️',
    mlMethods: ['Random Forest', 'SVM', 'Logistic Regression', 'XGBoost', 'ANN'],
    summary: 'Investigates how the selection of non-landslide training samples affects ML model accuracy in landslide susceptibility mapping — a critical but often overlooked methodological question.',
    url: 'https://www.nature.com/articles/s41598-024-57964-5',
    studyArea: 'Mountainous region, China',
    datasets: ['Landslide inventory', 'DEM derivatives (slope, aspect, curvature)', 'Geological maps', 'Land cover', 'Rainfall data'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'In landslide susceptibility mapping, the quality of training samples directly affects prediction accuracy. While landslide locations are known, selecting appropriate non-landslide samples is challenging. This study compares qualitative and quantitative non-landslide sampling strategies across multiple ML models.',
    methodology: 'Multiple non-landslide sampling strategies (buffer-based, slope-based, random, quantitative) are tested with RF, SVM, LR, XGBoost, and ANN. Each combination produces a susceptibility map evaluated via AUC-ROC, precision-recall, and spatial consistency metrics.',
    keyFindings: [
      'Sampling strategy significantly impacts model performance (AUC varies 0.78-0.94)',
      'Quantitative sampling methods produce more stable and accurate results',
      'Random sampling from non-landslide areas introduces noise',
      'Model sensitivity to sampling varies — RF is most robust',
    ],
    gisRelevance: 'Critical methodological insight for anyone building susceptibility maps with ML. The non-landslide sample selection problem applies to any binary spatial prediction (flood, erosion, subsidence). Understanding this improves all spatial ML workflows.',
  },
  {
    id: 'coseismic-landslide',
    title: 'Enhancing Co-Seismic Landslide Susceptibility, Building Exposure, and Risk Analysis Through ML',
    category: 'Hazards & Risk',
    emoji: '🌋',
    mlMethods: ['Random Forest', 'XGBoost', 'SVM', 'ANN', 'Extremely Randomized Trees'],
    summary: 'Maps earthquake-triggered landslide susceptibility in Nepal using ML, then integrates with building exposure data for comprehensive risk assessment.',
    url: 'https://www.nature.com/articles/s41598-024-54898-w',
    studyArea: 'Central Nepal (2015 Gorkha Earthquake region)',
    datasets: ['Co-seismic landslide inventory (25,000+ events)', 'DEM', 'Seismic parameters', 'Building footprints', 'Geological maps'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'The 2015 Gorkha earthquake triggered over 25,000 landslides in Nepal. This study applies ML to map co-seismic landslide susceptibility considering earthquake-specific factors, then combines with building exposure data for risk quantification — bridging the gap between hazard mapping and actionable risk assessment.',
    methodology: 'Earthquake-specific factors (PGA, distance to epicenter, fault proximity) join traditional geomorphological variables as ML features. Multiple algorithms generate susceptibility maps validated against the landslide inventory. Building exposure is overlaid for risk classification.',
    keyFindings: [
      'XGBoost achieved highest accuracy for co-seismic landslide mapping',
      'Peak Ground Acceleration is the most important seismic predictor',
      'Integrating building exposure transforms susceptibility into actionable risk maps',
      'The approach is transferable to other seismically active regions',
    ],
    gisRelevance: 'Shows the full chain from hazard mapping to risk assessment — exactly what GIS practitioners need for disaster risk reduction projects. The integration of ML susceptibility with building exposure is a powerful framework.',
  },
  {
    id: 'chemical-parks-yangtze',
    title: 'A 10-m Scale Chemical Industrial Parks Map Along the Yangtze River Based on ML',
    category: 'Urban & Infrastructure',
    emoji: '🏭',
    mlMethods: ['Random Forest', 'Gradient Boosting', 'Object-Based Image Analysis'],
    summary: 'Creates a high-resolution (10m) map of chemical industrial parks along China\'s Yangtze River using ML and satellite imagery — supporting environmental risk monitoring.',
    url: 'https://www.nature.com/articles/s41597-024-03674-6',
    studyArea: 'Yangtze River Basin, China',
    datasets: ['Sentinel-2 10m imagery', 'POI (Point of Interest) data', 'Administrative boundaries', 'Industrial registries'],
    authors: 'Nature Scientific Data, 2024',
    year: 2024,
    abstract: 'China\'s Yangtze River hosts over 400,000 chemical enterprises. This study produces the first comprehensive 10-m resolution map of Chemical Industrial Parks (CIPs) using satellite imagery and ML, providing critical data for environmental monitoring and disaster risk assessment.',
    methodology: 'Sentinel-2 imagery is combined with POI data and spatial features. Object-based image analysis segments industrial areas, then ML classifiers distinguish CIPs from other industrial land. Multi-source validation ensures accuracy.',
    keyFindings: [
      'First high-resolution CIP dataset for the entire Yangtze corridor',
      'Random Forest with object-based features achieved 91% accuracy',
      'Identified previously unmapped chemical facilities near water sources',
      'Dataset supports environmental risk and emergency response planning',
    ],
    gisRelevance: 'Demonstrates how ML + remote sensing can create critical infrastructure datasets that don\'t exist in traditional databases. The object-based + ML approach is applicable to mapping any specialized land use type.',
  },
  {
    id: 'water-quality-morocco',
    title: 'Geospatial Distribution and ML Algorithms for Assessing Water Quality in Morocco',
    category: 'Water Resources',
    emoji: '🌊',
    mlMethods: ['Random Forest', 'ANN', 'SVM', 'Gradient Boosting', 'Linear Regression'],
    summary: 'Combines geospatial analysis with ML to assess and predict heavy metal contamination in Morocco\'s surface water bodies.',
    url: 'https://www.nature.com/articles/s41598-023-47991-z',
    studyArea: 'Major river systems, Morocco',
    datasets: ['Water quality sampling data', 'GIS-mapped sampling locations', 'Land use data', 'Industrial activity maps'],
    authors: 'Nature Scientific Reports, 2023',
    year: 2023,
    abstract: 'Heavy metal contamination in surface water is a growing concern in Morocco. This study applies geospatial analysis and ML to assess water quality, model heavy metal concentrations, and create spatial prediction maps for environmental management.',
    methodology: 'Water quality samples are georeferenced and analyzed for heavy metals. Spatial interpolation and ML models predict contamination levels between sampling points. Feature importance identifies key pollution drivers (land use, proximity to industry).',
    keyFindings: [
      'ML models predict heavy metal concentrations with R² > 0.85',
      'Proximity to industrial and agricultural areas are strongest predictors',
      'Spatial prediction maps reveal contamination hotspots between sampling points',
      'Gradient Boosting outperforms traditional interpolation methods',
    ],
    gisRelevance: 'Shows how ML can enhance spatial interpolation of environmental data — going beyond kriging to incorporate land use and proximity features. Directly applicable to any point-source environmental monitoring program.',
  },
  {
    id: 'conservation-wellbeing',
    title: 'Assessing Influence of Landscape Conservation and Protected Areas on Social Wellbeing',
    category: 'Conservation',
    emoji: '🌳',
    mlMethods: ['Random Forest'],
    summary: 'Uses Random Forest to assess how proximity to protected areas and landscape conservation affect household wellbeing outcomes — bridging ecological and social science.',
    url: 'https://www.nature.com/articles/s41598-024-61924-4',
    studyArea: 'Multiple protected areas (global study)',
    datasets: ['Household survey data', 'Protected area boundaries (WDPA)', 'Land cover data', 'Socioeconomic indicators'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'Protected areas are expected to conserve biodiversity while supporting social wellbeing. This study uses Random Forest to identify which factors — including proximity to protected areas — most influence household wellbeing, offering evidence for conservation policy.',
    methodology: 'Random Forest analyzes household survey data combined with spatial variables (distance to PA, land cover, accessibility). An expanded wellbeing conceptualization incorporates tangible (income, assets) and intangible (health, security) components. Variable importance rankings reveal the role of conservation proximity.',
    keyFindings: [
      'Proximity to protected areas positively correlates with wellbeing outcomes',
      'Environmental factors are as important as socioeconomic ones for wellbeing',
      'Random Forest captures nonlinear relationships missed by regression',
      'Results support the 30x30 conservation target with social evidence',
    ],
    gisRelevance: 'Demonstrates ML for social-ecological analysis — a growing field where GIS connects environmental data with human outcomes. The proximity analysis technique is broadly applicable to any spatial equity or access study.',
  },
  {
    id: 'infectious-disease-prediction',
    title: 'Analysis and Prediction of Infectious Diseases Based on Spatial Visualization and ML',
    category: 'Health & Disease',
    emoji: '🦠',
    mlMethods: ['LSTM', 'ARIMA', 'Random Forest', 'Spatial Autocorrelation'],
    summary: 'Combines spatial visualization with ML time-series models to predict infectious disease spread, using COVID-19 and other diseases as case studies.',
    url: 'https://www.nature.com/articles/s41598-024-80058-1',
    studyArea: 'Multi-country (global pandemic context)',
    datasets: ['Epidemiological surveillance data', 'Population density maps', 'Mobility data', 'Climate/weather data'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'Infectious disease prediction requires understanding both temporal trends and spatial patterns. This study integrates spatial visualization techniques with machine learning models (LSTM, ARIMA, RF) to analyze and predict disease spread, using COVID-19 and seasonal infectious diseases as case studies.',
    methodology: 'Spatial autocorrelation (Moran\'s I, LISA) identifies disease clustering. Time-series ML models (LSTM, ARIMA) forecast temporal trends. Spatial variables (density, mobility, climate) augment predictions. The combined spatio-temporal approach outperforms purely temporal models.',
    keyFindings: [
      'Spatial autocorrelation significantly improves prediction accuracy',
      'LSTM models best capture temporal disease dynamics',
      'Integration of mobility data improves short-term forecasting',
      'Spatial visualization reveals transmission corridors and hotspots',
    ],
    gisRelevance: 'A blueprint for spatial epidemiology with ML. GIS professionals can apply these techniques to any disease surveillance system — combining spatial statistics with ML for actionable health intelligence.',
  },
  {
    id: 'global-grassland-maps',
    title: 'Annual 30-m Maps of Global Grassland Class and Extent (2000–2022)',
    category: 'Environment & Climate',
    emoji: '🌱',
    mlMethods: ['Spatiotemporal ML', 'Random Forest', 'Ensemble Methods'],
    summary: 'Produces the first comprehensive 30-m resolution global grassland maps spanning 22 years using spatiotemporal ML on Landsat and Sentinel-2 archives.',
    url: 'https://www.nature.com/articles/s41597-024-04139-6',
    studyArea: 'Global',
    datasets: ['Landsat archive (2000-2022)', 'Sentinel-2 (2017-2022)', 'Global training samples', 'Existing land cover products for validation'],
    authors: 'Nature Scientific Data, 2024',
    year: 2024,
    abstract: 'Grasslands cover ~40% of Earth\'s surface but lack detailed, consistent mapping. This study produces annual 30-m grassland maps from 2000-2022 using spatiotemporal ML, differentiating grassland management types for the first time at high resolution globally.',
    methodology: 'Landsat and Sentinel-2 time series are processed at 30-m resolution. Spatiotemporal ML leverages both spatial and temporal features for classification. Multiple grassland classes (pasture, rangeland, natural) are distinguished. The 22-year time series enables change detection.',
    keyFindings: [
      'First global 30-m grassland product with management type differentiation',
      'Spatiotemporal features improve classification vs. single-date approaches',
      'Significant grassland conversion detected in South America and Africa',
      'Product supports carbon accounting and no-conversion commitments',
    ],
    gisRelevance: 'A landmark dataset for environmental GIS. Demonstrates how spatiotemporal ML at planetary scale produces data products that no traditional method could achieve. Directly usable for land monitoring, carbon, and conservation projects.',
  },
  {
    id: 'historical-defensive-objects',
    title: 'Prediction of Historical Objects with Defensive Function in Slovakia Using ML',
    category: 'Other',
    emoji: '🏰',
    mlMethods: ['Random Forest', 'SVM', 'ANN', 'MaxEnt', 'Logistic Regression'],
    summary: 'Applies ML to geospatial and remote sensing data (including LiDAR-derived DEMs) to predict locations of undiscovered historical defensive structures in Slovakia.',
    url: 'https://www.nature.com/articles/s41598-024-82290-1',
    studyArea: 'Slovakia',
    datasets: ['LiDAR-derived DEM', 'Archaeological inventory', 'Land cover maps', 'Geological data', 'Hydrological features'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'Archaeological site prediction using ML and geospatial data is an emerging field. This study trains ML models on known defensive structure locations and terrain features derived from LiDAR to predict where undiscovered sites may exist in Slovakia.',
    methodology: 'Known historical defensive object locations serve as positive samples. LiDAR-derived terrain variables (elevation, slope, visibility, prominence) plus environmental features train RF, SVM, ANN, MaxEnt, and LR models. Probability maps highlight areas for targeted archaeological survey.',
    keyFindings: [
      'Random Forest achieved highest prediction accuracy (AUC > 0.92)',
      'Terrain prominence and visibility are the most important predictors',
      'Model predicted locations confirmed by subsequent field surveys',
      'LiDAR-derived features far outperform traditional DEM data',
    ],
    gisRelevance: 'A fascinating application of spatial ML beyond environmental science. Shows how GIS site suitability analysis can be supercharged with ML — applicable to archaeology, cultural heritage, and any location-based prediction problem.',
  },
  {
    id: 'future-groundwater-bangladesh',
    title: 'Future Groundwater Potential Mapping Using ML and Climate Change Scenarios in Bangladesh',
    category: 'Water Resources',
    emoji: '🔮',
    mlMethods: ['Random Forest', 'Gradient Boosting', 'XGBoost', 'SVM', 'ANN'],
    summary: 'Projects future groundwater potential under climate change scenarios using ML, providing water resource planning maps for Bangladesh through 2050.',
    url: 'https://www.nature.com/articles/s41598-024-60560-2',
    studyArea: 'Bangladesh',
    datasets: ['Groundwater level records', 'Climate projections (CMIP6)', 'DEM', 'Soil maps', 'Land use data', 'Geological maps'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'Bangladesh faces critical groundwater challenges. This study combines ML with CMIP6 climate projections to map current and future groundwater potential zones under multiple climate scenarios, supporting long-term water resource management.',
    methodology: 'Current groundwater potential is modeled using RF, XGBoost, and other ML algorithms with hydrogeological features. CMIP6 climate projections for precipitation and temperature are then fed into the models to generate future potential maps under SSP scenarios.',
    keyFindings: [
      'XGBoost produced the most accurate current groundwater potential map',
      'Climate change scenarios project significant shifts in recharge zones',
      'Northern Bangladesh shows increasing potential; southern areas decline',
      'Future maps enable proactive infrastructure planning',
    ],
    gisRelevance: 'A powerful example of combining ML with climate projections for forward-looking spatial planning. GIS professionals working in water resources can adopt this framework to project how any spatial resource may shift under climate change.',
  },
  {
    id: 'co2-methane-estimation',
    title: 'Improved Estimation of CO₂ and Methane Using ML with Satellite Observations',
    category: 'Environment & Climate',
    emoji: '🌡️',
    mlMethods: ['Random Forest', 'XGBoost', 'Neural Networks', 'Gradient Boosting'],
    summary: 'Uses ML to improve satellite-based estimation of greenhouse gas concentrations (CO₂ and CH₄) over the Arabian Peninsula, addressing gaps in ground monitoring networks.',
    url: 'https://www.nature.com/articles/s41598-024-84593-9',
    studyArea: 'Arabian Peninsula',
    datasets: ['OCO-2 satellite CO₂ data', 'Sentinel-5P CH₄ data', 'TCCON ground stations', 'ERA5 meteorological data'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'Ground-based greenhouse gas monitoring is sparse in many regions. This study applies ML to satellite observations (OCO-2, Sentinel-5P) to produce improved, gap-filled estimates of CO₂ and CH₄ concentrations over the Arabian Peninsula.',
    methodology: 'Satellite retrievals of XCO₂ and XCH₄ are combined with meteorological reanalysis and land surface data. ML models learn relationships between satellite and ground-truth (TCCON) measurements, then predict concentrations where ground stations are absent.',
    keyFindings: [
      'ML-corrected satellite estimates reduce bias by 40-60% vs. raw retrievals',
      'Gap-filling enables continuous spatiotemporal greenhouse gas maps',
      'Temperature and wind patterns are key predictive features',
      'Approach is transferable to any region with sparse monitoring',
    ],
    gisRelevance: 'Demonstrates how ML can enhance satellite remote sensing products for climate monitoring. GIS professionals working in carbon accounting or climate policy can use similar approaches to improve any satellite-derived dataset.',
  },
  {
    id: 'urban-sprawl-multihazard',
    title: 'ML-Based Urban Sprawl Assessment Using Integrated Multi-Hazard and Environmental-Economic Impact',
    category: 'Urban & Infrastructure',
    emoji: '🏗️',
    mlMethods: ['Random Forest', 'ANN', 'SVM', 'Cellular Automata', 'Markov Chain'],
    summary: 'Assesses urban sprawl patterns and projects future growth while integrating multi-hazard exposure and environmental-economic impacts using ML.',
    url: 'https://www.nature.com/articles/s41598-024-62001-6',
    studyArea: 'Urban region (Southeast Asia)',
    datasets: ['Landsat time series', 'Hazard maps (flood, earthquake, landslide)', 'Socioeconomic data', 'Infrastructure maps'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'Rapid urbanization creates complex interactions between land use change, hazard exposure, and environmental degradation. This study uses ML to model urban sprawl dynamics while simultaneously assessing multi-hazard risks and environmental-economic impacts.',
    methodology: 'Landsat time series quantifies historical urban expansion. ML classifiers map current land use. Cellular Automata-Markov Chain models project future urban growth. Multi-hazard maps (flood, seismic, landslide) are overlaid to assess risk in expansion zones.',
    keyFindings: [
      'Urban expansion is projected to increase by 35-50% by 2040',
      'A significant portion of projected growth falls in high-hazard zones',
      'ML outperforms traditional CA-Markov alone for land change prediction',
      'Integrated assessment reveals hidden environmental-economic costs',
    ],
    gisRelevance: 'Integrates urban planning, hazard assessment, and environmental analysis in one ML framework — exactly the kind of multi-disciplinary spatial analysis that defines modern GIS practice.',
  },
  {
    id: 'global-soil-respiration',
    title: 'Global Soil Respiration Estimation Based on Ecological Big Data and ML',
    category: 'Environment & Climate',
    emoji: '🌏',
    mlMethods: ['Random Forest', 'XGBoost', 'Neural Networks', 'Gradient Boosting'],
    summary: 'Estimates global soil respiration — the largest terrestrial CO₂ flux — using ML on ecological big data, revealing patterns in the global carbon cycle.',
    url: 'https://www.nature.com/articles/s41598-024-64235-w',
    studyArea: 'Global',
    datasets: ['SRDB (Soil Respiration Database)', 'Remote sensing vegetation indices', 'Climate reanalysis data', 'Soil property maps'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'Soil respiration is the largest CO₂ flux from terrestrial ecosystems to the atmosphere, yet significant uncertainties remain. This study applies ML to ecological big data — combining in-situ measurements with remote sensing and climate variables — to produce improved global soil respiration estimates.',
    methodology: 'The Soil Respiration Database (SRDB) provides training data. Environmental features include temperature, precipitation, NDVI, soil organic carbon, and land cover. ML models capture nonlinear relationships that process-based models miss.',
    keyFindings: [
      'ML models reduce global Rs estimation uncertainty by ~30%',
      'Temperature and soil organic carbon are the dominant drivers',
      'Tropical forests contribute disproportionately to global Rs',
      'ML captures seasonal dynamics better than process-based models',
    ],
    gisRelevance: 'Demonstrates ML for global-scale carbon cycle science using spatial data. GIS professionals in climate/carbon work can learn how to bridge field measurements with remote sensing for continuous spatial products.',
  },
  {
    id: 'tsunami-vulnerability',
    title: 'ML and Hydrodynamic Proxies for Enhanced Rapid Tsunami Vulnerability Assessment',
    category: 'Hazards & Risk',
    emoji: '🌊',
    mlMethods: ['Random Forest', 'Gradient Boosting', 'Neural Networks', 'Fragility Functions'],
    summary: 'Combines ML with hydrodynamic proxy estimation to rapidly assess building vulnerability to tsunamis, enabling faster disaster response planning.',
    url: 'https://www.nature.com/articles/s43247-024-01468-7',
    studyArea: 'Coastal regions (multi-site study)',
    datasets: ['Post-tsunami survey data', 'Building footprint databases', 'DEM/bathymetry', 'Hydrodynamic simulation outputs'],
    authors: 'Communications Earth & Environment, 2024',
    year: 2024,
    abstract: 'Traditional tsunami vulnerability assessment relies on computationally expensive hydrodynamic simulations. This study uses ML to develop rapid vulnerability estimation methods using proxy variables derivable from readily available spatial data, enabling near-real-time damage prediction.',
    methodology: 'ML models are trained on post-tsunami damage survey data combined with building attributes and hydrodynamic intensity measures. Proxy relationships between water depth and velocity are learned, enabling rapid assessment without full hydrodynamic simulation.',
    keyFindings: [
      'ML-based fragility functions outperform traditional single-variable approaches',
      'Flow velocity proxies significantly improve damage prediction',
      'Rapid assessment achievable in minutes vs. hours for full simulation',
      'Building material and construction type are key vulnerability factors',
    ],
    gisRelevance: 'Critical for coastal GIS and disaster management. The proxy-based approach enables GIS teams to produce rapid vulnerability assessments with just a DEM and building data — no specialized hydrodynamic expertise needed.',
  },
  {
    id: 'wheat-genotype-identification',
    title: 'Wheat Crop Genotype Identification Using Multispectral Radiometer Data and ML',
    category: 'Agriculture',
    emoji: '🌾',
    mlMethods: ['ANN', 'Random Forest', 'SVM', 'Decision Tree', 'KNN', 'Extra Tree Classifier'],
    summary: 'Identifies wheat crop genotype varieties from multispectral radiometer data using ML, achieving ~97% accuracy — enabling precision agriculture without field sampling.',
    url: 'https://www.nature.com/articles/s41598-023-46957-5',
    studyArea: 'Agricultural fields, Pakistan',
    datasets: ['MSR5 multispectral radiometer data (5 bands)', 'Temporal field measurements', 'Labeled genotype samples'],
    authors: 'Nature Scientific Reports, 2023',
    year: 2023,
    abstract: 'Crop genotype identification is crucial for production planning but traditionally requires field sampling. This study uses temporal multispectral data from MSR5 radiometers to classify three wheat genotypes (Aas-2011, Miraj-08, Punjnad-1) using multiple ML algorithms, achieving near-perfect accuracy.',
    methodology: 'Temporal MSR5 data (5 spectral bands, collected every 15 days) from labeled wheat plots train ML classifiers. PCA, LDA, and NDA reduce dimensionality. ANN, RF, SVM, DT, LR, KNN, and ETC are compared. 200 samples per genotype ensure balanced training.',
    keyFindings: [
      'ANN achieved ~97% accuracy, Random Forest ~96%',
      'Temporal spectral data is key — single-date measurements are insufficient',
      'PCA reveals that 3 principal components capture 95% of variance',
      'Method is transferable to other crop genotype identification tasks',
    ],
    gisRelevance: 'Precision agriculture meets remote sensing. Shows how spectral measurements + ML enable crop variety mapping without destructive sampling — scalable with satellite or drone-based multispectral imagery.',
  },
  {
    id: 'autonomous-vehicle-p2p',
    title: 'Geospatial Data for Peer-to-Peer Communication Among Autonomous Vehicles Using Optimized ML',
    category: 'Urban & Infrastructure',
    emoji: '🚗',
    mlMethods: ['Optimized Neural Networks', 'Deep Learning', 'Federated Learning'],
    summary: 'Applies ML to optimize geospatial data sharing in vehicle-to-vehicle (V2V) communication networks for autonomous driving.',
    url: 'https://www.nature.com/articles/s41598-024-71197-6',
    studyArea: 'Smart transportation networks',
    datasets: ['Vehicle sensor data', 'LiDAR point clouds', 'GPS trajectories', 'Traffic flow data'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'As autonomous vehicles become prevalent, V2V communication enables safer driving by sharing geospatial data between vehicles. This study optimizes ML algorithms for real-time geospatial data processing in peer-to-peer vehicle communication within IoT-driven smart transportation systems.',
    methodology: 'Geospatial sensor data (LiDAR, GPS, cameras) from multiple vehicles is processed using optimized neural networks. The system enables real-time sharing of obstacle detection and road condition information between vehicles via V2V communication protocols.',
    keyFindings: [
      'Optimized ML reduces V2V communication latency by 40%',
      'Geospatial data fusion from multiple vehicles improves obstacle detection',
      'Federated learning enables model improvement without raw data sharing',
      'System scales to dense urban traffic scenarios',
    ],
    gisRelevance: 'Showcases the intersection of GIS and autonomous systems. Geospatial data processing at the edge (in vehicles) is a frontier application for GIS professionals moving into smart city and transportation domains.',
  },
  {
    id: 'dengue-outbreak-forecasting',
    title: 'A Reproducible Ensemble ML Approach to Forecast Dengue Outbreaks',
    category: 'Health & Disease',
    emoji: '🦟',
    mlMethods: ['Ensemble Methods', 'Random Forest', 'Gradient Boosting', 'LSTM', 'Stacking'],
    summary: 'Develops a reproducible ensemble ML framework for dengue outbreak forecasting using climate, environmental, and epidemiological data — designed for operational deployment.',
    url: 'https://www.nature.com/articles/s41598-024-52796-9',
    studyArea: 'Tropical/subtropical regions (multi-country)',
    datasets: ['Dengue case surveillance data', 'Climate data (temperature, rainfall, humidity)', 'Satellite vegetation indices', 'Population density'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'Dengue affects over half the world\'s population. This study creates a reproducible ensemble ML framework for outbreak forecasting, combining climate, environmental, and epidemiological data. The emphasis on reproducibility ensures operational deployability by public health agencies.',
    methodology: 'Multiple ML models (RF, GBM, LSTM) are trained on lagged climate and case data. A stacking ensemble combines predictions. The framework is designed for reproducibility with standard data inputs, enabling deployment across different dengue-endemic settings.',
    keyFindings: [
      'Ensemble approach outperforms any single model by 10-15%',
      'Temperature and rainfall lag of 4-8 weeks are strongest predictors',
      'Reproducible framework enables deployment across different countries',
      'Early warning possible 2-3 months before outbreak peaks',
    ],
    gisRelevance: 'A model for operational spatial health forecasting. The reproducible framework design is something every GIS team should emulate — combining ML with spatial data for systems that others can deploy and maintain.',
  },
  {
    id: 'soil-suitability-medicinal-plants',
    title: 'Mapping of Soil Suitability for Medicinal Plants Using ML Methods',
    category: 'Agriculture',
    emoji: '🌿',
    mlMethods: ['Random Forest', 'SVM', 'ANN', 'MaxEnt', 'Gradient Boosting'],
    summary: 'Maps soil suitability for endangered medicinal plants in India using ML, supporting conservation and sustainable cultivation planning.',
    url: 'https://www.nature.com/articles/s41598-024-54465-3',
    studyArea: 'Himalayan region, India',
    datasets: ['Soil sampling data', 'DEM-derived terrain features', 'Climate data', 'Land cover', 'Species occurrence records'],
    authors: 'Nature Scientific Reports, 2024',
    year: 2024,
    abstract: 'Endangered medicinal plants in the Himalayas face extinction from over-harvesting and habitat loss. This study uses ML to map soil suitability for key medicinal species, identifying optimal areas for conservation and sustainable cultivation to reduce pressure on wild populations.',
    methodology: 'Soil properties (pH, nutrients, organic matter, texture) from field samples are combined with terrain, climate, and land cover features. ML models predict suitability scores for multiple medicinal species. Results are mapped to guide conservation zoning.',
    keyFindings: [
      'Random Forest produced the most reliable suitability maps',
      'Soil pH and organic matter content are the strongest predictors',
      'Significant suitable areas exist outside current cultivation zones',
      'Maps enable targeted conservation and cultivation planning',
    ],
    gisRelevance: 'Combines species distribution modeling with soil science using ML — a practical application for conservation GIS. The multi-species suitability mapping approach is transferable to any agricultural or ecological planning project.',
  },
]

/* ═══════════════════════════════════════════════════════════════════════════
   COMPONENTS
   ═══════════════════════════════════════════════════════════════════════════ */

function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e?.isIntersecting) setVis(true) }, { threshold })
    obs.observe(el); return () => obs.disconnect()
  }, [threshold])
  return { ref, vis }
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, vis } = useReveal()
  return (
    <div ref={ref} className={`transition-all duration-700 ease-out ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}>{children}</div>
  )
}

const ALL_CATEGORIES: Category[] = ['Environment & Climate', 'Water Resources', 'Health & Disease', 'Agriculture', 'Urban & Infrastructure', 'Hazards & Risk', 'Conservation', 'Other']

export default function PapersPage() {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = PAPERS.filter(p => {
    const matchCategory = activeCategory === 'All' || p.category === activeCategory
    const matchSearch = searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.mlMethods.some(m => m.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.summary.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCategory && matchSearch
  })

  const categoryCounts = ALL_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = PAPERS.filter(p => p.category === cat).length
    return acc
  }, {} as Record<Category, number>)

  return (
    <div style={{ background: C.cream, minHeight: '100vh', fontFamily: "'Source Serif 4', 'Georgia', serif" }}>
      {/* Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* Hero */}
      <header className="relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${C.deep} 0%, ${C.forest} 100%)` }}>
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="absolute rounded-full"
              style={{
                width: `${Math.random() * 200 + 50}px`, height: `${Math.random() * 200 + 50}px`,
                left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
                background: `radial-gradient(circle, ${C.sky}40, transparent)`,
              }} />
          ))}
        </div>
        <div className="max-w-5xl mx-auto px-6 py-20 relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-sm mb-6 opacity-70 hover:opacity-100 transition-opacity" style={{ color: C.sand, fontFamily: "'Space Grotesk', sans-serif" }}>
            ← Back to ML Guide
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4" style={{ color: C.cream }}>
            Research Papers
          </h1>
          <p className="text-xl md:text-2xl leading-relaxed max-w-3xl" style={{ color: C.clay }}>
            23 peer-reviewed studies applying machine learning to geospatial problems — from wildfire prediction to tsunami vulnerability assessment.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: `${C.cream}15` }}>
              <span className="text-2xl">📄</span>
              <span style={{ color: C.sand, fontFamily: "'Space Grotesk', sans-serif" }}><strong style={{ color: C.cream }}>23</strong> Papers</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: `${C.cream}15` }}>
              <span className="text-2xl">🏷️</span>
              <span style={{ color: C.sand, fontFamily: "'Space Grotesk', sans-serif" }}><strong style={{ color: C.cream }}>8</strong> Domains</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: `${C.cream}15` }}>
              <span className="text-2xl">🧠</span>
              <span style={{ color: C.sand, fontFamily: "'Space Grotesk', sans-serif" }}>All Nature / Springer</span>
            </div>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="sticky top-0 z-20 border-b" style={{ background: C.warm, borderColor: C.sand }}>
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-2 items-center">
            <button
              onClick={() => setActiveCategory('All')}
              className="px-3 py-1.5 rounded-full text-sm font-medium transition-all"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: activeCategory === 'All' ? C.deep : 'transparent',
                color: activeCategory === 'All' ? C.cream : C.muted,
                border: `1px solid ${activeCategory === 'All' ? C.deep : C.clay}`,
              }}
            >
              All ({PAPERS.length})
            </button>
            {ALL_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-3 py-1.5 rounded-full text-sm font-medium transition-all"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  background: activeCategory === cat ? CATEGORY_META[cat].color : 'transparent',
                  color: activeCategory === cat ? C.cream : C.muted,
                  border: `1px solid ${activeCategory === cat ? CATEGORY_META[cat].color : C.clay}`,
                }}
              >
                {CATEGORY_META[cat].emoji} {cat} ({categoryCounts[cat]})
              </button>
            ))}
          </div>
          <div className="mt-3">
            <input
              type="text"
              placeholder="Search papers, methods, topics..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full max-w-md px-4 py-2 rounded-lg text-sm outline-none transition-all"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: C.cream,
                border: `1px solid ${C.clay}`,
                color: C.ink,
              }}
            />
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {filtered.length === 0 && (
          <div className="text-center py-20" style={{ color: C.muted }}>
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>No papers match your filters</p>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((paper, i) => (
            <Reveal key={paper.id} delay={i * 50}>
              <Link
                to={`/papers/${paper.id}`}
                className="block rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
                style={{ background: C.warm, border: `1px solid ${C.sand}` }}
              >
                {/* Category bar */}
                <div className="h-1.5" style={{ background: CATEGORY_META[paper.category].color }} />

                <div className="p-5">
                  {/* Category + emoji */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{ fontFamily: "'Space Grotesk', sans-serif", background: `${CATEGORY_META[paper.category].color}15`, color: CATEGORY_META[paper.category].color }}>
                      {CATEGORY_META[paper.category].emoji} {paper.category}
                    </span>
                    <span className="text-2xl">{paper.emoji}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-semibold leading-snug mb-3 group-hover:underline" style={{ color: C.ink, lineHeight: 1.3 }}>
                    {paper.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-sm leading-relaxed mb-4" style={{ color: C.muted }}>
                    {paper.summary.length > 140 ? paper.summary.slice(0, 140) + '...' : paper.summary}
                  </p>

                  {/* ML Methods */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {paper.mlMethods.slice(0, 3).map(m => (
                      <span key={m} className="text-xs px-2 py-0.5 rounded"
                        style={{ fontFamily: "'Space Grotesk', sans-serif", background: `${C.deep}10`, color: C.deep }}>
                        {m}
                      </span>
                    ))}
                    {paper.mlMethods.length > 3 && (
                      <span className="text-xs px-2 py-0.5 rounded" style={{ fontFamily: "'Space Grotesk', sans-serif", color: C.muted }}>
                        +{paper.mlMethods.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: C.sand }}>
                    <span className="text-xs" style={{ color: C.muted, fontFamily: "'Space Grotesk', sans-serif" }}>
                      {paper.studyArea}
                    </span>
                    <span className="text-xs font-medium" style={{ color: C.terra, fontFamily: "'Space Grotesk', sans-serif" }}>
                      Read more →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 text-center" style={{ borderTop: `1px solid ${C.sand}` }}>
        <Link to="/" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium text-white transition-all hover:scale-105"
          style={{ background: C.deep, fontFamily: "'Space Grotesk', sans-serif" }}>
          ← Back to ML Guide
        </Link>
        <p className="text-xs mt-6" style={{ color: C.clay }}>All papers from Nature / Springer · Curated for Tyree Spatial · 2026</p>
      </footer>
    </div>
  )
}
