// Static Data Constants for MSSC Hitech Company Website

export const SCREENSHOTS = [
  {
    src: "/images/batteryeye_1.jpg",
    title: "Admin Logistics Dashboard",
    desc: "Real-time visualization of truck inventories, total daily sales, and pending intake schedules."
  },
  {
    src: "/images/batteryeye_2.jpg",
    title: "Secure Access & RBAC",
    desc: "Role-Based Access Control adjusting active screens dynamically for Dispatchers, Techs, and Managers."
  },
  {
    src: "/images/batteryeye_3.jpg",
    title: "Interactive Sale capturing",
    desc: "Complete sale form with order numbers, Tech Center (TC) dropdowns, and AAA Membership verification."
  },
  {
    src: "/images/batteryeye_4.jpg",
    title: "Camera QR Barcode Scanning",
    desc: "Instant camera-based serial and barcode scanner, auto-populating battery dimensions and specs."
  },
  {
    src: "/images/batteryeye_5.jpg",
    title: "Automated Pricing Engine",
    desc: "Dynamic calculator for quantity totals, disposal taxes, delivery fees, and discount overrides."
  },
  {
    src: "/images/batteryeye_6.jpg",
    title: "Stock Transfer Logging",
    desc: "Track outgoing and incoming battery stock transfers between warehouse hubs and service trucks."
  },
  {
    src: "/images/batteryeye_7.jpg",
    title: "BMS Bluetooth Linking",
    desc: "Secure BLE terminal connecting to hardware BMS packs to verify cell voltages before delivery."
  },
  {
    src: "/images/batteryeye_8.jpg",
    title: "Extra Parts & Discounts",
    desc: "Apply custom extra equipment parts charges and manual sales percentage discount overrides."
  },
  {
    src: "/images/batteryeye_9.jpg",
    title: "Historical Sales Journal",
    desc: "Complete audit log of previously captured sales, technician locations, and sync statuses."
  },
  {
    src: "/images/batteryeye_10.jpg",
    title: "Inventory Intake Audits",
    desc: "Accept incoming shipments onto specific active service trucks with automatic database balance sync."
  },
  {
    src: "/images/batteryeye_11.jpg",
    title: "System Synchronization Calibration",
    desc: "Calibration interface to sync scanner sensitivities, server databases, and offline caches."
  }
];

export const METRICS = [
  {
    value: "100%",
    label: "Admin Approved"
  },
  {
    value: "Real-Time",
    label: "QR Scan Sync"
  },
  {
    value: "Automated",
    label: "Pricing Engine"
  }
];

export const FEATURES = [
  {
    id: "rbac",
    title: "Admin Panel & RBAC",
    desc: "All app users must be approved and granted access by the Admin. Role-Based Access Control dynamically loads filtered screens for Dispatchers, Techs, and Managers.",
    iconPath: "M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
  },
  {
    id: "sales",
    title: "Interactive Sale Orders",
    desc: "Complete sale capture with AAA Membership checkbox, Order Number text field, Tech Center (TC) dropdown (E/F/G), and Reason Code (RC) selector (3D/3H/AU).",
    iconPath: "M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5A3.375 3.375 0 0 0 10.125 2.25H9.75M9 10.5h.008v.008H9V10.5Zm0 2.25h.008v.008H9v-.008Zm0 2.25h.008v.008H9V15Zm3-4.5h.008v.008H12V10.5Zm0 2.25h.008v.008H12v-.008Zm0 2.25h.008v.008H12V15Zm3-4.5h.008v.008H15V10.5Zm0 2.25h.008v.008H15v-.008Zm0 2.25h.008v.008H15V15Zm-6 3h.008v.008H9V18Zm3 0h.008v.008H12V18Zm3 0h.008v.008H15V18Z"
  },
  {
    id: "scanning",
    title: "Instant QR Scanning",
    desc: "Scan battery barcodes and serial numbers instantly via camera scanner, auto-populating size and database validation data.",
    iconPath: "M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"
  },
  {
    id: "pricing",
    title: "Dynamic Pricing Engine",
    desc: "Calculates quantity totals, AAA member discounts, free/charged delivery fee, disposal taxes, custom Extra Parts, and custom Discount overrides.",
    iconPath: "M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
  },
  {
    id: "transfers",
    title: "Stock Transfers",
    desc: "Log and track Outgoing and Incoming stock transfers of battery batches between hubs and trucks, complete with history check logs.",
    iconPath: "M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
  },
  {
    id: "intake",
    title: "Inventory Intake",
    desc: "Accept and process incoming stocks (Receive) directly onto specific trucks or warehouses with instant database quantity reconciliation.",
    iconPath: "M9 3.75H6.912a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.662L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H15M2.25 13.5h3.86a2.25 2.25 0 0 1 2.008 1.24l.885 1.77a2.25 2.25 0 0 0 2.007 1.24h1.98a2.25 2.25 0 0 0 2.007-1.24l.885-1.77a2.25 2.25 0 0 1 2.007-1.24h3.86m-18 0h18"
  },
  {
    id: "auditing",
    title: "Truck Stock Auditing",
    desc: "Provides active service truck operators and supervisor dispatchers with live stock monitoring on their fleet vehicles.",
    iconPath: "M8.25 18.75a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM19.5 18.75a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"
  },
  {
    id: "search",
    title: "Unified Battery Search",
    desc: "Instantly query battery sizes, specifications, physical dimensions, and capacity availability across the entire distributor network.",
    iconPath: "m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.637 10.637Z"
  }
];

export const CORPORATE_INFO = {
  legalName: "MSSC Hitech Company",
  supportEmail: "support@msschitechcompany.info",
  addressPlaceholder: "[Official D-U-N-S Registered Corporate Address]",
  addressOperatorNotice: "* Note to Operator: Overwrite this placeholder with your exact registered D-U-N-S physical address.",
  phonePlaceholder: "[Official Phone Number]",
  phoneRegistryNotice: "[Official Corporate Registry Phone - To be filled by user]",
  registrantStatus: "Verified & Active",
  domainValidation: "msschitechcompany.info",
  copyright: "© 2026 MSSC Hitech Company. All rights reserved worldwide."
};
