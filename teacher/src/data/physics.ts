import { Chapter } from '../types';

export const physicsChapters: Chapter[] = [
  // ─── Chapter 1: Mechanics ───────────────────────────────────────
  {
    id: 'phys_ch1',
    subject: 'physics',
    number: 1,
    title: 'Mechanics',
    description:
      'Study the motion of objects and the forces that cause or change that motion.',
    topics: [
      {
        id: 'phys_ch1_t1',
        title: "Newton's Laws of Motion",
        readTimeMin: 4,
        theory:
          "Newton's three laws of motion form the foundation of classical mechanics. The First Law (Law of Inertia) states that an object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted upon by a net external force. This means forces are not required to maintain motion — they are required to change motion.\n\nThe Second Law quantifies the relationship between force, mass, and acceleration: F = m * a. The net force acting on an object equals the product of its mass and its acceleration. This law tells us that a heavier object requires more force to achieve the same acceleration, and that acceleration is always in the direction of the net force.\n\nThe Third Law states that for every action, there is an equal and opposite reaction. When object A exerts a force on object B, object B exerts a force of equal magnitude but opposite direction on object A. These action-reaction pairs always act on different objects.\n\nTogether, these three laws explain everything from why we feel pushed back in an accelerating car to how rockets propel themselves in the vacuum of space.",
        keyFormula: {
          expression: 'F = m * a',
          variables: [
            { symbol: 'F', meaning: 'Net force', unit: 'N (Newtons)' },
            { symbol: 'm', meaning: 'Mass of the object', unit: 'kg' },
            { symbol: 'a', meaning: 'Acceleration', unit: 'm/s^2' },
          ],
        },
        example: {
          problem: 'A 10 kg box is pushed with a net force of 50 N. What is its acceleration?',
          steps: [
            'Use Newton\'s Second Law: F = m * a',
            'Rearrange for acceleration: a = F / m',
            'a = 50 N / 10 kg = 5 m/s^2',
          ],
          answer: 'The acceleration is 5 m/s^2.',
        },
        funFact:
          "Newton's Principia Mathematica, published in 1687, was partly funded by astronomer Edmond Halley because Newton could not afford to publish it himself.",
      },
      {
        id: 'phys_ch1_t2',
        title: 'Kinematics',
        readTimeMin: 4,
        theory:
          'Kinematics is the branch of mechanics that describes the motion of objects without considering the forces that cause the motion. It involves four key quantities: displacement (s), initial velocity (u or v_0), final velocity (v), acceleration (a), and time (t).\n\nThe four kinematic equations for constant acceleration are: (1) v = u + a*t, (2) s = u*t + (1/2)*a*t^2, (3) v^2 = u^2 + 2*a*s, and (4) s = (u + v)/2 * t. Each equation relates a different combination of the five variables, and each is missing exactly one variable.\n\nFor projectile motion, the horizontal and vertical components are analyzed independently. Horizontally, there is no acceleration (ignoring air resistance), so x = v_x * t. Vertically, the only acceleration is gravity (g ≈ 9.8 m/s^2 downward). The combination of constant horizontal velocity and uniform vertical acceleration produces a parabolic trajectory.\n\nUnderstanding kinematics is essential before studying dynamics (forces), as it provides the language to describe how objects move in terms of position, velocity, and acceleration.',
        keyFormula: {
          expression: 's = u*t + (1/2)*a*t^2',
          variables: [
            { symbol: 's', meaning: 'Displacement', unit: 'm' },
            { symbol: 'u', meaning: 'Initial velocity', unit: 'm/s' },
            { symbol: 't', meaning: 'Time elapsed', unit: 's' },
            { symbol: 'a', meaning: 'Constant acceleration', unit: 'm/s^2' },
          ],
        },
        example: {
          problem: 'A car starts from rest and accelerates at 3 m/s^2 for 8 seconds. How far does it travel?',
          steps: [
            'Identify: u = 0, a = 3 m/s^2, t = 8 s',
            's = u*t + (1/2)*a*t^2 = 0 + (1/2)(3)(8^2)',
            's = 0.5 * 3 * 64 = 96 m',
          ],
          answer: 'The car travels 96 meters.',
        },
        funFact:
          'Galileo Galilei, often called the father of kinematics, rolled balls down inclined planes to study acceleration because he had no way to accurately time free-falling objects.',
      },
      {
        id: 'phys_ch1_t3',
        title: 'Work & Energy',
        readTimeMin: 4,
        theory:
          'Work is done when a force causes displacement of an object. The work done by a constant force is W = F * d * cos(theta), where theta is the angle between the force and the displacement. If the force is perpendicular to the displacement, no work is done.\n\nEnergy is the capacity to do work. Kinetic energy is the energy of motion: KE = (1/2) * m * v^2. Potential energy is stored energy due to position or configuration. Gravitational potential energy is PE = m * g * h, where h is height above a reference point.\n\nThe Work-Energy Theorem states that the net work done on an object equals its change in kinetic energy: W_net = delta(KE). The Law of Conservation of Energy states that energy cannot be created or destroyed, only transformed from one form to another. In a closed system, the total energy remains constant.\n\nPower is the rate at which work is done: P = W / t, measured in watts (W). One watt equals one joule per second. Power tells us how quickly energy is transferred or transformed.',
        keyFormula: {
          expression: 'KE = (1/2) * m * v^2',
          variables: [
            { symbol: 'KE', meaning: 'Kinetic energy', unit: 'J (Joules)' },
            { symbol: 'm', meaning: 'Mass', unit: 'kg' },
            { symbol: 'v', meaning: 'Velocity', unit: 'm/s' },
          ],
        },
        example: {
          problem: 'A 2 kg ball is moving at 6 m/s. What is its kinetic energy?',
          steps: [
            'KE = (1/2) * m * v^2',
            'KE = (1/2) * 2 * 6^2',
            'KE = 1 * 36 = 36 J',
          ],
          answer: 'The kinetic energy is 36 Joules.',
        },
        funFact:
          'James Prescott Joule spent his honeymoon measuring the temperature difference between the top and bottom of a waterfall to verify energy conservation.',
      },
    ],
  },

  // ─── Chapter 2: Thermodynamics ──────────────────────────────────
  {
    id: 'phys_ch2',
    subject: 'physics',
    number: 2,
    title: 'Thermodynamics',
    description:
      'Explore heat, temperature, energy transfer, and the laws governing thermal processes.',
    topics: [
      {
        id: 'phys_ch2_t1',
        title: 'Heat & Temperature',
        readTimeMin: 3,
        theory:
          'Temperature is a measure of the average kinetic energy of the particles in a substance. Heat is the transfer of thermal energy between objects at different temperatures, flowing spontaneously from hot to cold. It is important to distinguish between the two: temperature is a property of a system, while heat is energy in transit.\n\nThe three main temperature scales are Celsius, Fahrenheit, and Kelvin. The Kelvin scale starts at absolute zero (0 K = -273.15 degrees C), the theoretical lowest temperature. Conversions: K = C + 273.15 and F = (9/5)*C + 32.\n\nThe amount of heat required to change an object\'s temperature depends on its mass, specific heat capacity, and the temperature change: Q = m * c * delta(T). Specific heat capacity (c) is a material property; water has an unusually high specific heat of 4,186 J/(kg*K), which is why it is so effective at moderating temperatures.',
        keyFormula: {
          expression: 'Q = m * c * delta(T)',
          variables: [
            { symbol: 'Q', meaning: 'Heat energy transferred', unit: 'J' },
            { symbol: 'm', meaning: 'Mass of the substance', unit: 'kg' },
            { symbol: 'c', meaning: 'Specific heat capacity', unit: 'J/(kg*K)' },
            { symbol: 'delta(T)', meaning: 'Change in temperature', unit: 'K or C' },
          ],
        },
        example: {
          problem: 'How much heat is needed to raise the temperature of 2 kg of water by 15 degrees C? (c = 4186 J/(kg*K))',
          steps: [
            'Q = m * c * delta(T)',
            'Q = 2 * 4186 * 15',
            'Q = 125,580 J ≈ 125.6 kJ',
          ],
          answer: 'Approximately 125.6 kJ of heat is needed.',
        },
        funFact:
          'The calorie was originally defined as the heat needed to raise 1 gram of water by 1 degree C. The "Calories" on food labels are actually kilocalories (1000 calories).',
      },
      {
        id: 'phys_ch2_t2',
        title: 'Gas Laws',
        readTimeMin: 4,
        theory:
          "The behavior of gases is described by several laws that relate pressure (P), volume (V), temperature (T), and amount of gas (n). Boyle's Law states that at constant temperature, PV = constant, so pressure and volume are inversely proportional. Charles's Law states that at constant pressure, V/T = constant (temperature in Kelvin), so volume and temperature are directly proportional.\n\nThese individual laws combine into the Ideal Gas Law: PV = nRT, where R is the universal gas constant (8.314 J/(mol*K)). This equation describes the behavior of an ideal gas, a theoretical gas whose molecules occupy no volume and have no intermolecular forces. Real gases approximate ideal behavior at high temperatures and low pressures.\n\nGay-Lussac's Law adds that at constant volume, P/T = constant — pressure is directly proportional to temperature. The Combined Gas Law merges Boyle's, Charles's, and Gay-Lussac's laws: (P_1 * V_1) / T_1 = (P_2 * V_2) / T_2.\n\nDalton's Law of Partial Pressures states that the total pressure of a gas mixture equals the sum of the partial pressures of each individual gas: P_total = P_1 + P_2 + ... + P_n.",
        keyFormula: {
          expression: 'PV = nRT',
          variables: [
            { symbol: 'P', meaning: 'Pressure', unit: 'Pa (Pascals)' },
            { symbol: 'V', meaning: 'Volume', unit: 'm^3' },
            { symbol: 'n', meaning: 'Amount of gas', unit: 'mol' },
            { symbol: 'R', meaning: 'Universal gas constant', unit: '8.314 J/(mol*K)' },
            { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' },
          ],
        },
        example: {
          problem: 'What volume does 2 moles of an ideal gas occupy at 300 K and 101,325 Pa (1 atm)?',
          steps: [
            'PV = nRT => V = nRT / P',
            'V = (2 * 8.314 * 300) / 101325',
            'V = 4988.4 / 101325 ≈ 0.0492 m^3 ≈ 49.2 L',
          ],
          answer: 'The gas occupies approximately 49.2 liters.',
        },
        funFact:
          'At standard temperature and pressure (0 degrees C, 1 atm), one mole of any ideal gas occupies exactly 22.4 liters — this is known as the molar volume.',
      },
      {
        id: 'phys_ch2_t3',
        title: 'Entropy',
        readTimeMin: 4,
        theory:
          'Entropy is a measure of the disorder or randomness of a system. The Second Law of Thermodynamics states that in any spontaneous process, the total entropy of an isolated system always increases. This is why heat flows from hot to cold and not the other way around.\n\nMathematically, the change in entropy is defined as delta(S) = Q_rev / T for a reversible process at constant temperature, where Q_rev is the heat exchanged reversibly and T is the absolute temperature. For irreversible (real) processes, delta(S) > Q / T.\n\nEntropy explains why certain processes are irreversible. A broken egg does not spontaneously reassemble; a cup of coffee cools to room temperature but never spontaneously heats up from it. While the total energy of the universe is conserved (First Law), the total entropy always increases (Second Law).\n\nThe Third Law of Thermodynamics states that the entropy of a perfect crystal approaches zero as temperature approaches absolute zero. This sets an absolute reference point for measuring entropy.',
        keyFormula: {
          expression: 'delta(S) = Q_rev / T',
          variables: [
            { symbol: 'delta(S)', meaning: 'Change in entropy', unit: 'J/K' },
            { symbol: 'Q_rev', meaning: 'Heat exchanged in a reversible process', unit: 'J' },
            { symbol: 'T', meaning: 'Absolute temperature', unit: 'K' },
          ],
        },
        example: {
          problem: 'Calculate the entropy change when 500 J of heat is added to a system at a constant temperature of 250 K.',
          steps: [
            'delta(S) = Q / T',
            'delta(S) = 500 J / 250 K',
            'delta(S) = 2 J/K',
          ],
          answer: 'The entropy change is 2 J/K.',
        },
        funFact:
          'Ludwig Boltzmann, who linked entropy to the statistical behavior of atoms, had his entropy formula S = k * ln(W) engraved on his tombstone in Vienna.',
      },
    ],
  },

  // ─── Chapter 3: Electricity ─────────────────────────────────────
  {
    id: 'phys_ch3',
    subject: 'physics',
    number: 3,
    title: 'Electricity',
    description:
      'Understand electric charges, current, resistance, and the laws governing circuits.',
    topics: [
      {
        id: 'phys_ch3_t1',
        title: "Ohm's Law",
        readTimeMin: 3,
        theory:
          "Ohm's Law is the fundamental relationship between voltage, current, and resistance in an electrical circuit: V = I * R. Voltage (V) is the electric potential difference that drives current through a conductor, current (I) is the flow of electric charge, and resistance (R) opposes the flow of current.\n\nVoltage is measured in volts (V), current in amperes (A), and resistance in ohms (Omega). Ohm's Law shows that for a given resistance, increasing the voltage increases the current proportionally. Conversely, increasing resistance while keeping voltage constant decreases the current.\n\nMaterials that obey Ohm's Law (where R is constant regardless of V) are called ohmic. Metals at constant temperature are approximately ohmic. Non-ohmic materials include diodes and filament lamps, where resistance changes with voltage or temperature.",
        keyFormula: {
          expression: 'V = I * R',
          variables: [
            { symbol: 'V', meaning: 'Voltage (potential difference)', unit: 'V (Volts)' },
            { symbol: 'I', meaning: 'Electric current', unit: 'A (Amperes)' },
            { symbol: 'R', meaning: 'Resistance', unit: 'Ohm' },
          ],
        },
        example: {
          problem: 'A 12 V battery is connected to a 4 Ohm resistor. What current flows?',
          steps: [
            "Use Ohm's Law: V = I * R",
            'Rearrange: I = V / R = 12 / 4 = 3 A',
          ],
          answer: 'The current is 3 Amperes.',
        },
        funFact:
          "Georg Ohm's work was initially rejected by the scientific community. He lived in poverty for years before his law was finally recognized and he received a university position.",
      },
      {
        id: 'phys_ch3_t2',
        title: 'Electric Circuits',
        readTimeMin: 4,
        theory:
          'An electric circuit is a closed loop through which electric current flows. Circuits contain components such as batteries (voltage sources), resistors, capacitors, switches, and wires. A complete (closed) circuit is required for current to flow.\n\nIn a series circuit, components are connected end-to-end, so the same current flows through each. The total resistance is the sum: R_total = R_1 + R_2 + ... + R_n. The voltage divides across the resistors proportional to their resistance.\n\nIn a parallel circuit, components are connected across the same two nodes, so each has the same voltage. The total resistance follows: 1/R_total = 1/R_1 + 1/R_2 + ... + 1/R_n. The current divides among branches inversely proportional to their resistance.\n\nKirchhoff\'s laws are essential for analyzing complex circuits. The Junction Rule (KCL) states that the total current entering a junction equals the total current leaving it. The Loop Rule (KVL) states that the sum of all voltage changes around any closed loop is zero.',
        keyFormula: {
          expression: 'Series: R_total = R_1 + R_2 + ... ; Parallel: 1/R_total = 1/R_1 + 1/R_2 + ...',
          variables: [
            { symbol: 'R_total', meaning: 'Total equivalent resistance', unit: 'Ohm' },
            { symbol: 'R_1, R_2, ...', meaning: 'Individual resistances', unit: 'Ohm' },
          ],
        },
        example: {
          problem: 'Two resistors (6 Ohm and 3 Ohm) are connected in parallel. Find the total resistance.',
          steps: [
            '1/R_total = 1/R_1 + 1/R_2 = 1/6 + 1/3',
            '1/R_total = 1/6 + 2/6 = 3/6 = 1/2',
            'R_total = 2 Ohm',
          ],
          answer: 'The total resistance is 2 Ohms.',
        },
        funFact:
          'The first practical electrical circuit was built by Alessandro Volta in 1800 — the voltaic pile, an early battery made from stacked zinc and copper discs separated by brine-soaked cloth.',
      },
      {
        id: 'phys_ch3_t3',
        title: "Coulomb's Law",
        readTimeMin: 3,
        theory:
          "Coulomb's Law describes the electrostatic force between two point charges. The force is directly proportional to the product of the charges and inversely proportional to the square of the distance between them: F = k * |q_1 * q_2| / r^2, where k is Coulomb's constant (approximately 8.99 x 10^9 N*m^2/C^2).\n\nThe force is attractive if the charges have opposite signs and repulsive if they have the same sign. Like gravity, the electrostatic force follows an inverse square law — doubling the distance reduces the force to one quarter.\n\nCoulomb's Law can be expressed using the permittivity of free space: F = (1 / (4*pi*epsilon_0)) * |q_1 * q_2| / r^2, where epsilon_0 ≈ 8.854 x 10^-12 C^2/(N*m^2). This form is more common in advanced physics and connects to Maxwell's equations.",
        keyFormula: {
          expression: 'F = k * |q_1 * q_2| / r^2',
          variables: [
            { symbol: 'F', meaning: 'Electrostatic force', unit: 'N' },
            { symbol: 'k', meaning: "Coulomb's constant", unit: '8.99 x 10^9 N*m^2/C^2' },
            { symbol: 'q_1, q_2', meaning: 'Electric charges', unit: 'C (Coulombs)' },
            { symbol: 'r', meaning: 'Distance between charges', unit: 'm' },
          ],
        },
        example: {
          problem: 'Two charges of +3 uC and -5 uC are 0.2 m apart. Find the force between them.',
          steps: [
            'Convert microcoulombs: q_1 = 3 x 10^-6 C, q_2 = 5 x 10^-6 C',
            'F = k * |q_1 * q_2| / r^2 = 8.99 x 10^9 * (3 x 10^-6)(5 x 10^-6) / (0.2)^2',
            'F = 8.99 x 10^9 * 15 x 10^-12 / 0.04',
            'F = 0.13485 / 0.04 ≈ 3.37 N',
          ],
          answer: 'The force is approximately 3.37 N (attractive, since charges are opposite).',
        },
        funFact:
          'The electrostatic force between two charges is about 10^36 times stronger than the gravitational force between the same two objects — gravity is by far the weakest fundamental force.',
      },
    ],
  },

  // ─── Chapter 4: Optics ─────────────────────────────────────────
  {
    id: 'phys_ch4',
    subject: 'physics',
    number: 4,
    title: 'Optics',
    description:
      'Learn how light behaves through reflection, refraction, and its interaction with lenses and mirrors.',
    topics: [
      {
        id: 'phys_ch4_t1',
        title: 'Reflection',
        readTimeMin: 3,
        theory:
          'Reflection occurs when light bounces off a surface. The Law of Reflection states that the angle of incidence equals the angle of reflection, both measured from the normal (perpendicular) to the surface: theta_i = theta_r.\n\nSpecular reflection occurs on smooth surfaces like mirrors, where parallel rays remain parallel after reflection, producing clear images. Diffuse reflection occurs on rough surfaces, where parallel rays scatter in many directions, allowing us to see objects from any angle but producing no clear image.\n\nPlane mirrors form virtual, upright images that are the same size as the object and located the same distance behind the mirror as the object is in front. The image appears left-right reversed (laterally inverted). Curved mirrors (concave and convex) form images whose size, orientation, and position depend on the object\'s distance from the mirror.',
        keyFormula: {
          expression: 'theta_i = theta_r',
          variables: [
            { symbol: 'theta_i', meaning: 'Angle of incidence (from normal)', unit: 'degrees' },
            { symbol: 'theta_r', meaning: 'Angle of reflection (from normal)', unit: 'degrees' },
          ],
        },
        example: {
          problem: 'A light ray hits a plane mirror at 35 degrees from the surface. What is the angle of reflection from the normal?',
          steps: [
            'The angle from the surface is 35 degrees, so the angle from the normal is 90 - 35 = 55 degrees',
            'By the Law of Reflection: theta_r = theta_i = 55 degrees',
          ],
          answer: 'The angle of reflection from the normal is 55 degrees.',
        },
        funFact:
          'Archimedes supposedly used an array of polished shields to focus sunlight and set fire to Roman ships besieging Syracuse in 212 BCE — though modern experiments suggest this would have been extremely difficult.',
      },
      {
        id: 'phys_ch4_t2',
        title: 'Refraction',
        readTimeMin: 4,
        theory:
          "Refraction is the bending of light as it passes from one medium to another with a different optical density. This bending occurs because light travels at different speeds in different media. Snell's Law quantifies this: n_1 * sin(theta_1) = n_2 * sin(theta_2), where n is the refractive index of each medium.\n\nThe refractive index n of a medium is the ratio of the speed of light in vacuum to the speed of light in that medium: n = c / v. For example, the refractive index of water is about 1.33 and glass is about 1.5. A higher refractive index means light travels more slowly in that medium.\n\nWhen light passes from a denser to a less dense medium (e.g., glass to air), the refracted ray bends away from the normal. At a certain angle called the critical angle, the refracted ray travels along the surface. Beyond this angle, total internal reflection occurs — all light is reflected back into the denser medium. This principle makes fiber optics and diamonds sparkle.\n\nRefraction explains many everyday phenomena: the apparent bending of a straw in water, mirages on hot roads, and the splitting of white light into a spectrum by a prism (dispersion).",
        keyFormula: {
          expression: "n_1 * sin(theta_1) = n_2 * sin(theta_2)  (Snell's Law)",
          variables: [
            { symbol: 'n_1', meaning: 'Refractive index of medium 1' },
            { symbol: 'n_2', meaning: 'Refractive index of medium 2' },
            { symbol: 'theta_1', meaning: 'Angle of incidence', unit: 'degrees' },
            { symbol: 'theta_2', meaning: 'Angle of refraction', unit: 'degrees' },
          ],
        },
        example: {
          problem: 'Light passes from air (n = 1.00) into water (n = 1.33) at an angle of incidence of 45 degrees. Find the angle of refraction.',
          steps: [
            "Apply Snell's Law: n_1 * sin(theta_1) = n_2 * sin(theta_2)",
            '1.00 * sin(45) = 1.33 * sin(theta_2)',
            'sin(theta_2) = sin(45) / 1.33 = 0.7071 / 1.33 ≈ 0.5317',
            'theta_2 = arcsin(0.5317) ≈ 32.1 degrees',
          ],
          answer: 'The angle of refraction is approximately 32.1 degrees.',
        },
        funFact:
          'Diamonds have a very high refractive index (2.42) and a small critical angle (24.4 degrees), which causes extensive total internal reflection — this is what gives diamonds their brilliant sparkle.',
      },
      {
        id: 'phys_ch4_t3',
        title: 'Lenses & Mirrors',
        readTimeMin: 4,
        theory:
          'Lenses and curved mirrors focus or diverge light to form images. A converging (convex) lens brings parallel rays to a focal point, while a diverging (concave) lens spreads them apart. Similarly, a concave mirror converges light and a convex mirror diverges it.\n\nThe thin lens equation relates the object distance (d_o), image distance (d_i), and focal length (f): 1/f = 1/d_o + 1/d_i. The same equation applies to curved mirrors. The sign convention is important: for lenses, real images have positive d_i and virtual images have negative d_i.\n\nMagnification is the ratio of image height to object height: M = h_i / h_o = -d_i / d_o. If |M| > 1, the image is enlarged; if |M| < 1, it is diminished. A negative magnification means the image is inverted.\n\nApplications of lenses and mirrors include eyeglasses (correcting vision defects), microscopes and telescopes (magnifying distant or tiny objects), cameras, and projectors. The human eye itself contains a converging lens that focuses light onto the retina.',
        keyFormula: {
          expression: '1/f = 1/d_o + 1/d_i',
          variables: [
            { symbol: 'f', meaning: 'Focal length', unit: 'm' },
            { symbol: 'd_o', meaning: 'Object distance from lens/mirror', unit: 'm' },
            { symbol: 'd_i', meaning: 'Image distance from lens/mirror', unit: 'm' },
          ],
        },
        example: {
          problem: 'An object is placed 30 cm from a converging lens of focal length 10 cm. Where is the image formed?',
          steps: [
            '1/f = 1/d_o + 1/d_i',
            '1/10 = 1/30 + 1/d_i',
            '1/d_i = 1/10 - 1/30 = 3/30 - 1/30 = 2/30 = 1/15',
            'd_i = 15 cm',
          ],
          answer: 'The image is formed 15 cm from the lens (on the opposite side, real and inverted).',
        },
        funFact:
          'The Hubble Space Telescope had a mirror flaw of just 2 micrometers (1/50th of a human hair) that caused blurry images — NASA had to install corrective optics in 1993, like giving a space telescope glasses.',
      },
    ],
  },

  // ─── Chapter 5: Waves ──────────────────────────────────────────
  {
    id: 'phys_ch5',
    subject: 'physics',
    number: 5,
    title: 'Waves',
    description:
      'Study the properties of waves, from water ripples and sound to the Doppler effect.',
    topics: [
      {
        id: 'phys_ch5_t1',
        title: 'Wave Properties',
        readTimeMin: 3,
        theory:
          'A wave is a disturbance that transfers energy without transferring matter. Waves are characterized by their wavelength (lambda — distance between consecutive crests), frequency (f — number of complete cycles per second, measured in Hertz), amplitude (maximum displacement from equilibrium), and speed (v).\n\nThe fundamental wave equation relates speed, frequency, and wavelength: v = f * lambda. Since the speed of a wave depends on the medium, changing the medium changes the wavelength while the frequency remains constant.\n\nWaves are classified as transverse (displacement perpendicular to wave direction, like light and water surface waves) or longitudinal (displacement parallel to wave direction, like sound). Some waves, like seismic waves, can be both types.\n\nWave phenomena include superposition (waves can overlap and combine), interference (constructive when in phase, destructive when out of phase), diffraction (waves bending around obstacles), and standing waves (stationary patterns formed by interference of waves traveling in opposite directions).',
        keyFormula: {
          expression: 'v = f * lambda',
          variables: [
            { symbol: 'v', meaning: 'Wave speed', unit: 'm/s' },
            { symbol: 'f', meaning: 'Frequency', unit: 'Hz' },
            { symbol: 'lambda', meaning: 'Wavelength', unit: 'm' },
          ],
        },
        example: {
          problem: 'A wave has a frequency of 500 Hz and a wavelength of 0.68 m. What is its speed?',
          steps: [
            'v = f * lambda',
            'v = 500 * 0.68 = 340 m/s',
          ],
          answer: 'The wave speed is 340 m/s (approximately the speed of sound in air).',
        },
        funFact:
          'Ocean waves can travel thousands of kilometers across open water. Waves generated by storms near Antarctica have been detected arriving on the shores of Alaska, over 10,000 km away.',
      },
      {
        id: 'phys_ch5_t2',
        title: 'Sound Waves',
        readTimeMin: 3,
        theory:
          'Sound is a longitudinal mechanical wave that propagates through a medium (solid, liquid, or gas) via compressions and rarefactions of particles. Sound cannot travel through a vacuum because there are no particles to vibrate.\n\nThe speed of sound depends on the medium: approximately 343 m/s in air at 20 degrees C, about 1480 m/s in water, and about 5960 m/s in steel. Sound travels faster in denser or stiffer media because the particles can transfer energy more efficiently.\n\nThe pitch of a sound is determined by its frequency. Humans can typically hear frequencies between 20 Hz and 20,000 Hz. Below 20 Hz is infrasound (felt by elephants), and above 20,000 Hz is ultrasound (used by bats and medical imaging). The loudness of a sound corresponds to its amplitude and is measured in decibels (dB).\n\nResonance occurs when an object vibrates at its natural frequency due to an external stimulus. Musical instruments exploit resonance to amplify sound — a guitar string vibrates the air inside the body, and the body resonates to produce a louder, richer sound.',
        keyFormula: {
          expression: 'v_sound ≈ 331 + 0.6 * T (in air)',
          variables: [
            { symbol: 'v_sound', meaning: 'Speed of sound in air', unit: 'm/s' },
            { symbol: 'T', meaning: 'Air temperature', unit: 'degrees C' },
            { symbol: '331', meaning: 'Speed of sound at 0 degrees C', unit: 'm/s' },
          ],
        },
        example: {
          problem: 'What is the speed of sound in air at 25 degrees C?',
          steps: [
            'v = 331 + 0.6 * T',
            'v = 331 + 0.6 * 25 = 331 + 15 = 346 m/s',
          ],
          answer: 'The speed of sound at 25 degrees C is approximately 346 m/s.',
        },
        funFact:
          'The crack of a whip is actually a miniature sonic boom — the tip of the whip moves faster than the speed of sound, creating a shockwave.',
      },
      {
        id: 'phys_ch5_t3',
        title: 'Doppler Effect',
        readTimeMin: 4,
        theory:
          'The Doppler effect is the change in observed frequency (and wavelength) of a wave when the source and observer are in relative motion. When they move toward each other, the observed frequency increases (higher pitch for sound, blue shift for light). When they move apart, the observed frequency decreases (lower pitch, red shift).\n\nFor sound, the Doppler equation is: f_observed = f_source * (v + v_observer) / (v - v_source), where v is the speed of sound, v_observer is the speed of the observer (positive when moving toward the source), and v_source is the speed of the source (positive when moving toward the observer).\n\nThe Doppler effect for light is slightly different because light does not need a medium: f_observed = f_source * sqrt((1 + v/c) / (1 - v/c)) for motion along the line connecting source and observer. The red shift of distant galaxies, observed by Edwin Hubble, provided key evidence that the universe is expanding.\n\nPractical applications include police radar guns (measuring vehicle speed), weather radar (detecting storm motion), medical Doppler ultrasound (measuring blood flow), and astronomical measurements of star and galaxy velocities.',
        keyFormula: {
          expression: 'f_observed = f_source * (v + v_observer) / (v - v_source)',
          variables: [
            { symbol: 'f_observed', meaning: 'Frequency heard by the observer', unit: 'Hz' },
            { symbol: 'f_source', meaning: 'Frequency emitted by the source', unit: 'Hz' },
            { symbol: 'v', meaning: 'Speed of sound in the medium', unit: 'm/s' },
            { symbol: 'v_observer', meaning: 'Speed of observer (toward source is positive)', unit: 'm/s' },
            { symbol: 'v_source', meaning: 'Speed of source (toward observer is positive)', unit: 'm/s' },
          ],
        },
        example: {
          problem: 'An ambulance siren emits sound at 700 Hz and moves toward a stationary observer at 30 m/s. The speed of sound is 340 m/s. What frequency does the observer hear?',
          steps: [
            'f_observed = f_source * (v + v_observer) / (v - v_source)',
            'Observer is stationary: v_observer = 0. Source moves toward observer: v_source = 30 m/s',
            'f_observed = 700 * (340 + 0) / (340 - 30) = 700 * 340 / 310',
            'f_observed = 700 * 1.0968 ≈ 767.7 Hz',
          ],
          answer: 'The observer hears approximately 768 Hz.',
        },
        funFact:
          'The Doppler effect was first tested in 1845 by Dutch meteorologist Buys Ballot, who hired a train of musicians playing a single note while observers on the platform listened for the pitch change.',
      },
    ],
  },
];
