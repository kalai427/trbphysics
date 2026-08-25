// PG TRB Physics - Unit Quiz Data
// 20 questions per unit, 10 units

const QUIZ_DATA = {

  "unit-1": {
    title: "Unit 1: Mathematical Physics",
    questions: [
      {
        q: "The divergence of the curl of any vector field is:",
        options: ["Always positive", "Always negative", "Zero", "Undefined"],
        answer: 2,
        explanation: "∇·(∇×A) = 0 is a fundamental vector identity. The divergence of any curl is always zero."
      },
      {
        q: "The eigenvalues of the matrix [[3,1],[1,3]] are:",
        options: ["2 and 4", "1 and 5", "3 and 3", "0 and 6"],
        answer: 0,
        explanation: "Characteristic equation: (3−λ)²−1=0 → λ²−6λ+8=0 → λ=2 and λ=4."
      },
      {
        q: "Stokes' theorem relates:",
        options: [
          "Volume integral to surface integral",
          "Line integral to surface integral",
          "Surface integral to line integral",
          "Volume integral to line integral"
        ],
        answer: 2,
        explanation: "Stokes' theorem: ∮C F·dr = ∬S (∇×F)·dS — relates a surface integral of curl to a line integral around the boundary."
      },
      {
        q: "The Fourier transform of a Gaussian function f(x) = e^(−ax²) is:",
        options: [
          "Another Gaussian",
          "A Lorentzian",
          "A sinc function",
          "A delta function"
        ],
        answer: 0,
        explanation: "The Fourier transform of a Gaussian is another Gaussian. This is one of the key properties used in quantum mechanics and signal processing."
      },
      {
        q: "For a Hermitian matrix, the eigenvalues are always:",
        options: ["Complex", "Real", "Imaginary", "Zero"],
        answer: 1,
        explanation: "Hermitian matrices (A = A†) have real eigenvalues. This is critical in quantum mechanics where observables are represented by Hermitian operators."
      },
      {
        q: "The Dirac delta function δ(x) satisfies ∫₋∞^∞ f(x)δ(x−a) dx =",
        options: ["0", "f(0)", "f(a)", "1"],
        answer: 2,
        explanation: "The sifting property of the Dirac delta: ∫f(x)δ(x−a)dx = f(a). It picks out the value of f at x = a."
      },
      {
        q: "The curl of the gradient of any scalar function is:",
        options: ["A non-zero vector", "Zero vector", "A scalar", "Undefined"],
        answer: 1,
        explanation: "∇×(∇φ) = 0 for any scalar φ. The curl of a gradient is always zero — gradient fields are irrotational."
      },
      {
        q: "The Beta function B(m,n) is related to the Gamma function by:",
        options: [
          "B(m,n) = Γ(m)·Γ(n)",
          "B(m,n) = Γ(m+n)/[Γ(m)·Γ(n)]",
          "B(m,n) = Γ(m)·Γ(n)/Γ(m+n)",
          "B(m,n) = Γ(m+n)"
        ],
        answer: 2,
        explanation: "B(m,n) = Γ(m)·Γ(n)/Γ(m+n). This is the fundamental relation between the Beta and Gamma functions."
      },
      {
        q: "The Cauchy-Riemann equations for a function f(z) = u + iv to be analytic are:",
        options: [
          "∂u/∂x = ∂v/∂y and ∂u/∂y = ∂v/∂x",
          "∂u/∂x = ∂v/∂y and ∂u/∂y = −∂v/∂x",
          "∂u/∂x = −∂v/∂y and ∂u/∂y = ∂v/∂x",
          "∂u/∂x = −∂v/∂y and ∂u/∂y = −∂v/∂x"
        ],
        answer: 1,
        explanation: "Cauchy-Riemann: ∂u/∂x = ∂v/∂y and ∂u/∂y = −∂v/∂x. These are necessary and sufficient conditions for a function to be analytic."
      },
      {
        q: "The solution of the differential equation dy/dx + Py = Q is given by the integrating factor:",
        options: ["e^(∫Q dx)", "e^(∫P dx)", "e^(−∫P dx)", "e^(∫PQ dx)"],
        answer: 1,
        explanation: "Integrating factor for linear first-order ODE dy/dx + Py = Q is μ = e^(∫P dx). Multiplying both sides gives d(μy)/dx = μQ."
      },
      {
        q: "In probability theory, for two independent events A and B, P(A∩B) equals:",
        options: ["P(A) + P(B)", "P(A) − P(B)", "P(A) × P(B)", "P(A) / P(B)"],
        answer: 2,
        explanation: "For independent events, P(A∩B) = P(A)·P(B). Independence means the occurrence of one event doesn't affect the probability of the other."
      },
      {
        q: "The Legendre polynomial P₀(x) is:",
        options: ["x", "1", "(3x²−1)/2", "0"],
        answer: 1,
        explanation: "P₀(x) = 1, P₁(x) = x, P₂(x) = (3x²−1)/2. These are the first three Legendre polynomials."
      },
      {
        q: "Gauss's divergence theorem states that ∯S F·dA equals:",
        options: [
          "∮C F·dr",
          "∭V (∇·F) dV",
          "∭V (∇×F) dV",
          "∬S (∇·F) dS"
        ],
        answer: 1,
        explanation: "Gauss's theorem: ∯S F·dA = ∭V (∇·F)dV. It relates the flux through a closed surface to the divergence inside the volume."
      },
      {
        q: "The rank of a matrix is defined as:",
        options: [
          "The number of rows",
          "The number of columns",
          "The maximum number of linearly independent rows (or columns)",
          "The determinant value"
        ],
        answer: 2,
        explanation: "Rank = maximum number of linearly independent rows or columns. A full-rank square matrix has a non-zero determinant."
      },
      {
        q: "A normal distribution N(μ, σ²) has its mean, median and mode:",
        options: [
          "All different",
          "Mean ≠ median = mode",
          "All equal to μ",
          "Mean = 0 always"
        ],
        answer: 2,
        explanation: "For a normal distribution, mean = median = mode = μ. The distribution is perfectly symmetric about the mean."
      },
      {
        q: "The Fourier series of an odd function contains:",
        options: [
          "Only cosine terms",
          "Only sine terms",
          "Both sine and cosine terms",
          "Only a constant term"
        ],
        answer: 1,
        explanation: "Odd functions f(−x) = −f(x) have only sine terms in their Fourier series. Even functions f(−x) = f(x) have only cosine terms."
      },
      {
        q: "The residue theorem states that ∮C f(z)dz equals:",
        options: [
          "0",
          "2πi × (sum of residues inside C)",
          "πi × (sum of residues)",
          "i × (sum of residues)"
        ],
        answer: 1,
        explanation: "Residue theorem: ∮C f(z)dz = 2πi Σ Res(f, zk) for poles zk inside C. It's the fundamental tool for contour integration."
      },
      {
        q: "For dimensional analysis, the dimension of Planck's constant h is:",
        options: ["[ML²T⁻¹]", "[MLT⁻²]", "[ML²T⁻²]", "[ML⁻¹T⁻¹]"],
        answer: 0,
        explanation: "h = E/ν, so [h] = [ML²T⁻²]/[T⁻¹] = [ML²T⁻¹]. Same as angular momentum."
      },
      {
        q: "The trace of a matrix equals:",
        options: [
          "Product of all eigenvalues",
          "Sum of all eigenvalues",
          "Determinant of the matrix",
          "Sum of all elements"
        ],
        answer: 1,
        explanation: "Tr(A) = Σλᵢ (sum of eigenvalues) = Σaᵢᵢ (sum of diagonal elements). Both expressions are equal."
      },
      {
        q: "The Hermite polynomials Hₙ(x) are used as solutions to:",
        options: [
          "Hydrogen atom Schrödinger equation",
          "Quantum harmonic oscillator",
          "Rigid rotor problem",
          "Particle in a box"
        ],
        answer: 1,
        explanation: "Hermite polynomials arise as energy eigenfunctions of the quantum harmonic oscillator: ψₙ(x) ∝ Hₙ(x)e^(−x²/2)."
      }
    ]
  },

  "unit-2": {
    title: "Unit 2: Classical Mechanics",
    questions: [
      {
        q: "The Lagrangian of a system is defined as:",
        options: ["L = T + V", "L = T − V", "L = T × V", "L = V − T"],
        answer: 1,
        explanation: "L = T − V, where T is kinetic energy and V is potential energy. This is the fundamental definition used in Lagrangian mechanics."
      },
      {
        q: "Hamilton's canonical equations of motion are:",
        options: [
          "q̇ᵢ = ∂H/∂pᵢ and ṗᵢ = ∂H/∂qᵢ",
          "q̇ᵢ = ∂H/∂pᵢ and ṗᵢ = −∂H/∂qᵢ",
          "q̇ᵢ = −∂H/∂pᵢ and ṗᵢ = ∂H/∂qᵢ",
          "q̇ᵢ = ∂H/∂qᵢ and ṗᵢ = ∂H/∂pᵢ"
        ],
        answer: 1,
        explanation: "Hamilton's equations: q̇ᵢ = +∂H/∂pᵢ and ṗᵢ = −∂H/∂qᵢ. These 2n first-order equations replace n second-order Lagrange equations."
      },
      {
        q: "The Poisson bracket {q, p} for a canonical pair is:",
        options: ["0", "1", "−1", "ℏ"],
        answer: 1,
        explanation: "{qᵢ, pⱼ} = δᵢⱼ. For a single canonical pair {q, p} = 1. This is the classical analog of quantum commutation relations."
      },
      {
        q: "A holonomic constraint is one that can be expressed as:",
        options: [
          "f(q̇ᵢ, t) = 0",
          "f(qᵢ, t) = 0",
          "f(qᵢ, q̇ᵢ) ≥ 0",
          "An inequality"
        ],
        answer: 1,
        explanation: "Holonomic constraints are f(qᵢ, t) = 0 — they depend only on coordinates and time, not velocities. They reduce the number of degrees of freedom."
      },
      {
        q: "The principle of least action states that the actual path taken by a system:",
        options: [
          "Maximizes the action integral",
          "Makes the action integral stationary",
          "Minimizes the kinetic energy",
          "Maximizes the potential energy"
        ],
        answer: 1,
        explanation: "Hamilton's principle: δ∫L dt = 0. The physical path makes the action stationary (usually a minimum), leading to Euler-Lagrange equations."
      },
      {
        q: "In special relativity, the Lorentz factor γ is defined as:",
        options: [
          "γ = 1 − v²/c²",
          "γ = √(1 − v²/c²)",
          "γ = 1/√(1 − v²/c²)",
          "γ = 1 + v²/c²"
        ],
        answer: 2,
        explanation: "γ = 1/√(1−v²/c²). It equals 1 at rest and increases to infinity as v→c. It appears in time dilation, length contraction, and relativistic energy."
      },
      {
        q: "The relativistic energy-momentum relation is:",
        options: [
          "E = mc²",
          "E² = (mc²)² + (pc)²",
          "E = p²/2m",
          "E² = (mc²)² − (pc)²"
        ],
        answer: 1,
        explanation: "E² = (mc²)² + (pc)². For a rest particle (p=0), E = mc². For a massless particle (m=0), E = pc."
      },
      {
        q: "The moment of inertia of a uniform solid sphere of mass M and radius R about a diameter is:",
        options: ["MR²", "2MR²/3", "2MR²/5", "MR²/2"],
        answer: 2,
        explanation: "I = (2/5)MR² for a solid sphere about a diameter. Compare: hollow sphere = (2/3)MR², disk = (1/2)MR²."
      },
      {
        q: "Noether's theorem states that every continuous symmetry leads to:",
        options: [
          "A conserved current",
          "A conserved charge/quantity",
          "A gauge transformation",
          "An equation of motion"
        ],
        answer: 1,
        explanation: "Noether's theorem: each continuous symmetry → conserved quantity. Time symmetry → energy, space symmetry → momentum, rotational symmetry → angular momentum."
      },
      {
        q: "The Euler-Lagrange equation is:",
        options: [
          "d/dt(∂L/∂q̇) + ∂L/∂q = 0",
          "d/dt(∂L/∂q̇) − ∂L/∂q = 0",
          "∂L/∂q̇ − ∂L/∂q = 0",
          "d²L/dt² = 0"
        ],
        answer: 1,
        explanation: "d/dt(∂L/∂q̇ᵢ) − ∂L/∂qᵢ = 0. These equations of motion are derived from the principle of stationary action."
      },
      {
        q: "In the Hamiltonian formulation, the Hamiltonian H for a conservative system equals:",
        options: ["T − V", "T + V", "2T", "−L"],
        answer: 1,
        explanation: "H = T + V = total energy for a conservative system with time-independent constraints. Note H = pᵢq̇ᵢ − L."
      },
      {
        q: "The center of mass of a system moves as if:",
        options: [
          "All internal forces act on it",
          "All external forces act on a point mass equal to total mass",
          "It is always at rest",
          "Only conservative forces act"
        ],
        answer: 1,
        explanation: "The center of mass theorem: M·Rcm = Fext. Internal forces cancel in pairs by Newton's 3rd law."
      },
      {
        q: "For a rigid body, Euler's equations describe:",
        options: [
          "Translational motion",
          "Rotational motion about principal axes",
          "Vibrations",
          "Small oscillations"
        ],
        answer: 1,
        explanation: "Euler's equations: I₁ω̇₁ − (I₂−I₃)ω₂ω₃ = N₁ (and cyclic). They describe rotation of a rigid body in the body frame."
      },
      {
        q: "The eccentricity of a circular orbit is:",
        options: ["0", "1", "Between 0 and 1", "Greater than 1"],
        answer: 0,
        explanation: "e = 0 (circle), 0 < e < 1 (ellipse), e = 1 (parabola), e > 1 (hyperbola). A circle is a special case of an ellipse with zero eccentricity."
      },
      {
        q: "Length contraction in special relativity: a rod of proper length L₀ moving at velocity v has length:",
        options: ["L₀γ", "L₀/γ", "L₀√(1−v²/c²)", "Both B and C are correct"],
        answer: 3,
        explanation: "L = L₀/γ = L₀√(1−v²/c²). Options B and C are the same expression since γ = 1/√(1−v²/c²). The rod is shorter in the lab frame."
      },
      {
        q: "The generating function F₁(q, Q, t) is used in canonical transformations to ensure:",
        options: [
          "Energy conservation",
          "The transformation is canonical (preserves Poisson brackets)",
          "The Hamiltonian is zero",
          "The action is maximized"
        ],
        answer: 1,
        explanation: "Canonical transformations preserve the form of Hamilton's equations and Poisson bracket structure. Generating functions systematically produce such transformations."
      },
      {
        q: "The action-angle variables (J, θ) are most useful for:",
        options: [
          "Non-integrable systems",
          "Chaotic systems",
          "Integrable/periodic systems",
          "Dissipative systems"
        ],
        answer: 2,
        explanation: "Action-angle variables work for integrable systems. The action J is a constant of motion, and the angle θ increases linearly with time."
      },
      {
        q: "Kepler's second law (equal areas in equal times) is a consequence of conservation of:",
        options: ["Energy", "Linear momentum", "Angular momentum", "Mass"],
        answer: 2,
        explanation: "Equal areas in equal times ⟺ dL/dt = 0 (no torque from central force). This follows from conservation of angular momentum."
      },
      {
        q: "The normal modes of a coupled oscillator system are characterized by:",
        options: [
          "All parts oscillating at different frequencies",
          "All parts oscillating at the same frequency and fixed phase relation",
          "Random phase relations",
          "Exponentially growing amplitudes"
        ],
        answer: 1,
        explanation: "In a normal mode, all parts of the system oscillate at the same frequency with fixed phase relations. General motion is a superposition of normal modes."
      },
      {
        q: "In the twin paradox of special relativity, the traveling twin:",
        options: [
          "Ages more than the stay-at-home twin",
          "Ages the same as the stay-at-home twin",
          "Ages less than the stay-at-home twin",
          "The result is ambiguous due to symmetry"
        ],
        answer: 2,
        explanation: "The traveling twin (who undergoes acceleration) ages less. Time dilation means moving clocks run slow. The asymmetry resolves the apparent paradox."
      }
    ]
  },

  "unit-3": {
    title: "Unit 3: Electromagnetic Theory",
    questions: [
      {
        q: "Maxwell's equation ∇ × E = −∂B/∂t represents:",
        options: [
          "Gauss's law for electricity",
          "Gauss's law for magnetism",
          "Faraday's law",
          "Ampere-Maxwell law"
        ],
        answer: 2,
        explanation: "∇×E = −∂B/∂t is Faraday's law in differential form. A time-varying magnetic field induces a curl in the electric field."
      },
      {
        q: "The displacement current was introduced by Maxwell to:",
        options: [
          "Explain static electric fields",
          "Make Ampere's law consistent with charge conservation",
          "Derive Faraday's law",
          "Explain magnetic monopoles"
        ],
        answer: 1,
        explanation: "Maxwell added Jd = ε₀∂E/∂t to Ampere's law to ensure ∇·J = −∂ρ/∂t (continuity equation) is satisfied. This predicted electromagnetic waves."
      },
      {
        q: "The speed of electromagnetic waves in free space is:",
        options: [
          "c = √(μ₀/ε₀)",
          "c = √(ε₀/μ₀)",
          "c = 1/√(μ₀ε₀)",
          "c = μ₀ε₀"
        ],
        answer: 2,
        explanation: "c = 1/√(μ₀ε₀) ≈ 3×10⁸ m/s. This was derived by Maxwell, confirming light is an electromagnetic wave."
      },
      {
        q: "The Poynting vector S = (1/μ₀)(E × B) represents:",
        options: [
          "The electric energy density",
          "The magnetic energy density",
          "The electromagnetic power flow per unit area",
          "The radiation pressure"
        ],
        answer: 2,
        explanation: "S = E×H = (E×B)/μ₀ is energy flux density (W/m²). It points in the direction of energy flow and its magnitude is intensity."
      },
      {
        q: "Gauss's law in integral form ∯S E·dA = Q_enc/ε₀ is valid for:",
        options: [
          "Only static charge distributions",
          "Only point charges",
          "Any charge distribution",
          "Only symmetric distributions"
        ],
        answer: 2,
        explanation: "Gauss's law is always valid. However, it's most useful for calculating E when the charge distribution has sufficient symmetry."
      },
      {
        q: "The boundary condition for the tangential component of E at an interface between two dielectrics is:",
        options: [
          "E₁ₜ = E₂ₜ",
          "E₁ₜ ≠ E₂ₜ",
          "ε₁E₁ₜ = ε₂E₂ₜ",
          "E₁ₜ = 0"
        ],
        answer: 0,
        explanation: "The tangential E is continuous across any interface: E₁ₜ = E₂ₜ. The normal D is continuous if there's no surface charge: D₁ₙ = D₂ₙ."
      },
      {
        q: "Biot-Savart law gives the magnetic field due to:",
        options: [
          "A static charge",
          "A current element",
          "A magnetic pole",
          "A changing electric field"
        ],
        answer: 1,
        explanation: "dB = (μ₀/4π) I dl×r̂/r². Biot-Savart law gives the magnetic field contribution from a small current element I dl."
      },
      {
        q: "The wave equation for E in free space is:",
        options: [
          "∇²E = μ₀ε₀ ∂E/∂t",
          "∇²E = μ₀ε₀ ∂²E/∂t²",
          "∇E = μ₀ε₀ ∂²E/∂t²",
          "∇·E = μ₀ε₀ ∂²E/∂t²"
        ],
        answer: 1,
        explanation: "∇²E = μ₀ε₀ ∂²E/∂t² = (1/c²)∂²E/∂t². This is the electromagnetic wave equation derived from Maxwell's equations."
      },
      {
        q: "In a conductor, the free charge density inside at equilibrium is:",
        options: ["Maximum", "Minimum", "Uniform", "Zero"],
        answer: 3,
        explanation: "Free charges in a conductor redistribute to the surface. Inside a conductor in electrostatic equilibrium, ρ = 0 and E = 0."
      },
      {
        q: "The skin depth δ in a conductor is proportional to:",
        options: [
          "√(ωσμ)",
          "1/√(ωσμ)",
          "ωσμ",
          "1/(ωσμ)"
        ],
        answer: 1,
        explanation: "δ = √(2/ωσμ) = 1/√(πfσμ). High frequency, high conductivity, or high permeability all reduce the skin depth."
      },
      {
        q: "For a plane electromagnetic wave, the electric and magnetic fields are:",
        options: [
          "Parallel to each other and to the propagation direction",
          "Perpendicular to each other and both perpendicular to propagation direction",
          "Perpendicular to each other but parallel to propagation direction",
          "Parallel to the propagation direction"
        ],
        answer: 1,
        explanation: "EM waves are transverse: E⊥B, and both E and B are perpendicular to k (the propagation direction). E, B, k form a right-handed system."
      },
      {
        q: "The electric potential due to an electric dipole p at distance r along the axis is proportional to:",
        options: ["1/r", "1/r²", "1/r³", "r"],
        answer: 1,
        explanation: "V_dipole ∝ p·r̂/r² = p cosθ/r². The field ∝ 1/r³. Compare: monopole V ∝ 1/r, quadrupole V ∝ 1/r³."
      },
      {
        q: "The condition for total internal reflection is:",
        options: [
          "Angle of incidence < critical angle",
          "Angle of incidence = critical angle",
          "Angle of incidence > critical angle",
          "Refractive indices are equal"
        ],
        answer: 2,
        explanation: "Total internal reflection occurs when θᵢ > θc = sin⁻¹(n₂/n₁) with n₁ > n₂. Light goes from denser to rarer medium."
      },
      {
        q: "In a transmission line, the characteristic impedance Z₀ is given by:",
        options: [
          "Z₀ = √(L/C)",
          "Z₀ = √(LC)",
          "Z₀ = L/C",
          "Z₀ = √(C/L)"
        ],
        answer: 0,
        explanation: "Z₀ = √(L/C) where L and C are inductance and capacitance per unit length. For lossless transmission, Z₀ is real."
      },
      {
        q: "The divergence of B is always zero (∇·B = 0) because:",
        options: [
          "Magnetic field lines are straight",
          "Magnetic monopoles do not exist",
          "B is perpendicular to E",
          "Magnetic field is conservative"
        ],
        answer: 1,
        explanation: "∇·B = 0 means magnetic field lines always form closed loops — there are no magnetic monopoles (isolated magnetic charges)."
      },
      {
        q: "The Larmor formula for radiated power from an accelerating charge is P ∝:",
        options: ["q²a", "q²a²", "qa²", "q²v²"],
        answer: 1,
        explanation: "P = q²a²/(6πε₀c³) — Larmor formula. Power radiated is proportional to charge squared and acceleration squared."
      },
      {
        q: "Brewster's angle θ_B is the angle at which:",
        options: [
          "Total reflection occurs",
          "The reflected light is completely polarized (no parallel component)",
          "Refraction does not occur",
          "The refracted ray is along the surface"
        ],
        answer: 1,
        explanation: "At Brewster's angle tan(θ_B) = n₂/n₁, the reflected light has only the perpendicular polarization — the parallel component is fully transmitted."
      },
      {
        q: "Ampere's circuital law in differential form is:",
        options: [
          "∇×B = μ₀J",
          "∇×B = μ₀J + μ₀ε₀∂E/∂t",
          "∇·B = μ₀J",
          "∇×B = ε₀∂E/∂t"
        ],
        answer: 1,
        explanation: "The modified Ampere-Maxwell law: ∇×B = μ₀J + μ₀ε₀∂E/∂t. The second term is the displacement current added by Maxwell."
      },
      {
        q: "The cutoff frequency of a rectangular waveguide for the TE₁₀ mode depends on:",
        options: [
          "The smaller dimension b",
          "The larger dimension a",
          "Both a and b equally",
          "The length of the guide"
        ],
        answer: 1,
        explanation: "fₒ = c/(2a) for TE₁₀ mode — the dominant mode in a rectangular waveguide. It depends only on the larger dimension a."
      },
      {
        q: "The continuity equation for charge and current density is:",
        options: [
          "∂ρ/∂t + ∇·J = 0",
          "∂ρ/∂t − ∇·J = 0",
          "∂J/∂t + ∇·ρ = 0",
          "∇·ρ = 0"
        ],
        answer: 0,
        explanation: "∂ρ/∂t + ∇·J = 0 expresses local charge conservation. It follows directly from Maxwell's equations and is fundamental to electrodynamics."
      }
    ]
  },

  "unit-4": {
    title: "Unit 4: Quantum Mechanics",
    questions: [
      {
        q: "The time-independent Schrödinger equation is:",
        options: [
          "HΨ = iℏ ∂Ψ/∂t",
          "HΨ = EΨ",
          "∇²Ψ = EΨ",
          "iℏ∂Ψ/∂t = EΨ"
        ],
        answer: 1,
        explanation: "HΨ = EΨ is the eigenvalue equation. H = −(ℏ²/2m)∇² + V is the Hamiltonian operator, E is the energy eigenvalue."
      },
      {
        q: "The ground state energy of a particle in a 1D infinite potential well of width L is:",
        options: ["Zero", "h²/(8mL²)", "h²/(2mL²)", "ℏ²π²/(mL²)"],
        answer: 1,
        explanation: "E₁ = π²ℏ²/(2mL²) = h²/(8mL²). The n-th level is Eₙ = n²h²/(8mL²). Zero-point energy is non-zero due to the uncertainty principle."
      },
      {
        q: "The de Broglie wavelength of a particle with momentum p is:",
        options: ["λ = p/h", "λ = h/p", "λ = hp", "λ = ℏ/p"],
        answer: 1,
        explanation: "λ = h/p — de Broglie's hypothesis (1924). For a photon, E = hf and p = E/c = h/λ, giving the same relation."
      },
      {
        q: "Heisenberg's uncertainty principle states that:",
        options: [
          "ΔxΔp ≥ ℏ",
          "ΔxΔp ≥ ℏ/2",
          "ΔxΔp ≥ h",
          "ΔxΔp = ℏ"
        ],
        answer: 1,
        explanation: "ΔxΔp ≥ ℏ/2. The minimum uncertainty product ℏ/2 is achieved for Gaussian wave packets (coherent states)."
      },
      {
        q: "The commutator [x̂, p̂] equals:",
        options: ["0", "iℏ", "−iℏ", "ℏ"],
        answer: 1,
        explanation: "[x̂, p̂] = iℏ. This fundamental commutation relation is the quantum analog of the classical Poisson bracket {x, p} = 1."
      },
      {
        q: "The energy levels of a quantum harmonic oscillator are:",
        options: [
          "Eₙ = nℏω",
          "Eₙ = (n + ½)ℏω",
          "Eₙ = n²ℏω",
          "Eₙ = (2n+1)ℏω/2"
        ],
        answer: 1,
        explanation: "Eₙ = (n+½)ℏω, n = 0,1,2,... The zero-point energy is E₀ = ℏω/2. Levels are equally spaced by ℏω."
      },
      {
        q: "The hydrogen atom ground state energy is:",
        options: ["−13.6 eV", "+13.6 eV", "−27.2 eV", "−3.4 eV"],
        answer: 0,
        explanation: "E₁ = −13.6 eV for n=1 (ground state). Eₙ = −13.6/n² eV. Negative sign indicates bound state."
      },
      {
        q: "The spin quantum number s for an electron has the value:",
        options: ["0", "1", "1/2", "3/2"],
        answer: 2,
        explanation: "The electron has spin s = 1/2, giving mₛ = ±1/2. The magnitude of spin angular momentum is √(s(s+1))ℏ = (√3/2)ℏ."
      },
      {
        q: "In first-order perturbation theory, the correction to energy is:",
        options: [
          "E⁽¹⁾ₙ = ⟨n⁽⁰⁾|H'|n⁽⁰⁾⟩",
          "E⁽¹⁾ₙ = ⟨n⁽⁰⁾|H|n⁽⁰⁾⟩",
          "E⁽¹⁾ₙ = Σₘ|⟨m|H'|n⟩|²/(Eₙ−Eₘ)",
          "E⁽¹⁾ₙ = H'ₙₙ²"
        ],
        answer: 0,
        explanation: "E⁽¹⁾ₙ = ⟨n⁽⁰⁾|H'|n⁽⁰⁾⟩ = H'ₙₙ — the first-order energy correction is just the expectation value of the perturbation in the unperturbed state."
      },
      {
        q: "The selection rule for electric dipole transitions in hydrogen atom is:",
        options: [
          "Δl = 0, Δmₗ = 0",
          "Δl = ±1, Δmₗ = 0, ±1",
          "Δl = ±2, Δmₗ = ±2",
          "Δn = 1 only"
        ],
        answer: 1,
        explanation: "E1 selection rules: Δl = ±1, Δmₗ = 0, ±1, Δmₛ = 0. The photon carries one unit of angular momentum, so l must change by ±1."
      },
      {
        q: "Wave-particle duality was confirmed experimentally by:",
        options: [
          "Photoelectric effect",
          "Compton scattering",
          "Davisson-Germer experiment",
          "Rutherford scattering"
        ],
        answer: 2,
        explanation: "Davisson and Germer (1927) observed electron diffraction from a nickel crystal, directly confirming de Broglie's hypothesis of matter waves."
      },
      {
        q: "For a Hermitian operator Â, which statement is correct?",
        options: [
          "All eigenvalues are imaginary",
          "All eigenvalues are real",
          "Eigenfunctions are not orthogonal",
          "⟨Â⟩ can be complex"
        ],
        answer: 1,
        explanation: "Hermitian operators have real eigenvalues and orthogonal eigenfunctions. Physical observables are represented by Hermitian operators."
      },
      {
        q: "The probability current density J in quantum mechanics is:",
        options: [
          "J = (ℏ/2mi)(Ψ*∇Ψ − Ψ∇Ψ*)",
          "J = |Ψ|²",
          "J = ℏ|∇Ψ|²/m",
          "J = Ψ*Ψ"
        ],
        answer: 0,
        explanation: "J = (ℏ/2mi)(Ψ*∇Ψ − Ψ∇Ψ*). It satisfies the continuity equation ∂|Ψ|²/∂t + ∇·J = 0, ensuring probability conservation."
      },
      {
        q: "The Pauli exclusion principle states that:",
        options: [
          "Two bosons cannot occupy the same state",
          "Two fermions cannot occupy the same quantum state",
          "Electrons must have opposite spins only",
          "All particles obey Fermi-Dirac statistics"
        ],
        answer: 1,
        explanation: "No two identical fermions (half-integer spin) can occupy the same quantum state simultaneously. This underlies the periodic table and stellar stability."
      },
      {
        q: "The Born approximation in scattering theory gives the differential cross-section as proportional to:",
        options: [
          "|V(q)|",
          "|V(q)|²",
          "|V(q)|³",
          "1/|V(q)|²"
        ],
        answer: 1,
        explanation: "dσ/dΩ ∝ |Ṽ(q)|² in Born approximation, where Ṽ(q) is the Fourier transform of the potential and q = kf−ki is the momentum transfer."
      },
      {
        q: "The Dirac equation, unlike the Schrödinger equation, naturally predicts:",
        options: [
          "Wave-particle duality",
          "Electron spin and antiparticles",
          "The uncertainty principle",
          "Energy quantization"
        ],
        answer: 1,
        explanation: "Dirac's relativistic equation automatically gives electron spin (s=1/2) and predicted the positron (antiparticle) — confirmed by Anderson in 1932."
      },
      {
        q: "If two operators commute [A, B] = 0, they:",
        options: [
          "Cannot both be measured",
          "Share a common set of eigenstates",
          "Always have zero expectation value",
          "Must both be Hermitian"
        ],
        answer: 1,
        explanation: "Commuting operators share simultaneous eigenstates. This means both observables can be simultaneously measured with definite values."
      },
      {
        q: "The radial wave function for hydrogen atom n=1, l=0 is:",
        options: [
          "R₁₀ ∝ r e^(−r/a₀)",
          "R₁₀ ∝ e^(−r/a₀)",
          "R₁₀ ∝ r² e^(−r/a₀)",
          "R₁₀ ∝ e^(−2r/a₀)"
        ],
        answer: 1,
        explanation: "R₁₀(r) = 2(1/a₀)^(3/2) e^(−r/a₀). The ground state has no nodes and maximum probability at r = a₀ (Bohr radius)."
      },
      {
        q: "The quantum mechanical tunnel effect explains:",
        options: [
          "Diffraction of electrons",
          "Alpha decay and tunnel diodes",
          "Atomic spectra",
          "Zeeman effect"
        ],
        answer: 1,
        explanation: "Quantum tunneling — passing through a classically forbidden potential barrier — explains alpha decay (Gamow theory) and is the basis of tunnel diodes and STM."
      },
      {
        q: "In the Stern-Gerlach experiment, a beam of silver atoms splits into:",
        options: ["2 beams", "3 beams", "4 beams", "5 beams"],
        answer: 0,
        explanation: "Silver has one unpaired electron with s=1/2, giving 2s+1 = 2 components (ms = +1/2 and −1/2). The beam splits into 2 — direct proof of space quantization."
      }
    ]
  },

  "unit-5": {
    title: "Unit 5: Thermodynamics & Statistical Physics",
    questions: [
      {
        q: "The entropy change in a reversible isothermal expansion of n moles of ideal gas from V₁ to V₂ is:",
        options: ["0", "nR ln(V₂/V₁)", "nCᵥ ln(V₂/V₁)", "nCₚ ln(V₂/V₁)"],
        answer: 1,
        explanation: "ΔS = nR ln(V₂/V₁) for isothermal expansion. Since T is constant, ΔU = 0, so Q = W = nRT ln(V₂/V₁), and ΔS = Q/T."
      },
      {
        q: "The efficiency of a Carnot engine operating between temperatures T_H and T_C is:",
        options: [
          "η = 1 − T_H/T_C",
          "η = T_C/T_H",
          "η = 1 − T_C/T_H",
          "η = (T_H − T_C)/T_C"
        ],
        answer: 2,
        explanation: "η_Carnot = 1 − T_C/T_H = (T_H − T_C)/T_H. This is the maximum efficiency any heat engine can achieve between these temperatures."
      },
      {
        q: "The Maxwell speed distribution gives the most probable speed as:",
        options: [
          "v_mp = √(2kT/m)",
          "v_mp = √(8kT/πm)",
          "v_mp = √(3kT/m)",
          "v_mp = √(kT/m)"
        ],
        answer: 0,
        explanation: "v_mp = √(2kT/m). Compare: mean speed ⟨v⟩ = √(8kT/πm), rms speed v_rms = √(3kT/m). Ordering: v_mp < ⟨v⟩ < v_rms."
      },
      {
        q: "The second law of thermodynamics states that the entropy of an isolated system:",
        options: [
          "Always decreases",
          "Remains constant",
          "Never decreases",
          "Is always zero"
        ],
        answer: 2,
        explanation: "ΔS ≥ 0 for isolated systems. Equality holds for reversible processes, strict inequality for irreversible. This determines the direction of natural processes."
      },
      {
        q: "The Fermi-Dirac distribution function is:",
        options: [
          "f(E) = 1/(e^((E−μ)/kT) − 1)",
          "f(E) = e^(−E/kT)",
          "f(E) = 1/(e^((E−μ)/kT) + 1)",
          "f(E) = 1/(e^(E/kT))"
        ],
        answer: 2,
        explanation: "f_FD(E) = 1/(e^((E−μ)/kT)+1). At T=0, f=1 for E<μ and f=0 for E>μ. The +1 in the denominator reflects the Pauli exclusion principle."
      },
      {
        q: "The Bose-Einstein distribution function is:",
        options: [
          "f(E) = 1/(e^((E−μ)/kT) − 1)",
          "f(E) = 1/(e^((E−μ)/kT) + 1)",
          "f(E) = e^(−(E−μ)/kT)",
          "f(E) = e^(E/kT) − 1"
        ],
        answer: 0,
        explanation: "f_BE(E) = 1/(e^((E−μ)/kT)−1). The −1 allows unlimited occupation. For photons μ=0. As T→0, bosons condense to the ground state (BEC)."
      },
      {
        q: "The equipartition theorem assigns energy ½kT per:",
        options: ["Degree of freedom", "Molecule", "Mode of vibration", "Quantum state"],
        answer: 0,
        explanation: "Each quadratic degree of freedom (translational, rotational, vibrational kinetic, vibrational potential) contributes ½kT to the mean energy."
      },
      {
        q: "The Helmholtz free energy F is defined as:",
        options: ["F = U + TS", "F = U − TS", "F = H − TS", "F = H + TS"],
        answer: 1,
        explanation: "F = U − TS. At constant T and V, equilibrium minimizes F. dF = −SdT − PdV for reversible processes."
      },
      {
        q: "The Gibbs free energy G = H − TS is minimized at equilibrium for processes at constant:",
        options: ["T and V", "T and P", "S and V", "S and P"],
        answer: 1,
        explanation: "G is minimized at constant T and P (the conditions most relevant for chemistry). dG = −SdT + VdP."
      },
      {
        q: "The partition function Z for a canonical ensemble is defined as:",
        options: [
          "Z = Σᵢ e^(+Eᵢ/kT)",
          "Z = Σᵢ e^(−Eᵢ/kT)",
          "Z = Σᵢ Eᵢ e^(−Eᵢ/kT)",
          "Z = ln(Σᵢ Eᵢ)"
        ],
        answer: 1,
        explanation: "Z = Σᵢ e^(−βEᵢ) where β = 1/kT. All thermodynamic quantities follow: F = −kT ln Z, U = −∂ln Z/∂β, etc."
      },
      {
        q: "For an ideal monatomic gas, the molar heat capacity at constant volume Cᵥ is:",
        options: ["R", "3R/2", "5R/2", "3R"],
        answer: 1,
        explanation: "Monatomic gas has 3 translational DOF. Cᵥ = (3/2)R ≈ 12.5 J/mol·K. Diatomic gas: Cᵥ = (5/2)R (adds 2 rotational DOF)."
      },
      {
        q: "Bose-Einstein condensation occurs when:",
        options: [
          "Temperature exceeds the Fermi temperature",
          "A macroscopic fraction of bosons occupies the ground state",
          "All bosons have the same momentum",
          "The chemical potential becomes positive"
        ],
        answer: 1,
        explanation: "BEC occurs below a critical temperature T_c. A macroscopic number of bosons (with μ → 0) accumulate in the zero-momentum ground state."
      },
      {
        q: "The first law of thermodynamics states:",
        options: [
          "dU = dQ + dW",
          "dU = dQ − dW",
          "dS ≥ 0",
          "ΔH = ΔU + PΔV"
        ],
        answer: 0,
        explanation: "dU = dQ + dW (IUPAC convention) or dU = dQ − dW (physics convention, where W is work done by the system). Both express energy conservation."
      },
      {
        q: "The Joule-Thomson effect describes:",
        options: [
          "Temperature change in a reversible adiabatic expansion",
          "Temperature change in an irreversible throttling process",
          "Work done in an isothermal process",
          "Entropy change in an isobaric process"
        ],
        answer: 1,
        explanation: "Joule-Thomson (throttling): gas passes through a porous plug at constant enthalpy. Most gases cool below the inversion temperature; H₂ and He heat up at room T."
      },
      {
        q: "The classical Maxwell-Boltzmann distribution applies when:",
        options: [
          "nλ³_dB >> 1 (high degeneracy)",
          "nλ³_dB << 1 (low degeneracy)",
          "T < T_Fermi",
          "Density is very high"
        ],
        answer: 1,
        explanation: "Classical MB statistics apply when nλ³_dB << 1 (low particle density, high temperature). Both FD and BE distributions reduce to MB in this limit."
      },
      {
        q: "The van der Waals equation of state is:",
        options: [
          "(P + a/V²)(V − b) = nRT",
          "(P + a/V²)(V + b) = nRT",
          "(P − a/V²)(V − b) = nRT",
          "PV = nRT + a/V"
        ],
        answer: 0,
        explanation: "(P + a/V²)(V−b) = nRT. The a/V² term accounts for intermolecular attraction; b accounts for finite molecular volume."
      },
      {
        q: "For a photon gas (blackbody radiation), the energy density is proportional to:",
        options: ["T²", "T³", "T⁴", "T⁵"],
        answer: 2,
        explanation: "Stefan-Boltzmann law: u ∝ T⁴. The total radiated power P = σAT⁴. This follows from Planck's law by integration over all frequencies."
      },
      {
        q: "The Debye model for heat capacity of solids gives Cᵥ ∝ T³ at:",
        options: ["High temperatures", "The Debye temperature", "Low temperatures (T << θ_D)", "All temperatures"],
        answer: 2,
        explanation: "Debye T³ law: Cᵥ ∝ T³ for T << θ_D. At high T, all models give the Dulong-Petit value Cᵥ = 3R (equipartition)."
      },
      {
        q: "Entropy in statistical mechanics is given by Boltzmann's formula:",
        options: ["S = k ln W", "S = −k ln W", "S = kW", "S = k/W"],
        answer: 0,
        explanation: "S = k_B ln W, where W is the number of microstates. This is engraved on Boltzmann's tombstone and connects thermodynamics to statistical mechanics."
      },
      {
        q: "The chemical potential μ is defined thermodynamically as:",
        options: [
          "μ = (∂U/∂S)_{V,N}",
          "μ = (∂U/∂N)_{S,V}",
          "μ = (∂S/∂N)_{U,V}",
          "μ = (∂F/∂V)_{T,N}"
        ],
        answer: 1,
        explanation: "μ = (∂U/∂N)_{S,V} = (∂F/∂N)_{T,V} = (∂G/∂N)_{T,P}. It's the energy cost of adding one particle at fixed entropy and volume."
      }
    ]
  },

  "unit-6": {
    title: "Unit 6: Atomic & Molecular Physics",
    questions: [
      {
        q: "The fine structure in atomic spectra is primarily due to:",
        options: ["Nuclear spin", "Electron-electron repulsion", "Spin-orbit coupling", "External magnetic field"],
        answer: 2,
        explanation: "Fine structure arises from spin-orbit coupling (L·S interaction) and relativistic corrections. It splits energy levels with the same n but different j."
      },
      {
        q: "The Zeeman effect is the splitting of spectral lines in:",
        options: ["An electric field", "A magnetic field", "A gravitational field", "High pressure"],
        answer: 1,
        explanation: "The Zeeman effect is the splitting of spectral lines when atoms are placed in an external magnetic field. Normal Zeeman: triplet. Anomalous Zeeman: spin included."
      },
      {
        q: "Hund's rules determine the ground state by:",
        options: [
          "Minimizing S, then L, then J",
          "Maximizing S, then L, then J (or minimizing J for more than half-filled)",
          "Maximizing J first",
          "Minimizing the total energy directly"
        ],
        answer: 1,
        explanation: "Hund's rules: (1) Max S, (2) Max L, (3) Min J if less than half-filled, Max J if more than half-filled. They give the ground term of multi-electron atoms."
      },
      {
        q: "In NMR spectroscopy, the resonance condition is:",
        options: [
          "ν = γB₀/2π",
          "ν = γB₀",
          "ν = 2πγB₀",
          "ν = γ/B₀"
        ],
        answer: 0,
        explanation: "ν_Larmor = γB₀/2π, where γ is the gyromagnetic ratio. ¹H resonates at ~500 MHz in an 11.7 T magnet. Chemical shifts reveal molecular environment."
      },
      {
        q: "The Stark effect is the splitting of spectral lines in:",
        options: ["A magnetic field", "An electric field", "A radiation field", "A gravitational field"],
        answer: 1,
        explanation: "The Stark effect is splitting/shifting of spectral lines by an external electric field. Linear Stark effect in hydrogen; quadratic in most atoms."
      },
      {
        q: "The selection rule for rotational spectroscopy (rigid rotor) is:",
        options: ["ΔJ = ±1", "ΔJ = 0, ±2", "ΔJ = ±1, ΔM = 0, ±1", "ΔJ = ±2"],
        answer: 0,
        explanation: "For pure rotational (microwave) spectroscopy: ΔJ = ±1. The molecule must have a permanent electric dipole moment. Lines are equally spaced by 2B."
      },
      {
        q: "The total angular momentum quantum number j in the spin-orbit coupling can take values:",
        options: [
          "j = l + s only",
          "j = |l − s| to l + s in integer steps",
          "j = l × s",
          "j = l − s only"
        ],
        answer: 1,
        explanation: "j = |l−s|, |l−s|+1, ..., l+s. For a p electron (l=1) with s=1/2: j = 1/2 or 3/2, giving ²P₁/₂ and ²P₃/₂ states."
      },
      {
        q: "The Rydberg formula for hydrogen spectral series is:",
        options: [
          "1/λ = R_H(1/n₁² − 1/n₂²) with n₂ > n₁",
          "1/λ = R_H(1/n₁² + 1/n₂²)",
          "1/λ = R_H × n²",
          "λ = R_H/n²"
        ],
        answer: 0,
        explanation: "1/λ = R_H(1/n₁² − 1/n₂²), n₂ > n₁. Lyman: n₁=1, Balmer: n₁=2 (visible), Paschen: n₁=3. R_H = 1.097×10⁷ m⁻¹."
      },
      {
        q: "ESR (Electron Spin Resonance) spectroscopy detects transitions between:",
        options: [
          "Nuclear spin levels",
          "Vibrational levels",
          "Electron spin levels split by a magnetic field",
          "Electronic orbital levels"
        ],
        answer: 2,
        explanation: "ESR detects transitions between ms = +1/2 and ms = −1/2 levels (Zeeman split) of unpaired electrons. Used for free radicals and transition metal complexes."
      },
      {
        q: "The g-factor for a free electron is approximately:",
        options: ["1", "2", "0.5", "5.585"],
        answer: 1,
        explanation: "g_e ≈ 2.002 (close to 2). The Dirac equation gives exactly 2; QED corrections add 0.00232. Compare: g_proton ≈ 5.586."
      },
      {
        q: "Vibrational spectroscopy (IR) requires:",
        options: [
          "Change in magnetic moment",
          "Change in dipole moment during vibration",
          "Change in polarizability",
          "Permanent magnetic moment"
        ],
        answer: 1,
        explanation: "IR active modes require a change in dipole moment during vibration. Raman active modes require a change in polarizability. Homonuclear diatomics (N₂, O₂) are IR inactive."
      },
      {
        q: "The Lamb shift is a splitting of:",
        options: [
          "2s and 2p levels in hydrogen",
          "1s and 2s levels",
          "Fine structure levels",
          "Hyperfine structure"
        ],
        answer: 0,
        explanation: "The Lamb shift: the 2S₁/₂ level lies ~1058 MHz above 2P₁/₂ (predicted degenerate by Dirac equation). Explained by vacuum fluctuations in QED."
      },
      {
        q: "The selection rule for vibrational spectroscopy (harmonic oscillator) is:",
        options: ["Δv = ±1", "Δv = 0, ±1", "Δv = ±2", "Δv = any integer"],
        answer: 0,
        explanation: "For a harmonic oscillator: Δv = ±1. Anharmonicity allows overtones (Δv = ±2, ±3, ...) to appear weakly in real molecules."
      },
      {
        q: "The hyperfine structure in atomic spectra arises from:",
        options: [
          "Spin-orbit coupling",
          "Interaction of electron spin with nuclear spin",
          "Zeeman splitting",
          "Relativistic corrections"
        ],
        answer: 1,
        explanation: "Hyperfine structure: interaction of electron magnetic moment with the nuclear magnetic moment (and nuclear electric quadrupole). Much smaller than fine structure."
      },
      {
        q: "In the vector model, the quantum number J for LS coupling satisfies:",
        options: [
          "J = L + S always",
          "J = |L − S| to L + S",
          "J = L × S",
          "J = L − S always"
        ],
        answer: 1,
        explanation: "J = |L−S|, ..., L+S. The total angular momentum J is the vector sum of L and S. The term symbol is written as ²ˢ⁺¹L_J."
      },
      {
        q: "The rotational energy levels of a diatomic molecule are:",
        options: [
          "E_J = BJ²",
          "E_J = BJ(J+1)",
          "E_J = (J+½)hν",
          "E_J = J²h²/8π²I"
        ],
        answer: 1,
        explanation: "E_J = BJ(J+1), J = 0,1,2,... where B = h/8π²I is the rotational constant. Transitions ΔJ = ±1 give equally-spaced lines in the microwave spectrum."
      },
      {
        q: "Paschen-Back effect occurs when:",
        options: [
          "The external magnetic field is very weak",
          "The external magnetic field is so strong that LS coupling breaks down",
          "The electric field is very strong",
          "The temperature is very low"
        ],
        answer: 1,
        explanation: "In a strong B field, L and S decouple and precess independently around B (Paschen-Back). The spectrum simplifies to a pattern similar to the normal Zeeman effect."
      },
      {
        q: "The photoelectric effect demonstrates:",
        options: [
          "Wave nature of light",
          "Particle (photon) nature of light",
          "Dual nature of electrons",
          "Quantization of atomic energy levels"
        ],
        answer: 1,
        explanation: "Photoelectric effect (Einstein 1905): electron emission occurs only if hν > φ (work function), regardless of intensity. This proved light consists of photons."
      },
      {
        q: "The spin-orbit coupling energy is proportional to:",
        options: ["L·S", "L+S", "L²+S²", "L−S"],
        answer: 0,
        explanation: "H_SO = ξ(r)L·S. Using J = L+S: L·S = (J²−L²−S²)/2. This gives energy splitting proportional to J(J+1)−L(L+1)−S(S+1)."
      },
      {
        q: "The 21-cm line in radio astronomy corresponds to:",
        options: [
          "Rotational transition of H₂",
          "Hyperfine transition of neutral hydrogen",
          "Balmer series of hydrogen",
          "Vibrational transition of HI"
        ],
        answer: 1,
        explanation: "The 21-cm (1420 MHz) line comes from the hyperfine flip of the proton spin relative to the electron spin in the hydrogen ground state. Used to map the Milky Way."
      }
    ]
  },

  "unit-7": {
    title: "Unit 7: Solid State Physics",
    questions: [
      {
        q: "The number of Bravais lattices in three dimensions is:",
        options: ["7", "14", "32", "230"],
        answer: 1,
        explanation: "There are 14 Bravais lattices in 3D, grouped into 7 crystal systems. There are 32 point groups and 230 space groups."
      },
      {
        q: "The Bragg condition for X-ray diffraction is:",
        options: [
          "nλ = d sin θ",
          "2d sin θ = nλ",
          "d cos θ = nλ",
          "2d cos θ = nλ"
        ],
        answer: 1,
        explanation: "2d sinθ = nλ (Bragg's law). Constructive interference when path difference = 2d sinθ equals an integer multiple of wavelength."
      },
      {
        q: "The free electron model gives the density of states at the Fermi level proportional to:",
        options: ["E_F²", "E_F^(1/2)", "E_F^(3/2)", "E_F^(-1/2)"],
        answer: 1,
        explanation: "g(E) ∝ E^(1/2) for a 3D free electron gas. At the Fermi level, g(E_F) ∝ E_F^(1/2). The DOS has a √E dependence in 3D."
      },
      {
        q: "In the Kronig-Penney model, the allowed energy bands are separated by:",
        options: ["Allowed bands", "Forbidden gaps", "Fermi levels", "Brillouin zone boundaries"],
        answer: 1,
        explanation: "The periodic potential in the Kronig-Penney model creates energy band gaps at the Brillouin zone boundaries (k = ±nπ/a). Electrons in gaps are forbidden."
      },
      {
        q: "The Hall coefficient R_H for a metal is:",
        options: [
          "R_H = −1/(ne)",
          "R_H = 1/(ne)",
          "R_H = −1/(nec)",
          "R_H = ne"
        ],
        answer: 0,
        explanation: "R_H = −1/(ne) for electrons (negative). The sign determines the carrier type: negative for electrons, positive for holes. |R_H| gives carrier concentration n."
      },
      {
        q: "In a superconductor, the Meissner effect refers to:",
        options: [
          "Zero electrical resistance",
          "Complete expulsion of magnetic flux",
          "Cooper pair formation",
          "Zero thermal conductivity"
        ],
        answer: 1,
        explanation: "Meissner effect: complete expulsion of magnetic field from the interior of a superconductor (B = 0 inside). This is different from mere perfect conductivity."
      },
      {
        q: "The BCS theory of superconductivity explains it through:",
        options: [
          "Magnetic ordering",
          "Cooper pairs (electron-electron attraction via phonons)",
          "Bose-Einstein condensation of electrons",
          "Charge density waves"
        ],
        answer: 1,
        explanation: "BCS (Bardeen-Cooper-Schrieffer, 1957): electrons near the Fermi surface form Cooper pairs via phonon-mediated attraction. These pairs condense into a superconducting ground state."
      },
      {
        q: "The coordination number of atoms in a BCC structure is:",
        options: ["6", "8", "12", "4"],
        answer: 1,
        explanation: "BCC: 8 nearest neighbors (corners touch the body center). FCC: 12 nearest neighbors. Simple cubic: 6."
      },
      {
        q: "Ferroelectric materials exhibit:",
        options: [
          "Spontaneous magnetization",
          "Spontaneous electric polarization below the Curie temperature",
          "Zero electrical resistance",
          "Perfect diamagnetism"
        ],
        answer: 1,
        explanation: "Ferroelectrics have spontaneous electric polarization below T_C (Curie temperature) that can be reversed by an external field. Example: BaTiO₃."
      },
      {
        q: "The effective mass of an electron in a crystal is defined through:",
        options: [
          "m* = ℏ²k/|∂E/∂k|",
          "m* = ℏ²/(d²E/dk²)",
          "m* = m_e always",
          "m* = ℏk²/E"
        ],
        answer: 1,
        explanation: "m* = ℏ²(d²E/dk²)⁻¹. Near a band minimum (positive curvature), m* > 0. Near a band maximum, d²E/dk² < 0, giving m* < 0 (holes)."
      },
      {
        q: "The number of atoms per unit cell in an FCC structure is:",
        options: ["1", "2", "3", "4"],
        answer: 3,
        explanation: "FCC has 8 corner atoms (×1/8) + 6 face atoms (×1/2) = 1 + 3 = 4 atoms per unit cell. BCC has 2, SC has 1."
      },
      {
        q: "Ferromagnetism arises from:",
        options: [
          "Orbital magnetic moments only",
          "Exchange interaction aligning electron spins parallel",
          "Antiparallel alignment of spins",
          "Diamagnetic response to external field"
        ],
        answer: 1,
        explanation: "Ferromagnetism: quantum exchange interaction (Heisenberg model) aligns spins parallel, creating spontaneous magnetization. Occurs in Fe, Co, Ni below T_Curie."
      },
      {
        q: "The Debye-Scherrer formula for crystallite size d is:",
        options: [
          "d = Kλ/(β cos θ)",
          "d = β cos θ/Kλ",
          "d = Kλ/(β sin θ)",
          "d = Kβ/(λ cos θ)"
        ],
        answer: 0,
        explanation: "d = Kλ/(β cosθ) — Scherrer equation. K ≈ 0.9 (shape factor), β = XRD peak width (FWHM), θ = Bragg angle. Used to estimate nanoparticle size."
      },
      {
        q: "In an intrinsic semiconductor, the Fermi level at T = 0 K lies:",
        options: [
          "In the conduction band",
          "In the valence band",
          "In the middle of the band gap",
          "At the top of the valence band"
        ],
        answer: 2,
        explanation: "In an intrinsic semiconductor, E_F lies near the middle of the gap (exactly at mid-gap if effective masses are equal). At T > 0, thermally excited electrons leave holes."
      },
      {
        q: "The London penetration depth λ_L describes:",
        options: [
          "The depth of X-ray penetration",
          "The depth over which magnetic field decays in a superconductor",
          "The range of Cooper pair correlation",
          "The mean free path of phonons"
        ],
        answer: 1,
        explanation: "Magnetic field decays exponentially into a superconductor: B(x) = B₀e^(−x/λ_L). λ_L ~ 50–500 nm. The coherence length ξ is the Cooper pair size."
      },
      {
        q: "The energy gap in a BCS superconductor at T = 0 is related to T_c by:",
        options: [
          "2Δ(0) = kT_c",
          "2Δ(0) = 3.52 kT_c",
          "2Δ(0) = kT_c/2",
          "2Δ(0) = 2kT_c"
        ],
        answer: 1,
        explanation: "BCS prediction: 2Δ(0) = 3.52 k_B T_c. This ratio is a universal prediction of BCS theory and is well confirmed for conventional superconductors."
      },
      {
        q: "Piezoelectric materials generate electric polarization when:",
        options: [
          "Heated",
          "Subjected to mechanical stress",
          "Placed in a magnetic field",
          "Cooled below the Curie temperature"
        ],
        answer: 1,
        explanation: "Piezoelectricity: mechanical stress → electric polarization (direct effect); electric field → mechanical strain (converse effect). Used in sensors, actuators, quartz watches."
      },
      {
        q: "The Wiedemann-Franz law relates:",
        options: [
          "Electrical and thermal conductivities",
          "Electrical conductivity and Hall coefficient",
          "Thermal conductivity and heat capacity",
          "Resistivity and temperature"
        ],
        answer: 0,
        explanation: "κ/(σT) = L₀ = π²k_B²/(3e²) = 2.44×10⁻⁸ WΩK⁻². The Lorenz number L₀ is constant for metals. Both κ and σ are carried by electrons."
      },
      {
        q: "The first Brillouin zone of a simple cubic lattice with lattice constant a is:",
        options: [
          "A sphere of radius π/a",
          "A cube with side 2π/a",
          "A cube with side π/a in k-space",
          "A face-centered cube in k-space"
        ],
        answer: 2,
        explanation: "The first BZ of SC is a cube in k-space: −π/a < kₓ,ky,kz < π/a. Side length = 2π/a but the BZ cube has half-length π/a from the origin."
      },
      {
        q: "Type II superconductors differ from Type I in that they:",
        options: [
          "Have higher T_c but no Meissner effect",
          "Allow partial flux penetration in the vortex state between H_c1 and H_c2",
          "Have zero resistance but non-zero B inside",
          "Are always ceramics (high-Tc materials)"
        ],
        answer: 1,
        explanation: "Type II: above H_c1, magnetic flux penetrates as quantized vortices (mixed state). Superconductivity persists until H_c2 >> H_c1. Used for high-field magnets (Nb-Ti, YBCO)."
      }
    ]
  },

  "unit-8": {
    title: "Unit 8: Nuclear Physics",
    questions: [
      {
        q: "The semi-empirical mass formula does NOT include which term?",
        options: ["Volume term", "Surface term", "Gravitational term", "Coulomb term"],
        answer: 2,
        explanation: "The SEMF (Bethe-Weizsäcker) has: volume, surface, Coulomb, asymmetry, and pairing terms. Gravity is negligible at nuclear scales."
      },
      {
        q: "The binding energy per nucleon is maximum for:",
        options: ["Hydrogen", "Iron-56 (⁵⁶Fe)", "Uranium-238", "Helium-4"],
        answer: 1,
        explanation: "⁵⁶Fe has the highest binding energy per nucleon (~8.79 MeV). Elements lighter than Fe release energy by fusion; heavier than Fe release energy by fission."
      },
      {
        q: "Alpha decay reduces the atomic number Z by:",
        options: ["1", "2", "4", "0"],
        answer: 1,
        explanation: "Alpha particle is ⁴He: Z decreases by 2, A decreases by 4. Example: ²³⁸U → ²³⁴Th + ⁴He."
      },
      {
        q: "The half-life T₁/₂ is related to the decay constant λ by:",
        options: [
          "T₁/₂ = λ/ln2",
          "T₁/₂ = ln2/λ",
          "T₁/₂ = 1/λ",
          "T₁/₂ = λ·ln2"
        ],
        answer: 1,
        explanation: "T₁/₂ = ln2/λ = 0.693/λ. The mean lifetime τ = 1/λ = T₁/₂/ln2. N(t) = N₀e^(−λt)."
      },
      {
        q: "The liquid drop model of the nucleus was proposed by:",
        options: ["Bohr and Wheeler", "Rutherford", "Fermi", "Yukawa"],
        answer: 0,
        explanation: "Bohr and Wheeler (1939) developed the liquid drop model explaining nuclear fission. The surface tension and Coulomb repulsion compete, allowing deformation and fission."
      },
      {
        q: "Magic numbers in nuclear physics (2, 8, 20, 28, 50, 82, 126) correspond to:",
        options: [
          "Closed proton shells only",
          "Closed neutron shells only",
          "Closed proton or neutron shells",
          "Equal proton and neutron numbers"
        ],
        answer: 2,
        explanation: "Magic numbers represent closed nuclear shells (either protons or neutrons). Nuclei with magic numbers are particularly stable — explained by the nuclear shell model."
      },
      {
        q: "The range of nuclear force is approximately:",
        options: ["10⁻¹⁵ m (1 fm)", "10⁻¹⁰ m", "10⁻¹² m", "Infinite"],
        answer: 0,
        explanation: "Nuclear force has range ~1–2 fm (1 fm = 10⁻¹⁵ m). It's mediated by pion exchange (Yukawa). Beyond ~2 fm it drops exponentially."
      },
      {
        q: "In nuclear fission, the Q value (energy released) per fission of ²³⁵U is approximately:",
        options: ["1 MeV", "20 MeV", "200 MeV", "2000 MeV"],
        answer: 2,
        explanation: "Fission of ²³⁵U releases ~200 MeV per fission. Compare: chemical reactions release ~1-10 eV. This makes nuclear fuel ~10⁷ times more energy-dense."
      },
      {
        q: "The Geiger-Nuttall law relates alpha decay half-life to:",
        options: [
          "The nuclear mass",
          "The alpha particle energy (log T₁/₂ ∝ 1/√E_α)",
          "The atomic number Z",
          "The neutron number"
        ],
        answer: 1,
        explanation: "Geiger-Nuttall law: log T₁/₂ ∝ 1/√E_α. Higher energy alpha particles have shorter half-lives. Explained by Gamow's quantum tunneling through the Coulomb barrier."
      },
      {
        q: "Beta-minus decay involves:",
        options: [
          "Emission of a positron and neutrino",
          "Emission of an electron and antineutrino",
          "Capture of an orbital electron",
          "Emission of an alpha particle"
        ],
        answer: 1,
        explanation: "β⁻ decay: n → p + e⁻ + ν̄_e. A neutron in the nucleus converts to a proton, emitting an electron and an electron antineutrino."
      },
      {
        q: "The nuclear shell model was proposed to explain magic numbers by:",
        options: [
          "Bohr and Wheeler",
          "Maria Goeppert Mayer and Jensen",
          "Yukawa",
          "Gamow"
        ],
        answer: 1,
        explanation: "Goeppert Mayer and Jensen (Nobel 1963) added strong spin-orbit coupling to the nuclear shell model, correctly reproducing all magic numbers."
      },
      {
        q: "Isospin (I-spin) conservation in nuclear reactions implies:",
        options: [
          "Charge is conserved",
          "Protons and neutrons are treated as two states of a nucleon",
          "Baryon number is conserved",
          "Angular momentum is conserved"
        ],
        answer: 1,
        explanation: "Isospin: proton (T₃ = +1/2) and neutron (T₃ = −1/2) are two states of the nucleon. Strong interactions conserve total isospin T. Introduced by Heisenberg."
      },
      {
        q: "The four fundamental interactions in order of decreasing strength are:",
        options: [
          "Strong, electromagnetic, weak, gravity",
          "Electromagnetic, strong, weak, gravity",
          "Strong, weak, electromagnetic, gravity",
          "Gravity, strong, electromagnetic, weak"
        ],
        answer: 0,
        explanation: "Relative strengths: Strong (1) > EM (10⁻²) > Weak (10⁻⁶) > Gravity (10⁻³⁹). The strong force binds quarks and nucleons; gravity is negligible at the nuclear scale."
      },
      {
        q: "Quarks were proposed by Gell-Mann to explain:",
        options: [
          "Radioactive decay",
          "The classification (multiplets) of hadrons",
          "Nuclear binding energy",
          "Neutrino oscillations"
        ],
        answer: 1,
        explanation: "Gell-Mann (1964) proposed quarks to explain the 'eightfold way' multiplets of hadrons. Three quarks (u, d, s) organize mesons and baryons into SU(3) multiplets."
      },
      {
        q: "The Q value of a nuclear reaction is defined as:",
        options: [
          "Q = (Mass of products − Mass of reactants)c²",
          "Q = (Mass of reactants − Mass of products)c²",
          "Q = Total kinetic energy of products",
          "Q = Binding energy of target nucleus"
        ],
        answer: 1,
        explanation: "Q = (Σm_reactants − Σm_products)c². Q > 0: exothermic (energy released). Q < 0: endothermic (requires energy input). Often expressed in MeV."
      },
      {
        q: "The moderator in a nuclear reactor slows neutrons by:",
        options: [
          "Absorbing them and re-emitting at lower energy",
          "Elastic collisions, most effective with low-mass nuclei",
          "Magnetic deflection",
          "Increasing the cross-section"
        ],
        answer: 1,
        explanation: "Moderators (H₂O, D₂O, graphite) slow fast neutrons via elastic collisions. Most efficient with light nuclei (maximum energy transfer when masses are equal)."
      },
      {
        q: "The proton-proton cycle in the Sun is an example of:",
        options: ["Nuclear fission", "Nuclear fusion", "Beta decay chain", "Alpha decay chain"],
        answer: 1,
        explanation: "The pp cycle: 4H → ⁴He + 2e⁺ + 2ν_e + energy. It's nuclear fusion, the primary energy source in the Sun and other main-sequence stars."
      },
      {
        q: "The Yukawa potential V(r) = −g²e^(−r/R)/r gives the nuclear force range R as:",
        options: [
          "R = ℏ/(m_π c) ≈ 1.4 fm",
          "R = m_π c/ℏ",
          "R = ℏc/m_π",
          "R = m_π/ℏc"
        ],
        answer: 0,
        explanation: "R = ℏ/(m_π c) = ℏc/(m_π c²) ≈ 197 MeV·fm / 140 MeV ≈ 1.4 fm. The heavier the exchange particle, the shorter the range."
      },
      {
        q: "Nuclear magnetic moment is measured in units of:",
        options: [
          "Bohr magneton (μ_B)",
          "Nuclear magneton (μ_N)",
          "Weber",
          "Ampere·m²"
        ],
        answer: 1,
        explanation: "Nuclear magneton μ_N = eℏ/(2m_p) = 5.05×10⁻²⁷ J/T. μ_N = μ_B/1836 since the proton is ~1836 times heavier than the electron."
      },
      {
        q: "The compound nucleus model explains which nuclear reaction feature?",
        options: [
          "Direct reactions with short interaction time",
          "Resonances in cross-section vs. energy curves",
          "Spallation reactions",
          "Alpha decay lifetime"
        ],
        answer: 1,
        explanation: "Compound nucleus (Bohr, 1936): the projectile merges with the target to form an excited compound nucleus that forgets how it formed. Explains sharp resonances in σ(E)."
      }
    ]
  },

  "unit-9": {
    title: "Unit 9: Electronics",
    questions: [
      {
        q: "In a common emitter transistor amplifier, the phase difference between input and output is:",
        options: ["0°", "90°", "180°", "270°"],
        answer: 2,
        explanation: "In CE configuration, when input voltage increases, Ic increases, voltage drop across Rc increases, so output voltage decreases — giving 180° phase inversion."
      },
      {
        q: "The voltage gain of an ideal operational amplifier (op-amp) is:",
        options: ["Zero", "Unity", "Infinite", "Depends on supply voltage"],
        answer: 2,
        explanation: "An ideal op-amp has infinite open-loop voltage gain (A_OL → ∞), infinite input impedance, zero output impedance, and infinite bandwidth."
      },
      {
        q: "A full-wave rectifier has ripple frequency:",
        options: ["Equal to supply frequency f", "Half the supply frequency f/2", "Double the supply frequency 2f", "Four times f"],
        answer: 2,
        explanation: "Full-wave rectifier: both half cycles are rectified, giving output pulses at twice the input frequency (2f). Half-wave: ripple = f."
      },
      {
        q: "The output of an XOR gate is high when:",
        options: [
          "Both inputs are high",
          "Both inputs are low",
          "The inputs are different",
          "At least one input is high"
        ],
        answer: 2,
        explanation: "XOR (exclusive OR): output = 1 when inputs differ (A⊕B = 1 iff A ≠ B). Truth table: 00→0, 01→1, 10→1, 11→0."
      },
      {
        q: "The key feature of a JFET compared to a BJT is:",
        options: [
          "Current-controlled device",
          "Voltage-controlled device with high input impedance",
          "Lower voltage operation",
          "Requires a base current"
        ],
        answer: 1,
        explanation: "FET is voltage-controlled (gate voltage controls drain current). Gate draws negligible current → very high input impedance (~10⁸-10¹⁵ Ω). BJT is current-controlled."
      },
      {
        q: "The 555 timer in astable mode generates:",
        options: ["A single pulse", "A continuous square wave", "A sawtooth wave", "A sinusoidal wave"],
        answer: 1,
        explanation: "In astable mode, the 555 oscillates continuously, generating a rectangular wave. Frequency f = 1.44/[(R_A + 2R_B)C]."
      },
      {
        q: "The current gain β (h_FE) of a BJT in common-emitter configuration is defined as:",
        options: [
          "β = I_C/I_B",
          "β = I_B/I_C",
          "β = I_E/I_B",
          "β = I_C/I_E"
        ],
        answer: 0,
        explanation: "β = h_FE = I_C/I_B (typical values 50–300). Also I_E = I_C + I_B and α = I_C/I_E = β/(β+1)."
      },
      {
        q: "The Barkhausen criterion for oscillation requires:",
        options: [
          "Loop gain |Aβ| > 1 and phase shift = 180°",
          "Loop gain |Aβ| = 1 and total phase shift = 0° (or 360°)",
          "Loop gain |Aβ| < 1",
          "Negative feedback only"
        ],
        answer: 1,
        explanation: "Barkhausen: for sustained oscillation, |Aβ| = 1 (unity loop gain) and ∠(Aβ) = 0° or 360° (positive feedback). In practice |Aβ| starts > 1 then settles."
      },
      {
        q: "In a p-n junction diode, the depletion region width increases when:",
        options: [
          "Forward biased",
          "Reverse biased",
          "No bias applied",
          "Temperature increases"
        ],
        answer: 1,
        explanation: "Reverse bias: external field aids the built-in field, sweeping more majority carriers away and widening the depletion region. Forward bias narrows it."
      },
      {
        q: "The inverting amplifier using an op-amp with R_f = 100 kΩ and R_in = 10 kΩ has voltage gain:",
        options: ["−10", "+10", "−0.1", "+0.1"],
        answer: 0,
        explanation: "Inverting amplifier: A_v = −R_f/R_in = −100k/10k = −10. The negative sign indicates 180° phase inversion."
      },
      {
        q: "Amplitude modulation (AM) produces a signal with:",
        options: [
          "Carrier frequency only",
          "Carrier plus two sidebands at f_c ± f_m",
          "Message frequency only",
          "Carrier minus sidebands"
        ],
        answer: 1,
        explanation: "AM: s(t) = A_c[1 + k_a m(t)]cos(2πf_c t). This contains the carrier (f_c) and sidebands at f_c + f_m and f_c − f_m. Bandwidth = 2f_m."
      },
      {
        q: "A flip-flop is a basic:",
        options: ["Combinational logic circuit", "Bistable memory element (1 bit)", "Amplifier", "A/D converter"],
        answer: 1,
        explanation: "A flip-flop is a bistable multivibrator — it has two stable states (0 and 1) and stores 1 bit of information. Basic building block of registers and memory."
      },
      {
        q: "The Zener diode is primarily used as:",
        options: [
          "A rectifier",
          "An amplifier",
          "A voltage regulator",
          "An oscillator"
        ],
        answer: 2,
        explanation: "Zener diodes operate in reverse breakdown at a fixed voltage V_Z (zener voltage), making them ideal voltage references and regulators."
      },
      {
        q: "The common-base current gain α is related to common-emitter gain β by:",
        options: [
          "α = β/(β+1)",
          "α = β+1",
          "α = 1/β",
          "α = β−1"
        ],
        answer: 0,
        explanation: "α = β/(β+1) and β = α/(1−α). Since β >> 1 typically, α ≈ 1. For β = 100: α = 100/101 ≈ 0.99."
      },
      {
        q: "In frequency modulation (FM), the modulation index β_FM is defined as:",
        options: [
          "β_FM = f_c/f_m",
          "β_FM = Δf/f_m",
          "β_FM = A_c × f_m",
          "β_FM = f_m/Δf"
        ],
        answer: 1,
        explanation: "β_FM = Δf/f_m, where Δf = k_f × A_m is the frequency deviation and f_m is the message frequency. FM bandwidth ≈ 2(Δf + f_m) = 2f_m(β+1)."
      },
      {
        q: "The truth table for a NAND gate is the complement of:",
        options: ["OR gate", "NOR gate", "AND gate", "XOR gate"],
        answer: 2,
        explanation: "NAND = NOT·AND. Output of NAND is the complement of AND. NAND is a universal gate — any Boolean function can be implemented using only NAND gates."
      },
      {
        q: "For an ideal differentiator op-amp circuit, the output is:",
        options: [
          "V_out = −RC × dV_in/dt",
          "V_out = −(1/RC)∫V_in dt",
          "V_out = V_in",
          "V_out = RC × V_in"
        ],
        answer: 0,
        explanation: "Differentiator: V_out = −RC(dV_in/dt). Input capacitor C + feedback resistor R. Used to detect edges/transitions in signals."
      },
      {
        q: "The pinch-off voltage in a JFET is the gate voltage at which:",
        options: [
          "The transistor turns on",
          "The drain current becomes maximum",
          "The channel is completely depleted and drain current becomes zero (approximately)",
          "Gate current flows"
        ],
        answer: 2,
        explanation: "Pinch-off (V_P): when V_GS = V_P, the depletion regions close the channel. For V_GS < V_P (n-channel), I_D ≈ 0. Normal operation: V_P < V_GS < 0."
      },
      {
        q: "A synchronous counter differs from an asynchronous counter in that:",
        options: [
          "It counts faster in all cases",
          "All flip-flops are clocked simultaneously",
          "It uses fewer flip-flops",
          "It can only count up"
        ],
        answer: 1,
        explanation: "Synchronous: all FFs clocked together → no cumulative propagation delay. Asynchronous (ripple): FF output clocks the next FF → slower due to cascaded delays."
      },
      {
        q: "The output frequency of an astable multivibrator using two BJTs is approximately:",
        options: [
          "f = 1/(RC)",
          "f = 1/(0.693 × RC) for equal R and C",
          "f = 0.693/(2RC)",
          "f ≈ 1/(1.39RC) for equal R and C"
        ],
        answer: 3,
        explanation: "For equal R and C: T ≈ 1.386RC, so f = 1/T ≈ 1/(1.386RC) ≈ 0.72/(RC). Each half-cycle ≈ 0.693RC (one time constant)."
      }
    ]
  },

  "unit-10": {
    title: "Unit 10: Experimental Physics",
    questions: [
      {
        q: "The Hall coefficient R_H is measured to determine:",
        options: [
          "Resistivity of a material",
          "Type and concentration of charge carriers",
          "Band gap energy",
          "Dielectric constant"
        ],
        answer: 1,
        explanation: "Hall effect: R_H = V_H × d/(I × B). Sign of R_H determines carrier type (+ve = holes, −ve = electrons). |R_H| gives carrier concentration n = 1/(ne|R_H|)."
      },
      {
        q: "In error analysis, the percentage error of a quantity Z = A × B is:",
        options: [
          "ΔZ/Z = ΔA/A − ΔB/B",
          "ΔZ/Z = ΔA/A + ΔB/B",
          "ΔZ/Z = ΔA × ΔB",
          "ΔZ/Z = (ΔA + ΔB)/(A + B)"
        ],
        answer: 1,
        explanation: "For Z = A × B: relative error ΔZ/Z = ΔA/A + ΔB/B. Errors add for multiplication, division, powers (multiply by exponent)."
      },
      {
        q: "The e/m ratio of an electron was first measured by:",
        options: ["Millikan", "Thomson", "Rutherford", "Compton"],
        answer: 1,
        explanation: "J.J. Thomson (1897) measured e/m = 1.76×10¹¹ C/kg using cathode ray tubes with crossed electric and magnetic fields, discovering the electron."
      },
      {
        q: "A Geiger-Müller counter detects radiation by:",
        options: [
          "Fluorescence of a scintillator crystal",
          "Ionization of gas producing a pulse",
          "Semiconductor electron-hole pair creation",
          "Photographic film exposure"
        ],
        answer: 1,
        explanation: "GM tube: radiation ionizes gas → avalanche ionization due to high voltage → voltage pulse detected. Used for β and γ radiation. Simple but gives no energy info."
      },
      {
        q: "The random error in a measurement can be reduced by:",
        options: [
          "Calibrating the instrument",
          "Taking more measurements and averaging",
          "Using a different instrument",
          "Correcting for systematic errors"
        ],
        answer: 1,
        explanation: "Random errors decrease as 1/√N with N measurements. Standard error of the mean = σ/√N. Systematic errors cannot be reduced by averaging."
      },
      {
        q: "The Hall voltage V_H in a sample is given by:",
        options: [
          "V_H = IB/(ned)",
          "V_H = IBd/(ne)",
          "V_H = neI/(Bd)",
          "V_H = ned/(IB)"
        ],
        answer: 0,
        explanation: "V_H = IB/(ned), where I = current, B = magnetic field, n = carrier density, e = charge, d = thickness. Higher n gives smaller Hall voltage."
      },
      {
        q: "A scintillation detector works on the principle of:",
        options: [
          "Gas ionization",
          "Semiconductor band gap",
          "Light emission when radiation passes through a crystal",
          "Thermal detection"
        ],
        answer: 2,
        explanation: "Scintillator: radiation excites atoms → de-excitation emits photons → photomultiplier tube converts to electrical pulse. NaI(Tl) is common for γ detection."
      },
      {
        q: "The propagation of error for Z = A/B is:",
        options: [
          "(ΔZ/Z)² = (ΔA/A)² × (ΔB/B)²",
          "(ΔZ/Z)² = (ΔA/A)² + (ΔB/B)²",
          "ΔZ = ΔA/B + A·ΔB/B²",
          "ΔZ/Z = ΔA/A − ΔB/B"
        ],
        answer: 1,
        explanation: "For Z = A/B with independent errors: (ΔZ/Z)² = (ΔA/A)² + (ΔB/B)². Taking the square root gives the relative uncertainty in Z."
      },
      {
        q: "The Millikan oil drop experiment measured:",
        options: [
          "Charge-to-mass ratio of electron",
          "The elementary charge e",
          "Mass of the electron directly",
          "Speed of electron"
        ],
        answer: 1,
        explanation: "Millikan (1909): balanced gravitational and electric forces on charged oil drops. Found charge always a multiple of e = 1.6×10⁻¹⁹ C — proving charge quantization."
      },
      {
        q: "Systematic errors differ from random errors in that they:",
        options: [
          "Can be reduced by taking more measurements",
          "Are always larger",
          "Shift all measurements consistently in one direction",
          "Are caused by instrument noise"
        ],
        answer: 2,
        explanation: "Systematic errors (bias) affect all measurements in the same direction/amount. They don't cancel on averaging. Examples: zero error, wrong calibration, parallax."
      },
      {
        q: "In the Franck-Hertz experiment, the discrete energy levels of mercury are demonstrated by:",
        options: [
          "X-ray emission",
          "Periodic drops in the anode current as accelerating voltage increases",
          "The photoelectric effect",
          "Magnetic deflection"
        ],
        answer: 1,
        explanation: "Franck-Hertz (1914): current drops when V = n×4.9V as electrons lose energy in inelastic collisions exciting mercury atoms. Direct evidence of discrete energy levels."
      },
      {
        q: "A lock-in amplifier is primarily used to:",
        options: [
          "Amplify DC signals",
          "Measure very small AC signals buried in noise (phase-sensitive detection)",
          "Generate reference frequencies",
          "Measure resistance directly"
        ],
        answer: 1,
        explanation: "Lock-in amplifier: multiplies signal by a reference sine wave at a known frequency, then low-pass filters. Extracts signals 10⁶ times smaller than the noise floor."
      },
      {
        q: "The sensitivity of a galvanometer is defined as:",
        options: [
          "Current per unit deflection",
          "Deflection per unit current (or voltage)",
          "Resistance of the galvanometer",
          "Full-scale deflection current"
        ],
        answer: 1,
        explanation: "Sensitivity = deflection / current (mm/μA or div/μA). A more sensitive galvanometer requires less current for the same deflection."
      },
      {
        q: "In X-ray crystallography, the structure factor F(hkl) determines:",
        options: [
          "The lattice type only",
          "The intensity and phase of diffracted beams from a crystal",
          "The wavelength of X-rays",
          "The absorption coefficient"
        ],
        answer: 1,
        explanation: "F(hkl) = Σⱼ fⱼ exp[2πi(hxⱼ + kyⱼ + lzⱼ)]. Its magnitude squared gives diffraction intensity. It explains systematic absences due to lattice centering or glide planes."
      },
      {
        q: "The Compton effect demonstrates:",
        options: [
          "Wave nature of light",
          "Particle (photon) nature of X-rays",
          "Quantization of atomic levels",
          "Wave nature of electrons"
        ],
        answer: 1,
        explanation: "Compton scattering (1923): X-ray photon imparts momentum to a free electron. The wavelength shift Δλ = (h/m_e c)(1−cosθ) confirmed the photon has momentum p = h/λ."
      },
      {
        q: "The efficiency of a Geiger-Müller counter for gamma rays is:",
        options: ["Nearly 100%", "About 50%", "Less than 5%", "About 25%"],
        answer: 2,
        explanation: "GM counters have ~1–2% efficiency for γ rays (most pass through gas) but near 100% for β particles. Scintillators (NaI) are much better for γ detection."
      },
      {
        q: "Least count error of an instrument is:",
        options: [
          "Always the largest source of error",
          "The smallest division that can be read/estimated on the instrument",
          "Equal to the systematic error",
          "The rounding error in calculation"
        ],
        answer: 1,
        explanation: "Least count = smallest measurable value = one smallest division (or 1/10th with estimation). It sets the limit of resolution: e.g., 0.1 mm for a millimeter scale."
      },
      {
        q: "In the measurement of specific charge (e/m) by Thomson's method, crossed E and B fields are used to:",
        options: [
          "Accelerate the electrons",
          "Select electrons with a specific velocity (velocity selector)",
          "Deflect electrons for detection",
          "Ionize the gas"
        ],
        answer: 1,
        explanation: "With E and B perpendicular: an electron travels undeflected when eE = evB, giving v = E/B. This velocity selector allows precise measurement of e/m."
      },
      {
        q: "The standard deviation of a set of measurements is a measure of:",
        options: [
          "Systematic error",
          "Precision (spread) of the measurements",
          "Accuracy of the measurements",
          "Zero error of the instrument"
        ],
        answer: 1,
        explanation: "Standard deviation σ measures precision (repeatability/spread). Accuracy depends on how close the mean is to the true value. High precision ≠ high accuracy."
      },
      {
        q: "A semiconductor detector (like Si or Ge) for radiation works by:",
        options: [
          "Gas ionization",
          "Electron-hole pair creation in a reverse-biased p-n junction",
          "Scintillation followed by photomultiplier",
          "Thermal heating"
        ],
        answer: 1,
        explanation: "Semiconductor detector: radiation creates electron-hole pairs in a depleted p-n junction. Collected by electric field → current pulse proportional to radiation energy. Excellent energy resolution."
      }
    ]
  }

};
