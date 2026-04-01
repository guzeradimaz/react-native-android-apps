import { Chapter } from '../types';

export const chemistryChapters: Chapter[] = [
  // ─── Chapter 1: Atomic Structure ────────────────────────────────
  {
    id: 'chem_ch1',
    subject: 'chemistry',
    number: 1,
    title: 'Atomic Structure',
    description:
      'Explore the building blocks of matter — atoms, elements, and how electrons are arranged.',
    topics: [
      {
        id: 'chem_ch1_t1',
        title: 'Atoms & Elements',
        readTimeMin: 3,
        theory:
          'An atom is the smallest unit of an element that retains the chemical properties of that element. Atoms consist of three subatomic particles: protons (positive charge, in the nucleus), neutrons (no charge, in the nucleus), and electrons (negative charge, orbiting the nucleus). The atomic number (Z) is the number of protons, which defines the element.\n\nThe mass number (A) is the total number of protons and neutrons. Isotopes are atoms of the same element with different numbers of neutrons — for example, carbon-12 and carbon-14 both have 6 protons, but carbon-14 has 2 extra neutrons. The atomic mass listed on the periodic table is a weighted average of all naturally occurring isotopes.\n\nIn a neutral atom, the number of electrons equals the number of protons. When an atom gains or loses electrons, it becomes an ion: a cation (positive, lost electrons) or an anion (negative, gained electrons). Ions are crucial for chemical bonding and electrical conduction in solutions.',
        keyFormula: {
          expression: 'A = Z + N',
          variables: [
            { symbol: 'A', meaning: 'Mass number (protons + neutrons)' },
            { symbol: 'Z', meaning: 'Atomic number (number of protons)' },
            { symbol: 'N', meaning: 'Number of neutrons' },
          ],
        },
        example: {
          problem: 'An atom of sodium has an atomic number of 11 and a mass number of 23. How many protons, neutrons, and electrons does it have?',
          steps: [
            'Protons = atomic number Z = 11',
            'Neutrons = A - Z = 23 - 11 = 12',
            'Electrons = protons (neutral atom) = 11',
          ],
          answer: '11 protons, 12 neutrons, and 11 electrons.',
        },
        funFact:
          'If an atom were the size of a football stadium, the nucleus would be the size of a marble on the 50-yard line — atoms are almost entirely empty space.',
      },
      {
        id: 'chem_ch1_t2',
        title: 'The Periodic Table',
        readTimeMin: 4,
        theory:
          'The periodic table organizes all known elements by increasing atomic number into rows (periods) and columns (groups). Elements in the same group share similar chemical properties because they have the same number of valence electrons (electrons in the outermost shell).\n\nThe table is divided into major blocks: the s-block (groups 1-2, highly reactive metals), the p-block (groups 13-18, including nonmetals and metalloids), the d-block (transition metals, groups 3-12), and the f-block (lanthanides and actinides). Group 1 elements (alkali metals) are highly reactive because they have one valence electron they easily lose. Group 18 elements (noble gases) are very stable because their outer shells are full.\n\nPeriodic trends describe how properties change across the table. Atomic radius decreases across a period (more protons pull electrons closer) and increases down a group (more electron shells). Ionization energy and electronegativity generally increase across a period and decrease down a group.\n\nElectronegativity — a measure of an atom\'s ability to attract bonding electrons — is highest for fluorine (3.98 on the Pauling scale) and lowest for francium. These trends help predict how elements will bond and react.',
        keyFormula: {
          expression: 'Valence electrons = Group number (for main-group elements)',
          variables: [
            { symbol: 'Group 1', meaning: '1 valence electron (e.g., Na, K)' },
            { symbol: 'Group 17', meaning: '7 valence electrons (e.g., F, Cl)' },
            { symbol: 'Group 18', meaning: '8 valence electrons — full octet (e.g., Ne, Ar)' },
          ],
        },
        example: {
          problem: 'How many valence electrons does a chlorine atom (group 17) have? Predict its common ion.',
          steps: [
            'Chlorine is in group 17, so it has 7 valence electrons',
            'To achieve a stable octet, it needs to gain 1 electron',
            'Gaining 1 electron gives it a charge of -1, forming Cl^-',
          ],
          answer: 'Chlorine has 7 valence electrons and commonly forms the Cl^- ion.',
        },
        funFact:
          'Dmitri Mendeleev left gaps in his 1869 periodic table and predicted the properties of undiscovered elements. When gallium, scandium, and germanium were later found, their properties closely matched his predictions.',
      },
      {
        id: 'chem_ch1_t3',
        title: 'Electron Configuration',
        readTimeMin: 4,
        theory:
          'Electron configuration describes how electrons are distributed among the orbitals of an atom. Electrons fill orbitals in order of increasing energy, following the Aufbau principle: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, and so on. Each orbital can hold a maximum of 2 electrons with opposite spins (Pauli Exclusion Principle).\n\nSubshells have different numbers of orbitals: s has 1 orbital (2 electrons max), p has 3 orbitals (6 electrons max), d has 5 orbitals (10 electrons max), and f has 7 orbitals (14 electrons max). Hund\'s rule states that electrons fill degenerate (same-energy) orbitals singly before pairing up.\n\nFor example, carbon (Z = 6) has the configuration 1s^2 2s^2 2p^2. The 2p subshell has 3 orbitals, and the 2 electrons occupy separate orbitals with parallel spins. Iron (Z = 26) has the configuration 1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^6.\n\nElectron configurations explain chemical behavior. Elements with similar outer (valence) configurations behave similarly — this is why elements in the same group of the periodic table have analogous chemistry. Noble gas shorthand uses the previous noble gas in brackets: Iron = [Ar] 4s^2 3d^6.',
        keyFormula: {
          expression: '1s^2 2s^2 2p^6 3s^2 3p^6 4s^2 3d^10 ...',
          variables: [
            { symbol: 'n', meaning: 'Principal quantum number (shell)' },
            { symbol: 's, p, d, f', meaning: 'Subshell type (0, 1, 2, 3 angular momentum)' },
            { symbol: 'superscript', meaning: 'Number of electrons in the subshell' },
          ],
        },
        example: {
          problem: 'Write the electron configuration of oxygen (Z = 8).',
          steps: [
            'Fill 1s: 1s^2 (2 electrons, 6 remaining)',
            'Fill 2s: 2s^2 (2 electrons, 4 remaining)',
            'Fill 2p: 2p^4 (4 electrons, 0 remaining)',
          ],
          answer: 'Oxygen: 1s^2 2s^2 2p^4',
        },
        funFact:
          'Chromium and copper are exceptions to the expected filling order — their configurations are [Ar] 3d^5 4s^1 and [Ar] 3d^10 4s^1 respectively, because half-filled and fully-filled d subshells are especially stable.',
      },
    ],
  },

  // ─── Chapter 2: Chemical Bonds ──────────────────────────────────
  {
    id: 'chem_ch2',
    subject: 'chemistry',
    number: 2,
    title: 'Chemical Bonds',
    description:
      'Understand how atoms connect through ionic, covalent, and metallic bonds.',
    topics: [
      {
        id: 'chem_ch2_t1',
        title: 'Ionic Bonds',
        readTimeMin: 3,
        theory:
          'Ionic bonds form when one atom transfers one or more electrons to another atom. This typically occurs between metals (which lose electrons easily) and nonmetals (which gain electrons easily). The resulting positive and negative ions are held together by strong electrostatic attraction.\n\nFor example, sodium (Na) loses one electron to become Na^+, and chlorine (Cl) gains that electron to become Cl^-. The resulting ionic compound NaCl (table salt) forms a crystal lattice where each Na^+ is surrounded by Cl^- ions and vice versa. This regular arrangement is what gives crystals their geometric shapes.\n\nIonic compounds have characteristic properties: they have high melting and boiling points due to strong electrostatic forces, they are brittle solids at room temperature, they conduct electricity when dissolved in water or melted (because the ions are free to move), and they are generally soluble in polar solvents like water.',
        keyFormula: {
          expression: 'Na -> Na^+ + e^- ; Cl + e^- -> Cl^-',
          variables: [
            { symbol: 'Na', meaning: 'Sodium atom (1 valence electron)' },
            { symbol: 'Cl', meaning: 'Chlorine atom (7 valence electrons)' },
            { symbol: 'e^-', meaning: 'Electron transferred' },
          ],
        },
        example: {
          problem: 'Predict the ionic compound formed between magnesium (group 2) and oxygen (group 16).',
          steps: [
            'Mg has 2 valence electrons and tends to lose both: Mg -> Mg^2+',
            'O has 6 valence electrons and needs 2 more for an octet: O + 2e^- -> O^2-',
            'One Mg provides exactly 2 electrons for one O',
            'The compound is MgO (magnesium oxide) in a 1:1 ratio',
          ],
          answer: 'Magnesium oxide, MgO.',
        },
        funFact:
          'Table salt (NaCl) dissolves in water because the strong attraction of water molecules to Na^+ and Cl^- ions is enough to overcome the ionic bonds holding the crystal together.',
      },
      {
        id: 'chem_ch2_t2',
        title: 'Covalent Bonds',
        readTimeMin: 4,
        theory:
          'Covalent bonds form when two atoms share one or more pairs of electrons to achieve a stable electron configuration. This typically occurs between two nonmetal atoms. A single covalent bond involves sharing one pair of electrons, a double bond shares two pairs, and a triple bond shares three pairs.\n\nThe shared electrons are attracted to the nuclei of both atoms, creating a bond. In a nonpolar covalent bond, the electrons are shared equally (as in H_2 or O_2). In a polar covalent bond, the electrons are shared unequally due to a difference in electronegativity, creating partial charges (as in H_2O, where oxygen is more electronegative).\n\nLewis structures (dot structures) are diagrams showing the bonding between atoms and the lone pairs of electrons. The octet rule states that atoms tend to form bonds so that each has 8 electrons in its valence shell (or 2 for hydrogen). Some atoms can be exceptions, such as boron (6 electrons) or sulfur and phosphorus (expanded octets).\n\nMolecular shape is predicted using VSEPR (Valence Shell Electron Pair Repulsion) theory: electron pairs around a central atom arrange themselves to minimize repulsion. This determines molecular geometry: linear, bent, trigonal planar, tetrahedral, and others.',
        keyFormula: {
          expression: 'Bond order = (bonding electrons - antibonding electrons) / 2',
          variables: [
            { symbol: 'Single bond', meaning: '1 shared pair, bond order = 1' },
            { symbol: 'Double bond', meaning: '2 shared pairs, bond order = 2' },
            { symbol: 'Triple bond', meaning: '3 shared pairs, bond order = 3' },
          ],
        },
        example: {
          problem: 'Draw the Lewis structure of water (H_2O) and predict its shape.',
          steps: [
            'Oxygen has 6 valence electrons; each hydrogen has 1. Total = 8 electrons',
            'O forms 2 single bonds with the 2 H atoms, using 4 electrons',
            'The remaining 4 electrons form 2 lone pairs on oxygen',
            'VSEPR: 4 electron groups (2 bonding, 2 lone pairs) => tetrahedral electron geometry, bent molecular shape',
          ],
          answer: 'Water has a bent shape with a bond angle of approximately 104.5 degrees.',
        },
        funFact:
          'The bent shape of water molecules gives water its polar nature, which is responsible for many of its unusual properties, including high surface tension, its ability to dissolve many substances, and the fact that ice floats.',
      },
      {
        id: 'chem_ch2_t3',
        title: 'Metallic Bonds',
        readTimeMin: 3,
        theory:
          'Metallic bonding occurs in metals and alloys, where metal atoms release their valence electrons into a shared "sea of electrons" (also called a delocalized electron cloud). The positive metal ions (cations) are arranged in a regular lattice, held together by their attraction to this mobile electron sea.\n\nThis model explains the characteristic properties of metals. Electrical conductivity is high because the delocalized electrons can flow freely through the lattice when a voltage is applied. Thermal conductivity is also high because free electrons efficiently transfer kinetic energy.\n\nMetals are malleable (can be hammered into sheets) and ductile (can be drawn into wires) because the layers of ions can slide over each other without breaking the bond — the electron sea simply readjusts. This contrasts with ionic crystals, which shatter when layers shift because like-charged ions end up adjacent.\n\nMetallic bond strength varies with the number of valence electrons and ion size. Transition metals tend to have stronger metallic bonds (and thus higher melting points) than alkali metals because they contribute more electrons to the electron sea.',
        keyFormula: {
          expression: 'Metal cations (+) surrounded by delocalized electron sea (e^-)',
          variables: [
            { symbol: 'M^n+', meaning: 'Metal cation in the lattice' },
            { symbol: 'e^-', meaning: 'Delocalized (free) electrons' },
            { symbol: 'n', meaning: 'Number of valence electrons contributed' },
          ],
        },
        example: {
          problem: 'Explain why copper is a good electrical conductor using the metallic bonding model.',
          steps: [
            'Copper atoms contribute their valence electron(s) to a delocalized electron sea',
            'When a voltage is applied, these free electrons flow through the lattice',
            'The high mobility of delocalized electrons allows efficient charge transport',
          ],
          answer: 'Copper conducts well because its delocalized electrons move freely through the metallic lattice under an applied voltage.',
        },
        funFact:
          'Gold can be beaten into sheets so thin that light passes through them — gold leaf can be just 0.1 micrometers thick, only a few hundred atoms across.',
      },
    ],
  },

  // ─── Chapter 3: Chemical Reactions ──────────────────────────────
  {
    id: 'chem_ch3',
    subject: 'chemistry',
    number: 3,
    title: 'Chemical Reactions',
    description:
      'Learn to balance equations, classify reaction types, and use stoichiometry for quantitative analysis.',
    topics: [
      {
        id: 'chem_ch3_t1',
        title: 'Balancing Equations',
        readTimeMin: 3,
        theory:
          'A chemical equation represents a chemical reaction using chemical formulas. The reactants appear on the left side and the products on the right, separated by an arrow. A balanced equation has the same number of atoms of each element on both sides, reflecting the Law of Conservation of Mass — matter is neither created nor destroyed.\n\nTo balance an equation, adjust the coefficients (numbers in front of formulas), not the subscripts within formulas. Start by balancing elements that appear in only one reactant and one product. Then balance elements that appear in multiple compounds. Finally, balance hydrogen and oxygen last, as they often appear in several compounds.\n\nFor example, the combustion of methane: CH_4 + O_2 -> CO_2 + H_2O becomes CH_4 + 2O_2 -> CO_2 + 2H_2O. Check: 1C, 4H, 4O on each side.\n\nState symbols are often added in parentheses: (s) for solid, (l) for liquid, (g) for gas, and (aq) for aqueous (dissolved in water). These help predict reaction conditions and products.',
        keyFormula: {
          expression: 'Reactants -> Products (atoms balanced on both sides)',
          variables: [
            { symbol: 'Coefficient', meaning: 'Number of molecules/formula units' },
            { symbol: 'Subscript', meaning: 'Number of atoms in a molecule (do not change)' },
            { symbol: '->', meaning: 'Yields / produces' },
          ],
        },
        example: {
          problem: 'Balance: Fe + O_2 -> Fe_2O_3',
          steps: [
            'Count atoms: Left has 1 Fe, 2 O. Right has 2 Fe, 3 O.',
            'Balance Fe by putting coefficient 2 on Fe: 2Fe + O_2 -> Fe_2O_3 (now 2 Fe each side)',
            'Balance O: right has 3 O. Use 3/2 O_2 on left, then multiply everything by 2',
            'Final: 4Fe + 3O_2 -> 2Fe_2O_3. Check: 4 Fe, 6 O each side.',
          ],
          answer: '4Fe + 3O_2 -> 2Fe_2O_3',
        },
        funFact:
          'Antoine Lavoisier, who established the Law of Conservation of Mass, is called the "Father of Modern Chemistry." Sadly, he was executed during the French Revolution in 1794.',
      },
      {
        id: 'chem_ch3_t2',
        title: 'Types of Reactions',
        readTimeMin: 3,
        theory:
          'Chemical reactions can be classified into five main types. Synthesis (combination) reactions combine two or more substances into one product: A + B -> AB. Example: 2H_2 + O_2 -> 2H_2O.\n\nDecomposition reactions break down one compound into simpler substances: AB -> A + B. Example: 2H_2O -> 2H_2 + O_2 (electrolysis of water). Single replacement (displacement) reactions occur when one element replaces another in a compound: A + BC -> AC + B. Example: Zn + CuSO_4 -> ZnSO_4 + Cu.\n\nDouble replacement (metathesis) reactions involve two compounds exchanging partners: AB + CD -> AD + CB. Example: AgNO_3 + NaCl -> AgCl + NaNO_3. These typically occur in aqueous solution when one product is a precipitate, gas, or water.\n\nCombustion reactions involve a substance reacting with oxygen, usually producing heat and light. Complete combustion of hydrocarbons produces CO_2 and H_2O: CH_4 + 2O_2 -> CO_2 + 2H_2O. Recognizing reaction types helps predict products and balance equations.',
        keyFormula: {
          expression: 'Synthesis: A + B -> AB ; Decomposition: AB -> A + B',
          variables: [
            { symbol: 'A, B', meaning: 'Elements or simpler compounds' },
            { symbol: 'AB', meaning: 'Compound formed or broken down' },
          ],
        },
        example: {
          problem: 'Classify the reaction: 2Na + Cl_2 -> 2NaCl',
          steps: [
            'Two substances (Na and Cl_2) combine to form one product (NaCl)',
            'This fits the pattern A + B -> AB',
            'This is a synthesis (combination) reaction',
          ],
          answer: 'Synthesis reaction.',
        },
        funFact:
          'The thermite reaction (2Al + Fe_2O_3 -> Al_2O_3 + 2Fe) is so exothermic that it produces molten iron at about 2500 degrees C and is used to weld railroad tracks in the field.',
      },
      {
        id: 'chem_ch3_t3',
        title: 'Stoichiometry',
        readTimeMin: 4,
        theory:
          'Stoichiometry is the quantitative study of the amounts of reactants and products in a chemical reaction. It is based on the balanced chemical equation and the concept of the mole. One mole of any substance contains Avogadro\'s number (6.022 x 10^23) of particles.\n\nThe molar mass of an element equals its atomic mass in grams per mole. For compounds, add up the molar masses of all atoms: e.g., H_2O has a molar mass of 2(1.008) + 16.00 = 18.016 g/mol. To convert between grams and moles: n = mass / molar mass.\n\nThe coefficients in a balanced equation give the mole ratios between reactants and products. For example, in 2H_2 + O_2 -> 2H_2O, 2 moles of H_2 react with 1 mole of O_2 to produce 2 moles of H_2O. These ratios are used to calculate how much of one substance is needed or produced given an amount of another.\n\nThe limiting reagent is the reactant that is completely consumed first, determining the maximum amount of product. The excess reagent is left over. Percent yield = (actual yield / theoretical yield) x 100%. Real reactions rarely achieve 100% yield due to side reactions, incomplete reactions, and losses during purification.',
        keyFormula: {
          expression: 'n = mass / M (moles = grams / molar mass)',
          variables: [
            { symbol: 'n', meaning: 'Number of moles', unit: 'mol' },
            { symbol: 'mass', meaning: 'Mass of substance', unit: 'g' },
            { symbol: 'M', meaning: 'Molar mass', unit: 'g/mol' },
          ],
        },
        example: {
          problem: 'How many grams of water are produced from 4 grams of H_2 reacting with excess O_2? (2H_2 + O_2 -> 2H_2O)',
          steps: [
            'Moles of H_2 = 4 g / 2.016 g/mol ≈ 1.984 mol',
            'Mole ratio: 2 mol H_2 produces 2 mol H_2O, so ratio is 1:1',
            'Moles of H_2O = 1.984 mol',
            'Mass of H_2O = 1.984 * 18.016 ≈ 35.73 g',
          ],
          answer: 'Approximately 35.7 grams of water are produced.',
        },
        funFact:
          'Avogadro\'s number (6.022 x 10^23) is so large that if you had a mole of pennies and distributed them equally among every person on Earth, each person would have over 80 trillion dollars.',
      },
    ],
  },

  // ─── Chapter 4: Solutions & Acids ───────────────────────────────
  {
    id: 'chem_ch4',
    subject: 'chemistry',
    number: 4,
    title: 'Solutions & Acids',
    description:
      'Study how substances dissolve, the pH scale, and the behavior of acids and bases.',
    topics: [
      {
        id: 'chem_ch4_t1',
        title: 'Concentration',
        readTimeMin: 3,
        theory:
          'A solution is a homogeneous mixture of a solute dissolved in a solvent. The concentration of a solution describes how much solute is dissolved in a given amount of solution. Molarity (M) is the most common concentration unit in chemistry, defined as moles of solute per liter of solution: M = n / V.\n\nOther concentration measures include mass percent (mass of solute / mass of solution x 100%), parts per million (ppm, used for very dilute solutions), and molality (moles of solute per kilogram of solvent). Each has its own applications depending on the context.\n\nDilution involves adding more solvent to decrease the concentration. The key relationship is M_1 * V_1 = M_2 * V_2, where subscript 1 refers to the initial state and subscript 2 refers to the final state. The number of moles of solute remains the same during dilution; only the volume changes.',
        keyFormula: {
          expression: 'M = n / V (Molarity = moles / liters)',
          variables: [
            { symbol: 'M', meaning: 'Molarity (concentration)', unit: 'mol/L' },
            { symbol: 'n', meaning: 'Moles of solute', unit: 'mol' },
            { symbol: 'V', meaning: 'Volume of solution', unit: 'L' },
          ],
        },
        example: {
          problem: 'What is the molarity of a solution made by dissolving 5.85 g of NaCl (M = 58.5 g/mol) in water to make 500 mL of solution?',
          steps: [
            'Moles of NaCl = 5.85 / 58.5 = 0.1 mol',
            'Volume = 500 mL = 0.5 L',
            'Molarity = 0.1 / 0.5 = 0.2 M',
          ],
          answer: 'The solution is 0.2 M NaCl.',
        },
        funFact:
          'Seawater has an average salinity of about 3.5%, meaning roughly 35 grams of dissolved salts per liter. If all the salt in the oceans were spread on land, it would form a layer about 150 meters thick.',
      },
      {
        id: 'chem_ch4_t2',
        title: 'The pH Scale',
        readTimeMin: 3,
        theory:
          'The pH scale measures how acidic or basic a solution is. It is defined as pH = -log[H^+], where [H^+] is the concentration of hydrogen ions in moles per liter. The scale typically runs from 0 to 14: pH < 7 is acidic, pH = 7 is neutral, and pH > 7 is basic (alkaline).\n\nEach unit change on the pH scale represents a tenfold change in H^+ concentration. A solution with pH 3 has 10 times more H^+ ions than one with pH 4, and 100 times more than one with pH 5.\n\nThe pOH scale is analogous: pOH = -log[OH^-]. The relationship pH + pOH = 14 holds at 25 degrees C. Pure water auto-ionizes to a tiny extent: H_2O <-> H^+ + OH^-, with [H^+] = [OH^-] = 10^-7 M, giving a neutral pH of 7.\n\nCommon substances on the pH scale: battery acid (~0), lemon juice (~2), vinegar (~3), coffee (~5), milk (~6.5), blood (~7.4), baking soda (~8.5), ammonia (~11), bleach (~13).',
        keyFormula: {
          expression: 'pH = -log[H^+]',
          variables: [
            { symbol: 'pH', meaning: 'Measure of acidity' },
            { symbol: '[H^+]', meaning: 'Hydrogen ion concentration', unit: 'mol/L' },
            { symbol: 'log', meaning: 'Base-10 logarithm' },
          ],
        },
        example: {
          problem: 'What is the pH of a solution with [H^+] = 0.001 M?',
          steps: [
            'pH = -log[H^+] = -log(0.001)',
            '0.001 = 10^-3',
            'pH = -(-3) = 3',
          ],
          answer: 'The pH is 3 (acidic).',
        },
        funFact:
          'Human blood is tightly regulated between pH 7.35 and 7.45. Even a small deviation outside this range can be life-threatening, which is why the body has multiple buffering systems.',
      },
      {
        id: 'chem_ch4_t3',
        title: 'Acids & Bases',
        readTimeMin: 4,
        theory:
          'According to the Arrhenius definition, an acid produces H^+ ions in water and a base produces OH^- ions. The Bronsted-Lowry definition is broader: an acid is a proton (H^+) donor and a base is a proton acceptor. The Lewis definition is the broadest: an acid is an electron pair acceptor and a base is an electron pair donor.\n\nStrong acids (HCl, HNO_3, H_2SO_4) dissociate completely in water, while weak acids (CH_3COOH, HF) only partially dissociate and exist in equilibrium. Similarly, strong bases (NaOH, KOH) dissociate completely, while weak bases (NH_3) only partially accept protons.\n\nNeutralization is the reaction between an acid and a base to produce water and a salt: HCl + NaOH -> NaCl + H_2O. Titration is a technique that uses a neutralization reaction to determine the concentration of an unknown acid or base solution. At the equivalence point, moles of acid equal moles of base.\n\nBuffers are solutions that resist changes in pH when small amounts of acid or base are added. They typically consist of a weak acid and its conjugate base (or a weak base and its conjugate acid). The Henderson-Hasselbalch equation describes buffer pH: pH = pK_a + log([A^-]/[HA]).',
        keyFormula: {
          expression: 'HCl + NaOH -> NaCl + H_2O',
          variables: [
            { symbol: 'HCl', meaning: 'Hydrochloric acid (strong acid)' },
            { symbol: 'NaOH', meaning: 'Sodium hydroxide (strong base)' },
            { symbol: 'NaCl', meaning: 'Sodium chloride (salt)' },
            { symbol: 'H_2O', meaning: 'Water' },
          ],
        },
        example: {
          problem: 'What volume of 0.1 M NaOH is needed to neutralize 25 mL of 0.2 M HCl?',
          steps: [
            'Moles of HCl = M * V = 0.2 * 0.025 = 0.005 mol',
            'The reaction ratio is 1:1, so moles of NaOH needed = 0.005 mol',
            'Volume of NaOH = n / M = 0.005 / 0.1 = 0.05 L = 50 mL',
          ],
          answer: '50 mL of 0.1 M NaOH is needed.',
        },
        funFact:
          'The "acid test" for gold involves using nitric acid, which dissolves most metals but not gold. Only "aqua regia" (a mixture of nitric and hydrochloric acids) can dissolve gold.',
      },
    ],
  },

  // ─── Chapter 5: Gas Laws ────────────────────────────────────────
  {
    id: 'chem_ch5',
    subject: 'chemistry',
    number: 5,
    title: 'Gas Laws',
    description:
      'Understand the mathematical relationships between pressure, volume, temperature, and amount of gas.',
    topics: [
      {
        id: 'chem_ch5_t1',
        title: "Boyle's Law",
        readTimeMin: 3,
        theory:
          "Boyle's Law describes the relationship between pressure and volume of a gas at constant temperature and amount. It states that pressure and volume are inversely proportional: P_1 * V_1 = P_2 * V_2. When volume decreases, pressure increases, and vice versa.\n\nThis inverse relationship makes intuitive sense: compressing a gas into a smaller container forces the molecules closer together, increasing the frequency of collisions with the container walls and thus increasing pressure.\n\nBoyle's Law applies to ideal gases and is a good approximation for real gases at moderate pressures and temperatures. At very high pressures or very low temperatures, real gases deviate from Boyle's Law because intermolecular forces and the finite size of molecules become significant.",
        keyFormula: {
          expression: "P_1 * V_1 = P_2 * V_2 (Boyle's Law, constant T and n)",
          variables: [
            { symbol: 'P_1', meaning: 'Initial pressure', unit: 'atm or Pa' },
            { symbol: 'V_1', meaning: 'Initial volume', unit: 'L or m^3' },
            { symbol: 'P_2', meaning: 'Final pressure', unit: 'atm or Pa' },
            { symbol: 'V_2', meaning: 'Final volume', unit: 'L or m^3' },
          ],
        },
        example: {
          problem: 'A gas occupies 4.0 L at 2.0 atm. What volume will it occupy at 8.0 atm (constant temperature)?',
          steps: [
            "Apply Boyle's Law: P_1 * V_1 = P_2 * V_2",
            '2.0 * 4.0 = 8.0 * V_2',
            '8.0 = 8.0 * V_2',
            'V_2 = 1.0 L',
          ],
          answer: 'The gas will occupy 1.0 L.',
        },
        funFact:
          "Robert Boyle, an Anglo-Irish natural philosopher, published his law in 1662. He is often called the 'father of modern chemistry' for his insistence on rigorous experimentation.",
      },
      {
        id: 'chem_ch5_t2',
        title: "Charles's Law",
        readTimeMin: 3,
        theory:
          "Charles's Law describes the relationship between volume and temperature of a gas at constant pressure and amount. It states that volume is directly proportional to absolute temperature (in Kelvin): V_1 / T_1 = V_2 / T_2.\n\nThis means that as temperature increases, the gas molecules move faster and push the container walls outward (if the pressure is held constant by allowing the container to expand). Doubling the absolute temperature doubles the volume.\n\nIt is critical to use the Kelvin temperature scale for gas law calculations. Using Celsius would give incorrect results because the Kelvin scale starts at absolute zero, where (theoretically) the volume of an ideal gas would be zero. To convert: T(K) = T(C) + 273.15.\n\nCharles's Law explains why hot air balloons rise — heating the air inside the balloon increases its volume, making the air inside less dense than the surrounding cooler air, producing buoyancy.",
        keyFormula: {
          expression: "V_1 / T_1 = V_2 / T_2 (Charles's Law, constant P and n)",
          variables: [
            { symbol: 'V_1', meaning: 'Initial volume', unit: 'L' },
            { symbol: 'T_1', meaning: 'Initial temperature', unit: 'K' },
            { symbol: 'V_2', meaning: 'Final volume', unit: 'L' },
            { symbol: 'T_2', meaning: 'Final temperature', unit: 'K' },
          ],
        },
        example: {
          problem: 'A gas has a volume of 2.5 L at 300 K. What is its volume at 600 K (constant pressure)?',
          steps: [
            "Apply Charles's Law: V_1 / T_1 = V_2 / T_2",
            '2.5 / 300 = V_2 / 600',
            'V_2 = 2.5 * 600 / 300 = 5.0 L',
          ],
          answer: 'The volume at 600 K is 5.0 L.',
        },
        funFact:
          'Jacques Charles, who formulated this law, was also a pioneer of hydrogen balloon flight. In 1783, he ascended in a hydrogen balloon just ten days after the Montgolfier brothers\' first manned hot-air balloon flight.',
      },
      {
        id: 'chem_ch5_t3',
        title: 'The Ideal Gas Law',
        readTimeMin: 4,
        theory:
          "The Ideal Gas Law combines Boyle's, Charles's, and Avogadro's laws into a single equation: PV = nRT. It describes the behavior of an ideal gas — one whose particles have negligible volume and no intermolecular forces.\n\nThe universal gas constant R = 8.314 J/(mol*K) when pressure is in Pascals and volume in cubic meters, or R = 0.0821 L*atm/(mol*K) when using liters and atmospheres. Choosing the correct value of R depends on the units used for P and V.\n\nThe Ideal Gas Law can determine any one of the four variables (P, V, n, T) if the other three are known. It also enables calculations of molar mass (M = mRT/(PV)) and gas density (d = PM/(RT)), which are invaluable in chemistry.\n\nReal gases deviate from ideal behavior at high pressures and low temperatures. The van der Waals equation accounts for these deviations: (P + a*n^2/V^2)(V - n*b) = nRT, where constants a and b correct for intermolecular attractions and molecular volume respectively.",
        keyFormula: {
          expression: 'PV = nRT',
          variables: [
            { symbol: 'P', meaning: 'Pressure', unit: 'atm or Pa' },
            { symbol: 'V', meaning: 'Volume', unit: 'L or m^3' },
            { symbol: 'n', meaning: 'Moles of gas', unit: 'mol' },
            { symbol: 'R', meaning: 'Gas constant', unit: '0.0821 L*atm/(mol*K)' },
            { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' },
          ],
        },
        example: {
          problem: 'What pressure is exerted by 0.5 mol of gas in a 10 L container at 350 K? (Use R = 0.0821 L*atm/(mol*K))',
          steps: [
            'PV = nRT => P = nRT / V',
            'P = (0.5)(0.0821)(350) / 10',
            'P = 14.3675 / 10 = 1.437 atm',
          ],
          answer: 'The pressure is approximately 1.44 atm.',
        },
        funFact:
          'At standard temperature and pressure (0 degrees C, 1 atm), one mole of any ideal gas occupies exactly 22.4 liters. This value, known as the molar volume, is used so frequently in chemistry that many students memorize it.',
      },
    ],
  },
];
