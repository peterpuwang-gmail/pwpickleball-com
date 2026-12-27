// PW Pickleball — modules.js
// DEVELOPERS: Add / edit apps HERE ONLY. Do not edit index.html to add a module.
// Fields: id, title, subtitle (no "AI" in marketing copy — use "App"), icon (key into ICONS below), href, status, accent
const MODULES = [
  { id:"publications", title:"Publications", subtitle:"Books & guides", icon:"book-open", href:"/books", status:"Current", accent:"#E6FF57" },
  { id:"war-room", title:"War Room", subtitle:"Plan. Drill. Win.", icon:"target", href:"https://wallroom.pwpickleball.com", status:"Live", accent:"#FFD166" },
  { id:"coaches", title:"Coaches", subtitle:"Find your coach", icon:"graduation-cap", href:"#", status:"Soon", accent:"#8ECAE6" },
  { id:"rating-lab", title:"Rating Lab", subtitle:"Know your level", icon:"chart-column", href:"#", status:"Lab", accent:"#B8F1CC" },
  { id:"social-club", title:"Social Club", subtitle:"Play & connect", icon:"users", href:"#", status:"Club", accent:"#FFC8DD" },
  { id:"add-custom", title:"+ Add", subtitle:"Customize yours", icon:"plus", href:"#customize", status:"Custom", accent:"#E6FF57" }
];

// Lucide icons (24x24 grid, stroke="currentColor"). Each entry is a list of [tag, attributes].
// index.html builds the <svg> from this data with createElementNS; no innerHTML, no CDN.
const ICONS = {
  "book-open": [["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]],
  "target": [["circle",{cx:12,cy:12,r:10}],["circle",{cx:12,cy:12,r:6}],["circle",{cx:12,cy:12,r:2}]],
  "graduation-cap": [["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}],["path",{d:"M22 10v6"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]],
  "chart-column": [["path",{d:"M3 3v16a2 2 0 0 0 2 2h16"}],["path",{d:"M18 17V9"}],["path",{d:"M13 17V5"}],["path",{d:"M8 17v-3"}]],
  "users": [["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["circle",{cx:9,cy:7,r:4}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75"}]],
  "plus": [["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]],
  "sun": [["circle",{cx:12,cy:12,r:4}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]],
  "moon": [["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]]
};
window.MODULES = MODULES;
window.ICONS = ICONS;
