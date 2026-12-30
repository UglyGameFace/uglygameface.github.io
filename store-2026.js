/* Manager-provided 2026 new-hire worksheet. Keep isolated from official Verizon public rules. */
(function(){ 'use strict';
window.PDQ_STORE_2026 = {
  "source": "New Hire Study Guide 2026, section 5 screenshot supplied October 31, 2026; transfer email corrected by the user October 31, 2026",
  "notice": "Employer-provided screenshot for memorization. Internal paths, commissions, named people and schedules are not verified against live employer policy. Confirm with the approved current store materials before acting.",
  "benchmarks": [
    [
      "Gross Profit Benchmark",
      "$25,001 GP → 11% GP"
    ],
    [
      "Accessory Sales Benchmark",
      "$60 → 15% Accessories"
    ],
    [
      "Setup Fee Benchmark",
      "$35 → 10% Setup"
    ],
    [
      "Internet Sales Commission",
      "20% baseline; 30% total if the store hits its overall target (extra 10% bonus)"
    ],
    [
      "Perks Incentive",
      "16 perks → $10 per perk"
    ],
    [
      "Double Clip Incentive",
      "20 or more → 20% profit"
    ],
    [
      "Banger Sales Incentive",
      "20 Bangers → $25 spiff per unit"
    ]
  ],
  "commissions": [
    [
      "Smartphones",
      "$150"
    ],
    [
      "Basic Phones",
      "$70"
    ],
    [
      "Tablets",
      "$100"
    ],
    [
      "Jetpacks",
      "$120"
    ],
    [
      "Connected Devices",
      "$50"
    ]
  ],
  "opening": [
    "Disable Alarm.",
    "Clock in.",
    "Cash in register float ($100).",
    "Put up store displays.",
    "Clean store and ensure no trash.",
    "Check current inventory and promotions."
  ],
  "closing": [
    "Take down store displays.",
    "Clean store environment.",
    "Cash out register float.",
    "Record Daily Activations and Nightly Numbers.",
    "Process trade-ins if necessary.",
    "Clock out.",
    "Arm Alarm system."
  ],
  "workflows": [
    {
      "name": "Create Manual P.O.",
      "steps": [
        "RQ",
        "Inventory Tab",
        "Purchase Orders",
        "Create new purchase order"
      ]
    },
    {
      "name": "Receive Iconic from Defill Order",
      "steps": [
        "RQ",
        "Inventory Tab",
        "Purchase Orders",
        "Select CST",
        "Scan IMEI",
        "Enter Invoice #, Date, and Save"
      ]
    },
    {
      "name": "Receive Inventory Transfer",
      "steps": [
        "RQ",
        "Inventory Tab",
        "Transfers",
        "Click on device to Accept"
      ]
    },
    {
      "name": "My Product Tracking Report",
      "steps": [
        "RQ",
        "Reports Tab",
        "Search My Product Tracking Report (or access via Favorites)"
      ],
      "note": "Track device history, inventory intake, sale dates and purchasing customer details."
    },
    {
      "name": "Device Lookup in OMNI",
      "steps": [
        "OMNI",
        "Home Screen",
        "Search",
        "Device",
        "Enter IMEI"
      ],
      "note": "Used to review full device history across Verizon networks."
    },
    {
      "name": "View Promotions & Details",
      "steps": [
        "OMNI",
        "Tools",
        "Info Manager",
        "Promotions"
      ]
    },
    {
      "name": "Processing Trade-In",
      "steps": [
        "Flex left-hand side menu",
        "Scroll to bottom",
        "Trade In",
        "Add Device"
      ]
    },
    {
      "name": "Shipping Trade-Ins",
      "steps": [
        "Verizon OMNI",
        "Tools",
        "Ship Traded Devices",
        "Match physical devices with IMEIs",
        "Ship",
        "Print Return Label"
      ]
    },
    {
      "name": "Create / Edit Sales Order",
      "steps": [
        "Search customer",
        "Find CST",
        "Create Sales Order (or Import Application > Sales Order)"
      ],
      "note": "Payment MUST be taken from the customer at the time of placing a sales order to encourage return for pickup."
    }
  ],
  "transfer": {
    "heading": "Store Transfer Request",
    "steps": [
      "Use official Excel file.",
      "Update equipment destination and origin across both locations.",
      "Confirm device was NOT Activated or Returned before transferring.",
      "Email the completed request to the exact recipient and CC the named people and roles below."
    ],
    "to": "orders@hwc.net",
    "cc": [
      "District Manager (DM)",
      "Both Store Managers",
      "Both Store Locations",
      "Andrew Henry",
      "Steve Nowak"
    ],
    "note": "Transfer email corrected by the employee on October 31, 2026: orders@hwc.net. Individual CC email addresses were not provided."
  },
  "recurring": [
    [
      "Every Monday, Wednesday, Friday, & 23rd of Month",
      "Process Device Trade-Ins."
    ],
    [
      "First Monday of Every Month",
      "Company Call."
    ],
    [
      "Every Wednesday & Saturday",
      "MAFIA Call."
    ],
    [
      "Every Tuesday",
      "SMB (Small/Medium Business) Call."
    ],
    [
      "First Sunday of Every Month",
      "Market Meeting (Southbury)."
    ],
    [
      "General Email Communications",
      "CC Store Manager / Multi Manager on all email communications unless strictly personal."
    ]
  ],
  "formula": "Phone Profit = Max Install − 3% royalty fee − Cost of Goods + VZW Commission. The screenshot does not explicitly define the 3% fee's dollar base; verify that base in the approved worksheet before real use.",
  "questions": [
    {
      "id": "gp",
      "category": "Benchmarks",
      "question": "What GP benchmark is paired with 11% GP in the 2026 notes?",
      "options": [
        "$20,001",
        "$25,001",
        "$30,001",
        "$35,001"
      ],
      "correct": 1,
      "explain": "$25,001 GP is paired with 11% GP in the supplied training sheet.",
      "hint": "Think about the gross-profit target rather than accessory or setup revenue."
    },
    {
      "id": "accessory",
      "category": "Benchmarks",
      "question": "Which accessory sales benchmark and percentage appear together?",
      "options": [
        "$35 and 10%",
        "$50 and 15%",
        "$60 and 15%",
        "$60 and 20%"
      ],
      "correct": 2,
      "explain": "The notes pair the $60 accessory sales benchmark with 15% accessories.",
      "hint": "Match the benchmark amount and rate, not one of them alone."
    },
    {
      "id": "setup",
      "category": "Benchmarks",
      "question": "Which setup-fee benchmark and percentage appear together?",
      "options": [
        "$25 and 10%",
        "$35 and 10%",
        "$35 and 15%",
        "$60 and 10%"
      ],
      "correct": 1,
      "explain": "The setup fee benchmark is $35, associated with 10% setup.",
      "hint": "Compare setup, accessory and GP benchmarks separately."
    },
    {
      "id": "internet-base",
      "category": "Benchmarks",
      "question": "What is the listed baseline internet sales commission before a store target bonus?",
      "options": [
        "10%",
        "15%",
        "20%",
        "30%"
      ],
      "correct": 2,
      "explain": "The notes show 20% as the internet sales commission baseline.",
      "hint": "Distinguish the baseline rate from the possible total."
    },
    {
      "id": "internet-bonus",
      "category": "Benchmarks",
      "question": "If the store hits the overall target, what internet sales commission total does the screenshot list?",
      "options": [
        "20%",
        "25%",
        "30%",
        "35%"
      ],
      "correct": 2,
      "explain": "The 20% baseline plus an additional 10% store target bonus totals 30%.",
      "hint": "Add the baseline and the extra store-target percentage."
    },
    {
      "id": "perks",
      "category": "Benchmarks",
      "question": "According to the perk incentive line, what follows 16 perks?",
      "options": [
        "$5 per perk",
        "$10 per perk",
        "$15 per perk",
        "$20 per perk"
      ],
      "correct": 1,
      "explain": "The notes say 16 perks leads to $10 per perk.",
      "hint": "Recall the threshold and the payout as a pair."
    },
    {
      "id": "doubleclip",
      "category": "Benchmarks",
      "question": "What threshold is listed for the Double Clip Incentive?",
      "options": [
        "10 or more",
        "15 or more",
        "20 or more",
        "25 or more"
      ],
      "correct": 2,
      "explain": "Double Clip is listed at 20 or more, with 20% profit.",
      "hint": "Keep this threshold separate from the perk and Banger thresholds."
    },
    {
      "id": "bangers",
      "category": "Benchmarks",
      "question": "What Banger sales threshold and spiff appear in the screenshot?",
      "options": [
        "16 Bangers, $10 each",
        "20 Bangers, $20 each",
        "20 Bangers, $25 each",
        "25 Bangers, $25 each"
      ],
      "correct": 2,
      "explain": "The sheet says 20 Bangers leads to a $25 spiff per unit.",
      "hint": "The two numbers are different and both matter."
    },
    {
      "id": "smartphone",
      "category": "VZW payouts",
      "question": "What VZW commission amount is listed for smartphones?",
      "options": [
        "$100",
        "$120",
        "$150",
        "$70"
      ],
      "correct": 2,
      "explain": "The supplied VZW commission scale lists smartphones at $150.",
      "hint": "Check the payout category, not the device retail price."
    },
    {
      "id": "basic",
      "category": "VZW payouts",
      "question": "Which payout is shown for a basic phone?",
      "options": [
        "$50",
        "$70",
        "$100",
        "$120"
      ],
      "correct": 1,
      "explain": "Basic phones are listed at $70.",
      "hint": "Separate basic phones from connected devices."
    },
    {
      "id": "tablet",
      "category": "VZW payouts",
      "question": "What payout is shown for tablets?",
      "options": [
        "$70",
        "$100",
        "$120",
        "$150"
      ],
      "correct": 1,
      "explain": "Tablets are listed at $100 in the source sheet.",
      "hint": "These are store commission worksheet values."
    },
    {
      "id": "jetpack",
      "category": "VZW payouts",
      "question": "Which payout is shown for Jetpacks?",
      "options": [
        "$50",
        "$70",
        "$100",
        "$120"
      ],
      "correct": 3,
      "explain": "The supplied VZW commission scale lists Jetpacks at $120 per unit.",
      "hint": "Think of the dedicated hotspot category."
    },
    {
      "id": "connected",
      "category": "VZW payouts",
      "question": "Which payout is shown for connected devices?",
      "options": [
        "$50",
        "$70",
        "$100",
        "$150"
      ],
      "correct": 0,
      "explain": "Connected devices are listed at $50.",
      "hint": "Differentiate connected-device payouts from basic phones."
    },
    {
      "id": "profitcalc",
      "category": "Commission math",
      "question": "Illustrative worksheet: Max Install $1,000, royalty fee 3% of $1,000, cost of goods $300, and VZW commission $150. What is the worksheet profit?",
      "options": [
        "$790",
        "$820",
        "$850",
        "$880"
      ],
      "correct": 1,
      "explain": "$1,000 − $30 royalty fee − $300 cost of goods + $150 VZW commission = $820. This example assumes the 3% fee uses Max Install as its base.",
      "hint": "Work out the fee first, then subtract both costs and add commission."
    },
    {
      "id": "open-first",
      "category": "Opening shift",
      "question": "What is the first listed opening procedure?",
      "options": [
        "Clock in",
        "Disable Alarm",
        "Put up store displays",
        "Check inventory"
      ],
      "correct": 1,
      "explain": "Opening begins with Disable Alarm, followed by clocking in.",
      "hint": "The opening checklist has a specific order."
    },
    {
      "id": "open-cash",
      "category": "Opening shift",
      "question": "How much cash in register float is listed at opening?",
      "options": [
        "$50",
        "$75",
        "$100",
        "$150"
      ],
      "correct": 2,
      "explain": "Opening calls for checking cash in register float ($100).",
      "hint": "This figure is a store cash-handling example, not a sales commission."
    },
    {
      "id": "open-last",
      "category": "Opening shift",
      "question": "What comes last in the listed opening checklist?",
      "options": [
        "Clean the store",
        "Check current inventory and promotions",
        "Set up displays",
        "Clock in"
      ],
      "correct": 1,
      "explain": "After alarm, clock-in, float, displays and cleaning, the checklist ends with checking current inventory and promotions.",
      "hint": "Choose the final item, not a step that happens earlier."
    },
    {
      "id": "close-first",
      "category": "Closing shift",
      "question": "What begins the closing procedure?",
      "options": [
        "Cash out register float",
        "Arm Alarm system",
        "Take down store displays",
        "Record Daily Activations"
      ],
      "correct": 2,
      "explain": "Closing starts with taking down store displays.",
      "hint": "It reverses a display task from opening."
    },
    {
      "id": "close-record",
      "category": "Closing shift",
      "question": "What two records are called for during closing?",
      "options": [
        "GP and accessory returns",
        "Daily Activations and Nightly Numbers",
        "Internet subscriptions and IMEIs",
        "Perks and inventory transfers"
      ],
      "correct": 1,
      "explain": "The closing list says Record Daily Activations and Nightly Numbers.",
      "hint": "Recall both named records together."
    },
    {
      "id": "close-last",
      "category": "Closing shift",
      "question": "What is the final closing step?",
      "options": [
        "Clock out",
        "Process trade-ins",
        "Arm Alarm system",
        "Record Nightly Numbers"
      ],
      "correct": 2,
      "explain": "The screenshot ends the closing checklist with Arm Alarm system.",
      "hint": "Think about the security action after closing work."
    },
    {
      "id": "po",
      "category": "RQ inventory",
      "question": "Where do you create a new manual purchase order?",
      "options": [
        "RQ > Reports Tab > Search",
        "RQ > Inventory Tab > Purchase Orders > Create new purchase order",
        "OMNI > Tools > Info Manager",
        "Flex > Trade In > Add Device"
      ],
      "correct": 1,
      "explain": "Manual P.O.: RQ > Inventory Tab > Purchase Orders > Create new purchase order.",
      "hint": "Select the workflow that belongs to purchase orders in RQ."
    },
    {
      "id": "defill",
      "category": "RQ inventory",
      "question": "When receiving an Iconic Defill order, what must be scanned after selecting CST?",
      "options": [
        "Invoice number",
        "Customer bill",
        "IMEI",
        "Purchase order title"
      ],
      "correct": 2,
      "explain": "RQ > Inventory Tab > Purchase Orders > Select CST > Scan IMEI > Enter Invoice #, Date, and Save.",
      "hint": "Think about the device identifier needed to receive equipment."
    },
    {
      "id": "transfer-receive",
      "category": "RQ inventory",
      "question": "How does the screenshot say to accept an incoming inventory transfer?",
      "options": [
        "OMNI > Tools > Shipping > Accept",
        "RQ > Inventory Tab > Transfers > Click device to Accept",
        "Flex > Trade In > Add Device",
        "RQ > Reports Tab > My Product Tracking Report"
      ],
      "correct": 1,
      "explain": "Incoming transfer: RQ > Inventory Tab > Transfers > Click on device to Accept.",
      "hint": "Receiving transfers is under the RQ inventory area."
    },
    {
      "id": "transfer-safety",
      "category": "Transfers",
      "question": "Before a store transfer, what condition must be confirmed?",
      "options": [
        "Device is already activated",
        "Device has been returned",
        "Device was NOT activated or returned",
        "Device is enrolled in insurance"
      ],
      "correct": 2,
      "explain": "The note explicitly says to confirm the device was NOT activated or returned prior to transfer.",
      "hint": "This is a prerequisite, not a shipping step."
    },
    {
      "id": "transfer-email",
      "category": "Transfers",
      "question": "What exact email address should store transfer requests be sent to?",
      "options": [
        "orders@hwc.net",
        "orders@hhc.net",
        "order@hwc.net",
        "orders@hwc.com"
      ],
      "correct": 0,
      "explain": "Use orders@hwc.net, the exact address corrected by the store employee. Check every character before sending.",
      "hint": "Carefully compare every character of the recipient."
    },
    {
      "id": "transfer-cc",
      "category": "Transfers",
      "question": "Which two specifically named people must be CC'd on a store transfer request?",
      "options": [
        "Andrew Henry and Steve Nowak",
        "Andrew Henry and the warehouse supervisor",
        "Steve Nowak and the finance lead",
        "The District Manager and the customer"
      ],
      "correct": 0,
      "explain": "The named CCs are Andrew Henry and Steve Nowak, in addition to the District Manager (DM), both Store Managers and both Store Locations.",
      "hint": "The screenshot lists two individual names alongside job roles."
    },
    {
      "id": "transfer-file",
      "category": "Transfers",
      "question": "What must be updated in the official Excel transfer file?",
      "options": [
        "Device color at one store",
        "Customer notes only",
        "Equipment destination and origin across both locations",
        "Only the sending store's stock number"
      ],
      "correct": 2,
      "explain": "The transfer file must update equipment destination and origin across both locations.",
      "hint": "The transfer crosses two locations; both sides matter."
    },
    {
      "id": "product-report",
      "category": "RQ reports",
      "question": "Where is My Product Tracking Report found?",
      "options": [
        "RQ > Reports Tab > Search My Product Tracking Report",
        "OMNI > Search > Devices",
        "RQ > Inventory Tab > Transfers",
        "Flex > Ship Traded Devices"
      ],
      "correct": 0,
      "explain": "The notes say RQ > Reports Tab > Search My Product Tracking Report, or via Favorites.",
      "hint": "This is a report, not a receiving or shipping operation."
    },
    {
      "id": "device-lookup",
      "category": "OMNI",
      "question": "What OMNI path is shown for looking up device history?",
      "options": [
        "Tools > Info Manager > Promotions",
        "Home Screen > Search > Device > Enter IMEI",
        "Trade In > Add Device",
        "Inventory Tab > Transfers"
      ],
      "correct": 1,
      "explain": "OMNI > Home Screen > Search > Device > Enter IMEI is the provided path.",
      "hint": "Identify the device with its IMEI in OMNI."
    },
    {
      "id": "promotions",
      "category": "OMNI",
      "question": "Where do the notes say to view promotions and details?",
      "options": [
        "OMNI > Tools > Info Manager > Promotions",
        "RQ > Purchase Orders > Promotions",
        "Flex > Trade In > Promotions",
        "OMNI > Home Screen > Inventory Tab"
      ],
      "correct": 0,
      "explain": "The screenshot path is OMNI > Tools > Info Manager > Promotions.",
      "hint": "This is the promotions information workflow, not sales order creation."
    },
    {
      "id": "flex-trade",
      "category": "Trade-ins",
      "question": "Where does the screenshot say to start processing a trade-in?",
      "options": [
        "OMNI > Tools > Ship Traded Devices",
        "RQ > Inventory Tab > Transfers",
        "Flex left-hand menu > Trade In > Add Device",
        "RQ > Reports Tab > Search"
      ],
      "correct": 2,
      "explain": "Processing Trade-In: in Flex, use the left-hand menu, scroll to Trade In and select Add Device.",
      "hint": "Distinguish starting a trade-in from shipping one already received."
    },
    {
      "id": "ship-trade",
      "category": "Trade-ins",
      "question": "Which order of steps matches shipping traded devices in Verizon?",
      "options": [
        "OMNI > Tools > Ship Traded Devices > Match IMEIs > Ship > Print Return Label",
        "Flex > Trade In > Add Device > Ship",
        "RQ > Transfers > Accept > Ship",
        "OMNI > Promotions > Return Label > Trade In"
      ],
      "correct": 0,
      "explain": "Shipping Trade-Ins: OMNI > Tools > Ship Traded Devices > Match physical devices with IMEIs > Ship > Print Return Label.",
      "hint": "Both matching physical IMEIs and printing the return label are required by the notes."
    },
    {
      "id": "sales-order",
      "category": "Sales orders",
      "question": "After finding the customer in the sales-order workflow, which action is listed?",
      "options": [
        "Select Promotions",
        "Create Sales Order (or Import Application and select Sales Order)",
        "Open the inventory transfer tab",
        "Print a return label"
      ],
      "correct": 1,
      "explain": "After searching for the customer and selecting CST, the notes say Create Sales Order or Import Application > Sales Order.",
      "hint": "Choose the order creation step, not a separate inventory task."
    },
    {
      "id": "payment",
      "category": "Sales orders",
      "question": "When must customer payment be taken for a placed sales order?",
      "options": [
        "When the device is picked up",
        "After the invoice is paid by the store",
        "At the time of placing the sales order",
        "After a trade-in settles"
      ],
      "correct": 2,
      "explain": "The supplied notes emphasize taking customer payment at the time of placing the sales order to encourage pickup.",
      "hint": "Focus on the payment timing specified by the training sheet."
    },
    {
      "id": "trade-days",
      "category": "Recurring schedule",
      "question": "Which days are listed for processing device trade-ins?",
      "options": [
        "Every Tuesday and Thursday",
        "Monday, Wednesday, Friday, and the 23rd of the month",
        "Every Saturday only",
        "First Monday only"
      ],
      "correct": 1,
      "explain": "The schedule lists every Monday, Wednesday, Friday and the 23rd of the month for device trade-ins.",
      "hint": "Include the monthly date as well as the weekdays."
    },
    {
      "id": "company-call",
      "category": "Recurring schedule",
      "question": "When is the Company Call?",
      "options": [
        "Every Tuesday",
        "First Monday of every month",
        "Every Wednesday and Saturday",
        "First Sunday of every month"
      ],
      "correct": 1,
      "explain": "The Company Call is scheduled for the first Monday of every month.",
      "hint": "This is a monthly call, not the weekly SMB or MAFIA call."
    },
    {
      "id": "mafa",
      "category": "Recurring schedule",
      "question": "When is the MAFIA Call?",
      "options": [
        "Every Monday and Friday",
        "Every Tuesday",
        "Every Wednesday and Saturday",
        "First Sunday of every month"
      ],
      "correct": 2,
      "explain": "The MAFIA Call is listed for every Wednesday and Saturday.",
      "hint": "There are two weekdays in this entry."
    },
    {
      "id": "smb",
      "category": "Recurring schedule",
      "question": "When is the SMB (Small/Medium Business) Call?",
      "options": [
        "Every Tuesday",
        "Every Thursday",
        "First Monday of the month",
        "First Sunday of the month"
      ],
      "correct": 0,
      "explain": "The SMB call is listed for every Tuesday.",
      "hint": "The abbreviation is expanded in the screenshot."
    },
    {
      "id": "market",
      "category": "Recurring schedule",
      "question": "When is the Market Meeting (Southbury)?",
      "options": [
        "First Monday of every month",
        "First Friday of every month",
        "First Sunday of every month",
        "Every Saturday"
      ],
      "correct": 2,
      "explain": "The Southbury Market Meeting is on the first Sunday of every month.",
      "hint": "This is the scheduled meeting, not a store call."
    },
    {
      "id": "general-cc",
      "category": "Communications",
      "question": "For general work email, who must be CC'd unless the message is strictly personal?",
      "options": [
        "Only the recipient",
        "Store Manager / Multi Manager",
        "Every customer",
        "Only Steve Nowak"
      ],
      "correct": 1,
      "explain": "The general communication rule says CC Store Manager / Multi Manager on all email communications unless strictly personal.",
      "hint": "This rule covers general email, not only store transfer requests."
    }
  ]
};
})();
