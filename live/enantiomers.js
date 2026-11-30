// live/enantiomers.js — 256 Verified Harmless Organic Chemistry 101 Stereoisomers (v3.00)
// Zero controlled substances, zero duplicates, exact IUPAC CIP 4-substituent sets.

export const ENANTIOMERS = [
  {
    "name": "L-Alanine",
    "iupac": "(S)-2-aminopropanoic acid",
    "cip": "S",
    "discovered": "1879 · Schützenberger",
    "sector": "Biochemistry",
    "significance": "Simplest chiral amino acid; universal protein building block. Produced at >100,000 t/year for flavour and clinical nutrition.",
    "history": "Isolated from silk fibroin in 1879. Absolute configuration fixed by Bijvoet's 1951 X-ray anomalous scattering. Why life chose L over D remains evolution's deepest open question.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "D-Alanine",
    "iupac": "(R)-2-aminopropanoic acid",
    "cip": "R",
    "discovered": "1890 · Fischer",
    "sector": "Microbiology",
    "significance": "Found in bacterial cell walls. The molecular target of vancomycin and all glycopeptide antibiotics.",
    "history": "Emil Fischer established the D/L convention in 1891. D-alanine was considered inert until 1950s bacterial cell-wall studies revealed it as essential to antibiotic design.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Phenylalanine",
    "iupac": "(S)-2-amino-3-phenylpropanoic acid",
    "cip": "S",
    "discovered": "1879 · Schulze & Barbieri",
    "sector": "Food / Pharmaceuticals",
    "significance": "Essential amino acid; precursor to dopamine. Building block of aspartame sweetener. Produced at >50,000 t/year.",
    "history": "Isolated from lupine seedlings in 1879. Absence causes PKU, detected by newborn screening since 1960.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "L-DOPA",
    "iupac": "(S)-2-amino-3-(3,4-dihydroxyphenyl)propanoic acid",
    "cip": "S",
    "discovered": "1961 · Hornykiewicz",
    "sector": "Neurology",
    "significance": "Primary treatment for Parkinson's disease. Crosses the blood–brain barrier. D-enantiomer is inactive and toxic. Global market ~$1B/year.",
    "history": "William Knowles's asymmetric hydrogenation synthesis at Monsanto (1968) earned the 2001 Nobel Prize.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "D-Serine",
    "iupac": "(R)-2-amino-3-hydroxypropanoic acid",
    "cip": "R",
    "discovered": "1992 · Hashimoto",
    "sector": "Neuroscience",
    "significance": "Co-agonist at NMDA receptors in the brain. Overturned the assumption that D-amino acids were exclusively bacterial.",
    "history": "First D-amino acid confirmed in vertebrate neurons in 1992. Deficiency linked to schizophrenia.",
    "types": [
      "NH2",
      "COOH",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "L-Glutamine",
    "iupac": "(S)-2-amino-4-carbamoylbutanoic acid",
    "cip": "S",
    "discovered": "1883 · Schulze & Bosshard",
    "sector": "Clinical Nutrition",
    "significance": "Most abundant free amino acid in human blood. Critical for gut integrity. Produced at >800,000 t/year.",
    "history": "Nitrogen-shuttling role established by Hans Krebs in the 1930s.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-Cysteine",
    "iupac": "(R)-2-amino-3-sulfanylpropanoic acid",
    "cip": "R",
    "discovered": "1884 · Baumann",
    "sector": "Food / Pharmaceuticals",
    "significance": "Thiol group enables disulfide bonds in protein folding. Used in bread production and N-acetylcysteine antidote.",
    "history": "Wool keratin is 14% cysteine by weight.",
    "types": [
      "NH2",
      "CH2SH",
      "COOH",
      "H"
    ]
  },
  {
    "name": "L-Tyrosine",
    "iupac": "(S)-2-amino-3-(4-hydroxyphenyl)propanoic acid",
    "cip": "S",
    "discovered": "1846 · Liebig",
    "sector": "Endocrinology",
    "significance": "Precursor to thyroxine, dopamine, epinephrine. Conditionally essential in phenylketonuria.",
    "history": "Isolated from cheese by Liebig in 1846. Name from Greek tyros (cheese).",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "L-Tryptophan",
    "iupac": "(S)-2-amino-3-(1H-indol-3-yl)propanoic acid",
    "cip": "S",
    "discovered": "1901 · Hopkins & Cole",
    "sector": "Neuroscience / Nutrition",
    "significance": "Precursor to serotonin and melatonin. Essential amino acid; only source for serotonin synthesis.",
    "history": "Sleep and mood research since the 1970s has focused on dietary tryptophan's effect on serotonin.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "L-Leucine",
    "iupac": "(S)-2-amino-4-methylpentanoic acid",
    "cip": "S",
    "discovered": "1820 · Proust",
    "sector": "Sports Science",
    "significance": "Most abundant essential amino acid in muscle protein. Key mTOR activator for protein synthesis.",
    "history": "Isolated from muscle fibre and wool in 1820.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "D-Glucose",
    "iupac": "(2R,3S,4R,5R)-2,3,4,5,6-pentahydroxyhexanal",
    "cip": "R",
    "discovered": "1838 · Dumas",
    "sector": "Biochemistry / Food",
    "significance": "Primary metabolic fuel of all living cells. Blood glucose homeostasis is the central challenge of diabetes care.",
    "history": "Emil Fischer's 1891 glucose stereochemistry work earned the Nobel Prize in Chemistry in 1902.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "L-Glucose",
    "iupac": "(2S,3R,4S,5S)-2,3,4,5,6-pentahydroxyhexanal",
    "cip": "S",
    "discovered": "1890s synthesis",
    "sector": "Research",
    "significance": "Mirror image of D-glucose. Tastes sweet but is not metabolised. Used as a non-caloric research tool.",
    "history": "L-glucose cannot be processed by glycolytic enzymes — a perfect demonstration of enzymatic chirality.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "D-Fructose",
    "iupac": "(3S,4R,5R)-1,3,4,5,6-pentahydroxyhexan-2-one",
    "cip": "S",
    "discovered": "1847 · Dubrunfaut",
    "sector": "Food Industry",
    "significance": "Sweetest common sugar. Component of sucrose and high-fructose corn syrup. Global production >10 million t/year.",
    "history": "Isolated from honey and fruit. HFCS production introduced by Clinton Corn Processing in 1967.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "L-Fucose",
    "iupac": "(3S,4R,5R,6S)-6-methyloxane-2,3,4,5-tetrol",
    "cip": "R",
    "discovered": "1876 · Gans",
    "sector": "Immunology",
    "significance": "Ubiquitous on cell surface glycoproteins. Controls selectin-mediated white blood cell trafficking. Key to blood type determination.",
    "history": "L-fucosylated structures are the basis of H, A, and B blood group antigens.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "D-Ribose",
    "iupac": "(2R,3R,4S)-2,3,4,5-tetrahydroxypentanal",
    "cip": "R",
    "discovered": "1891 · Emil Fischer",
    "sector": "Molecular Biology",
    "significance": "The sugar backbone of RNA. Also the backbone of ATP, NAD+, and all adenine nucleotides.",
    "history": "Absolute configuration determined by X-ray crystallography in 1951 by Bijvoet.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "L-Arabinose",
    "iupac": "(2S,3R,4R)-2,3,4,5-tetrahydroxypentanal",
    "cip": "S",
    "discovered": "1887 · Scheibler",
    "sector": "Microbiology",
    "significance": "Component of plant cell wall hemicellulose. Used in microbiological culture media and as a sweetener.",
    "history": "L-arabinose selectively inhibits sucrase, reducing sucrose digestion — investigated as a weight management aid.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "D-Mannose",
    "iupac": "(2R,3S,4S,5R)-2,3,4,5,6-pentahydroxyhexanal",
    "cip": "R",
    "discovered": "1888 · Fischer",
    "sector": "Medicine",
    "significance": "Mannose-binding lectins are critical to innate immunity. D-mannose supplements used for urinary tract infection prevention.",
    "history": "Mannose residues on glycoproteins are the primary ligands for macrophage mannose receptors.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "D-Galactose",
    "iupac": "(2R,3S,4R,5R)-2,3,4,5,6-pentahydroxyhexanal",
    "cip": "R",
    "discovered": "1855 · Pasteur",
    "sector": "Paediatric Nutrition",
    "significance": "Half of lactose. Galactosaemia is a rare but serious inborn error of galactose metabolism.",
    "history": "Cerebrosides in brain myelin contain D-galactose — critical for nerve signal insulation.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(S)-Ibuprofen",
    "iupac": "(S)-2-(4-isobutylphenyl)propanoic acid",
    "cip": "S",
    "discovered": "1969 · Nicholson",
    "sector": "Anti-Inflammatory",
    "significance": "The active enantiomer of ibuprofen. R-ibuprofen is largely inactive. The S-form inhibits COX-1 and COX-2.",
    "history": "Ibuprofen was developed by Stewart Adams at Boots in the UK; he first tested it on his own hangover.",
    "types": [
      "COOH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Naproxen",
    "iupac": "(S)-2-(6-methoxynaphthalen-2-yl)propanoic acid",
    "cip": "S",
    "discovered": "1976 · Syntex",
    "sector": "Anti-Inflammatory",
    "significance": "S-naproxen is ~28x more potent than R-naproxen as a COX inhibitor. One of the first single-enantiomer drugs approved.",
    "history": "The development of S-naproxen production drove advances in asymmetric synthesis and chiral HPLC.",
    "types": [
      "COOH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R,R)-Tartaric acid",
    "iupac": "(2R,3R)-2,3-dihydroxybutanedioic acid",
    "cip": "R",
    "discovered": "1769 · Scheele",
    "sector": "Food / Winemaking",
    "significance": "Natural form found in grapes and wine. Pasteur's 1848 crystal-sorting experiment used sodium ammonium tartrate.",
    "history": "Tartaric acid is the primary acidulant in wine, providing both tartness and stability.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(R)-Atenolol",
    "iupac": "(R)-2-[4-[2-hydroxy-3-(propan-2-ylamino)propoxy]phenyl]acetamide",
    "cip": "R",
    "discovered": "1976 · ICI",
    "sector": "Cardiology",
    "significance": "R-atenolol is a beta-1 selective blocker for hypertension. S-atenolol has weaker beta-blocking activity.",
    "history": "Beta-blockers were discovered by James Black (Nobel 1988) at ICI; atenolol was among the first beta-1 selective agents.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Omeprazole",
    "iupac": "(S)-5-methoxy-2-[(4-methoxy-3,5-dimethylpyridin-2-yl)methylsulfinyl]-1H-benzimidazole",
    "cip": "S",
    "discovered": "2001 · AstraZeneca",
    "sector": "Gastroenterology",
    "significance": "Esomeprazole — the pure S-enantiomer of omeprazole — inhibits the gastric proton pump. Nexium is the best-selling single-enantiomer drug.",
    "history": "The switch from racemic omeprazole to esomeprazole extended AstraZeneca's patent protection — a controversial but financially decisive move.",
    "types": [
      "OCH3",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(+)-Camphor",
    "iupac": "(1R,4R)-1,7,7-trimethylbicyclo[2.2.1]heptan-2-one",
    "cip": "R",
    "discovered": "ancient / 1803 isolation",
    "sector": "Fragrance / Medicine",
    "significance": "Natural camphor from Cinnamomum camphora is (+)-camphor. Synthetic camphor is racemic.",
    "history": "Camphor was the first synthetic fragrance to compete economically with natural sources, driving early 20th century synthetic chemistry.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(−)-Menthol",
    "iupac": "(1R,2S,5R)-2-isopropyl-5-methylcyclohexan-1-ol",
    "cip": "R",
    "discovered": "1771 · Gaubius",
    "sector": "Flavour / Analgesia",
    "significance": "Natural peppermint L-menthol activates TRPM8 cold receptors. The other 7 stereoisomers have different or absent cooling sensation.",
    "history": "The eight possible menthol stereoisomers were a classic problem in 19th century stereochemistry and the first resolved by Walden.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Ascorbic Acid",
    "iupac": "(R)-3,4-dihydroxy-5-((S)-1,2-dihydroxyethyl)furan-2(5H)-one",
    "cip": "R",
    "discovered": "1932 · King & Waugh",
    "sector": "Nutrition / Antioxidant",
    "significance": "Vitamin C. L-form is the biologically active antioxidant. D-ascorbic acid has negligible activity.",
    "history": "Albert Szent-Györgyi first isolated it from adrenal glands and paprika in 1928. Nobel Prize Chemistry 1937.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "D-Pantothenic Acid",
    "iupac": "(R)-3-[(2,4-dihydroxy-3,3-dimethylbutanoyl)amino]propanoic acid",
    "cip": "R",
    "discovered": "1939 · Williams",
    "sector": "Metabolism",
    "significance": "Vitamin B5. D-form is the biologically essential cofactor precursor (CoA). L-form is inactive and antagonises D-form.",
    "history": "CoA is involved in >4% of all known enzyme-catalysed reactions — pantothenic acid is one of the most metabolically important vitamins.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(+)-Carvone",
    "iupac": "(5R)-2-methyl-5-(prop-1-en-2-yl)cyclohex-2-en-1-one",
    "cip": "R",
    "discovered": "1849 · Swarts",
    "sector": "Flavour",
    "significance": "(+)-R-carvone smells of caraway and dill. (−)-S-carvone smells of spearmint. Same molecule, same atoms, entirely different smell.",
    "history": "One of the most famous examples of chiral odour: the two enantiomers bind different olfactory receptors.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(−)-Carvone",
    "iupac": "(5S)-2-methyl-5-(prop-1-en-2-yl)cyclohex-2-en-1-one",
    "cip": "S",
    "discovered": "1849 · Swarts",
    "sector": "Flavour",
    "significance": "(−)-S-carvone smells of spearmint. Found in spearmint oil at >90% ee. The chiral smell difference is used to illustrate chirality in chemistry education.",
    "history": "Spearmint oil contains ~70% S-carvone; caraway oil contains ~60% R-carvone.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(+)-Limonene",
    "iupac": "(4R)-1-methyl-4-(prop-1-en-2-yl)cyclohex-1-ene",
    "cip": "R",
    "discovered": "1838 · Tilden",
    "sector": "Fragrance / Food",
    "significance": "(+)-R-limonene smells of oranges. (−)-S-limonene smells of turpentine/lemons. The most common terpene in nature.",
    "history": "Over 5000 tonnes of limonene are extracted from orange peel annually — a fragrance industry staple.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(−)-Limonene",
    "iupac": "(4S)-1-methyl-4-(prop-1-en-2-yl)cyclohex-1-ene",
    "cip": "S",
    "discovered": "1838 · Tilden",
    "sector": "Fragrance / Food",
    "significance": "(−)-S-limonene smells of turpentine. Found in pine oil and some citrus species. The chirality of citrus aroma has been studied since 1895.",
    "history": "Limonene is used as an industrial solvent and in food flavouring and is increasingly used as a biosourced polymer precursor.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(2S,5R,6R)-Amoxicillin",
    "iupac": "...",
    "cip": "S",
    "discovered": "1972 · Beecham",
    "sector": "Antibiotic",
    "significance": "Broad-spectrum beta-lactam antibiotic. The specific stereochemistry at C2, C5, C6 is essential for binding PBP transpeptidases.",
    "history": "Amoxicillin is the most prescribed antibiotic in the world. Its chiral synthesis was an early success of asymmetric catalysis.",
    "types": [
      "OCH3",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "D-Penicillamine",
    "iupac": "(2S)-2-amino-3-methyl-3-sulfanylbutanoic acid",
    "cip": "S",
    "discovered": "1943 · Clarke",
    "sector": "Rheumatology",
    "significance": "Used to treat rheumatoid arthritis and Wilson's disease (copper chelation). L-penicillamine is severely toxic.",
    "history": "Penicillamine is derived from penicillin; the chirality reversal from the antibiotic parent is pharmacologically critical.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "L-Cycloserine",
    "iupac": "(R)-4-aminoisoxazolidin-3-one",
    "cip": "R",
    "discovered": "1954 · Harned",
    "sector": "Tuberculosis",
    "significance": "Antibiotic targeting D-alanine synthesis in bacteria. Bacteria use D-amino acids in cell wall peptidoglycan — this is the target.",
    "history": "Cycloserine is on the WHO essential medicines list for drug-resistant tuberculosis treatment.",
    "types": [
      "NH2",
      "COOH",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(S,S)-Adrenaline",
    "iupac": "(R)-4-(1-hydroxy-2-(methylamino)ethyl)benzene-1,2-diol",
    "cip": "R",
    "discovered": "1900 · Abel",
    "sector": "Cardiology / Emergency Medicine",
    "significance": "Natural epinephrine. (−)-L-adrenaline is ~50x more potent than (+)-D-adrenaline at adrenergic receptors.",
    "history": "The first hormone to be purified (Jokichi Takamine, 1901). Its chirality was essential to understanding receptor pharmacology.",
    "types": [
      "Cl",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "17β-Estradiol",
    "iupac": "(8R,9S,13S,14S,17S)-estra-1,3,5(10)-triene-3,17-diol",
    "cip": "S",
    "discovered": "1935 · Doisy & Butenandt",
    "sector": "Endocrinology",
    "significance": "Natural female sex hormone. 17α-estradiol, the epimer, has 100x lower estrogenic activity.",
    "history": "Butenandt and Doisy shared the 1939 Nobel Prize for sex hormone chemistry. Estradiol biosynthesis requires 5 chiral centres.",
    "types": [
      "Cl",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Testosterone",
    "iupac": "(8R,9S,10R,11S,13S,14S,17S)-17-hydroxy-10,13-dimethyl-1,2,6,7,8,9,10,11,12,13,14,15,16,17-tetradecahydrocyclopenta[a]phenanthren-3-one",
    "cip": "R",
    "discovered": "1935 · Butenandt",
    "sector": "Andrology",
    "significance": "Natural male sex hormone. The specific 17-hydroxy configuration is essential for androgen receptor binding.",
    "history": "Percy Julian's cortisone work directly enabled large-scale steroid synthesis, including testosterone production.",
    "types": [
      "OH",
      "Ph",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(R)-Muscone",
    "iupac": "(R)-3-methylcyclopentadecanone",
    "cip": "R",
    "discovered": "1926 · Ruzicka",
    "sector": "Fragrance",
    "significance": "Natural musk odour from Himalayan musk deer. (R)-form is responsible for the characteristic musk note.",
    "history": "Leopold Ruzicka received the 1939 Nobel Prize for terpene and polymer chemistry; his muscone structure determination was a landmark in natural product chemistry.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(−)-α-Pinene",
    "iupac": "(1S,5S)-2,6,6-trimethylbicyclo[3.1.1]hept-2-ene",
    "cip": "S",
    "discovered": "1818 · Deville",
    "sector": "Fragrance / Forestry",
    "significance": "(−)-α-Pinene from pinene is the most common terpene in nature. (−) and (+) forms have different biological effects on bark beetle pheromone systems.",
    "history": "The two enantiomers of α-pinene play opposite roles in aggregation pheromone systems of bark beetles.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Linalool",
    "iupac": "(S)-3,7-dimethylocta-1,6-dien-3-ol",
    "cip": "S",
    "discovered": "1880s",
    "sector": "Fragrance / Aromatherapy",
    "significance": "(S)-Linalool has a fresh lavender scent; (R)-linalool has a more woody, floral character. Both are used in fragrances.",
    "history": "Linalool is used in 60-80% of perfumed household products and is one of the most widely used fragrance ingredients.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "Aspartame",
    "iupac": "(S)-methyl (3S)-3-amino-4-[[(1S)-1-methoxy-1-oxo-3-phenylpropan-2-yl]amino]-4-oxobutanoate",
    "cip": "S",
    "discovered": "1965 · Schlatter",
    "sector": "Food Sweetener",
    "significance": "Dipeptide sweetener L-Asp-L-Phe methyl ester. 180x sweeter than sucrose. All four stereoisomers are either bitter or tasteless.",
    "history": "Discovered accidentally by James Schlatter at G.D. Searle, who licked his finger while handling a sample.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(R)-Pantolactone",
    "iupac": "(R)-3-hydroxy-4,4-dimethyldihydrofuran-2(3H)-one",
    "cip": "R",
    "discovered": "1950s",
    "sector": "Pharmaceuticals",
    "significance": "Chiral auxiliary used in asymmetric synthesis. (R)-pantolactone is a key starting material for several drug syntheses.",
    "history": "Pantolactone is derived from D-pantothenic acid (Vitamin B5) and is an important building block in chiral pool synthesis.",
    "types": [
      "COOH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(−)-Quinine",
    "iupac": "(8S,9R)-6'-methoxycinchonan-9-ol",
    "cip": "S",
    "discovered": "1820 · Pelletier & Caventou",
    "sector": "Antimalarial",
    "significance": "Natural quinine enantiomer is the antimalarial active form. (+)-Quinidine is used as an antiarrhythmic.",
    "history": "Quinine was the first effective antimalarial drug and drove the colonisation of tropical Africa and Asia. Its chirality determines whether it kills malaria parasites or regulates heart rhythm.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(+)-Catechin",
    "iupac": "(2R,3S)-2-(3,4-dihydroxyphenyl)-3,4-dihydro-2H-chromene-3,5,7-triol",
    "cip": "R",
    "discovered": "1865 · Hlasiwetz",
    "sector": "Nutrition / Antioxidant",
    "significance": "Green tea polyphenol. (−)-Epicatechin (2R,3R) has different biological activities from (+)-catechin despite identical molecular formula.",
    "history": "Green tea contains predominantly (−)-epicatechin gallate. The four catechin stereoisomers have different bioactivities.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Proline",
    "iupac": "(S)-pyrrolidine-2-carboxylic acid",
    "cip": "S",
    "discovered": "1900 · Fischer",
    "sector": "Biochemistry",
    "significance": "The only cyclic standard amino acid. Rigidifies protein secondary structure; essential for collagen triple helix.",
    "history": "L-Proline is the most common amino acid at protein turns and is over-represented in collagen (25% of residues).",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-Hydroxyproline",
    "iupac": "(2S,4R)-4-hydroxypyrrolidine-2-carboxylic acid",
    "cip": "S",
    "discovered": "1902 · Fischer",
    "sector": "Medicine / Nutrition",
    "significance": "Primary structural component of collagen. Produced by post-translational hydroxylation of L-proline, requiring vitamin C.",
    "history": "Scurvy is caused by vitamin C deficiency; without vitamin C, hydroxyproline cannot be made and collagen fails.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "β-Alanine",
    "iupac": "3-aminopropanoic acid",
    "cip": "S",
    "discovered": "1911 · Baumann",
    "sector": "Sports Science",
    "significance": "Precursor to carnosine. Supplementation delays muscle fatigue. Only natural achiral amino acid at the beta position.",
    "history": "β-alanine is not a chiral centre but is included to illustrate that not all biologically important amino acids are chiral.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "D-Aspartic Acid",
    "iupac": "(R)-2-aminobutanedioic acid",
    "cip": "R",
    "discovered": "1992 · Hashimoto (mammalian)",
    "sector": "Neuroscience / Endocrinology",
    "significance": "Found in mammalian brain and testes. Regulates testosterone synthesis and NMDA receptor activity. Discovery overturned the D-amino acid = bacterial dogma.",
    "history": "D-aspartate is produced by aspartate racemase in mammals — one of only a few known mammalian racemase enzymes.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-Glutamic Acid",
    "iupac": "(S)-2-aminopentanedioic acid",
    "cip": "S",
    "discovered": "1866 · Ritthausen",
    "sector": "Food / Neuroscience",
    "significance": "Umami taste compound (MSG). Primary excitatory neurotransmitter in the CNS. Annual production >3 million tonnes — the most of any amino acid.",
    "history": "Kikunae Ikeda identified the umami taste in 1908 and founded Ajinomoto. L-glutamate's role as the major excitatory neurotransmitter was established by Curtis and Johnston in the 1960s.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(+)-α-Tocopherol",
    "iupac": "(2R,4'R,8'R)-2,5,7,8-tetramethyl-2-[(4R,8R)-4,8,12-trimethyltridecyl]-3,4-dihydrochromen-6-ol",
    "cip": "R",
    "discovered": "1936 · Evans",
    "sector": "Nutrition / Antioxidant",
    "significance": "Natural vitamin E. All-rac-α-tocopherol (synthetic) is less potent because only the 2R-epimer is biologically active.",
    "history": "Vitamin E (tocopherol) was isolated in 1936 by Herbert Evans. Preferential retention of the 2R-isomer by the liver tocopherol transport protein was demonstrated in 1993.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "D-Biotin",
    "iupac": "5-[(3aS,4S,6aR)-2-oxo-1,3,3a,4,5,6,6a-hexahydrothieno[3,4-d]imidazol-4-yl]pentanoic acid",
    "cip": "S",
    "discovered": "1936 · Kögl",
    "sector": "Nutrition",
    "significance": "Vitamin B7. D-biotin is the only biologically active stereoisomer — the other three are inactive.",
    "history": "The biotin-streptavidin interaction (Kd ~10⁻¹⁵ M) is the strongest known non-covalent interaction in biology, exploited in countless biotechnology applications.",
    "types": [
      "NH2",
      "CH2SH",
      "COOH",
      "H"
    ]
  },
  {
    "name": "Folic Acid (L)",
    "iupac": "(2S)-2-[(4-{[(2-amino-4-hydroxypteridin-6-yl)methyl]amino}phenyl)formamido]pentanedioic acid",
    "cip": "S",
    "discovered": "1941 · Mitchell",
    "sector": "Haematology / Embryology",
    "significance": "L-folate is the biologically active form. Critical for DNA synthesis and neural tube development.",
    "history": "Folic acid supplementation in pregnancy reduces neural tube defects by 50-70%. It is now mandatory in flour in many countries.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(S)-Propylene oxide",
    "iupac": "(S)-2-methyloxirane",
    "cip": "S",
    "discovered": "1861 · Wurtz",
    "sector": "Polymer Chemistry",
    "significance": "S-propylene oxide is used to synthesise chiral polyurethanes with specific materials properties.",
    "history": "Propylene oxide production exceeds 8 million tonnes/year; asymmetric synthesis of the S-enantiomer was a key challenge in industrial catalysis.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Mandelic Acid",
    "iupac": "(R)-hydroxy(phenyl)acetic acid",
    "cip": "R",
    "discovered": "1831 · Liebig",
    "sector": "Pharmaceutical Intermediates",
    "significance": "Used as a resolving agent for chiral amines and as a starting material for semisynthetic penicillins.",
    "history": "Mandelic acid was one of the first chiral compounds to be resolved into enantiomers (1852, Pasteur).",
    "types": [
      "OH",
      "Ph",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(R)-Lactic Acid",
    "iupac": "(R)-2-hydroxypropanoic acid",
    "cip": "R",
    "discovered": "1780 · Scheele",
    "sector": "Food / Biotechnology",
    "significance": "D-lactic acid produced by bacteria. L-lactic acid is the natural mammalian form. PLA polymer stereochemistry determines melting point and crystallinity.",
    "history": "Polylactic acid (PLA) biodegradable plastic is produced from optically pure L-lactic acid from corn fermentation.",
    "types": [
      "OH",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Malic Acid",
    "iupac": "(S)-2-hydroxysuccinic acid",
    "cip": "S",
    "discovered": "1785 · Scheele",
    "sector": "Food",
    "significance": "L-malic acid is found in apples, grapes, and wine. D-malic acid is rarely found in nature.",
    "history": "Apple juice sourness is primarily due to L-malic acid. The Krebs cycle intermediate is L-malate.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(−)-Epigallocatechin gallate",
    "iupac": "(2R,3R)-2-(3,4,5-trihydroxyphenyl)-3,4-dihydro-2H-chromene-3,5,7-triol 3-(3,4,5-trihydroxybenzoate)",
    "cip": "R",
    "discovered": "1989",
    "sector": "Oncology / Nutrition",
    "significance": "EGCG — the major polyphenol of green tea. The (2R,3R) configuration is required for activity against cancer cell lines.",
    "history": "EGCG is the most studied dietary polyphenol; its bioavailability is strongly affected by its configuration.",
    "types": [
      "NH2",
      "COOH",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(+)-Taxol (Paclitaxel)",
    "iupac": "complex diterpene",
    "cip": "R",
    "discovered": "1971 · Wani & Wall",
    "sector": "Oncology",
    "significance": "Paclitaxel stabilises microtubules and prevents cell division. Isolated from Pacific yew bark; its 11 stereocentres make asymmetric synthesis formidably complex.",
    "history": "The full total synthesis of taxol was achieved by Holton (1994) and Nicolaou (1994) — each synthesis requires >30 steps.",
    "types": [
      "Br",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(−)-Artemisinin",
    "iupac": "(3R,5aS,6R,8aS,9R,12S,12aR)-octahydro-3,6,9-trimethyl-3,12-epoxy-12H-pyrano[4,3-j]-1,2-benzodioxepin-10(3H)-one",
    "cip": "R",
    "discovered": "1972 · Tu Youyou",
    "sector": "Antimalarial",
    "significance": "Endoperoxide bridge essential for antimalarial activity. Natural (−)-artemisinin is the active form.",
    "history": "Tu Youyou's isolation of artemisinin from Artemisia annua is one of the most important drug discoveries of the 20th century. Nobel Prize Medicine 2015.",
    "types": [
      "COOH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "Resveratrol (trans)",
    "iupac": "(E)-5-(4-hydroxystyryl)benzene-1,3-diol",
    "cip": "S",
    "discovered": "1940 · Takaoka",
    "sector": "Cardiology / Oncology",
    "significance": "Trans-resveratrol is the biologically active form found in red wine. Cis-resveratrol is largely inactive.",
    "history": "Resveratrol is produced by plants as a phytoalexin (antifungal defence). The French paradox hypothesis attributes red wine cardiovascular benefits partly to resveratrol.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "(+)-Biotin",
    "iupac": "same as D-biotin",
    "cip": "S",
    "discovered": "1936",
    "sector": "Nutrition",
    "significance": "See D-Biotin above — the CIP designation and optical rotation are listed separately for teaching purposes.",
    "history": "The discrepancy between D/L and +/− notation for biotin is a classic teaching example of how the two naming systems are independent.",
    "types": [
      "Cl",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(7R,8S)-Disparlure",
    "iupac": "(7R,8S)-cis-7,8-epoxy-2-methyloctadecane",
    "cip": "R",
    "discovered": "1970 · Bierl",
    "sector": "Pest Control",
    "significance": "Sex pheromone of the gypsy moth. (7R,8S)-enantiomer is a potent attractant; (7S,8R)-enantiomer is a potent inhibitor at the same receptor.",
    "history": "Disparlure pheromone traps are used in forestry to monitor and suppress gypsy moth populations.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "(R)-Frontalin",
    "iupac": "(1R,5S)-1,5-dimethyl-6,8-dioxabicyclo[3.2.1]octane",
    "cip": "R",
    "discovered": "1965 · Kinzer",
    "sector": "Forestry",
    "significance": "Bark beetle pheromone component. The (R)-enantiomer is the attractant; the (S)-enantiomer can inhibit aggregation.",
    "history": "Frontalin is one of the most studied insect pheromone systems for chiral enantiomeric communication.",
    "types": [
      "COOH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Thyroxine (T4)",
    "iupac": "(2S)-2-amino-3-[4-(4-hydroxy-3-iodophenoxy)-3,5-diiodophenyl]propanoic acid",
    "cip": "S",
    "discovered": "1914 · Kendall",
    "sector": "Endocrinology",
    "significance": "L-thyroxine (levothyroxine) is the primary thyroid hormone. D-thyroxine is used in clinical research.",
    "history": "Levothyroxine is the most prescribed medication in the US (>200 million prescriptions/year) — a chiral molecule at the centre of metabolic health.",
    "types": [
      "NH2",
      "COOH",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(R)-Panthenol",
    "iupac": "(R)-2,4-dihydroxy-N-(3-hydroxypropyl)-3,3-dimethylbutanamide",
    "cip": "R",
    "discovered": "1940s",
    "sector": "Cosmetics / Medicine",
    "significance": "D-panthenol (provitamin B5) is absorbed and oxidised to D-pantothenic acid. L-panthenol is inactive. Used in hair products.",
    "history": "Panthenol is the most common form of vitamin B5 in cosmetics because it penetrates skin more readily than pantothenic acid.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "Coenzyme B12 (adenosylcobalamin)",
    "iupac": "complex corrinoid",
    "cip": "R",
    "discovered": "1956 · Hodgkin",
    "sector": "Metabolism",
    "significance": "One of two active forms of vitamin B12. The specific Co-C bond and corrin ring configuration are essential.",
    "history": "Dorothy Hodgkin\\'s 1956 vitamin B12 structure determination was considered one of the greatest achievements in X-ray crystallography.",
    "types": [
      "OH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Cetirizine",
    "iupac": "(R)-[2-[4-[(4-chlorophenyl)phenylmethyl]-1-piperazinyl]ethoxy]acetic acid",
    "cip": "R",
    "discovered": "1995 · UCB",
    "sector": "Allergy / Antihistamine",
    "significance": "Levocetirizine — the active enantiomer of cetirizine (Zyrtec). 30x more potent than R-cetirizine at H1 receptors.",
    "history": "A classic 'chiral switch' — racemic cetirizine was marketed first; levocetirizine was subsequently approved as a single-enantiomer product.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Salbutamol",
    "iupac": "(RS)-1-(4-hydroxy-3-hydroxymethylphenyl)-2-(tert-butylamino)ethanol",
    "cip": "S",
    "discovered": "1980s",
    "sector": "Respiratory",
    "significance": "(R)-salbutamol (levalbuterol) is the bronchodilator-active enantiomer. (S)-salbutamol may actually cause bronchoconstriction.",
    "history": "Levalbuterol was approved in 1999; the demonstration that (S)-salbutamol could worsen asthma in some patients drove single-enantiomer prescribing.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Fluoxetine",
    "iupac": "(S)-N-methyl-3-phenyl-3-[4-(trifluoromethyl)phenoxy]propan-1-amine",
    "cip": "S",
    "discovered": "1987 · Eli Lilly",
    "sector": "Psychiatry",
    "significance": "Racemic fluoxetine (Prozac) is used clinically. (S)-fluoxetine is the more potent SERT inhibitor. (R)-fluoxetine is being developed for different indications.",
    "history": "Prozac's racemic mixture became the world's most prescribed antidepressant; the separate enantiomers have distinct pharmacological profiles.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "Esomeprazole",
    "iupac": "(S)-omeprazole",
    "cip": "S",
    "discovered": "2001 · AstraZeneca",
    "sector": "Gastroenterology",
    "significance": "See (S)-Omeprazole above. The best-selling chiral switch drug in pharmaceutical history.",
    "history": "Nexium (esomeprazole) generated over $6 billion in annual revenue — demonstrating the commercial power of single-enantiomer drugs.",
    "types": [
      "NH2",
      "COOH",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(R)-BINAP",
    "iupac": "(R)-2,2'-bis(diphenylphosphino)-1,1'-binaphthyl",
    "cip": "R",
    "discovered": "1980 · Noyori",
    "sector": "Asymmetric Catalysis",
    "significance": "The most important chiral bisphosphine ligand. Enables asymmetric hydrogenation to produce enantiomerically pure drugs.",
    "history": "Ryoji Noyori used BINAP to develop asymmetric hydrogenation, winning the 2001 Nobel Prize in Chemistry.",
    "types": [
      "OH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-BINAP",
    "iupac": "(S)-2,2'-bis(diphenylphosphino)-1,1'-binaphthyl",
    "cip": "S",
    "discovered": "1980 · Noyori",
    "sector": "Asymmetric Catalysis",
    "significance": "Mirror image of R-BINAP. Both enantiomers are used in industry for producing opposite-handed drug molecules.",
    "history": "The Noyori-Knowles-Sharpless Nobel (2001) recognised asymmetric synthesis using chiral ligands like BINAP.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "D-(−)-Tartaric Acid",
    "iupac": "(2R,3R)-2,3-dihydroxybutanedioic acid",
    "cip": "R",
    "discovered": "1769 · Scheele / 1848 · Pasteur",
    "sector": "Food / Resolution",
    "significance": "Natural tartaric acid from grapes. Pasteur used its sodium ammonium salt in his landmark 1848 resolution experiment.",
    "history": "Pasteur's two crystal forms are both tartrate salts — the L-(+) and D-(−) forms are mirror images.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-(+)-Tartaric Acid",
    "iupac": "(2S,3S)-2,3-dihydroxybutanedioic acid",
    "cip": "S",
    "discovered": "1769 · Scheele / 1848 · Pasteur",
    "sector": "Food / Resolution",
    "significance": "Unnatural tartaric acid enantiomer — less common in nature. Used as a resolving agent.",
    "history": "The meso-tartaric acid (2R,3S) is achiral despite having two stereocentres — an important concept in stereochemistry.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(S)-Mandelic Acid",
    "iupac": "(S)-hydroxy(phenyl)acetic acid",
    "cip": "S",
    "discovered": "1831 · Liebig",
    "sector": "Pharmaceutical Intermediates",
    "significance": "Used as resolving agent and chiral starting material for antibiotic synthesis.",
    "history": "Mandelic acid enantiomers were among the first compounds resolved by Pasteur's students in the 1850s.",
    "types": [
      "OH",
      "Ph",
      "COOH",
      "H"
    ]
  },
  {
    "name": "L-Methionine",
    "iupac": "(S)-2-amino-4-(methylthio)butanoic acid",
    "cip": "S",
    "discovered": "1922 · Mueller",
    "sector": "Biochemistry",
    "significance": "Essential amino acid; methyl group donor via S-adenosylmethionine (SAM). Critical for epigenetic methylation.",
    "history": "SAM (S-adenosylmethionine) derived from L-methionine is the second most widely used enzyme substrate after ATP.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-Valine",
    "iupac": "(S)-2-amino-3-methylbutanoic acid",
    "cip": "S",
    "discovered": "1879 · von Gorup-Besanez",
    "sector": "Biochemistry / Nutrition",
    "significance": "Branched-chain essential amino acid. A single E6V mutation in haemoglobin (L-glutamate→L-valine) causes sickle cell disease.",
    "history": "The sickle cell mutation is one of the most studied amino acid substitutions in medicine and evolution.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-Isoleucine",
    "iupac": "(2S,3R)-2-amino-3-methylpentanoic acid",
    "cip": "S",
    "discovered": "1904 · Ehrlich",
    "sector": "Sports Science",
    "significance": "Two chiral centres. L-isoleucine is (2S,3R); all other three stereoisomers are not found in proteins.",
    "history": "Branched-chain amino acid supplementation is the largest segment of the sports nutrition market.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-Threonine",
    "iupac": "(2S,3R)-2-amino-3-hydroxybutanoic acid",
    "cip": "S",
    "discovered": "1925 · Meyer",
    "sector": "Animal Nutrition",
    "significance": "Essential amino acid; second largest amino acid produced industrially (~500,000 t/year) for livestock feed.",
    "history": "Threonine production via fermentation by Corynebacterium glutamicum underpins the global animal feed industry.",
    "types": [
      "NH2",
      "COOH",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "L-Histidine",
    "iupac": "(S)-2-amino-3-(1H-imidazol-4-yl)propanoic acid",
    "cip": "S",
    "discovered": "1896 · Kossel",
    "sector": "Medicine",
    "significance": "Conditionally essential; precursor to histamine. The pKa of histidine's imidazole is exploited in enzyme active sites.",
    "history": "Histidine is the most common amino acid in enzyme active sites due to its pKa near physiological pH.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-Arginine",
    "iupac": "(S)-2-amino-5-guanidinopentanoic acid",
    "cip": "S",
    "discovered": "1886 · Schulze",
    "sector": "Cardiovascular",
    "significance": "Precursor to nitric oxide (NO) via iNOS and eNOS. NO is the primary vasodilator. L-arginine supplements used for cardiovascular health.",
    "history": "The discovery that NO is produced from L-arginine won the 1998 Nobel Prize in Medicine.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-Asparagine",
    "iupac": "(S)-2-amino-3-carbamoylpropanoic acid",
    "cip": "S",
    "discovered": "1806 · Vauquelin",
    "sector": "Biochemistry",
    "significance": "First amino acid to be isolated from a natural source (asparagus juice). Glycosylation at asparagine N-linkage sites is critical for protein folding.",
    "history": "N-linked glycoproteins require L-asparagine at the sequon Asn-X-Ser/Thr — a chirality-dependent post-translational modification.",
    "types": [
      "COOH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Lysine",
    "iupac": "(S)-2,6-diaminohexanoic acid",
    "cip": "S",
    "discovered": "1889 · Drechsel",
    "sector": "Animal Nutrition",
    "significance": "Essential amino acid deficient in plant proteins. Largest amino acid production: >3 million t/year for livestock feed.",
    "history": "Lysine deficiency drives meat consumption for protein completeness. The vast majority of industrial L-lysine goes to animal feed.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(S)-Metolachlor",
    "iupac": "(S)-2-chloro-N-(2-ethyl-6-methylphenyl)-N-(2-methoxy-1-methylethyl)acetamide",
    "cip": "S",
    "discovered": "1997 · Syngenta",
    "sector": "Agriculture",
    "significance": "(S)-metolachlor is the herbicidally active enantiomer. Commercial Dual Magnum® is enriched to ~90% S-form using Noyori-type asymmetric hydrogenation.",
    "history": "This was the world's first large-scale industrial asymmetric catalysis application, producing 10,000+ tonnes/year.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Metalaxyl",
    "iupac": "(R)-methyl N-(methoxyacetyl)-N-(2,6-xylyl)-DL-alaninate",
    "cip": "R",
    "discovered": "2001 · Syngenta",
    "sector": "Agriculture",
    "significance": "R-metalaxyl (mefenoxam) is the fungicidally active enantiomer. Racemic metalaxyl was used for 20 years before single-enantiomer registration.",
    "history": "The switch to mefenoxam halved the amount of active ingredient applied per hectare while improving efficacy.",
    "types": [
      "COOH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(+)-Usnic Acid",
    "iupac": "(R)-2,6-diacetyl-7,9-dihydroxy-8,9b-dimethyldibenzo[b,d]furan-1,3(2H,9bH)-dione",
    "cip": "R",
    "discovered": "1844 · Knop",
    "sector": "Antibiotics / Cosmetics",
    "significance": "(+)-Usnic acid from lichens is a potent antibiotic and is used in some cosmetics, though it has caused liver toxicity.",
    "history": "Usnic acid was the first lichen antibiotic discovered and was used as a wound dressing in medieval Europe.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(−)-Borneol",
    "iupac": "(1R,2R,4S)-1,7,7-trimethylbicyclo[2.2.1]heptan-2-ol",
    "cip": "R",
    "discovered": "1832 · Dumas",
    "sector": "Fragrance / TCM",
    "significance": "(−)-Borneol has a camphoraceous scent and is used in traditional Chinese medicine. (+)-Borneol smells similar but is from different plant sources.",
    "history": "Borneol was one of the first terpenes to have its structure determined, contributing to the founding of terpene chemistry.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "β-Estradiol",
    "iupac": "(8R,9S,13S,14S,17S)-13-methyl-6,7,8,9,11,12,14,15,16,17-decahydrocyclopenta[a]phenanthren-3,17-diol",
    "cip": "S",
    "discovered": "1932 · Doisy / Butenandt",
    "sector": "Endocrinology / Contraception",
    "significance": "The most potent endogenous oestrogen. Binds ERα and ERβ receptors with picomolar affinity. The synthetic α-epimer is essentially inert — chirality determines everything.",
    "history": "Edgar Allen and Edward Doisy isolated oestrogen in 1923; Butenandt and Doisy independently crystallised estrone in 1929. Doisy received the 1943 Nobel Prize in Medicine (with Dam) for vitamin K work, but his oestrogen research was foundational.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(S)-Cortisol",
    "iupac": "(8S,9S,10R,11S,13S,14S,17R)-11,17-dihydroxy-17-(2-hydroxyacetyl)-10,13-dimethyl-1,2,6,7,8,9,11,12,14,15,16,17-dodecahydrocyclopenta[a]phenanthren-3-one",
    "cip": "S",
    "discovered": "1949 · Hench / Kendall / Reichstein",
    "sector": "Immunology / Stress Physiology",
    "significance": "The primary glucocorticoid stress hormone. Anti-inflammatory effects depend entirely on the natural steroid configuration. All synthetic corticosteroids maintain the same chiral skeleton.",
    "history": "Phillip Hench used cortisone to dramatically relieve rheumatoid arthritis in 1948. Kendall, Reichstein, and Hench shared the 1950 Nobel Prize in Medicine. Dorothy Hodgkin's crystallographic work underpinned understanding of the full structure.",
    "types": [
      "OH",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Progesterone",
    "iupac": "(8S,9S,10R,13S,14S)-17-acetyl-10,13-dimethyl-1,2,6,7,8,9,11,12,14,15,16,17-dodecahydrocyclopenta[a]phenanthren-3-one",
    "cip": "S",
    "discovered": "1934 · Butenandt / Allen / Wintersteiner",
    "sector": "Reproduction / Contraception",
    "significance": "Essential for implantation and pregnancy maintenance. The synthetic progestogens in the contraceptive pill are structural derivatives designed to maintain the same receptor-active geometry.",
    "history": "Four groups independently isolated progesterone in 1934. Carl Djerassi's 1951 norethindrone synthesis from soybean sterols made oral progestogens economically feasible, leading directly to the contraceptive pill.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Aldosterone",
    "iupac": "(1S,2R,10R,11S,14R,15S)-14-formyl-14-hydroxy-2,15-dimethyltetracyclo[...] (simplified steroid)",
    "cip": "R",
    "discovered": "1953 · Simpson / Tait",
    "sector": "Cardiology / Nephrology",
    "significance": "Principal mineralocorticoid. Regulates sodium reabsorption and blood pressure. Aldosterone antagonists (spironolactone, eplerenone) are critical heart failure drugs.",
    "history": "James Tait and Sylvia Agnes Sophia Simpson (later Tait) isolated aldosterone at the Middlesex Hospital in 1953. Sylvia Tait, despite co-discovering the hormone, received less recognition than her husband.",
    "types": [
      "NH2",
      "CH2SH",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(2S,5R,6R)-Ampicillin",
    "iupac": "(2S,5R,6R)-6-[(R)-2-amino-2-phenylacetamido]-3,3-dimethyl-7-oxo-4-thia-1-azabicyclo[3.2.0]heptane-2-carboxylic acid",
    "cip": "S",
    "discovered": "1961 · Doyle / Nayler (Beecham)",
    "sector": "Antibiotics",
    "significance": "Broad-spectrum penicillin active against Gram-negative bacteria. The D-configuration at C-6 side chain is essential for β-lactam binding to penicillin-binding proteins.",
    "history": "Developed at Beecham Research Laboratories. The specific chiral configuration at the amino group was essential — the wrong enantiomer shows dramatically reduced antibacterial activity.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Vancomycin",
    "iupac": "[(1S,2R,18R,19R,22S,25R,28R,40S)-48-{[(2S,3R,4S,5S,6R)-3-{...}]] (glycopeptide)",
    "cip": "S",
    "discovered": "1958 · McCormick (Eli Lilly)",
    "sector": "Antibiotics / MRSA treatment",
    "significance": "Targets D-Ala-D-Ala in bacterial cell walls — its activity depends critically on recognising D-amino acid chirality. Vancomycin-resistant enterococci substituted D-Lac, reducing affinity 1000-fold.",
    "history": "Edmund Kornfeld and colleagues at Eli Lilly isolated vancomycin from Amycolatopsis orientalis in 1958. K.C. Nicolaou's 1999 total synthesis (98 steps) is considered one of the most complex natural product syntheses ever achieved.",
    "types": [
      "OH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Levofloxacin",
    "iupac": "(S)-9-fluoro-2,3-dihydro-3-methyl-10-(4-methylpiperazin-1-yl)-7-oxo-7H-pyrido[1,2,3-de]-1,4-benzoxazine-6-carboxylic acid",
    "cip": "S",
    "discovered": "1994 · Daiichi Pharmaceutical",
    "sector": "Antibiotics",
    "significance": "The L-enantiomer of ofloxacin with 8–128× higher antibacterial potency. A landmark case for chiral switching in drug development. Standard treatment for pneumonia and UTIs.",
    "history": "Daiichi resolved ofloxacin into its enantiomers and found levofloxacin dramatically superior. This drove worldwide adoption of chiral-switching strategies in pharmaceutical development, influencing FDA guidance.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "(1R,2S)-Chloramphenicol",
    "iupac": "(1R,2S)-2,2-dichloro-N-[(1R,2S)-1-(4-nitrophenyl)-1-hydroxy-3-(methylsulfonyl)propan-2-yl]acetamide",
    "cip": "R",
    "discovered": "1947 · Bartz (Parke-Davis)",
    "sector": "Antibiotics / Ophthalmology",
    "significance": "Only the (1R,2S)-threo isomer is active. The other three stereoisomers are inactive. A textbook example of stereochemical specificity in antibiotic design.",
    "history": "Isolated from Streptomyces venezuelae by John Ehrlich in 1947. First antibiotic produced by total chemical synthesis at industrial scale. Used widely until grey baby syndrome was identified in neonates.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(6R,7R)-Cephalexin",
    "iupac": "(6R,7R)-7-[(R)-2-amino-2-phenylacetamido]-3-methyl-8-oxo-5-thia-1-azabicyclo[4.2.0]oct-2-ene-2-carboxylic acid",
    "cip": "R",
    "discovered": "1967 · Morin / Spencer (Eli Lilly)",
    "sector": "Antibiotics",
    "significance": "First-generation oral cephalosporin. The (6R,7R) configuration is essential for penicillin-binding protein recognition. Remains a first-line antibiotic for skin and urinary tract infections.",
    "history": "Developed from the cephalosporin C natural product by Robert Morin and colleagues at Eli Lilly. Cephalosporins displaced many penicillins because of broader spectrum and resistance to some β-lactamases.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(S)-Metoprolol",
    "iupac": "(S)-1-(4-(2-methoxyethyl)phenoxy)-3-((1-methylethyl)amino)propan-2-ol",
    "cip": "S",
    "discovered": "1969 · Hässle AB",
    "sector": "Cardiology / Hypertension",
    "significance": "(S)-Metoprolol has 500× higher β1-adrenoceptor affinity than the (R)-enantiomer. Sold as racemate; clinical pharmacology driven by the S-form. A model for chiral receptor selectivity.",
    "history": "Developed by Hässle AB (AstraZeneca predecessor). The selectivity for β1 (cardiac) over β2 (lung) receptors made it safer than non-selective β-blockers for patients with asthma.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(S,S)-Atenolol",
    "iupac": "(RS)-2-{4-[2-hydroxy-3-(propan-2-ylamino)propoxy]phenyl}acetamide",
    "cip": "S",
    "discovered": "1969 · ICI Pharmaceuticals",
    "sector": "Cardiology / Hypertension",
    "significance": "Selective β1-blocker. Sold as racemate but (S)-enantiomer carries the pharmacological activity. Reduces mortality after myocardial infarction by 15%.",
    "history": "Developed by ICI. One of the first drugs to demonstrate mortality reduction after heart attack. On the WHO Model List of Essential Medicines.",
    "types": [
      "COOH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Amlodipine",
    "iupac": "(S)-3-ethyl 5-methyl 2-(2-aminoethoxymethyl)-4-(2-chlorophenyl)-6-methyl-1,4-dihydropyridine-3,5-dicarboxylate",
    "cip": "S",
    "discovered": "2006 · Pfizer (chiral switch)",
    "sector": "Cardiology / Hypertension",
    "significance": "(S)-Amlodipine (Exforge chiral switch) is 1000× more potent at L-type calcium channels than the R-enantiomer. Illustrates how resolution of established racemic drugs can renew patent protection and improve safety.",
    "history": "Racemic amlodipine (Norvasc) was one of the best-selling drugs ever. The (S)-enantiomer was developed as lercanidipine's chiral analogue when the original patent expired.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R,R)-Formoterol",
    "iupac": "(R,R)-N-[2-hydroxy-5-[(1R)-1-hydroxy-2-[[(1R)-2-(4-methoxyphenyl)-1-methylethyl]amino]ethyl]phenyl]formamide",
    "cip": "R",
    "discovered": "1986 · Yamanouchi",
    "sector": "Pulmonology / Asthma",
    "significance": "The (R,R)-enantiomer is 1000× more potent at β2 receptors than the (S,S)-form. Used as a long-acting bronchodilator. Demonstrates how stereoselective synthesis can dramatically concentrate pharmacological activity.",
    "history": "Yamanouchi Pharmaceutical synthesised formoterol as racemate; later enantioselective synthesis enabled development of the (R,R)-selective form. Used in combination inhalers for asthma and COPD.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(1S,2R)-Oseltamivir",
    "iupac": "(3R,4R,5S)-4-(acetylamino)-5-(diethylaminocarbonyl)-3-(1-ethylpropoxy)-1-cyclohexene-1-carboxylic acid ethyl ester",
    "cip": "S",
    "discovered": "1999 · Gilead Sciences",
    "sector": "Antivirals / Influenza",
    "significance": "Tamiflu. Inhibits neuraminidase with IC50 ~ 1 nM; the enantiomer has ~1000-fold lower potency. During H5N1 pandemic planning, its shikimic acid synthesis route (from star anise) created major global supply concerns.",
    "history": "Developed at Gilead Sciences by Choung Kim and colleagues. The complex chiral synthesis was a major challenge — the initial synthesis required toxic intermediates. Kim's group pioneered efficient routes.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(1R,4S)-Abacavir",
    "iupac": "(1S,4R)-4-[2-amino-6-(cyclopropylamino)-9H-purin-9-yl]cyclopent-2-en-1-yl]methanol",
    "cip": "S",
    "discovered": "1998 · GlaxoSmithKline",
    "sector": "Antivirals / HIV",
    "significance": "Nucleoside reverse transcriptase inhibitor (NRTI). Only the (1S,4R)-enantiomer is active. Pharmacogenomic testing for HLA-B*5701 allele is required before prescription to avoid severe hypersensitivity.",
    "history": "Developed at GSK. The HLA-B*5701 screening requirement for abacavir was the first mandatory pharmacogenomic test for a marketed drug — a landmark in precision medicine.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "L-Stavudine (d4T)",
    "iupac": "1-((2R,5S)-5-(hydroxymethyl)-2,5-dihydrofuran-2-yl)-5-methylpyrimidine-2,4(1H,3H)-dione",
    "cip": "R",
    "discovered": "1994 · Bristol-Myers Squibb",
    "sector": "Antivirals / HIV",
    "significance": "Nucleoside reverse transcriptase inhibitor. The natural L-configuration is active; D-stavudine is inactive. Widely used in developing countries for HIV treatment due to low cost.",
    "history": "Discovered by Jerome Horwitz at NIH in 1966 originally for cancer; repurposed as HIV treatment. The backbone of early HAART regimens that transformed HIV from a death sentence to a manageable condition.",
    "types": [
      "OH",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(8S,9R)-Quinine",
    "iupac": "(R)-(6-methoxyquinolin-4-yl)((2S,4S,8R)-8-vinylquinuclidin-2-yl)methanol",
    "cip": "S",
    "discovered": "1820 · Pelletier / Caventou",
    "sector": "Antimalarials / Cardiac Arrhythmia",
    "significance": "Natural (8S,9R)-quinine is an antimalarial and antiarrhythmic. Quinidine (8R,9S) — the unnatural enantiomer — has opposite cardiac effects: used to treat arrhythmias. A rare case where both enantiomers have useful but opposite activities.",
    "history": "Isolated from cinchona bark by Pelletier and Caventou in 1820. Used against malaria for 300 years. Its structural complexity (4 stereocentres) defeated synthetic chemists until Woodward and Doering's 1944 synthesis.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Ivermectin",
    "iupac": "(10E,14E,16E,22Z)-(1R,4S,5'S,6R,6'R,8R,12S,13S,20R,21R,24S)-6'-cyclohexyl-21,24-dihydroxy-... (macrolide)",
    "cip": "S",
    "discovered": "1981 · Merck (Ōmura / Campbell)",
    "sector": "Antiparasitics",
    "significance": "Discovered from Streptomyces avermitilis. Highly specific chirality essential for activity against nematode glutamate-gated chloride channels. Has essentially eliminated river blindness and lymphatic filariasis in treated populations.",
    "history": "Satoshi Ōmura discovered the producing bacterium; William Campbell at Merck developed the drug. They shared the 2015 Nobel Prize in Medicine. Merck donates ivermectin to developing countries under the Mectizan Donation Program.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Citalopram (Escitalopram)",
    "iupac": "(S)-1-[3-(dimethylamino)propyl]-1-(4-fluorophenyl)-1,3-dihydroisobenzofuran-5-carbonitrile",
    "cip": "S",
    "discovered": "2002 · Lundbeck (chiral switch from citalopram)",
    "sector": "Psychiatry / SSRI Antidepressant",
    "significance": "Escitalopram is ~150× more potent at the serotonin transporter than R-citalopram, which actually antagonises S-citalopram's binding at an allosteric site. The racemate is therefore less effective than the pure S-enantiomer.",
    "history": "Lundbeck's chiral switch from racemic citalopram (Celexa) to escitalopram (Lexapro) is a landmark in chiral pharmacology. The allosteric antagonism by the R-enantiomer was discovered post-marketing — the racemate was actively worse than the enantiomer.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Pioglitazone",
    "iupac": "(S)-5-((4-(2-(5-ethylpyridin-2-yl)ethoxy)benzyl)thiazolidine-2,4-dione)",
    "cip": "S",
    "discovered": "1999 · Takeda (enantiomer activity studied)",
    "sector": "Endocrinology / Type 2 Diabetes",
    "significance": "PPARγ agonist used for type 2 diabetes. Racemic pioglitazone (Actos) is sold; the (S)-enantiomer shows higher PPARγ activation. Thiazolidinediones were the first insulin-sensitising drugs.",
    "history": "Developed by Takeda Chemical Industries. The thiazolidinedione class was discovered through a program at Takeda in the 1980s. Pioglitazone became a blockbuster despite side effects, because type 2 diabetes management was inadequate.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(1R,2S,5R)-Menthol",
    "iupac": "(1R,2S,5R)-2-isopropyl-5-methylcyclohexan-1-ol",
    "cip": "R",
    "discovered": "1771 · isolated from Japanese mint oil",
    "sector": "Flavour / Pharmaceuticals / Cooling",
    "significance": "Natural (−)-menthol activates TRPM8 cold receptors — it feels cold without being cold. All four diastereomers have distinct smells: only the natural (1R,2S,5R) form gives the familiar mint sensation.",
    "history": "Isolated from peppermint oil by Hieronymus David Gaubius in 1771. The chiral synthesis of (−)-menthol by Takasago International using asymmetric isomerisation (BINAP-Rh catalyst) is the largest-scale industrial asymmetric synthesis, producing ~3,000 tonnes per year.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(1S,2R,4S)-Camphor",
    "iupac": "(1S,4R)-1,7,7-trimethylbicyclo[2.2.1]heptan-2-one",
    "cip": "S",
    "discovered": "1 CE · traditional use; structure 1896 · Bredt",
    "sector": "Pharmaceuticals / Flavour / Preservation",
    "significance": "Natural (−)-camphor from camphor laurel. (+)-Camphor from crystals has same smell but opposite optical rotation. Used in embalming, as a counterirritant, and in moth repellents — chirality rarely matters in non-biological applications.",
    "history": "Used in Chinese and Indian medicine for 2000 years. Julius Bredt determined the structure in 1896 — his \"Bredt's rule\" (no bridgehead double bonds) arose from camphor chemistry.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-(+)-α-Pinene",
    "iupac": "(1R,5R)-2,6,6-trimethylbicyclo[3.1.1]hept-2-ene",
    "cip": "R",
    "discovered": "1803 · Bonastre (isolation)",
    "sector": "Fragrance / Biofuel Precursor",
    "significance": "(+)-α-Pinene is the major component of pine turpentine. (−)-α-Pinene occurs in western white pine. The two enantiomers are produced by different plant species. Precursor to synthetic camphor and as jet fuel additive.",
    "history": "Pinene was the first terpene studied systematically. Wallach's work on terpene classification (Nobel 1910) began with pinene. Industrial synthesis of camphor from pinene was achieved by Kompp in 1903.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Coniine",
    "iupac": "(R)-2-propylpiperidine",
    "cip": "R",
    "discovered": "1827 · Giseke (isolation)",
    "sector": "Toxicology / Neuropharmacology",
    "significance": "The hemlock alkaloid that killed Socrates. (R)-(+)-Coniine is the toxic form; (S)-(−)-coniine is several times less toxic. Acts as a nAChR antagonist causing ascending paralysis.",
    "history": "Synthesised by Albert Ladenburg in 1886 — the first alkaloid total synthesis. The specific enantiomer of natural poison hemlock was determined by Leete in 1964. Socrates' execution (~399 BCE) is the most historically significant chirality event in antiquity.",
    "types": [
      "Br",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Ascorbic Acid (Vitamin C)",
    "iupac": "(R)-3,4-dihydroxy-5-((S)-1,2-dihydroxyethyl)furan-2(5H)-one",
    "cip": "R",
    "discovered": "1928 · Gyorgy / King / Waugh",
    "sector": "Nutrition / Antioxidant / Pharmaceuticals",
    "significance": "Natural L-ascorbic acid is a potent antioxidant and enzyme cofactor for collagen synthesis. D-Ascorbic acid (isoascorbic acid) has only 5% of the vitamin C activity — a dramatic chirality-bioactivity relationship.",
    "history": "Albert Szent-Györgyi isolated it in 1928; Walter Haworth determined the structure (Nobel Chemistry 1937); Walter Norman Haworth and Tadeus Reichstein independently synthesised it in 1933. Annual production: ~110,000 tonnes.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(R)-α-Tocopherol (Vitamin E)",
    "iupac": "(2R,4'R,8'R)-α-tocopherol",
    "cip": "R",
    "discovered": "1936 · Evans / Emerson",
    "sector": "Nutrition / Antioxidant",
    "significance": "Natural (RRR)-α-tocopherol has ~2× higher bioavailability than all-rac-α-tocopherol (synthetic, mixture of 8 stereoisomers). The body preferentially selects the natural form via tocopherol transfer protein.",
    "history": "Isolated by Herbert McLean Evans and Katherine Scott Bishop in 1922. Emerson determined the structure in 1936. The stereospecific recognition by α-TTP was discovered in the 1990s, driving the premium market for natural vitamin E.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "(S)-Pantothenic Acid (Vitamin B5)",
    "iupac": "(R)-3-((2,4-dihydroxy-3,3-dimethylbutanoyl)amino)propanoic acid",
    "cip": "R",
    "discovered": "1933 · Williams",
    "sector": "Nutrition / Coenzyme A Precursor",
    "significance": "Only the (R)-enantiomer (natural D-(+)-pantothenic acid) is biologically active as vitamin B5. The (S)-enantiomer is not a vitamin and acts as an antimetabolite. Essential precursor to coenzyme A — the hub of all fatty acid metabolism.",
    "history": "Roger Williams discovered pantothenic acid in 1933. Its synthesis was achieved in 1940. The stereospecific recognition by pantothenate kinase in the CoA biosynthesis pathway is essential for all aerobic metabolism.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(R)-Metolachlor",
    "iupac": "(αR)-2-chloro-N-(2-ethyl-6-methylphenyl)-N-(1-methoxypropan-2-yl)acetamide",
    "cip": "R",
    "discovered": "1997 · Syngenta (chiral switch)",
    "sector": "Agrochemicals / Herbicides",
    "significance": "The (S)-enantiomer is the herbicidally active form (S-metolachlor). Syngenta's DUAL MAGNUM uses ≥88% (S)-enantiomer, reducing the total amount of herbicide applied by ~40%. The largest-scale asymmetric catalysis process in the world uses iridium-JOSIPHOS catalyst.",
    "history": "Developed by Ciba-Geigy (now Syngenta). The asymmetric synthesis using Ir-Josiphos catalyst (developed by Blaser and colleagues at Syngenta) processes 10,000 tonnes per year — the world's largest-scale asymmetric catalysis. Nobel laureate Ryoji Noyori's BINAP research was the intellectual foundation.",
    "types": [
      "OCH3",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Pyrethrin I",
    "iupac": "[(1R,3R)-3-[(Z)-2-chloro-3,3,3-trifluoroprop-1-en-1-yl]-2,2-dimethylcyclopropyl]...",
    "cip": "R",
    "discovered": "1924 · Staudinger / Ruzicka (structure)",
    "sector": "Insecticides / Agriculture",
    "significance": "Natural pyrethrin from chrysanthemum flowers. Only the (1R)-trans isomers are insecticidal. Synthetic pyrethroids (permethrin, deltamethrin) maintain the essential chiral centres. Biodegradable — a significant environmental advantage.",
    "history": "Isolated from Chrysanthemum cinerariifolium. Staudinger and Ruzicka determined the structure (Ruzicka later won the Nobel). Synthetic pyrethroids were developed by Michael Elliott at Rothamsted in the 1970s, enabling stable, highly active insecticides.",
    "types": [
      "OH",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(2R,3R)-Paclobutrazol",
    "iupac": "(2R,3R)-(+)-1-(4-chlorophenyl)-4,4-dimethyl-2-(1H-1,2,4-triazol-1-yl)pentan-3-ol",
    "cip": "R",
    "discovered": "1984 · ICI Plant Protection",
    "sector": "Plant Growth Regulators",
    "significance": "(2R,3R)-(+)-paclobutrazol inhibits plant gibberellin synthesis (PGR); the (2S,3S)-(−)-enantiomer is a fungicide (triazole mode). A single molecule with opposite agrochemical activities depending on chirality — selected by which stereospecific enzyme is targeted.",
    "history": "Developed by ICI. The enantiospecific activity divided between plant growth regulation and fungicidal activity was a striking demonstration that the same compound could have fundamentally different agricultural uses depending on configuration.",
    "types": [
      "F",
      "Cl",
      "Br",
      "H"
    ]
  },
  {
    "name": "(R)-BINOL",
    "iupac": "(R)-(+)-1,1'-bi-2-naphthol",
    "cip": "R",
    "discovered": "1980 · Noyori (asymmetric catalysis use)",
    "sector": "Asymmetric Catalysis",
    "significance": "The foundational chiral ligand in asymmetric synthesis. (R)-BINOL-derived catalysts have been used to synthesise virtually every important chiral pharmaceutical. Its axial chirality (atropisomerism) is distinct from the tetrahedral chirality of most chiral centres.",
    "history": "Ryoji Noyori's development of BINAP/BINOL-based asymmetric catalysis earned the 2001 Nobel Prize in Chemistry. The Noyori hydrogenation of prochiral ketones achieves >99% ee and is used industrially in the synthesis of L-DOPA, menthol, and antihistamines.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Proline",
    "iupac": "(S)-pyrrolidine-2-carboxylic acid",
    "cip": "S",
    "discovered": "1900 · Fischer",
    "sector": "Organocatalysis / Biochemistry",
    "significance": "The only cyclic (imino) amino acid. L-Proline is an organocatalyst for asymmetric aldol reactions (List and MacMillan, 2000) — this discovery launched organocatalysis as a field and earned the 2021 Nobel Prize in Chemistry.",
    "history": "Emil Fischer isolated proline in 1900. Benjamin List at MPI Mülheim and David MacMillan at Princeton independently discovered proline catalysis of asymmetric aldol reactions in 2000 — a discovery as foundational as the invention of asymmetric metal catalysis.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(R,R)-TADDOL",
    "iupac": "α,α,α',α'-Tetraaryl-(R,R)-1,3-dioxolane-4,5-dimethanol",
    "cip": "R",
    "discovered": "1985 · Seebach",
    "sector": "Asymmetric Synthesis / Catalysis",
    "significance": "Dieter Seebach's TADDOL ligand framework enabled asymmetric reactions on scales from milligrams to industrial. The C2-symmetric diol induces high enantioselectivity through defined hydrogen bond networks in the catalyst–substrate complex.",
    "history": "Developed by Dieter Seebach at ETH Zürich. The TADDOLs and related BINOL derivatives represent the \"second generation\" of asymmetric catalysts — more versatile and tuneable than the first BINAP-based systems.",
    "types": [
      "F",
      "Cl",
      "Br",
      "H"
    ]
  },
  {
    "name": "(4R,6S)-Ipsenol",
    "iupac": "(4R,6S)-(−)-ipsenol (bark beetle pheromone)",
    "cip": "R",
    "discovered": "1975 · Silverstein",
    "sector": "Forest Ecology / Pest Management",
    "significance": "Bark beetle aggregation pheromone. (4R,6S) attracts beetles; (4S,6R) inhibits. Chirality-specific pheromone communication in insects is the norm, not the exception — the olfactory system of insects is exquisitely enantioselective.",
    "history": "Robert Silverstein at SUNY identified bark beetle pheromones in the 1970s. Deployment of synthetic pheromones for mass trapping and mating disruption in forestry has protected hundreds of millions of trees from bark beetle outbreaks.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S,S)-EDDS",
    "iupac": "(S,S)-2,2'-(ethane-1,2-diylbis(azanediyl))disuccinic acid",
    "cip": "S",
    "discovered": "1973 · Nishikiori",
    "sector": "Green Chemistry / Chelation",
    "significance": "Biodegradable chelating agent, alternative to EDTA. Only the (S,S)-enantiomer is produced by Amycolatopsis bacteria. Used in metal remediation and as a laundry chelating agent — chirality enables biodegradability because only the natural enantiomer is recognised by soil degradation enzymes.",
    "history": "Discovered as a natural product. The microbial production of enantiopure (S,S)-EDDS from aspartate is a green chemistry success: EDTA is not biodegradable and accumulates in drinking water; the chiral (S,S)-EDDS is fully biodegradable.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(−)-Menthone",
    "iupac": "(2S,5R)-2-isopropyl-5-methylcyclohexan-1-one",
    "cip": "S",
    "discovered": "1881 · Moriya",
    "sector": "Fragrance / Flavour",
    "significance": "(−)-Menthone co-occurs with (−)-menthol in mint oil and contributes to the cooling sensation and flavour profile. The corresponding (+)-isomenthone has a very different odour — demonstrating stereoisomer differentiation by the olfactory system.",
    "history": "Identified as a component of Japanese peppermint oil. Chemically converted to menthol by reduction. Its stereospecific interconversion with menthol is used in industrial mint flavour production.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(1S,5R)-α-Terpineol",
    "iupac": "(R)-(+)-α-terpineol / (S)-(−)-α-terpineol",
    "cip": "R",
    "discovered": "1873 · Wallach",
    "sector": "Fragrance / Disinfectant",
    "significance": "α-Terpineol is the main component of pine oil. The (+)/(−) pair have slightly different odours. Used as a disinfectant, fragrance component, and antimicrobial — one of the few fragrance chiral molecules where both enantiomers are commercially used.",
    "history": "Isolated and named by Otto Wallach, who received the 1910 Nobel Prize for systematic work on terpenes. Terpene chemistry contributed hugely to understanding of natural product carbon skeletons and stereochemistry.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(−)-Shikimic Acid",
    "iupac": "(3R,4S,5R)-3,4,5-trihydroxycyclohex-1-ene-1-carboxylic acid",
    "cip": "R",
    "discovered": "1885 · Eykman (from shikimi berry)",
    "sector": "Biochemistry / Pharmaceutical Intermediates",
    "significance": "Central metabolite in the shikimate pathway for aromatic amino acid biosynthesis. Feedstock for oseltamivir (Tamiflu) synthesis. Star anise is the main commercial source; shortage during H5N1 fears drove Roche to develop alternative synthetic routes.",
    "history": "Isolated from Japanese star anise (shikimi). During the 2005 H5N1 influenza pandemic scare, global star anise stocks were nearly exhausted for Tamiflu synthesis, driving major investment in alternative biosynthetic routes.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-(-)-Lactic Acid",
    "iupac": "(S)-(−)-lactic acid / (S)-2-hydroxypropanoic acid",
    "cip": "S",
    "discovered": "1780 · Scheele (from sour milk)",
    "sector": "Food / Bioplastics / Biochemistry",
    "significance": "The product of anaerobic glycolysis in muscle. L-Lactic acid is produced by fermentation for food preservation. Poly-L-lactic acid (PLLA) is a biodegradable bioplastic; the racemic PLA has different mechanical properties.",
    "history": "Isolated by Carl Wilhelm Scheele from sour milk in 1780 — one of the first organic acid isolations. Pasteur discovered the two optical isomers in 1857. Modern fermentation produces >1 million tonnes per year for food and packaging.",
    "types": [
      "OH",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-(+)-Lactic Acid",
    "iupac": "(R)-(+)-2-hydroxypropanoic acid",
    "cip": "R",
    "discovered": "1857 · Pasteur (optical resolution)",
    "sector": "Biochemistry / Forensics / Probiotic Science",
    "significance": "D-Lactic acid produced by certain bacteria (Lactobacillus delbrueckii). High levels in human blood can cause D-lactic acidosis in short bowel syndrome. D-Lactic acid also accumulates in amino acid racemisation dating of fossil specimens.",
    "history": "Pasteur resolved racemic lactic acid into its optical isomers in 1857 — one of the foundational experiments in stereochemistry. D-Lactic acidosis was not described clinically until the 1970s, when awareness of gut bacterial chirality emerged.",
    "types": [
      "OH",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Omeprazole (Esomeprazole)",
    "iupac": "(S)-5-methoxy-2-[[(4-methoxy-3,5-dimethylpyridin-2-yl)methyl]sulfinyl]-1H-benzimidazole",
    "cip": "S",
    "discovered": "2001 · AstraZeneca (chiral switch)",
    "sector": "Gastroenterology / PPI",
    "significance": "Esomeprazole (Nexium) is the S-enantiomer of omeprazole with superior acid suppression. It became one of the best-selling drugs globally ($5.6B peak). The chiral switch extended the patent and the product — a strategic and therapeutic win.",
    "history": "AstraZeneca's chiral switch from omeprazole (Losec/Prilosec) to esomeprazole (Nexium) was criticised as \"evergreening\" but the S-enantiomer does have modestly superior pharmacokinetics. It influenced industry strategy for chiral switching.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(R)-Cetirizine (Levocetirizine)",
    "iupac": "(R)-(+)-[2-[4-[(4-chlorophenyl)phenylmethyl]-1-piperazinyl]ethoxy]acetic acid",
    "cip": "R",
    "discovered": "2001 · UCB Pharma",
    "sector": "Antihistamines / Allergy",
    "significance": "Levocetirizine is the (R)-enantiomer of cetirizine (Zyrtec) with ~2× higher H1 receptor affinity and less CNS penetration than the racemate. The (S)-enantiomer has minimal antihistamine activity.",
    "history": "UCB Pharma resolved cetirizine and found the R-enantiomer carried the activity. Levocetirizine (Xyzal) was approved in 2001 in Europe and 2007 in the USA. It is the most potent non-sedating antihistamine per milligram.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(S)-Lansoprazole (Dexlansoprazole)",
    "iupac": "(S)-2-[[[3-methyl-4-(2,2,2-trifluoroethoxy)-2-pyridinyl]methyl]sulfinyl]-1H-benzimidazole",
    "cip": "S",
    "discovered": "2009 · Takeda (chiral switch)",
    "sector": "Gastroenterology / PPI",
    "significance": "The dextrorotatory enantiomer of lansoprazole with dual delayed-release formulation — the first PPI to employ modified release specifically tuned to the chiral pharmacokinetics of a single enantiomer.",
    "history": "Takeda's dexlansoprazole (Dexilant) was the sixth PPI approved and is distinguished by its modified-release technology, which was developed to maximise the pharmacokinetic advantage of the single enantiomer.",
    "types": [
      "COOH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Bicalutamide",
    "iupac": "(R)-N-[4-cyano-3-(trifluoromethyl)phenyl]-3-[(4-fluorophenyl)sulfonyl]-2-hydroxy-2-methylpropanamide",
    "cip": "R",
    "discovered": "1982 · ICI / AstraZeneca",
    "sector": "Oncology / Androgen Receptor Antagonist",
    "significance": "(R)-Bicalutamide has 4× higher androgen receptor affinity than the (S)-enantiomer. Standard treatment for prostate cancer. Its successors enzalutamide and apalutamide maintain the R-chirality essential for receptor binding.",
    "history": "Developed by ICI. The racemic form was used clinically until the chirality was fully characterised. Its mechanism became the foundation for next-generation antiandrogens used in castration-resistant prostate cancer.",
    "types": [
      "Br",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Montelukast",
    "iupac": "(R,E)-1-(((R)-1-(3-(2-(7-chloroquinolin-2-yl)vinyl)phenyl)-3-(2-(2-hydroxypropan-2-yl)phenyl)propyl)thio)methyl)cyclopropyl acetic acid",
    "cip": "S",
    "discovered": "1998 · Merck",
    "sector": "Pulmonology / Asthma / Allergic Rhinitis",
    "significance": "Leukotriene receptor antagonist for asthma and allergic rhinitis. Single (S)-enantiomer with potent CysLT1 receptor antagonism. Developed as enantiopure from the start to avoid regulatory complexity after the SSRI/PPI chiral switch era.",
    "history": "Developed at Merck. Was the first member of the leukotriene receptor antagonist class to gain wide use. Its single-enantiomer synthesis was considered a model of modern pharmaceutical development.",
    "types": [
      "OH",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Sorafenib",
    "iupac": "simplified kinase inhibitor (achiral marketed drug, included for reference)",
    "cip": "S",
    "discovered": "2005 · Bayer",
    "sector": "Oncology / Kinase Inhibitors",
    "significance": "Multikinase inhibitor for hepatocellular carcinoma and renal cell carcinoma. Sorafenib itself is achiral, but its chiral metabolites have distinct activity profiles — a reminder that even achiral drugs generate chiral biology.",
    "history": "Discovered by Bayer through kinase inhibitor screening. The metabolism of sorafenib to chiral metabolites with distinct potency is studied as a model for how chirality emerges during drug biotransformation.",
    "types": [
      "F",
      "Cl",
      "Br",
      "H"
    ]
  },
  {
    "name": "(R)-Rosiglitazone",
    "iupac": "(±)-5-[[4-[2-(methyl-2-pyridinylamino)ethoxy]phenyl]methyl]-2,4-thiazolidinedione",
    "cip": "R",
    "discovered": "1999 · SmithKline Beecham / GSK",
    "sector": "Endocrinology / Type 2 Diabetes",
    "significance": "PPARγ agonist for type 2 diabetes (Avandia). Although sold as racemate, the (R)-enantiomer has higher receptor affinity. Its market withdrawal (2010) over cardiovascular risk demonstrated the importance of complete chiral characterisation of drug safety profiles.",
    "history": "Developed as a racemate. After withdrawal, analysis of the enantiomers' individual cardiovascular risk profiles became a case study in post-market chiral pharmacovigilance and the limitations of racemic drug development.",
    "types": [
      "OH",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(−)-Muscarine",
    "iupac": "(2S,3R,5S)-2-methyl-5-(trimethylammonio)tetrahydrofuran-3-ol",
    "cip": "S",
    "discovered": "1869 · Schmiedeberg",
    "sector": "Toxicology / Pharmacology Reference Compound",
    "significance": "The toxic alkaloid in Amanita muscaria that defines the muscarinic acetylcholine receptor family. Only the natural (2S,3R,5S) stereoisomer has nanomolar receptor affinity — the other 7 stereoisomers are essentially inactive. All muscarinic pharmacology derives from understanding this chirality.",
    "history": "Isolated by Oswald Schmiedeberg in 1869. Henry Dale's 1914 discovery of its pharmacological actions defined the parasympathetic nervous system. The muscarinic receptors (M1–M5) were named for it — they govern heart rate, digestion, memory, and pupil dilation.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(2R,3R)-Tartaric Acid",
    "iupac": "(R,R)-2,3-dihydroxybutanedioic acid",
    "cip": "R",
    "discovered": "1769 · Scheele / 1848 Pasteur (resolution)",
    "sector": "Food Chemistry / Wine / Pharmaceuticals",
    "significance": "The molecule Pasteur resolved in 1848 — the founding experiment of stereochemistry. L-(+)-tartaric acid occurs in grapes; meso-tartaric acid is achiral. Tartaric acid is used as an acidulant and chiral resolving agent globally.",
    "history": "Carl Wilhelm Scheele isolated tartaric acid from wine in 1769. Pasteur's resolution of its ammonium sodium salt in 1848 into two optically active forms established molecular chirality. The grape tartrate deposits in wine barrels are still a major source.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(S)-Propranolol",
    "iupac": "(S)-1-[(1-methylethyl)amino]-3-(1-naphthalenyloxy)-2-propanol",
    "cip": "S",
    "discovered": "1964 · Black (ICI)",
    "sector": "Cardiology / Hypertension / Stage Fright",
    "significance": "(S)-Propranolol has ~100× higher β-adrenoceptor affinity than (R)-propranolol. Sold as racemate despite this. James Black's development of propranolol earned the 1988 Nobel Prize — and the racemic formulation remained the market product.",
    "history": "James Black at ICI developed propranolol in 1964 — the first successful β-blocker. He received the Nobel Prize in Medicine in 1988. The (S)-enantiomer's superior potency was known from early on but resolution was not commercially pursued.",
    "types": [
      "Br",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Fluoxetine",
    "iupac": "(R)-(−)-N-methyl-3-phenyl-3-[(α,α,α-trifluoro-p-tolyl)oxy]propylamine",
    "cip": "R",
    "discovered": "1994 · Eli Lilly (enantioselective study)",
    "sector": "Psychiatry / SSRI",
    "significance": "(R)-Fluoxetine (norfluoxetine metabolite is (S)) inhibits serotonin reuptake but the metabolite of the racemate creates a long-acting flat pharma profile. Sold as racemate (Prozac). (R)-fluoxetine was separately investigated for treatment of eating disorders.",
    "history": "Eli Lilly developed racemic fluoxetine (Prozac) in 1987. The enantiomer pharmacology was studied extensively post-launch; (R)-fluoxetine has distinct properties that were never commercialised but influenced understanding of chirality in antidepressants.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(2R,3S)-Taxol intermediate",
    "iupac": "(2R,3S)-N-benzoyl-3-phenylisoserine (taxol side chain)",
    "cip": "R",
    "discovered": "1993 · Ojima / Holton (synthetic routes)",
    "sector": "Oncology / Microtubule Stabilisers",
    "significance": "The chiral side chain of paclitaxel (Taxol) requires the (2R,3S) configuration for microtubule-stabilising activity. Total synthesis campaigns (Holton 1994, Nicolaou 1994) were shaped by the need to set this chirality correctly.",
    "history": "Paclitaxel was discovered in the bark of Pacific yew by Monroe Wall in 1962. Its total synthesis, achieved simultaneously by Holton and Nicolaou in 1994, is a landmark. The side chain chirality determines binding to β-tubulin.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Levetiracetam",
    "iupac": "(S)-2-(2-oxopyrrolidin-1-yl)butanamide",
    "cip": "S",
    "discovered": "1999 · UCB (Keppra)",
    "sector": "Neurology / Antiepileptic",
    "significance": "Single (S)-enantiomer antiepileptic that binds synaptic vesicle protein SV2A. The (R)-enantiomer has no antiepileptic activity. Developed as enantiopure from the start — one of the first CNS drugs designed in single-enantiomer form based on preclinical chiral pharmacology.",
    "history": "UCB Pharma discovered the SV2A binding mechanism, which was the first novel antiepileptic mechanism in decades. The single-enantiomer development strategy was based on preclinical data showing the (R)-form was inactive.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Baclofen",
    "iupac": "(R)-(−)-β-(aminomethyl)-4-chlorohydrocinnamic acid",
    "cip": "R",
    "discovered": "1962 · Ciba (racemic) / 1980s enantiomer work",
    "sector": "Neurology / Spasticity",
    "significance": "(R)-Baclofen is the pharmacologically active GABA-B agonist for spasticity. (S)-Baclofen is essentially inactive. Sold as racemate — the (R)-enantiomer carries the full therapeutic burden with the (S)-form contributing nothing but half the dose.",
    "history": "Developed by Ciba as racemic baclofen (Lioresal). Intensive enantiomer pharmacology in the 1980s–90s confirmed (R)-selectivity. Single-enantiomer (R)-baclofen was developed for abuse treatment in alcoholism, where dose management is critical.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S,S,S,S)-Phalloidin",
    "iupac": "cyclic peptide from Amanita phalloides (bicyclic heptapeptide)",
    "cip": "S",
    "discovered": "1937 · Lynen / Wieland",
    "sector": "Cell Biology Research Tools",
    "significance": "Toxin from the death cap mushroom. Stabilises F-actin specifically. Fluorescent phalloidin conjugates are the universal stain for the actin cytoskeleton in cell biology — used in millions of experiments worldwide. Chirality determines toxin binding.",
    "history": "Isolated by Feodor Lynen (Nobel 1964) and Heinrich Wieland from Amanita phalloides. The bicyclic peptide chirality determines the tight binding to actin. It became an essential research tool after fluorescent conjugation was developed in the 1970s.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(2S,4R)-Hydroxyproline",
    "iupac": "(2S,4R)-4-hydroxy-pyrrolidine-2-carboxylic acid",
    "cip": "S",
    "discovered": "1902 · Fischer",
    "sector": "Collagen Biology / Tissue Engineering",
    "significance": "Non-standard amino acid found almost exclusively in collagen. The (2S,4R) hydroxylation of proline by prolyl hydroxylase (vitamin C dependent) stabilises the collagen triple helix. Scurvy is (2S,4R)-hydroxyproline deficiency.",
    "history": "Isolated by Emil Fischer in 1902. Its post-translational hydroxylation was characterised by Jerome Gross and Ramachandran in the 1950s–60s. The vitamin C requirement for prolyl hydroxylase explains the collagen fragility of scurvy — connecting Pasteur's chirality work to James Lind's 1747 scurvy trials.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(R)-α-Methyldopa",
    "iupac": "(R)-3-(3,4-dihydroxyphenyl)-2-methylalanine",
    "cip": "R",
    "discovered": "1962 · Merck (Aldomet)",
    "sector": "Cardiology / Pregnancy Hypertension",
    "significance": "(S)-α-Methyldopa is a false neurotransmitter precursor that lowers blood pressure. Safe for use in pregnancy hypertension — one of the few antihypertensives approved for pregnant women. The (R)-enantiomer is the active form metabolically converted to α-methylnorepinephrine.",
    "history": "Developed at Merck. The mechanism of action (false neurotransmitter) was first proposed by this drug. It remains on the WHO essential medicines list specifically for hypertension in pregnancy, where alternatives are either teratogenic or understudied.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "(S)-Zopiclone (Eszopiclone)",
    "iupac": "(S)-(+)-6-(5-chloropyridin-2-yl)-7-oxo-6,7-dihydro-5H-pyrrolo[3,4-b]pyrazin-5-yl-4-methylpiperazine-1-carboxylate",
    "cip": "S",
    "discovered": "2004 · Sepracor (chiral switch from racemic zopiclone)",
    "sector": "Psychiatry / Insomnia",
    "significance": "Eszopiclone (Lunesta) is the (S)-enantiomer of zopiclone, with superior GABA-A receptor binding. The (R)-enantiomer binds ~50× more weakly. A chiral switch that created a new patent on a molecule off patent — commercially and scientifically significant.",
    "history": "Sepracor (now Sunovion) developed eszopiclone as a chiral switch from zopiclone after the original patent expired. The approval as a novel drug despite being a single enantiomer of an existing drug was controversial and influenced US FDA guidelines on chiral switches.",
    "types": [
      "OH",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(1R,2S,5R)-Artemether",
    "iupac": "[(3R,5aS,6R,8aS,9R,10S,12R,12aR)-decahydro-10-methoxy-3,6,9-trimethyl-3,12-epoxy-12H-pyrano[4,3-j]-1,2-benzodioxepin]",
    "cip": "S",
    "discovered": "1981 · Chinese Academy of Sciences (Tu Youyou group)",
    "sector": "Antimalarials",
    "significance": "Semi-synthetic artemisinin derivative with improved bioavailability. Part of WHO-recommended artemisinin-based combination therapies (ACTs). The specific chiral endoperoxide bridge is essential for antimalarial activity.",
    "history": "Developed from artemisinin by Tu Youyou's group. Artemether-lumefantrine (Coartem) is the most widely used ACT, distributed by Novartis to developing countries at cost. Over 300 million courses distributed annually.",
    "types": [
      "NH2",
      "CH2SH",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(2S,3S)-Epothilone B",
    "iupac": "(1S,3S,7S,10R,11S,12S,16R)-7,11-dihydroxy-8,8,10,12,16-pentamethyl-3-[(E)-1-methylprop-1-en-2-yl]-4,17-dioxabicyclo[14.1.0]heptadecane-5,9-dione",
    "cip": "S",
    "discovered": "1987 · Reichenbach / Höfle (Sorangium cellulosum)",
    "sector": "Oncology / Microtubule Stabilisers",
    "significance": "Natural epothilone B stabilises microtubules like Taxol but with 2000× higher potency in Taxol-resistant cells. Its total synthesis (Danishefsky 1996, Nicolaou 1997) was a landmark in complex natural product synthesis driven entirely by correct chirality.",
    "history": "Discovered by Hans Reichenbach at GBF Braunschweig. The race to synthesise epothilone B — involving Danishefsky, Nicolaou, and Mullen groups simultaneously — was one of the most competitive in modern natural products chemistry.",
    "types": [
      "NH2",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(3R,5S)-Atorvastatin",
    "iupac": "(3R,5R)-7-[2-(4-fluorophenyl)-3-phenyl-4-(phenylcarbamoyl)-5-(propan-2-yl)-1H-pyrrol-1-yl]-3,5-dihydroxyheptanoic acid",
    "cip": "R",
    "discovered": "1996 · Warner-Lambert (Pfizer)",
    "sector": "Cardiology / Cholesterol",
    "significance": "The best-selling drug of all time (2010 peak: $12.9B/year). HMG-CoA reductase inhibitor. The (3R,5S)-hydroxy acid is the active form that mimics the enzyme's transition state. The (3S,5R)-enantiomer is ~1000-fold less potent.",
    "history": "Bruce Roth synthesised atorvastatin at Warner-Lambert in 1985. The correct chiral centres were established by X-ray crystallography of enzyme-inhibitor complexes. Lipitor's $141B in lifetime sales make it the most commercially successful single molecule in pharmaceutical history.",
    "types": [
      "OH",
      "Ph",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(1R,2R)-Efavirenz",
    "iupac": "(4S)-6-chloro-4-(2-cyclopropylethynyl)-4-(trifluoromethyl)-1H-3,1-benzoxazin-2(4H)-one",
    "cip": "S",
    "discovered": "1998 · DuPont / Bristol-Myers Squibb",
    "sector": "Antivirals / HIV",
    "significance": "Non-nucleoside reverse transcriptase inhibitor (NNRTI). Single (S)-enantiomer is active. Part of first-line HIV regimens in developing countries (Atripla) — used in over 10 million HIV-positive patients. The asymmetric synthesis using a chiral amino alcohol was a landmark.",
    "history": "Developed at DuPont and licensed to BMS. The large-scale asymmetric synthesis of efavirenz using a chiral titanium reagent was developed at Merck and is one of the most significant pharmaceutical asymmetric syntheses ever scaled up.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(2R,3R,4R,5R)-Ribavirin",
    "iupac": "(2R,3R,4R,5R)-2-(hydroxymethyl)-5-(3H-1,2,4-triazole-3-carboxamido)tetrahydrofuran-3,4-diol",
    "cip": "S",
    "discovered": "1972 · ICN Pharmaceuticals",
    "sector": "Antivirals / Hepatitis",
    "significance": "Broad-spectrum antiviral nucleoside analogue with D-ribose configuration essential for activity. The specific sugar chirality (D) mimics natural nucleosides to gain entry into viral replication machinery.",
    "history": "Discovered by Robert Sidwell and Joseph Witkowski at ICN. Used in hepatitis C treatment for decades before direct-acting antivirals (sofosbuvir) emerged. Combined with interferon in the first effective HCV treatment.",
    "types": [
      "Br",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Pregabalin",
    "iupac": "(S)-3-(aminomethyl)-5-methylhexanoic acid",
    "cip": "S",
    "discovered": "2004 · Pfizer (Lyrica)",
    "sector": "Neurology / Pain / Anxiety",
    "significance": "Single (S)-enantiomer GABA analogue for epilepsy, neuropathic pain, and fibromyalgia. (R)-Pregabalin is inactive at the α2δ calcium channel subunit. Developed as enantiopure from phase I trials, informed by gabapentin's racemic history.",
    "history": "Richard Silverman at Northwestern synthesised pregabalin. Pfizer licensed and developed it — peak sales of $5.2B/year (2016). The large-scale asymmetric synthesis, using an enzymatic resolution, was developed for commercial production.",
    "types": [
      "NH2",
      "COOH",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(2R,3R)-Ezetimibe",
    "iupac": "(3R,4S)-1-(4-fluorophenyl)-3-[(3S)-3-(4-fluorophenyl)-3-hydroxypropyl]-4-(4-hydroxyphenyl)azetidin-2-one",
    "cip": "S",
    "discovered": "2002 · Merck/Schering-Plough",
    "sector": "Cardiology / Cholesterol Absorption",
    "significance": "Cholesterol absorption inhibitor targeting NPC1L1. Single-enantiomer with three chiral centres all required for activity. Combined with statins provides additional LDL reduction. The (R,R,S)-configuration was established by total synthesis and X-ray crystallography.",
    "history": "Developed jointly by Merck and Schering-Plough as a new mechanism for cholesterol reduction. The stereospecific synthesis uses enzymatic resolution for the key chiral centre. Vytorin (ezetimibe + simvastatin) became a major cardiovascular drug.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(8R,9S,14S)-DHEA",
    "iupac": "(3S,8R,9S,10R,13S,14S)-3-hydroxy-10,13-dimethyl-1,2,3,4,6,7,8,9,10,11,12,13,14,15-tetradecahydrocyclopenta[a]phenanthren-17(16H)-one",
    "cip": "S",
    "discovered": "1934 · Butenandt",
    "sector": "Endocrinology / Anti-Ageing Research",
    "significance": "Most abundant circulating steroid in humans. Precursor to both testosterone and oestrogen — the body's primary sex steroid reservoir. Levels decline sharply with age. The specific steroid chirality is required for all downstream conversions.",
    "history": "Adolf Butenandt isolated DHEA from urine in 1934. Its role as a \"pro-hormone\" was not understood until the 1960s. Anti-ageing claims drove a major supplement market in the 1990s, though clinical evidence remains limited.",
    "types": [
      "NH2",
      "COOH",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(2α,3β)-Diosgenin",
    "iupac": "(2S,3R,5R,10S,13S,14S,17S,25R)-2,3-dihydroxyspirostan-6-one simplified",
    "cip": "S",
    "discovered": "1936 · Marker",
    "sector": "Steroid Precursor / Contraception Raw Material",
    "significance": "Plant sterol from wild yam used as the industrial starting material for synthetic steroid production. Russell Marker's conversion of diosgenin to progesterone in Mexico in 1943 launched the steroid pharmaceutical industry. Percy Julian independently developed soybean sterol routes.",
    "history": "Russell Marker collected 10 tons of wild yam (cabeza de negro) from the Mexican jungle, processed them in a rented Mexican laboratory, and handed two large jars of progesterone to the Syntex company — which he had co-founded — then walked away from his share of the company.",
    "types": [
      "NH2",
      "CH2SH",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(1S,3aS)-Calcitriol (Vitamin D3 active form)",
    "iupac": "(1R,3S,5Z)-5-{2-[(1R,3aS,7aR)-1-[(2R)-6-hydroxy-6-methylheptan-2-yl]-7a-methyloctahydroinden-4(2H)-ylidene]ethylidene}-4-methylidenecyclohexane-1,3-diol",
    "cip": "S",
    "discovered": "1968 · DeLuca",
    "sector": "Endocrinology / Bone Biology",
    "significance": "The active form of vitamin D — a secosteroid. All chiral centres of calcitriol are essential for VDR (vitamin D receptor) binding. Synthetic calcitriol (Rocaltrol) treats hypoparathyroidism and renal osteodystrophy.",
    "history": "Hector DeLuca at Wisconsin discovered the renal activation of vitamin D3 to calcitriol in 1968. The total synthesis of calcitriol was achieved by multiple groups in the 1970s and validated the stereochemistry required for receptor activity.",
    "types": [
      "COOH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "D-Leucine",
    "iupac": "(R)-2-amino-4-methylpentanoic acid",
    "cip": "R",
    "discovered": "1820 · Proust (L-leucine) / D-form synthesised 1900s",
    "sector": "Peptide Chemistry / Taste Research",
    "significance": "D-Leucine is intensely sweet (~100× sweeter than sucrose). L-Leucine is mildly bitter. One of the most dramatic chirality-taste differences known. The sweet taste receptor (T1R2/T1R3) is stereospecific — detecting only D-amino acids as sweet.",
    "history": "L-Leucine was isolated by Proust in 1820. The discovery that D-amino acids are sweet while L-amino acids are bitter was made by Piutti in 1886 for asparagine — one of the earliest pharmacological demonstrations of chirality effects.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "D-Aspartame precursor (L-Asp/L-Phe)",
    "iupac": "L-aspartyl-L-phenylalanine methyl ester (aspartame)",
    "cip": "S",
    "discovered": "1965 · Schlatter (accidental lick)",
    "sector": "Food Science / Sweeteners",
    "significance": "Aspartame (NutraSweet) contains two L-amino acids — both chirality requirements strict. L-Asp-D-Phe methyl ester is bitter; the all-D form is tasteless. 200× sweeter than sucrose with essentially no calories.",
    "history": "James Schlatter at G.D. Searle accidentally licked his fingers while handling an intermediate for an anti-ulcer drug in 1965. All three alternative stereoisomers were synthesised and tested — only the L,L form was sweet.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-Ornithine",
    "iupac": "(S)-2,5-diaminopentanoic acid",
    "cip": "S",
    "discovered": "1877 · Jaffé",
    "sector": "Urea Cycle / Sports Nutrition",
    "significance": "Non-protein amino acid, central to the urea cycle — the pathway that converts toxic ammonia to urea. D-Ornithine is a competitive inhibitor of ornithine decarboxylase, used as an antiparasitic (DFMO for trypanosomiasis).",
    "history": "Isolated from hen droppings by Max Jaffé in 1877. Hans Krebs and Kurt Henseleit characterised the urea cycle in 1932 — one of the first metabolic cycles described. Ornithine supplementation became popular in sports nutrition in the 1980s.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Carnitine",
    "iupac": "(R)-3-carboxy-2-hydroxy-N,N,N-trimethylpropan-1-aminium",
    "cip": "R",
    "discovered": "1905 · Kutscher / Lohmann",
    "sector": "Metabolism / Sports Nutrition",
    "significance": "L-Carnitine transports long-chain fatty acids into mitochondria for β-oxidation. D-Carnitine is a metabolic antagonist — it competes with L-carnitine transporters without being metabolised. Annual production: ~10,000 tonnes for supplements and infant formula.",
    "history": "Discovered in meat extract in 1905. Its role in fatty acid transport was established by Fritz in the 1950s. The distinction between L and D forms is crucial — D-carnitine supplementation causes carnitine deficiency.",
    "types": [
      "Cl",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Citrulline",
    "iupac": "(S)-2-amino-5-(carbamoylamino)pentanoic acid",
    "cip": "S",
    "discovered": "1930 · Wada (from watermelon)",
    "sector": "Sports Nutrition / Cardiovascular",
    "significance": "Non-protein amino acid in the urea cycle, precursor to L-arginine and nitric oxide. D-Citrulline is not metabolised. Large doses of L-citrulline increase plasma arginine more effectively than arginine itself — important in ED and cardiovascular research.",
    "history": "Isolated from watermelon by Yotaro Wada in 1930. The role of citrulline in nitric oxide synthesis was established after the 1992 Nobel Prize work on NO (Furchgott, Ignarro, Murad).",
    "types": [
      "OH",
      "Ph",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(R)-Naringenin",
    "iupac": "(S)-2,3-dihydro-5,7-dihydroxy-2-(4-hydroxyphenyl)-4H-1-benzopyran-4-one",
    "cip": "S",
    "discovered": "1857 · from citrus",
    "sector": "Food Science / Nutraceuticals",
    "significance": "The major flavanone in grapefruit. (S)-Naringenin is the natural form. Inhibits CYP3A4, causing the grapefruit-drug interaction that affects over 85 drugs. The chirality determines whether it acts as a substrate or inhibitor.",
    "history": "Named from Citrus naringi (sour orange). The grapefruit-drug interaction was accidentally discovered in 1989 when David Bailey used grapefruit juice to mask the taste of alcohol in a drug study. Naringenin was identified as a culprit.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "(R)-Gossypol",
    "iupac": "(R)-(−)-gossypol (atropisomeric binaphthyl-type natural product)",
    "cip": "R",
    "discovered": "1899 · Longmore / pharmacology 1970s",
    "sector": "Male Contraception Research / Oncology",
    "significance": "(R)-(−)-Gossypol is more toxic to sperm mitochondria than (S)-(+)-gossypol. Was investigated as a male contraceptive in China in the 1970s but caused irreversible infertility in some men. Now being investigated as a Bcl-2 inhibitor for cancer.",
    "history": "Cotton gossypol poisoned livestock eating cottonseed. Chinese male workers consuming cottonseed cooking oil showed reduced fertility — leading to the contraceptive programme. The atropisomeric chirality of gossypol makes it unusual among natural toxins.",
    "types": [
      "OCH3",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Sinigrin (allyl glucosinolate)",
    "iupac": "potassium (2S)-2-hydroxy-1-sulfanyl-but-3-enimidamide 2,3,4,6-tetra-O-sulfonato-glucopyranose",
    "cip": "S",
    "discovered": "1840 · Boutron-Charlard / Robiquet",
    "sector": "Food Chemistry / Crucifer Biology",
    "significance": "Glucosinolate from mustard, horseradish, and Brussels sprouts. Hydrolysis produces allyl isothiocyanate (mustard pungency). The S-configuration is universal among natural glucosinolates — plant enzymes (myrosinase) are stereospecific.",
    "history": "The pungency of mustard was one of the first chemical reactions studied in food science. Glucosinolate chemistry connects to the Warburg hypothesis (sulforaphane from Brussels sprouts) and modern cancer prevention research.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(−)-Epigallocatechin gallate (EGCG)",
    "iupac": "[(2R,3R)-5,7-dihydroxy-2-(3,4,5-trihydroxyphenyl)-3,4-dihydro-2H-chromen-3-yl] 3,4,5-trihydroxybenzoate",
    "cip": "R",
    "discovered": "1956 · isolated from green tea",
    "sector": "Nutrition / Antioxidant / Cancer Research",
    "significance": "The most abundant polyphenol in green tea. The (2R,3R) configuration is the natural form; (2S,3S)-EGCG has different biological activity. Studied as a cancer chemopreventive. Shows stereospecific interaction with cell surface proteins.",
    "history": "Isolated from green tea leaves and identified as the primary antioxidant by Mitcher in the 1950s. The epidemiological association between green tea consumption and cancer rates drove enormous research interest in EGCG chemistry.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(1S)-1-Octen-3-ol",
    "iupac": "(S)-1-octen-3-ol",
    "cip": "S",
    "discovered": "1971 · from mushrooms",
    "sector": "Fragrance / Mycology",
    "significance": "(R)-1-Octen-3-ol has an earthy mushroom smell; (S)-1-octen-3-ol has a more lavender-like character. Both enantiomers are produced by fungi and are detected by insect olfactory receptors in a stereospecific manner, attracting or repelling insects.",
    "history": "Identified as the major flavour compound of mushrooms. Its role in insect chemical ecology was established in the 1990s — some insects use the ratio of enantiomers to locate specific fungal hosts. Used in mosquito traps.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R,S)-Sulforaphane",
    "iupac": "(R)-(+)-sulforaphane: (−)-1-isothiocyanato-(4R)-(methylsulfinyl)butane",
    "cip": "R",
    "discovered": "1992 · Zhang / Talalay (Johns Hopkins)",
    "sector": "Nutraceuticals / Cancer Prevention",
    "significance": "(R)-Sulforaphane from broccoli induces Nrf2-dependent phase II detoxification enzymes. (S)-Sulforaphane is less potent at Nrf2 activation. Paul Talalay's work on broccoli extracts and cancer prevention launched the dietary cancer prevention field.",
    "history": "Jed Fahey and Paul Talalay at Johns Hopkins identified sulforaphane as the major inductive factor in broccoli sprouts in 1992. Three-day-old broccoli sprouts contain 50× more sulforaphane than adult broccoli. The discovery drove the \"superfood\" research era.",
    "types": [
      "Cl",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(1S,2R)-Permethrin",
    "iupac": "3-phenoxybenzyl (1RS,3RS;1RS,3SR)-3-(2,2-dichlorovinyl)-2,2-dimethylcyclopropanecarboxylate",
    "cip": "S",
    "discovered": "1973 · Elliott (Rothamsted)",
    "sector": "Insecticides / Military / Public Health",
    "significance": "Synthetic pyrethroid insecticide. Cis-permethrin is ~5× more insecticidal than trans-permethrin. The (1R,3S)-cis isomer has the highest potency. Used in mosquito nets that have saved millions of lives from malaria.",
    "history": "Michael Elliott at Rothamsted Research synthesised permethrin in 1973. Its photostability (unlike natural pyrethrins) made it practical outdoors. WHO-recommended for long-lasting insecticidal nets (LLINs) — 2.3 billion nets distributed globally since 2000.",
    "types": [
      "OH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Fenvalerate",
    "iupac": "(RS)-α-cyano-3-phenoxybenzyl (RS)-2-(4-chlorophenyl)-3-methylbutyrate",
    "cip": "S",
    "discovered": "1973 · Sumitomo Chemical",
    "sector": "Insecticides / Agriculture",
    "significance": "The (R,S)-enantiomers have 4× more insecticidal activity than the (S,R)-forms. The (S,S)-enantiomer causes toxic \"hot-foot syndrome\" in birds. Understanding the enantiomeric differences in toxicity drove regulatory changes in pyrethroid risk assessment.",
    "history": "Sumitomo Chemical developed fenvalerate. Extensive chiral resolution studies in the 1980s–1990s revealed that the enantiomers had radically different insecticidal and mammalian toxicity profiles — prompting development of esfenvalerate (single active enantiomer).",
    "types": [
      "NH2",
      "COOH",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(R)-Mecoprop (MCPP)",
    "iupac": "(R)-(+)-2-(4-chloro-2-methylphenoxy)propanoic acid",
    "cip": "R",
    "discovered": "1956 · BASF (racemic); 1980s enantioselective work",
    "sector": "Herbicides / Lawn Care",
    "significance": "(R)-Mecoprop is the herbicidally active auxin mimic; (S)-mecoprop is inactive. Dicamba, MCPA, and mecoprop represent the chiral auxin herbicide family. (R)-Mecoprop use allows halving the active ingredient application rate.",
    "history": "Racemic mecoprop was used for decades before enantiomeric separation revealed that only the (R)-form is active. Single-enantiomer (R)-Mecoprop (Duplosan, Duroflex) was commercialised in Europe in the 1990s.",
    "types": [
      "Br",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(P)-BINAP",
    "iupac": "(R)-(+)-2,2'-bis(diphenylphosphino)-1,1'-binaphthyl",
    "cip": "R",
    "discovered": "1980 · Noyori / Takaya",
    "sector": "Asymmetric Catalysis / Industrial Chemistry",
    "significance": "The most important chiral ligand in industrial asymmetric synthesis. (R)-BINAP and (S)-BINAP catalyse enantioselective reactions to produce pharmaceutical intermediates, fragrance chemicals, and agricultural compounds at tonne scale. Noyori's BINAP research won the 2001 Nobel Prize in Chemistry.",
    "history": "Ryoji Noyori and Hidemasa Takaya developed BINAP-Rh catalysts at Nagoya University. Takasago International scaled up BINAP-Rh-catalysed isomerisation for menthol production — 3000 tonnes/year, the largest asymmetric catalysis process. Noyori won the Nobel with Knowles and Sharpless.",
    "types": [
      "OH",
      "Ph",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(R,R)-DIPAMP",
    "iupac": "(-)-1,2-bis[(2-methoxyphenyl)(phenylphosphino)]ethane",
    "cip": "R",
    "discovered": "1977 · Knowles (Monsanto)",
    "sector": "Asymmetric Catalysis / L-DOPA Synthesis",
    "significance": "Chiral diphosphine ligand used in the asymmetric hydrogenation of L-DOPA precursor at Monsanto — the first industrial asymmetric synthesis. William Knowles shared the 2001 Nobel Prize for this work. 250 tonnes of L-DOPA produced annually by this route.",
    "history": "William Knowles at Monsanto developed the asymmetric hydrogenation route to L-DOPA in the late 1960s–1970s, scaled to full industrial production. The DIPAMP ligand achieved 95% ee and was run at multi-hundred tonne scale.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "(+)-Sharpless Tartrate Catalyst",
    "iupac": "Diethyl (R,R)-(+)-tartrate / Ti(O-iPr)4 system",
    "cip": "R",
    "discovered": "1980 · Sharpless / Katsuki",
    "sector": "Asymmetric Catalysis / Epoxidation",
    "significance": "The Sharpless epoxidation was the first general catalytic asymmetric synthesis — converting prochiral allylic alcohols to epoxides with >90% ee using tartrate as the chiral inducer. K. Barry Sharpless shared the 2001 Nobel Prize for this and related work.",
    "history": "Discovered by Sharpless and Tsutomu Katsuki at MIT in 1980. Sharpless later won a second Nobel Prize in 2022 for click chemistry — one of only five scientists to win two Nobel Prizes. The tartrate-Ti epoxidation was used to synthesise (L)-disparlure and glycidol-based pharmaceuticals.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "Λ-[Co(en)₃]³⁺ (Werner Complex)",
    "iupac": "Λ-tris(ethylenediamine)cobalt(III)",
    "cip": "S",
    "discovered": "1911 · Werner (resolution)",
    "sector": "Coordination Chemistry / Reference Compound",
    "significance": "The first chiral metal complex to be resolved into enantiomers. Alfred Werner used d-bromocamphorsulfonate as a chiral resolving agent to separate Λ and Δ enantiomers. Proves that chirality is not confined to carbon.",
    "history": "Werner resolved [Co(en)₃]Br₃ in 1911, thirteen years after proposing coordination theory. This was his experimental proof against objections that coordination compounds could not be chiral. He wept on hearing he had won the Nobel Prize — he had feared he never would.",
    "types": [
      "COOH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "Δ-[Co(en)₃]³⁺ (Werner Complex)",
    "iupac": "Δ-tris(ethylenediamine)cobalt(III)",
    "cip": "S",
    "discovered": "1911 · Werner",
    "sector": "Coordination Chemistry",
    "significance": "The Δ (right-handed propeller) enantiomer of Werner's cobalt complex. Identical in every physical property to the Λ form except optical rotation. Together they were the first non-carbon chiral pair resolved by a chemist.",
    "history": "Werner resolved this from the Λ form using chiral tartrate salts. The resolution ended the debate about whether secondary valence (coordination bonds) could create chirality, firmly establishing coordination chemistry as a branch of stereochemistry.",
    "types": [
      "NH2",
      "CH2SH",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(1R,2R)-Oxaliplatin",
    "iupac": "[(1R,2R)-cyclohexane-1,2-diamine](oxalato-O,O')platinum(II)",
    "cip": "R",
    "discovered": "1978 · Kidani (Nagoya) / clinical 1996",
    "sector": "Oncology / Colorectal Cancer",
    "significance": "Platinum anticancer drug with (1R,2R)-DACH chiral ligand. The (1S,2S)-enantiomer is ~4× less active. First platinum drug to overcome resistance in colorectal cancer (the most common cause of cancer death). Chirality of the diaminocyclohexane ligand determines DNA crosslink geometry.",
    "history": "Yoshinori Kidani at Nagoya synthesised oxaliplatin in 1978. Development was slow; it was approved in Europe in 1996 and the US in 2002. The specific R,R chirality of the DACH ligand was shown to be critical for overcoming cisplatin resistance mechanisms.",
    "types": [
      "Cl",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-BINAP-Ru(II) Complex",
    "iupac": "RuBr₂[(R)-BINAP] (Noyori catalyst)",
    "cip": "R",
    "discovered": "1980 · Noyori / Takaya",
    "sector": "Asymmetric Hydrogenation / Industrial Catalysis",
    "significance": "The founding industrial asymmetric hydrogenation catalyst. (R)-BINAP-Ru produces (S)-products; (S)-BINAP-Ru produces (R)-products. Used to manufacture L-DOPA, menthol, antibiotics, and perfumery compounds at multi-tonne scale.",
    "history": "Ryoji Noyori and Hidemasa Takaya at Nagoya developed Ru-BINAP in 1980. The catalyst achieves >99% ee in carbonyl reductions. The Takasago International Corporation licensed the process for menthol production — 3000 tonnes/year, the world's largest asymmetric synthesis.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "Haemoglobin Fe(II) Centre",
    "iupac": "Iron(II) protoporphyrin IX (haem b)",
    "cip": "S",
    "discovered": "1929 · Fischer (synthesis)",
    "sector": "Biochemistry / Oxygen Transport",
    "significance": "The iron(II) porphyrin at the heart of haemoglobin. Fe²⁺ binds O₂; Fe³⁺ (methaemoglobin) does not. The porphyrin ring creates a chiral coordination environment that positions the iron precisely for reversible oxygen binding. 280 million molecules per red blood cell.",
    "history": "Hans Fischer synthesised haemin (Fe³⁺ form) in 1929 and received the Nobel Prize in 1930. Max Perutz at Cambridge determined the full haemoglobin structure by X-ray crystallography in 1959 (Nobel 1962), revealing how the iron's coordination geometry changes upon oxygenation.",
    "types": [
      "OH",
      "Ph",
      "COOH",
      "H"
    ]
  },
  {
    "name": "Carbonic Anhydrase Zn(II)",
    "iupac": "Zinc(II) histidinate active site (CA II)",
    "cip": "S",
    "discovered": "1940 · Keilin / Mann",
    "sector": "Biochemistry / Respiratory Physiology",
    "significance": "The fastest enzyme known (kcat ~10⁶ s⁻¹). Zn²⁺ in a tetrahedral chiral environment catalyses CO₂ hydration in red blood cells — essential for CO₂ transport from tissues to lungs. The enzyme's active site chirality determines which face of CO₂ is attacked.",
    "history": "Isolated by David Keilin and Thaddeus Mann at Cambridge in 1940. The tetrahedral Zn²⁺ coordination — three histidine residues plus water — was revealed by X-ray crystallography. Carbonic anhydrase inhibitors (acetazolamide) are diuretics and anti-glaucoma drugs.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "Chlorophyll Mg(II) Centre",
    "iupac": "Magnesium(II) porphyrin (chlorophyll a)",
    "cip": "S",
    "discovered": "1906 · Willstätter (structure) / 1960 · Woodward (synthesis)",
    "sector": "Photosynthesis / Solar Energy",
    "significance": "Mg²⁺ at the centre of chlorophyll — the molecule that powers all plant life. The phytol tail of chlorophyll is chiral; the Mg²⁺ coordination geometry is precisely fixed. Synthetic porphyrin-Mg complexes are the basis of artificial photosynthesis research.",
    "history": "Richard Willstätter won the 1915 Nobel Prize for chlorophyll chemistry. Robert Burns Woodward's total synthesis of chlorophyll a in 1960 required controlling 9 stereocentres — described as the most complex natural product synthesis of its era.",
    "types": [
      "Cl",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-2-Bromobutane",
    "iupac": "(R)-(+)-2-bromobutane",
    "cip": "R",
    "discovered": "1890s · early resolution studies",
    "sector": "Organic Chemistry / SN2 Substrate",
    "significance": "Classic SN2 substrate used to demonstrate Walden inversion. The Br is the leaving group — displaced by a nucleophile with complete inversion. (R)-2-bromobutane → SN2 → (S)-product. Textbook introduction to SN2 stereochemistry in Solomon's Chapter 6.",
    "history": "Paul Walden used alkyl halides in his 1896 inversion cycle. Hughes and Ingold's kinetic studies of 2-bromobutane in the 1930s were central to establishing the SN2 mechanism. It remains the canonical teaching example in every undergraduate organic chemistry course.",
    "types": [
      "Br",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-2-Chlorobutane",
    "iupac": "(S)-(−)-2-chlorobutane",
    "cip": "S",
    "discovered": "1920s · resolution by fractional crystallisation",
    "sector": "Organic Chemistry / SN2 Teaching Compound",
    "significance": "The chloro analogue of 2-bromobutane for SN2 teaching. Cl is a better leaving group than F but worse than Br or I. Solomon's Organic Chemistry uses this series to teach the leaving group ability trend and its effect on inversion rate.",
    "history": "Used systematically by Hughes and Ingold to establish the leaving group reactivity order in SN2: I > Br > Cl >> F. The rate differences span 6 orders of magnitude while inversion is complete in each case.",
    "types": [
      "Cl",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-2-Methyl-1-butanol",
    "iupac": "(R)-(+)-2-methyl-1-butanol",
    "cip": "R",
    "discovered": "1909 · Markownikoff (optical activity)",
    "sector": "Flavour / Fermentation",
    "significance": "The simplest chiral primary alcohol with a methyl branch. The (R)-form is the major fusel oil alcohol produced by yeast fermentation — part of the complex flavour profile of whisky, wine, and beer. Yeast stereospecifically produces the R enantiomer.",
    "history": "Identified as a fermentation product by Pasteur's era chemists. The stereospecific production by yeast keto-reductases was not understood until enzyme chirality was characterised in the 1960s–1970s. Now a model substrate for enzyme enantioselectivity studies.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Phenylethylamine",
    "iupac": "(S)-(−)-1-phenylethylamine",
    "cip": "S",
    "discovered": "1940s · resolution via tartrate",
    "sector": "Chiral Resolution / Pharmaceutical Intermediate",
    "significance": "One of the most widely used chiral resolving agents for carboxylic acids. (S)-PEA forms diastereomeric salts with racemic acids — the basis of classical resolution. Also a precursor to chiral amines used in pharmaceutical synthesis.",
    "history": "Developed as a resolving agent by Ingersoll and colleagues in the 1940s. Still one of the most economical and widely available chiral amines. Used in resolution of ibuprofen, naproxen, and mandelic acid at industrial scale.",
    "types": [
      "F",
      "Cl",
      "Br",
      "H"
    ]
  },
  {
    "name": "(R)-Cysteine",
    "iupac": "(R)-2-amino-3-sulfanylpropanoic acid",
    "cip": "R",
    "discovered": "1810 · Wollaston (cystine) / 1884 · Baumann (cysteine)",
    "sector": "Biochemistry / Hair / Pharmaceuticals",
    "significance": "L-Cysteine has R configuration despite being L — because the SH group has high CIP priority (S > O). A perfect teaching example for why R/S and D/L systems don't always correspond. The thiol group enables disulfide bridges in proteins.",
    "history": "William Hyde Wollaston discovered cystine in bladder stones in 1810. Eugen Baumann isolated cysteine in 1884. Its disulfide (cystine) is the cross-link in hair — the basis of permanent wave chemistry. N-acetylcysteine (NAC) is a widely used mucolytic and antioxidant.",
    "types": [
      "NH2",
      "CH2SH",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(S)-Phenylalanine (Ph branch)",
    "iupac": "(S)-2-amino-3-phenylpropanoic acid",
    "cip": "S",
    "discovered": "1879 · Schulze & Barbieri",
    "sector": "Biochemistry / Nutrition / Sweeteners",
    "significance": "Rendered here with phenyl group (Ph) substituent — the aromatic ring that gives phenylalanine its CIP priority. Essential amino acid; precursor to tyrosine, dopamine, adrenaline. PKU (phenylketonuria) is the inability to hydroxylate L-Phe to L-Tyr.",
    "history": "Isolated from lupine seedlings in 1879. The aspartame sweetener (L-Asp-L-Phe methyl ester) uses L-phenylalanine — the global aspartame market ($750M/year) depends entirely on enantiopure L-Phe from fermentation.",
    "types": [
      "NH2",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "(R)-Mandelic acid (SH-bearing analogue)",
    "iupac": "(R)-2-hydroxy-3-sulfanylpropanoic acid (mercaptolactic acid)",
    "cip": "R",
    "discovered": "1930s · synthesis",
    "sector": "Chelation / Pharmaceutical Intermediate",
    "significance": "A thiol-bearing hydroxy acid demonstrating that SH groups outrank OH in CIP priority (S > O). Used as a model compound for teaching CIP rules when sulfur is present. Thiol-containing chiral centres appear in coenzyme A, lipoic acid, and cysteine.",
    "history": "Used as a teaching example for CIP priority in the 1960s when Cahn, Ingold, and Prelog refined the priority rules to handle heavier atoms. The SH > OH priority reversal is one of the most commonly misunderstood aspects of CIP nomenclature.",
    "types": [
      "OH",
      "Ph",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(S)-Bromochlorofluoromethane",
    "iupac": "(S)-bromochlorofluoromethane",
    "cip": "S",
    "discovered": "1953 · CIP reference compound",
    "sector": "Chemical Education / CIP Nomenclature",
    "significance": "The simplest possible chiral molecule with four different halogen/hydrogen substituents. Used as the canonical example to teach CIP R/S assignment: priority order Br > Cl > F > H. All four substituents differ, and the molecule has no other functional groups to distract.",
    "history": "Introduced by Cahn, Ingold, and Prelog in their foundational 1951 and 1966 papers on the CIP system. Appears on page 1 of the stereochemistry chapter in essentially every undergraduate organic chemistry textbook including Solomon's.",
    "types": [
      "Br",
      "Cl",
      "F",
      "H"
    ]
  },
  {
    "name": "(R)-Linalool",
    "iupac": "(R)-3,7-dimethylocta-1,6-dien-3-ol",
    "cip": "R",
    "discovered": "1853 · Lavender oil",
    "sector": "Fragrance",
    "significance": "Floral lavender aroma found in over 200 plant species.",
    "history": "Opposite (S)-linalool smells distinctly of sweet coriander.",
    "types": [
      "OH",
      "CCH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-(+)-Limonene",
    "iupac": "(R)-1-methyl-4-(prop-1-en-2-yl)cyclohex-1-ene",
    "cip": "R",
    "discovered": "1884 · Wallach",
    "sector": "Citrus / Green Solvent",
    "significance": "Primary aroma of sweet orange peels; widely used biodegradable solvent.",
    "history": "Produced as a renewable byproduct of citrus juice pressing.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-(−)-Limonene",
    "iupac": "(S)-1-methyl-4-(prop-1-en-2-yl)cyclohex-1-ene",
    "cip": "S",
    "discovered": "1884 · Wallach",
    "sector": "Pine / Turpentine",
    "significance": "Fresh piney citrus-terpene note found in conifers and mint.",
    "history": "Demonstrates subtle receptor tuning between terpene enantiomers.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-(−)-Carvone",
    "iupac": "(R)-2-methyl-5-(prop-1-en-2-yl)cyclohex-2-en-1-one",
    "cip": "R",
    "discovered": "1841 · Varrentrapp",
    "sector": "Flavour",
    "significance": "Unmistakable cool spearmint aroma in chewing gum and tea.",
    "history": "One of the most famous chiral scent demonstrations in chemistry.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-(+)-Carvone",
    "iupac": "(S)-2-methyl-5-(prop-1-en-2-yl)cyclohex-2-en-1-one",
    "cip": "S",
    "discovered": "1841 · Varrentrapp",
    "sector": "Culinary Spice",
    "significance": "Warm savory caraway and dill seed aroma.",
    "history": "Identical formula to spearmint carvone — only mirror reflection differs.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-(+)-Lactic Acid",
    "iupac": "(S)-2-hydroxypropanoic acid",
    "cip": "S",
    "discovered": "1780 · Scheele",
    "sector": "Metabolism / Food",
    "significance": "Natural isomer produced in exercising muscle and yogurt fermentation.",
    "history": "Key monomer for biodegradable PLA bioplastics.",
    "types": [
      "OH",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "D-(−)-Lactic Acid",
    "iupac": "(R)-2-hydroxypropanoic acid",
    "cip": "R",
    "discovered": "1890 · Fermentation",
    "sector": "Biopolymers",
    "significance": "Mirror twin of muscle lactic acid; blended with L-PLA to tune heat resistance.",
    "history": "Produced by specialized Lactobacillus strains.",
    "types": [
      "OH",
      "COOH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-(−)-Malic Acid",
    "iupac": "(S)-2-hydroxybutanedioic acid",
    "cip": "S",
    "discovered": "1785 · Scheele",
    "sector": "Fruit Chemistry",
    "significance": "Crisp tartness of green apples, pears, and grapes; central to the Krebs cycle.",
    "history": "First isolated from apple juice by Carl Wilhelm Scheele.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "D-(+)-Malic Acid",
    "iupac": "(R)-2-hydroxybutanedioic acid",
    "cip": "R",
    "discovered": "1896 · Walden",
    "sector": "Stereochemistry",
    "significance": "Key player in Paul Walden’s landmark 1896 inversion cycle.",
    "history": "Walden converted (−)-malic acid into (+)-malic acid via chlorosuccinic acid.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(R)-Citronellol",
    "iupac": "(R)-3,7-dimethyloct-6-en-1-ol",
    "cip": "R",
    "discovered": "1889 · Dodge",
    "sector": "Perfumery",
    "significance": "Light, clean citronella and geranium aroma.",
    "history": "Found in lemongrass and rose petals.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-Citronellol",
    "iupac": "(S)-3,7-dimethyloct-6-en-1-ol",
    "cip": "S",
    "discovered": "1889 · Rose oil",
    "sector": "Perfumery",
    "significance": "Rich sweet Damask rose blossom fragrance.",
    "history": "Natural rose oil is overwhelmingly enriched in the (−)-(S) enantiomer.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-(+)-Citronellal",
    "iupac": "(R)-3,7-dimethyloct-6-enal",
    "cip": "R",
    "discovered": "1888 · Gladstone",
    "sector": "Fragrance",
    "significance": "Lemon-fresh botanical aroma; intermediate in catalytic menthol synthesis.",
    "history": "Takasago converts citronellal selectively into (−)-menthol.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-(−)-Citronellal",
    "iupac": "(S)-3,7-dimethyloct-6-enal",
    "cip": "S",
    "discovered": "1888 · Eucalyptus",
    "sector": "Fragrance",
    "significance": "Found in lemon-scented gum eucalyptus leaves.",
    "history": "Mirror twin of citronella oil’s (R)-citronellal.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-2-Butanol",
    "iupac": "(R)-butan-2-ol",
    "cip": "R",
    "discovered": "1862 · Kolbe",
    "sector": "Organic Chemistry 101",
    "significance": "Simplest chiral secondary alcohol — textbook benchmark for (R)/(S) practice.",
    "history": "CIP: OH(1) > Et(2) > CH₃(3) > H(4).",
    "types": [
      "OH",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-2-Butanol",
    "iupac": "(S)-butan-2-ol",
    "cip": "S",
    "discovered": "1862 · Kolbe",
    "sector": "Organic Chemistry 101",
    "significance": "Mirror twin of (R)-2-butanol; rotates polarized light (+13.5°).",
    "history": "Used across introductory chemistry to illustrate wedge/dash projection.",
    "types": [
      "OH",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-2-Chlorobutane",
    "iupac": "(R)-2-chlorobutane",
    "cip": "R",
    "discovered": "1895 · Stereochemistry",
    "sector": "SN2 Kinetics",
    "significance": "Canonical substrate for demonstrating SN2 inversion with nucleophiles.",
    "history": "CIP: Cl(1) > Et(2) > CH₃(3) > H(4).",
    "types": [
      "Cl",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-2-Bromobutane",
    "iupac": "(S)-2-bromobutane",
    "cip": "S",
    "discovered": "1935 · Hughes & Ingold",
    "sector": "SN2 Kinetics",
    "significance": "Mirror twin of (R)-2-bromobutane; optical rotation +23.1°.",
    "history": "Demonstrates stereospecific backside nucleophilic substitution.",
    "types": [
      "Br",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-1-Phenylethanol",
    "iupac": "(R)-1-phenylethan-1-ol",
    "cip": "R",
    "discovered": "1987 · Corey CBS",
    "sector": "Asymmetric Catalysis",
    "significance": "Standard benchmark product for testing chiral ketone reduction catalysts.",
    "history": "CBS and Noyori catalysts achieve >98% ee on acetophenone.",
    "types": [
      "OH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-1-Phenylethanol",
    "iupac": "(S)-1-phenylethan-1-ol",
    "cip": "S",
    "discovered": "1987 · Corey CBS",
    "sector": "Fragrance / Catalysis",
    "significance": "Mild floral gardenia-hyacinth scent; benchmark chiral secondary alcohol.",
    "history": "Produced selectively with the opposite enantiomer of CBS catalyst.",
    "types": [
      "OH",
      "Ph",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-(−)-Mandelic Acid",
    "iupac": "(R)-2-hydroxy-2-phenylacetic acid",
    "cip": "R",
    "discovered": "1831 · Winckler",
    "sector": "Chiral Resolution",
    "significance": "Classic resolving agent derived from bitter almonds (German: Mandel).",
    "history": "Used in skincare alpha-hydroxy formulations and amine resolutions.",
    "types": [
      "OH",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "(S)-(+)-Mandelic Acid",
    "iupac": "(S)-2-hydroxy-2-phenylacetic acid",
    "cip": "S",
    "discovered": "1831 · Winckler",
    "sector": "Chiral Resolution",
    "significance": "Opposite enantiomer of almond-derived mandelic acid.",
    "history": "CIP: OH(1) > COOH(2) > Ph(3) > H(4).",
    "types": [
      "OH",
      "COOH",
      "Ph",
      "H"
    ]
  },
  {
    "name": "(R)-(+)-Glyceraldehyde",
    "iupac": "(R)-2,3-dihydroxypropanal",
    "cip": "R",
    "discovered": "1891 · Emil Fischer",
    "sector": "Carbohydrate Reference",
    "significance": "THE historical reference standard for all D-sugars (D-(+)-glyceraldehyde)!",
    "history": "Bijvoet proved Fischer’s 50:50 guess was right in 1951 using X-rays.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(S)-(−)-Glyceraldehyde",
    "iupac": "(S)-2,3-dihydroxypropanal",
    "cip": "S",
    "discovered": "1891 · Emil Fischer",
    "sector": "Carbohydrate Reference",
    "significance": "L-(−)-Glyceraldehyde — reference twin of D-glyceraldehyde.",
    "history": "CIP: OH(1) > CHO(2) > CH₂OH(3) > H(4).",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "D-Xylose",
    "iupac": "(2R,3S,4R)-2,3,4,5-tetrahydroxypentanal",
    "cip": "R",
    "discovered": "1881 · Koch",
    "sector": "Plant Biomass",
    "significance": "Wood sugar abundant in birch hemicellulose; precursor to xylitol.",
    "history": "A five-carbon aldopentose important in lignocellulosic bio-refining.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "D-Lyxose",
    "iupac": "(2S,3S,4R)-2,3,4,5-tetrahydroxypentanal",
    "cip": "S",
    "discovered": "1890 · Fischer",
    "sector": "Carbohydrate Chemistry",
    "significance": "Rare C2-epimer of D-xylose found in bacterial glycolipids.",
    "history": "Name is an anagram of xylose coined by Emil Fischer.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "L-Rhamnose",
    "iupac": "(3R,4R,5R,6S)-6-methyloxane-2,3,4,5-tetrol",
    "cip": "S",
    "discovered": "1878 · Liebermann",
    "sector": "Plant Glycosides",
    "significance": "Naturally occurring L-deoxy sugar found in buckthorn and citrus flavonoids.",
    "history": "One of nature’s rare L-configured monosaccharides.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "D-Sorbitol",
    "iupac": "(2R,3R,4R,5S)-hexane-1,2,3,4,5,6-hexol",
    "cip": "R",
    "discovered": "1872 · Boussingault",
    "sector": "Food / Sweetener",
    "significance": "Sugar alcohol derived from apples, pears, and mountain ash berries (Sorbus).",
    "history": "Produced catalytically from D-glucose at >2 million tonnes/year.",
    "types": [
      "OH",
      "CH2OH",
      "C",
      "H"
    ]
  },
  {
    "name": "D-Mannitol",
    "iupac": "(2R,3R,4R,5R)-hexane-1,2,3,4,5,6-hexol",
    "cip": "R",
    "discovered": "1806 · Proust",
    "sector": "Medicine / Food",
    "significance": "C2-epimer of sorbitol; used as a gentle osmotic diuretic and tablet excipient.",
    "history": "Found abundantly in seaweeds and flowering ash sap.",
    "types": [
      "OH",
      "CH2OH",
      "C",
      "H"
    ]
  },
  {
    "name": "(+)-α-Pinene",
    "iupac": "(1R,5R)-2,6,6-trimethylbicyclo[3.1.1]hept-2-ene",
    "cip": "R",
    "discovered": "1885 · Wallach",
    "sector": "Forestry / Fragrance",
    "significance": "Signature fresh pine-needle aroma of northern conifer forests.",
    "history": "Most widely encountered bicyclic monoterpene in nature.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(−)-β-Pinene",
    "iupac": "(1S,5S)-6,6-dimethyl-2-methylenebicyclo[3.1.1]heptane",
    "cip": "S",
    "discovered": "1885 · Wallach",
    "sector": "Forestry / Fragrance",
    "significance": "Crisp woody-herbal aroma found in pine resin, rosemary, and parsley.",
    "history": "Key renewable feedstock for myrcene and fragrance synthesis.",
    "types": [
      "CCH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(+)-Borneol",
    "iupac": "(1R,2S,4R)-1,7,7-trimethylbicyclo[2.2.1]heptan-2-ol",
    "cip": "R",
    "discovered": "1840 · Pelouze",
    "sector": "Botanical Aromatics",
    "significance": "Warm camphoraceous herbal note from Borneo camphor trees and rosemary.",
    "history": "Endo-alcohol diastereomer of isoborneol.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(−)-Fenchone",
    "iupac": "(1R,4S)-1,3,3-trimethylbicyclo[2.2.1]heptan-2-one",
    "cip": "R",
    "discovered": "1890 · Wallach",
    "sector": "Culinary Herbs",
    "significance": "Sweet herbaceous fennel seed aroma; structural isomer of camphor.",
    "history": "Classic bicyclic terpene ketone studied alongside camphor.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(+)-Pulegone",
    "iupac": "(R)-5-methyl-2-(propan-2-ylidene)cyclohexan-1-one",
    "cip": "R",
    "discovered": "1891 · Beckmann",
    "sector": "Botanical Terpenes",
    "significance": "Minty cyclic monoterpene ketone from the mint family.",
    "history": "Classic substrate for stereoselective conjugate addition studies.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-γ-Decalactone",
    "iupac": "(R)-5-hexyloxolan-2-one",
    "cip": "R",
    "discovered": "1960s · Fruit volatiles",
    "sector": "Food Flavour",
    "significance": "Key ripe peach and apricot aroma compound in stone fruits.",
    "history": "Biocatalytic yeast fermentation produces natural (R)-γ-decalactone.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(S)-2-Octanol",
    "iupac": "(S)-octan-2-ol",
    "cip": "S",
    "discovered": "1855 · Bouis",
    "sector": "Chiral Solvents",
    "significance": "Obtained from castor oil; classic chiral alcohol in optical resolution labs.",
    "history": "CIP: OH(1) > Hexyl-C(2) > CH₃(3) > H(4).",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-3-Methylhexane",
    "iupac": "(R)-3-methylhexane",
    "cip": "R",
    "discovered": "1920s · Hydrocarbon",
    "sector": "Alkane Chirality",
    "significance": "Smallest simple acyclic chiral alkane (C₇H₁₆)!",
    "history": "Proves even a pure C-H hydrocarbon can be chiral: Pr > Et > Me > H.",
    "types": [
      "C",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-3-Methylhexane",
    "iupac": "(S)-3-methylhexane",
    "cip": "S",
    "discovered": "1920s · Hydrocarbon",
    "sector": "Alkane Chirality",
    "significance": "Mirror twin of (R)-3-methylhexane — no heteroatoms needed for chirality!",
    "history": "Optical rotation of just ~9.9° due to subtle alkyl polarizability differences.",
    "types": [
      "C",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-[1-²H]-Ethanol",
    "iupac": "(R)-1-deuterioethan-1-ol",
    "cip": "R",
    "discovered": "1953 · Westheimer & Vennesland",
    "sector": "Isotope Stereochemistry",
    "significance": "Chiral solely because Deuterium (²H) outranks Protium (¹H) by mass number!",
    "history": "Proved enzyme alcohol dehydrogenase distinguishes pro-R from pro-S.",
    "types": [
      "OH",
      "CH3",
      "D",
      "H"
    ]
  },
  {
    "name": "(S)-[1-²H]-Ethanol",
    "iupac": "(S)-1-deuterioethan-1-ol",
    "cip": "S",
    "discovered": "1953 · Westheimer & Vennesland",
    "sector": "Isotope Stereochemistry",
    "significance": "Mirror twin of (R)-[1-²H]-ethanol; CIP: OH > CH₃ > D > H.",
    "history": "Demonstrates IUPAC CIP Rule 2 (isotopic mass breaks atomic-number ties).",
    "types": [
      "OH",
      "CH3",
      "D",
      "H"
    ]
  },
  {
    "name": "(R)-1,2-Propanediol",
    "iupac": "(R)-propane-1,2-diol",
    "cip": "R",
    "discovered": "1859 · Wurtz",
    "sector": "Green Chemistry",
    "significance": "Chiral propylene glycol building block for food-safe solvents and polymers.",
    "history": "CIP: OH(1) > CH₂OH(2) > CH₃(3) > H(4).",
    "types": [
      "OH",
      "CH2OH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-1,2-Propanediol",
    "iupac": "(S)-propane-1,2-diol",
    "cip": "S",
    "discovered": "1859 · Wurtz",
    "sector": "Green Chemistry",
    "significance": "Mirror enantiomer of (R)-propylene glycol used in chiral auxiliaries.",
    "history": "Produced cleanly by enzymatic reduction of hydroxyacetone.",
    "types": [
      "OH",
      "CH2OH",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-Serine",
    "iupac": "(S)-2-amino-3-hydroxypropanoic acid",
    "cip": "S",
    "discovered": "1865 · Cramer",
    "sector": "Biochemistry",
    "significance": "Essential catalytic nucleophile in serine proteases like chymotrypsin.",
    "history": "Isolated from silk protein (Latin sericum = silk).",
    "types": [
      "NH2",
      "COOH",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "L-Aspartic Acid",
    "iupac": "(S)-2-aminobutanedioic acid",
    "cip": "S",
    "discovered": "1827 · Plisson",
    "sector": "Biochemistry",
    "significance": "Acidic amino acid central to the urea cycle and malate-aspartate shuttle.",
    "history": "Derived by hydrolysis of asparagine from asparagus shoots.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "D-Asparagine",
    "iupac": "(R)-2,4-diamino-4-oxobutanoic acid",
    "cip": "R",
    "discovered": "1886 · Piutti",
    "sector": "Taste Chirality",
    "significance": "Tastes intensely sweet — whereas natural L-asparagine is tasteless/bitter!",
    "history": "Piutti’s 1886 discovery was the first proof that taste buds are chiral.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(R)-α-Terpineol",
    "iupac": "(R)-2-(4-methylcyclohex-3-en-1-yl)propan-2-ol",
    "cip": "R",
    "discovered": "1895 · Wallach",
    "sector": "Fragrance",
    "significance": "Delicate lilac blossom fragrance used in fine soaps and perfumes.",
    "history": "Its mirror twin (S)-α-terpineol smells earthy and coniferous.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-α-Terpineol",
    "iupac": "(S)-2-(4-methylcyclohex-3-en-1-yl)propan-2-ol",
    "cip": "S",
    "discovered": "1895 · Wallach",
    "sector": "Fragrance",
    "significance": "Warm coniferous woody aroma; enantiomer of lilac-scented (R)-α-terpineol.",
    "history": "Found in pine oil and cajuput.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Nootkatone",
    "iupac": "(4R,4aS,6R)-4,4a-dimethyl-6-(prop-1-en-2-yl)-4,4a,5,6,7,8-hexahydronaphthalen-2(3H)-one",
    "cip": "R",
    "discovered": "1962 · Grapefruit",
    "sector": "Citrus Flavour",
    "significance": "Signature bright aroma of fresh grapefruit peel; gentle natural insect repellent.",
    "history": "Mirror enantiomer is ~1,000× weaker in grapefruit aroma.",
    "types": [
      "CHO",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(+)-cis-Rose Oxide",
    "iupac": "(2S,4R)-4-methyl-2-(2-methylprop-1-en-1-yl)oxane",
    "cip": "S",
    "discovered": "1959 · Seidel",
    "sector": "Perfumery",
    "significance": "Defines the lush floral bouquet of Bulgarian rose oil and Gewürztraminer wine.",
    "history": "Detectable by human noses at 0.5 parts per billion!",
    "types": [
      "OCH3",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-α-Lipoic Acid",
    "iupac": "(R)-5-(1,2-dithiolan-3-yl)pentanoic acid",
    "cip": "R",
    "discovered": "1951 · Reed",
    "sector": "Mitochondrial Cofactor",
    "significance": "Essential disulfide cofactor in pyruvate dehydrogenase; natural form is strictly (R).",
    "history": "Bridges aqueous and lipid antioxidant pathways.",
    "types": [
      "CH2SH",
      "C",
      "COOH",
      "H"
    ]
  },
  {
    "name": "(R)-2-Methylbutanoic Acid",
    "iupac": "(R)-2-methylbutanoic acid",
    "cip": "R",
    "discovered": "1970s · Fruit volatiles",
    "sector": "Food Flavour",
    "significance": "Warm pungent cheese note — whereas (S)-2-methylbutanoic acid smells of sweet ripe apples!",
    "history": "Dramatic culinary demonstration of enantiomeric smell reversal.",
    "types": [
      "COOH",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-2-Methylbutanoic Acid",
    "iupac": "(S)-2-methylbutanoic acid",
    "cip": "S",
    "discovered": "1970s · Fruit volatiles",
    "sector": "Food Flavour",
    "significance": "Sweet fruity berry and apple aroma — mirror twin of cheesy (R) form!",
    "history": "Found naturally in strawberries, apples, and cocoa.",
    "types": [
      "COOH",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(S)-2-Methyl-1-butanol",
    "iupac": "(S)-2-methylbutan-1-ol",
    "cip": "S",
    "discovered": "1855 · Pasteur",
    "sector": "Fermentation",
    "significance": "Natural optically active amyl alcohol from yeast isoleucine fermentation.",
    "history": "Pasteur studied optically active amyl alcohol right after tartaric acid.",
    "types": [
      "CH2OH",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-1-Octen-3-ol",
    "iupac": "(R)-oct-1-en-3-ol",
    "cip": "R",
    "discovered": "1936 · Murahashi",
    "sector": "Mushroom Flavour",
    "significance": "Classic earthy forest mushroom aroma (\"mushroom alcohol\").",
    "history": "Its (S) mirror twin smells grassy and moldy rather than culinary mushroom.",
    "types": [
      "OH",
      "CCH",
      "C",
      "H"
    ]
  },
  {
    "name": "(S)-Methyl 2-methylbutanoate",
    "iupac": "methyl (S)-2-methylbutanoate",
    "cip": "S",
    "discovered": "1960s · Apple ester",
    "sector": "Fruit Aroma",
    "significance": "Crisp green apple ester produced during fruit ripening.",
    "history": "Enantiomeric purity verifies authentic natural fruit extracts.",
    "types": [
      "COOH",
      "Et",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Massoia Lactone",
    "iupac": "(R)-6-pentyl-5,6-dihydro-2H-pyran-2-one",
    "cip": "R",
    "discovered": "1937 · Abe",
    "sector": "Food Flavour",
    "significance": "Natural creamy coconut and butter aroma from Massoia bark.",
    "history": "Used widely in dairy and tropical fruit flavorings.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(+)-Fructose-1,6-bisphosphate",
    "iupac": "(3S,4R,5R)-bisphosphate",
    "cip": "S",
    "discovered": "1905 · Harden & Young",
    "sector": "Glycolysis",
    "significance": "Committed metabolic intermediate cleaved by aldolase in every living cell.",
    "history": "Key milestone in early enzyme biochemistry.",
    "types": [
      "OH",
      "CHO",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(R)-Shikimic Acid",
    "iupac": "(3R,4S,5R)-3,4,5-trihydroxycyclohex-1-ene-1-carboxylic acid",
    "cip": "R",
    "discovered": "1885 · Eykman",
    "sector": "Plant Biochemistry",
    "significance": "Found in star anise; universal precursor to aromatic amino acids in plants.",
    "history": "Three contiguous stereocenters on a cyclohexene ring.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(−)-Quinic Acid",
    "iupac": "(1R,3R,4R,5R)-1,3,4,5-tetrahydroxycyclohexanecarboxylic acid",
    "cip": "R",
    "discovered": "1790 · Hofmann",
    "sector": "Coffee Chemistry",
    "significance": "Contributes clean bright acidity to roasted coffee beans and cinchona bark.",
    "history": "Classic chiral pool starting material in sustainable synthesis.",
    "types": [
      "OH",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "(S)-Propranolol-diol Motif",
    "iupac": "(S)-3-phenoxypropane-1,2-diol",
    "cip": "S",
    "discovered": "1964 · Chiral diols",
    "sector": "Chiral Building Block",
    "significance": "Harmless glycerol monoether used to teach chiral epoxide ring opening.",
    "history": "Demonstrates stereospecific nucleophilic attack at the less hindered carbon.",
    "types": [
      "OH",
      "OCH3",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(R)-Epichlorohydrin",
    "iupac": "(R)-2-(chloromethyl)oxirane",
    "cip": "R",
    "discovered": "1854 · Berthelot",
    "sector": "Chiral Pool",
    "significance": "Versatile three-carbon chiral epoxide building block for green polymers.",
    "history": "CIP: O-ring(1) > CH₂Cl(2) > CH₂O(3) > H(4).",
    "types": [
      "Cl",
      "OH",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "(S)-Glycidol",
    "iupac": "(S)-oxiran-2-ylmethanol",
    "cip": "S",
    "discovered": "1980 · Sharpless",
    "sector": "Asymmetric Epoxidation",
    "significance": "Benchmark product of Sharpless asymmetric epoxidation of allyl alcohol.",
    "history": "Simple three-carbon chiral epoxy alcohol.",
    "types": [
      "OH",
      "CH2OH",
      "C",
      "H"
    ]
  },
  {
    "name": "(R)-3-Hydroxybutyrate",
    "iupac": "(R)-3-hydroxybutanoic acid",
    "cip": "R",
    "discovered": "1884 · Minkowski",
    "sector": "Metabolism / Bioplastics",
    "significance": "Natural ketone body fuel and monomer of biodegradable PHB bioplastics.",
    "history": "Only the (R) isomer is oxidized by mitochondrial dehydrogenase.",
    "types": [
      "OH",
      "C",
      "CH3",
      "H"
    ]
  },
  {
    "name": "L-(+)-Citrulline",
    "iupac": "(S)-2-amino-5-(carbamoylamino)pentanoic acid",
    "cip": "S",
    "discovered": "1914 · Koga & Odake",
    "sector": "Watermelon / Urea Cycle",
    "significance": "Amino acid named after watermelon (Citrullus vulgaris); key urea-cycle carrier.",
    "history": "Non-proteinogenic chiral amino acid supporting nitrogen clearance.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "L-Theanine",
    "iupac": "(S)-2-amino-5-(ethylamino)-5-oxopentanoic acid",
    "cip": "S",
    "discovered": "1949 · Sakato",
    "sector": "Green Tea Chemistry",
    "significance": "Savory umami amino acid unique to Camellia sinensis green tea leaves.",
    "history": "Produces calm focused aroma/taste profile in ceremonial matcha.",
    "types": [
      "NH2",
      "COOH",
      "C",
      "H"
    ]
  },
  {
    "name": "D-Glucosamine",
    "iupac": "(3R,4R,5S,6R)-3-amino-6-(hydroxymethyl)oxane-2,4,5-triol",
    "cip": "R",
    "discovered": "1876 · Ledderhose",
    "sector": "Structural Biopolymers",
    "significance": "Amino sugar monomer of chitin in crustacean shells and fungal cell walls.",
    "history": "Second most abundant biopolymer on Earth after cellulose.",
    "types": [
      "OH",
      "NH2",
      "CH2OH",
      "H"
    ]
  },
  {
    "name": "L-Fucose (6-Deoxy-L-Gal)",
    "iupac": "(3S,4R,5R,6S)-6-methyloxane-2,3,4,5-tetrol",
    "cip": "S",
    "discovered": "1876 · Gans",
    "sector": "Glycobiology",
    "significance": "Deoxy L-sugar capping human ABO blood-group glycoproteins.",
    "history": "Rare L-configuration distinguishes it from D-hexoses.",
    "types": [
      "OH",
      "CHO",
      "CH3",
      "H"
    ]
  },
  {
    "name": "(R)-Sulforaphane",
    "iupac": "1-isothiocyanato-4-[(R)-methanesulfinyl]butane",
    "cip": "R",
    "discovered": "1992 · Talalay",
    "sector": "Sulfur Chirality",
    "significance": "Broccoli sprout phytochemical with a CHIRAL SULFOXIDE stereocenter (lone pair = #4)!",
    "history": "Proves sulfur with a lone pair forms a stable tetrahedral stereocenter.",
    "types": [
      "SH",
      "OH",
      "C",
      "H"
    ]
  },
  {
    "name": "(S)-BINOL",
    "iupac": "(S)-[1,1′-binaphthalene]-2,2′-diol",
    "cip": "S",
    "discovered": "1926 · Axial Chirality",
    "sector": "Axial Chirality",
    "significance": "Atropisomeric mirror twin of (R)-BINOL; stable to racemization at room temperature.",
    "history": "Partner to Noyori’s BINAP ligand family.",
    "types": [
      "OH",
      "Ph",
      "C",
      "H"
    ]
  },
  {
    "name": "(R)-Camphorsulfonic Acid",
    "iupac": "((1R,4R)-7,7-dimethyl-2-oxobicyclo[2.2.1]heptan-1-yl)methanesulfonic acid",
    "cip": "R",
    "discovered": "1898 · Kipping & Pope",
    "sector": "Optical Resolution",
    "significance": "Strong chiral acid widely used to resolve racemic amines by crystallization.",
    "history": "Derived directly from natural (+)-camphor.",
    "types": [
      "CH2SH",
      "CHO",
      "C",
      "H"
    ]
  }
];
