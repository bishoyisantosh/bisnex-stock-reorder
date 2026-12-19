const {reorder}=require("./logic.js");
const assert=require("node:assert/strict");
let count=0;const check=(x)=>{assert.ok(x);count++;};
let a=reorder("A|Pen|5|4|8|17|0|7")[0];check(a.point===28&&a.target===63&&a.order===46);check(reorder("A|Pen|1|1|1|10|0|7")[0].order===0);
console.log("Passed "+count+" assertions.");
