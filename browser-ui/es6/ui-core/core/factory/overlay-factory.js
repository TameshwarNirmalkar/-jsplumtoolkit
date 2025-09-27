const e={};const t={get:(t,n,r,s)=>{let o=e[n];if(!o){throw{message:"jsPlumb: unknown overlay type '"+n+"'"}}else{return new o(t,r,s)}},register:(t,n)=>{e[t]=n}};export{t as OverlayFactory};
