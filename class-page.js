const school="Grades 1 & 2 together • Thursday 6:30–7:30 PM\nGrade 3 • Wednesday 4:30–6:00 PM\nGrade 4 • Wednesday 6:00–7:30 PM\nGrade 5 • Wednesday 7:30–9:00 PM";
const grammar="Saturdays\nGrade 1 • 12:00–1:30 PM\nGrade 2 • 3:00–4:30 PM\nGrade 3 • 8:30–10:00 AM\nGrade 4 • 10:00–11:30 AM\nGrade 5 • 5:00–6:30 PM";
const note="";
const info={
  teacher:["කවුද මේ TK Teacher?","වසර 20ක ඉගැන්වීමේ අත්දැකීම් ඇති TK Teacher, දරුවාගේ වයසට සහ ඉගෙනීමේ මට්ටමට ගැළපෙන විදිහට පාඩම් සකස් කරනවා.\n\nඅකුරු සහ ශබ්ද හඳුනාගැනීමෙන් පටන්ගෙන, කතාන්දර, ගීත සහ ක්‍රීඩා හරහා ඇහුම්කන් දීම, කතා කිරීම, කියවීම සහ ලිවීම පුහුණු කරනවා."],
  abc:["ABC Master Foundation Course","One of our Written English courses.\n\nContact TK Teacher for dates and fees."],
  melo:["ChatterMelo Magical Reading Course","One of our Written English courses.\n\nContact TK Teacher for dates and fees."],
  times:["All courses","Spoken English\nTiny Voices • Brave Voices • Spoken English Levels 01–06\n\nWritten English\nABC Master Foundation Course • ChatterMelo Magical Reading Course\n\nSchool Syllabus\n"+school+"\n\nGrammar & Phonics\n"+grammar+note],
  batch:["Tiny Voices • Batch 04","පුංචි පැටවුන්ට බය නැතුව English කතා කරන්න!\n\nBatch 03 is the current group. Batch 04 will run for four months. Registration opens soon.\n\nThe start date, class schedule and fee will be announced here. Contact TK Teacher to ask about Batch 04."],
  speak:["Watch Me Speak","Student videos are unavailable in this preview."],
  read:["Watch Me Read","Student videos are unavailable in this preview."],
  wa:["WhatsApp","The WhatsApp number has yet to be confirmed."],
  register:["Register & Contact","Please contact TK Teacher to enquire about registration."],
  faq:["FAQs","Who are these classes for?\nMost classes are for ages 3–10, with selected programmes for ages 11–14.\n\nAre classes online?\nMost classes are online."]
};
info.why=["Why TK Teacher?","Phonics builds a foundation for independent reading. Games, songs and stories help children practise all four skills. TK Teacher’s own workbooks support the school syllabus, and assessments and certificates recognise each child’s progress."];
const spoken="One of our Spoken English courses.\n\nContact TK Teacher for dates and fees.";
info.brave=["Brave Voices",spoken];
info.levels=["Spoken English • Levels 01–06","Six spoken English levels, from Level 01 to Level 06.\n\nSelect a level in Explore Our Courses for details."];
for(let n=1;n<7;n++)info["level"+n]=["Spoken English Level "+n,spoken];
info.parents=info.faq;
info.voices=["දෙමාපියන්ගේ අදහස්","දෙමාපියන්ගේ වීඩියෝ ළඟදීම මෙතැනට එකතු කරනවා."];
info.grammar1=["Grammar & Phonics • Grade 1","Saturday 12:00–1:30 PM"+note];
info.syllabus1=["School Syllabus • Grade 1","New Module\n\nThursday 6:30–7:30 PM (Grades 1 & 2 together)"+note];
info.grammar2=["Grammar & Phonics • Grade 2","Saturday 3:00–4:30 PM"+note];
info.syllabus2=["School Syllabus • Grade 2","New Module\n\nThursday 6:30–7:30 PM (Grades 1 & 2 together)"+note];
info.grammar3=["Grammar & Phonics • Grade 3","Saturday 8:30–10:00 AM"+note];
info.syllabus3=["School Syllabus • Grade 3","Wednesday 4:30–6:00 PM"+note];
info.grammar4=["Grammar & Phonics • Grade 4","Saturday 10:00–11:30 AM"+note];
info.syllabus4=["School Syllabus • Grade 4","Wednesday 6:00–7:30 PM"+note];
info.grammar5=["Grammar & Phonics • Grade 5","Saturday 5:00–6:30 PM"+note];
info.syllabus5=["School Syllabus • Grade 5","Wednesday 7:30–9:00 PM"+note];

info.spokenDetails=["Spoken English Courses","Tiny Voices\nBrave Voices\nLevels 01–06\n\nSelect an individual course or level for more information, or make an enquiry."];
info.writtenDetails=["Written English Courses","ABC Master Foundation\nChatterMelo Magical Reading\n\nSelect an individual course for more information, or make an enquiry."];
const box=document.querySelector('#class-details');
function show(key){
 const entry=info[key];if(!entry)return;
 box.querySelector('h2').textContent=entry[0];box.querySelector('p').textContent=entry[1];
 box.showModal();
}
document.querySelectorAll('[data-info]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.info)));
document.querySelectorAll('#nav-wa,footer .wa-link').forEach(a=>a.addEventListener('click',e=>{if(!window.TKContact?.number){e.preventDefault();show('wa')}}));
box.addEventListener('click',e=>{if(e.target===box)box.close()});