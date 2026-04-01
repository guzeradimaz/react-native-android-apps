import { Formula } from '../types';

export const allFormulas: Formula[] = [
  // ═══════════════════════════════════════════════════════════════
  //  MATH  (~15 formulas)
  // ═══════════════════════════════════════════════════════════════

  // ── Algebra ──
  {
    id: 'f_math_quad',
    name: 'Quadratic Formula',
    subject: 'math',
    category: 'Algebra',
    expression: 'x = (-b ± sqrt(b^2 - 4ac)) / (2a)',
    variables: [
      { symbol: 'a', name: 'Coefficient of x^2' },
      { symbol: 'b', name: 'Coefficient of x' },
      { symbol: 'c', name: 'Constant term' },
    ],
    description:
      'Gives the solutions to any quadratic equation of the form ax^2 + bx + c = 0.',
    whenToUse:
      'When solving a quadratic equation that cannot be easily factored or when you need exact solutions.',
    example: {
      problem: 'Solve 2x^2 + 3x - 2 = 0',
      solution:
        'x = (-3 ± sqrt(9 + 16)) / 4 = (-3 ± 5) / 4 → x = 0.5 or x = -2',
    },
    relatedIds: ['f_math_discrim', 'f_math_vieta'],
  },
  {
    id: 'f_math_discrim',
    name: 'Discriminant',
    subject: 'math',
    category: 'Algebra',
    expression: 'D = b^2 - 4ac',
    variables: [
      { symbol: 'D', name: 'Discriminant' },
      { symbol: 'a', name: 'Coefficient of x^2' },
      { symbol: 'b', name: 'Coefficient of x' },
      { symbol: 'c', name: 'Constant term' },
    ],
    description:
      'Determines the nature of the roots of a quadratic equation. D > 0: two distinct real roots, D = 0: one repeated root, D < 0: two complex roots.',
    whenToUse:
      'When you need to determine how many real solutions a quadratic equation has without fully solving it.',
    example: {
      problem: 'Find the discriminant of x^2 - 6x + 9 = 0',
      solution: 'D = (-6)^2 - 4(1)(9) = 36 - 36 = 0, so one repeated root.',
    },
    relatedIds: ['f_math_quad'],
  },
  {
    id: 'f_math_vieta',
    name: "Vieta's Formulas (Quadratic)",
    subject: 'math',
    category: 'Algebra',
    expression: 'x_1 + x_2 = -b/a ; x_1 * x_2 = c/a',
    variables: [
      { symbol: 'x_1, x_2', name: 'Roots of the quadratic' },
      { symbol: 'a, b, c', name: 'Coefficients of ax^2 + bx + c = 0' },
    ],
    description:
      'Relates the sum and product of the roots of a quadratic to its coefficients without finding the roots explicitly.',
    whenToUse:
      'When you need the sum or product of roots without solving the equation.',
    example: {
      problem: 'For x^2 - 5x + 6 = 0, find the sum and product of roots.',
      solution: 'Sum = 5/1 = 5, Product = 6/1 = 6. Roots are 2 and 3.',
    },
    relatedIds: ['f_math_quad', 'f_math_discrim'],
  },

  // ── Geometry ──
  {
    id: 'f_math_pyth',
    name: 'Pythagorean Theorem',
    subject: 'math',
    category: 'Geometry',
    expression: 'a^2 + b^2 = c^2',
    variables: [
      { symbol: 'a', name: 'Length of one leg' },
      { symbol: 'b', name: 'Length of the other leg' },
      { symbol: 'c', name: 'Length of the hypotenuse' },
    ],
    description:
      'In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides.',
    whenToUse:
      'When finding a missing side of a right triangle or checking if a triangle is right-angled.',
    example: {
      problem: 'Find the hypotenuse of a right triangle with legs 3 and 4.',
      solution: 'c = sqrt(3^2 + 4^2) = sqrt(9 + 16) = sqrt(25) = 5',
    },
    relatedIds: ['f_math_circle_area', 'f_math_heron'],
  },
  {
    id: 'f_math_circle_area',
    name: 'Area of a Circle',
    subject: 'math',
    category: 'Geometry',
    expression: 'A = pi * r^2',
    variables: [
      { symbol: 'A', name: 'Area', unit: 'units^2' },
      { symbol: 'r', name: 'Radius', unit: 'units' },
    ],
    description:
      'Calculates the area enclosed by a circle given its radius.',
    whenToUse: 'When calculating the area of circular shapes, cross-sections, or discs.',
    example: {
      problem: 'Find the area of a circle with radius 5 cm.',
      solution: 'A = pi * 5^2 = 25pi ≈ 78.54 cm^2',
    },
    relatedIds: ['f_math_pyth', 'f_math_sphere_vol'],
  },
  {
    id: 'f_math_sphere_vol',
    name: 'Volume of a Sphere',
    subject: 'math',
    category: 'Geometry',
    expression: 'V = (4/3) * pi * r^3',
    variables: [
      { symbol: 'V', name: 'Volume', unit: 'units^3' },
      { symbol: 'r', name: 'Radius', unit: 'units' },
    ],
    description: 'Calculates the volume enclosed by a sphere.',
    whenToUse: 'When finding volumes of spherical objects such as balls, planets, or bubbles.',
    example: {
      problem: 'Volume of a sphere with radius 3 m.',
      solution: 'V = (4/3) * pi * 27 = 36pi ≈ 113.1 m^3',
    },
    relatedIds: ['f_math_circle_area'],
  },
  {
    id: 'f_math_heron',
    name: "Heron's Formula",
    subject: 'math',
    category: 'Geometry',
    expression: 'A = sqrt(s(s-a)(s-b)(s-c)), s = (a+b+c)/2',
    variables: [
      { symbol: 'A', name: 'Area of the triangle' },
      { symbol: 's', name: 'Semi-perimeter' },
      { symbol: 'a, b, c', name: 'Side lengths' },
    ],
    description:
      "Calculates the area of a triangle given only the three side lengths, without needing the height.",
    whenToUse: 'When the height of a triangle is unknown but all three side lengths are given.',
    example: {
      problem: 'Find the area of a triangle with sides 5, 6, 7.',
      solution:
        's = 9, A = sqrt(9*4*3*2) = sqrt(216) ≈ 14.7 units^2',
    },
    relatedIds: ['f_math_pyth'],
  },

  // ── Trigonometry ──
  {
    id: 'f_math_sin',
    name: 'Sine Rule',
    subject: 'math',
    category: 'Trigonometry',
    expression: 'a/sin(A) = b/sin(B) = c/sin(C)',
    variables: [
      { symbol: 'a, b, c', name: 'Side lengths opposite angles A, B, C' },
      { symbol: 'A, B, C', name: 'Angles of the triangle' },
    ],
    description:
      'Relates sides and opposite angles of any triangle (not just right triangles).',
    whenToUse:
      'When you know two angles and one side, or two sides and a non-included angle.',
    example: {
      problem: 'In triangle ABC, a = 8, A = 30°, B = 45°. Find b.',
      solution:
        'b = 8 * sin(45°)/sin(30°) = 8 * 0.7071/0.5 ≈ 11.31',
    },
    relatedIds: ['f_math_cos_rule', 'f_math_pyth_id'],
  },
  {
    id: 'f_math_cos_rule',
    name: 'Cosine Rule',
    subject: 'math',
    category: 'Trigonometry',
    expression: 'c^2 = a^2 + b^2 - 2ab*cos(C)',
    variables: [
      { symbol: 'a, b', name: 'Two sides of the triangle' },
      { symbol: 'c', name: 'Side opposite angle C' },
      { symbol: 'C', name: 'Included angle' },
    ],
    description:
      'Generalizes the Pythagorean theorem to any triangle. Reduces to a^2 + b^2 = c^2 when C = 90°.',
    whenToUse:
      'When you know two sides and the included angle, or all three sides and need an angle.',
    example: {
      problem: 'Sides a = 5, b = 7, angle C = 60°. Find c.',
      solution:
        'c^2 = 25 + 49 - 2(5)(7)cos(60°) = 74 - 35 = 39 → c ≈ 6.24',
    },
    relatedIds: ['f_math_sin', 'f_math_pyth'],
  },
  {
    id: 'f_math_pyth_id',
    name: 'Pythagorean Identity',
    subject: 'math',
    category: 'Trigonometry',
    expression: 'sin^2(theta) + cos^2(theta) = 1',
    variables: [
      { symbol: 'theta', name: 'Any angle' },
    ],
    description:
      'The fundamental trigonometric identity, derived from the unit circle and the Pythagorean theorem.',
    whenToUse:
      'When simplifying trigonometric expressions or finding one trig function given another.',
    example: {
      problem: 'If cos(theta) = 0.6, find sin(theta) (first quadrant).',
      solution: 'sin^2 = 1 - 0.36 = 0.64 → sin(theta) = 0.8',
    },
    relatedIds: ['f_math_sin', 'f_math_cos_rule'],
  },

  // ── Sequences ──
  {
    id: 'f_math_arith_sum',
    name: 'Arithmetic Series Sum',
    subject: 'math',
    category: 'Sequences',
    expression: 'S_n = n/2 * (a_1 + a_n)',
    variables: [
      { symbol: 'S_n', name: 'Sum of the first n terms' },
      { symbol: 'n', name: 'Number of terms' },
      { symbol: 'a_1', name: 'First term' },
      { symbol: 'a_n', name: 'Last (nth) term' },
    ],
    description:
      'Sum of an arithmetic series by pairing the first and last terms.',
    whenToUse: 'When summing a sequence with a constant difference between consecutive terms.',
    example: {
      problem: 'Sum 1 + 2 + 3 + ... + 100.',
      solution: 'S = 100/2 * (1 + 100) = 50 * 101 = 5050',
    },
    relatedIds: ['f_math_geom_sum'],
  },
  {
    id: 'f_math_geom_sum',
    name: 'Geometric Series Sum',
    subject: 'math',
    category: 'Sequences',
    expression: 'S_n = a_1 * (1 - r^n) / (1 - r)',
    variables: [
      { symbol: 'S_n', name: 'Sum of the first n terms' },
      { symbol: 'a_1', name: 'First term' },
      { symbol: 'r', name: 'Common ratio (r ≠ 1)' },
      { symbol: 'n', name: 'Number of terms' },
    ],
    description:
      'Sum of a finite geometric series with common ratio r.',
    whenToUse:
      'When summing a sequence where each term is a fixed multiple of the previous one.',
    example: {
      problem: 'Sum: 3 + 6 + 12 + 24 + 48.',
      solution: 'S = 3(1 - 2^5)/(1 - 2) = 3(-31)/(-1) = 93',
    },
    relatedIds: ['f_math_arith_sum', 'f_math_geom_inf'],
  },
  {
    id: 'f_math_geom_inf',
    name: 'Infinite Geometric Series',
    subject: 'math',
    category: 'Sequences',
    expression: 'S = a_1 / (1 - r), |r| < 1',
    variables: [
      { symbol: 'S', name: 'Sum to infinity' },
      { symbol: 'a_1', name: 'First term' },
      { symbol: 'r', name: 'Common ratio (|r| < 1)' },
    ],
    description: 'The sum of an infinite geometric series that converges when |r| < 1.',
    whenToUse: 'When a geometric series goes to infinity and the ratio is between -1 and 1.',
    example: {
      problem: 'Find the sum: 1 + 1/2 + 1/4 + 1/8 + ...',
      solution: 'S = 1 / (1 - 0.5) = 1 / 0.5 = 2',
    },
    relatedIds: ['f_math_geom_sum'],
  },

  // ── Probability ──
  {
    id: 'f_math_comb',
    name: 'Combinations',
    subject: 'math',
    category: 'Probability',
    expression: 'C(n, r) = n! / (r! * (n - r)!)',
    variables: [
      { symbol: 'n', name: 'Total items' },
      { symbol: 'r', name: 'Items chosen' },
    ],
    description:
      'The number of ways to choose r items from n without regard to order.',
    whenToUse: 'When selecting a group from a larger set and order does not matter.',
    example: {
      problem: 'How many ways to choose 3 from 10?',
      solution: 'C(10,3) = 10!/(3!*7!) = 720/6 = 120',
    },
    relatedIds: ['f_math_perm'],
  },
  {
    id: 'f_math_perm',
    name: 'Permutations',
    subject: 'math',
    category: 'Probability',
    expression: 'P(n, r) = n! / (n - r)!',
    variables: [
      { symbol: 'n', name: 'Total items' },
      { symbol: 'r', name: 'Items arranged' },
    ],
    description:
      'The number of ordered arrangements of r items chosen from n.',
    whenToUse: 'When the order of selection matters.',
    example: {
      problem: 'How many 3-letter codes from 26 letters (no repeats)?',
      solution: 'P(26,3) = 26*25*24 = 15600',
    },
    relatedIds: ['f_math_comb'],
  },

  // ═══════════════════════════════════════════════════════════════
  //  PHYSICS  (~15 formulas)
  // ═══════════════════════════════════════════════════════════════

  // ── Mechanics ──
  {
    id: 'f_phys_newton2',
    name: "Newton's Second Law",
    subject: 'physics',
    category: 'Mechanics',
    expression: 'F = m * a',
    variables: [
      { symbol: 'F', name: 'Net force', unit: 'N' },
      { symbol: 'm', name: 'Mass', unit: 'kg' },
      { symbol: 'a', name: 'Acceleration', unit: 'm/s^2' },
    ],
    description: 'The net force on an object equals its mass times its acceleration.',
    whenToUse: 'When relating force, mass, and acceleration for any object.',
    example: {
      problem: 'What force accelerates a 5 kg object at 3 m/s^2?',
      solution: 'F = 5 * 3 = 15 N',
    },
    relatedIds: ['f_phys_ke', 'f_phys_work'],
  },
  {
    id: 'f_phys_ke',
    name: 'Kinetic Energy',
    subject: 'physics',
    category: 'Mechanics',
    expression: 'KE = (1/2) * m * v^2',
    variables: [
      { symbol: 'KE', name: 'Kinetic energy', unit: 'J' },
      { symbol: 'm', name: 'Mass', unit: 'kg' },
      { symbol: 'v', name: 'Velocity', unit: 'm/s' },
    ],
    description: 'The energy an object possesses due to its motion.',
    whenToUse: 'When calculating the energy of a moving object or applying conservation of energy.',
    example: {
      problem: 'KE of a 4 kg object moving at 10 m/s.',
      solution: 'KE = 0.5 * 4 * 100 = 200 J',
    },
    relatedIds: ['f_phys_pe', 'f_phys_work'],
  },
  {
    id: 'f_phys_pe',
    name: 'Gravitational Potential Energy',
    subject: 'physics',
    category: 'Mechanics',
    expression: 'PE = m * g * h',
    variables: [
      { symbol: 'PE', name: 'Potential energy', unit: 'J' },
      { symbol: 'm', name: 'Mass', unit: 'kg' },
      { symbol: 'g', name: 'Gravitational acceleration', unit: '9.8 m/s^2' },
      { symbol: 'h', name: 'Height above reference', unit: 'm' },
    ],
    description:
      'The energy stored in an object due to its height in a gravitational field.',
    whenToUse: 'When an object is raised or lowered in a gravitational field.',
    example: {
      problem: 'PE of a 2 kg book on a 3 m shelf.',
      solution: 'PE = 2 * 9.8 * 3 = 58.8 J',
    },
    relatedIds: ['f_phys_ke'],
  },
  {
    id: 'f_phys_work',
    name: 'Work',
    subject: 'physics',
    category: 'Mechanics',
    expression: 'W = F * d * cos(theta)',
    variables: [
      { symbol: 'W', name: 'Work done', unit: 'J' },
      { symbol: 'F', name: 'Applied force', unit: 'N' },
      { symbol: 'd', name: 'Displacement', unit: 'm' },
      { symbol: 'theta', name: 'Angle between force and displacement' },
    ],
    description:
      'Work done by a force on an object through a displacement.',
    whenToUse: 'When a force moves an object through a distance.',
    example: {
      problem: '50 N force over 4 m at 0° angle.',
      solution: 'W = 50 * 4 * cos(0) = 200 J',
    },
    relatedIds: ['f_phys_newton2', 'f_phys_ke'],
  },
  {
    id: 'f_phys_kinematics',
    name: 'Kinematic Equation',
    subject: 'physics',
    category: 'Mechanics',
    expression: 'v^2 = u^2 + 2*a*s',
    variables: [
      { symbol: 'v', name: 'Final velocity', unit: 'm/s' },
      { symbol: 'u', name: 'Initial velocity', unit: 'm/s' },
      { symbol: 'a', name: 'Acceleration', unit: 'm/s^2' },
      { symbol: 's', name: 'Displacement', unit: 'm' },
    ],
    description:
      'Relates initial and final velocities to acceleration and displacement (no time variable).',
    whenToUse: 'When time is not given or not needed in a kinematics problem.',
    example: {
      problem: 'A car accelerates from 10 m/s at 2 m/s^2 over 50 m. Final speed?',
      solution: 'v^2 = 100 + 200 = 300 → v ≈ 17.3 m/s',
    },
    relatedIds: ['f_phys_newton2'],
  },

  // ── Thermodynamics ──
  {
    id: 'f_phys_heat',
    name: 'Heat Transfer',
    subject: 'physics',
    category: 'Thermodynamics',
    expression: 'Q = m * c * delta(T)',
    variables: [
      { symbol: 'Q', name: 'Heat energy', unit: 'J' },
      { symbol: 'm', name: 'Mass', unit: 'kg' },
      { symbol: 'c', name: 'Specific heat capacity', unit: 'J/(kg*K)' },
      { symbol: 'delta(T)', name: 'Temperature change', unit: 'K' },
    ],
    description:
      'Calculates heat gained or lost when a substance changes temperature.',
    whenToUse: 'When heating or cooling a substance and calculating energy exchange.',
    example: {
      problem: 'Heat to raise 0.5 kg water by 20 K (c = 4186).',
      solution: 'Q = 0.5 * 4186 * 20 = 41860 J',
    },
    relatedIds: ['f_phys_ideal_gas'],
  },
  {
    id: 'f_phys_ideal_gas',
    name: 'Ideal Gas Law',
    subject: 'physics',
    category: 'Thermodynamics',
    expression: 'PV = nRT',
    variables: [
      { symbol: 'P', name: 'Pressure', unit: 'Pa' },
      { symbol: 'V', name: 'Volume', unit: 'm^3' },
      { symbol: 'n', name: 'Moles', unit: 'mol' },
      { symbol: 'R', name: 'Gas constant', unit: '8.314 J/(mol*K)' },
      { symbol: 'T', name: 'Temperature', unit: 'K' },
    ],
    description:
      'Relates pressure, volume, temperature, and amount for an ideal gas.',
    whenToUse: 'When analyzing the state of a gas or changes between states.',
    example: {
      problem: 'Volume of 1 mol gas at 273 K and 101325 Pa?',
      solution: 'V = nRT/P = (1)(8.314)(273)/101325 ≈ 0.0224 m^3 = 22.4 L',
    },
    relatedIds: ['f_phys_heat', 'f_chem_ideal_gas'],
  },
  {
    id: 'f_phys_entropy',
    name: 'Entropy Change',
    subject: 'physics',
    category: 'Thermodynamics',
    expression: 'delta(S) = Q / T',
    variables: [
      { symbol: 'delta(S)', name: 'Entropy change', unit: 'J/K' },
      { symbol: 'Q', name: 'Heat transferred (reversibly)', unit: 'J' },
      { symbol: 'T', name: 'Absolute temperature', unit: 'K' },
    ],
    description:
      'Change in entropy for a reversible isothermal process.',
    whenToUse: 'When calculating disorder change in a system at constant temperature.',
    example: {
      problem: 'Entropy change when 1000 J added at 500 K.',
      solution: 'delta(S) = 1000/500 = 2 J/K',
    },
    relatedIds: ['f_phys_heat'],
  },

  // ── Electricity ──
  {
    id: 'f_phys_ohm',
    name: "Ohm's Law",
    subject: 'physics',
    category: 'Electricity',
    expression: 'V = I * R',
    variables: [
      { symbol: 'V', name: 'Voltage', unit: 'V' },
      { symbol: 'I', name: 'Current', unit: 'A' },
      { symbol: 'R', name: 'Resistance', unit: 'Ohm' },
    ],
    description: 'The voltage across a conductor is proportional to the current through it.',
    whenToUse: 'When relating voltage, current, and resistance in circuits.',
    example: {
      problem: 'Current through a 10 Ohm resistor with 5 V across it.',
      solution: 'I = V/R = 5/10 = 0.5 A',
    },
    relatedIds: ['f_phys_power_elec', 'f_phys_coulomb'],
  },
  {
    id: 'f_phys_power_elec',
    name: 'Electrical Power',
    subject: 'physics',
    category: 'Electricity',
    expression: 'P = V * I = I^2 * R = V^2 / R',
    variables: [
      { symbol: 'P', name: 'Power', unit: 'W' },
      { symbol: 'V', name: 'Voltage', unit: 'V' },
      { symbol: 'I', name: 'Current', unit: 'A' },
      { symbol: 'R', name: 'Resistance', unit: 'Ohm' },
    ],
    description: 'The rate at which electrical energy is dissipated or consumed.',
    whenToUse: 'When calculating energy consumption or heat dissipation in circuits.',
    example: {
      problem: 'Power consumed by a 100 Ohm resistor with 2 A flowing.',
      solution: 'P = I^2 * R = 4 * 100 = 400 W',
    },
    relatedIds: ['f_phys_ohm'],
  },
  {
    id: 'f_phys_coulomb',
    name: "Coulomb's Law",
    subject: 'physics',
    category: 'Electricity',
    expression: 'F = k * |q_1 * q_2| / r^2',
    variables: [
      { symbol: 'F', name: 'Electrostatic force', unit: 'N' },
      { symbol: 'k', name: "Coulomb's constant", unit: '8.99 x 10^9 N*m^2/C^2' },
      { symbol: 'q_1, q_2', name: 'Charges', unit: 'C' },
      { symbol: 'r', name: 'Distance between charges', unit: 'm' },
    ],
    description:
      'The electrostatic force between two point charges.',
    whenToUse: 'When calculating the force between charged particles or objects.',
    example: {
      problem: 'Force between +2 uC and -3 uC charges 0.1 m apart.',
      solution:
        'F = 8.99e9 * 6e-12 / 0.01 = 5.394 N (attractive)',
    },
    relatedIds: ['f_phys_ohm'],
  },

  // ── Optics ──
  {
    id: 'f_phys_snell',
    name: "Snell's Law",
    subject: 'physics',
    category: 'Optics',
    expression: 'n_1 * sin(theta_1) = n_2 * sin(theta_2)',
    variables: [
      { symbol: 'n_1, n_2', name: 'Refractive indices' },
      { symbol: 'theta_1', name: 'Angle of incidence' },
      { symbol: 'theta_2', name: 'Angle of refraction' },
    ],
    description:
      'Relates the angles of incidence and refraction when light passes between two media.',
    whenToUse: 'When light crosses a boundary between different media.',
    example: {
      problem: 'Light from air (n=1) enters glass (n=1.5) at 30°.',
      solution: 'sin(theta_2) = sin(30°)/1.5 = 0.333 → theta_2 ≈ 19.5°',
    },
    relatedIds: ['f_phys_lens'],
  },
  {
    id: 'f_phys_lens',
    name: 'Thin Lens Equation',
    subject: 'physics',
    category: 'Optics',
    expression: '1/f = 1/d_o + 1/d_i',
    variables: [
      { symbol: 'f', name: 'Focal length', unit: 'm' },
      { symbol: 'd_o', name: 'Object distance', unit: 'm' },
      { symbol: 'd_i', name: 'Image distance', unit: 'm' },
    ],
    description:
      'Relates the focal length of a lens or mirror to object and image distances.',
    whenToUse: 'When locating the image formed by a lens or curved mirror.',
    example: {
      problem: 'Object 20 cm from a lens of focal length 15 cm.',
      solution: '1/d_i = 1/15 - 1/20 = 1/60 → d_i = 60 cm',
    },
    relatedIds: ['f_phys_snell'],
  },

  // ── Waves ──
  {
    id: 'f_phys_wave',
    name: 'Wave Equation',
    subject: 'physics',
    category: 'Waves',
    expression: 'v = f * lambda',
    variables: [
      { symbol: 'v', name: 'Wave speed', unit: 'm/s' },
      { symbol: 'f', name: 'Frequency', unit: 'Hz' },
      { symbol: 'lambda', name: 'Wavelength', unit: 'm' },
    ],
    description:
      'Relates the speed, frequency, and wavelength of any wave.',
    whenToUse: 'When analyzing any type of wave (sound, light, water, etc.).',
    example: {
      problem: 'Wavelength of a 440 Hz sound wave at 340 m/s.',
      solution: 'lambda = 340/440 ≈ 0.773 m',
    },
    relatedIds: ['f_phys_doppler'],
  },
  {
    id: 'f_phys_doppler',
    name: 'Doppler Effect (Sound)',
    subject: 'physics',
    category: 'Waves',
    expression: 'f_obs = f_src * (v + v_obs) / (v - v_src)',
    variables: [
      { symbol: 'f_obs', name: 'Observed frequency', unit: 'Hz' },
      { symbol: 'f_src', name: 'Source frequency', unit: 'Hz' },
      { symbol: 'v', name: 'Speed of sound', unit: 'm/s' },
      { symbol: 'v_obs', name: 'Observer speed (toward source +)', unit: 'm/s' },
      { symbol: 'v_src', name: 'Source speed (toward observer +)', unit: 'm/s' },
    ],
    description:
      'Calculates the perceived frequency shift when source and observer are moving relative to each other.',
    whenToUse: 'When a sound source or observer is in motion (sirens, vehicles, etc.).',
    example: {
      problem: 'Siren at 500 Hz, source approaching at 20 m/s, v = 340 m/s.',
      solution: 'f_obs = 500 * 340/(340-20) = 500 * 1.0625 ≈ 531 Hz',
    },
    relatedIds: ['f_phys_wave'],
  },

  // ═══════════════════════════════════════════════════════════════
  //  CHEMISTRY  (~15 formulas)
  // ═══════════════════════════════════════════════════════════════

  // ── Stoichiometry ──
  {
    id: 'f_chem_moles',
    name: 'Moles from Mass',
    subject: 'chemistry',
    category: 'Stoichiometry',
    expression: 'n = mass / M',
    variables: [
      { symbol: 'n', name: 'Number of moles', unit: 'mol' },
      { symbol: 'mass', name: 'Mass of substance', unit: 'g' },
      { symbol: 'M', name: 'Molar mass', unit: 'g/mol' },
    ],
    description:
      'Converts mass of a substance to the number of moles.',
    whenToUse: 'When converting between mass and moles for any chemical calculation.',
    example: {
      problem: 'Moles in 44 g of CO_2 (M = 44 g/mol).',
      solution: 'n = 44/44 = 1 mol',
    },
    relatedIds: ['f_chem_avogadro', 'f_chem_percent_yield'],
  },
  {
    id: 'f_chem_avogadro',
    name: "Avogadro's Number",
    subject: 'chemistry',
    category: 'Stoichiometry',
    expression: 'N = n * N_A (N_A = 6.022 x 10^23 mol^-1)',
    variables: [
      { symbol: 'N', name: 'Number of particles' },
      { symbol: 'n', name: 'Number of moles', unit: 'mol' },
      { symbol: 'N_A', name: "Avogadro's constant", unit: '6.022 x 10^23 mol^-1' },
    ],
    description:
      'Converts moles to the actual number of atoms, molecules, or formula units.',
    whenToUse: 'When you need the number of particles rather than moles.',
    example: {
      problem: 'How many molecules in 2 mol of water?',
      solution: 'N = 2 * 6.022e23 = 1.204 x 10^24 molecules',
    },
    relatedIds: ['f_chem_moles'],
  },
  {
    id: 'f_chem_percent_yield',
    name: 'Percent Yield',
    subject: 'chemistry',
    category: 'Stoichiometry',
    expression: '% yield = (actual yield / theoretical yield) * 100',
    variables: [
      { symbol: '% yield', name: 'Percent yield' },
      { symbol: 'actual yield', name: 'Experimentally obtained mass', unit: 'g' },
      { symbol: 'theoretical yield', name: 'Maximum possible mass from stoichiometry', unit: 'g' },
    ],
    description:
      'Measures the efficiency of a chemical reaction.',
    whenToUse: 'When comparing the actual product obtained to the theoretical maximum.',
    example: {
      problem: 'Theoretical yield 10 g, actual yield 8.5 g.',
      solution: '% yield = (8.5/10) * 100 = 85%',
    },
    relatedIds: ['f_chem_moles'],
  },

  // ── Gas Laws ──
  {
    id: 'f_chem_ideal_gas',
    name: 'Ideal Gas Law',
    subject: 'chemistry',
    category: 'Gas Laws',
    expression: 'PV = nRT',
    variables: [
      { symbol: 'P', name: 'Pressure', unit: 'atm' },
      { symbol: 'V', name: 'Volume', unit: 'L' },
      { symbol: 'n', name: 'Moles', unit: 'mol' },
      { symbol: 'R', name: 'Gas constant', unit: '0.0821 L*atm/(mol*K)' },
      { symbol: 'T', name: 'Temperature', unit: 'K' },
    ],
    description: 'Relates the four state variables of an ideal gas.',
    whenToUse: 'When working with gases and knowing three of P, V, n, T.',
    example: {
      problem: 'Volume of 3 mol at 1 atm and 273 K?',
      solution: 'V = nRT/P = 3(0.0821)(273)/1 ≈ 67.2 L',
    },
    relatedIds: ['f_chem_boyle', 'f_chem_charles', 'f_phys_ideal_gas'],
  },
  {
    id: 'f_chem_boyle',
    name: "Boyle's Law",
    subject: 'chemistry',
    category: 'Gas Laws',
    expression: 'P_1 * V_1 = P_2 * V_2 (constant T, n)',
    variables: [
      { symbol: 'P_1, V_1', name: 'Initial pressure and volume' },
      { symbol: 'P_2, V_2', name: 'Final pressure and volume' },
    ],
    description:
      'At constant temperature and amount, pressure and volume are inversely proportional.',
    whenToUse: 'When temperature is constant and pressure or volume changes.',
    example: {
      problem: '2 atm, 5 L gas compressed to 1 L. New pressure?',
      solution: 'P_2 = (2 * 5) / 1 = 10 atm',
    },
    relatedIds: ['f_chem_charles', 'f_chem_ideal_gas'],
  },
  {
    id: 'f_chem_charles',
    name: "Charles's Law",
    subject: 'chemistry',
    category: 'Gas Laws',
    expression: 'V_1 / T_1 = V_2 / T_2 (constant P, n)',
    variables: [
      { symbol: 'V_1, T_1', name: 'Initial volume and temperature (K)' },
      { symbol: 'V_2, T_2', name: 'Final volume and temperature (K)' },
    ],
    description:
      'At constant pressure and amount, volume is directly proportional to absolute temperature.',
    whenToUse: 'When pressure is constant and temperature or volume changes.',
    example: {
      problem: '10 L at 300 K. Volume at 450 K?',
      solution: 'V_2 = 10 * 450/300 = 15 L',
    },
    relatedIds: ['f_chem_boyle', 'f_chem_ideal_gas'],
  },
  {
    id: 'f_chem_dalton',
    name: "Dalton's Law of Partial Pressures",
    subject: 'chemistry',
    category: 'Gas Laws',
    expression: 'P_total = P_1 + P_2 + ... + P_n',
    variables: [
      { symbol: 'P_total', name: 'Total pressure of the mixture', unit: 'atm' },
      { symbol: 'P_1, P_2, ...', name: 'Partial pressures of individual gases', unit: 'atm' },
    ],
    description:
      'The total pressure of a gas mixture equals the sum of the partial pressures of each gas.',
    whenToUse: 'When dealing with gas mixtures or collecting a gas over water.',
    example: {
      problem: 'N_2 at 0.6 atm, O_2 at 0.3 atm, CO_2 at 0.1 atm. Total?',
      solution: 'P_total = 0.6 + 0.3 + 0.1 = 1.0 atm',
    },
    relatedIds: ['f_chem_ideal_gas'],
  },

  // ── Solutions ──
  {
    id: 'f_chem_molarity',
    name: 'Molarity',
    subject: 'chemistry',
    category: 'Solutions',
    expression: 'M = n / V',
    variables: [
      { symbol: 'M', name: 'Molarity', unit: 'mol/L' },
      { symbol: 'n', name: 'Moles of solute', unit: 'mol' },
      { symbol: 'V', name: 'Volume of solution', unit: 'L' },
    ],
    description: 'Concentration expressed as moles of solute per liter of solution.',
    whenToUse: 'When preparing or analyzing solutions of known concentration.',
    example: {
      problem: '0.5 mol NaOH in 250 mL solution. Molarity?',
      solution: 'M = 0.5 / 0.25 = 2 M',
    },
    relatedIds: ['f_chem_dilution', 'f_chem_ph'],
  },
  {
    id: 'f_chem_dilution',
    name: 'Dilution Formula',
    subject: 'chemistry',
    category: 'Solutions',
    expression: 'M_1 * V_1 = M_2 * V_2',
    variables: [
      { symbol: 'M_1, V_1', name: 'Initial molarity and volume' },
      { symbol: 'M_2, V_2', name: 'Final molarity and volume' },
    ],
    description:
      'Relates concentrations and volumes before and after dilution. The moles of solute stay constant.',
    whenToUse: 'When diluting a concentrated solution to a lower concentration.',
    example: {
      problem: 'Dilute 50 mL of 6 M HCl to 2 M. What final volume?',
      solution: 'V_2 = (6 * 50) / 2 = 150 mL',
    },
    relatedIds: ['f_chem_molarity'],
  },
  {
    id: 'f_chem_ph',
    name: 'pH Formula',
    subject: 'chemistry',
    category: 'Solutions',
    expression: 'pH = -log[H^+]',
    variables: [
      { symbol: 'pH', name: 'Measure of acidity' },
      { symbol: '[H^+]', name: 'Hydrogen ion concentration', unit: 'mol/L' },
    ],
    description:
      'Defines the pH scale. Low pH = acidic, pH 7 = neutral, high pH = basic.',
    whenToUse: 'When measuring or calculating the acidity of a solution.',
    example: {
      problem: 'pH of a solution with [H^+] = 10^-4 M.',
      solution: 'pH = -log(10^-4) = 4',
    },
    relatedIds: ['f_chem_molarity'],
  },

  // ── Electrochemistry ──
  {
    id: 'f_chem_faraday',
    name: "Faraday's Law of Electrolysis",
    subject: 'chemistry',
    category: 'Electrochemistry',
    expression: 'm = (M * I * t) / (n * F)',
    variables: [
      { symbol: 'm', name: 'Mass deposited', unit: 'g' },
      { symbol: 'M', name: 'Molar mass', unit: 'g/mol' },
      { symbol: 'I', name: 'Current', unit: 'A' },
      { symbol: 't', name: 'Time', unit: 's' },
      { symbol: 'n', name: 'Number of electrons transferred per ion' },
      { symbol: 'F', name: "Faraday's constant", unit: '96485 C/mol' },
    ],
    description:
      'Relates the mass of substance deposited at an electrode to the current and time.',
    whenToUse: 'When calculating mass deposited or dissolved during electrolysis.',
    example: {
      problem: 'Mass of Cu deposited with 2 A for 1 hour (M = 63.5, n = 2).',
      solution: 'm = (63.5 * 2 * 3600) / (2 * 96485) ≈ 2.37 g',
    },
    relatedIds: ['f_chem_nernst'],
  },
  {
    id: 'f_chem_nernst',
    name: 'Nernst Equation',
    subject: 'chemistry',
    category: 'Electrochemistry',
    expression: 'E = E° - (RT / nF) * ln(Q)',
    variables: [
      { symbol: 'E', name: 'Cell potential', unit: 'V' },
      { symbol: 'E°', name: 'Standard cell potential', unit: 'V' },
      { symbol: 'R', name: 'Gas constant', unit: '8.314 J/(mol*K)' },
      { symbol: 'T', name: 'Temperature', unit: 'K' },
      { symbol: 'n', name: 'Electrons transferred' },
      { symbol: 'F', name: "Faraday's constant", unit: '96485 C/mol' },
      { symbol: 'Q', name: 'Reaction quotient' },
    ],
    description:
      'Calculates the cell potential under non-standard conditions.',
    whenToUse: 'When concentrations differ from standard conditions (1 M, 1 atm).',
    example: {
      problem: 'E° = 1.10 V, n = 2, Q = 0.01 at 298 K.',
      solution: 'E = 1.10 - (0.02569/2)*ln(0.01) = 1.10 + 0.059 ≈ 1.16 V',
    },
    relatedIds: ['f_chem_faraday'],
  },

  // ── Thermochemistry ──
  {
    id: 'f_chem_hess',
    name: "Hess's Law",
    subject: 'chemistry',
    category: 'Thermochemistry',
    expression: 'delta(H)_rxn = sum(delta(H)_f products) - sum(delta(H)_f reactants)',
    variables: [
      { symbol: 'delta(H)_rxn', name: 'Enthalpy change of reaction', unit: 'kJ/mol' },
      { symbol: 'delta(H)_f', name: 'Standard enthalpy of formation', unit: 'kJ/mol' },
    ],
    description:
      "The enthalpy change of a reaction can be calculated from standard enthalpies of formation.",
    whenToUse:
      'When calculating the heat released or absorbed by a reaction using tabulated formation enthalpies.',
    example: {
      problem: 'CH_4 + 2O_2 -> CO_2 + 2H_2O. Given formation enthalpies: CH_4 = -74.8, CO_2 = -393.5, H_2O = -285.8 kJ/mol.',
      solution:
        'delta(H) = [(-393.5) + 2(-285.8)] - [(-74.8) + 0] = -890.3 kJ/mol',
    },
    relatedIds: ['f_chem_gibbs'],
  },
  {
    id: 'f_chem_gibbs',
    name: 'Gibbs Free Energy',
    subject: 'chemistry',
    category: 'Thermochemistry',
    expression: 'delta(G) = delta(H) - T * delta(S)',
    variables: [
      { symbol: 'delta(G)', name: 'Gibbs free energy change', unit: 'kJ' },
      { symbol: 'delta(H)', name: 'Enthalpy change', unit: 'kJ' },
      { symbol: 'T', name: 'Temperature', unit: 'K' },
      { symbol: 'delta(S)', name: 'Entropy change', unit: 'kJ/K' },
    ],
    description:
      'Determines whether a reaction is spontaneous (delta(G) < 0) under given conditions.',
    whenToUse: 'When predicting spontaneity or equilibrium of a chemical process.',
    example: {
      problem: 'delta(H) = -100 kJ, delta(S) = 0.2 kJ/K, T = 298 K.',
      solution: 'delta(G) = -100 - 298(0.2) = -100 - 59.6 = -159.6 kJ (spontaneous)',
    },
    relatedIds: ['f_chem_hess'],
  },
];
