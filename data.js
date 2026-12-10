// UNVERIFIED defaults (sources disagree). Edit live in the site's Cost table or here.
// Infantry & Cavalry: from One Chilled Gamer's guide. Archers: PLACEHOLDER copied from Infantry, replace with real values.
const ALL={
Infantry:{1:{f:50,w:50,s:0,g:0,t:15},2:{f:100,w:100,s:0,g:0,t:30},3:{f:150,w:150,s:0,g:10,t:60},4:{f:300,w:300,s:0,g:20,t:80},5:{f:800,w:800,s:0,g:40,t:120}},
Cavalry:{1:{f:60,w:40,s:0,g:0,t:15},2:{f:100,w:0,s:75,g:0,t:30},3:{f:150,w:0,s:112,g:10,t:60},4:{f:300,w:0,s:225,g:20,t:80},5:{f:800,w:0,s:800,g:600,t:120}},
Archers:{1:{f:50,w:50,s:0,g:0,t:15},2:{f:100,w:100,s:0,g:0,t:30},3:{f:150,w:150,s:0,g:10,t:60},4:{f:300,w:300,s:0,g:20,t:80},5:{f:800,w:800,s:0,g:40,t:120}}};
let TROOPS=ALL.Infantry;
// Portraits: drop PNGs into /images named by slug, e.g. images/sun-tzu-prime.png
const PAIRS={Infantry:[["Sun Tzu (Prime)","Bai Qi","Modern infantry + Smite damage"],["Scipio Prime","Liu Che","Stable frontline and pursuit"],["William Wallace","Scipio Prime","Budget alternative"]],
Cavalry:[["Alexander Nevsky","Scipio Africanus Prime","Standout cavalry pair of 2026"],["Arthur Pendragon","Achilles","Best established pair"],["Arthur Pendragon","Ivan IV","New combo to watch"]],
Archer:[["Qin Shi Huang","Zhuge Liang","Strong AoE damage"]],
Garrison:[["Dido","Henry","City and garrison defense"]]};
