/**
 * DG Power Solar - Official Data Store (v4.0 Ultra Premium)
 * Beats Pratap Solar (pratapsolar.net) with state-of-wise subsidies, AMC plans, ground-mount, and zero-fail SVG visuals.
 */

const SOLAR_DATA = {
    company: {
        name: "DG Power Solar",
        tagline: "India's #1 Premium Rooftop & Ground-Mount Solar EPC Partner",
        phone: "+91 98765 43210",
        whatsapp: "919876543210",
        email: "info@dgpowersolar.com",
        address: "DG Power House, Corporate Tower, Sector 62, Noida / Lucknow / Delhi NCR",
        workingHours: "Mon - Sat: 9:00 AM - 7:30 PM",
        mnreRegNo: "MNRE/DG-POWER/2024/99412",
        stats: {
            installations: "18,500+",
            co2Saved: "68,000 Tons",
            citiesCovered: "110+ Cities",
            warrantyYears: "25 Years",
            satisfactionRate: "99.8%"
        }
    },

    stateSubsidies: [
        {
            state: "Uttar Pradesh",
            code: "UP",
            centralSubsidy: 78000,
            stateSubsidy: 30000,
            totalSubsidy: 108000,
            discoms: ["UPPCL", "PVVNL", "DVVNL", "MVVNL", "PuVVNL", "Torrent Power"],
            notes: "Govt of UP provides an EXTRA ₹15,000/kW state subsidy (Max ₹30,000) over & above Central PM Surya Ghar ₹78,000."
        },
        {
            state: "Delhi NCR",
            code: "DL",
            centralSubsidy: 78000,
            stateSubsidy: 20000,
            totalSubsidy: 98000,
            discoms: ["BSES Rajdhani", "BSES Yamuna", "TPDDL"],
            notes: "Delhi Solar Policy offers ₹3/unit Generation Based Incentive (GBI) + Additional State Subsidy."
        },
        {
            state: "Gujarat",
            code: "GJ",
            centralSubsidy: 78000,
            stateSubsidy: 15000,
            totalSubsidy: 93000,
            discoms: ["DGVCL", "MGVCL", "PGVCL", "UGVCL", "Torrent Power"],
            notes: "SURYA Gujarat Scheme provides additional state top-up subsidy and fast-track DISCOM approvals."
        },
        {
            state: "Haryana",
            code: "HR",
            centralSubsidy: 78000,
            stateSubsidy: 20000,
            totalSubsidy: 98000,
            discoms: ["DHBVN", "UHBVN"],
            notes: "HAREDA offers state financial assistance for residential rooftop installations."
        },
        {
            state: "Rajasthan",
            code: "RJ",
            centralSubsidy: 78000,
            stateSubsidy: 15000,
            totalSubsidy: 93000,
            discoms: ["JVVNL", "AVVNL", "JdVVNL"],
            notes: "RRECL state subsidy assistance with priority net-metering clearance."
        },
        {
            state: "Maharashtra",
            code: "MH",
            centralSubsidy: 78000,
            stateSubsidy: 10000,
            totalSubsidy: 88000,
            discoms: ["MSEDCL (Mahadiscom)", "Adani Electricity", "Tata Power Mumbai"],
            notes: "MSEDCL offers fee waiver for Net-Metering installation and direct bank transfer."
        },
        {
            state: "Madhya Pradesh",
            code: "MP",
            centralSubsidy: 78000,
            stateSubsidy: 15000,
            totalSubsidy: 93000,
            discoms: ["MPPKVVCL", "MPMKVVCL", "MPPaKVVCL"],
            notes: "MPUVNL offers top-up grant for residential rooftop solar consumers."
        },
        {
            state: "Punjab",
            code: "PB",
            centralSubsidy: 78000,
            stateSubsidy: 15000,
            totalSubsidy: 93000,
            discoms: ["PSPCL"],
            notes: "PEDA scheme assistance with net-metering grid inter-connection support."
        },
        {
            state: "Bihar",
            code: "BR",
            centralSubsidy: 78000,
            stateSubsidy: 10000,
            totalSubsidy: 88000,
            discoms: ["NBPDCL", "SBPDCL"],
            notes: "BREDA approved rooftop solar subsidy and state assistance."
        }
    ],

    packages: [
        {
            id: "on-grid-basic",
            title: "DG Power Smart On-Grid",
            badge: "Most Popular for Homes",
            isPopular: true,
            description: "Direct DISCOM net-metering system designed to make your monthly electricity bill ZERO.",
            icon: "sun-roof",
            features: [
                "MNRE Approved Mono PERC / TOPCon Solar Panels",
                "Up to ₹1,08,000 Govt Subsidy (Central + State Top-Up)",
                "Bi-directional Net Meter DISCOM approval setup",
                "Hot-Dip Galvanized Storm-Proof Structure (150 km/h)",
                "5-Year Free On-site Maintenance & Remote App Monitoring"
            ],
            priceEstimate: "Starts at ₹42,000/kW (After Subsidy)"
        },
        {
            id: "hybrid-smart",
            title: "DG Power Hybrid Zero-Power-Cut System",
            badge: "24/7 Power Backup",
            isPopular: false,
            description: "Combines grid net-metering with lithium battery storage for 24/7 uninterrupted power backup.",
            icon: "battery-solar",
            features: [
                "Bifacial N-Type High Efficiency Panels",
                "Hybrid Smart Inverter with Emergency Power Supply (EPS)",
                "Maintenance-free Lithium-ion (LiFePO4) Battery Pack",
                "Grid Net-Metering + Battery Backup dual action",
                "Heavy Duty Weather-Resistant Aluminium Mounting"
            ],
            priceEstimate: "Starts at ₹72,000/kW"
        },
        {
            id: "ground-mount",
            title: "Ground-Mount Solar & Solar Pumps",
            badge: "Best for Farms & Open Land",
            isPopular: false,
            description: "Scalable ground-mounted solar power plants for agricultural farms, resorts, and vacant land.",
            icon: "farm-pump",
            features: [
                "Heavy Duty Ground Pile Foundation & Concrete Anchor",
                "Submersible Solar Water Pump Integration",
                "PM-KUSUM Scheme Subsidy Assistance",
                "High Wind & Rain Weather Protection",
                "Long Distance Power Transmission Lines Setup"
            ],
            priceEstimate: "Starts at ₹48,000/kW"
        },
        {
            id: "commercial-pro",
            title: "DG Power Industrial & Commercial Solar",
            badge: "80% Tax Savings",
            isPopular: false,
            description: "Turnkey rooftop solar plant for factories, hospitals, schools, and commercial complexes.",
            icon: "factory-solar",
            features: [
                "Industrial Ultra-High Wattage TOPCon Modules (550W+)",
                "Central Multi-MPPT Industrial Inverters",
                "Accelerated Depreciation tax benefit up to 80%",
                "CAPEX & OPEX (PPA) Flexible Financial Models",
                "SCADA & Remote Operations Monitoring System"
            ],
            priceEstimate: "Custom Wholesale Pricing"
        }
    ],

    portfolio: [
        {
            id: 1,
            title: "5 kW Residential Rooftop",
            location: "Gomti Nagar, Lucknow, UP",
            category: "residential",
            capacity: "5 kW",
            type: "On-Grid Rooftop System",
            annualSavings: "₹88,000 / Year",
            totalSubsidyRec: "₹1,08,000 (Central + UP State)",
            themeColor: "#0284C7"
        },
        {
            id: 2,
            title: "10 kW Luxury Villa Solar",
            location: "Vasant Kunj, New Delhi",
            category: "residential",
            capacity: "10 kW",
            type: "Hybrid System + Lithium Battery",
            annualSavings: "₹1,80,000 / Year",
            totalSubsidyRec: "₹98,000 (Central + Delhi GBI)",
            themeColor: "#10B981"
        },
        {
            id: 3,
            title: "50 kW Industrial Factory Roof",
            location: "Sanand Industrial Estate, Ahmedabad",
            category: "commercial",
            capacity: "50 kW",
            type: "Commercial On-Grid",
            annualSavings: "₹8,50,000 / Year",
            totalSubsidyRec: "Commercial Tax Benefit (80% Dep.)",
            themeColor: "#F59E0B"
        },
        {
            id: 4,
            title: "3 kW Independent House",
            location: "Vaishali Nagar, Jaipur",
            category: "residential",
            capacity: "3 kW",
            type: "On-Grid Net Metering",
            annualSavings: "₹54,000 / Year",
            totalSubsidyRec: "₹93,000 (Central + RJ State)",
            themeColor: "#3B82F6"
        },
        {
            id: 5,
            title: "25 kW Farm Solar Pump & Plant",
            location: "Barabanki, Uttar Pradesh",
            category: "ground-mount",
            capacity: "25 kW",
            type: "Ground Mount & Solar Pump",
            annualSavings: "₹4,10,000 / Year",
            totalSubsidyRec: "PM KUSUM + UP State Subsidy",
            themeColor: "#059669"
        },
        {
            id: 6,
            title: "30 kW Commercial Hospital Solar",
            location: "Noida Sector 62, UP",
            category: "commercial",
            capacity: "30 kW",
            type: "Commercial Rooftop",
            annualSavings: "₹5,20,000 / Year",
            totalSubsidyRec: "80% Accelerated Depreciation",
            themeColor: "#8B5CF6"
        }
    ],

    testimonials: [
        {
            name: "Sanjay Verma",
            city: "Lucknow, Uttar Pradesh",
            systemSize: "5 kW On-Grid System",
            rating: 5,
            comment: "DG Power Solar ne Lucknow me humare ghar par 5kW solar lagwaya. Central Subsidy ₹78,000 ke sath UP Government ki extra ₹30,000 subsidy milne se total ₹1,08,000 ka fayda hua! Bill ab bilkul ZERO hai.",
            previousBill: "₹9,200 / Month",
            currentBill: "₹190 / Month",
            savings: "98% Saved"
        },
        {
            name: "Pradeep Sharma",
            city: "Noida, Uttar Pradesh",
            systemSize: "10 kW Hybrid System",
            rating: 5,
            comment: "Pratap Solar aur baaki vendors ke comparison me DG Power Solar ki technical engineering, lithium battery backup aur DISCOM approval 10x better hai. Unka mobile app daily savings count dikhata hai.",
            previousBill: "₹16,500 / Month",
            currentBill: "₹340 / Month",
            savings: "97% Saved"
        },
        {
            name: "Pooja Agarwal",
            city: "Jaipur, Rajasthan",
            systemSize: "3 kW On-Grid System",
            rating: 5,
            comment: "DISCOM approval aur Net Meter fitting ka sara kaam DG Power team ne paperless tarike se kiya. Humko kahi chakkar nahi katna pada. Highly recommended solar installer!",
            previousBill: "₹5,200 / Month",
            currentBill: "₹150 / Month",
            savings: "97% Saved"
        }
    ],

    faqs: [
        {
            question: "State-Wise extra Govt Subsidy kitni milti hai?",
            answer: "Central PM Surya Ghar Yojana me Maximum ₹78,000 Subsidy milti hai. Iske alawa Uttar Pradesh (UP) me ₹30,000 extra state subsidy, Delhi me ₹3/unit GBI incentive, aur Gujarat, Haryana, Rajasthan me ₹15,000 - ₹20,000 tak ki additional state subsidy milti hai."
        },
        {
            question: "DG Power Solar se lagwane par Net Metering ka process kaun handle karta hai?",
            answer: "DG Power Solar ki dedicated liaisoning team aapke state DISCOM (e.g. UPPCL, BSES, MSEDCL, DHBVN, Torrent) se feasibility clearance, net meter installation aur inspection ki puri documentation handle karti hai."
        },
        {
            question: "Kya Solar lagwane ke liye 0% EMI / Bank Loan milta hai?",
            answer: "Haan! DG Power Solar ne SBI, Canara Bank, HDFC aur Tata Capital ke sath tie-up kiya hai jahan aapko 6% - 7% p.a. ki low interest rate ya Zero Down-payment EMI par solar system mil jata hai."
        },
        {
            question: "Baarish (Rainy season) ya badal hone par kitni electricity banti hai?",
            answer: "DG Power Solar dwara lagaye jane wale modern N-Type TOPCon panels cloudy days me bhi 30% - 45% power generate karte hain. Baaki requirements net-meter grid balance se auto-switch ho jaati hain."
        },
        {
            question: "Solar Panel Installation me AMC (Maintenance) kya shamil hai?",
            answer: "DG Power Solar ke har system par 5-Year Free Annual Maintenance Contract (AMC) milti hai jisme regular panel cleaning, inverter diagnostics aur remote performance monitoring included hai."
        }
    ]
};
