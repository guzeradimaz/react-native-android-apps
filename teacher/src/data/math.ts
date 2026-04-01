import { Chapter } from '../types';

export const mathChapters: Chapter[] = [
  // ─── Chapter 1: Algebra Basics ──────────────────────────────────
  {
    id: 'math_ch1',
    subject: 'math',
    number: 1,
    title: 'Algebra Basics',
    description:
      'Build a strong foundation in algebra by mastering equations, inequalities, and systems of equations.',
    topics: [
      {
        id: 'math_ch1_t1',
        title: 'Linear Equations',
        readTimeMin: 3,
        theory:
          'A linear equation is an equation in which the highest power of the variable is one. The general form of a linear equation in one variable is ax + b = 0, where a and b are constants and a is not equal to zero. Solving a linear equation means finding the value of the variable that makes the equation true.\n\nTo solve a linear equation, we use inverse operations to isolate the variable on one side of the equation. We add or subtract the same value from both sides and then multiply or divide both sides by the same non-zero value. The goal is to arrive at the form x = some number.\n\nLinear equations have exactly one solution when a is not zero. They model many real-world relationships such as distance-time problems at constant speed, cost calculations with a fixed rate, and unit conversions. Recognizing a linear relationship is often the first step in mathematical modeling.',
        keyFormula: {
          expression: 'ax + b = 0  =>  x = -b/a',
          variables: [
            { symbol: 'a', meaning: 'Coefficient of x (slope)', unit: undefined },
            { symbol: 'b', meaning: 'Constant term (y-intercept shift)', unit: undefined },
            { symbol: 'x', meaning: 'Unknown variable', unit: undefined },
          ],
        },
        example: {
          problem: 'Solve for x: 3x + 7 = 22',
          steps: [
            'Subtract 7 from both sides: 3x = 22 - 7 = 15',
            'Divide both sides by 3: x = 15 / 3 = 5',
          ],
          answer: 'x = 5',
        },
        funFact:
          'The word "algebra" comes from the Arabic "al-jabr," meaning "reunion of broken parts," from a 9th-century book by mathematician al-Khwarizmi.',
      },
      {
        id: 'math_ch1_t2',
        title: 'Quadratic Equations',
        readTimeMin: 4,
        theory:
          'A quadratic equation is a polynomial equation of degree two, written in the standard form ax^2 + bx + c = 0, where a, b, and c are constants and a is not zero. Quadratic equations can have two real solutions, one repeated real solution, or two complex conjugate solutions.\n\nThe most general method for solving any quadratic equation is the quadratic formula: x = (-b +/- sqrt(b^2 - 4ac)) / (2a). The expression under the square root, b^2 - 4ac, is called the discriminant. If the discriminant is positive, the equation has two distinct real roots. If it is zero, there is one repeated root. If it is negative, the roots are complex numbers.\n\nOther methods for solving quadratics include factoring (when the equation factors neatly), completing the square, and graphing. Factoring rewrites the equation as a product of two binomials. Completing the square transforms the equation into a perfect square trinomial equal to a constant.\n\nQuadratic equations model projectile motion, areas, optimization problems, and many phenomena where the rate of change itself changes linearly.',
        keyFormula: {
          expression: 'x = (-b +/- sqrt(b^2 - 4ac)) / (2a)',
          variables: [
            { symbol: 'a', meaning: 'Coefficient of x^2' },
            { symbol: 'b', meaning: 'Coefficient of x' },
            { symbol: 'c', meaning: 'Constant term' },
          ],
        },
        example: {
          problem: 'Solve x^2 - 5x + 6 = 0',
          steps: [
            'Identify a = 1, b = -5, c = 6',
            'Compute discriminant: (-5)^2 - 4(1)(6) = 25 - 24 = 1',
            'Apply the quadratic formula: x = (5 +/- 1) / 2',
            'Two solutions: x = (5 + 1)/2 = 3 and x = (5 - 1)/2 = 2',
          ],
          answer: 'x = 2 or x = 3',
        },
        funFact:
          'Ancient Babylonians could solve quadratic equations around 2000 BCE, though they used geometric methods rather than formulas.',
      },
      {
        id: 'math_ch1_t3',
        title: 'Systems of Equations',
        readTimeMin: 4,
        theory:
          'A system of equations is a set of two or more equations with the same variables. The solution to a system is the set of variable values that satisfies all equations simultaneously. For two linear equations in two unknowns, the system can have one unique solution, infinitely many solutions (if the equations represent the same line), or no solution (if the lines are parallel).\n\nThe two main algebraic methods for solving systems are substitution and elimination. In the substitution method, you solve one equation for one variable and substitute that expression into the other equation. In the elimination method, you add or subtract equations (after multiplying by appropriate constants) to eliminate one variable.\n\nGraphically, the solution of a two-variable linear system is the point where the two lines intersect. This geometric interpretation makes systems useful for finding break-even points, intersection of paths, and equilibrium states.\n\nSystems of equations extend to three or more variables, where matrix methods such as Gaussian elimination become more efficient. These methods form the foundation of linear algebra.',
        keyFormula: {
          expression: 'a_1*x + b_1*y = c_1 ; a_2*x + b_2*y = c_2',
          variables: [
            { symbol: 'x, y', meaning: 'Unknown variables' },
            { symbol: 'a_1, b_1, c_1', meaning: 'Coefficients and constant of equation 1' },
            { symbol: 'a_2, b_2, c_2', meaning: 'Coefficients and constant of equation 2' },
          ],
        },
        example: {
          problem: 'Solve the system: 2x + y = 7 and x - y = 2',
          steps: [
            'Add the two equations to eliminate y: (2x + y) + (x - y) = 7 + 2 => 3x = 9',
            'Solve for x: x = 3',
            'Substitute x = 3 into the second equation: 3 - y = 2 => y = 1',
          ],
          answer: 'x = 3, y = 1',
        },
        funFact:
          'The Chinese mathematical text "The Nine Chapters on the Mathematical Art" (circa 200 BCE) contained methods for solving systems of linear equations using a method equivalent to modern Gaussian elimination.',
      },
    ],
  },

  // ─── Chapter 2: Geometry ────────────────────────────────────────
  {
    id: 'math_ch2',
    subject: 'math',
    number: 2,
    title: 'Geometry',
    description:
      'Explore the properties of shapes, angles, and spatial relationships in two and three dimensions.',
    topics: [
      {
        id: 'math_ch2_t1',
        title: 'Triangles',
        readTimeMin: 3,
        theory:
          'A triangle is a polygon with three sides and three angles. The sum of the interior angles of any triangle is always 180 degrees. Triangles are classified by their sides (equilateral, isosceles, scalene) and by their angles (acute, right, obtuse).\n\nThe Pythagorean theorem states that in a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: a^2 + b^2 = c^2. This theorem is fundamental to geometry and has applications in navigation, construction, and physics.\n\nThe area of a triangle can be calculated using multiple formulas. The most common is A = (1/2) * base * height. When height is not directly available, Heron\'s formula can be used: A = sqrt(s(s-a)(s-b)(s-c)), where s is the semi-perimeter s = (a + b + c)/2.',
        keyFormula: {
          expression: 'a^2 + b^2 = c^2',
          variables: [
            { symbol: 'a', meaning: 'Length of one leg' },
            { symbol: 'b', meaning: 'Length of the other leg' },
            { symbol: 'c', meaning: 'Length of the hypotenuse' },
          ],
        },
        example: {
          problem: 'A right triangle has legs of length 5 and 12. Find the hypotenuse.',
          steps: [
            'Apply the Pythagorean theorem: c^2 = a^2 + b^2',
            'c^2 = 5^2 + 12^2 = 25 + 144 = 169',
            'c = sqrt(169) = 13',
          ],
          answer: 'The hypotenuse is 13 units.',
        },
        funFact:
          'The Pythagorean theorem has over 370 known proofs, including one by U.S. President James Garfield, who published it in 1876.',
      },
      {
        id: 'math_ch2_t2',
        title: 'Circles',
        readTimeMin: 3,
        theory:
          'A circle is the set of all points in a plane that are equidistant from a fixed center point. The distance from the center to any point on the circle is the radius (r), and the distance across the circle through the center is the diameter (d = 2r).\n\nThe circumference of a circle is the distance around it, given by C = 2*pi*r. The area enclosed by a circle is A = pi*r^2. These formulas involve pi (approximately 3.14159), an irrational number that represents the ratio of any circle\'s circumference to its diameter.\n\nImportant parts of a circle include the chord (a line segment with both endpoints on the circle), the arc (a portion of the circumference), the sector (a "pie slice" region), and the tangent (a line that touches the circle at exactly one point). A central angle and the arc it subtends are equal in measure.',
        keyFormula: {
          expression: 'A = pi * r^2 ; C = 2 * pi * r',
          variables: [
            { symbol: 'A', meaning: 'Area of the circle', unit: 'units^2' },
            { symbol: 'C', meaning: 'Circumference of the circle', unit: 'units' },
            { symbol: 'r', meaning: 'Radius of the circle', unit: 'units' },
            { symbol: 'pi', meaning: 'Pi, approximately 3.14159' },
          ],
        },
        example: {
          problem: 'Find the area and circumference of a circle with radius 7 cm.',
          steps: [
            'Area = pi * r^2 = pi * 7^2 = 49*pi ≈ 153.94 cm^2',
            'Circumference = 2 * pi * r = 2 * pi * 7 = 14*pi ≈ 43.98 cm',
          ],
          answer: 'Area ≈ 153.94 cm^2, Circumference ≈ 43.98 cm',
        },
        funFact:
          'The ancient Egyptians approximated pi as (16/9)^2 ≈ 3.1605, which is remarkably close to the true value, around 1650 BCE.',
      },
      {
        id: 'math_ch2_t3',
        title: 'Area & Volume',
        readTimeMin: 4,
        theory:
          'Area measures the amount of space inside a two-dimensional shape, while volume measures the space inside a three-dimensional object. Understanding both is essential for practical applications from architecture to engineering.\n\nCommon area formulas include: rectangle A = l * w, triangle A = (1/2) * b * h, parallelogram A = b * h, and trapezoid A = (1/2)(a + b) * h, where a and b are the parallel sides. For irregular shapes, we can often decompose them into simpler shapes.\n\nCommon volume formulas include: rectangular prism V = l * w * h, cylinder V = pi * r^2 * h, cone V = (1/3) * pi * r^2 * h, and sphere V = (4/3) * pi * r^3. Notice that cones and pyramids have one-third the volume of their corresponding prisms or cylinders.\n\nSurface area is the total area of all faces of a 3D object. For example, the surface area of a sphere is SA = 4 * pi * r^2, exactly four times the area of a great circle.',
        keyFormula: {
          expression: 'V_sphere = (4/3) * pi * r^3',
          variables: [
            { symbol: 'V', meaning: 'Volume of the sphere', unit: 'units^3' },
            { symbol: 'r', meaning: 'Radius of the sphere', unit: 'units' },
            { symbol: 'pi', meaning: 'Pi, approximately 3.14159' },
          ],
        },
        example: {
          problem: 'Find the volume of a sphere with radius 6 cm.',
          steps: [
            'V = (4/3) * pi * r^3',
            'V = (4/3) * pi * 6^3 = (4/3) * pi * 216',
            'V = 288 * pi ≈ 904.78 cm^3',
          ],
          answer: 'V ≈ 904.78 cm^3',
        },
        funFact:
          'Archimedes considered his proof that the volume of a sphere is 2/3 the volume of its circumscribing cylinder to be his greatest achievement — he even had the diagram engraved on his tombstone.',
      },
    ],
  },

  // ─── Chapter 3: Trigonometry ────────────────────────────────────
  {
    id: 'math_ch3',
    subject: 'math',
    number: 3,
    title: 'Trigonometry',
    description:
      'Discover how angles and ratios connect geometry to periodic phenomena found everywhere in nature.',
    topics: [
      {
        id: 'math_ch3_t1',
        title: 'Sin, Cos & Tan',
        readTimeMin: 4,
        theory:
          'Trigonometric functions relate the angles of a right triangle to the ratios of its sides. For an angle theta in a right triangle, sine (sin) is the ratio of the opposite side to the hypotenuse, cosine (cos) is the ratio of the adjacent side to the hypotenuse, and tangent (tan) is the ratio of the opposite side to the adjacent side.\n\nThese ratios are remembered with the mnemonic SOH-CAH-TOA: Sin = Opposite/Hypotenuse, Cos = Adjacent/Hypotenuse, Tan = Opposite/Adjacent. These definitions initially apply to acute angles in right triangles, but they extend to all angles via the unit circle.\n\nThe reciprocal functions are cosecant (csc = 1/sin), secant (sec = 1/cos), and cotangent (cot = 1/tan). Together, these six functions form a complete toolkit for analyzing triangles, waves, oscillations, and rotational motion.\n\nTrigonometric functions are periodic: sin and cos repeat every 360 degrees (2*pi radians), while tan repeats every 180 degrees (pi radians). This periodicity makes them ideal for modeling cycles in physics, engineering, and signal processing.',
        keyFormula: {
          expression: 'sin(theta) = opposite / hypotenuse',
          variables: [
            { symbol: 'theta', meaning: 'Angle in the right triangle' },
            { symbol: 'opposite', meaning: 'Side opposite to the angle' },
            { symbol: 'hypotenuse', meaning: 'Longest side of the right triangle' },
          ],
        },
        example: {
          problem:
            'In a right triangle, the side opposite angle theta is 4 and the hypotenuse is 5. Find sin(theta), cos(theta), and tan(theta).',
          steps: [
            'sin(theta) = opposite / hypotenuse = 4/5 = 0.8',
            'Find adjacent using Pythagorean theorem: adj = sqrt(5^2 - 4^2) = sqrt(9) = 3',
            'cos(theta) = adjacent / hypotenuse = 3/5 = 0.6',
            'tan(theta) = opposite / adjacent = 4/3 ≈ 1.333',
          ],
          answer: 'sin(theta) = 0.8, cos(theta) = 0.6, tan(theta) ≈ 1.333',
        },
        funFact:
          'The word "sine" comes from a mistranslation: the Sanskrit "jya-ardha" (half-chord) became "jiba" in Arabic, which was misread as "jaib" (bay/fold), then translated into Latin as "sinus" (bay).',
      },
      {
        id: 'math_ch3_t2',
        title: 'The Unit Circle',
        readTimeMin: 3,
        theory:
          'The unit circle is a circle centered at the origin with radius 1. It provides a way to define sine and cosine for any angle, not just acute angles. For any angle theta measured from the positive x-axis, the coordinates of the point where the terminal side meets the unit circle are (cos(theta), sin(theta)).\n\nKey angles on the unit circle include 0, 30, 45, 60, and 90 degrees (0, pi/6, pi/4, pi/3, and pi/2 radians). For example, at 30 degrees the coordinates are (sqrt(3)/2, 1/2), so cos(30) = sqrt(3)/2 and sin(30) = 1/2.\n\nThe unit circle reveals important symmetries. Angles in different quadrants have related trig values: sin is positive in quadrants I and II, cos is positive in quadrants I and IV. The identities sin(-theta) = -sin(theta) and cos(-theta) = cos(theta) follow directly from the circle\'s symmetry.',
        keyFormula: {
          expression: 'x = cos(theta), y = sin(theta) on the unit circle (r = 1)',
          variables: [
            { symbol: 'x', meaning: 'Horizontal coordinate on the unit circle' },
            { symbol: 'y', meaning: 'Vertical coordinate on the unit circle' },
            { symbol: 'theta', meaning: 'Angle measured from the positive x-axis' },
          ],
        },
        example: {
          problem: 'Find the exact values of sin(60 degrees) and cos(60 degrees) using the unit circle.',
          steps: [
            '60 degrees = pi/3 radians',
            'The unit circle point at pi/3 is (1/2, sqrt(3)/2)',
            'cos(60) = 1/2 and sin(60) = sqrt(3)/2',
          ],
          answer: 'sin(60) = sqrt(3)/2 ≈ 0.866, cos(60) = 1/2 = 0.5',
        },
        funFact:
          'The unit circle connects algebra, geometry, and trigonometry in one diagram — it is one of the most information-dense figures in all of mathematics.',
      },
      {
        id: 'math_ch3_t3',
        title: 'Trigonometric Identities',
        readTimeMin: 4,
        theory:
          'Trigonometric identities are equations involving trig functions that are true for all values of the variables where both sides are defined. The most fundamental is the Pythagorean identity: sin^2(theta) + cos^2(theta) = 1, which follows directly from the unit circle definition.\n\nFrom the Pythagorean identity, two related identities follow: 1 + tan^2(theta) = sec^2(theta) and 1 + cot^2(theta) = csc^2(theta). These are obtained by dividing the Pythagorean identity by cos^2(theta) and sin^2(theta) respectively.\n\nThe angle addition formulas state: sin(A + B) = sin(A)cos(B) + cos(A)sin(B) and cos(A + B) = cos(A)cos(B) - sin(A)sin(B). Setting A = B gives the double angle formulas: sin(2A) = 2sin(A)cos(A) and cos(2A) = cos^2(A) - sin^2(A).\n\nThese identities are essential tools for simplifying expressions, solving equations, and proving other mathematical results. They appear frequently in calculus, particularly in integration techniques.',
        keyFormula: {
          expression: 'sin^2(theta) + cos^2(theta) = 1',
          variables: [
            { symbol: 'theta', meaning: 'Any angle' },
            { symbol: 'sin(theta)', meaning: 'Sine of the angle' },
            { symbol: 'cos(theta)', meaning: 'Cosine of the angle' },
          ],
        },
        example: {
          problem: 'If sin(theta) = 3/5 and theta is in the first quadrant, find cos(theta) and tan(theta).',
          steps: [
            'Use the Pythagorean identity: sin^2(theta) + cos^2(theta) = 1',
            '(3/5)^2 + cos^2(theta) = 1 => 9/25 + cos^2(theta) = 1',
            'cos^2(theta) = 1 - 9/25 = 16/25 => cos(theta) = 4/5 (positive in Q1)',
            'tan(theta) = sin(theta)/cos(theta) = (3/5)/(4/5) = 3/4',
          ],
          answer: 'cos(theta) = 4/5, tan(theta) = 3/4',
        },
        funFact:
          'The Pythagorean identity sin^2 + cos^2 = 1 is really just the Pythagorean theorem applied to a triangle inscribed in the unit circle.',
      },
    ],
  },

  // ─── Chapter 4: Sequences & Series ──────────────────────────────
  {
    id: 'math_ch4',
    subject: 'math',
    number: 4,
    title: 'Sequences & Series',
    description:
      'Learn the patterns behind arithmetic and geometric sequences, and how to compute their sums.',
    topics: [
      {
        id: 'math_ch4_t1',
        title: 'Arithmetic Sequences',
        readTimeMin: 3,
        theory:
          'An arithmetic sequence is a sequence of numbers where the difference between consecutive terms is constant. This constant difference is called the common difference, denoted d. The general (nth) term of an arithmetic sequence is a_n = a_1 + (n - 1) * d, where a_1 is the first term.\n\nExamples include: 2, 5, 8, 11, ... (d = 3) and 100, 93, 86, 79, ... (d = -7). Arithmetic sequences model linear growth or decay where the same amount is added or subtracted at each step.\n\nThe arithmetic mean of two numbers a and b is (a + b)/2, and it is the middle term of the three-term arithmetic sequence a, (a+b)/2, b. This concept extends to inserting any number of arithmetic means between two given values.',
        keyFormula: {
          expression: 'a_n = a_1 + (n - 1) * d',
          variables: [
            { symbol: 'a_n', meaning: 'The nth term of the sequence' },
            { symbol: 'a_1', meaning: 'The first term' },
            { symbol: 'n', meaning: 'Term number (position)' },
            { symbol: 'd', meaning: 'Common difference' },
          ],
        },
        example: {
          problem: 'Find the 20th term of the arithmetic sequence: 3, 7, 11, 15, ...',
          steps: [
            'Identify a_1 = 3 and d = 7 - 3 = 4',
            'Apply the formula: a_20 = 3 + (20 - 1) * 4',
            'a_20 = 3 + 19 * 4 = 3 + 76 = 79',
          ],
          answer: 'The 20th term is 79.',
        },
        funFact:
          'Young Carl Friedrich Gauss, at age 10, reportedly summed the numbers 1 to 100 in seconds by noticing they formed 50 pairs each summing to 101.',
      },
      {
        id: 'math_ch4_t2',
        title: 'Geometric Sequences',
        readTimeMin: 3,
        theory:
          'A geometric sequence is a sequence where each term after the first is found by multiplying the previous term by a fixed, non-zero number called the common ratio, denoted r. The general term is a_n = a_1 * r^(n-1).\n\nExamples include: 2, 6, 18, 54, ... (r = 3) and 1000, 500, 250, 125, ... (r = 1/2). When |r| > 1 the sequence grows without bound, when |r| < 1 it approaches zero, and when r is negative the terms alternate in sign.\n\nGeometric sequences model exponential growth and decay. They appear in compound interest calculations, population growth models, radioactive decay, and the behavior of bouncing balls. The geometric mean of two positive numbers a and b is sqrt(a * b).',
        keyFormula: {
          expression: 'a_n = a_1 * r^(n-1)',
          variables: [
            { symbol: 'a_n', meaning: 'The nth term of the sequence' },
            { symbol: 'a_1', meaning: 'The first term' },
            { symbol: 'r', meaning: 'Common ratio' },
            { symbol: 'n', meaning: 'Term number (position)' },
          ],
        },
        example: {
          problem: 'Find the 6th term of the geometric sequence: 5, 15, 45, ...',
          steps: [
            'Identify a_1 = 5 and r = 15/5 = 3',
            'Apply the formula: a_6 = 5 * 3^(6-1) = 5 * 3^5',
            'a_6 = 5 * 243 = 1215',
          ],
          answer: 'The 6th term is 1215.',
        },
        funFact:
          'The legend says the inventor of chess asked the king for 1 grain of wheat on the first square, 2 on the second, 4 on the third, and so on — a geometric sequence totaling about 18.4 quintillion grains.',
      },
      {
        id: 'math_ch4_t3',
        title: 'Sum Formulas',
        readTimeMin: 4,
        theory:
          'A series is the sum of the terms of a sequence. The sum of the first n terms of an arithmetic sequence is S_n = n/2 * (a_1 + a_n) or equivalently S_n = n/2 * (2*a_1 + (n-1)*d). This formula works because you can pair the first and last terms, the second and second-to-last terms, and so on, each pair having the same sum.\n\nThe sum of the first n terms of a geometric sequence is S_n = a_1 * (1 - r^n) / (1 - r) for r not equal to 1. When |r| < 1, the infinite geometric series converges to S = a_1 / (1 - r). This is one of the few infinite series with a simple closed-form sum.\n\nThe infinite geometric series formula is widely applicable. It explains why 0.333... = 1/3 (as 3/10 + 3/100 + ...), why a bouncing ball travels a finite distance, and it underpins present value calculations in finance. Convergence requires |r| < 1; if |r| >= 1, the infinite series diverges.',
        keyFormula: {
          expression: 'S_n = a_1 * (1 - r^n) / (1 - r)',
          variables: [
            { symbol: 'S_n', meaning: 'Sum of the first n terms' },
            { symbol: 'a_1', meaning: 'First term' },
            { symbol: 'r', meaning: 'Common ratio (r ≠ 1)' },
            { symbol: 'n', meaning: 'Number of terms' },
          ],
        },
        example: {
          problem: 'Find the sum of the first 5 terms of the geometric sequence: 4, 12, 36, ...',
          steps: [
            'Identify a_1 = 4, r = 3, n = 5',
            'S_5 = 4 * (1 - 3^5) / (1 - 3)',
            'S_5 = 4 * (1 - 243) / (-2) = 4 * (-242) / (-2)',
            'S_5 = 4 * 121 = 484',
          ],
          answer: 'The sum of the first 5 terms is 484.',
        },
        funFact:
          'Zeno\'s paradox (Achilles and the Tortoise) puzzled ancient Greeks, but the convergence of an infinite geometric series resolves it — an infinite number of steps can have a finite sum.',
      },
    ],
  },

  // ─── Chapter 5: Probability & Statistics ────────────────────────
  {
    id: 'math_ch5',
    subject: 'math',
    number: 5,
    title: 'Probability & Statistics',
    description:
      'Understand how to count, calculate probabilities, and summarize data with descriptive statistics.',
    topics: [
      {
        id: 'math_ch5_t1',
        title: 'Combinations & Permutations',
        readTimeMin: 3,
        theory:
          'Counting techniques are fundamental to probability. A permutation is an arrangement of objects where order matters. The number of permutations of n objects taken r at a time is P(n, r) = n! / (n - r)!. For example, the number of ways to arrange 3 books out of 5 on a shelf is P(5,3) = 60.\n\nA combination is a selection of objects where order does not matter. The number of combinations of n objects taken r at a time is C(n, r) = n! / (r! * (n - r)!). For example, the number of ways to choose a committee of 3 from 5 people is C(5,3) = 10.\n\nThe factorial function n! = n * (n-1) * (n-2) * ... * 1 grows extremely fast. By convention, 0! = 1. Combinations are also called binomial coefficients because they appear as coefficients in the expansion of (a + b)^n.',
        keyFormula: {
          expression: 'C(n, r) = n! / (r! * (n - r)!)',
          variables: [
            { symbol: 'C(n,r)', meaning: 'Number of combinations' },
            { symbol: 'n', meaning: 'Total number of objects' },
            { symbol: 'r', meaning: 'Number of objects chosen' },
            { symbol: '!', meaning: 'Factorial (e.g., 5! = 120)' },
          ],
        },
        example: {
          problem: 'How many ways can you choose 2 students from a group of 6?',
          steps: [
            'Use combinations since order does not matter: C(6, 2)',
            'C(6, 2) = 6! / (2! * 4!) = (6 * 5) / (2 * 1) = 30 / 2 = 15',
          ],
          answer: 'There are 15 ways.',
        },
        funFact:
          'Pascal\'s Triangle, where each entry is C(n, r), was known in China as "Yang Hui\'s Triangle" centuries before Pascal studied it.',
      },
      {
        id: 'math_ch5_t2',
        title: 'Probability Rules',
        readTimeMin: 4,
        theory:
          'Probability measures the likelihood of an event occurring, ranging from 0 (impossible) to 1 (certain). The probability of event A is P(A) = (number of favorable outcomes) / (total number of outcomes), when all outcomes are equally likely.\n\nThe addition rule states that P(A or B) = P(A) + P(B) - P(A and B). For mutually exclusive events (events that cannot occur simultaneously), P(A and B) = 0, so P(A or B) = P(A) + P(B). The complement rule states P(not A) = 1 - P(A).\n\nThe multiplication rule for independent events states P(A and B) = P(A) * P(B). For dependent events, P(A and B) = P(A) * P(B|A), where P(B|A) is the conditional probability of B given A has occurred. Conditional probability is defined as P(B|A) = P(A and B) / P(A).\n\nBayes\' theorem combines these ideas: P(A|B) = P(B|A) * P(A) / P(B). It allows us to update probabilities when new evidence is observed and is foundational to modern statistics and machine learning.',
        keyFormula: {
          expression: 'P(A or B) = P(A) + P(B) - P(A and B)',
          variables: [
            { symbol: 'P(A)', meaning: 'Probability of event A' },
            { symbol: 'P(B)', meaning: 'Probability of event B' },
            { symbol: 'P(A and B)', meaning: 'Probability of both events occurring' },
          ],
        },
        example: {
          problem: 'A bag contains 5 red and 3 blue marbles. What is the probability of drawing a red or blue marble?',
          steps: [
            'P(red) = 5/8, P(blue) = 3/8',
            'Events are mutually exclusive (a marble cannot be both red and blue)',
            'P(red or blue) = 5/8 + 3/8 = 8/8 = 1',
          ],
          answer: 'The probability is 1 (certainty), since all marbles are red or blue.',
        },
        funFact:
          'The "Birthday Problem" shows that in a group of just 23 people, there is a greater than 50% chance that two share a birthday — a result that surprises most people.',
      },
      {
        id: 'math_ch5_t3',
        title: 'Mean, Median & Mode',
        readTimeMin: 3,
        theory:
          'Measures of central tendency describe the center of a data set. The mean (average) is the sum of all values divided by the number of values: mean = (sum of x_i) / n. It uses every data point but is sensitive to outliers.\n\nThe median is the middle value when data is ordered. For an odd number of observations it is the central value; for an even number it is the average of the two central values. The median is resistant to outliers, making it a better measure of center for skewed distributions.\n\nThe mode is the most frequently occurring value. A data set can have no mode, one mode (unimodal), or multiple modes (bimodal, multimodal). The mode is the only measure of central tendency that can be used with categorical (non-numeric) data.\n\nThe relationship among these three measures reveals the shape of a distribution. In a symmetric distribution, mean = median = mode. In a right-skewed distribution, mean > median > mode. In a left-skewed distribution, mean < median < mode.',
        keyFormula: {
          expression: 'mean = (x_1 + x_2 + ... + x_n) / n',
          variables: [
            { symbol: 'x_i', meaning: 'Individual data values' },
            { symbol: 'n', meaning: 'Number of data values' },
            { symbol: 'mean', meaning: 'Arithmetic average of the data' },
          ],
        },
        example: {
          problem: 'Find the mean, median, and mode of: 4, 7, 2, 7, 9, 3, 7',
          steps: [
            'Mean: (4 + 7 + 2 + 7 + 9 + 3 + 7) / 7 = 39 / 7 ≈ 5.57',
            'Ordered data: 2, 3, 4, 7, 7, 7, 9. Median = 7 (middle value)',
            'Mode = 7 (appears three times, more than any other value)',
          ],
          answer: 'Mean ≈ 5.57, Median = 7, Mode = 7',
        },
        funFact:
          'The concept of the arithmetic mean dates back to Pythagoras, but the word "average" comes from the Arabic "awariya," a term used in maritime trade for damaged goods.',
      },
    ],
  },
];
