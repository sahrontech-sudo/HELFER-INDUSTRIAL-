
export const site = {
  name: "Helfer Industrial Solutions",
  email: "helfer.solution@gmail.com",
  phone: "+91 9313899645",
  alternatePhone: "+91 8238298326",
  address:
    "06, Plot No. 129/1, Opp. Zudio, GIDC Vapi – 396195, Gujarat, India",
  website: "https://www.helfer-group.com",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Helfer Enterprise", href: "/helfer-enterprise" },
  { label: "Marjan Traders", href: "/marjan-traders" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact Us", href: "/contact", cta: true },
];

const productImages = [
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1000&q=85",
];

function createProduct(
  slug: string,
  name: string,
  category: string,
  description: string,
  detail: string,
  features: string[],
  imageIndex: number
) {
  return {
    slug,
    name,
    category,
    description,
    detail,
    features,
    image: productImages[imageIndex % productImages.length],
  };
}

export const products = [
  createProduct(
    "vacuum-pumps",
    "Vacuum Pumps",
    "Vacuum Equipment",
    "Reliable vacuum pumping solutions for industrial applications.",
    "Vacuum pump solutions for industrial applications. Share your operating conditions, capacity requirements and application with our team so we can help identify a suitable option.",
    ["Industrial application options", "Capacity-based selection", "Technical support"],
    0
  ),
  createProduct(
    "rotary-vane-pumps",
    "Rotary Vane Pumps",
    "Vacuum Equipment",
    "Efficient rotary vane vacuum pumps for a range of industrial processes.",
    "Rotary vane vacuum pump options for applications that require a compact design and dependable operation. Product selection should be confirmed against your application.",
    ["Compact design options", "Smooth operation", "Maintenance support"],
    1
  ),
  createProduct(
    "dry-screw-pumps",
    "Dry Screw Pumps",
    "Vacuum Equipment",
    "Oil-free vacuum solutions for demanding industrial applications.",
    "Dry screw pump solutions for processes where oil-free operation is required. Contact us with your process details for product guidance.",
    ["Oil-free operation", "Industrial process applications", "Application-based selection"],
    2
  ),
  createProduct(
    "claw-pumps",
    "Claw Pumps",
    "Vacuum Equipment",
    "Dry-running vacuum technology for industrial applications.",
    "Claw pump options for dry-running industrial vacuum applications. Confirm operating parameters and compatibility with our team before ordering.",
    ["Dry-running technology", "Low-maintenance options", "Industrial applications"],
    0
  ),
  createProduct(
    "liquid-ring-vacuum-pumps",
    "Liquid Ring Vacuum Pumps",
    "Vacuum Equipment",
    "Vacuum pump solutions for processes involving vapours and gases.",
    "Liquid ring vacuum pump options for industrial processes. Selection depends on the process medium, operating temperature, capacity and site conditions.",
    ["Process-specific selection", "Industrial duty options", "Application support"],
    1
  ),
  createProduct(
    "vacuum-boosters",
    "Vacuum Boosters",
    "Vacuum Equipment",
    "Booster systems designed to support industrial vacuum performance.",
    "Vacuum booster options for applications that require support with pumping speed and system performance. Final selection depends on the complete vacuum system.",
    ["System-based selection", "Industrial configurations", "Technical assistance"],
    2
  ),
  createProduct(
    "vacuum-filters",
    "Vacuum Filters",
    "Vacuum Equipment",
    "Filtration components for vacuum systems and process protection.",
    "Vacuum filtration products designed to help protect equipment and support process requirements. Filter selection depends on the medium and operating conditions.",
    ["Equipment protection", "Multiple configuration options", "Replacement support"],
    3
  ),
  createProduct(
    "vacuum-accessories",
    "Vacuum Accessories",
    "Vacuum Equipment",
    "Accessories and supporting components for vacuum installations.",
    "A range of vacuum accessories for system installation, operation and maintenance. Share your equipment details to confirm compatibility.",
    ["System accessories", "Compatibility checks", "Application support"],
    4
  ),
  createProduct(
    "gear-motors",
    "Gear Motors",
    "Motors & Drives",
    "Industrial gear motor solutions for machinery and equipment.",
    "Industrial gear motor solutions for a range of machinery and plant requirements. Share torque, speed and mounting requirements for assistance.",
    ["Robust construction options", "Torque-based selection", "Industrial applications"],
    3
  ),
  createProduct(
    "drive-systems",
    "Drive Systems",
    "Motors & Drives",
    "Transmission and drive components for industrial equipment.",
    "Transmission and drive components for industrial applications. Our team can help review your equipment details and spare-part requirements.",
    ["Industrial drive options", "Equipment compatibility", "Technical support"],
    4
  ),
  createProduct(
    "electric-motors",
    "Electric Motors",
    "Motors & Drives",
    "Electric motor options for industrial machinery and plant operations.",
    "Electric motors for industrial equipment and machinery. Selection depends on power, speed, voltage, mounting and operating conditions.",
    ["Multiple power options", "Industrial-duty configurations", "Application-based selection"],
    5
  ),
  createProduct(
    "variable-frequency-drives",
    "Variable Frequency Drives",
    "Motors & Drives",
    "Motor speed control solutions for industrial applications.",
    "Variable frequency drives for controlling motor speed in suitable industrial applications. Confirm motor specifications and operating requirements before selection.",
    ["Motor speed control", "Application-based sizing", "Technical assistance"],
    3
  ),
  createProduct(
    "gearboxes",
    "Industrial Gearboxes",
    "Motors & Drives",
    "Gearbox solutions for industrial power transmission requirements.",
    "Industrial gearbox options for machinery and power transmission systems. Share the ratio, load, mounting and operating details for product guidance.",
    ["Power transmission options", "Load-based selection", "Industrial configurations"],
    4
  ),
  createProduct(
    "mechanical-seals",
    "Mechanical Seals",
    "Sealing & Components",
    "Precision sealing components for industrial equipment.",
    "Mechanical sealing components for industrial equipment. Share equipment make, model and dimensions to help identify the appropriate part.",
    ["Application-specific selection", "Multiple material options", "Replacement support"],
    0
  ),
  createProduct(
    "oil-seals",
    "Oil Seals",
    "Sealing & Components",
    "Sealing products for rotating shafts and industrial machinery.",
    "Oil seal options for machinery and rotating equipment. Product suitability depends on shaft dimensions, temperature, speed and operating medium.",
    ["Multiple size options", "Material-based selection", "Equipment compatibility"],
    1
  ),
  createProduct(
    "o-rings",
    "O-Rings",
    "Sealing & Components",
    "Sealing components for industrial equipment and assemblies.",
    "O-ring options for industrial sealing applications. Share the required dimensions, material and operating conditions to help confirm suitability.",
    ["Multiple material options", "Size-based selection", "Application support"],
    2
  ),
  createProduct(
    "gaskets",
    "Industrial Gaskets",
    "Sealing & Components",
    "Gasket solutions for industrial joints and equipment connections.",
    "Industrial gasket options for sealing applications across equipment and piping connections. Selection depends on dimensions, pressure, temperature and process medium.",
    ["Application-based materials", "Multiple configurations", "Specification review"],
    3
  ),
  createProduct(
    "bearings",
    "Industrial Bearings",
    "Mechanical Components",
    "Bearing products for rotating machinery and industrial equipment.",
    "Industrial bearing options for rotating machinery. Share bearing numbers, dimensions, load and operating speed to help identify a suitable replacement.",
    ["Multiple bearing types", "Dimension-based identification", "Replacement support"],
    4
  ),
  createProduct(
    "couplings",
    "Industrial Couplings",
    "Mechanical Components",
    "Coupling solutions for connecting rotating equipment and drive systems.",
    "Industrial coupling options for connecting shafts and transmitting torque. Selection depends on shaft dimensions, alignment and operating conditions.",
    ["Shaft connection options", "Torque-based selection", "Equipment compatibility"],
    5
  ),
  createProduct(
    "pulleys-and-belts",
    "Pulleys & Belts",
    "Mechanical Components",
    "Power transmission components for industrial machinery.",
    "Pulleys and belts for industrial drive applications. Share dimensions, profile and equipment details to help confirm the correct specification.",
    ["Drive transmission options", "Multiple profiles and sizes", "Replacement assistance"],
    0
  ),
  createProduct(
    "heat-exchangers",
    "Heat Exchangers",
    "Process Equipment",
    "Industrial heat transfer and cooling solutions.",
    "Heat exchanger products for industrial heat transfer and cooling requirements. Product suitability depends on process media, temperature and duty.",
    ["Process-based selection", "Multiple configurations", "Technical guidance"],
    1
  ),
  createProduct(
    "industrial-valves",
    "Industrial Valves",
    "Process Equipment",
    "Valve products for industrial flow control applications.",
    "Industrial valve options for controlling or isolating flow in process systems. Selection depends on media, pressure, temperature and connection requirements.",
    ["Multiple valve types", "Process-specific selection", "Specification assistance"],
    2
  ),
  createProduct(
    "industrial-pipes",
    "Industrial Pipes",
    "Process Equipment",
    "Piping products for industrial plants and process installations.",
    "Industrial piping options for plant and process applications. Material, dimensions, pressure rating and applicable standards should be confirmed before ordering.",
    ["Material-based selection", "Multiple dimensions", "Industrial applications"],
    3
  ),
  createProduct(
    "pipe-fittings",
    "Pipe Fittings",
    "Process Equipment",
    "Fittings for industrial piping systems and connections.",
    "Pipe fittings for industrial piping installations. Share material, size, connection type and pressure requirements to confirm suitability.",
    ["Multiple connection types", "Size-based selection", "Piping support"],
    4
  ),
  createProduct(
    "pressure-gauges",
    "Pressure Gauges",
    "Instrumentation",
    "Pressure measurement instruments for industrial systems.",
    "Pressure gauges for monitoring pressure in industrial equipment and process systems. Range, connection and compatibility should be checked for each application.",
    ["Multiple pressure ranges", "Connection options", "Application-based selection"],
    5
  ),
  createProduct(
    "temperature-sensors",
    "Temperature Sensors",
    "Instrumentation",
    "Temperature sensing products for industrial monitoring.",
    "Temperature sensors for industrial monitoring and process applications. Selection depends on temperature range, sensor type and installation requirements.",
    ["Multiple sensor options", "Temperature-range selection", "Technical support"],
    0
  ),
  createProduct(
    "level-sensors",
    "Level Sensors",
    "Instrumentation",
    "Level measurement products for tanks and industrial processes.",
    "Level sensing options for tanks, vessels and process equipment. Product selection depends on the medium, tank design and measurement requirements.",
    ["Multiple sensing technologies", "Application-based selection", "Installation guidance"],
    1
  ),
  createProduct(
    "industrial-filters",
    "Industrial Filters",
    "Filtration",
    "Filtration products for industrial equipment and process systems.",
    "Industrial filtration options for equipment and process applications. Filter type and rating should be selected according to the medium and operating conditions.",
    ["Multiple filter types", "Process-based selection", "Replacement support"],
    2
  ),
  createProduct(
    "air-compressors",
    "Air Compressors",
    "Air Systems",
    "Compressed air solutions for industrial operations.",
    "Air compressor options for industrial applications. Share required pressure, flow rate, duty cycle and site conditions to help identify a suitable system.",
    ["Capacity-based selection", "Industrial configurations", "Application support"],
    3
  ),
  createProduct(
    "pneumatic-components",
    "Pneumatic Components",
    "Air Systems",
    "Components for pneumatic control and industrial automation systems.",
    "Pneumatic components for industrial machinery and automation systems. Share operating pressure, connection details and application requirements for assistance.",
    ["Multiple component types", "System compatibility checks", "Technical support"],
    4
  ),
];

export const services = [
  "Vacuum System Inspection",
  "Vacuum System Troubleshooting",
  "On-Site Service",
  "Off-Site Service",
  "Vacuum Pump Maintenance",
  "Spare Parts Supply",
  "Vacuum System Re-Validation",
  "Industrial Equipment Support",
];
