// Publish only photographs supplied or approved by the artisan.
// Leave src empty until the corresponding local file has been added.
export const PORTRAIT = {src:"",alt:"Portrait de l’artisan Laville Rénovation"};
export const HERO = {src:"",alt:"Toiture d’une maison en pierre"};
export const CRAFT = {src:"",alt:"L’artisan au travail sur une toiture"};
export const HOUSE = {src:"",alt:"Maison en pierre avec toiture en tuiles"};
export const PORTFOLIO = [
 {id:"couverture",title:"Couverture & rénovation",category:"Couverture",src:"",alt:"",before:"",after:"",description:"",city:""},
 {id:"zinguerie",title:"Zinguerie & gouttières",category:"Zinguerie",src:"",alt:"",before:"",after:"",description:"",city:""},
 {id:"facades",title:"Façades",category:"Façades",src:"",alt:"",before:"",after:"",description:"",city:""},
 {id:"etancheite",title:"Étanchéité",category:"Étanchéité",src:"",alt:"",before:"",after:"",description:"",city:""}
];
export const APPROVED_PROJECTS = PORTFOLIO.filter(p=>p.src || p.after);
