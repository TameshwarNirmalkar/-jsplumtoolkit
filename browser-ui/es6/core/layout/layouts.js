const e={};const t={get:(t,o)=>{let n=e[t];if(!n){throw{message:"jsPlumb: unknown layout type '"+t+"'"}}else{o.options=o.options||{};return new n(o)}},register:(t,o)=>{e[t]=o}};export{t as Layouts};
