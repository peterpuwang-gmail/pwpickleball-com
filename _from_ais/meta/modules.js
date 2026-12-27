// PW Pickleball — modules.js
// DEVELOPERS: Add / edit apps HERE ONLY. Do not edit index.html to add a module.
// Fields: id, title, subtitle (no "AI" in marketing copy — use "App"), icon (emoji placeholder; replace with SVG Lucide in production), href, status, accent
const MODULES = [
  { id:"publications", title:"Publications", subtitle:"Books & guides", icon:"📚", href:"/books", status:"Current", accent:"#E6FF57" },
  { id:"war-room", title:"War Room", subtitle:"Plan. Drill. Win.", icon:"🎯", href:"https://wallroom.pwpickleball.com", status:"Live", accent:"#FFD166" },
  { id:"coaches", title:"Coaches", subtitle:"Find your coach", icon:"🧑‍🏫", href:"#", status:"Soon", accent:"#8ECAE6" },
  { id:"rating-lab", title:"Rating Lab", subtitle:"Know your level", icon:"📊", href:"#", status:"Lab", accent:"#B8F1CC" },
  { id:"social-club", title:"Social Club", subtitle:"Play & connect", icon:"🤝", href:"#", status:"Club", accent:"#FFC8DD" },
  { id:"add-custom", title:"+ Add", subtitle:"Customize yours", icon:"＋", href:"#customize", status:"Custom", accent:"#E6FF57" }
];
window.MODULES = MODULES;
