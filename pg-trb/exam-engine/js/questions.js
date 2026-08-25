// central PG-TRB Physics Question Database
const QUESTION_DATABASE = [
    {
        id: "q_el_001",
        unit: "Unit IX: Electronics",
        topic: "Diodes",
        difficulty: "Medium",
        question: "An ideal Silicon diode (\\(\\eta = 2\\)) has a reverse saturation leakage current of \\(I_0 = 10\\ \\text{nA}\\) at a room temperature of \\(T = 300\\ \\text{K}\\). Calculate its dynamic AC forward resistance (\\(r_f\\)) when a forward bias voltage of \\(0.65\\ \\text{V}\\) is applied across the junction.",
        options: [
            "A) 12.0 \\(\\Omega\\)",
            "B) 18.0 \\(\\Omega\\)",
            "C) 24.3 \\(\\Omega\\)",
            "D) 5.17 \\(\\Omega\\)"
        ],
        correct: 1, // B
        explanation: "1. Apply the Shockley Diode equation to calculate the active forward current \\(I\\):\\n$$I = I_0 \\left(e^{\\frac{V}{\\eta V_T}} - 1\\right)$$\\nAt \\(300\\ \\text{K}\\), the thermal voltage is \\(V_T = \\frac{kT}{q} \\approx 25.86\\ \\text{mV} = 0.02586\\ \\text{V}\\).\\nSubstitute the given values into the equation:\\n$$\\frac{V}{\\eta V_T} = \\frac{0.65}{2 \\times 0.02586} = \\frac{0.65}{0.05172} \\approx 12.568$$\\n$$I = (10 \\times 10^{-9}\\ \\text{A}) \\times \\left(e^{12.568} - 1\\right) \\approx 10 \\times 10^{-9} \\times (287295 - 1) \\approx 2.87\\ \\text{mA}$$\\n\\n2. Calculate the dynamic forward AC resistance \\(r_f\\):\\n$$r_f \\approx \\frac{\\eta V_T}{I} = \\frac{2 \\times 25.86\\ \\text{mV}}{2.87\\ \\text{mA}} = \\frac{51.72\\ \\text{mV}}{2.87\\ \\text{mA}} \\approx 18.02\\ \\Omega$$"
    },
    {
        id: "q_el_002",
        unit: "Unit IX: Electronics",
        topic: "Diodes",
        difficulty: "Hard",
        question: "A Zener voltage regulator circuit uses a \\(6.0\\ \\text{V}\\) Zener diode. The unregulated input DC voltage fluctuates between \\(12\\ \\text{V}\\) and \\(18\\ \\text{V}\\), and the load current varies from \\(0\\ \\text{mA}\\) to \\(40\\ \\text{mA}\\). If the Zener diode requires a minimum knee current of \\(I_{ZK} = 2\\ \\text{mA}\\) to maintain regulation, what is the maximum permissible value of the series current-limiting resistor \\(R_S\\)?",
        options: [
            "A) 100 \\(\\Omega\\)",
            "B) 120 \\(\\Omega\\)",
            "C) 142 \\(\\Omega\\)",
            "D) 150 \\(\\Omega\\)"
        ],
        correct: 2, // C
        explanation: "1. Identify the Zener regulator design constraint for the maximum value of \\(R_S\\). This occurs under the **worst-case low input voltage** (\\(V_{in,\\text{min}}\\)) and **worst-case maximum load current** (\\(I_{L,\\text{max}}\\)):\\n$$R_{S,\\text{max}} = \\frac{V_{in,\\text{min}} - V_Z}{I_{L,\\text{max}} + I_{ZK}}$$\\n\\n2. Substitute the given values into the design equation:\\n$$V_{in,\\text{min}} = 12\\ \\text{V}$$\\n$$V_Z = 6.0\\ \\text{V}$$\\n$$I_{L,\\text{max}} = 40\\ \\text{mA} = 0.040\\ \\text{A}$$\\n$$I_{ZK} = 2\\ \\text{mA} = 0.002\\ \\text{A}$$\\n\\n3. Compute the maximum resistance value:\\n$$R_{S,\\text{max}} = \\frac{12 - 6.0}{0.040 + 0.002} = \\frac{6.0\\ \\text{V}}{0.042\\ \\text{A}} \\approx 142.86\\ \\Omega$$\\nIf \\(R_S\\) exceeds this limit, the voltage drop across it will be too large under high load, causing the output voltage to fall below \\(6\\ \\text{V}\\)."
    },
    {
        id: "q_el_003",
        unit: "Unit IX: Electronics",
        topic: "Operational Amplifiers",
        difficulty: "Medium",
        question: "An operational amplifier has a rated Slew Rate of \\(1.2\\ \\text{V/}\\mu\\text{s}\\). If this op-amp is amplifying a high-frequency sinusoidal input signal to a peak output voltage of \\(8.0\\ \\text{V}\\), calculate the maximum frequency (\\(f_{\\text{max}}\\)) of the signal that can be reproduced without introducing slew-rate distortion.",
        options: [
            "A) 12.4 kHz",
            "B) 23.9 kHz",
            "C) 47.7 kHz",
            "D) 95.5 kHz"
        ],
        correct: 1, // B
        explanation: "1. The rate of change of a sinusoidal voltage is \\(V(t) = V_p \\sin(2\\pi f t)\\). Differentiating with respect to time yields:\\n$$\\frac{dV}{dt} = 2\\pi f V_p \\cos(2\\pi f t)$$\\n2. The peak rate of change occurs at the zero-crossings and is given by:\\n$$\\left(\\frac{dV}{dt}\\right)_{\\text{max}} = 2\\pi f V_p$$\\n3. Slew-rate distortion is avoided if the peak rate of change does not exceed the op-amp's Slew Rate (\\(SR\\)):\\n$$SR \\ge 2\\pi f_{\\text{max}} V_p \\implies f_{\\text{max}} = \\frac{SR}{2\\pi V_p}$$\\n\\n4. Convert the Slew Rate to standard SI units (Volts per second):\\n$$SR = 1.2\\ \\text{V/}\\mu\\text{s} = 1.2 \\times 10^6\\ \\text{V/s}$$\\n\\n5. Substitute the values into the equation:\\n$$f_{\\text{max}} = \\frac{1.2 \\times 10^6}{2 \\pi \\times 8.0} = \\frac{1.2 \\times 10^6}{16\\pi} = \\frac{75000}{\\pi} \\approx 23873\\ \\text{Hz} \\approx 23.87\\ \\text{kHz}$$"
    },
    {
        id: "q_el_004",
        unit: "Unit IX: Electronics",
        topic: "Operational Amplifiers",
        difficulty: "Hard",
        question: "An ideal operational amplifier integrator circuit is configured with an input resistor \\(R = 50\\ \\text{k}\\Omega\\) and a feedback capacitor \\(C = 0.2\\ \\mu\\text{F}\\). If a constant DC input voltage of \\(V_{in} = +2.0\\ \\text{V}\\) is applied to the input at \\(t = 0\\), calculate the output voltage (\\(V_{out}\\)) at time \\(t = 15\\ \\text{ms}\\), assuming the initial charge on the capacitor is zero.",
        options: [
            "A) +3.0 V",
            "B) -3.0 V",
            "C) -1.5 V",
            "D) +1.5 V"
        ],
        correct: 1, // B
        explanation: "1. The time-domain output voltage of an ideal inverting integrator is given by:\\n$$V_{out}(t) = -\\frac{1}{RC}\\int_{0}^{t} V_{in}(\\tau) d\\tau + V_{out}(0)$$\\nSince \\(V_{in}\\) is a constant DC voltage and \\(V_{out}(0) = 0\\), this integrates directly to a linear ramp:\\n$$V_{out}(t) = -\\frac{V_{in}}{RC} \\cdot t$$\\n\\n2. Calculate the time constant \\(\\tau = RC\\):\\n$$\\tau = (50 \\times 10^3\\ \\Omega) \\times (0.2 \\times 10^{-6}\\ \\text{F}) = 10 \\times 10^{-3}\\ \\text{s} = 10\\ \\text{ms}$$\\n\\n3. Substitute the values into the ramp equation at \\(t = 15\\ \\text{ms}\\):\\n$$V_{out}(15\\ \\text{ms}) = -\\frac{2.0\\ \\text{V}}{10 \\times 10^{-3}\\ \\text{s}} \\times (15 \\times 10^{-3}\\ \\text{s}) = -2.0 \\times 1.5 = -3.0\\ \\text{V}$$"
    },
    {
        id: "q_el_005",
        unit: "Unit IX: Electronics",
        topic: "Logic Gates",
        difficulty: "Hard",
        question: "Reduce the 4-variable Boolean logic function \\(F(A,B,C,D) = \\sum m(2,3,8,10,11,12,14)\\) to its minimal Sum-of-Products (SOP) form using a Karnaugh Map.",
        options: [
            "A) \\(Y = B'C + AD'\\)",
            "B) \\(Y = AB' + CD\\)",
            "C) \\(Y = BC' + A'D\\)",
            "D) \\(Y = B'D' + AC'\\)"
        ],
        correct: 0, // A
        explanation: "1. Place the minterms (1s) onto a \\(4 \\times 4\\) K-map:\\n- Minterms: \\(m_2, m_3\\) (row 00, columns 11 and 10), \\(m_8, m_{10}, m_{11}, m_{12}, m_{14}\\).\\n\\n2. Group the cells to find prime implicants:\\n- **Group 1 (Quad):** Consists of \\(m_2, m_3, m_{10}, m_{11}\\). These cells represent rows where \\(A\\) changes and \\(B\\) is fixed at 0 (\\(B'\\)), and columns where \\(C\\) is fixed at 1 (\\(C\\)) and \\(D\\) changes. This simplifies to: **\\(B'C\\)**.\\n- **Group 2 (Quad):** Consists of \\(m_8, m_{10}, m_{12}, m_{14}\\). These represent rows where \\(A\\) is fixed at 1 (\\(A\\)) and \\(B\\) changes, and columns where \\(C\\) changes and \\(D\\) is fixed at 0 (\\(D'\\)). This simplifies to: **\\(AD'\\)**.\\n\\n3. Combine both groups to find the minimal SOP form:\\n$$Y = B'C + AD'$$"
    },
    {
        id: "q_cm_001",
        unit: "Unit II: Classical Mechanics",
        topic: "Lagrangian Dynamics",
        difficulty: "Medium",
        question: "A bead of mass \\(m\\) slides freely along a frictionless straight wire that is forced to rotate in a horizontal plane with a constant angular velocity \\(\\omega\\) about a fixed vertical axis through one of its points. What is the Lagrangian of the system in polar coordinates \\((r, \\theta)\\)?",
        options: [
            "A) \\(L = \\frac{1}{2}m\\dot{r}^2 - \\frac{1}{2}mr^2\\omega^2\\)",
            "B) \\(L = \\frac{1}{2}m(\\dot{r}^2 + r^2\\omega^2)\\)",
            "C) \\(L = \\frac{1}{2}m\\dot{r}^2 + m r^2 \\omega^2\\)",
            "D) \\(L = \\frac{1}{2}m(\\dot{r}^2 - r^2\\dot{\\theta}^2)\\)"
        ],
        correct: 1, // B
        explanation: "1. The coordinate frame is horizontal, so the potential energy \\(V\\) is constant (we can set \\(V = 0\\)). The Lagrangian is \\(L = T - V = T\\).\\n2. Express the kinetic energy \\(T\\) in 2D polar coordinates:\\n$$T = \\frac{1}{2}m\\left(\\dot{r}^2 + r^2\\dot{\\theta}^2\\right)$$\\n3. The constraint of the forced wire rotation imposes \\(\\theta(t) = \\omega t\\), which means its rate of change is a constant: \\(\\dot{\\theta} = \\omega\\).\\n4. Substitute \\(\\dot{\\theta} = \\omega\\) into the kinetic energy equation to find the Lagrangian:\\n$$L = T = \\frac{1}{2}m\\left(\\dot{r}^2 + r^2\\omega^2\\right)$$"
    },
    {
        id: "q_cm_002",
        unit: "Unit II: Classical Mechanics",
        topic: "Hamiltonian Dynamics",
        difficulty: "Hard",
        question: "For a 1D Simple Harmonic Oscillator with mass \\(m\\) and force constant \\(k\\), what is the shape of the trajectories in the \\((q, p)\\) phase space, and how does the area enclosed by a trajectory relate to the oscillator's energy \\(E\\)?",
        options: [
            "A) Hyperbolas; Area \\(\\propto E^2\\)",
            "B) Circles; Area \\(\\propto \\sqrt{E}\\)",
            "C) Ellipses; Area \\(\\propto E\\)",
            "D) Parabolas; Area \\(\\propto 1/E\\)"
        ],
        correct: 2, // C
        explanation: "1. The total energy \\(E\\) of a 1D Simple Harmonic Oscillator is given by the Hamiltonian in terms of coordinate \\(q\\) and momentum \\(p\\):\\n$$H(q,p) = \\frac{p^2}{2m} + \\frac{1}{2}kq^2 = E$$\\n\\n2. Rearrange the equation into standard mathematical form:\\n$$\\frac{q^2}{\\left(\\sqrt{2E/k}\\right)^2} + \\frac{p^2}{\\left(\\sqrt{2mE}\\right)^2} = 1$$\\nThis is the equation of an **ellipse** with semi-axes \\(a = \\sqrt{\\frac{2E}{k}}\\). and \\(b = \\sqrt{2mE}\\).\\n\\n3. Calculate the area \\(A\\) enclosed by the ellipse:\\n$$A = \\pi a b = \\pi \\sqrt{\\frac{2E}{k}} \\sqrt{2mE} = 2\\pi E \\sqrt{\\frac{m}{k}} = \\frac{E}{f}$$\\nwhere \\(f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}\\) is the frequency. Thus, the area enclosed in phase space is directly proportional to the total energy \\(E\\) (which is the basis for the Bohr-Sommerfeld quantization rule)."
    },
    {
        id: "q_em_001",
        unit: "Unit III: Electromagnetic Theory",
        topic: "Waveguides",
        difficulty: "Medium",
        question: "A rectangular hollow air-filled metal waveguide has cross-sectional dimensions of \\(a = 3.0\\ \\text{cm}\\) and \\(b = 1.5\\ \\text{cm}\\). Calculate the cut-off frequency (\\(f_c\\)) for the dominant propagation mode.",
        options: [
            "A) 2.5 GHz",
            "B) 5.0 GHz",
            "C) 10.0 GHz",
            "D) 7.5 GHz"
        ],
        correct: 1, // B
        explanation: "1. The cut-off frequency for the \\(TE_{mn}\\) or \\(TM_{mn}\\) mode in a rectangular waveguide is:\\n$$f_c = \\frac{c}{2}\\sqrt{\\left(\\frac{m}{a}\\right)^2 + \\left(\\frac{n}{b}\\right)^2}$$\\n2. The dominant mode (lowest cut-off frequency) in a rectangular waveguide with \\(a > b\\) is always the **\\(TE_{10}\\)** mode (\\(m=1, n=0\\)):\\n$$f_c(TE_{10}) = \\frac{c}{2a}$$\\n\\n3. Substitute \\(c = 3 \\times 10^8\\ \\text{m/s}\\) and \\(a = 3.0\\ \\text{cm} = 0.03\\ \\text{m}\\):\\n$$f_c = \\frac{3 \\times 10^8}{2 \\times 0.03} = \\frac{3 \\times 10^8}{0.06} = 5.0 \\times 10^9\\ \\text{Hz} = 5.0\\ \\text{GHz}$$"
    },
    {
        id: "q_em_002",
        unit: "Unit III: Electromagnetic Theory",
        topic: "Transmission Lines",
        difficulty: "Medium",
        question: "A lossless transmission line has a distributed capacitance \\(C = 100\\ \\text{pF/m}\\) and a distributed inductance \\(L = 0.25\\ \\mu\\text{H/m}\\). What is the characteristic impedance (\\(Z_0\\)) of this transmission line?",
        options: [
            "A) 25 \\(\\Omega\\)",
            "B) 50 \\(\\Omega\\)",
            "C) 75 \\(\\Omega\\)",
            "D) 100 \\(\\Omega\\)"
        ],
        correct: 1, // B
        explanation: "1. For a lossless transmission line (distributed resistance \\(R = 0\\) and conductance \\(G = 0\\)), the characteristic impedance is strictly resistive and is given by:\\n$$Z_0 = \\sqrt{\\frac{L}{C}}$$\\n\\n2. Substitute the given values:\\n$$L = 0.25\\ \\mu\\text{H/m} = 0.25 \\times 10^{-6}\\ \\text{H/m}$$\\n$$C = 100\\ \\text{pF/m} = 100 \\times 10^{-12}\\ \\text{F/m}$$\\n\\n3. Calculate the ratio:\\n$$Z_0 = \\sqrt{\\frac{0.25 \\times 10^{-6}}{100 \\times 10^{-12}}} = \\sqrt{\\frac{2.5 \\times 10^{-7}}{10^{-10}}} = \\sqrt{2.5 \\times 10^3} = \\sqrt{2500} = 50\\ \\Omega$$"
    },
    {
        id: "q_em_003",
        unit: "Unit III: Electromagnetic Theory",
        topic: "Electrostatics",
        difficulty: "Hard",
        question: "A solid insulating sphere of radius \\(R\\) carries a uniform volume charge density \\(\\rho\\). According to Gauss's Law, what is the electric field intensity \\(E\\) inside the sphere at a radial distance \\(r\\) from the center (\\(r < R\\))?",
        options: [
            "A) \\(E = \\frac{\\rho R^2}{3 \\epsilon_0 r}\\)",
            "B) \\(E = \\frac{\\rho r}{3 \\epsilon_0}\\)",
            "C) \\(E = 0\\)",
            "D) \\(E = \\frac{\\rho r^2}{2 \\epsilon_0 R}\\)"
        ],
        correct: 1, // B
        explanation: "1. Choose a spherical Gaussian surface of radius \\(r < R\\) concentric with the insulating sphere. Gauss's Law states:\\n$$\\oint \\mathbf{E} \\cdot d\\mathbf{A} = \\frac{q_{\\text{encl}}}{\\epsilon_0}$$\\n\\n2. The left side evaluates to the surface area product due to symmetry:\\n$$E \\cdot (4\\pi r^2) = \\frac{q_{\\text{encl}}}{\\epsilon_0}$$\\n\\n3. Calculate the charge enclosed inside the Gaussian volume of radius \\(r\\):\\n$$q_{\\text{encl}} = \\rho \\times V_{\\text{gauss}} = \\rho \\left(\\frac{4}{3}\\pi r^3\\right)$$\\n\\n4. Equate and solve for \\(E\\):\\n$$E \\cdot (4\\pi r^2) = \\frac{\\rho \\left(\\frac{4}{3}\\pi r^3\\right)}{\\epsilon_0}$$\\n$$E = \\frac{\\rho \\cdot 4\\pi r^3}{3 \\cdot 4\\pi r^2 \\epsilon_0} = \\frac{\\rho r}{3\\epsilon_0}$$"
    }
];
