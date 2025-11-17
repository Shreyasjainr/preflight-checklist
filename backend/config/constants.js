// Default preflight check items
const DEFAULT_CHECKS = [
  { id: 1, name: "Check Digital Sky for airspace clearance", status: "pending", comment: "" },
  { id: 2, name: "WINDY DATA- at 0m alt, at 100m alt", status: "pending", comment: "" },
  { id: 3, name: "Anemometer wind speed & Wind Direction", status: "pending", comment: "" },
  { id: 4, name: "Inform the GC to power up the aircraft", status: "pending", comment: "" },
  { id: 5, name: "Choose the respective mission", status: "pending", comment: "" },
  { id: 6, name: "Write and read the mission", status: "pending", comment: "" },
  { id: 7, name: "Reconfirm UAV heading and WP heading", status: "pending", comment: "" },
  { id: 8, name: "Check WP numbering & altitudes", status: "pending", comment: "" }
];

module.exports = {
  DEFAULT_CHECKS
};

