import type { CodeData,DocumentData,ResearchData } from './contracts';
export const codeSeed:CodeData={entry:'index.html',theme:'orange',files:{
'index.html':`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Client portal</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header class="site-header">
    <span class="brand">NORTH</span><span> / CLIENT PORTAL</span>
    <small>SAMPLE PROJECT</small>
  </header>
  <main>
    <h1>Your project, in focus.</h1>
    <p>A clear view of what's moving forward.</p>
    <section class="project-card">
      <h2>Website refresh <strong>68%</strong></h2>
      <p class="status">● In development</p>
      <div class="progress"><span></span></div>
      <ul><li class="done">Discovery <span>Completed</span></li>
        <li class="done">Design <span>Completed</span></li>
        <li>Development <span>In progress</span></li>
        <li>Launch <span>Not started</span></li></ul>
    </section>
    <section class="project-card"><h2>Invoices</h2>
      <table><thead><tr><th>Invoice</th><th>Amount</th><th>Status</th></tr></thead>
      <tbody><tr><td>INV-024</td><td>$2,400</td><td><button class="paid">Paid</button></td></tr>
      <tr><td>INV-025</td><td>$1,800</td><td><button id="invoice">Due Oct 30</button></td></tr></tbody></table>
    </section>
    <aside>Next check-in<br/><strong>Friday, October 30</strong><br/>Review development progress</aside>
  </main><script src="app.js"></script>
</body>
</html>`,
'styles.css':`*{box-sizing:border-box}body{margin:0;background:#fbfaf8;color:#16191e;font:14px Arial,sans-serif;padding:28px 22px}.site-header{display:flex;align-items:center;gap:7px;font-size:10px;color:#6d7179}.brand{font-weight:700;letter-spacing:.22em;color:#111}.site-header small{margin-left:auto;color:#ed6518;font-size:9px}h1{font:32px/1.1 Georgia,serif;margin:26px 0 8px}main>p{color:#747b86;font-size:13px;margin:0 0 22px}.project-card{border:1px solid #e4e3df;border-radius:7px;background:#fff;margin:14px 0;padding:18px}h2{font-size:16px;margin:0 0 10px}h2 strong{float:right}.status{font-size:11px;color:#64756b}.progress{height:7px;background:#e7e6e1;border-radius:8px;margin:16px 0}.progress span{display:block;height:100%;width:68%;background:var(--accent,#f77922);border-radius:8px}ul{padding:0;list-style:none;margin:0}li{padding:10px 0;border-top:1px solid #eee;font-size:11px}li:before{content:'○';color:var(--accent,#f77922);margin-right:12px;font-size:17px;vertical-align:middle}.done:before{content:'●'}li span{float:right;color:#737984;font-size:10px}table{width:100%;border-collapse:collapse;text-align:left;font-size:10px}th,td{padding:10px 0;border-bottom:1px solid #eee}th{font-weight:400;color:#747b86}button{border:0;border-radius:5px;padding:5px 7px;background:#ffead9;color:#a64f14;cursor:pointer}.paid{background:#e5f4e5;color:#3d7641}aside{background:#efede7;padding:16px;border-radius:7px;margin-top:16px;color:#6d7179;font-size:11px;line-height:1.8}aside strong{color:#1e2025;font-size:13px}`,
'app.js':`const invoice = document.querySelector('#invoice');
invoice.addEventListener('click', () => {
  invoice.textContent = 'Paid';
  invoice.classList.add('paid');
});`,
 'theme.json':'{\n  "accent": "#f77922",\n  "background": "#fbfaf8",\n  "radius": 7\n}'}};
export const reactSeed:CodeData={entry:'src/App.tsx',theme:'orange',files:{'src/App.tsx':`import React, { useState } from 'react';\nimport './styles.css';\nexport default function App(){\n  const [count,setCount]=useState(0);\n  return <main><small>REACT STARTER</small><h1>Build your next idea.</h1><p>Edit this file to update the preview.</p><button onClick={()=>setCount(count+1)}>Clicked {count} times</button></main>;\n}`,'src/styles.css':'body{margin:0;background:#fbfaf8;color:#151515;font:16px Arial,sans-serif}main{padding:48px}small{color:#e96b21}h1{font:42px Georgia,serif}button{padding:12px 18px;background:#ef7328;color:white;border:0;border-radius:6px;cursor:pointer}','theme.json':'{"accent":"#ef7328","radius":6}'}};
export const documentSeed:DocumentData={pageSize:'A4',margins:'Normal',dataset:[['Phase','Hours'],['Setup','4'],['Discovery','8'],['Planning','6']],html:`<h1>Client onboarding plan</h1><p>A clear start for every new project.</p><hr/><h2>Project overview</h2><p>This sample plan brings the first two weeks of a client project into one place. Use it to align on goals, gather essentials, and agree on the next steps.</p><p>Replace the sample details with your client context before sharing.</p><h2>Before kickoff</h2><ul data-type="taskList"><li data-type="taskItem" data-checked="true"><p>Confirm goals and success measures</p></li><li data-type="taskItem" data-checked="false"><p>Collect brand assets and access</p></li><li data-type="taskItem" data-checked="false"><p>Schedule the kickoff call</p></li></ul><h2>Milestones</h2><table><tbody><tr><th>Milestone</th><th>Owner</th><th>Target</th></tr><tr><td>Kickoff</td><td>Project lead</td><td>Day 1</td></tr><tr><td>Discovery review</td><td>Design team</td><td>Day 5</td></tr><tr><td>Plan approval</td><td>Client</td><td>Day 10</td></tr></tbody></table><h2>Sample workload</h2><p>Sample CSV · onboarding-hours.csv<br/>Illustrative hours by phase</p>`};
export const researchSeed:ResearchData={sources:[{id:'interviews',title:'Interview notes',type:'text',text:'Client portal interviews\n\nParticipants described switching between email, shared folders, and spreadsheets to find the latest project information.\n\nA single project overview and clear document status were recurring requests. Several participants wanted to see who owns the next step.\n\nThese are demonstration interview notes, not findings from real participants.',tags:['Interview','Needs review'],added:'2026-10-14'},{id:'survey',title:'Service survey.csv',type:'csv',text:'Category,Responses\nFinding files,10\nStatus visibility,8\nHandoffs,6',tags:['Survey'],added:'2026-10-13'},{id:'requirements',title:'Requirements brief',type:'text',text:'Demonstration requirements\n\nThe sample portal needs a clear project overview, file library, invoice list, and named owner for the next action. Clients should be able to find status without sending an email.\n\nOpen question: which notifications do clients want?',tags:['Brief'],added:'2026-10-12'},{id:'competitors',title:'Competitor notes',type:'text',text:'Demonstration desk research\n\nCompare onboarding effort, permission controls, mobile access, and how documents are organized. Add verified external sources to replace this sample note.',tags:['Desk research'],added:'2026-10-11'}],notes:[{id:'sample-note',sourceId:'interviews',text:'Make document ownership visible in the project overview.',quote:'clear document status'}]};
