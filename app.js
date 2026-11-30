
const roles={'Data Analyst':['Excel','SQL','Python','Pandas','Statistics','Power BI','Data Visualization'],'Python Developer':['Python','Git','OOP','SQL','APIs','Testing','Flask'],'Web Developer':['HTML','CSS','JavaScript','Git','Responsive Design','APIs','React'],'AI / ML Beginner':['Python','NumPy','Pandas','Statistics','Linear Algebra','Machine Learning','Model Evaluation']};
const $=id=>document.getElementById(id);let completed=JSON.parse(localStorage.getItem('skillbridge_done')||'{}');
$('compare').onclick=()=>{let role=$('role').value,known=$('skills').value.toLowerCase().split(',').map(x=>x.trim()).filter(Boolean),req=roles[role],have=req.filter(s=>known.some(k=>s.toLowerCase()===k||s.toLowerCase().includes(k))),gaps=req.filter(s=>!have.includes(s));
$('result').classList.remove('hidden');$('summary').textContent=`You currently match ${have.length} of ${req.length} suggested skills for ${role}.`; $('have').innerHTML=have.map(s=>`<span class="chip good">${s}</span>`).join('')||'<span class="muted">No matching skills entered yet.</span>';
$('gaps').innerHTML=gaps.map(s=>`<label class="task"><input type="checkbox" data-skill="${s}" ${completed[role+'|'+s]?'checked':''}> ${s}</label>`).join('')||'<p class="muted">No gaps found in this starter skill list.</p>';
document.querySelectorAll('[data-skill]').forEach(c=>c.onchange=()=>{completed[role+'|'+c.dataset.skill]=c.checked;localStorage.setItem('skillbridge_done',JSON.stringify(completed));});
};
