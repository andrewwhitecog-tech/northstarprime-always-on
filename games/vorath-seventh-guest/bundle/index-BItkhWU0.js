(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const w=Object.freeze({obsidian:328968,indigoVoid:590874,plumVoid:1442601,abyssBlue:265512,opticWhite:16777215,gold:16766720,moltenGold:16754688,cyan:61695,magenta:16711833,ultraviolet:10289407,cobalt:22015,crimson:16716083,emerald:65416,acidLime:3800852,solarOrange:16733440}),bn=Object.freeze({obsidian:"#050508",indigoVoid:"#09041A",plumVoid:"#160329",opticWhite:"#FFFFFF",gold:"#FFD700",moltenGold:"#FFA800",cyan:"#00F0FF",magenta:"#FF0099",ultraviolet:"#9D00FF",cobalt:"#0055FF",crimson:"#FF1133",emerald:"#00FF88",acidLime:"#39FF14",solarOrange:"#FF5500"}),gi=Object.freeze({initiate:{id:"initiate",label:"INITIATE",tagline:"Generous clocks, moderate hazards",timeMult:1.35,chaseSpeed:28,chaseDuration:15,hazardRate:1.35,stalkerSpeed:4.3,scoreMult:1,aiDepth:1},overdrive:{id:"overdrive",label:"OVERDRIVE",tagline:"Signature high-octane Vorath chaos",timeMult:1,chaseSpeed:37,chaseDuration:17,hazardRate:1,stalkerSpeed:5.5,scoreMult:1.5,aiDepth:2},nightmare:{id:"nightmare",label:"NIGHTMARE",tagline:"Razor timers, lethal reaper speed",timeMult:.78,chaseSpeed:46,chaseDuration:19,hazardRate:.72,stalkerSpeed:6.7,scoreMult:2.25,aiDepth:2}}),Ft=Object.freeze([{id:"banquet",roman:"I",name:"THE BANQUET",puzzleTitle:"CURSED CAKE OVERDRIVE",subtitle:"Carve balanced guest slices before neon acid consumes the feast",classicRef:"7th Guest Cake Puzzle",accent:w.crimson,secondary:w.magenta,accentHex:bn.crimson,secondaryHex:bn.magenta,mural:"./assets/plates/banquet_mural.jpg",fmv:"./assets/fmv/fmv_obsidian_hearth.mp4",portalPos:[-9.8,2.7,-4.6],portalRotY:.54,introLine:"Six guests took their seats. Only one kept their skull. Slice clean — the frosting bites back.",phase2Line:"SECOND COURSE! Acidic oil-slick is bleeding through the icing. Carve fast or starve!",clearLine:"A surgical feast! Run — the dining hall hates empty plates!"},{id:"lab",roman:"II",name:"THE LAB",puzzleTitle:"OIL-SLICK INFECTION",subtitle:"Clone, leap, and detonate volatile spores in a timed mitosis duel",classicRef:"7th Guest Microscope Duel",accent:w.acidLime,secondary:w.ultraviolet,accentHex:bn.acidLime,secondaryHex:bn.ultraviolet,mural:"./assets/plates/lab_alchemy_dome.jpg",fmv:"./assets/fmv/fmv_grimoire_orb.mp4",portalPos:[-4.8,2.7,-9.2],portalRotY:.22,introLine:"Peer into the lens, mortal. One drop of my oil-slick devours empires. Show me your immune system.",phase2Line:"MUTATION PROTOCOL! Volatile lime spores armed. One chain reaction flips the entire slide!",clearLine:"Containment breached! Outrun what just crawled off the glass!"},{id:"study",roman:"III",name:"THE STUDY",puzzleTitle:"CLOCKWORK QUEENS",subtitle:"Crown zero-conflict crystal queens while smashing falling skeleton shards",classicRef:"7th Guest 8-Queens / Chess",accent:w.emerald,secondary:w.gold,accentHex:bn.emerald,secondaryHex:bn.gold,mural:"./assets/plates/study_clockwork_library.jpg",fmv:"./assets/fmv/fmv_neon_vault.mp4",portalPos:[4.8,2.7,-9.2],portalRotY:-.22,introLine:"Every queen covets every crown. Place them without crossing sightlines — before my skeletons drop.",phase2Line:"GRANDMASTER CLOCKWORK! Six queens, one locked relic, zero mercy. Watch the ceiling!",clearLine:"Checkmate, intruder. The library walls are closing to collect the board!"},{id:"chapel",roman:"IV",name:"THE CHAPEL",puzzleTitle:"PHANTOM ORGAN",subtitle:"Echo the haunted hymn, then survive the falling harmonic beam duel",classicRef:"7th Guest Pipe Organ",accent:w.cobalt,secondary:w.cyan,accentHex:bn.cobalt,secondaryHex:bn.cyan,mural:"./assets/plates/chapel_organ_altar.jpg",fmv:"./assets/fmv/fmv_eye_portal.mp4",portalPos:[9.8,2.7,-4.6],portalRotY:-.54,introLine:"Play what the mansion remembers. Every wrong pipe cracks another rib in the chandelier.",phase2Line:"FULL CATHEDRAL OVERDRIVE! Ride the falling chord beams — shatter crimson traps with SPACE!",clearLine:"The rose window hears you! Sprint to the Eye before the choir wakes!"}]);function es(s){return Ft.find(e=>e.id===s)||Ft[0]}const Fa="vorath_seventh_guest_save_v1";function Ua(){return{difficulty:"overdrive",mode:"title",activeWingId:null,isFinalEscape:!1,score:0,highScore:0,combo:0,maxCombo:0,multiplier:1,overdrive:0,bonusSeconds:0,health:3,maxHealth:3,sealsBroken:[],wingBestScores:{},wingRanks:{},parriesTotal:0,escapesCleared:0,settings:{bloom:!0,fmvOverlays:!0,subtitles:!0,eyeTracking:!0,musicVolume:.42,sfxVolume:.72,muted:!1}}}function Vl(s){return s>=20?8:s>=14?6:s>=9?4:s>=5?3:s>=2?2:1}function Yo(s,e="overdrive"){const t=(gi[e]||gi.overdrive).scoreMult,n=s/t;return n>=5500?"S+":n>=4e3?"S":n>=2700?"A":n>=1600?"B":"C"}class Wl{constructor(e=null){this.storage=e||(typeof window<"u"?window.localStorage:null),this.data=Ua(),this.listeners=new Set,this.load()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){for(const e of this.listeners)e(this.data)}getDifficulty(){return gi[this.data.difficulty]||gi.overdrive}setDifficulty(e){gi[e]&&(this.data.difficulty=e,this.save(),this.emit())}addScore(e,t=1,n=8){t>0&&(this.data.combo+=t,this.data.combo>this.data.maxCombo&&(this.data.maxCombo=this.data.combo)),this.data.multiplier=Vl(this.data.combo);const i=this.getDifficulty().scoreMult,r=Math.round(e*this.data.multiplier*i);return this.data.score+=r,this.data.score>this.data.highScore&&(this.data.highScore=this.data.score),this.data.overdrive=Math.min(100,this.data.overdrive+n),this.save(),this.emit(),r}breakCombo(e=12){this.data.combo=0,this.data.multiplier=1,this.data.overdrive=Math.max(0,this.data.overdrive-e),this.emit()}consumeOverdrive(e=100){return this.data.overdrive<e?!1:(this.data.overdrive=Math.max(0,this.data.overdrive-e),this.emit(),!0)}recordWingClear(e,t){this.data.sealsBroken.includes(e)||this.data.sealsBroken.push(e);const n=this.data.wingBestScores[e]||0;t>n&&(this.data.wingBestScores[e]=t,this.data.wingRanks[e]=Yo(t,this.data.difficulty)),this.save(),this.emit()}allSealsBroken(){return Ft.every(e=>this.data.sealsBroken.includes(e.id))}resetCampaign(){const e=this.data.highScore,t=this.data.difficulty,n={...this.data.settings};this.data=Ua(),this.data.highScore=e,this.data.difficulty=t,this.data.settings=n,this.save(),this.emit()}updateSetting(e,t){e in this.data.settings&&(this.data.settings[e]=t,this.save(),this.emit())}save(){if(this.storage)try{const e={difficulty:this.data.difficulty,highScore:this.data.highScore,sealsBroken:this.data.sealsBroken,wingBestScores:this.data.wingBestScores,wingRanks:this.data.wingRanks,parriesTotal:this.data.parriesTotal,escapesCleared:this.data.escapesCleared,settings:this.data.settings};this.storage.setItem(Fa,JSON.stringify(e))}catch{}}load(){if(this.storage)try{const e=this.storage.getItem(Fa);if(!e)return;const t=JSON.parse(e);t.difficulty&&gi[t.difficulty]&&(this.data.difficulty=t.difficulty),typeof t.highScore=="number"&&(this.data.highScore=t.highScore),Array.isArray(t.sealsBroken)&&(this.data.sealsBroken=t.sealsBroken.filter(n=>Ft.some(i=>i.id===n))),t.wingBestScores&&typeof t.wingBestScores=="object"&&(this.data.wingBestScores=t.wingBestScores),t.wingRanks&&typeof t.wingRanks=="object"&&(this.data.wingRanks=t.wingRanks),typeof t.parriesTotal=="number"&&(this.data.parriesTotal=t.parriesTotal),typeof t.escapesCleared=="number"&&(this.data.escapesCleared=t.escapesCleared),t.settings&&typeof t.settings=="object"&&(this.data.settings={...this.data.settings,...t.settings})}catch{}}}const Na={foyer:"./assets/audio/bgm_foyer_nocturne.mp3",puzzle:"./assets/audio/bgm_subterranean_vorath_suno_loop.mp3",action:"./assets/audio/bgm_vorath_obsidian_loom_136bpm_loop.mp3"},Xl={impact:"./assets/audio/sfx_obsidian_impact.mp3",chime:"./assets/audio/sfx_oilslick_shard_chime.mp3",burst:"./assets/audio/sfx_prism_burst_ignition.mp3",slash:"./assets/audio/sfx_scythe_slash_sparks.mp3",bell:"./assets/audio/sfx_vorath_trial_bell.mp3",portal:"./assets/audio/sfx_eye_portal_chime.mp3",whisper:"./assets/audio/sfx_vorath_whisper.mp3"};class ql{constructor(e){this.state=e,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.reverbNode=null,this.unlocked=!1,this.currentTrackKey=null,this.trackElements={},this.sfxBuffers={},this.hostPulse=0}unlock(){if(this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}this.unlocked=!0;try{const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.reverbNode=this._buildCathedralImpulse(1.9,2.8);const t=this.ctx.createGain();if(t.gain.value=.34,this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.sfxGain.connect(this.reverbNode),this.reverbNode.connect(t),t.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes(),this._preloadSfx(),this.currentTrackKey){const n=this.currentTrackKey;this.currentTrackKey=null,this.playMusic(n)}}catch{}}_buildCathedralImpulse(e,t){const n=this.ctx.sampleRate,i=Math.floor(n*e),r=this.ctx.createBuffer(2,i,n);for(let o=0;o<2;o++){const l=r.getChannelData(o);for(let c=0;c<i;c++){const h=Math.pow(1-c/i,t);l[c]=(Math.random()*2-1)*h*.55}}const a=this.ctx.createConvolver();return a.buffer=r,a}async _preloadSfx(){if(this.ctx)for(const[e,t]of Object.entries(Xl))try{const n=await fetch(t);if(!n.ok)continue;const i=await n.arrayBuffer();this.sfxBuffers[e]=await this.ctx.decodeAudioData(i)}catch{}}applyVolumes(){const e=this.state.data.settings,t=e.muted;this.masterGain&&this.ctx&&(this.masterGain.gain.setTargetAtTime(t?0:1,this.ctx.currentTime,.05),this.musicGain.gain.setTargetAtTime(t?0:e.musicVolume,this.ctx.currentTime,.08),this.sfxGain.gain.setTargetAtTime(t?0:e.sfxVolume,this.ctx.currentTime,.04));for(const[n,i]of Object.entries(this.trackElements))n===this.currentTrackKey?i.volume=t?0:Math.min(1,e.musicVolume):i.volume=0}playMusic(e){if(!Na[e]||this.currentTrackKey===e||(this.currentTrackKey=e,!this.unlocked))return;const t=this.state.data.settings,n=t.muted?0:Math.min(1,t.musicVolume);for(const[r,a]of Object.entries(this.trackElements))r!==e&&this._fadeElement(a,0,500,!0);let i=this.trackElements[e];i||(i=new Audio(Na[e]),i.loop=!0,i.preload="auto",i.volume=0,this.trackElements[e]=i),i.play().catch(()=>{}),this._fadeElement(i,n,650,!1)}_fadeElement(e,t,n,i){const r=e.volume,a=performance.now(),o=l=>{const c=Math.min(1,(l-a)/n);e.volume=Math.max(0,Math.min(1,r+(t-r)*c)),c<1?requestAnimationFrame(o):i&&t<=.001&&e.pause()};requestAnimationFrame(o)}playSfx(e,{volume:t=.85,rate:n=1}={}){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const i=this.sfxBuffers[e];if(i){const r=this.ctx.createBufferSource(),a=this.ctx.createGain();r.buffer=i,r.playbackRate.value=n,a.gain.value=t,r.connect(a),a.connect(this.sfxGain),r.start();return}this.playTone(e==="impact"?110:660,.16,e==="impact"?"sawtooth":"triangle",t*.28)}playTone(e,t=.22,n="triangle",i=.22){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const r=this.ctx.currentTime,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=n,a.frequency.setValueAtTime(e,r),o.gain.setValueAtTime(.001,r),o.gain.exponentialRampToValueAtTime(Math.max(.002,i),r+.015),o.gain.exponentialRampToValueAtTime(8e-4,r+t),a.connect(o),o.connect(this.sfxGain),a.start(r),a.stop(r+t+.02)}playOrganNote(e,t=.65,n=.8){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const i=this.ctx.currentTime,r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(Math.min(5400,e*7.5),i),r.frequency.exponentialRampToValueAtTime(Math.max(700,e*2.8),i+t);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,i),a.gain.linearRampToValueAtTime(.26*n,i+.028),a.gain.setTargetAtTime(.18*n,i+.12,.16),a.gain.exponentialRampToValueAtTime(8e-4,i+t),r.connect(a),a.connect(this.sfxGain);const o=[{mult:.5,type:"triangle",gain:.55},{mult:1,type:"sawtooth",gain:.45},{mult:2,type:"triangle",gain:.32},{mult:3,type:"sine",gain:.14}];for(const l of o){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=l.type,c.frequency.setValueAtTime(e*l.mult,i),c.detune.value=(Math.random()-.5)*6,h.gain.value=l.gain,c.connect(h),h.connect(r),c.start(i),c.stop(i+t+.04)}}playComboChime(e){const t=[293.66,349.23,440,466.16,587.33,698.46,880,1174.66],n=t[Math.min(t.length-1,Math.max(0,e%t.length))];this.playSfx("chime",{volume:.55,rate:.92+Math.min(.6,e*.04)}),this.playTone(n,.24,"sine",.16)}playErrorBuzz(){this.playSfx("impact",{volume:.55,rate:.72}),this.playTone(98,.28,"sawtooth",.2),this.playTone(104,.28,"sawtooth",.16)}playHeartbeat(e=.6){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const t=this.ctx.currentTime,n=(i,r)=>{const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(76,t+i),a.frequency.exponentialRampToValueAtTime(34,t+i+.14),o.gain.setValueAtTime(.001,t+i),o.gain.linearRampToValueAtTime(r*e,t+i+.02),o.gain.exponentialRampToValueAtTime(.001,t+i+.18),a.connect(o),o.connect(this.sfxGain),a.start(t+i),a.stop(t+i+.2)};n(0,.42),n(.19,.27)}triggerHostWhisper(e="taunt"){this.hostPulse=1,!(!this.unlocked||!this.ctx||this.state.data.settings.muted)&&(e==="clear"||e==="intro"?this.playSfx("portal",{volume:.45,rate:e==="clear"?1.15:.92}):e==="danger"?this.playSfx("bell",{volume:.55,rate:.85}):this.playSfx("whisper",{volume:.36,rate:.94+Math.random()*.12}))}tick(e){this.hostPulse=Math.max(0,this.hostPulse-e*1.4)}}const Yl={foyer:["Welcome back to the seventh invitation. The other six guests never left.","Four seals guard my attic Eye. Pick a doorway — they all enjoy screaming.","My stained glass remembers your pulse. Choose a wing before the candles laugh.","Touch any mirror portal. Every hallway bends faster than your reflexes."],chaseStart:["HOLD ONTO YOUR SKULL! The corridor shifts at full throttle!","Shatter the cyan wards to steal extra seconds. Dodge the gold pendulums!","My oil-slick sentinels love a moving target!"],chaseHit:["HAH! That pendulum took a souvenir off your aura!","Sloppy footwork, guest! The floor demands faster ankles!","Clumsy! Even my headless butler corners smoother than that!"],chaseParry:["Crisp parry — fine, take your stolen seconds!","Shattered my ward?! Impressive hands, mortal.","Keep chaining those shards and the house might actually respect you."],combo:["Overdrive rising! Even the chandeliers are sweating!","Delicious speed! The seventh seat grows warmer!","Unstoppable streak! Let us see if your nerves survive Phase Two!","Oh, NOW you are playing my kind of game!"],mistake:["Wrong move! Hear the obsidian crack beneath your boots?","Tsk, tsk. The manor feeds on hesitation and sloppy math.","That hurt to watch. Try using the brain behind your eyes!","Delicious blunder! My skeletons are taking notes."],escapeStart:["SEAL SHATTERED! RUN!! THE HOLLOW REAPER IS LOOSE IN THE HALLS!","ALARM! Sprint back to the Grand Eye Portal before my wraith collects your shadow!","SHIFT+DASH! SPACE+FLASH! Do NOT look behind you!"],escapeCaught:["CAUGHT! The Reaper sends you back to the breach. Run faster!","Too slow! The corridors swallow tourists who stop sprinting!"],victory:["IMPOSSIBLE! All four seals broken and the Seventh Vault bows open. The Manor crowns a new master."]};class $l{constructor(e,t){this.state=e,this.audio=t,this.mirrorEl=document.getElementById("host-mirror"),this.lineEl=document.getElementById("host-line"),this.tagEl=document.getElementById("host-tag"),this.waveEl=document.getElementById("host-wave"),this.fmvOverlay=document.getElementById("fmv-overlay"),this.fmvVideo=document.getElementById("fmv-video"),this.fmvTitle=document.getElementById("fmv-title"),this.fmvSub=document.getElementById("fmv-sub"),this.fmvTag=document.getElementById("fmv-tag"),this.fmvSkipBtn=document.getElementById("btn-skip-fmv"),this.hideTimer=null,this.speakTime=0,this.speakDuration=0,this._fmvResolve=null,this._fmvTimeout=null,this.lastCategoryAt={},this.fmvSkipBtn&&this.fmvSkipBtn.addEventListener("click",()=>this.skipFmv())}say(e,{mood:t="taunt",tag:n="UNCLE VORATH",duration:i=4.6,silent:r=!1}={}){if(!(!this.mirrorEl||!this.lineEl)){if(!this.state.data.settings.subtitles){this.mirrorEl.classList.remove("visible");return}this.mirrorEl.dataset.mood=t,this.tagEl&&(this.tagEl.textContent=n),this.lineEl.textContent=e,this.mirrorEl.classList.add("visible"),this.speakTime=0,this.speakDuration=Math.min(i,Math.max(1.8,e.length*.042)),r||this.audio.triggerHostWhisper(t),clearTimeout(this.hideTimer),this.hideTimer=setTimeout(()=>{this.mirrorEl.classList.remove("visible")},i*1e3)}}taunt(e,{cooldown:t=3.5,mood:n="taunt",duration:i=3.9}={}){const r=performance.now()/1e3;if(this.lastCategoryAt[e]&&r-this.lastCategoryAt[e]<t)return;this.lastCategoryAt[e]=r;const a=Yl[e];if(!a||!a.length)return;const o=a[Math.floor(Math.random()*a.length)];this.say(o,{mood:n,duration:i})}playFmvBeat({videoUrl:e,tag:t="APPARITION VISION",title:n,subtitle:i,durationMs:r=2600,accent:a="#00F0FF"}){return!this.state.data.settings.fmvOverlays||!this.fmvOverlay||!this.fmvVideo?Promise.resolve():(this.skipFmv(),new Promise(o=>{this._fmvResolve=o,this.fmvOverlay.style.setProperty("--fmv-accent",a),this.fmvTag&&(this.fmvTag.textContent=t),this.fmvTitle&&(this.fmvTitle.textContent=n),this.fmvSub&&(this.fmvSub.textContent=i||""),this.fmvVideo.getAttribute("src")!==e&&this.fmvVideo.setAttribute("src",e),this.fmvVideo.currentTime=0,this.fmvVideo.muted=!0,this.fmvVideo.play().catch(()=>{}),this.fmvOverlay.classList.add("active"),this.audio.playSfx("portal",{volume:.42}),this._fmvTimeout=setTimeout(()=>{this.skipFmv()},r)}))}isFmvActive(){return!!(this.fmvOverlay&&this.fmvOverlay.classList.contains("active"))}skipFmv(){if(clearTimeout(this._fmvTimeout),this._fmvTimeout=null,this.fmvOverlay&&this.fmvOverlay.classList.remove("active"),this.fmvVideo)try{this.fmvVideo.pause()}catch{}if(this._fmvResolve){const e=this._fmvResolve;this._fmvResolve=null,e()}}tick(e){if(!(!this.mirrorEl||!this.waveEl))if(this.speakDuration>0&&this.speakTime<this.speakDuration){this.speakTime+=e;const t=performance.now()*.014,n=Math.sin(this.speakTime/this.speakDuration*Math.PI),i=Math.min(1,(.35+.65*Math.abs(Math.sin(t)*Math.cos(t*.63)))*n+this.audio.hostPulse*.35);this.mirrorEl.style.setProperty("--vorath-energy",i.toFixed(3));const r=this.waveEl.children;for(let a=0;a<r.length;a++){const o=18+Math.round(78*i*(.45+.55*Math.abs(Math.sin(t*1.3+a*.85))));r[a].style.height=`${o}%`}}else this.mirrorEl.style.setProperty("--vorath-energy","0.12")}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ha="174",Kl=0,Oa=1,jl=2,$o=1,Zl=2,gn=3,In=0,zt=1,xt=2,xn=0,vi=1,Fn=2,Ba=3,ka=4,Jl=5,Yn=100,Ql=101,ec=102,tc=103,nc=104,ic=200,sc=201,rc=202,ac=203,Mr=204,yr=205,oc=206,lc=207,cc=208,hc=209,uc=210,dc=211,fc=212,pc=213,mc=214,Sr=0,Er=1,br=2,yi=3,Tr=4,wr=5,Ar=6,Rr=7,Ko=0,gc=1,_c=2,Dn=0,jo=1,Zo=2,Jo=3,ua=4,Qo=5,el=6,tl=7,nl=300,Si=301,Ei=302,Cr=303,Pr=304,Is=306,Lr=1e3,Kn=1001,Dr=1002,sn=1003,vc=1004,ts=1005,kt=1006,Hs=1007,jn=1008,Sn=1009,il=1010,sl=1011,Xi=1012,da=1013,Zn=1014,_n=1015,Mn=1016,fa=1017,pa=1018,bi=1020,rl=35902,al=1021,ol=1022,nn=1023,ll=1024,cl=1025,xi=1026,Ti=1027,hl=1028,ma=1029,ul=1030,ga=1031,_a=1033,bs=33776,Ts=33777,ws=33778,As=33779,Ir=35840,Fr=35841,Ur=35842,Nr=35843,Or=36196,Br=37492,kr=37496,zr=37808,Hr=37809,Gr=37810,Vr=37811,Wr=37812,Xr=37813,qr=37814,Yr=37815,$r=37816,Kr=37817,jr=37818,Zr=37819,Jr=37820,Qr=37821,Rs=36492,ea=36494,ta=36495,dl=36283,na=36284,ia=36285,sa=36286,xc=3200,Mc=3201,fl=0,yc=1,Ln="",Pt="srgb",wi="srgb-linear",Ps="linear",et="srgb",ni=7680,za=519,Sc=512,Ec=513,bc=514,pl=515,Tc=516,wc=517,Ac=518,Rc=519,Ha=35044,Ga="300 es",vn=2e3,Ls=2001;class Ci{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gs=Math.PI/180,ra=180/Math.PI;function Ki(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[s&255]+Rt[s>>8&255]+Rt[s>>16&255]+Rt[s>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function ze(s,e,t){return Math.max(e,Math.min(t,s))}function Cc(s,e){return(s%e+e)%e}function Vs(s,e,t){return(1-t)*s+t*e}function Ui(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Bt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Re{constructor(e=0,t=0){Re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Oe{constructor(e,t,n,i,r,a,o,l,c){Oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],M=i[1],E=i[4],y=i[7],C=i[2],R=i[5],A=i[8];return r[0]=a*_+o*M+l*C,r[3]=a*m+o*E+l*R,r[6]=a*f+o*y+l*A,r[1]=c*_+h*M+u*C,r[4]=c*m+h*E+u*R,r[7]=c*f+h*y+u*A,r[2]=d*_+p*M+g*C,r[5]=d*m+p*E+g*R,r[8]=d*f+p*y+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ws.makeScale(e,t)),this}rotate(e){return this.premultiply(Ws.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ws.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ws=new Oe;function ml(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qi(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pc(){const s=qi("canvas");return s.style.display="block",s}const Va={};function Wn(s){s in Va||(Va[s]=!0,console.warn(s))}function Lc(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Dc(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ic(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Wa=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xa=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fc(){const s={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===et&&(i.r=yn(i.r),i.g=yn(i.g),i.b=yn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?Ps:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[wi]:{primaries:e,whitePoint:n,transfer:Ps,toXYZ:Wa,fromXYZ:Xa,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:et,toXYZ:Wa,fromXYZ:Xa,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),s}const $e=Fc();function yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Mi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ii;class Uc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ii===void 0&&(ii=qi("canvas")),ii.width=e.width,ii.height=e.height;const n=ii.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ii}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qi("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=yn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yn(t[n]/255)*255):t[n]=yn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nc=0;class va{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nc++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Xs(i[a].image)):r.push(Xs(i[a]))}else r=Xs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Xs(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Uc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Oc=0;class Tt extends Ci{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,n=Kn,i=Kn,r=kt,a=jn,o=nn,l=Sn,c=Tt.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oc++}),this.uuid=Ki(),this.name="",this.source=new va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lr:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lr:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=nl;Tt.DEFAULT_ANISOTROPY=1;class tt{constructor(e=0,t=0,n=0,i=1){tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(p+1)/2,C=(f+1)/2,R=(h+d)/4,A=(u+_)/4,P=(g+m)/4;return E>y&&E>C?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=R/n,r=A/n):y>C?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=R/i,r=P/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=A/r,i=P/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bc extends Ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Tt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new va(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rn extends Bc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gl extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kc extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ji{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*_,M=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){const C=Math.sqrt(E),R=Math.atan2(C,f*M);m=Math.sin(m*R)/C,o=Math.sin(o*R)/C}const y=o*M;if(l=l*m+d*y,c=c*m+p*y,h=h*m+g*y,u=u*m+_*y,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qa.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qs.copy(this).projectOnVector(e),this.sub(qs)}reflect(e){return this.sub(qs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qs=new L,qa=new ji;class Zi{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jt):Jt.fromBufferAttribute(r,a),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ns.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ns.copy(n.boundingBox)),ns.applyMatrix4(e.matrixWorld),this.union(ns)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ni),is.subVectors(this.max,Ni),si.subVectors(e.a,Ni),ri.subVectors(e.b,Ni),ai.subVectors(e.c,Ni),Tn.subVectors(ri,si),wn.subVectors(ai,ri),On.subVectors(si,ai);let t=[0,-Tn.z,Tn.y,0,-wn.z,wn.y,0,-On.z,On.y,Tn.z,0,-Tn.x,wn.z,0,-wn.x,On.z,0,-On.x,-Tn.y,Tn.x,0,-wn.y,wn.x,0,-On.y,On.x,0];return!Ys(t,si,ri,ai,is)||(t=[1,0,0,0,1,0,0,0,1],!Ys(t,si,ri,ai,is))?!1:(ss.crossVectors(Tn,wn),t=[ss.x,ss.y,ss.z],Ys(t,si,ri,ai,is))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const un=[new L,new L,new L,new L,new L,new L,new L,new L],Jt=new L,ns=new Zi,si=new L,ri=new L,ai=new L,Tn=new L,wn=new L,On=new L,Ni=new L,is=new L,ss=new L,Bn=new L;function Ys(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Bn.fromArray(s,r);const o=i.x*Math.abs(Bn.x)+i.y*Math.abs(Bn.y)+i.z*Math.abs(Bn.z),l=e.dot(Bn),c=t.dot(Bn),h=n.dot(Bn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const zc=new Zi,Oi=new L,$s=new L;class Fs{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):zc.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oi.subVectors(e,this.center);const t=Oi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Oi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($s.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oi.copy(e.center).add($s)),this.expandByPoint(Oi.copy(e.center).sub($s))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dn=new L,Ks=new L,rs=new L,An=new L,js=new L,as=new L,Zs=new L;class xa{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dn.copy(this.origin).addScaledVector(this.direction,t),dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ks.copy(e).add(t).multiplyScalar(.5),rs.copy(t).sub(e).normalize(),An.copy(this.origin).sub(Ks);const r=e.distanceTo(t)*.5,a=-this.direction.dot(rs),o=An.dot(this.direction),l=-An.dot(rs),c=An.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ks).addScaledVector(rs,d),p}intersectSphere(e,t){dn.subVectors(e.center,this.origin);const n=dn.dot(this.direction),i=dn.dot(dn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,dn)!==null}intersectTriangle(e,t,n,i,r){js.subVectors(t,e),as.subVectors(n,e),Zs.crossVectors(js,as);let a=this.direction.dot(Zs),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;An.subVectors(this.origin,e);const l=o*this.direction.dot(as.crossVectors(An,as));if(l<0)return null;const c=o*this.direction.dot(js.cross(An));if(c<0||l+c>a)return null;const h=-o*An.dot(Zs);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,i,r,a,o,l,c,h,u,d,p,g,_,m){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,p,g,_,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/oi.setFromMatrixColumn(e,0).length(),r=1/oi.setFromMatrixColumn(e,1).length(),a=1/oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hc,e,Gc)}lookAt(e,t,n){const i=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Rn.crossVectors(n,Gt),Rn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Rn.crossVectors(n,Gt)),Rn.normalize(),os.crossVectors(Gt,Rn),i[0]=Rn.x,i[4]=os.x,i[8]=Gt.x,i[1]=Rn.y,i[5]=os.y,i[9]=Gt.y,i[2]=Rn.z,i[6]=os.z,i[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],M=n[3],E=n[7],y=n[11],C=n[15],R=i[0],A=i[4],P=i[8],b=i[12],x=i[1],D=i[5],F=i[9],N=i[13],G=i[2],W=i[6],q=i[10],j=i[14],X=i[3],ie=i[7],re=i[11],fe=i[15];return r[0]=a*R+o*x+l*G+c*X,r[4]=a*A+o*D+l*W+c*ie,r[8]=a*P+o*F+l*q+c*re,r[12]=a*b+o*N+l*j+c*fe,r[1]=h*R+u*x+d*G+p*X,r[5]=h*A+u*D+d*W+p*ie,r[9]=h*P+u*F+d*q+p*re,r[13]=h*b+u*N+d*j+p*fe,r[2]=g*R+_*x+m*G+f*X,r[6]=g*A+_*D+m*W+f*ie,r[10]=g*P+_*F+m*q+f*re,r[14]=g*b+_*N+m*j+f*fe,r[3]=M*R+E*x+y*G+C*X,r[7]=M*A+E*D+y*W+C*ie,r[11]=M*P+E*F+y*q+C*re,r[15]=M*b+E*N+y*j+C*fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*p-n*l*p)+_*(+t*l*p-t*c*d+r*a*d-i*a*p+i*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],M=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,E=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,y=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,C=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,R=t*M+n*E+i*y+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return e[0]=M*A,e[1]=(_*d*r-u*m*r-_*i*p+n*m*p+u*i*f-n*d*f)*A,e[2]=(o*m*r-_*l*r+_*i*c-n*m*c-o*i*f+n*l*f)*A,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*p-n*l*p)*A,e[4]=E*A,e[5]=(h*m*r-g*d*r+g*i*p-t*m*p-h*i*f+t*d*f)*A,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*f-t*l*f)*A,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*p+t*l*p)*A,e[8]=y*A,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*f-t*u*f)*A,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*f+t*o*f)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*A,e[12]=C*A,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*A,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*m-t*o*m)*A,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,M=l*c,E=l*h,y=l*u,C=n.x,R=n.y,A=n.z;return i[0]=(1-(_+f))*C,i[1]=(p+y)*C,i[2]=(g-E)*C,i[3]=0,i[4]=(p-y)*R,i[5]=(1-(d+f))*R,i[6]=(m+M)*R,i[7]=0,i[8]=(g+E)*A,i[9]=(m-M)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=oi.set(i[0],i[1],i[2]).length();const a=oi.set(i[4],i[5],i[6]).length(),o=oi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Qt.copy(this);const c=1/r,h=1/a,u=1/o;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=h,Qt.elements[5]*=h,Qt.elements[6]*=h,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,t.setFromRotationMatrix(Qt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=vn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let p,g;if(o===vn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ls)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=vn){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,p=(n+i)*h;let g,_;if(o===vn)g=(a+r)*u,_=-2*u;else if(o===Ls)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const oi=new L,Qt=new ct,Hc=new L(0,0,0),Gc=new L(1,1,1),Rn=new L,os=new L,Gt=new L,Ya=new ct,$a=new ji;class ln{constructor(e=0,t=0,n=0,i=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ya.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ya,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $a.setFromEuler(this),this.setFromQuaternion($a,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class Ma{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vc=0;const Ka=new L,li=new ji,fn=new ct,ls=new L,Bi=new L,Wc=new L,Xc=new ji,ja=new L(1,0,0),Za=new L(0,1,0),Ja=new L(0,0,1),Qa={type:"added"},qc={type:"removed"},ci={type:"childadded",child:null},Js={type:"childremoved",child:null};class Ut extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vc++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ut.DEFAULT_UP.clone();const e=new L,t=new ln,n=new ji,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ct},normalMatrix:{value:new Oe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.multiply(li),this}rotateOnWorldAxis(e,t){return li.setFromAxisAngle(e,t),this.quaternion.premultiply(li),this}rotateX(e){return this.rotateOnAxis(ja,e)}rotateY(e){return this.rotateOnAxis(Za,e)}rotateZ(e){return this.rotateOnAxis(Ja,e)}translateOnAxis(e,t){return Ka.copy(e).applyQuaternion(this.quaternion),this.position.add(Ka.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ja,e)}translateY(e){return this.translateOnAxis(Za,e)}translateZ(e){return this.translateOnAxis(Ja,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ls.copy(e):ls.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Bi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Bi,ls,this.up):fn.lookAt(ls,Bi,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),li.setFromRotationMatrix(fn),this.quaternion.premultiply(li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qa),ci.child=e,this.dispatchEvent(ci),ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qc),Js.child=e,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qa),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,e,Wc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,Xc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Ut.DEFAULT_UP=new L(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const en=new L,pn=new L,Qs=new L,mn=new L,hi=new L,ui=new L,eo=new L,er=new L,tr=new L,nr=new L,ir=new tt,sr=new tt,rr=new tt;class tn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),en.subVectors(e,t),i.cross(en);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){en.subVectors(i,t),pn.subVectors(n,t),Qs.subVectors(e,t);const a=en.dot(en),o=en.dot(pn),l=en.dot(Qs),c=pn.dot(pn),h=pn.dot(Qs),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mn.x),l.addScaledVector(a,mn.y),l.addScaledVector(o,mn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return ir.setScalar(0),sr.setScalar(0),rr.setScalar(0),ir.fromBufferAttribute(e,t),sr.fromBufferAttribute(e,n),rr.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ir,r.x),a.addScaledVector(sr,r.y),a.addScaledVector(rr,r.z),a}static isFrontFacing(e,t,n,i){return en.subVectors(n,t),pn.subVectors(e,t),en.cross(pn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return en.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),en.cross(pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return tn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;hi.subVectors(i,n),ui.subVectors(r,n),er.subVectors(e,n);const l=hi.dot(er),c=ui.dot(er);if(l<=0&&c<=0)return t.copy(n);tr.subVectors(e,i);const h=hi.dot(tr),u=ui.dot(tr);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(hi,a);nr.subVectors(e,r);const p=hi.dot(nr),g=ui.dot(nr);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ui,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return eo.subVectors(r,i),o=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(eo,o);const f=1/(m+_+d);return a=_*f,o=d*f,t.copy(n).addScaledVector(hi,a).addScaledVector(ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function ar(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Se{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=Cc(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ar(a,r,e+1/3),this.g=ar(a,r,e),this.b=ar(a,r,e-1/3)}return $e.toWorkingColorSpace(this,i),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=_l[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return $e.fromWorkingColorSpace(Ct.copy(this),e),Math.round(ze(Ct.r*255,0,255))*65536+Math.round(ze(Ct.g*255,0,255))*256+Math.round(ze(Ct.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(Ct.copy(this),t);const n=Ct.r,i=Ct.g,r=Ct.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Pt){$e.fromWorkingColorSpace(Ct.copy(this),e);const t=Ct.r,n=Ct.g,i=Ct.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(cs);const n=Vs(Cn.h,cs.h,t),i=Vs(Cn.s,cs.s,t),r=Vs(Cn.l,cs.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new Se;Se.NAMES=_l;let Yc=0;class Pi extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=vi,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mr,this.blendDst=yr,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ni,this.stencilZFail=ni,this.stencilZPass=ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mr&&(n.blendSrc=this.blendSrc),this.blendDst!==yr&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==za&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Me extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new L,hs=new Re;let $c=0;class Kt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$c++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ha,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hs.fromBufferAttribute(this,t),hs.applyMatrix3(e),this.setXY(t,hs.x,hs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ha&&(e.usage=this.usage),e}}class vl extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class xl extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class nt extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Kc=0;const $t=new ct,or=new Ut,di=new L,Vt=new Zi,ki=new Zi,Et=new L;class Lt extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ml(e)?xl:vl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,n){return $t.makeTranslation(e,t,n),this.applyMatrix4($t),this}scale(e,t,n){return $t.makeScale(e,t,n),this.applyMatrix4($t),this}lookAt(e){return or.lookAt(e),or.updateMatrix(),this.applyMatrix4(or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Vt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ki.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(Vt.min,ki.min),Vt.expandByPoint(Et),Et.addVectors(Vt.max,ki.max),Vt.expandByPoint(Et)):(Vt.expandByPoint(ki.min),Vt.expandByPoint(ki.max))}Vt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Et.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Et.fromBufferAttribute(o,c),l&&(di.fromBufferAttribute(e,c),Et.add(di)),i=Math.max(i,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new L,l[P]=new L;const c=new L,h=new L,u=new L,d=new Re,p=new Re,g=new Re,_=new L,m=new L;function f(P,b,x){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),o[P].add(_),o[b].add(_),o[x].add(_),l[P].add(m),l[b].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,b=M.length;P<b;++P){const x=M[P],D=x.start,F=x.count;for(let N=D,G=D+F;N<G;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const E=new L,y=new L,C=new L,R=new L;function A(P){C.fromBufferAttribute(i,P),R.copy(C);const b=o[P];E.copy(b),E.sub(C.multiplyScalar(C.dot(b))).normalize(),y.crossVectors(R,b);const D=y.dot(l[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,D)}for(let P=0,b=M.length;P<b;++P){const x=M[P],D=x.start,F=x.count;for(let N=D,G=D+F;N<G;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const to=new ct,kn=new xa,us=new Fs,no=new L,ds=new L,fs=new L,ps=new L,lr=new L,ms=new L,io=new L,gs=new L;class V extends Ut{constructor(e=new Lt,t=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){ms.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(lr.fromBufferAttribute(u,e),a?ms.addScaledVector(lr,h):ms.addScaledVector(lr.sub(t),h))}t.add(ms)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere),us.applyMatrix4(r),kn.copy(e.ray).recast(e.near),!(us.containsPoint(kn.origin)===!1&&(kn.intersectSphere(us,no)===null||kn.origin.distanceToSquared(no)>(e.far-e.near)**2))&&(to.copy(r).invert(),kn.copy(e.ray).applyMatrix4(to),!(n.boundingBox!==null&&kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,kn)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,C=E;y<C;y+=3){const R=o.getX(y),A=o.getX(y+1),P=o.getX(y+2);i=_s(this,f,e,n,c,h,u,R,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=o.getX(m),E=o.getX(m+1),y=o.getX(m+2);i=_s(this,a,e,n,c,h,u,M,E,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,C=E;y<C;y+=3){const R=y,A=y+1,P=y+2;i=_s(this,f,e,n,c,h,u,R,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=m,E=m+1,y=m+2;i=_s(this,a,e,n,c,h,u,M,E,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function jc(s,e,t,n,i,r,a,o){let l;if(e.side===zt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===In,o),l===null)return null;gs.copy(o),gs.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(gs);return c<t.near||c>t.far?null:{distance:c,point:gs.clone(),object:s}}function _s(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,ds),s.getVertexPosition(l,fs),s.getVertexPosition(c,ps);const h=jc(s,e,t,n,ds,fs,ps,io);if(h){const u=new L;tn.getBarycoord(io,ds,fs,ps,u),i&&(h.uv=tn.getInterpolatedAttribute(i,o,l,c,u,new Re)),r&&(h.uv1=tn.getInterpolatedAttribute(r,o,l,c,u,new Re)),a&&(h.normal=tn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};tn.getNormal(ds,fs,ps,d.normal),h.face=d,h.barycoord=u}return h}class Ue extends Lt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function g(_,m,f,M,E,y,C,R,A,P,b){const x=y/A,D=C/P,F=y/2,N=C/2,G=R/2,W=A+1,q=P+1;let j=0,X=0;const ie=new L;for(let re=0;re<q;re++){const fe=re*D-N;for(let Fe=0;Fe<W;Fe++){const Xe=Fe*x-F;ie[_]=Xe*M,ie[m]=fe*E,ie[f]=G,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[m]=0,ie[f]=R>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Fe/A),u.push(1-re/P),j+=1}}for(let re=0;re<P;re++)for(let fe=0;fe<A;fe++){const Fe=d+fe+W*re,Xe=d+fe+W*(re+1),$=d+(fe+1)+W*(re+1),ne=d+(fe+1)+W*re;l.push(Fe,Xe,ne),l.push(Xe,$,ne),X+=6}o.addGroup(p,X,b),p+=X,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ue(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ai(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function It(s){const e={};for(let t=0;t<s.length;t++){const n=Ai(s[t]);for(const i in n)e[i]=n[i]}return e}function Zc(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ml(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const Yi={clone:Ai,merge:It};var Jc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vt extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jc,this.fragmentShader=Qc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=Zc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class yl extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=vn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pn=new L,so=new Re,ro=new Re;class Wt extends yl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z)}getViewSize(e,t){return this.getViewBounds(e,so,ro),t.subVectors(ro,so)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fi=-90,pi=1;class eh extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Wt(fi,pi,e,t);i.layers=this.layers,this.add(i);const r=new Wt(fi,pi,e,t);r.layers=this.layers,this.add(r);const a=new Wt(fi,pi,e,t);a.layers=this.layers,this.add(a);const o=new Wt(fi,pi,e,t);o.layers=this.layers,this.add(o);const l=new Wt(fi,pi,e,t);l.layers=this.layers,this.add(l);const c=new Wt(fi,pi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sl extends Tt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Si,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class th extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ue(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:xn});r.uniforms.tEquirect.value=t;const a=new V(i,r),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=kt),new eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class lt extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nh={type:"move"};class cr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nh)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class cn{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new cn(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ih extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const hr=new L,sh=new L,rh=new Oe;class Xn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=hr.subVectors(n,t).cross(sh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(hr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||rh.getNormalMatrix(e),i=this.coplanarPoint(hr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zn=new Fs,vs=new L;class ya{constructor(e=new Xn,t=new Xn,n=new Xn,i=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],_=i[10],m=i[11],f=i[12],M=i[13],E=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,m-p,y-f).normalize(),n[1].setComponents(l+r,d+c,m+p,y+f).normalize(),n[2].setComponents(l+a,d+h,m+g,y+M).normalize(),n[3].setComponents(l-a,d-h,m-g,y-M).normalize(),n[4].setComponents(l-o,d-u,m-_,y-E).normalize(),t===vn)n[5].setComponents(l+o,d+u,m+_,y+E).normalize();else if(t===Ls)n[5].setComponents(o,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(e){return zn.center.set(0,0,0),zn.radius=.7071067811865476,zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(vs.x=i.normal.x>0?e.max.x:e.min.x,vs.y=i.normal.y>0?e.max.y:e.min.y,vs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class El extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ao=new ct,aa=new xa,xs=new Fs,Ms=new L;class ah extends Ut{constructor(e=new Lt,t=new El){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(i),xs.radius+=r,e.ray.intersectsSphere(xs)===!1)return;ao.copy(i).invert(),aa.copy(e.ray).applyMatrix4(ao);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){const m=c.getX(g);Ms.fromBufferAttribute(u,m),oo(Ms,m,l,i,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p;g<_;g++)Ms.fromBufferAttribute(u,g),oo(Ms,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function oo(s,e,t,n,i,r,a){const o=aa.distanceSqToPoint(s);if(o<t){const l=new L;aa.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class oh extends Tt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:kt,this.magFilter=r!==void 0?r:kt,this.generateMipmaps=!1;const h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class lh extends Tt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bl extends Tt{constructor(e,t,n,i,r,a,o,l,c,h=xi){if(h!==xi&&h!==Ti)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xi&&(n=Zn),n===void 0&&h===Ti&&(n=bi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new va(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class $i extends Lt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,h=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Mt extends Lt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(p,2));function M(){const y=new L,C=new L;let R=0;const A=(t-e)/n;for(let P=0;P<=r;P++){const b=[],x=P/r,D=x*(t-e)+e;for(let F=0;F<=i;F++){const N=F/i,G=N*l+o,W=Math.sin(G),q=Math.cos(G);C.x=D*W,C.y=-x*n+m,C.z=D*q,u.push(C.x,C.y,C.z),y.set(W,A,q).normalize(),d.push(y.x,y.y,y.z),p.push(N,1-x),b.push(g++)}_.push(b)}for(let P=0;P<i;P++)for(let b=0;b<r;b++){const x=_[b][P],D=_[b+1][P],F=_[b+1][P+1],N=_[b][P+1];(e>0||b!==0)&&(h.push(x,D,N),R+=3),(t>0||b!==r-1)&&(h.push(D,F,N),R+=3)}c.addGroup(f,R,0),f+=R}function E(y){const C=g,R=new Re,A=new L;let P=0;const b=y===!0?e:t,x=y===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*x,0),d.push(0,x,0),p.push(.5,.5),g++;const D=g;for(let F=0;F<=i;F++){const G=F/i*l+o,W=Math.cos(G),q=Math.sin(G);A.x=b*q,A.y=m*x,A.z=b*W,u.push(A.x,A.y,A.z),d.push(0,x,0),R.x=W*.5+.5,R.y=q*.5*x+.5,p.push(R.x,R.y),g++}for(let F=0;F<i;F++){const N=C+F,G=D+F;y===!0?h.push(G,G+1,N):h.push(G+1,G,N),P+=3}c.addGroup(f,P,y===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class on extends Mt{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new on(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Li extends Lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const E=new L,y=new L,C=new L;for(let R=0;R<t.length;R+=3)p(t[R+0],E),p(t[R+1],y),p(t[R+2],C),l(E,y,C,M)}function l(M,E,y,C){const R=C+1,A=[];for(let P=0;P<=R;P++){A[P]=[];const b=M.clone().lerp(y,P/R),x=E.clone().lerp(y,P/R),D=R-P;for(let F=0;F<=D;F++)F===0&&P===R?A[P][F]=b:A[P][F]=b.clone().lerp(x,F/D)}for(let P=0;P<R;P++)for(let b=0;b<2*(R-P)-1;b++){const x=Math.floor(b/2);b%2===0?(d(A[P][x+1]),d(A[P+1][x]),d(A[P][x])):(d(A[P][x+1]),d(A[P+1][x+1]),d(A[P+1][x]))}}function c(M){const E=new L;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(M),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){const M=new L;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];const y=m(M)/2/Math.PI+.5,C=f(M)/Math.PI+.5;a.push(y,1-C)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const E=a[M+0],y=a[M+2],C=a[M+4],R=Math.max(E,y,C),A=Math.min(E,y,C);R>.9&&A<.1&&(E<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function p(M,E){const y=M*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function g(){const M=new L,E=new L,y=new L,C=new L,R=new Re,A=new Re,P=new Re;for(let b=0,x=0;b<r.length;b+=9,x+=6){M.set(r[b+0],r[b+1],r[b+2]),E.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),R.set(a[x+0],a[x+1]),A.set(a[x+2],a[x+3]),P.set(a[x+4],a[x+5]),C.copy(M).add(E).add(y).divideScalar(3);const D=m(C);_(R,x+0,M,D),_(A,x+2,E,D),_(P,x+4,y,D)}}function _(M,E,y,C){C<0&&M.x===1&&(a[E]=M.x-1),y.x===0&&y.z===0&&(a[E]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Li(e.vertices,e.indices,e.radius,e.details)}}class Us extends Li{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Us(e.radius,e.detail)}}class Sa extends Li{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Sa(e.radius,e.detail)}}class Nt extends Li{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nt(e.radius,e.detail)}}class wt extends Lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const M=f*d-a;for(let E=0;E<c;E++){const y=E*u-r;g.push(y,-M,0),_.push(0,0,1),m.push(E/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const E=M+c*f,y=M+c*(f+1),C=M+1+c*(f+1),R=M+1+c*f;p.push(E,y,R),p.push(y,C,R)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jn extends Lt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,p=new L,g=new Re;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let f=0;f<n;f++){const M=f+m,E=M,y=M+n+1,C=M+n+2,R=M+1;o.push(E,y,R),o.push(y,C,R)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ns extends Lt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,d=new L,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const M=[],E=f/n;let y=0;f===0&&a===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){const R=C/t;u.x=-e*Math.cos(i+R*r)*Math.sin(a+E*o),u.y=e*Math.cos(a+E*o),u.z=e*Math.sin(i+R*r)*Math.sin(a+E*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(R+y,1-E),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){const E=h[f][M+1],y=h[f][M],C=h[f+1][M],R=h[f+1][M+1];(f!==0||a>0)&&p.push(E,y,R),(f!==n-1||l<Math.PI)&&p.push(y,C,R)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ea extends Li{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ea(e.radius,e.detail)}}class st extends Lt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new L,u=new L,d=new L;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,M=(i+1)*p+g;a.push(_,m,M),a.push(m,f,M)}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new st(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ch extends vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class rt extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hh extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uh extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const lo={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class dh{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const fh=new dh;class ba{constructor(e){this.manager=e!==void 0?e:fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ba.DEFAULT_MATERIAL_NAME="__DEFAULT";class ph extends ba{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=lo.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=qi("img");function l(){h(),lo.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class mh extends ba{constructor(e){super(e)}load(e,t,n,i){const r=new Tt,a=new ph(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Tl extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const ur=new ct,co=new L,ho=new L;class gh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ya,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;co.setFromMatrixPosition(e.matrixWorld),t.position.copy(co),ho.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ho),t.updateMatrixWorld(),ur.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ur),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ur)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const uo=new ct,zi=new L,dr=new L;class _h extends gh{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zi.setFromMatrixPosition(e.matrixWorld),n.position.copy(zi),dr.copy(n.position),dr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(dr),n.updateMatrixWorld(),i.makeTranslation(-zi.x,-zi.y,-zi.z),uo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uo)}}class pt extends Tl{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class wl extends yl{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Qn extends Tl{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class vh extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class xh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=fo();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function fo(){return performance.now()}const po=new ct;class Mh{constructor(e,t,n=0,i=1/0){this.ray=new xa(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return po.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(po),this}intersectObject(e,t=!0,n=[]){return oa(e,this,n,t),n.sort(mo),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)oa(e[i],this,n,t);return n.sort(mo),n}}function mo(s,e){return s.distance-e.distance}function oa(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)oa(r[a],e,t,!0)}}function go(s,e,t,n){const i=yh(n);switch(t){case al:return s*e;case ll:return s*e;case cl:return s*e*2;case hl:return s*e/i.components*i.byteLength;case ma:return s*e/i.components*i.byteLength;case ul:return s*e*2/i.components*i.byteLength;case ga:return s*e*2/i.components*i.byteLength;case ol:return s*e*3/i.components*i.byteLength;case nn:return s*e*4/i.components*i.byteLength;case _a:return s*e*4/i.components*i.byteLength;case bs:case Ts:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ws:case As:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fr:case Nr:return Math.max(s,16)*Math.max(e,8)/4;case Ir:case Ur:return Math.max(s,8)*Math.max(e,8)/2;case Or:case Br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case kr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hr:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Gr:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vr:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Wr:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Xr:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case qr:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Yr:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case $r:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Kr:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case jr:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zr:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Jr:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Qr:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Rs:case ea:case ta:return Math.ceil(s/4)*Math.ceil(e/4)*16;case dl:case na:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ia:case sa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yh(s){switch(s){case Sn:case il:return{byteLength:1,components:1};case Xi:case sl:case Mn:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case Zn:case da:case _n:return{byteLength:4,components:1};case rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ha}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ha);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Al(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Sh(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Eh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Th=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ah=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ch=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ph=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Dh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ih=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Nh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Oh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,qh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$h=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qh="gl_FragColor = linearToOutputTexel( gl_FragColor );",eu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,su=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ru=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,au=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ou=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,uu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,du=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,mu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_u=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Su=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Eu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Au=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ru=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Du=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ou=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ku=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xu=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$u=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ku=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ju=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ju=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ed=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,td=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,id=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ad=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,od=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ld=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ud=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,md=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_d=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,yd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ed=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Td=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ad=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ld=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Id=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fd=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ud=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Od=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hd=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gd=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qd=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$d=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ef=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:Eh,alphahash_pars_fragment:bh,alphamap_fragment:Th,alphamap_pars_fragment:wh,alphatest_fragment:Ah,alphatest_pars_fragment:Rh,aomap_fragment:Ch,aomap_pars_fragment:Ph,batching_pars_vertex:Lh,batching_vertex:Dh,begin_vertex:Ih,beginnormal_vertex:Fh,bsdfs:Uh,iridescence_fragment:Nh,bumpmap_pars_fragment:Oh,clipping_planes_fragment:Bh,clipping_planes_pars_fragment:kh,clipping_planes_pars_vertex:zh,clipping_planes_vertex:Hh,color_fragment:Gh,color_pars_fragment:Vh,color_pars_vertex:Wh,color_vertex:Xh,common:qh,cube_uv_reflection_fragment:Yh,defaultnormal_vertex:$h,displacementmap_pars_vertex:Kh,displacementmap_vertex:jh,emissivemap_fragment:Zh,emissivemap_pars_fragment:Jh,colorspace_fragment:Qh,colorspace_pars_fragment:eu,envmap_fragment:tu,envmap_common_pars_fragment:nu,envmap_pars_fragment:iu,envmap_pars_vertex:su,envmap_physical_pars_fragment:mu,envmap_vertex:ru,fog_vertex:au,fog_pars_vertex:ou,fog_fragment:lu,fog_pars_fragment:cu,gradientmap_pars_fragment:hu,lightmap_pars_fragment:uu,lights_lambert_fragment:du,lights_lambert_pars_fragment:fu,lights_pars_begin:pu,lights_toon_fragment:gu,lights_toon_pars_fragment:_u,lights_phong_fragment:vu,lights_phong_pars_fragment:xu,lights_physical_fragment:Mu,lights_physical_pars_fragment:yu,lights_fragment_begin:Su,lights_fragment_maps:Eu,lights_fragment_end:bu,logdepthbuf_fragment:Tu,logdepthbuf_pars_fragment:wu,logdepthbuf_pars_vertex:Au,logdepthbuf_vertex:Ru,map_fragment:Cu,map_pars_fragment:Pu,map_particle_fragment:Lu,map_particle_pars_fragment:Du,metalnessmap_fragment:Iu,metalnessmap_pars_fragment:Fu,morphinstance_vertex:Uu,morphcolor_vertex:Nu,morphnormal_vertex:Ou,morphtarget_pars_vertex:Bu,morphtarget_vertex:ku,normal_fragment_begin:zu,normal_fragment_maps:Hu,normal_pars_fragment:Gu,normal_pars_vertex:Vu,normal_vertex:Wu,normalmap_pars_fragment:Xu,clearcoat_normal_fragment_begin:qu,clearcoat_normal_fragment_maps:Yu,clearcoat_pars_fragment:$u,iridescence_pars_fragment:Ku,opaque_fragment:ju,packing:Zu,premultiplied_alpha_fragment:Ju,project_vertex:Qu,dithering_fragment:ed,dithering_pars_fragment:td,roughnessmap_fragment:nd,roughnessmap_pars_fragment:id,shadowmap_pars_fragment:sd,shadowmap_pars_vertex:rd,shadowmap_vertex:ad,shadowmask_pars_fragment:od,skinbase_vertex:ld,skinning_pars_vertex:cd,skinning_vertex:hd,skinnormal_vertex:ud,specularmap_fragment:dd,specularmap_pars_fragment:fd,tonemapping_fragment:pd,tonemapping_pars_fragment:md,transmission_fragment:gd,transmission_pars_fragment:_d,uv_pars_fragment:vd,uv_pars_vertex:xd,uv_vertex:Md,worldpos_vertex:yd,background_vert:Sd,background_frag:Ed,backgroundCube_vert:bd,backgroundCube_frag:Td,cube_vert:wd,cube_frag:Ad,depth_vert:Rd,depth_frag:Cd,distanceRGBA_vert:Pd,distanceRGBA_frag:Ld,equirect_vert:Dd,equirect_frag:Id,linedashed_vert:Fd,linedashed_frag:Ud,meshbasic_vert:Nd,meshbasic_frag:Od,meshlambert_vert:Bd,meshlambert_frag:kd,meshmatcap_vert:zd,meshmatcap_frag:Hd,meshnormal_vert:Gd,meshnormal_frag:Vd,meshphong_vert:Wd,meshphong_frag:Xd,meshphysical_vert:qd,meshphysical_frag:Yd,meshtoon_vert:$d,meshtoon_frag:Kd,points_vert:jd,points_frag:Zd,shadow_vert:Jd,shadow_frag:Qd,sprite_vert:ef,sprite_frag:tf},se={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},an={basic:{uniforms:It([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:It([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Se(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:It([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:It([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:It([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Se(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:It([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:It([se.points,se.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:It([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:It([se.common,se.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:It([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:It([se.sprite,se.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:It([se.common,se.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:It([se.lights,se.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};an.physical={uniforms:It([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const ys={r:0,b:0,g:0},Hn=new ln,nf=new ct;function sf(s,e,t,n,i,r,a){const o=new Se(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?t:e).get(y)),y}function _(E){let y=!1;const C=g(E);C===null?f(o,l):C&&C.isColor&&(f(C,1),y=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(E,y){const C=g(y);C&&(C.isCubeTexture||C.mapping===Is)?(h===void 0&&(h=new V(new Ue(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Ai(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Hn.copy(y.backgroundRotation),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nf.makeRotationFromEuler(Hn)),h.material.toneMapped=$e.getTransfer(C.colorSpace)!==et,(u!==C||d!==C.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,p=s.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new V(new wt(2,2),new vt({name:"BackgroundMaterial",uniforms:Ai(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=$e.getTransfer(C.colorSpace)!==et,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,p=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,y){E.getRGB(ys,Ml(s)),n.buffers.color.setClear(ys.r,ys.g,ys.b,y,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(o,l)},render:_,addToRenderList:m,dispose:M}}function rf(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(x,D,F,N,G){let W=!1;const q=u(N,F,D);r!==q&&(r=q,c(r.object)),W=p(x,N,F,G),W&&g(x,N,F,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(x,D,F,N),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,D,F){const N=F.wireframe===!0;let G=n[x.id];G===void 0&&(G={},n[x.id]=G);let W=G[D.id];W===void 0&&(W={},G[D.id]=W);let q=W[N];return q===void 0&&(q=d(l()),W[N]=q),q}function d(x){const D=[],F=[],N=[];for(let G=0;G<t;G++)D[G]=0,F[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:N,object:x,attributes:{},index:null}}function p(x,D,F,N){const G=r.attributes,W=D.attributes;let q=0;const j=F.getAttributes();for(const X in j)if(j[X].location>=0){const re=G[X];let fe=W[X];if(fe===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(fe=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(fe=x.instanceColor)),re===void 0||re.attribute!==fe||fe&&re.data!==fe.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function g(x,D,F,N){const G={},W=D.attributes;let q=0;const j=F.getAttributes();for(const X in j)if(j[X].location>=0){let re=W[X];re===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(re=x.instanceColor));const fe={};fe.attribute=re,re&&re.data&&(fe.data=re.data),G[X]=fe,q++}r.attributes=G,r.attributesNum=q,r.index=N}function _(){const x=r.newAttributes;for(let D=0,F=x.length;D<F;D++)x[D]=0}function m(x){f(x,0)}function f(x,D){const F=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;F[x]=1,N[x]===0&&(s.enableVertexAttribArray(x),N[x]=1),G[x]!==D&&(s.vertexAttribDivisor(x,D),G[x]=D)}function M(){const x=r.newAttributes,D=r.enabledAttributes;for(let F=0,N=D.length;F<N;F++)D[F]!==x[F]&&(s.disableVertexAttribArray(F),D[F]=0)}function E(x,D,F,N,G,W,q){q===!0?s.vertexAttribIPointer(x,D,F,G,W):s.vertexAttribPointer(x,D,F,N,G,W)}function y(x,D,F,N){_();const G=N.attributes,W=F.getAttributes(),q=D.defaultAttributeValues;for(const j in W){const X=W[j];if(X.location>=0){let ie=G[j];if(ie===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(ie=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(ie=x.instanceColor)),ie!==void 0){const re=ie.normalized,fe=ie.itemSize,Fe=e.get(ie);if(Fe===void 0)continue;const Xe=Fe.buffer,$=Fe.type,ne=Fe.bytesPerElement,de=$===s.INT||$===s.UNSIGNED_INT||ie.gpuType===da;if(ie.isInterleavedBufferAttribute){const ae=ie.data,Ee=ae.stride,je=ie.offset;if(ae.isInstancedInterleavedBuffer){for(let Pe=0;Pe<X.locationSize;Pe++)f(X.location+Pe,ae.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Pe=0;Pe<X.locationSize;Pe++)m(X.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,Xe);for(let Pe=0;Pe<X.locationSize;Pe++)E(X.location+Pe,fe/X.locationSize,$,re,Ee*ne,(je+fe/X.locationSize*Pe)*ne,de)}else{if(ie.isInstancedBufferAttribute){for(let ae=0;ae<X.locationSize;ae++)f(X.location+ae,ie.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ae=0;ae<X.locationSize;ae++)m(X.location+ae);s.bindBuffer(s.ARRAY_BUFFER,Xe);for(let ae=0;ae<X.locationSize;ae++)E(X.location+ae,fe/X.locationSize,$,re,fe*ne,fe/X.locationSize*ae*ne,de)}}else if(q!==void 0){const re=q[j];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(X.location,re);break;case 3:s.vertexAttrib3fv(X.location,re);break;case 4:s.vertexAttrib4fv(X.location,re);break;default:s.vertexAttrib1fv(X.location,re)}}}}M()}function C(){P();for(const x in n){const D=n[x];for(const F in D){const N=D[F];for(const G in N)h(N[G].object),delete N[G];delete D[F]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const D=n[x.id];for(const F in D){const N=D[F];for(const G in N)h(N[G].object),delete N[G];delete D[F]}delete n[x.id]}function A(x){for(const D in n){const F=n[D];if(F[x.id]===void 0)continue;const N=F[x.id];for(const G in N)h(N[G].object),delete N[G];delete F[x.id]}}function P(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function af(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function of(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==nn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Sn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_n&&!P)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:C,maxSamples:R}}function lf(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Xn,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,E=M*4;let y=f.clippingState||null;l.value=y,y=h(g,d,E,p);for(let C=0;C!==E;++C)y[C]=t[C];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,y=p;E!==_;++E,y+=4)a.copy(u[E]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function cf(s){let e=new WeakMap;function t(a,o){return o===Cr?a.mapping=Si:o===Pr&&(a.mapping=Ei),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Cr||o===Pr)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new th(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const _i=4,_o=[.125,.215,.35,.446,.526,.582],$n=20,fr=new wl,vo=new Se;let pr=null,mr=0,gr=0,_r=!1;const qn=(1+Math.sqrt(5))/2,mi=1/qn,xo=[new L(-qn,mi,0),new L(qn,mi,0),new L(-mi,0,qn),new L(mi,0,qn),new L(0,qn,-mi),new L(0,qn,mi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],hf=new L;class Mo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=hf}=r;pr=this._renderer.getRenderTarget(),mr=this._renderer.getActiveCubeFace(),gr=this._renderer.getActiveMipmapLevel(),_r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=So(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pr,mr,gr),this._renderer.xr.enabled=_r,e.scissorTest=!1,Ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Si||e.mapping===Ei?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pr=this._renderer.getRenderTarget(),mr=this._renderer.getActiveCubeFace(),gr=this._renderer.getActiveMipmapLevel(),_r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:Mn,format:nn,colorSpace:wi,depthBuffer:!1},i=yo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yo(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uf(r)),this._blurMaterial=df(r,e,t)}return i}_compileMaterial(e){const t=new V(this._lodPlanes[0],e);this._renderer.compile(t,fr)}_sceneToCubeUV(e,t,n,i,r){const l=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(vo),u.toneMapping=Dn,u.autoClear=!1;const g=new Me({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),_=new V(new Ue,g);let m=!1;const f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,m=!0):(g.color.copy(vo),m=!0);for(let M=0;M<6;M++){const E=M%3;E===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):E===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const y=this._cubeSize;Ss(i,E*y,M>2?y:0,y,y),u.setRenderTarget(i),m&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Si||e.mapping===Ei;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=So());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new V(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Ss(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,fr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xo[(i-r-1)%xo.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new V(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$n-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):$n;m>$n&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$n}`);const f=[];let M=0;for(let A=0;A<$n;++A){const P=A/_,b=Math.exp(-P*P/2);f.push(b),A===0?M+=b:A<m&&(M+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;const y=this._sizeLods[i],C=3*y*(i>E-_i?i-E+_i:0),R=4*(this._cubeSize-y);Ss(t,C,R,3*y,2*y),l.setRenderTarget(t),l.render(u,fr)}}function uf(s){const e=[],t=[],n=[];let i=s;const r=s-_i+1+_o.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-_i?l=_o[a-s+_i-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,M=new Float32Array(_*g*p),E=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let R=0;R<p;R++){const A=R%3*2/3-1,P=R>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];M.set(b,_*g*R),E.set(d,m*g*R);const x=[R,R,R,R,R,R];y.set(x,f*g*R)}const C=new Lt;C.setAttribute("position",new Kt(M,_)),C.setAttribute("uv",new Kt(E,m)),C.setAttribute("faceIndex",new Kt(y,f)),e.push(C),i>_i&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yo(s,e,t){const n=new rn(s,e,t);return n.texture.mapping=Is,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ss(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function df(s,e,t){const n=new Float32Array($n),i=new L(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function So(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Eo(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Ta(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ff(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Cr||l===Pr,h=l===Si||l===Ei;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Mo(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new Mo(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function pf(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Wn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mf(s,e,t,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],s.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const M=p.array;_=p.version;for(let E=0,y=M.length;E<y;E+=3){const C=M[E+0],R=M[E+1],A=M[E+2];d.push(C,R,R,A,A,C)}}else if(g!==void 0){const M=g.array;_=g.version;for(let E=0,y=M.length/3-1;E<y;E+=3){const C=E+0,R=E+1,A=E+2;d.push(C,R,R,A,A,C)}}else return;const m=new(ml(d)?xl:vl)(d,1);m.version=_;const f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function gf(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*_[M];t.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _f(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function vf(s,e,t){const n=new WeakMap,i=new tt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var p=x;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let C=o.attributes.position.count*y,R=1;C>e.maxTextureSize&&(R=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const A=new Float32Array(C*R*4*u),P=new gl(A,C,R,u);P.type=_n,P.needsUpdate=!0;const b=y*4;for(let D=0;D<u;D++){const F=f[D],N=M[D],G=E[D],W=C*R*4*D;for(let q=0;q<F.count;q++){const j=q*b;g===!0&&(i.fromBufferAttribute(F,q),A[W+j+0]=i.x,A[W+j+1]=i.y,A[W+j+2]=i.z,A[W+j+3]=0),_===!0&&(i.fromBufferAttribute(N,q),A[W+j+4]=i.x,A[W+j+5]=i.y,A[W+j+6]=i.z,A[W+j+7]=0),m===!0&&(i.fromBufferAttribute(G,q),A[W+j+8]=i.x,A[W+j+9]=i.y,A[W+j+10]=i.z,A[W+j+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:P,size:new Re(C,R)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function xf(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Rl=new Tt,bo=new bl(1,1),Cl=new gl,Pl=new kc,Ll=new Sl,To=[],wo=[],Ao=new Float32Array(16),Ro=new Float32Array(9),Co=new Float32Array(4);function Di(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=To[i];if(r===void 0&&(r=new Float32Array(i),To[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function yt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function St(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Os(s,e){let t=wo[e];t===void 0&&(t=new Int32Array(e),wo[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Mf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function yf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2fv(this.addr,e),St(t,e)}}function Sf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;s.uniform3fv(this.addr,e),St(t,e)}}function Ef(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4fv(this.addr,e),St(t,e)}}function bf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(yt(t,n))return;Co.set(n),s.uniformMatrix2fv(this.addr,!1,Co),St(t,n)}}function Tf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(yt(t,n))return;Ro.set(n),s.uniformMatrix3fv(this.addr,!1,Ro),St(t,n)}}function wf(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(yt(t,n))return;Ao.set(n),s.uniformMatrix4fv(this.addr,!1,Ao),St(t,n)}}function Af(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Rf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2iv(this.addr,e),St(t,e)}}function Cf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;s.uniform3iv(this.addr,e),St(t,e)}}function Pf(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4iv(this.addr,e),St(t,e)}}function Lf(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Df(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;s.uniform2uiv(this.addr,e),St(t,e)}}function If(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;s.uniform3uiv(this.addr,e),St(t,e)}}function Ff(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;s.uniform4uiv(this.addr,e),St(t,e)}}function Uf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bo.compareFunction=pl,r=bo):r=Rl,t.setTexture2D(e||r,i)}function Nf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Pl,i)}function Of(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ll,i)}function Bf(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Cl,i)}function kf(s){switch(s){case 5126:return Mf;case 35664:return yf;case 35665:return Sf;case 35666:return Ef;case 35674:return bf;case 35675:return Tf;case 35676:return wf;case 5124:case 35670:return Af;case 35667:case 35671:return Rf;case 35668:case 35672:return Cf;case 35669:case 35673:return Pf;case 5125:return Lf;case 36294:return Df;case 36295:return If;case 36296:return Ff;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return Nf;case 35680:case 36300:case 36308:case 36293:return Of;case 36289:case 36303:case 36311:case 36292:return Bf}}function zf(s,e){s.uniform1fv(this.addr,e)}function Hf(s,e){const t=Di(e,this.size,2);s.uniform2fv(this.addr,t)}function Gf(s,e){const t=Di(e,this.size,3);s.uniform3fv(this.addr,t)}function Vf(s,e){const t=Di(e,this.size,4);s.uniform4fv(this.addr,t)}function Wf(s,e){const t=Di(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Xf(s,e){const t=Di(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function qf(s,e){const t=Di(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Yf(s,e){s.uniform1iv(this.addr,e)}function $f(s,e){s.uniform2iv(this.addr,e)}function Kf(s,e){s.uniform3iv(this.addr,e)}function jf(s,e){s.uniform4iv(this.addr,e)}function Zf(s,e){s.uniform1uiv(this.addr,e)}function Jf(s,e){s.uniform2uiv(this.addr,e)}function Qf(s,e){s.uniform3uiv(this.addr,e)}function ep(s,e){s.uniform4uiv(this.addr,e)}function tp(s,e,t){const n=this.cache,i=e.length,r=Os(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Rl,r[a])}function np(s,e,t){const n=this.cache,i=e.length,r=Os(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Pl,r[a])}function ip(s,e,t){const n=this.cache,i=e.length,r=Os(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Ll,r[a])}function sp(s,e,t){const n=this.cache,i=e.length,r=Os(t,i);yt(n,r)||(s.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Cl,r[a])}function rp(s){switch(s){case 5126:return zf;case 35664:return Hf;case 35665:return Gf;case 35666:return Vf;case 35674:return Wf;case 35675:return Xf;case 35676:return qf;case 5124:case 35670:return Yf;case 35667:case 35671:return $f;case 35668:case 35672:return Kf;case 35669:case 35673:return jf;case 5125:return Zf;case 36294:return Jf;case 36295:return Qf;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return np;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return sp}}class ap{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kf(t.type)}}class op{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rp(t.type)}}class lp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const vr=/(\w+)(\])?(\[|\.)?/g;function Po(s,e){s.seq.push(e),s.map[e.id]=e}function cp(s,e,t){const n=s.name,i=n.length;for(vr.lastIndex=0;;){const r=vr.exec(n),a=vr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Po(t,c===void 0?new ap(o,s,e):new op(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new lp(o),Po(t,u)),t=u}}}class Cs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);cp(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Lo(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const hp=37297;let up=0;function dp(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Do=new Oe;function fp(s){$e._getMatrix(Do,$e.workingColorSpace,s);const e=`mat3( ${Do.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(s)){case Ps:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Io(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+dp(s.getShaderSource(e),a)}else return i}function pp(s,e){const t=fp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mp(s,e){let t;switch(e){case jo:t="Linear";break;case Zo:t="Reinhard";break;case Jo:t="Cineon";break;case ua:t="ACESFilmic";break;case el:t="AgX";break;case tl:t="Neutral";break;case Qo:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Es=new L;function gp(){$e.getLuminanceCoefficients(Es);const s=Es.x.toFixed(4),e=Es.y.toFixed(4),t=Es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _p(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gi).join(`
`)}function vp(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xp(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Gi(s){return s!==""}function Fo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uo(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mp=/^[ \t]*#include +<([\w\d./]+)>/gm;function la(s){return s.replace(Mp,Sp)}const yp=new Map;function Sp(s,e){let t=ke[e];if(t===void 0){const n=yp.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return la(t)}const Ep=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function No(s){return s.replace(Ep,bp)}function bp(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Oo(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Tp(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===$o?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Zl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===gn&&(e="SHADOWMAP_TYPE_VSM"),e}function wp(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Si:case Ei:e="ENVMAP_TYPE_CUBE";break;case Is:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ap(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ei:e="ENVMAP_MODE_REFRACTION";break}return e}function Rp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ko:e="ENVMAP_BLENDING_MULTIPLY";break;case gc:e="ENVMAP_BLENDING_MIX";break;case _c:e="ENVMAP_BLENDING_ADD";break}return e}function Cp(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pp(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Tp(t),c=wp(t),h=Ap(t),u=Rp(t),d=Cp(t),p=_p(t),g=vp(r),_=i.createProgram();let m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gi).join(`
`),f.length>0&&(f+=`
`)):(m=[Oo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gi).join(`
`),f=[Oo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Dn?mp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,pp("linearToOutputTexel",t.outputColorSpace),gp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gi).join(`
`)),a=la(a),a=Fo(a,t),a=Uo(a,t),o=la(o),o=Fo(o,t),o=Uo(o,t),a=No(a),o=No(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Ga?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ga?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=M+m+a,y=M+f+o,C=Lo(i,i.VERTEX_SHADER,E),R=Lo(i,i.FRAGMENT_SHADER,y);i.attachShader(_,C),i.attachShader(_,R),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(D){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(_).trim(),N=i.getShaderInfoLog(C).trim(),G=i.getShaderInfoLog(R).trim();let W=!0,q=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,C,R);else{const j=Io(i,C,"vertex"),X=Io(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+j+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||G==="")&&(q=!1);q&&(D.diagnostics={runnable:W,programLog:F,vertexShader:{log:N,prefix:m},fragmentShader:{log:G,prefix:f}})}i.deleteShader(C),i.deleteShader(R),P=new Cs(i,_),b=xp(i,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,hp)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=up++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=R,this}let Lp=0;class Dp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ip(e),t.set(e,n)),n}}class Ip{constructor(e){this.id=Lp++,this.code=e,this.usedTimes=0}}function Fp(s,e,t,n,i,r,a){const o=new Ma,l=new Dp,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,x,D,F,N){const G=F.fog,W=N.geometry,q=b.isMeshStandardMaterial?F.environment:null,j=(b.isMeshStandardMaterial?t:e).get(b.envMap||q),X=j&&j.mapping===Is?j.image.height:null,ie=g[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fe=re!==void 0?re.length:0;let Fe=0;W.morphAttributes.position!==void 0&&(Fe=1),W.morphAttributes.normal!==void 0&&(Fe=2),W.morphAttributes.color!==void 0&&(Fe=3);let Xe,$,ne,de;if(ie){const Qe=an[ie];Xe=Qe.vertexShader,$=Qe.fragmentShader}else Xe=b.vertexShader,$=b.fragmentShader,l.update(b),ne=l.getVertexShaderID(b),de=l.getFragmentShaderID(b);const ae=s.getRenderTarget(),Ee=s.state.buffers.depth.getReversed(),je=N.isInstancedMesh===!0,Pe=N.isBatchedMesh===!0,mt=!!b.map,ut=!!b.matcap,He=!!j,I=!!b.aoMap,Xt=!!b.lightMap,Ge=!!b.bumpMap,Ve=!!b.normalMap,be=!!b.displacementMap,at=!!b.emissiveMap,ye=!!b.metalnessMap,T=!!b.roughnessMap,v=b.anisotropy>0,k=b.clearcoat>0,Z=b.dispersion>0,Q=b.iridescence>0,K=b.sheen>0,xe=b.transmission>0,ce=v&&!!b.anisotropyMap,me=k&&!!b.clearcoatMap,qe=k&&!!b.clearcoatNormalMap,te=k&&!!b.clearcoatRoughnessMap,ge=Q&&!!b.iridescenceMap,Ce=Q&&!!b.iridescenceThicknessMap,Le=K&&!!b.sheenColorMap,_e=K&&!!b.sheenRoughnessMap,We=!!b.specularMap,Be=!!b.specularColorMap,it=!!b.specularIntensityMap,U=xe&&!!b.transmissionMap,oe=xe&&!!b.thicknessMap,Y=!!b.gradientMap,J=!!b.alphaMap,ue=b.alphaTest>0,he=!!b.alphaHash,Ne=!!b.extensions;let dt=Dn;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(dt=s.toneMapping);const At={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:Xe,fragmentShader:$,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Pe,batchingColor:Pe&&N._colorsTexture!==null,instancing:je,instancingColor:je&&N.instanceColor!==null,instancingMorph:je&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?s.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:wi,alphaToCoverage:!!b.alphaToCoverage,map:mt,matcap:ut,envMap:He,envMapMode:He&&j.mapping,envMapCubeUVHeight:X,aoMap:I,lightMap:Xt,bumpMap:Ge,normalMap:Ve,displacementMap:d&&be,emissiveMap:at,normalMapObjectSpace:Ve&&b.normalMapType===yc,normalMapTangentSpace:Ve&&b.normalMapType===fl,metalnessMap:ye,roughnessMap:T,anisotropy:v,anisotropyMap:ce,clearcoat:k,clearcoatMap:me,clearcoatNormalMap:qe,clearcoatRoughnessMap:te,dispersion:Z,iridescence:Q,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:K,sheenColorMap:Le,sheenRoughnessMap:_e,specularMap:We,specularColorMap:Be,specularIntensityMap:it,transmission:xe,transmissionMap:U,thicknessMap:oe,gradientMap:Y,opaque:b.transparent===!1&&b.blending===vi&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:ue,alphaHash:he,combine:b.combine,mapUv:mt&&_(b.map.channel),aoMapUv:I&&_(b.aoMap.channel),lightMapUv:Xt&&_(b.lightMap.channel),bumpMapUv:Ge&&_(b.bumpMap.channel),normalMapUv:Ve&&_(b.normalMap.channel),displacementMapUv:be&&_(b.displacementMap.channel),emissiveMapUv:at&&_(b.emissiveMap.channel),metalnessMapUv:ye&&_(b.metalnessMap.channel),roughnessMapUv:T&&_(b.roughnessMap.channel),anisotropyMapUv:ce&&_(b.anisotropyMap.channel),clearcoatMapUv:me&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:qe&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(b.sheenRoughnessMap.channel),specularMapUv:We&&_(b.specularMap.channel),specularColorMapUv:Be&&_(b.specularColorMap.channel),specularIntensityMapUv:it&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:oe&&_(b.thicknessMap.channel),alphaMapUv:J&&_(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ve||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(mt||J),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ee,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Fe,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:mt&&b.map.isVideoTexture===!0&&$e.getTransfer(b.map.colorSpace)===et,decodeVideoTextureEmissive:at&&b.emissiveMap.isVideoTexture===!0&&$e.getTransfer(b.emissiveMap.colorSpace)===et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xt,flipSided:b.side===zt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ne&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&b.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function f(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)x.push(D),x.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(M(x,b),E(x,b),x.push(s.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function M(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function E(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const x=g[b.type];let D;if(x){const F=an[x];D=Yi.clone(F.uniforms)}else D=b.uniforms;return D}function C(b,x){let D;for(let F=0,N=h.length;F<N;F++){const G=h[F];if(G.cacheKey===x){D=G,++D.usedTimes;break}}return D===void 0&&(D=new Pp(s,x,b,r),h.push(D)),D}function R(b){if(--b.usedTimes===0){const x=h.indexOf(b);h[x]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:C,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:P}}function Up(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Np(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Bo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ko(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,p,g,_,m){let f=s[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),e++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function l(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Np),n.length>1&&n.sort(d||Bo),i.length>1&&i.sort(d||Bo)}function h(){for(let u=e,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Op(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new ko,s.set(n,[a])):i>=r.length?(a=new ko,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Bp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Se};break;case"SpotLight":t={position:new L,direction:new L,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function kp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let zp=0;function Hp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Gp(s){const e=new Bp,t=kp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new ct,a=new ct;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,M=0,E=0,y=0,C=0,R=0,A=0;c.sort(Hp);for(let b=0,x=c.length;b<x;b++){const D=c[b],F=D.color,N=D.intensity,G=D.distance,W=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*N,u+=F.g*N,d+=F.b*N;else if(D.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(D.sh.coefficients[q],N);A++}else if(D.isDirectionalLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,X=t.get(D);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=D.shadow.matrix,M++}n.directional[p]=q,p++}else if(D.isSpotLight){const q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(F).multiplyScalar(N),q.distance=G,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,n.spot[_]=q;const j=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,j.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=j.matrix,D.castShadow){const X=t.get(D);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=W,y++}_++}else if(D.isRectAreaLight){const q=e.get(D);q.color.copy(F).multiplyScalar(N),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=q,m++}else if(D.isPointLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const j=D.shadow,X=t.get(D);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=D.shadow.matrix,E++}n.point[g]=q,g++}else if(D.isHemisphereLight){const q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(N),q.groundColor.copy(D.groundColor).multiplyScalar(N),n.hemi[f]=q,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==M||P.numPointShadows!==E||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=M,P.numPointShadows=E,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=A,n.version=zp++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const E=c[f];if(E.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(E.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function zo(s){const e=new Gp(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Vp(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new zo(s),e.set(i,[o])):r>=a.length?(o=new zo(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Wp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qp(s,e,t){let n=new ya;const i=new Re,r=new Re,a=new tt,o=new hh({depthPacking:Mc}),l=new uh,c={},h=t.maxTextureSize,u={[In]:zt,[zt]:In,[xt]:xt},d=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Wp,fragmentShader:Xp}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new V(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let f=this.type;this.render=function(R,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const b=s.getRenderTarget(),x=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(xn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=f!==gn&&this.type===gn,G=f===gn&&this.type!==gn;for(let W=0,q=R.length;W<q;W++){const j=R[W],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const ie=X.getFrameExtents();if(i.multiply(ie),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ie.x),i.x=r.x*ie.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ie.y),i.y=r.y*ie.y,X.mapSize.y=r.y)),X.map===null||N===!0||G===!0){const fe=this.type!==gn?{minFilter:sn,magFilter:sn}:{};X.map!==null&&X.map.dispose(),X.map=new rn(i.x,i.y,fe),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const re=X.getViewportCount();for(let fe=0;fe<re;fe++){const Fe=X.getViewport(fe);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),F.viewport(a),X.updateMatrices(j,fe),n=X.getFrustum(),y(A,P,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===gn&&M(X,P),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(b,x,D)};function M(R,A){const P=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new rn(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(A,null,P,d,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(A,null,P,p,_,null)}function E(R,A,P,b){let x=null;const D=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)x=D;else if(x=P.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const F=x.uuid,N=A.uuid;let G=c[F];G===void 0&&(G={},c[F]=G);let W=G[N];W===void 0&&(W=x.clone(),G[N]=W,A.addEventListener("dispose",C)),x=W}if(x.visible=A.visible,x.wireframe=A.wireframe,b===gn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=s.properties.get(x);F.light=P}return x}function y(R,A,P,b,x){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===gn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const N=e.update(R),G=R.material;if(Array.isArray(G)){const W=N.groups;for(let q=0,j=W.length;q<j;q++){const X=W[q],ie=G[X.materialIndex];if(ie&&ie.visible){const re=E(R,ie,b,x);R.onBeforeShadow(s,R,A,P,N,re,X),s.renderBufferDirect(P,null,N,re,R,X),R.onAfterShadow(s,R,A,P,N,re,X)}}}else if(G.visible){const W=E(R,G,b,x);R.onBeforeShadow(s,R,A,P,N,W,null),s.renderBufferDirect(P,null,N,W,R,null),R.onAfterShadow(s,R,A,P,N,W,null)}}const F=R.children;for(let N=0,G=F.length;N<G;N++)y(F[N],A,P,b,x)}function C(R){R.target.removeEventListener("dispose",C);for(const P in c){const b=c[P],x=R.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}const Yp={[Sr]:Er,[br]:Ar,[Tr]:Rr,[yi]:wr,[Er]:Sr,[Ar]:br,[Rr]:Tr,[wr]:yi};function $p(s,e){function t(){let U=!1;const oe=new tt;let Y=null;const J=new tt(0,0,0,0);return{setMask:function(ue){Y!==ue&&!U&&(s.colorMask(ue,ue,ue,ue),Y=ue)},setLocked:function(ue){U=ue},setClear:function(ue,he,Ne,dt,At){At===!0&&(ue*=dt,he*=dt,Ne*=dt),oe.set(ue,he,Ne,dt),J.equals(oe)===!1&&(s.clearColor(ue,he,Ne,dt),J.copy(oe))},reset:function(){U=!1,Y=null,J.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,Y=null,J=null,ue=null;return{setReversed:function(he){if(oe!==he){const Ne=e.get("EXT_clip_control");oe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);const dt=ue;ue=null,this.setClear(dt)}oe=he},getReversed:function(){return oe},setTest:function(he){he?ae(s.DEPTH_TEST):Ee(s.DEPTH_TEST)},setMask:function(he){Y!==he&&!U&&(s.depthMask(he),Y=he)},setFunc:function(he){if(oe&&(he=Yp[he]),J!==he){switch(he){case Sr:s.depthFunc(s.NEVER);break;case Er:s.depthFunc(s.ALWAYS);break;case br:s.depthFunc(s.LESS);break;case yi:s.depthFunc(s.LEQUAL);break;case Tr:s.depthFunc(s.EQUAL);break;case wr:s.depthFunc(s.GEQUAL);break;case Ar:s.depthFunc(s.GREATER);break;case Rr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=he}},setLocked:function(he){U=he},setClear:function(he){ue!==he&&(oe&&(he=1-he),s.clearDepth(he),ue=he)},reset:function(){U=!1,Y=null,J=null,ue=null,oe=!1}}}function i(){let U=!1,oe=null,Y=null,J=null,ue=null,he=null,Ne=null,dt=null,At=null;return{setTest:function(Qe){U||(Qe?ae(s.STENCIL_TEST):Ee(s.STENCIL_TEST))},setMask:function(Qe){oe!==Qe&&!U&&(s.stencilMask(Qe),oe=Qe)},setFunc:function(Qe,jt,hn){(Y!==Qe||J!==jt||ue!==hn)&&(s.stencilFunc(Qe,jt,hn),Y=Qe,J=jt,ue=hn)},setOp:function(Qe,jt,hn){(he!==Qe||Ne!==jt||dt!==hn)&&(s.stencilOp(Qe,jt,hn),he=Qe,Ne=jt,dt=hn)},setLocked:function(Qe){U=Qe},setClear:function(Qe){At!==Qe&&(s.clearStencil(Qe),At=Qe)},reset:function(){U=!1,oe=null,Y=null,J=null,ue=null,he=null,Ne=null,dt=null,At=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,E=null,y=null,C=null,R=null,A=new Se(0,0,0),P=0,b=!1,x=null,D=null,F=null,N=null,G=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,j=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=j>=2);let ie=null,re={};const fe=s.getParameter(s.SCISSOR_BOX),Fe=s.getParameter(s.VIEWPORT),Xe=new tt().fromArray(fe),$=new tt().fromArray(Fe);function ne(U,oe,Y,J){const ue=new Uint8Array(4),he=s.createTexture();s.bindTexture(U,he),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<Y;Ne++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ue):s.texImage2D(oe+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ue);return he}const de={};de[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),de[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),de[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(s.DEPTH_TEST),a.setFunc(yi),Ge(!1),Ve(Oa),ae(s.CULL_FACE),I(xn);function ae(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Ee(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function je(U,oe){return u[U]!==oe?(s.bindFramebuffer(U,oe),u[U]=oe,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=oe),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function Pe(U,oe){let Y=p,J=!1;if(U){Y=d.get(oe),Y===void 0&&(Y=[],d.set(oe,Y));const ue=U.textures;if(Y.length!==ue.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Ne=ue.length;he<Ne;he++)Y[he]=s.COLOR_ATTACHMENT0+he;Y.length=ue.length,J=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,J=!0);J&&s.drawBuffers(Y)}function mt(U){return g!==U?(s.useProgram(U),g=U,!0):!1}const ut={[Yn]:s.FUNC_ADD,[Ql]:s.FUNC_SUBTRACT,[ec]:s.FUNC_REVERSE_SUBTRACT};ut[tc]=s.MIN,ut[nc]=s.MAX;const He={[ic]:s.ZERO,[sc]:s.ONE,[rc]:s.SRC_COLOR,[Mr]:s.SRC_ALPHA,[uc]:s.SRC_ALPHA_SATURATE,[cc]:s.DST_COLOR,[oc]:s.DST_ALPHA,[ac]:s.ONE_MINUS_SRC_COLOR,[yr]:s.ONE_MINUS_SRC_ALPHA,[hc]:s.ONE_MINUS_DST_COLOR,[lc]:s.ONE_MINUS_DST_ALPHA,[dc]:s.CONSTANT_COLOR,[fc]:s.ONE_MINUS_CONSTANT_COLOR,[pc]:s.CONSTANT_ALPHA,[mc]:s.ONE_MINUS_CONSTANT_ALPHA};function I(U,oe,Y,J,ue,he,Ne,dt,At,Qe){if(U===xn){_===!0&&(Ee(s.BLEND),_=!1);return}if(_===!1&&(ae(s.BLEND),_=!0),U!==Jl){if(U!==m||Qe!==b){if((f!==Yn||y!==Yn)&&(s.blendEquation(s.FUNC_ADD),f=Yn,y=Yn),Qe)switch(U){case vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fn:s.blendFunc(s.ONE,s.ONE);break;case Ba:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ka:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ba:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ka:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,E=null,C=null,R=null,A.set(0,0,0),P=0,m=U,b=Qe}return}ue=ue||oe,he=he||Y,Ne=Ne||J,(oe!==f||ue!==y)&&(s.blendEquationSeparate(ut[oe],ut[ue]),f=oe,y=ue),(Y!==M||J!==E||he!==C||Ne!==R)&&(s.blendFuncSeparate(He[Y],He[J],He[he],He[Ne]),M=Y,E=J,C=he,R=Ne),(dt.equals(A)===!1||At!==P)&&(s.blendColor(dt.r,dt.g,dt.b,At),A.copy(dt),P=At),m=U,b=!1}function Xt(U,oe){U.side===xt?Ee(s.CULL_FACE):ae(s.CULL_FACE);let Y=U.side===zt;oe&&(Y=!Y),Ge(Y),U.blending===vi&&U.transparent===!1?I(xn):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),at(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):Ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(U){x!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),x=U)}function Ve(U){U!==Kl?(ae(s.CULL_FACE),U!==D&&(U===Oa?s.cullFace(s.BACK):U===jl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ee(s.CULL_FACE),D=U}function be(U){U!==F&&(q&&s.lineWidth(U),F=U)}function at(U,oe,Y){U?(ae(s.POLYGON_OFFSET_FILL),(N!==oe||G!==Y)&&(s.polygonOffset(oe,Y),N=oe,G=Y)):Ee(s.POLYGON_OFFSET_FILL)}function ye(U){U?ae(s.SCISSOR_TEST):Ee(s.SCISSOR_TEST)}function T(U){U===void 0&&(U=s.TEXTURE0+W-1),ie!==U&&(s.activeTexture(U),ie=U)}function v(U,oe,Y){Y===void 0&&(ie===null?Y=s.TEXTURE0+W-1:Y=ie);let J=re[Y];J===void 0&&(J={type:void 0,texture:void 0},re[Y]=J),(J.type!==U||J.texture!==oe)&&(ie!==Y&&(s.activeTexture(Y),ie=Y),s.bindTexture(U,oe||de[U]),J.type=U,J.texture=oe)}function k(){const U=re[ie];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(U){Xe.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Xe.copy(U))}function _e(U){$.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function We(U,oe){let Y=c.get(oe);Y===void 0&&(Y=new WeakMap,c.set(oe,Y));let J=Y.get(U);J===void 0&&(J=s.getUniformBlockIndex(oe,U.name),Y.set(U,J))}function Be(U,oe){const J=c.get(oe).get(U);l.get(oe)!==J&&(s.uniformBlockBinding(oe,J,U.__bindingPointIndex),l.set(oe,J))}function it(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ie=null,re={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,E=null,y=null,C=null,R=null,A=new Se(0,0,0),P=0,b=!1,x=null,D=null,F=null,N=null,G=null,Xe.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Ee,bindFramebuffer:je,drawBuffers:Pe,useProgram:mt,setBlending:I,setMaterial:Xt,setFlipSided:Ge,setCullFace:Ve,setLineWidth:be,setPolygonOffset:at,setScissorTest:ye,activeTexture:T,bindTexture:v,unbindTexture:k,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:ge,texImage3D:Ce,updateUBOMapping:We,uniformBlockBinding:Be,texStorage2D:qe,texStorage3D:te,texSubImage2D:K,texSubImage3D:xe,compressedTexSubImage2D:ce,compressedTexSubImage3D:me,scissor:Le,viewport:_e,reset:it}}function Kp(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):qi("canvas")}function _(T,v,k){let Z=1;const Q=ye(T);if((Q.width>k||Q.height>k)&&(Z=k/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const K=Math.floor(Z*Q.width),xe=Math.floor(Z*Q.height);u===void 0&&(u=g(K,xe));const ce=v?g(K,xe):u;return ce.width=K,ce.height=xe,ce.getContext("2d").drawImage(T,0,0,K,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+xe+")."),ce}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){s.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(T,v,k,Z,Q=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=v;if(v===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8)),v===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),v===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8)),v===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),v===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),v===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),v===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),v===s.RGBA){const xe=Q?Ps:$e.getTransfer(Z);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=xe===et?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(T,v){let k;return T?v===null||v===Zn||v===bi?k=s.DEPTH24_STENCIL8:v===_n?k=s.DEPTH32F_STENCIL8:v===Xi&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Zn||v===bi?k=s.DEPTH_COMPONENT24:v===_n?k=s.DEPTH_COMPONENT32F:v===Xi&&(k=s.DEPTH_COMPONENT16),k}function C(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==sn&&T.minFilter!==kt?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function R(T){const v=T.target;v.removeEventListener("dispose",R),P(v),v.isVideoTexture&&h.delete(v)}function A(T){const v=T.target;v.removeEventListener("dispose",A),x(v)}function P(T){const v=n.get(T);if(v.__webglInit===void 0)return;const k=T.source,Z=d.get(k);if(Z){const Q=Z[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(T),Object.keys(Z).length===0&&d.delete(k)}n.remove(T)}function b(T){const v=n.get(T);s.deleteTexture(v.__webglTexture);const k=T.source,Z=d.get(k);delete Z[v.__cacheKey],a.memory.textures--}function x(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let Q=0;Q<v.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(v.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)s.deleteFramebuffer(v.__webglFramebuffer[Z]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const k=T.textures;for(let Z=0,Q=k.length;Z<Q;Z++){const K=n.get(k[Z]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(T)}let D=0;function F(){D=0}function N(){const T=D;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),D+=1,T}function G(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function W(T,v){const k=n.get(T);if(T.isVideoTexture&&be(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){const Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,T,v);return}}t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+v)}function q(T,v){const k=n.get(T);if(T.version>0&&k.__version!==T.version){$(k,T,v);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+v)}function j(T,v){const k=n.get(T);if(T.version>0&&k.__version!==T.version){$(k,T,v);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+v)}function X(T,v){const k=n.get(T);if(T.version>0&&k.__version!==T.version){ne(k,T,v);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+v)}const ie={[Lr]:s.REPEAT,[Kn]:s.CLAMP_TO_EDGE,[Dr]:s.MIRRORED_REPEAT},re={[sn]:s.NEAREST,[vc]:s.NEAREST_MIPMAP_NEAREST,[ts]:s.NEAREST_MIPMAP_LINEAR,[kt]:s.LINEAR,[Hs]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},fe={[Sc]:s.NEVER,[Rc]:s.ALWAYS,[Ec]:s.LESS,[pl]:s.LEQUAL,[bc]:s.EQUAL,[Ac]:s.GEQUAL,[Tc]:s.GREATER,[wc]:s.NOTEQUAL};function Fe(T,v){if(v.type===_n&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===kt||v.magFilter===Hs||v.magFilter===ts||v.magFilter===jn||v.minFilter===kt||v.minFilter===Hs||v.minFilter===ts||v.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,ie[v.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ie[v.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ie[v.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,re[v.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,re[v.minFilter]),v.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===sn||v.minFilter!==ts&&v.minFilter!==jn||v.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Xe(T,v){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",R));const Z=v.source;let Q=d.get(Z);Q===void 0&&(Q={},d.set(Z,Q));const K=G(v);if(K!==T.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[K].usedTimes++;const xe=Q[T.__cacheKey];xe!==void 0&&(Q[T.__cacheKey].usedTimes--,xe.usedTimes===0&&b(v)),T.__cacheKey=K,T.__webglTexture=Q[K].texture}return k}function $(T,v,k){let Z=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Z=s.TEXTURE_3D);const Q=Xe(T,v),K=v.source;t.bindTexture(Z,T.__webglTexture,s.TEXTURE0+k);const xe=n.get(K);if(K.version!==xe.__version||Q===!0){t.activeTexture(s.TEXTURE0+k);const ce=$e.getPrimaries($e.workingColorSpace),me=v.colorSpace===Ln?null:$e.getPrimaries(v.colorSpace),qe=v.colorSpace===Ln||ce===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let te=_(v.image,!1,i.maxTextureSize);te=at(v,te);const ge=r.convert(v.format,v.colorSpace),Ce=r.convert(v.type);let Le=E(v.internalFormat,ge,Ce,v.colorSpace,v.isVideoTexture);Fe(Z,v);let _e;const We=v.mipmaps,Be=v.isVideoTexture!==!0,it=xe.__version===void 0||Q===!0,U=K.dataReady,oe=C(v,te);if(v.isDepthTexture)Le=y(v.format===Ti,v.type),it&&(Be?t.texStorage2D(s.TEXTURE_2D,1,Le,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,Le,te.width,te.height,0,ge,Ce,null));else if(v.isDataTexture)if(We.length>0){Be&&it&&t.texStorage2D(s.TEXTURE_2D,oe,Le,We[0].width,We[0].height);for(let Y=0,J=We.length;Y<J;Y++)_e=We[Y],Be?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,_e.width,_e.height,ge,Ce,_e.data):t.texImage2D(s.TEXTURE_2D,Y,Le,_e.width,_e.height,0,ge,Ce,_e.data);v.generateMipmaps=!1}else Be?(it&&t.texStorage2D(s.TEXTURE_2D,oe,Le,te.width,te.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,te.width,te.height,ge,Ce,te.data)):t.texImage2D(s.TEXTURE_2D,0,Le,te.width,te.height,0,ge,Ce,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Be&&it&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Le,We[0].width,We[0].height,te.depth);for(let Y=0,J=We.length;Y<J;Y++)if(_e=We[Y],v.format!==nn)if(ge!==null)if(Be){if(U)if(v.layerUpdates.size>0){const ue=go(_e.width,_e.height,v.format,v.type);for(const he of v.layerUpdates){const Ne=_e.data.subarray(he*ue/_e.data.BYTES_PER_ELEMENT,(he+1)*ue/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,he,_e.width,_e.height,1,ge,Ne)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,_e.width,_e.height,te.depth,ge,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,Le,_e.width,_e.height,te.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,_e.width,_e.height,te.depth,ge,Ce,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Y,Le,_e.width,_e.height,te.depth,0,ge,Ce,_e.data)}else{Be&&it&&t.texStorage2D(s.TEXTURE_2D,oe,Le,We[0].width,We[0].height);for(let Y=0,J=We.length;Y<J;Y++)_e=We[Y],v.format!==nn?ge!==null?Be?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,_e.width,_e.height,ge,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,Y,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,_e.width,_e.height,ge,Ce,_e.data):t.texImage2D(s.TEXTURE_2D,Y,Le,_e.width,_e.height,0,ge,Ce,_e.data)}else if(v.isDataArrayTexture)if(Be){if(it&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Le,te.width,te.height,te.depth),U)if(v.layerUpdates.size>0){const Y=go(te.width,te.height,v.format,v.type);for(const J of v.layerUpdates){const ue=te.data.subarray(J*Y/te.data.BYTES_PER_ELEMENT,(J+1)*Y/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,ge,Ce,ue)}v.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,Ce,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Le,te.width,te.height,te.depth,0,ge,Ce,te.data);else if(v.isData3DTexture)Be?(it&&t.texStorage3D(s.TEXTURE_3D,oe,Le,te.width,te.height,te.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,Ce,te.data)):t.texImage3D(s.TEXTURE_3D,0,Le,te.width,te.height,te.depth,0,ge,Ce,te.data);else if(v.isFramebufferTexture){if(it)if(Be)t.texStorage2D(s.TEXTURE_2D,oe,Le,te.width,te.height);else{let Y=te.width,J=te.height;for(let ue=0;ue<oe;ue++)t.texImage2D(s.TEXTURE_2D,ue,Le,Y,J,0,ge,Ce,null),Y>>=1,J>>=1}}else if(We.length>0){if(Be&&it){const Y=ye(We[0]);t.texStorage2D(s.TEXTURE_2D,oe,Le,Y.width,Y.height)}for(let Y=0,J=We.length;Y<J;Y++)_e=We[Y],Be?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,ge,Ce,_e):t.texImage2D(s.TEXTURE_2D,Y,Le,ge,Ce,_e);v.generateMipmaps=!1}else if(Be){if(it){const Y=ye(te);t.texStorage2D(s.TEXTURE_2D,oe,Le,Y.width,Y.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,Ce,te)}else t.texImage2D(s.TEXTURE_2D,0,Le,ge,Ce,te);m(v)&&f(Z),xe.__version=K.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ne(T,v,k){if(v.image.length!==6)return;const Z=Xe(T,v),Q=v.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+k);const K=n.get(Q);if(Q.version!==K.__version||Z===!0){t.activeTexture(s.TEXTURE0+k);const xe=$e.getPrimaries($e.workingColorSpace),ce=v.colorSpace===Ln?null:$e.getPrimaries(v.colorSpace),me=v.colorSpace===Ln||xe===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const qe=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!qe&&!te?ge[J]=_(v.image[J],!0,i.maxCubemapSize):ge[J]=te?v.image[J].image:v.image[J],ge[J]=at(v,ge[J]);const Ce=ge[0],Le=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),We=E(v.internalFormat,Le,_e,v.colorSpace),Be=v.isVideoTexture!==!0,it=K.__version===void 0||Z===!0,U=Q.dataReady;let oe=C(v,Ce);Fe(s.TEXTURE_CUBE_MAP,v);let Y;if(qe){Be&&it&&t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,We,Ce.width,Ce.height);for(let J=0;J<6;J++){Y=ge[J].mipmaps;for(let ue=0;ue<Y.length;ue++){const he=Y[ue];v.format!==nn?Le!==null?Be?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,0,0,he.width,he.height,Le,he.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,We,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,0,0,he.width,he.height,Le,_e,he.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue,We,he.width,he.height,0,Le,_e,he.data)}}}else{if(Y=v.mipmaps,Be&&it){Y.length>0&&oe++;const J=ye(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,We,J.width,J.height)}for(let J=0;J<6;J++)if(te){Be?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,Le,_e,ge[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,We,ge[J].width,ge[J].height,0,Le,_e,ge[J].data);for(let ue=0;ue<Y.length;ue++){const Ne=Y[ue].image[J].image;Be?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,0,0,Ne.width,Ne.height,Le,_e,Ne.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,We,Ne.width,Ne.height,0,Le,_e,Ne.data)}}else{Be?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Le,_e,ge[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,We,Le,_e,ge[J]);for(let ue=0;ue<Y.length;ue++){const he=Y[ue];Be?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,0,0,Le,_e,he.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ue+1,We,Le,_e,he.image[J])}}}m(v)&&f(s.TEXTURE_CUBE_MAP),K.__version=Q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function de(T,v,k,Z,Q,K){const xe=r.convert(k.format,k.colorSpace),ce=r.convert(k.type),me=E(k.internalFormat,xe,ce,k.colorSpace),qe=n.get(v),te=n.get(k);if(te.__renderTarget=v,!qe.__hasExternalTextures){const ge=Math.max(1,v.width>>K),Ce=Math.max(1,v.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,me,ge,Ce,v.depth,0,xe,ce,null):t.texImage2D(Q,K,me,ge,Ce,0,xe,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),Ve(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,te.__webglTexture,0,Ge(v)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,te.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(T,v,k){if(s.bindRenderbuffer(s.RENDERBUFFER,T),v.depthBuffer){const Z=v.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,K=y(v.stencilBuffer,Q),xe=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=Ge(v);Ve(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,K,v.width,v.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,K,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,K,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,T)}else{const Z=v.textures;for(let Q=0;Q<Z.length;Q++){const K=Z[Q],xe=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),me=E(K.internalFormat,xe,ce,K.colorSpace),qe=Ge(v);k&&Ve(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,me,v.width,v.height):Ve(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe,me,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,me,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(v.depthTexture);Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);const Q=Z.__webglTexture,K=Ge(v);if(v.depthTexture.format===xi)Ve(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(v.depthTexture.format===Ti)Ve(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function je(T){const v=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const Z=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Z){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Z}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ee(v.__webglFramebuffer,T)}else if(k){v.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[Z]),v.__webglDepthbuffer[Z]===void 0)v.__webglDepthbuffer[Z]=s.createRenderbuffer(),ae(v.__webglDepthbuffer[Z],T,!1);else{const Q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,K)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),ae(v.__webglDepthbuffer,T,!1);else{const Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(T,v,k){const Z=n.get(T);v!==void 0&&de(Z.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&je(T)}function mt(T){const v=T.texture,k=n.get(T),Z=n.get(v);T.addEventListener("dispose",A);const Q=T.textures,K=T.isWebGLCubeRenderTarget===!0,xe=Q.length>1;if(xe||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=v.version,a.memory.textures++),K){k.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[ce]=[];for(let me=0;me<v.mipmaps.length;me++)k.__webglFramebuffer[ce][me]=s.createFramebuffer()}else k.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let ce=0;ce<v.mipmaps.length;ce++)k.__webglFramebuffer[ce]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(xe)for(let ce=0,me=Q.length;ce<me;ce++){const qe=n.get(Q[ce]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&Ve(T)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const me=Q[ce];k.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[ce]);const qe=r.convert(me.format,me.colorSpace),te=r.convert(me.type),ge=E(me.internalFormat,qe,te,me.colorSpace,T.isXRRenderTarget===!0),Ce=Ge(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,ge,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,k.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ae(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,v);for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0)for(let me=0;me<v.mipmaps.length;me++)de(k.__webglFramebuffer[ce][me],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,me);else de(k.__webglFramebuffer[ce],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(v)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ce=0,me=Q.length;ce<me;ce++){const qe=Q[ce],te=n.get(qe);t.bindTexture(s.TEXTURE_2D,te.__webglTexture),Fe(s.TEXTURE_2D,qe),de(k.__webglFramebuffer,T,qe,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),m(qe)&&f(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Z.__webglTexture),Fe(ce,v),v.mipmaps&&v.mipmaps.length>0)for(let me=0;me<v.mipmaps.length;me++)de(k.__webglFramebuffer[me],T,v,s.COLOR_ATTACHMENT0,ce,me);else de(k.__webglFramebuffer,T,v,s.COLOR_ATTACHMENT0,ce,0);m(v)&&f(ce),t.unbindTexture()}T.depthBuffer&&je(T)}function ut(T){const v=T.textures;for(let k=0,Z=v.length;k<Z;k++){const Q=v[k];if(m(Q)){const K=M(T),xe=n.get(Q).__webglTexture;t.bindTexture(K,xe),f(K),t.unbindTexture()}}}const He=[],I=[];function Xt(T){if(T.samples>0){if(Ve(T)===!1){const v=T.textures,k=T.width,Z=T.height;let Q=s.COLOR_BUFFER_BIT;const K=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=n.get(T),ce=v.length>1;if(ce)for(let me=0;me<v.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<v.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const qe=n.get(v[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,k,Z,0,0,k,Z,Q,s.NEAREST),l===!0&&(He.length=0,I.length=0,He.push(s.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.resolveDepthBuffer===!1&&(He.push(K),I.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let me=0;me<v.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const qe=n.get(v[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const v=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function Ge(T){return Math.min(i.maxSamples,T.samples)}function Ve(T){const v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function be(T){const v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function at(T,v){const k=T.colorSpace,Z=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==wi&&k!==Ln&&($e.getTransfer(k)===et?(Z!==nn||Q!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function ye(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=Pe,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ve}function jp(s,e){function t(n,i=Ln){let r;const a=$e.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===fa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===pa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===il)return s.BYTE;if(n===sl)return s.SHORT;if(n===Xi)return s.UNSIGNED_SHORT;if(n===da)return s.INT;if(n===Zn)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===Mn)return s.HALF_FLOAT;if(n===al)return s.ALPHA;if(n===ol)return s.RGB;if(n===nn)return s.RGBA;if(n===ll)return s.LUMINANCE;if(n===cl)return s.LUMINANCE_ALPHA;if(n===xi)return s.DEPTH_COMPONENT;if(n===Ti)return s.DEPTH_STENCIL;if(n===hl)return s.RED;if(n===ma)return s.RED_INTEGER;if(n===ul)return s.RG;if(n===ga)return s.RG_INTEGER;if(n===_a)return s.RGBA_INTEGER;if(n===bs||n===Ts||n===ws||n===As)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===As)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ir||n===Fr||n===Ur||n===Nr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ur)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Or||n===Br||n===kr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Or||n===Br)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zr||n===Hr||n===Gr||n===Vr||n===Wr||n===Xr||n===qr||n===Yr||n===$r||n===Kr||n===jr||n===Zr||n===Jr||n===Qr)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$r)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qr)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rs||n===ea||n===ta)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rs)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===na||n===ia||n===sa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Zp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Qp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Tt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new vt({vertexShader:Zp,fragmentShader:Jp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class em extends Ci{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=new Qp,m=t.getContextAttributes();let f=null,M=null;const E=[],y=[],C=new Re;let R=null;const A=new Wt;A.viewport=new tt;const P=new Wt;P.viewport=new tt;const b=[A,P],x=new vh;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=E[$];return ne===void 0&&(ne=new cr,E[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=E[$];return ne===void 0&&(ne=new cr,E[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=E[$];return ne===void 0&&(ne=new cr,E[$]=ne),ne.getHandSpace()};function N($){const ne=y.indexOf($.inputSource);if(ne===-1)return;const de=E[ne];de!==void 0&&(de.update($.inputSource,$.frame,c||a),de.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",W);for(let $=0;$<E.length;$++){const ne=y[$];ne!==null&&(y[$]=null,E[$].disconnect(ne))}D=null,F=null,_.reset(),e.setRenderTarget(f),p=null,d=null,u=null,i=null,M=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",G),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ae=null,Ee=null;m.depth&&(Ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?Ti:xi,ae=m.stencil?bi:Zn);const je={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(je),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new rn(d.textureWidth,d.textureHeight,{format:nn,type:Sn,depthTexture:new bl(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new rn(p.framebufferWidth,p.framebufferHeight,{format:nn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Xe.setContext(i),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W($){for(let ne=0;ne<$.removed.length;ne++){const de=$.removed[ne],ae=y.indexOf(de);ae>=0&&(y[ae]=null,E[ae].disconnect(de))}for(let ne=0;ne<$.added.length;ne++){const de=$.added[ne];let ae=y.indexOf(de);if(ae===-1){for(let je=0;je<E.length;je++)if(je>=y.length){y.push(de),ae=je;break}else if(y[je]===null){y[je]=de,ae=je;break}if(ae===-1)break}const Ee=E[ae];Ee&&Ee.connect(de)}}const q=new L,j=new L;function X($,ne,de){q.setFromMatrixPosition(ne.matrixWorld),j.setFromMatrixPosition(de.matrixWorld);const ae=q.distanceTo(j),Ee=ne.projectionMatrix.elements,je=de.projectionMatrix.elements,Pe=Ee[14]/(Ee[10]-1),mt=Ee[14]/(Ee[10]+1),ut=(Ee[9]+1)/Ee[5],He=(Ee[9]-1)/Ee[5],I=(Ee[8]-1)/Ee[0],Xt=(je[8]+1)/je[0],Ge=Pe*I,Ve=Pe*Xt,be=ae/(-I+Xt),at=be*-I;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(at),$.translateZ(be),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ee[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const ye=Pe+be,T=mt+be,v=Ge-at,k=Ve+(ae-at),Z=ut*mt/T*ye,Q=He*mt/T*ye;$.projectionMatrix.makePerspective(v,k,Z,Q,ye,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ie($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ne=$.near,de=$.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(de=_.depthFar)),x.near=P.near=A.near=ne,x.far=P.far=A.far=de,(D!==x.near||F!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),D=x.near,F=x.far),A.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,x.layers.mask=A.layers.mask|P.layers.mask;const ae=$.parent,Ee=x.cameras;ie(x,ae);for(let je=0;je<Ee.length;je++)ie(Ee[je],ae);Ee.length===2?X(x,A,P):x.projectionMatrix.copy(A.projectionMatrix),re($,x,ae)};function re($,ne,de){de===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(de.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ra*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let fe=null;function Fe($,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){const de=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ae=!1;de.length!==x.cameras.length&&(x.cameras.length=0,ae=!0);for(let Pe=0;Pe<de.length;Pe++){const mt=de[Pe];let ut=null;if(p!==null)ut=p.getViewport(mt);else{const I=u.getViewSubImage(d,mt);ut=I.viewport,Pe===0&&(e.setRenderTargetTextures(M,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(M))}let He=b[Pe];He===void 0&&(He=new Wt,He.layers.enable(Pe),He.viewport=new tt,b[Pe]=He),He.matrix.fromArray(mt.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(mt.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(ut.x,ut.y,ut.width,ut.height),Pe===0&&(x.matrix.copy(He.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ae===!0&&x.cameras.push(He)}const Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Pe=u.getDepthInformation(de[0]);Pe&&Pe.isValid&&Pe.texture&&_.init(e,Pe,i.renderState)}}for(let de=0;de<E.length;de++){const ae=y[de],Ee=E[de];ae!==null&&Ee!==void 0&&Ee.update(ae,ne,c||a)}fe&&fe($,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}const Xe=new Al;Xe.setAnimationLoop(Fe),this.setAnimationLoop=function($){fe=$},this.dispose=function(){}}}const Gn=new ln,tm=new ct;function nm(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ml(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,M,E,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===zt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===zt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),E=M.envMap,y=M.envMapRotation;E&&(m.envMap.value=E,Gn.copy(y),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),m.envMapRotation.value.setFromMatrix4(tm.makeRotationFromEuler(Gn)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=E*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function im(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,E){const y=E.program;n.uniformBlockBinding(M,y)}function c(M,E){let y=i[M.id];y===void 0&&(g(M),y=h(M),i[M.id]=y,M.addEventListener("dispose",m));const C=E.program;n.updateUBOMapping(M,C);const R=e.render.frame;r[M.id]!==R&&(d(M),r[M.id]=R)}function h(M){const E=u();M.__bindingPointIndex=E;const y=s.createBuffer(),C=M.__size,R=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,C,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,y),y}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const E=i[M.id],y=M.uniforms,C=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let R=0,A=y.length;R<A;R++){const P=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,x=P.length;b<x;b++){const D=P[b];if(p(D,R,b,C)===!0){const F=D.__offset,N=Array.isArray(D.value)?D.value:[D.value];let G=0;for(let W=0;W<N.length;W++){const q=N[W],j=_(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,F+G,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,E,y,C){const R=M.value,A=E+"_"+y;if(C[A]===void 0)return typeof R=="number"||typeof R=="boolean"?C[A]=R:C[A]=R.clone(),!0;{const P=C[A];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return C[A]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function g(M){const E=M.uniforms;let y=0;const C=16;for(let A=0,P=E.length;A<P;A++){const b=Array.isArray(E[A])?E[A]:[E[A]];for(let x=0,D=b.length;x<D;x++){const F=b[x],N=Array.isArray(F.value)?F.value:[F.value];for(let G=0,W=N.length;G<W;G++){const q=N[G],j=_(q),X=y%C,ie=X%j.boundary,re=X+ie;y+=ie,re!==0&&C-re<j.storage&&(y+=C-re),F.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=j.storage}}}const R=y%C;return R>0&&(y+=C-R),M.__size=y,M.__cache={},this}function _(M){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),E}function m(M){const E=M.target;E.removeEventListener("dispose",m);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function f(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:f}}class sm{constructor(e={}){const{canvas:t=Pc(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const M=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Dn,this.toneMappingExposure=1;const y=this;let C=!1,R=0,A=0,P=null,b=-1,x=null;const D=new tt,F=new tt;let N=null;const G=new Se(0);let W=0,q=t.width,j=t.height,X=1,ie=null,re=null;const fe=new tt(0,0,q,j),Fe=new tt(0,0,q,j);let Xe=!1;const $=new ya;let ne=!1,de=!1;this.transmissionResolutionScale=1;const ae=new ct,Ee=new ct,je=new L,Pe=new tt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function He(){return P===null?X:1}let I=n;function Xt(S,O){return t.getContext(S,O)}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ha}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",he,!1),I===null){const O="webgl2";if(I=Xt(O,S),I===null)throw Xt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ge,Ve,be,at,ye,T,v,k,Z,Q,K,xe,ce,me,qe,te,ge,Ce,Le,_e,We,Be,it,U;function oe(){Ge=new pf(I),Ge.init(),Be=new jp(I,Ge),Ve=new of(I,Ge,e,Be),be=new $p(I,Ge),Ve.reverseDepthBuffer&&d&&be.buffers.depth.setReversed(!0),at=new _f(I),ye=new Up,T=new Kp(I,Ge,be,ye,Ve,Be,at),v=new cf(y),k=new ff(y),Z=new Sh(I),it=new rf(I,Z),Q=new mf(I,Z,at,it),K=new xf(I,Q,Z,at),Le=new vf(I,Ve,T),te=new lf(ye),xe=new Fp(y,v,k,Ge,Ve,it,te),ce=new nm(y,ye),me=new Op,qe=new Vp(Ge),Ce=new sf(y,v,k,be,K,p,l),ge=new qp(y,K,Ve),U=new im(I,at,Ve,be),_e=new af(I,Ge,at),We=new gf(I,Ge,at),at.programs=xe.programs,y.capabilities=Ve,y.extensions=Ge,y.properties=ye,y.renderLists=me,y.shadowMap=ge,y.state=be,y.info=at}oe();const Y=new em(y,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=Ge.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ge.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize(q,j,!1))},this.getSize=function(S){return S.set(q,j)},this.setSize=function(S,O,z=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,j=O,t.width=Math.floor(S*X),t.height=Math.floor(O*X),z===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(q*X,j*X).floor()},this.setDrawingBufferSize=function(S,O,z){q=S,j=O,X=z,t.width=Math.floor(S*z),t.height=Math.floor(O*z),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(fe)},this.setViewport=function(S,O,z,H){S.isVector4?fe.set(S.x,S.y,S.z,S.w):fe.set(S,O,z,H),be.viewport(D.copy(fe).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(Fe)},this.setScissor=function(S,O,z,H){S.isVector4?Fe.set(S.x,S.y,S.z,S.w):Fe.set(S,O,z,H),be.scissor(F.copy(Fe).multiplyScalar(X).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(S){be.setScissorTest(Xe=S)},this.setOpaqueSort=function(S){ie=S},this.setTransparentSort=function(S){re=S},this.getClearColor=function(S){return S.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,z=!0){let H=0;if(S){let B=!1;if(P!==null){const ee=P.texture.format;B=ee===_a||ee===ga||ee===ma}if(B){const ee=P.texture.type,le=ee===Sn||ee===Zn||ee===Xi||ee===bi||ee===fa||ee===pa,pe=Ce.getClearColor(),ve=Ce.getClearAlpha(),De=pe.r,Ie=pe.g,Te=pe.b;le?(g[0]=De,g[1]=Ie,g[2]=Te,g[3]=ve,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=De,_[1]=Ie,_[2]=Te,_[3]=ve,I.clearBufferiv(I.COLOR,0,_))}else H|=I.COLOR_BUFFER_BIT}O&&(H|=I.DEPTH_BUFFER_BIT),z&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ce.dispose(),me.dispose(),qe.dispose(),ye.dispose(),v.dispose(),k.dispose(),K.dispose(),it.dispose(),U.dispose(),xe.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Aa),Y.removeEventListener("sessionend",Ra),Un.stop()};function J(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const S=at.autoReset,O=ge.enabled,z=ge.autoUpdate,H=ge.needsUpdate,B=ge.type;oe(),at.autoReset=S,ge.enabled=O,ge.autoUpdate=z,ge.needsUpdate=H,ge.type=B}function he(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ne(S){const O=S.target;O.removeEventListener("dispose",Ne),dt(O)}function dt(S){At(S),ye.remove(S)}function At(S){const O=ye.get(S).programs;O!==void 0&&(O.forEach(function(z){xe.releaseProgram(z)}),S.isShaderMaterial&&xe.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,z,H,B,ee){O===null&&(O=mt);const le=B.isMesh&&B.matrixWorld.determinant()<0,pe=Ol(S,O,z,H,B);be.setMaterial(H,le);let ve=z.index,De=1;if(H.wireframe===!0){if(ve=Q.getWireframeAttribute(z),ve===void 0)return;De=2}const Ie=z.drawRange,Te=z.attributes.position;let Ye=Ie.start*De,Ze=(Ie.start+Ie.count)*De;ee!==null&&(Ye=Math.max(Ye,ee.start*De),Ze=Math.min(Ze,(ee.start+ee.count)*De)),ve!==null?(Ye=Math.max(Ye,0),Ze=Math.min(Ze,ve.count)):Te!=null&&(Ye=Math.max(Ye,0),Ze=Math.min(Ze,Te.count));const gt=Ze-Ye;if(gt<0||gt===1/0)return;it.setup(B,H,pe,z,ve);let ft,Ke=_e;if(ve!==null&&(ft=Z.get(ve),Ke=We,Ke.setIndex(ft)),B.isMesh)H.wireframe===!0?(be.setLineWidth(H.wireframeLinewidth*He()),Ke.setMode(I.LINES)):Ke.setMode(I.TRIANGLES);else if(B.isLine){let Ae=H.linewidth;Ae===void 0&&(Ae=1),be.setLineWidth(Ae*He()),B.isLineSegments?Ke.setMode(I.LINES):B.isLineLoop?Ke.setMode(I.LINE_LOOP):Ke.setMode(I.LINE_STRIP)}else B.isPoints?Ke.setMode(I.POINTS):B.isSprite&&Ke.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Wn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ke.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Ke.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ae=B._multiDrawStarts,bt=B._multiDrawCounts,Je=B._multiDrawCount,Zt=ve?Z.get(ve).bytesPerElement:1,ti=ye.get(H).currentProgram.getUniforms();for(let Ht=0;Ht<Je;Ht++)ti.setValue(I,"_gl_DrawID",Ht),Ke.render(Ae[Ht]/Zt,bt[Ht])}else if(B.isInstancedMesh)Ke.renderInstances(Ye,gt,B.count);else if(z.isInstancedBufferGeometry){const Ae=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,bt=Math.min(z.instanceCount,Ae);Ke.renderInstances(Ye,gt,bt)}else Ke.render(Ye,gt)};function Qe(S,O,z){S.transparent===!0&&S.side===xt&&S.forceSinglePass===!1?(S.side=zt,S.needsUpdate=!0,Qi(S,O,z),S.side=In,S.needsUpdate=!0,Qi(S,O,z),S.side=xt):Qi(S,O,z)}this.compile=function(S,O,z=null){z===null&&(z=S),f=qe.get(z),f.init(O),E.push(f),z.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),S!==z&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const H=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ee=B.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){const pe=ee[le];Qe(pe,z,B),H.add(pe)}else Qe(ee,z,B),H.add(ee)}),f=E.pop(),H},this.compileAsync=function(S,O,z=null){const H=this.compile(S,O,z);return new Promise(B=>{function ee(){if(H.forEach(function(le){ye.get(le).currentProgram.isReady()&&H.delete(le)}),H.size===0){B(S);return}setTimeout(ee,10)}Ge.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let jt=null;function hn(S){jt&&jt(S)}function Aa(){Un.stop()}function Ra(){Un.start()}const Un=new Al;Un.setAnimationLoop(hn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(S){jt=S,Y.setAnimationLoop(S),S===null?Un.stop():Un.start()},Y.addEventListener("sessionstart",Aa),Y.addEventListener("sessionend",Ra),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,O,P),f=qe.get(S,E.length),f.init(O),E.push(f),Ee.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(Ee),de=this.localClippingEnabled,ne=te.init(this.clippingPlanes,de),m=me.get(S,M.length),m.init(),M.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ee=y.xr.getDepthSensingMesh();ee!==null&&ks(ee,O,-1/0,y.sortObjects)}ks(S,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ie,re),ut=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ut&&Ce.addToRenderList(m,S),this.info.render.frame++,ne===!0&&te.beginShadows();const z=f.state.shadowsArray;ge.render(z,S,O),ne===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,B=m.transmissive;if(f.setupLights(),O.isArrayCamera){const ee=O.cameras;if(B.length>0)for(let le=0,pe=ee.length;le<pe;le++){const ve=ee[le];Pa(H,B,S,ve)}ut&&Ce.render(S);for(let le=0,pe=ee.length;le<pe;le++){const ve=ee[le];Ca(m,S,ve,ve.viewport)}}else B.length>0&&Pa(H,B,S,O),ut&&Ce.render(S),Ca(m,S,O);P!==null&&A===0&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(y,S,O),it.resetDefaultState(),b=-1,x=null,E.pop(),E.length>0?(f=E[E.length-1],ne===!0&&te.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ks(S,O,z,H){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){H&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ee);const le=K.update(S),pe=S.material;pe.visible&&m.push(S,le,pe,z,Pe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){const le=K.update(S),pe=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Pe.copy(le.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4(Ee)),Array.isArray(pe)){const ve=le.groups;for(let De=0,Ie=ve.length;De<Ie;De++){const Te=ve[De],Ye=pe[Te.materialIndex];Ye&&Ye.visible&&m.push(S,le,Ye,z,Pe.z,Te)}}else pe.visible&&m.push(S,le,pe,z,Pe.z,null)}}const ee=S.children;for(let le=0,pe=ee.length;le<pe;le++)ks(ee[le],O,z,H)}function Ca(S,O,z,H){const B=S.opaque,ee=S.transmissive,le=S.transparent;f.setupLightsView(z),ne===!0&&te.setGlobalState(y.clippingPlanes,z),H&&be.viewport(D.copy(H)),B.length>0&&Ji(B,O,z),ee.length>0&&Ji(ee,O,z),le.length>0&&Ji(le,O,z),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Pa(S,O,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new rn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Mn:Sn,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const ee=f.state.transmissionRenderTarget[H.id],le=H.viewport||D;ee.setSize(le.z*y.transmissionResolutionScale,le.w*y.transmissionResolutionScale);const pe=y.getRenderTarget();y.setRenderTarget(ee),y.getClearColor(G),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),ut&&Ce.render(z);const ve=y.toneMapping;y.toneMapping=Dn;const De=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),ne===!0&&te.setGlobalState(y.clippingPlanes,H),Ji(S,z,H),T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Te=0,Ye=O.length;Te<Ye;Te++){const Ze=O[Te],gt=Ze.object,ft=Ze.geometry,Ke=Ze.material,Ae=Ze.group;if(Ke.side===xt&&gt.layers.test(H.layers)){const bt=Ke.side;Ke.side=zt,Ke.needsUpdate=!0,La(gt,z,H,ft,Ke,Ae),Ke.side=bt,Ke.needsUpdate=!0,Ie=!0}}Ie===!0&&(T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee))}y.setRenderTarget(pe),y.setClearColor(G,W),De!==void 0&&(H.viewport=De),y.toneMapping=ve}function Ji(S,O,z){const H=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ee=S.length;B<ee;B++){const le=S[B],pe=le.object,ve=le.geometry,De=H===null?le.material:H,Ie=le.group;pe.layers.test(z.layers)&&La(pe,O,z,ve,De,Ie)}}function La(S,O,z,H,B,ee){S.onBeforeRender(y,O,z,H,B,ee),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(y,O,z,H,S,ee),B.transparent===!0&&B.side===xt&&B.forceSinglePass===!1?(B.side=zt,B.needsUpdate=!0,y.renderBufferDirect(z,O,H,B,S,ee),B.side=In,B.needsUpdate=!0,y.renderBufferDirect(z,O,H,B,S,ee),B.side=xt):y.renderBufferDirect(z,O,H,B,S,ee),S.onAfterRender(y,O,z,H,B,ee)}function Qi(S,O,z){O.isScene!==!0&&(O=mt);const H=ye.get(S),B=f.state.lights,ee=f.state.shadowsArray,le=B.state.version,pe=xe.getParameters(S,B.state,ee,O,z),ve=xe.getProgramCacheKey(pe);let De=H.programs;H.environment=S.isMeshStandardMaterial?O.environment:null,H.fog=O.fog,H.envMap=(S.isMeshStandardMaterial?k:v).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,De===void 0&&(S.addEventListener("dispose",Ne),De=new Map,H.programs=De);let Ie=De.get(ve);if(Ie!==void 0){if(H.currentProgram===Ie&&H.lightsStateVersion===le)return Ia(S,pe),Ie}else pe.uniforms=xe.getUniforms(S),S.onBeforeCompile(pe,y),Ie=xe.acquireProgram(pe,ve),De.set(ve,Ie),H.uniforms=pe.uniforms;const Te=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Te.clippingPlanes=te.uniform),Ia(S,pe),H.needsLights=kl(S),H.lightsStateVersion=le,H.needsLights&&(Te.ambientLightColor.value=B.state.ambient,Te.lightProbe.value=B.state.probe,Te.directionalLights.value=B.state.directional,Te.directionalLightShadows.value=B.state.directionalShadow,Te.spotLights.value=B.state.spot,Te.spotLightShadows.value=B.state.spotShadow,Te.rectAreaLights.value=B.state.rectArea,Te.ltc_1.value=B.state.rectAreaLTC1,Te.ltc_2.value=B.state.rectAreaLTC2,Te.pointLights.value=B.state.point,Te.pointLightShadows.value=B.state.pointShadow,Te.hemisphereLights.value=B.state.hemi,Te.directionalShadowMap.value=B.state.directionalShadowMap,Te.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Te.spotShadowMap.value=B.state.spotShadowMap,Te.spotLightMatrix.value=B.state.spotLightMatrix,Te.spotLightMap.value=B.state.spotLightMap,Te.pointShadowMap.value=B.state.pointShadowMap,Te.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Ie,H.uniformsList=null,Ie}function Da(S){if(S.uniformsList===null){const O=S.currentProgram.getUniforms();S.uniformsList=Cs.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Ia(S,O){const z=ye.get(S);z.outputColorSpace=O.outputColorSpace,z.batching=O.batching,z.batchingColor=O.batchingColor,z.instancing=O.instancing,z.instancingColor=O.instancingColor,z.instancingMorph=O.instancingMorph,z.skinning=O.skinning,z.morphTargets=O.morphTargets,z.morphNormals=O.morphNormals,z.morphColors=O.morphColors,z.morphTargetsCount=O.morphTargetsCount,z.numClippingPlanes=O.numClippingPlanes,z.numIntersection=O.numClipIntersection,z.vertexAlphas=O.vertexAlphas,z.vertexTangents=O.vertexTangents,z.toneMapping=O.toneMapping}function Ol(S,O,z,H,B){O.isScene!==!0&&(O=mt),T.resetTextureUnits();const ee=O.fog,le=H.isMeshStandardMaterial?O.environment:null,pe=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:wi,ve=(H.isMeshStandardMaterial?k:v).get(H.envMap||le),De=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ie=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Te=!!z.morphAttributes.position,Ye=!!z.morphAttributes.normal,Ze=!!z.morphAttributes.color;let gt=Dn;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(gt=y.toneMapping);const ft=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ke=ft!==void 0?ft.length:0,Ae=ye.get(H),bt=f.state.lights;if(ne===!0&&(de===!0||S!==x)){const Dt=S===x&&H.id===b;te.setState(H,S,Dt)}let Je=!1;H.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==bt.state.version||Ae.outputColorSpace!==pe||B.isBatchedMesh&&Ae.batching===!1||!B.isBatchedMesh&&Ae.batching===!0||B.isBatchedMesh&&Ae.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ae.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ae.instancing===!1||!B.isInstancedMesh&&Ae.instancing===!0||B.isSkinnedMesh&&Ae.skinning===!1||!B.isSkinnedMesh&&Ae.skinning===!0||B.isInstancedMesh&&Ae.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ae.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ae.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ae.instancingMorph===!1&&B.morphTexture!==null||Ae.envMap!==ve||H.fog===!0&&Ae.fog!==ee||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==te.numPlanes||Ae.numIntersection!==te.numIntersection)||Ae.vertexAlphas!==De||Ae.vertexTangents!==Ie||Ae.morphTargets!==Te||Ae.morphNormals!==Ye||Ae.morphColors!==Ze||Ae.toneMapping!==gt||Ae.morphTargetsCount!==Ke)&&(Je=!0):(Je=!0,Ae.__version=H.version);let Zt=Ae.currentProgram;Je===!0&&(Zt=Qi(H,O,B));let ti=!1,Ht=!1,Fi=!1;const ht=Zt.getUniforms(),qt=Ae.uniforms;if(be.useProgram(Zt.program)&&(ti=!0,Ht=!0,Fi=!0),H.id!==b&&(b=H.id,Ht=!0),ti||x!==S){be.buffers.depth.getReversed()?(ae.copy(S.projectionMatrix),Dc(ae),Ic(ae),ht.setValue(I,"projectionMatrix",ae)):ht.setValue(I,"projectionMatrix",S.projectionMatrix),ht.setValue(I,"viewMatrix",S.matrixWorldInverse);const Ot=ht.map.cameraPosition;Ot!==void 0&&Ot.setValue(I,je.setFromMatrixPosition(S.matrixWorld)),Ve.logarithmicDepthBuffer&&ht.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,Ht=!0,Fi=!0)}if(B.isSkinnedMesh){ht.setOptional(I,B,"bindMatrix"),ht.setOptional(I,B,"bindMatrixInverse");const Dt=B.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ht.setValue(I,"boneTexture",Dt.boneTexture,T))}B.isBatchedMesh&&(ht.setOptional(I,B,"batchingTexture"),ht.setValue(I,"batchingTexture",B._matricesTexture,T),ht.setOptional(I,B,"batchingIdTexture"),ht.setValue(I,"batchingIdTexture",B._indirectTexture,T),ht.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&ht.setValue(I,"batchingColorTexture",B._colorsTexture,T));const Yt=z.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&Le.update(B,z,Zt),(Ht||Ae.receiveShadow!==B.receiveShadow)&&(Ae.receiveShadow=B.receiveShadow,ht.setValue(I,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(qt.envMap.value=ve,qt.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&O.environment!==null&&(qt.envMapIntensity.value=O.environmentIntensity),Ht&&(ht.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ae.needsLights&&Bl(qt,Fi),ee&&H.fog===!0&&ce.refreshFogUniforms(qt,ee),ce.refreshMaterialUniforms(qt,H,X,j,f.state.transmissionRenderTarget[S.id]),Cs.upload(I,Da(Ae),qt,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Cs.upload(I,Da(Ae),qt,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(I,"center",B.center),ht.setValue(I,"modelViewMatrix",B.modelViewMatrix),ht.setValue(I,"normalMatrix",B.normalMatrix),ht.setValue(I,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Dt=H.uniformsGroups;for(let Ot=0,zs=Dt.length;Ot<zs;Ot++){const Nn=Dt[Ot];U.update(Nn,Zt),U.bind(Nn,Zt)}}return Zt}function Bl(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function kl(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,O,z){ye.get(S.texture).__webglTexture=O,ye.get(S.depthTexture).__webglTexture=z;const H=ye.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){const z=ye.get(S);z.__webglFramebuffer=O,z.__useDefaultFramebuffer=O===void 0};const zl=I.createFramebuffer();this.setRenderTarget=function(S,O=0,z=0){P=S,R=O,A=z;let H=!0,B=null,ee=!1,le=!1;if(S){const ve=ye.get(S);if(ve.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(ve.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(ve.__hasExternalTextures)T.rebindTextures(S,ye.get(S.texture).__webglTexture,ye.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Te=S.depthTexture;if(ve.__boundDepthTexture!==Te){if(Te!==null&&ye.has(Te)&&(S.width!==Te.image.width||S.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}const De=S.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(le=!0);const Ie=ye.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ie[O])?B=Ie[O][z]:B=Ie[O],ee=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?B=ye.get(S).__webglMultisampledFramebuffer:Array.isArray(Ie)?B=Ie[z]:B=Ie,D.copy(S.viewport),F.copy(S.scissor),N=S.scissorTest}else D.copy(fe).multiplyScalar(X).floor(),F.copy(Fe).multiplyScalar(X).floor(),N=Xe;if(z!==0&&(B=zl),be.bindFramebuffer(I.FRAMEBUFFER,B)&&H&&be.drawBuffers(S,B),be.viewport(D),be.scissor(F),be.setScissorTest(N),ee){const ve=ye.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,z)}else if(le){const ve=ye.get(S.texture),De=O;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.__webglTexture,z,De)}else if(S!==null&&z!==0){const ve=ye.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ve.__webglTexture,z)}b=-1},this.readRenderTargetPixels=function(S,O,z,H,B,ee,le){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=ye.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){be.bindFramebuffer(I.FRAMEBUFFER,pe);try{const ve=S.texture,De=ve.format,Ie=ve.type;if(!Ve.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-H&&z>=0&&z<=S.height-B&&I.readPixels(O,z,H,B,Be.convert(De),Be.convert(Ie),ee)}finally{const ve=P!==null?ye.get(P).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(S,O,z,H,B,ee,le){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=ye.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&le!==void 0&&(pe=pe[le]),pe){const ve=S.texture,De=ve.format,Ie=ve.type;if(!Ve.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-H&&z>=0&&z<=S.height-B){be.bindFramebuffer(I.FRAMEBUFFER,pe);const Te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Te),I.bufferData(I.PIXEL_PACK_BUFFER,ee.byteLength,I.STREAM_READ),I.readPixels(O,z,H,B,Be.convert(De),Be.convert(Ie),0);const Ye=P!==null?ye.get(P).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,Ye);const Ze=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Lc(I,Ze,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ee),I.deleteBuffer(Te),I.deleteSync(Ze),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,z=0){S.isTexture!==!0&&(Wn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);const H=Math.pow(2,-z),B=Math.floor(S.image.width*H),ee=Math.floor(S.image.height*H),le=O!==null?O.x:0,pe=O!==null?O.y:0;T.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,le,pe,B,ee),be.unbindTexture()};const Hl=I.createFramebuffer(),Gl=I.createFramebuffer();this.copyTextureToTexture=function(S,O,z=null,H=null,B=0,ee=null){S.isTexture!==!0&&(Wn("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1],O=arguments[2],ee=arguments[3]||0,z=null),ee===null&&(B!==0?(Wn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=B,B=0):ee=0);let le,pe,ve,De,Ie,Te,Ye,Ze,gt;const ft=S.isCompressedTexture?S.mipmaps[ee]:S.image;if(z!==null)le=z.max.x-z.min.x,pe=z.max.y-z.min.y,ve=z.isBox3?z.max.z-z.min.z:1,De=z.min.x,Ie=z.min.y,Te=z.isBox3?z.min.z:0;else{const Yt=Math.pow(2,-B);le=Math.floor(ft.width*Yt),pe=Math.floor(ft.height*Yt),S.isDataArrayTexture?ve=ft.depth:S.isData3DTexture?ve=Math.floor(ft.depth*Yt):ve=1,De=0,Ie=0,Te=0}H!==null?(Ye=H.x,Ze=H.y,gt=H.z):(Ye=0,Ze=0,gt=0);const Ke=Be.convert(O.format),Ae=Be.convert(O.type);let bt;O.isData3DTexture?(T.setTexture3D(O,0),bt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(T.setTexture2DArray(O,0),bt=I.TEXTURE_2D_ARRAY):(T.setTexture2D(O,0),bt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const Je=I.getParameter(I.UNPACK_ROW_LENGTH),Zt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ti=I.getParameter(I.UNPACK_SKIP_PIXELS),Ht=I.getParameter(I.UNPACK_SKIP_ROWS),Fi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ft.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,De),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ie),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Te);const ht=S.isDataArrayTexture||S.isData3DTexture,qt=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){const Yt=ye.get(S),Dt=ye.get(O),Ot=ye.get(Yt.__renderTarget),zs=ye.get(Dt.__renderTarget);be.bindFramebuffer(I.READ_FRAMEBUFFER,Ot.__webglFramebuffer),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,zs.__webglFramebuffer);for(let Nn=0;Nn<ve;Nn++)ht&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(S).__webglTexture,B,Te+Nn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(O).__webglTexture,ee,gt+Nn)),I.blitFramebuffer(De,Ie,le,pe,Ye,Ze,le,pe,I.DEPTH_BUFFER_BIT,I.NEAREST);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||ye.has(S)){const Yt=ye.get(S),Dt=ye.get(O);be.bindFramebuffer(I.READ_FRAMEBUFFER,Hl),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,Gl);for(let Ot=0;Ot<ve;Ot++)ht?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,B,Te+Ot):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,B),qt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.__webglTexture,ee,gt+Ot):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Dt.__webglTexture,ee),B!==0?I.blitFramebuffer(De,Ie,le,pe,Ye,Ze,le,pe,I.COLOR_BUFFER_BIT,I.NEAREST):qt?I.copyTexSubImage3D(bt,ee,Ye,Ze,gt+Ot,De,Ie,le,pe):I.copyTexSubImage2D(bt,ee,Ye,Ze,De,Ie,le,pe);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else qt?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(bt,ee,Ye,Ze,gt,le,pe,ve,Ke,Ae,ft.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(bt,ee,Ye,Ze,gt,le,pe,ve,Ke,ft.data):I.texSubImage3D(bt,ee,Ye,Ze,gt,le,pe,ve,Ke,Ae,ft):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ee,Ye,Ze,le,pe,Ke,Ae,ft.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ee,Ye,Ze,ft.width,ft.height,Ke,ft.data):I.texSubImage2D(I.TEXTURE_2D,ee,Ye,Ze,le,pe,Ke,Ae,ft);I.pixelStorei(I.UNPACK_ROW_LENGTH,Je),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Zt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ti),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fi),ee===0&&O.generateMipmaps&&I.generateMipmap(bt),be.unbindTexture()},this.copyTextureToTexture3D=function(S,O,z=null,H=null,B=0){return S.isTexture!==!0&&(Wn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,S=arguments[2],O=arguments[3],B=arguments[4]||0),Wn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,z,H,B)},this.initRenderTarget=function(S){ye.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),be.unbindTexture()},this.resetState=function(){R=0,A=0,P=null,be.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}const Dl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ii{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const rm=new wl(-1,1,1,-1,0,1);class am extends Lt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}}const om=new am;class wa{constructor(e){this._mesh=new V(om,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class lm extends Ii{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Yi.clone(e.uniforms),this.material=new vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new wa(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ho extends Ii{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class cm extends Ii{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class hm{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Re);this._width=n.width,this._height=n.height,t=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new lm(Dl),this.copyPass.material.blending=xn,this.clock=new xh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ho!==void 0&&(a instanceof Ho?n=!0:a instanceof cm&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class um extends Ii{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Se}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const dm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ri extends Ii{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new Se(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(r,a,{type:Mn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new rn(r,a,{type:Mn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new rn(r,a,{type:Mn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}const o=dm;this.highPassUniforms=Yi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Re(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Dl;this.copyUniforms=Yi.clone(h.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Fn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Se,this.oldClearAlpha=1,this.basic=new Me,this.fsQuad=new wa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Re(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ri.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ri.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ri.BlurDirectionX=new Re(1,0);Ri.BlurDirectionY=new Re(0,1);const fm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class pm extends Ii{constructor(){super();const e=fm;this.uniforms=Yi.clone(e.uniforms),this.material=new ch({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new wa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===jo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===el?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===tl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function En({tint:s=61695,intensity:e=1.35,speed:t=1.4,scale:n=2.6,rimPower:i=2.1}={}){return new vt({uniforms:{uTime:{value:0},uTint:{value:new Se(s)},uIntensity:{value:e},uSpeed:{value:t},uScale:{value:n},uRimPower:{value:i},uAlert:{value:0}},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec3 vViewDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uTint;
      uniform float uIntensity;
      uniform float uSpeed;
      uniform float uScale;
      uniform float uRimPower;
      uniform float uAlert;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec3 vViewDir;

      vec3 oilSpectrum(float t) {
        // Pure saturated jewel thin-film cycle (obsidian-backed, zero muddy grey)
        vec3 cCyan = vec3(0.0, 0.94, 1.0);
        vec3 cMag  = vec3(1.0, 0.0, 0.60);
        vec3 cGold = vec3(1.0, 0.84, 0.0);
        vec3 cUV   = vec3(0.62, 0.0, 1.0);
        vec3 cEm   = vec3(0.0, 1.0, 0.53);
        float p = fract(t) * 5.0;
        if (p < 1.0) return mix(cCyan, cUV, p);
        if (p < 2.0) return mix(cUV, cMag, p - 1.0);
        if (p < 3.0) return mix(cMag, cGold, p - 2.0);
        if (p < 4.0) return mix(cGold, cEm, p - 3.0);
        return mix(cEm, cCyan, p - 4.0);
      }

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewDir);
        float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndv, uRimPower);

        float swirl = sin(vWorldPos.x * uScale + uTime * uSpeed)
                    + cos(vWorldPos.y * (uScale * 1.1) - uTime * (uSpeed * 0.8))
                    + sin(vWorldPos.z * uScale + ndv * 4.5);
        vec3 irid = oilSpectrum(ndv * 0.85 + swirl * 0.14 + uTime * 0.12);

        // Deep jet-obsidian linear base so OutputPass sRGB keeps blacks pitch rich
        vec3 base = vec3(0.002, 0.001, 0.008);
        vec3 L1 = normalize(vec3(0.4, 0.9, 0.5));
        vec3 L2 = normalize(vec3(-0.6, 0.3, -0.5));
        float spec1 = pow(max(dot(reflect(-L1, N), V), 0.0), 34.0);
        float spec2 = pow(max(dot(reflect(-L2, N), V), 0.0), 22.0);
        vec3 linIrid = pow(irid, vec3(2.2));
        vec3 linTint = pow(uTint, vec3(2.0));

        vec3 col = base
          + linIrid * (0.09 + fresnel * 0.72) * uIntensity
          + linTint * (fresnel * 0.24 + spec2 * 0.48)
          + vec3(1.0, 0.82, 0.25) * spec1 * 0.75;

        vec3 crimson = vec3(1.0, 0.01, 0.04);
        col = mix(col, crimson * (0.35 + fresnel * 1.25), clamp(uAlert, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function ei({tileScale:s=.55,accentA:e=61695,accentB:t=16711833,pulseSpeed:n=1}={}){return new vt({uniforms:{uTime:{value:0},uTileScale:{value:s},uAccentA:{value:new Se(e)},uAccentB:{value:new Se(t)},uPulseSpeed:{value:n},uDanger:{value:0}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uTileScale;
      uniform vec3 uAccentA;
      uniform vec3 uAccentB;
      uniform float uPulseSpeed;
      uniform float uDanger;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec2 p = vWorldPos.xz * uTileScale;
        vec2 cell = floor(p);
        vec2 f = fract(p);
        float checker = mod(cell.x + cell.y, 2.0);

        // Crisp 24K gold mortar seams
        float edge = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
        float goldLine = 1.0 - smoothstep(0.015, 0.036, edge);

        // Veined obsidian & deep violet marble shimmer
        float vein = sin(p.x * 5.0 + sin(p.y * 4.2 + hash(cell) * 6.28) * 1.8);
        float veinMask = smoothstep(0.84, 0.99, abs(vein));

        vec3 tileDark = vec3(0.0015, 0.0008, 0.005);
        vec3 tileJewel = mix(vec3(0.008, 0.001, 0.028), uAccentA * 0.045, 0.35 + 0.35 * sin(uTime * 0.7 + cell.x * 0.5));
        vec3 base = mix(tileDark, tileJewel, checker);

        // Radial oil-slick sheen beneath center portal
        float dist = length(vWorldPos.xz);
        float ring = pow(0.5 + 0.5 * sin(dist * 0.85 - uTime * 2.2 * uPulseSpeed), 7.0);
        float fade = exp(-dist * 0.062);

        vec3 veinCol = mix(uAccentB, vec3(1.0, 0.66, 0.01), checker);
        vec3 gold = vec3(1.0, 0.64, 0.01);
        vec3 col = base
          + veinCol * veinMask * (0.14 + 0.12 * fade)
          + mix(uAccentA, uAccentB, 0.5 + 0.5 * sin(dist * 0.35 + uTime)) * ring * 0.14 * fade
          + gold * goldLine * (0.26 + 0.38 * fade);

        // Crimson warning pulse during Stalker Escape
        float dangerWave = 0.5 + 0.5 * sin(uTime * 9.0 - dist * 0.7);
        col = mix(col, col + vec3(1.0, 0.01, 0.04) * (0.18 + 0.32 * dangerWave) * (goldLine + ring * 0.5), uDanger);

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function mm({irisA:s=61695,irisB:e=16711833,goldRing:t=16766720}={}){return new vt({transparent:!0,side:xt,uniforms:{uTime:{value:0},uIrisA:{value:new Se(s)},uIrisB:{value:new Se(e)},uGold:{value:new Se(t)},uRage:{value:0},uPupilScale:{value:1},uLook:{value:new Re(0,0)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uIrisA;
      uniform vec3 uIrisB;
      uniform vec3 uGold;
      uniform float uRage;
      uniform float uPupilScale;
      uniform vec2 uLook;
      varying vec2 vUv;

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float outerR = length(p);
        if (outerR > 1.0) discard;

        // Track pupil softly inside outer rim
        vec2 q = p - uLook * 0.16;
        float r = length(q);
        float a = atan(q.y, q.x);

        // Radial iris fibers + vortex spin
        float fibers = sin(a * 24.0 + r * 8.0 - uTime * 3.0) * 0.5 + 0.5;
        float fibers2 = cos(a * 40.0 - r * 12.0 + uTime * 2.1) * 0.5 + 0.5;
        float swirl = sin(r * 18.0 - uTime * 4.5 + a * 3.0) * 0.5 + 0.5;

        // Vertical diamond/slit wizard pupil
        float slit = length(vec2(q.x * (2.6 - uRage * 0.8), q.y * 1.15)) / max(0.35, uPupilScale);
        float pupilMask = smoothstep(0.28, 0.34, slit);
        float pupilRim = (1.0 - smoothstep(0.32, 0.42, slit)) * pupilMask;

        vec3 uvPurple = vec3(0.32, 0.0, 0.88);
        vec3 iris = mix(uIrisA, uIrisB, fibers * 0.65 + swirl * 0.35);
        iris = mix(iris, uvPurple, fibers2 * 0.48);
        iris = mix(iris, vec3(0.95, 0.01, 0.06), uRage * 0.88);

        // Golden concentric arcane runes
        float ring1 = smoothstep(0.03, 0.0, abs(r - 0.56)) * step(0.15, sin(a * 16.0 + uTime * 1.8));
        float ring2 = smoothstep(0.025, 0.0, abs(r - 0.78)) * step(0.0, cos(a * 24.0 - uTime * 2.4));
        float outerGold = smoothstep(0.88, 0.96, outerR) * (1.0 - smoothstep(0.98, 1.0, outerR));

        // Catchlight glint (pure optic white)
        float glint = smoothstep(0.13, 0.02, length(q - vec2(-0.22, 0.24)));

        vec3 col = vec3(0.001, 0.0005, 0.004);
        col = mix(col, iris * (0.36 + 0.36 * fibers), pupilMask);
        col += uGold * (pupilRim * 0.95 + ring1 * 0.78 + ring2 * 0.65 + outerGold * 1.05);
        col += vec3(1.0) * glint * 1.05;

        float alpha = smoothstep(1.0, 0.94, outerR);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function gm(s,e=61695){return new vt({transparent:!0,side:xt,uniforms:{uMap:{value:s},uTime:{value:0},uAccent:{value:new Se(e)},uHover:{value:0},uCleared:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uTime;
      uniform vec3 uAccent;
      uniform float uHover;
      uniform float uCleared;
      varying vec2 vUv;

      void main() {
        // Pointed gothic arch mask
        vec2 p = vUv * 2.0 - 1.0;
        float archCut = 1.0;
        if (p.y > 0.18) {
          float ay = (p.y - 0.18) / 0.82;
          float maxW = sqrt(max(0.0, 1.0 - ay * ay * 1.02)) * (1.0 - ay * 0.24);
          archCut = smoothstep(maxW, maxW - 0.06, abs(p.x));
        }
        float sideFade = smoothstep(1.0, 0.88, abs(p.x)) * smoothstep(-1.0, -0.88, p.y);
        float mask = archCut * sideFade;
        if (mask < 0.02) discard;

        // Subtle chromatic ripple stronger on hover
        float wave = sin(vUv.y * 28.0 - uTime * 4.0) * (0.002 + uHover * 0.007);
        float split = 0.004 + uHover * 0.009;
        // Convert sampled sRGB VideoTexture cleanly into linear HDR space for OutputPass
        float r = texture2D(uMap, clamp(vUv + vec2(wave + split, 0.0), 0.0, 1.0)).r;
        float g = texture2D(uMap, clamp(vUv + vec2(wave, 0.0), 0.0, 1.0)).g;
        float b = texture2D(uMap, clamp(vUv + vec2(wave - split, 0.0), 0.0, 1.0)).b;
        vec3 tex = pow(max(vec3(r, g, b), vec3(0.0)), vec3(2.2));

        // Scanline sheen + luminous rim
        float scan = 0.93 + 0.07 * sin(vUv.y * 180.0 + uTime * 9.0);
        float rim = (1.0 - mask) * 1.1 + smoothstep(0.78, 0.99, abs(p.x)) * 0.55;
        vec3 col = tex * (0.85 + uHover * 0.45) * scan + uAccent * rim * (0.35 + uHover * 0.72);

        // Golden seal-broken transcendence glow
        vec3 gold = vec3(1.0, 0.72, 0.02);
        col = mix(col, mix(col, gold, 0.26) + gold * rim * 0.55, uCleared);

        gl_FragColor = vec4(col, mask * (0.95 + uHover * 0.05));
      }
    `})}function Il(s=61695,e=.22){return new vt({transparent:!0,depthWrite:!1,blending:Fn,side:xt,uniforms:{uColor:{value:new Se(s)},uTime:{value:0},uOpacity:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float beam = sin(vUv.x * 3.14159265);
        float fadeY = smoothstep(0.0, 0.75, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float dust = 0.75 + 0.25 * sin(vUv.x * 22.0 + uTime * 0.9) * cos(vUv.y * 10.0 - uTime * 0.6);
        float a = pow(beam, 1.8) * fadeY * dust * uOpacity;
        gl_FragColor = vec4(uColor * 1.4, a);
      }
    `})}class _m{constructor(e,t,n,i){this.canvas=e,this.state=t,this.audio=n,this.host=i,this.renderer=new sm({canvas:e,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.toneMapping=ua,this.renderer.toneMappingExposure=.96,this.renderer.outputColorSpace=Pt,this.scene=new ih,this.scene.background=new Se(w.obsidian),this.scene.fog=new cn(w.indigoVoid,.024),this.camera=new Wt(62,window.innerWidth/window.innerHeight,.1,180),this.camera.position.set(0,4.2,14.5),this.baseFov=62,this.fovOffset=0,this.shakeAmp=0,this.hitStop=0,this.elapsed=0,this.composer=new hm(this.renderer),this.renderPass=new um(this.scene,this.camera),this.bloomPass=new Ri(new Re(window.innerWidth,window.innerHeight),.34,.4,.84),this.outputPass=new pm,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass),this.texLoader=new mh,this.textureCache=new Map,this.videoCache=new Map,this.modeRoot=new lt,this.vfxRoot=new lt,this.scene.add(this.modeRoot),this.scene.add(this.vfxRoot),this.particles=[],this.sharedShardGeo=new Nt(.14,0),this.sharedSparkGeo=new Ea(.09,0),this.raycaster=new Mh,this.pointer=new Re(0,0),this.pointerDownPos=new Re(0,0),this.isPointerDown=!1,this.keys=new Set,this.flashEl=document.getElementById("screen-flash"),this.floatLayer=document.getElementById("float-text-layer"),this.activeMode=null,this.paused=!1,this._rafId=null,this._lastTime=performance.now(),this._bindEvents()}_bindEvents(){window.addEventListener("resize",()=>this.resize()),window.addEventListener("pointermove",e=>{const t=this.canvas.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.activeMode&&this.activeMode.onPointerMove&&!this.paused&&this.activeMode.onPointerMove(e,this.pointer)}),this.canvas.addEventListener("pointerdown",e=>{this.audio.unlock(),this.isPointerDown=!0,this.pointerDownPos.set(e.clientX,e.clientY);const t=this.canvas.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.activeMode&&this.activeMode.onPointerDown&&!this.paused&&this.activeMode.onPointerDown(e,this.pointer)}),window.addEventListener("pointerup",e=>{this.isPointerDown&&(this.isPointerDown=!1,this.activeMode&&this.activeMode.onPointerUp&&!this.paused&&this.activeMode.onPointerUp(e,this.pointer))}),window.addEventListener("keydown",e=>{if(this.audio.unlock(),this.host.isFmvActive()&&(e.code==="Space"||e.code==="Enter"||e.code==="Escape")){e.preventDefault(),this.host.skipFmv();return}this.keys.add(e.code),this.activeMode&&this.activeMode.onKeyDown&&!this.paused&&this.activeMode.onKeyDown(e)}),window.addEventListener("keyup",e=>{this.keys.delete(e.code),this.activeMode&&this.activeMode.onKeyUp&&!this.paused&&this.activeMode.onKeyUp(e)})}resize(){const e=Math.max(320,window.innerWidth),t=Math.max(240,window.innerHeight);this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),this.composer.setSize(e,t),this.bloomPass.setSize(e,t)}loadTexture(e){if(this.textureCache.has(e))return this.textureCache.get(e);const t=this.texLoader.load(e);return t.colorSpace=Pt,t.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this.textureCache.set(e,t),t}loadVideoTexture(e,t=null){if(this.videoCache.has(e)){const r=this.videoCache.get(e);return r.video.play().catch(()=>{}),r.texture}const n=document.createElement("video");n.src=e,n.loop=!0,n.muted=!0,n.playsInline=!0,n.crossOrigin="anonymous",n.preload="auto";const i=new oh(n);return i.colorSpace=Pt,i.minFilter=kt,i.magFilter=kt,n.play().catch(()=>{}),this.videoCache.set(e,{video:n,texture:i,fallback:t}),i}addShake(e=.25){this.shakeAmp=Math.min(1.1,Math.max(this.shakeAmp,e))}addHitStop(e=.045){this.hitStop=Math.max(this.hitStop,e)}kickFov(e=8){this.fovOffset=Math.max(-12,Math.min(24,this.fovOffset+e))}flashScreen(e="rgba(0, 240, 255, 0.35)",t=220){this.flashEl&&(this.flashEl.style.background=`radial-gradient(circle at center, transparent 15%, ${e} 100%)`,this.flashEl.style.opacity="1",clearTimeout(this._flashTimer),this._flashTimer=setTimeout(()=>{this.flashEl.style.opacity="0"},t))}spawnFloatingText(e,t=null,n="#FFD700",i="md"){if(!this.floatLayer)return;const r=document.createElement("div");r.className=`float-pop float-${i}`,r.textContent=e,r.style.color=n;let a=window.innerWidth*.5,o=window.innerHeight*.42;if(t){const l=t.clone().project(this.camera);a=(l.x*.5+.5)*window.innerWidth,o=(-l.y*.5+.5)*window.innerHeight}r.style.left=`${Math.max(80,Math.min(window.innerWidth-80,a))}px`,r.style.top=`${Math.max(70,Math.min(window.innerHeight-90,o))}px`,this.floatLayer.appendChild(r),setTimeout(()=>r.remove(),920)}spawnBurst(e,{color:t=w.gold,secondaryColor:n=w.cyan,count:i=24,speed:r=7.5,scale:a=1,gravity:o=9,life:l=.78,shards:c=!0}={}){const h=c?this.sharedShardGeo:this.sharedSparkGeo;for(let u=0;u<i;u++){const d=u%3===0?n:u%5===0?w.opticWhite:t,p=new Me({color:d,transparent:!0,opacity:1,blending:Fn,depthWrite:!1}),g=new V(h,p);g.position.copy(e);const _=a*(.55+Math.random()*1.15);g.scale.set(_,_*(c?1.5:1),_*.55);const m=Math.random()*Math.PI*2,f=Math.acos(2*Math.random()-1),M=r*(.35+Math.random()*.85),E=new L(Math.sin(f)*Math.cos(m)*M,Math.abs(Math.cos(f))*M+1.8,Math.sin(f)*Math.sin(m)*M),y=new L((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14);this.vfxRoot.add(g),this.particles.push({mesh:g,mat:p,vel:E,rot:y,gravity:o,age:0,life:l*(.7+Math.random()*.5)})}}clearParticles(){for(const e of this.particles)this.vfxRoot.remove(e.mesh),e.mat.dispose();this.particles.length=0}buildEyeOfVorath(e=1.85,{irisA:t=w.cyan,irisB:n=w.magenta}={}){const i=new lt,r=mm({irisA:t,irisB:n,goldRing:w.gold}),a=new V(new $i(e,48),r);i.add(a);const o=En({tint:t,intensity:1.5}),l=new V(new st(e*1.04,e*.085,16,48),new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.45,metalness:.95,roughness:.16}));i.add(l);const c=new V(new st(e*1.32,e*.04,12,64),o);c.scale.set(1.24,.86,1),i.add(c);const h=new V(new st(e*1.52,e*.025,10,48),new Me({color:t,transparent:!0,opacity:.72}));h.rotation.x=.55,i.add(h);const u=new on(e*.09,e*.58,4),d=new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.65,metalness:.95,roughness:.12});for(let p=0;p<8;p++){const g=p/8*Math.PI*2,_=new V(u,d),m=e*(p%2===0?1.48:1.28);_.position.set(Math.cos(g)*m,Math.sin(g)*m,0),_.rotation.z=g-Math.PI/2,p%2===1&&_.scale.setScalar(.65),i.add(_)}return i.userData={eyeMat:r,oilMat:o,ringOuter:c,ringTilt:h},i}buildOilSlickSkeleton({scale:e=1,eyeColor:t=w.crimson,withScythe:n=!1,capeColor:i=w.ultraviolet}={}){const r=new lt,a=En({tint:t,intensity:1.65,speed:2}),o=new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.55,metalness:.95,roughness:.14}),l=new Me({color:t}),c=new V(new Us(.38,1),a);c.scale.set(.92,1.08,.98),c.position.y=1.68,r.add(c);const h=new V(new Ue(.32,.16,.34),a);h.position.set(0,1.38,.08),r.add(h);const u=new Ns(.085,10,10),d=new V(u,l);d.position.set(-.14,1.72,.31);const p=new V(u,l);p.position.set(.14,1.72,.31),r.add(d,p);const g=new V(new st(.28,.035,8,16),o);g.rotation.x=Math.PI/2,g.position.y=2.02,r.add(g);for(let M=0;M<5;M++){const E=M/5*Math.PI*2,y=new V(new on(.04,.22,4),o);y.position.set(Math.cos(E)*.27,2.15,Math.sin(E)*.27),r.add(y)}const _=new V(new Mt(.09,.07,1.15,8),a);_.position.y=.78,r.add(_);for(let M=0;M<4;M++){const E=new V(new st(.33-M*.04,.036,8,18,Math.PI*1.4),a);E.position.y=1.16-M*.16,E.rotation.x=Math.PI/2,E.rotation.z=-Math.PI*.2,r.add(E)}const m=new V(new Nt(.16,0),l);m.position.set(0,.96,.06),r.add(m);for(const M of[-1,1]){const E=new V(new Nt(.24,0),o);E.position.set(M*.54,1.24,0),E.scale.set(1.2,.75,.9),r.add(E);const y=new V(new Mt(.055,.04,.85,6),a);y.position.set(M*.68,.85,.22),y.rotation.z=M*-.25,y.rotation.x=-.55,r.add(y);const C=new V(new on(.09,.3,4),o);C.position.set(M*.78,.55,.52),C.rotation.x=Math.PI*.45,r.add(C)}const f=new V(new on(.75,1.45,7,1,!0),new Me({color:i,transparent:!0,opacity:.42,side:xt,blending:Fn,depthWrite:!1}));if(f.position.y=.52,r.add(f),n){const M=new V(new Mt(.035,.035,2.8,8),o);M.position.set(.88,1.2,.45),M.rotation.z=-.18;const E=new V(new st(.68,.055,6,18,Math.PI*.72),new Me({color:t}));E.position.set(.45,2.38,.45),E.rotation.z=.35,r.add(M,E)}return r.scale.setScalar(e),r.userData={oilMat:a,heart:m,cloak:f},r}buildMuralBackdrop(e,t=26,n=14.5,i=w.gold){const r=new lt,a=this.loadTexture(e),o=new V(new wt(t,n),new Me({map:a,color:16777215}));r.add(o);const l=new rt({color:w.gold,emissive:i,emissiveIntensity:.35,metalness:.95,roughness:.18}),c=.36,h=new V(new Ue(t+c*2,c,.5),l);h.position.y=n/2+c/2;const u=h.clone();u.position.y=-n/2-c/2;const d=new V(new Ue(c,n,.5),l);d.position.x=-t/2-c/2;const p=d.clone();return p.position.x=t/2+c/2,r.add(h,u,d,p),r}setMode(e){this.activeMode&&this.activeMode.dispose&&this.activeMode.dispose(),this.clearModeRoot(),this.clearParticles(),this.shakeAmp=0,this.fovOffset=0,this.hitStop=0,this.baseFov=62,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.keys.clear(),this.activeMode=e,this.activeMode&&this.activeMode.init&&this.activeMode.init(this.modeRoot)}clearModeRoot(){for(;this.modeRoot.children.length;){const e=this.modeRoot.children[0];this.modeRoot.remove(e),e.traverse(t=>{if(t.geometry&&t.geometry!==this.sharedShardGeo&&t.geometry!==this.sharedSparkGeo&&t.geometry.dispose(),t.material){const n=Array.isArray(t.material)?t.material:[t.material];for(const i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}start(){if(this._rafId!==null)return;this._lastTime=performance.now();const e=t=>{this._rafId=requestAnimationFrame(e);const n=Math.min(.05,Math.max(.001,(t-this._lastTime)/1e3));this._lastTime=t,this.audio.tick(n),this.host.tick(n),this.paused||(this.hitStop>0?this.hitStop=Math.max(0,this.hitStop-n):(this.elapsed+=n,this.activeMode&&this.activeMode.update&&this.activeMode.update(n,this.elapsed),this._updateParticles(n))),this.fovOffset*=Math.pow(.015,n);const i=this.baseFov+this.fovOffset;Math.abs(this.camera.fov-i)>.02&&(this.camera.fov=i,this.camera.updateProjectionMatrix());const r=this.camera.position.clone(),a=this.camera.rotation.z;this.shakeAmp>.002?(this.camera.position.x+=(Math.random()-.5)*this.shakeAmp,this.camera.position.y+=(Math.random()-.5)*this.shakeAmp,this.camera.rotation.z+=(Math.random()-.5)*this.shakeAmp*.08,this.shakeAmp*=Math.pow(.0012,n)):this.shakeAmp=0,this.state.data.settings.bloom?this.composer.render():this.renderer.render(this.scene,this.camera),this.camera.position.copy(r),this.camera.rotation.z=a};this._rafId=requestAnimationFrame(e)}_updateParticles(e){for(let t=this.particles.length-1;t>=0;t--){const n=this.particles[t];if(n.age+=e,n.age>=n.life){this.vfxRoot.remove(n.mesh),n.mat.dispose(),this.particles.splice(t,1);continue}n.vel.y-=n.gravity*e,n.mesh.position.addScaledVector(n.vel,e),n.mesh.rotation.x+=n.rot.x*e,n.mesh.rotation.y+=n.rot.y*e,n.mesh.rotation.z+=n.rot.z*e;const i=1-n.age/n.life;n.mat.opacity=i,n.mesh.scale.multiplyScalar(.992)}}}class Go{constructor(e,{isTitleBackdrop:t=!1,onSelectWing:n,onEnterFinalVault:i}={}){this.engine=e,this.isTitleBackdrop=t,this.onSelectWing=n,this.onEnterFinalVault=i,this.portals=[],this.vaultDoor=null,this.shadersToTick=[],this.godRays=[],this.sentinels=[],this.flames=[],this.dustPoints=null,this.eyeGroup=null,this.hoveredWing=null,this.glideTarget=null,this.glideProgress=0,this.camPos=new L(0,4.1,13.8),this.camYaw=0,this.camPitch=.05,this.tooltipEl=document.getElementById("foyer-tooltip")}init(e){this.root=e,this.engine.scene.background=new Se(w.obsidian),this.engine.scene.fog=new cn(w.indigoVoid,.022),this.engine.baseFov=this.isTitleBackdrop?58:62;const t=new Qn(w.ultraviolet,.55);e.add(t);const n=new pt(w.gold,58,42,1.5);n.position.set(0,12.5,4),e.add(n);const i=new pt(w.cyan,44,38,1.4);i.position.set(-12,7.5,-4),e.add(i);const r=new pt(w.magenta,44,38,1.4);r.position.set(12,7.5,-4),e.add(r);const a=new pt(w.ultraviolet,62,48,1.3);a.position.set(0,11.5,-14),e.add(a);const o=ei({tileScale:.42,accentA:w.cyan,accentB:w.magenta,pulseSpeed:1});this.shadersToTick.push(o);const l=new V(new $i(28,64),o);l.rotation.x=-Math.PI/2,e.add(l);const c=new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.45,metalness:.96,roughness:.14}),h=new rt({color:w.indigoVoid,emissive:w.plumVoid,emissiveIntensity:.25,metalness:.85,roughness:.18}),u=new V(new Mt(3.4,4.1,.36,32),h);u.position.set(0,.18,-1.5);const d=new V(new st(3.55,.08,12,64),c);d.rotation.x=Math.PI/2,d.position.set(0,.38,-1.5),e.add(u,d);const p=En({tint:w.ultraviolet,intensity:1.15,scale:1.2});this.shadersToTick.push(p);for(let F=0;F<12;F++){const N=F/12*Math.PI*2+Math.PI/12,G=16.5,W=Math.cos(N)*G,q=Math.sin(N)*G-1.5,j=new V(new Mt(.45,.62,18,10),p);j.position.set(W,9,q),e.add(j);const X=new V(new Mt(.85,.48,.7,8),c);X.position.set(W,17.5,q),e.add(X);const ie=new V(new st(.62,.06,8,16),c);ie.rotation.x=Math.PI/2,ie.position.set(W,5.2,q),e.add(ie);const re=new V(new Ue(.24,.34,G*1.05),c);re.position.set(W*.5,19.2,(q-1.5)*.5),re.lookAt(0,21.8,-1.5),e.add(re)}const g=this.engine.loadTexture("./assets/plates/foyer_rose_window.jpg"),_=new V(new $i(7.2,64),new Me({map:g,color:16777215}));_.position.set(0,11.4,-15.8),e.add(_);const m=new V(new st(7.35,.34,16,64),c);m.position.copy(_.position),e.add(m);const f=[w.cyan,w.magenta,w.gold,w.ultraviolet];for(let F=0;F<4;F++){const N=Il(f[F],.16);this.godRays.push(N);const G=new V(new wt(5.2,22),N);G.position.set((F-1.5)*3.1,7.6,-7.2),G.rotation.x=-.58,G.rotation.z=(F-1.5)*-.16,e.add(G)}for(const F of[-1,1])for(let G=0;G<18;G++){const W=G/17,q=Math.PI*(.14+W*.36),j=13.8-W*2.2,X=F*Math.cos(q)*j,ie=-Math.sin(q)*j+1.8,re=W*6.8+.2,fe=new V(new Ue(2.5,.34,1.05),h);fe.position.set(X,re,ie),fe.rotation.y=F*(q-Math.PI/2),e.add(fe);const Fe=new V(new Ue(1.15,.36,1.08),new Me({color:G%2===0?w.crimson:w.gold}));if(Fe.position.copy(fe.position),Fe.rotation.copy(fe.rotation),e.add(Fe),G%2===0){const Xe=new V(new Mt(.05,.06,1.15,6),c);Xe.position.set(X-F*.95,re+.65,ie),e.add(Xe)}}const M=new V(new Ue(9.6,.55,3.6),h);M.position.set(0,7,-11.4);const E=new V(new Ue(9.8,.16,3.8),c);E.position.set(0,7.32,-11.4),e.add(M,E);const y=this.engine.state.allSealsBroken(),C=this.engine.buildEyeOfVorath(1.65,{irisA:y?w.emerald:w.crimson,irisB:y?w.gold:w.ultraviolet});C.position.set(0,9.75,-12.6),C.userData.isVaultDoor=!0,e.add(C),this.vaultDoor=C,this.shadersToTick.push(C.userData.eyeMat,C.userData.oilMat),Ft.forEach((F,N)=>{const G=this.engine.state.data.sealsBroken.includes(F.id),W=new V(new Nt(.36,0),new Me({color:G?w.gold:F.accent}));W.position.set((N-1.5)*1.9,7.95,-9.9),W.userData.phase=N*1.4,this.flames.push(W),e.add(W)}),this.eyeGroup=this.engine.buildEyeOfVorath(1.42,{irisA:w.cyan,irisB:w.magenta}),this.eyeGroup.position.set(0,3.35,-1.8),e.add(this.eyeGroup),this.shadersToTick.push(this.eyeGroup.userData.eyeMat,this.eyeGroup.userData.oilMat),this.portals=[];for(const F of Ft){const N=new lt;N.position.set(F.portalPos[0],F.portalPos[1],F.portalPos[2]),N.rotation.y=F.portalRotY;const G=3.25,W=4.95;for(const de of[-1,1]){const ae=new V(new Mt(.18,.24,W,8),c);ae.position.set(de*(G/2+.14),0,0),N.add(ae);const Ee=new V(new Nt(.22,0),new Me({color:F.accent}));Ee.position.set(de*(G/2+.16),W*.25,.35),Ee.userData.phase=F.portalPos[0]+de,this.flames.push(Ee),N.add(Ee)}const q=new V(new st(G/2+.12,.14,10,28,Math.PI),c);q.position.set(0,W*.32,0),q.scale.set(1,1.15,1),N.add(q);const j=new V(new Nt(.35,0),new Me({color:F.secondary}));j.position.set(0,W*.68,.15),N.add(j);const X=new V(new Ue(G+1,.35,1.3),h);X.position.set(0,-W/2-.1,.2),N.add(X);const ie=this.engine.loadVideoTexture(F.fmv,F.mural),re=this.engine.state.data.sealsBroken.includes(F.id),fe=gm(ie,F.accent);fe.uniforms.uCleared.value=re?1:0,this.shadersToTick.push(fe);const Fe=this.engine.loadTexture(F.mural),Xe=new V(new wt(G-.08,W-.12),new Me({map:Fe,color:16777215}));Xe.position.z=-.06,N.add(Xe);const $=new V(new wt(G,W),fe);$.userData={wing:F,holoMat:fe,group:N},N.add($);const ne=new pt(F.accent,14,9,1.8);if(ne.position.set(0,.4,1.5),N.add(ne),re){const de=new V(new st(1.15,.055,8,32),new Me({color:w.gold}));de.position.set(0,.2,.18),N.add(de)}e.add(N),this.portals.push({wing:F,mesh:$,holoMat:fe,group:N,hoverVal:0})}for(const F of[-6.8,6.8]){const N=new lt;N.position.set(F,11.2,1.5);const G=new V(new st(1.9,.09,10,28),c);G.rotation.x=Math.PI/2,N.add(G);for(let W=0;W<6;W++){const q=W/6*Math.PI*2,j=new V(new on(.14,.46,5),new Me({color:W%2===0?w.cyan:w.magenta}));j.position.set(Math.cos(q)*1.9,.35,Math.sin(q)*1.9),j.userData.phase=W+F,this.flames.push(j),N.add(j)}e.add(N)}for(const F of[-1,1]){const N=this.engine.buildOilSlickSkeleton({scale:1.05,eyeColor:F<0?w.cyan:w.magenta,withScythe:!0,capeColor:F<0?w.cobalt:w.ultraviolet});N.position.set(F*6.8,.7,2.8),N.rotation.y=F*-.55,e.add(N),this.sentinels.push({mesh:N,side:F,baseY:.7}),this.shadersToTick.push(N.userData.oilMat)}const R=320,A=new Float32Array(R*3),P=new Float32Array(R*3),b=[w.gold,w.cyan,w.magenta,w.ultraviolet,w.emerald],x=new Se;for(let F=0;F<R;F++)A[F*3]=(Math.random()-.5)*32,A[F*3+1]=.6+Math.random()*17,A[F*3+2]=(Math.random()-.5)*28-2,x.setHex(b[F%b.length]),P[F*3]=x.r,P[F*3+1]=x.g,P[F*3+2]=x.b;const D=new Lt;D.setAttribute("position",new Kt(A,3)),D.setAttribute("color",new Kt(P,3)),this.dustPoints=new ah(D,new El({size:.16,vertexColors:!0,transparent:!0,opacity:.85,blending:Fn,depthWrite:!1})),e.add(this.dustPoints),this.tooltipEl&&this.tooltipEl.classList.remove("visible")}triggerGlideToWing(e){this.glideTarget||(this.glideTarget={type:"wing",wing:e,from:this.engine.camera.position.clone(),to:new L(e.portalPos[0]*.78,e.portalPos[1]+.15,e.portalPos[2]+1.4),lookAt:new L(e.portalPos[0],e.portalPos[1],e.portalPos[2]-2)},this.glideProgress=0,this.engine.audio.playSfx("burst",{volume:.65}),this.engine.kickFov(16),this.engine.flashScreen("rgba(0, 240, 255, 0.42)",260),this.tooltipEl&&this.tooltipEl.classList.remove("visible"))}onPointerMove(e,t){if(this.isTitleBackdrop||this.glideTarget)return;this.engine.raycaster.setFromCamera(t,this.engine.camera);const n=this.portals.map(r=>r.mesh),i=this.engine.raycaster.intersectObjects(n,!1);if(i.length){const r=i[0].object.userData.wing;if(this.hoveredWing=r,this.engine.canvas.style.cursor="pointer",this.tooltipEl){const a=this.engine.state.data.sealsBroken.includes(r.id),o=this.engine.state.data.wingRanks[r.id];this.tooltipEl.style.borderColor=r.accentHex,this.tooltipEl.innerHTML=`
          <div class="tt-roman" style="color:${r.accentHex}">WING ${r.roman} · ${a?`SEAL BROKEN (${o||"A"})`:"SEAL ACTIVE"}</div>
          <div class="tt-title">${r.name}: ${r.puzzleTitle}</div>
          <div class="tt-sub">${r.subtitle}</div>
          <div class="tt-cta">CLICK TO LAUNCH CORRIDOR CHASE &amp; BOSS</div>
        `,this.tooltipEl.style.left=`${Math.min(window.innerWidth-310,Math.max(20,e.clientX+20))}px`,this.tooltipEl.style.top=`${Math.min(window.innerHeight-150,Math.max(70,e.clientY-24))}px`,this.tooltipEl.classList.add("visible")}}else this.hoveredWing=null,this.engine.canvas.style.cursor="default",this.tooltipEl&&this.tooltipEl.classList.remove("visible")}onPointerDown(e,t){if(this.isTitleBackdrop||this.glideTarget)return;this.engine.raycaster.setFromCamera(t,this.engine.camera);const n=this.engine.raycaster.intersectObjects(this.portals.map(i=>i.mesh),!1);if(n.length){this.triggerGlideToWing(n[0].object.userData.wing);return}this.vaultDoor&&this.engine.state.allSealsBroken()&&this.engine.raycaster.intersectObject(this.vaultDoor,!0).length&&this.onEnterFinalVault&&(this.engine.audio.playSfx("portal",{volume:.85}),this.onEnterFinalVault())}onKeyDown(e){if(this.isTitleBackdrop||this.glideTarget)return;const t=["Digit1","Digit2","Digit3","Digit4"].indexOf(e.code);t!==-1&&Ft[t]&&this.triggerGlideToWing(Ft[t])}update(e,t){for(const n of this.shadersToTick)n.uniforms.uTime&&(n.uniforms.uTime.value=t);for(const n of this.godRays)n.uniforms.uTime.value=t;for(const n of this.portals){const i=this.hoveredWing&&this.hoveredWing.id===n.wing.id;n.hoverVal+=((i?1:0)-n.hoverVal)*Math.min(1,e*10),n.holoMat.uniforms.uHover.value=n.hoverVal,n.group.scale.setScalar(1+n.hoverVal*.045)}if(this.eyeGroup){if(this.eyeGroup.position.y=3.35+Math.sin(t*1.45)*.22,this.eyeGroup.userData.ringOuter.rotation.z=t*.35,this.eyeGroup.userData.ringTilt.rotation.y=-t*.72,this.engine.state.data.settings.eyeTracking){const n=this.isTitleBackdrop?Math.sin(t*.7)*.5:this.engine.pointer.x,i=this.isTitleBackdrop?Math.cos(t*.5)*.35:this.engine.pointer.y;this.eyeGroup.rotation.y+=(n*.42-this.eyeGroup.rotation.y)*Math.min(1,e*6),this.eyeGroup.rotation.x+=(-i*.24-this.eyeGroup.rotation.x)*Math.min(1,e*6),this.eyeGroup.userData.eyeMat.uniforms.uLook.value.set(n,i)}this.eyeGroup.userData.eyeMat.uniforms.uPupilScale.value=.95+Math.sin(t*2.6)*.09}this.vaultDoor&&(this.vaultDoor.userData.ringOuter.rotation.z=-t*.55,this.vaultDoor.userData.ringTilt.rotation.x=.4+Math.sin(t)*.25);for(const n of this.sentinels)n.mesh.position.y=n.baseY+Math.sin(t*1.9+n.side)*.18,n.mesh.rotation.y=n.side*-.5+Math.sin(t*.65+n.side)*.14,n.mesh.userData.heart.rotation.y=t*3;for(const n of this.flames){const i=n.userData.phase||0;n.rotation.y=t*2.2+i;const r=.88+Math.sin(t*7.5+i)*.16;n.scale.set(r,r*1.25,r)}if(this.dustPoints&&(this.dustPoints.rotation.y=t*.03,this.dustPoints.position.y=Math.sin(t*.4)*.35),this.glideTarget){this.glideProgress=Math.min(1,this.glideProgress+e*1.95);const n=1-Math.pow(1-this.glideProgress,3);if(this.engine.camera.position.lerpVectors(this.glideTarget.from,this.glideTarget.to,n),this.engine.camera.lookAt(this.glideTarget.lookAt),this.glideProgress>=1){const i=this.glideTarget.wing;this.glideTarget=null,this.onSelectWing&&this.onSelectWing(i)}return}if(this.isTitleBackdrop){const n=Math.sin(t*.22)*.44,i=13.8+Math.cos(t*.31)*1.4;this.engine.camera.position.set(Math.sin(n)*i,4.35+Math.sin(t*.42)*.65,Math.cos(n)*i-.5),this.engine.camera.lookAt(0,5.25,-6.2)}else{const n=6.5*e;(this.engine.keys.has("KeyW")||this.engine.keys.has("ArrowUp"))&&(this.camPos.z-=n),(this.engine.keys.has("KeyS")||this.engine.keys.has("ArrowDown"))&&(this.camPos.z+=n),(this.engine.keys.has("KeyA")||this.engine.keys.has("ArrowLeft"))&&(this.camPos.x-=n),(this.engine.keys.has("KeyD")||this.engine.keys.has("ArrowRight"))&&(this.camPos.x+=n),this.camPos.x=Math.max(-7.5,Math.min(7.5,this.camPos.x)),this.camPos.z=Math.max(4.8,Math.min(14.5,this.camPos.z));const i=-this.engine.pointer.x*.32,r=this.engine.pointer.y*.14;this.camYaw+=(i-this.camYaw)*Math.min(1,e*4.5),this.camPitch+=(r-this.camPitch)*Math.min(1,e*4.5),this.engine.camera.position.set(this.camPos.x+this.engine.pointer.x*.7,4.1+Math.sin(t*1.1)*.08,this.camPos.z);const a=Math.sin(this.camYaw)*-14+this.camPos.x*.35,o=4.6+this.camPitch*10;this.engine.camera.lookAt(a,o,-8.5)}}dispose(){this.engine.canvas.style.cursor="default",this.tooltipEl&&this.tooltipEl.classList.remove("visible")}}const Vn=[-3.1,0,3.1];class vm{constructor(e,t,{onComplete:n}={}){this.engine=e,this.wing=t,this.onComplete=n,this.diff=e.state.getDifficulty(),this.duration=this.diff.chaseDuration,this.speed=this.diff.chaseSpeed,this.timeLeft=this.duration,this.laneIndex=1,this.playerX=0,this.jumpY=0,this.jumpVel=0,this.hitsTaken=0,this.parries=0,this.bonusSeconds=0,this.invuln=0,this.finished=!1,this.arches=[],this.obstacles=[],this.wards=[],this.speedLines=[],this.shaders=[],this.spawnTimer=.85,this.endEye=null,this.hudEl=document.getElementById("mode-subhud")}init(e){this.root=e,this.engine.scene.background=new Se(w.obsidian),this.engine.scene.fog=new cn(w.plumVoid,.016),this.engine.baseFov=78,e.add(new Qn(this.wing.secondary,.7));const t=new pt(this.wing.accent,65,52,1.3);t.position.set(0,4.5,4),e.add(t);const n=new pt(w.gold,80,95,1.2);n.position.set(0,8,-55),e.add(n),this.floorMat=ei({tileScale:.34,accentA:this.wing.accent,accentB:this.wing.secondary,pulseSpeed:2.8}),this.shaders.push(this.floorMat);const i=new V(new wt(14,140),this.floorMat);i.rotation.x=-Math.PI/2,i.position.set(0,0,-56),e.add(i);for(let l=0;l<3;l++){const c=new V(new Ue(.11,.05,130),new Me({color:l===1?w.gold:w.cyan}));c.position.set(Vn[l],.03,-55),e.add(c)}const r=new rt({color:w.gold,emissive:this.wing.accent,emissiveIntensity:.35,metalness:.94,roughness:.16}),a=En({tint:this.wing.secondary,intensity:1.25,scale:.9});this.shaders.push(a);const o=16;for(let l=0;l<o;l++){const c=new lt,h=-l*8;c.position.z=h;for(const d of[-1,1]){const p=new V(new Ue(.9,10.5,.9),a);p.position.set(d*6.2,5.2,0),c.add(p);const g=new V(new Ue(.14,9.5,.16),new Me({color:l%2===0?this.wing.accent:w.cyan}));g.position.set(d*5.7,5,0),c.add(g);const _=new V(new wt(5.6,7.2),new Me({color:l%2===0?this.wing.secondary:w.ultraviolet,transparent:!0,opacity:.19,side:xt,blending:Fn}));_.position.set(d*6.7,5.2,-4),_.rotation.y=d*-Math.PI/2,c.add(_)}const u=new V(new st(6.2,.34,8,22,Math.PI),r);u.position.y=8.4,u.scale.set(1,.55,1),c.add(u),e.add(c),this.arches.push(c)}for(let l=0;l<48;l++){const c=new V(new Ue(.05,.05,4.5+Math.random()*5),new Me({color:l%3===0?w.gold:l%2===0?w.cyan:this.wing.accent,transparent:!0,opacity:.72})),h=Math.random()*Math.PI*2,u=4.4+Math.random()*3;c.position.set(Math.cos(h)*u,4.2+Math.sin(h)*3.6,-Math.random()*90),e.add(c),this.speedLines.push(c)}this.endEye=this.engine.buildEyeOfVorath(4.2,{irisA:this.wing.accent,irisB:this.wing.secondary}),this.endEye.position.set(0,4.8,-112),e.add(this.endEye),this.shaders.push(this.endEye.userData.eyeMat,this.endEye.userData.oilMat),this.runnerMarker=new V(new Jn(.55,.78,24),new Me({color:w.cyan,side:xt})),this.runnerMarker.rotation.x=-Math.PI/2,this.runnerMarker.position.set(0,.08,-2.5),e.add(this.runnerMarker),this._spawnWave(-38,"ward_and_door"),this._spawnWave(-66,"pendulum"),this._spawnWave(-92,"skeleton"),this._renderSubHud(),this.engine.audio.playMusic("action"),this.engine.host.taunt("chaseStart",{cooldown:.5,mood:"intro",duration:3.6})}_spawnWave(e=-98,t=null){const n=["door","pendulum","scythe","skeleton","ward_and_door"],i=t||n[Math.floor(Math.random()*n.length)];if(i==="door"||i==="ward_and_door"){const r=Math.floor(Math.random()*3);for(let a=0;a<3;a++){if(a===r)continue;const o=new lt,l=new V(new Ue(2.65,5.4,.65),new rt({color:w.plumVoid,emissive:w.crimson,emissiveIntensity:.45,metalness:.85,roughness:.2}));l.position.y=2.7;const c=new V(new Ue(2.78,5.55,.2),new Me({color:w.crimson,wireframe:!0}));c.position.y=2.7;const h=new V(new Nt(.42,0),new Me({color:w.gold}));h.position.set(0,2.5,.42),o.add(l,c,h),o.position.set(Vn[a],0,e),this.root.add(o),this.obstacles.push({kind:"lane_block",lane:a,mesh:o,hit:!1})}(i==="ward_and_door"||Math.random()<.55)&&this._spawnWard(r,e-3)}else if(i==="scythe"){const r=new lt,a=new V(new Ue(10.6,.36,.55),new Me({color:w.acidLime}));a.position.y=1.05;const o=new V(new Ue(10.8,.14,.72),new Me({color:w.opticWhite}));o.position.y=1.05,r.add(a,o),r.position.set(0,0,e),this.root.add(r),this.obstacles.push({kind:"low_scythe",mesh:r,hit:!1})}else if(i==="pendulum"){const r=new lt;r.position.set(0,9.6,e);const a=new V(new Mt(.11,.11,7.6,8),new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.5,metalness:.96,roughness:.14}));a.position.y=-3.8;const o=new V(new st(1.45,.18,8,22,Math.PI),new Me({color:w.gold}));o.position.y=-7.2,o.rotation.z=Math.PI;const l=new V(new Ue(2.6,.65,.25),new Me({color:w.magenta}));l.position.y=-7.8,r.add(a,o,l),this.root.add(r),this.obstacles.push({kind:"pendulum",mesh:r,phase:Math.random()*Math.PI*2,swingSpeed:2.8,hit:!1}),Math.random()<.65&&this._spawnWard(Math.floor(Math.random()*3),e-6)}else if(i==="skeleton"){const r=Math.floor(Math.random()*3),a=this.engine.buildOilSlickSkeleton({scale:1.45,eyeColor:w.crimson,withScythe:!0,capeColor:this.wing.secondary});a.position.set(Vn[r],.25,e),this.root.add(a),this.shaders.push(a.userData.oilMat),this.obstacles.push({kind:"lane_block",lane:r,mesh:a,hit:!1});const o=(r+1+Math.floor(Math.random()*2))%3;this._spawnWard(o,e)}}_spawnWard(e,t){const n=new lt,i=new V(new Nt(.95,0),new Me({color:w.cyan})),r=new V(new st(1.28,.08,8,28),new Me({color:w.gold}));n.add(i,r),n.position.set(Vn[e],2.55,t),i.userData.wardRef=n,this.root.add(n),this.wards.push({lane:e,mesh:n,prism:i,halo:r,shattered:!1})}_tryParryNearest(e=null){let t=null;if(e)t=this.wards.find(r=>!r.shattered&&r.mesh===e&&r.mesh.position.z>-45);else{let r=-1/0;for(const a of this.wards){if(a.shattered)continue;const o=a.mesh.position.z;o>-28&&o<4.5&&o>r&&(r=o,t=a)}}if(!t)return!1;t.shattered=!0;const n=t.mesh.position.clone();this.root.remove(t.mesh),this.parries++,this.bonusSeconds+=4,this.engine.state.data.parriesTotal++;const i=this.engine.state.addScore(250,1,18);return this.engine.audio.playSfx("slash",{volume:.72,rate:1.15}),this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(n,{color:w.cyan,secondaryColor:w.gold,count:28,speed:11,scale:1.3}),this.engine.addHitStop(.032),this.engine.addShake(.22),this.engine.kickFov(6),this.engine.flashScreen("rgba(0, 240, 255, 0.32)",160),this.engine.spawnFloatingText(`PARRY! +${i} · +4s`,n,"#00F0FF","lg"),this.engine.host.taunt("chaseParry",{cooldown:4.5,mood:"combo"}),this._renderSubHud(),!0}onKeyDown(e){this.finished||(e.code==="KeyA"||e.code==="ArrowLeft"?(this.laneIndex=Math.max(0,this.laneIndex-1),this.engine.audio.playTone(340,.08,"triangle",.12)):e.code==="KeyD"||e.code==="ArrowRight"?(this.laneIndex=Math.min(2,this.laneIndex+1),this.engine.audio.playTone(390,.08,"triangle",.12)):(e.code==="Space"||e.code==="KeyW"||e.code==="ArrowUp")&&this.jumpY<=.05?(e.preventDefault(),this.jumpVel=14.2,this.engine.audio.playTone(520,.14,"sine",.18),this.engine.kickFov(4)):(e.code==="KeyE"||e.code==="KeyF")&&this._tryParryNearest())}onPointerDown(e,t){if(this.finished)return;this.engine.raycaster.setFromCamera(t,this.engine.camera);const n=this.wards.filter(r=>!r.shattered).map(r=>r.prism),i=this.engine.raycaster.intersectObjects(n,!1);if(i.length){this._tryParryNearest(i[0].object.userData.wardRef);return}t.x<-.28?this.laneIndex=0:t.x>.28?this.laneIndex=2:this.laneIndex=1,this._tryParryNearest()}_takeHit(e){this.invuln>0||(this.invuln=.85,this.hitsTaken++,this.engine.state.breakCombo(18),this.engine.audio.playSfx("impact",{volume:.9,rate:.85}),this.engine.addHitStop(.065),this.engine.addShake(.68),this.engine.kickFov(-8),this.engine.flashScreen("rgba(255, 17, 51, 0.56)",280),this.engine.spawnBurst(e,{color:w.crimson,secondaryColor:w.gold,count:26,speed:9}),this.engine.spawnFloatingText("IMPACT! COMBO LOST",e,"#FF1133","lg"),this.engine.host.taunt("chaseHit",{cooldown:3.5,mood:"danger"}),this._renderSubHud())}_renderSubHud(){if(!this.hudEl)return;const e=Math.max(0,Math.min(100,(this.duration-this.timeLeft)/this.duration*100));this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">CORRIDOR BLITZ</span>
          <span class="v">${this.wing.name}</span>
        </div>
        <div class="subhud-bar-wrap">
          <div class="subhud-bar-fill" style="width:${e.toFixed(1)}%"></div>
          <span class="subhud-bar-label">APPROACH ${this.timeLeft.toFixed(1)}s</span>
        </div>
        <div class="subhud-pill">
          <span class="k">PARRIES</span>
          <span class="v text-cyan">${this.parries} (+${this.bonusSeconds}s)</span>
        </div>
        <div class="subhud-pill">
          <span class="k">HITS</span>
          <span class="v ${this.hitsTaken===0?"text-lime":"text-crimson"}">${this.hitsTaken}</span>
        </div>
      </div>
      <div class="controls-ribbon">
        <span><kbd>A</kbd>/<kbd>D</kbd> LANE SHIFT</span>
        <span><kbd>SPACE</kbd> JUMP LIME SCYTHE</span>
        <span><kbd>E</kbd> / CLICK PARRY CYAN WARD</span>
      </div>
    `}update(e,t){if(this.finished)return;this.timeLeft=Math.max(0,this.timeLeft-e),this.invuln=Math.max(0,this.invuln-e);const n=1-this.timeLeft/this.duration,i=this.speed*(1+n*.35);for(const o of this.shaders)o.uniforms.uTime&&(o.uniforms.uTime.value=t);for(const o of this.arches)o.position.z+=i*e,o.position.z>10&&(o.position.z-=128);for(const o of this.speedLines)o.position.z+=i*1.9*e,o.position.z>6&&(o.position.z-=96);this.endEye&&(this.endEye.position.z=-112+Math.pow(n,2.2)*92,this.endEye.userData.ringOuter.rotation.z=t*1.8),this.spawnTimer-=e,this.spawnTimer<=0&&this.timeLeft>2.4&&(this._spawnWave(-102),this.spawnTimer=Math.max(.68,(1.28-n*.32)*this.diff.hazardRate));const a=(Vn[this.laneIndex]-this.playerX)*Math.min(1,e*15);this.playerX+=a,(this.jumpY>0||this.jumpVel>0)&&(this.jumpY+=this.jumpVel*e,this.jumpVel-=38*e,this.jumpY<=0&&(this.jumpY=0,this.jumpVel=0)),this.runnerMarker.position.x=this.playerX;for(let o=this.obstacles.length-1;o>=0;o--){const l=this.obstacles[o];l.mesh.position.z+=i*e;const c=l.mesh.position.z;if(l.kind==="pendulum"){const h=Math.sin(t*l.swingSpeed+l.phase)*.62;l.mesh.rotation.z=h;const u=Math.sin(h)*7.6;!l.hit&&c>-.6&&c<1.8&&Math.abs(u-this.playerX)<1.75&&(l.hit=!0,this._takeHit(new L(u,2,0)))}else if(l.kind==="low_scythe"){if(!l.hit&&c>-.6&&c<1.6&&this.jumpY<1.05)l.hit=!0,this._takeHit(new L(this.playerX,1.2,0));else if(!l.hit&&c>=1.6){l.hit=!0;const h=this.engine.state.addScore(120,1,8);this.engine.spawnFloatingText(`VAULT +${h}`,new L(this.playerX,2.5,-2),"#39FF14","sm")}}else l.kind==="lane_block"&&!l.hit&&c>-.7&&c<1.7&&Math.abs(Vn[l.lane]-this.playerX)<1.42&&(l.hit=!0,this._takeHit(new L(this.playerX,2.2,0)));c>10&&(this.root.remove(l.mesh),this.obstacles.splice(o,1))}for(let o=this.wards.length-1;o>=0;o--){const l=this.wards[o];if(l.shattered){this.wards.splice(o,1);continue}l.mesh.position.z+=i*e,l.prism.rotation.y=t*4.5,l.prism.rotation.x=t*2.5,l.halo.rotation.z=-t*3.2;const c=l.mesh.position.z;if(c>-1&&c<2.2&&Math.abs(Vn[l.lane]-this.playerX)<1.45){this._tryParryNearest(l.mesh);continue}c>9&&(this.root.remove(l.mesh),this.wards.splice(o,1))}if(this.engine.camera.position.set(this.playerX,2.65+this.jumpY+Math.sin(t*15)*.08,2.4),this.engine.camera.lookAt(this.playerX*.65,2.6+this.jumpY*.35,-36),this.engine.camera.rotation.z=-a*.14,this._renderSubHud(),this.timeLeft<=0){this.finished=!0;const o=this.hitsTaken===0;o&&(this.bonusSeconds+=8,this.engine.state.addScore(600,2,25),this.engine.spawnFloatingText("FLAWLESS ENTRY! +8s BOSS TIME",null,"#FFD700","lg")),this.engine.state.data.bonusSeconds=this.bonusSeconds,this.engine.audio.playSfx("burst",{volume:.8}),this.engine.flashScreen("rgba(255, 215, 0, 0.55)",320),this.onComplete&&this.onComplete({parries:this.parries,hitsTaken:this.hitsTaken,bonusSeconds:this.bonusSeconds,flawless:o})}}dispose(){this.hudEl&&(this.hudEl.innerHTML="")}}const ot=4.6,xm=[[1,1,1,1,1,1,1,1,1],[1,2,0,5,1,5,0,0,1],[1,1,1,4,1,0,1,0,1],[1,5,0,0,0,0,1,5,1],[1,0,1,1,4,1,1,0,1],[1,0,0,5,0,0,4,0,1],[1,1,1,0,1,0,1,1,1],[1,5,0,0,1,0,5,3,1],[1,1,1,1,1,1,1,1,1]],Mm=[[1,1,1,1,1,1,1,1,1,1,1],[1,2,0,5,4,0,0,5,1,0,1],[1,0,1,1,1,0,1,0,1,0,1],[1,5,0,0,1,5,1,0,4,0,1],[1,1,1,0,4,0,1,1,1,5,1],[1,5,0,0,1,0,0,5,0,0,1],[1,0,1,4,1,1,1,0,1,0,1],[1,0,0,5,0,0,4,0,1,5,1],[1,1,1,1,1,0,1,0,0,3,1],[1,1,1,1,1,1,1,1,1,1,1]];class ym{constructor(e,t,{isFinal:n=!1,onEscaped:i}={}){this.engine=e,this.wing=t,this.isFinal=n,this.onEscaped=i,this.diff=e.state.getDifficulty(),this.grid=(n?Mm:xm).map(r=>[...r]),this.rows=this.grid.length,this.cols=this.grid[0].length,this.playerPos=new L,this.exitPos=new L,this.reaperPos=new L,this.yaw=-Math.PI/2,this.dashEnergy=100,this.flashCooldown=0,this.reaperStun=0,this.timeLeft=n?58:42,this.shardsCollected=0,this.gatesSmashed=0,this.caughtCount=0,this.finished=!1,this.heartbeatTimer=0,this.isDragging=!1,this.lastDragX=0,this.wallBoxes=[],this.gates=[],this.shards=[],this.shaders=[],this.exitEye=null,this.reaperMesh=null,this.hudEl=document.getElementById("mode-subhud"),this.proximityEl=document.getElementById("stalker-vignette")}_gridToWorld(e,t){return new L(t*ot,0,e*ot)}init(e){this.root=e,this.engine.scene.background=new Se(w.obsidian),this.engine.scene.fog=new cn(1769492,.048),this.engine.baseFov=74,e.add(new Qn(w.crimson,.48)),this.torchLight=new pt(w.gold,42,24,1.4),e.add(this.torchLight),this.reaperLight=new pt(w.crimson,55,22,1.3),e.add(this.reaperLight);const t=this.cols*ot,n=this.rows*ot;this.floorMat=ei({tileScale:.45,accentA:w.crimson,accentB:this.isFinal?w.gold:this.wing.accent,pulseSpeed:3.4}),this.floorMat.uniforms.uDanger.value=.85,this.shaders.push(this.floorMat);const i=new V(new wt(t+10,n+10),this.floorMat);i.rotation.x=-Math.PI/2,i.position.set(t/2-ot/2,0,n/2-ot/2),e.add(i);const r=new V(new wt(t+10,n+10),new Me({color:w.plumVoid}));r.rotation.x=Math.PI/2,r.position.set(t/2-ot/2,5.4,n/2-ot/2),e.add(r);const a=En({tint:w.crimson,intensity:1.05,scale:.55});this.shaders.push(a);const o=new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.45,metalness:.94,roughness:.16}),l=new Ue(ot,5.4,ot),c=new Ue(ot+.04,.22,ot+.04);let h=[1,1],u=[this.rows-2,this.cols-2];for(let g=0;g<this.rows;g++)for(let _=0;_<this.cols;_++){const m=this.grid[g][_],f=this._gridToWorld(g,_);if(m===1){const M=new V(l,a);M.position.set(f.x,2.7,f.z),e.add(M);const E=new V(c,o);E.position.set(f.x,4.9,f.z);const y=new V(c,o);y.position.set(f.x,.14,f.z),e.add(E,y),this.wallBoxes.push({r:g,c:_,x:f.x,z:f.z,half:ot*.5})}else if(m===2)h=[g,_],this.playerPos.set(f.x,1.9,f.z);else if(m===3)u=[g,_],this.exitPos.set(f.x,2.4,f.z);else if(m===4){const M=new lt,E=this.grid[g][_-1]===1&&this.grid[g][_+1]===1,y=new V(new Ue(E?ot*.92:.22,4.4,E?.22:ot*.92),new Me({color:w.cyan,transparent:!0,opacity:.48}));y.position.y=2.2;const C=new V(new Ue(E?ot*.94:.28,4.45,E?.28:ot*.94),new Me({color:w.opticWhite,wireframe:!0}));C.position.y=2.2,M.add(y,C),M.position.set(f.x,0,f.z),e.add(M),this.gates.push({mesh:M,x:f.x,z:f.z,smashed:!1})}else if(m===5){const M=new V(new Nt(.46,0),new Me({color:w.gold}));M.position.set(f.x,1.55,f.z);const E=new V(new st(.68,.05,8,20),new Me({color:w.cyan}));M.add(E),e.add(M),this.shards.push({mesh:M,x:f.x,z:f.z,collected:!1})}}const d=this._bfsPath(h,u);for(let g=0;g<d.length-1;g++){const _=this._gridToWorld(d[g][0],d[g][1]),m=this._gridToWorld(d[g+1][0],d[g+1][1]),f=new V(new on(.36,.85,3),new Me({color:this.isFinal?w.gold:w.emerald,transparent:!0,opacity:.85}));f.position.set((_.x+m.x)*.5,.08,(_.z+m.z)*.5),f.rotation.x=Math.PI/2,f.rotation.z=-Math.atan2(m.x-_.x,m.z-_.z),e.add(f)}this.exitEye=this.engine.buildEyeOfVorath(1.85,{irisA:w.emerald,irisB:w.gold}),this.exitEye.position.copy(this.exitPos),e.add(this.exitEye);const p=new pt(w.emerald,60,26,1.3);p.position.copy(this.exitPos),e.add(p),this.shaders.push(this.exitEye.userData.eyeMat,this.exitEye.userData.oilMat),this.reaperMesh=this.engine.buildOilSlickSkeleton({scale:1.52,eyeColor:w.crimson,withScythe:!0,capeColor:w.crimson}),this.reaperPos.set(this.playerPos.x-ot*.2,.3,this.playerPos.z+ot*2.4),this.reaperMesh.position.copy(this.reaperPos),e.add(this.reaperMesh),this.shaders.push(this.reaperMesh.userData.oilMat),this._renderSubHud(),this.engine.audio.playMusic("action"),this.engine.host.taunt("escapeStart",{cooldown:.5,mood:"danger",duration:4.4})}_bfsPath(e,t){const n=(l,c)=>`${l},${c}`,i=[e],r=new Map([[n(e[0],e[1]),null]]);for(;i.length;){const[l,c]=i.shift();if(l===t[0]&&c===t[1])break;for(const[h,u]of[[0,1],[1,0],[0,-1],[-1,0]]){const d=l+h,p=c+u;if(d<0||d>=this.rows||p<0||p>=this.cols||this.grid[d][p]===1)continue;const g=n(d,p);r.has(g)||(r.set(g,[l,c]),i.push([d,p]))}}const a=[];let o=t;for(;o;)a.push(o),o=r.get(n(o[0],o[1]));return a.reverse()}_canStandAt(e,t,n=.72){for(const i of this.wallBoxes)if(Math.abs(e-i.x)<i.half+n&&Math.abs(t-i.z)<i.half+n)return!1;return!0}triggerPrismFlash(){this.flashCooldown>0||this.finished||(this.flashCooldown=6.5,this.reaperStun=3.2,this.engine.audio.playSfx("burst",{volume:.85,rate:1.25}),this.engine.flashScreen("rgba(0, 240, 255, 0.62)",260),this.engine.addShake(.32),this.engine.kickFov(10),this.engine.spawnBurst(this.reaperPos.clone().add(new L(0,2.2,0)),{color:w.cyan,secondaryColor:w.opticWhite,count:34,speed:10}),this.engine.spawnFloatingText("PRISM FLASH! REAPER STUNNED 3.2s",null,"#00F0FF","lg"),this.engine.state.addScore(180,1,10))}onPointerDown(e){this.isDragging=!0,this.lastDragX=e.clientX}onPointerMove(e){if(!this.isDragging)return;const t=e.clientX-this.lastDragX;this.lastDragX=e.clientX,this.yaw-=t*.0065}onPointerUp(){this.isDragging=!1}onKeyDown(e){e.code==="Space"&&(e.preventDefault(),this.triggerPrismFlash())}_drawMinimap(){const e=document.getElementById("escape-minimap");if(!e)return;const t=e.getContext("2d"),n=12;e.width=this.cols*n,e.height=this.rows*n,t.fillStyle="#050508",t.fillRect(0,0,e.width,e.height);for(let a=0;a<this.rows;a++)for(let o=0;o<this.cols;o++){const l=this.grid[a][o];l===1?(t.fillStyle="#2B0057",t.fillRect(o*n,a*n,n-1,n-1)):l===3&&(t.fillStyle="#00FF88",t.fillRect(o*n+1,a*n+1,n-2,n-2))}t.fillStyle="#FFD700";for(const a of this.shards)a.collected||t.fillRect(a.x/ot*n+3,a.z/ot*n+3,5,5);t.fillStyle=this.reaperStun>0?"#00F0FF":"#FF1133",t.beginPath(),t.arc((this.reaperPos.x/ot+.5)*n,(this.reaperPos.z/ot+.5)*n,4.4,0,Math.PI*2),t.fill();const i=(this.playerPos.x/ot+.5)*n,r=(this.playerPos.z/ot+.5)*n;t.fillStyle="#FFFFFF",t.beginPath(),t.arc(i,r,4,0,Math.PI*2),t.fill(),t.strokeStyle="#00F0FF",t.lineWidth=2,t.beginPath(),t.moveTo(i,r),t.lineTo(i-Math.sin(this.yaw)*8,r-Math.cos(this.yaw)*8),t.stroke()}_renderSubHud(){if(!this.hudEl)return;const e=Math.hypot(this.exitPos.x-this.playerPos.x,this.exitPos.z-this.playerPos.z),t=Math.hypot(this.reaperPos.x-this.playerPos.x,this.reaperPos.z-this.playerPos.z),n=this.flashCooldown<=0;if(!document.getElementById("escape-minimap"))this.hudEl.innerHTML=`
        <div class="subhud-strip escape-alert" style="--wing-accent:#FF1133">
          <div class="subhud-pill">
            <span class="k">${this.isFinal?"FINAL GRAND ESCAPE":"BREACH ESCAPE"}</span>
            <span class="v text-crimson" id="esc-clock">${this.timeLeft.toFixed(1)}s</span>
          </div>
          <div class="subhud-pill">
            <span class="k">EXIT EYE</span>
            <span class="v text-emerald" id="esc-exit">${e.toFixed(0)}m</span>
          </div>
          <div class="subhud-pill">
            <span class="k">REAPER</span>
            <span class="v text-crimson" id="esc-reaper">${t.toFixed(0)}m</span>
          </div>
          <div class="subhud-pill">
            <span class="k">DASH</span>
            <span class="v text-gold" id="esc-dash">${Math.round(this.dashEnergy)}%</span>
          </div>
          <div class="subhud-pill">
            <span class="k">PRISM FLASH</span>
            <span class="v text-cyan" id="esc-flash">READY</span>
          </div>
          <div class="subhud-pill">
            <span class="k">SHARDS</span>
            <span class="v text-gold" id="esc-shards">0</span>
          </div>
        </div>
        <div class="minimap-frame">
          <canvas id="escape-minimap"></canvas>
          <div class="minimap-legend"><span style="color:#00FF88">■ EXIT</span> <span style="color:#FF1133">● REAPER</span></div>
        </div>
        <div class="controls-ribbon">
          <span><kbd>W/A/S/D</kbd> SPRINT</span>
          <span><kbd>Q</kbd>/<kbd>E</kbd> OR DRAG TURN</span>
          <span><kbd>SHIFT</kbd> DASH</span>
          <span><kbd>SPACE</kbd> PRISM FLASH STUN</span>
        </div>
      `;else{const i=document.getElementById("esc-clock"),r=document.getElementById("esc-exit"),a=document.getElementById("esc-reaper"),o=document.getElementById("esc-dash"),l=document.getElementById("esc-flash"),c=document.getElementById("esc-shards");i&&(i.textContent=`${this.timeLeft.toFixed(1)}s`),r&&(r.textContent=`${e.toFixed(0)}m`),a&&(a.textContent=this.reaperStun>0?`STUN ${this.reaperStun.toFixed(1)}s`:`${t.toFixed(0)}m`),o&&(o.textContent=`${Math.round(this.dashEnergy)}%`),l&&(l.textContent=n?"READY [SPACE]":`${this.flashCooldown.toFixed(1)}s`),c&&(c.textContent=`${this.shardsCollected}`)}this._drawMinimap()}update(e,t){if(this.finished)return;this.timeLeft=Math.max(0,this.timeLeft-e),this.flashCooldown=Math.max(0,this.flashCooldown-e),this.reaperStun=Math.max(0,this.reaperStun-e);for(const m of this.shaders)m.uniforms.uTime&&(m.uniforms.uTime.value=t);const n=2.45;(this.engine.keys.has("KeyQ")||this.engine.keys.has("ArrowLeft"))&&(this.yaw+=n*e),(this.engine.keys.has("KeyE")||this.engine.keys.has("ArrowRight"))&&(this.yaw-=n*e);const i=new L(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),r=new L(Math.cos(this.yaw),0,-Math.sin(this.yaw)),a=new L;(this.engine.keys.has("KeyW")||this.engine.keys.has("ArrowUp"))&&a.add(i),(this.engine.keys.has("KeyS")||this.engine.keys.has("ArrowDown"))&&a.sub(i),this.engine.keys.has("KeyD")&&a.add(r),this.engine.keys.has("KeyA")&&a.sub(r);const l=(this.engine.keys.has("ShiftLeft")||this.engine.keys.has("ShiftRight"))&&a.lengthSq()>0&&this.dashEnergy>2;l?(this.dashEnergy=Math.max(0,this.dashEnergy-46*e),this.engine.fovOffset+=(11-this.engine.fovOffset)*Math.min(1,e*8)):this.dashEnergy=Math.min(100,this.dashEnergy+18*e);const c=l?11.8:7.4;if(a.lengthSq()>0){a.normalize().multiplyScalar(c*e);const m=this.playerPos.x+a.x,f=this.playerPos.z+a.z;this._canStandAt(m,this.playerPos.z)&&(this.playerPos.x=m),this._canStandAt(this.playerPos.x,f)&&(this.playerPos.z=f)}for(const m of this.gates)if(!m.smashed&&Math.hypot(this.playerPos.x-m.x,this.playerPos.z-m.z)<2.2){m.smashed=!0,this.gatesSmashed++,this.root.remove(m.mesh),this.engine.audio.playSfx("slash",{volume:.78,rate:.95}),this.engine.addShake(.3),this.engine.kickFov(6),this.engine.spawnBurst(new L(m.x,2.1,m.z),{color:w.cyan,secondaryColor:w.opticWhite,count:34,speed:11,scale:1.4});const f=this.engine.state.addScore(150,1,10);this.engine.spawnFloatingText(`MIRROR SHATTER +${f}`,null,"#00F0FF","md")}for(const m of this.shards)if(!m.collected&&(m.mesh.rotation.y=t*3,m.mesh.position.y=1.55+Math.sin(t*4+m.x)*.22,Math.hypot(this.playerPos.x-m.x,this.playerPos.z-m.z)<1.85)){m.collected=!0,this.shardsCollected++,this.dashEnergy=Math.min(100,this.dashEnergy+45),this.flashCooldown=Math.max(0,this.flashCooldown-2),this.root.remove(m.mesh),this.engine.audio.playComboChime(this.engine.state.data.combo+2),this.engine.spawnBurst(new L(m.x,1.6,m.z),{color:w.gold,secondaryColor:w.cyan,count:18,speed:7});const f=this.engine.state.addScore(300,1,14);this.engine.spawnFloatingText(`SOUL SHARD +${f}`,null,"#FFD700","md")}const h=this.playerPos.x-this.reaperPos.x,u=this.playerPos.z-this.reaperPos.z,d=Math.hypot(h,u);if(this.reaperStun<=0&&d>.1){const m=this.diff.stalkerSpeed*(this.isFinal?1.12:1);this.reaperPos.x+=h/d*m*e,this.reaperPos.z+=u/d*m*e}this.reaperMesh.position.set(this.reaperPos.x,.35+Math.sin(t*4.5)*.28,this.reaperPos.z),this.reaperMesh.lookAt(this.playerPos.x,1.8,this.playerPos.z),this.reaperMesh.userData.oilMat.uniforms.uAlert.value=this.reaperStun>0?0:.65+Math.sin(t*12)*.35,this.reaperLight.position.set(this.reaperPos.x,2.8,this.reaperPos.z),this.reaperLight.color.setHex(this.reaperStun>0?w.cyan:w.crimson);const p=Math.max(0,Math.min(1,1-(d-2)/14));if(this.proximityEl&&(this.proximityEl.style.opacity=(p*.92).toFixed(2)),this.heartbeatTimer-=e,p>.2&&this.heartbeatTimer<=0&&(this.engine.audio.playHeartbeat(p*.85),this.heartbeatTimer=Math.max(.32,.98-p*.62)),d<1.55&&this.reaperStun<=0&&(this.caughtCount++,this.reaperStun=2.6,this.reaperPos.set(this.playerPos.x-h/Math.max(.1,d)*7.5,.3,this.playerPos.z-u/Math.max(.1,d)*7.5),this.timeLeft=Math.max(5,this.timeLeft-5),this.engine.state.breakCombo(25),this.engine.audio.playSfx("impact",{volume:1,rate:.68}),this.engine.addShake(.9),this.engine.addHitStop(.08),this.engine.flashScreen("rgba(255, 17, 51, 0.78)",380),this.engine.spawnFloatingText("REAPER STRIKE! -5s",null,"#FF1133","lg"),this.engine.host.taunt("escapeCaught",{cooldown:3,mood:"danger"})),this.exitEye.lookAt(this.playerPos.x,2.2,this.playerPos.z),this.exitEye.userData.ringOuter.rotation.z=t*2.4,Math.hypot(this.exitPos.x-this.playerPos.x,this.exitPos.z-this.playerPos.z)<2.6){this.finished=!0,this.engine.state.data.escapesCleared++;const m=Math.round(this.timeLeft*35),f=this.engine.state.addScore(900+m,3,40);this.engine.audio.playSfx("portal",{volume:.95,rate:1.15}),this.engine.flashScreen("rgba(0, 255, 136, 0.65)",420),this.engine.spawnFloatingText(`ESCAPED! +${f}`,null,"#00FF88","lg"),this.proximityEl&&(this.proximityEl.style.opacity="0"),this.onEscaped&&this.onEscaped({timeLeft:this.timeLeft,shardsCollected:this.shardsCollected,gatesSmashed:this.gatesSmashed,caughtCount:this.caughtCount,timedOut:!1});return}if(this.timeLeft<=0){this.finished=!0,this.proximityEl&&(this.proximityEl.style.opacity="0"),this.onEscaped&&this.onEscaped({timeLeft:0,shardsCollected:this.shardsCollected,gatesSmashed:this.gatesSmashed,caughtCount:this.caughtCount,timedOut:!0});return}const _=a.lengthSq()>0?Math.sin(t*(l?18:12))*.14:Math.sin(t*2.2)*.03;this.engine.camera.position.set(this.playerPos.x,2+_,this.playerPos.z),this.engine.camera.lookAt(this.playerPos.x-Math.sin(this.yaw)*10,1.95+_*.3,this.playerPos.z-Math.cos(this.yaw)*10),this.torchLight.position.set(this.playerPos.x,2.5,this.playerPos.z),this._renderSubHud()}dispose(){this.hudEl&&(this.hudEl.innerHTML=""),this.proximityEl&&(this.proximityEl.style.opacity="0")}}function Bs(s=1337){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function xr(s,e){for(let t=s.length-1;t>0;t--){const n=Math.floor(e()*(t+1));[s[t],s[n]]=[s[n],s[t]]}return s}function Sm(s,e){if(!s.length)return!1;const t=new Set(s),n=new Set([s[0]]),i=[s[0]];for(;i.length;){const r=i.shift(),a=Math.floor(r/e),o=r%e,l=[a>0?r-e:-1,r+e,o>0?r-1:-1,o<e-1?r+1:-1];for(const c of l)t.has(c)&&!n.has(c)&&(n.add(c),i.push(c))}return n.size===t.size}function Vi(s,e,t){const n=Math.floor(s/t),i=s%t,r=[];return n>0&&r.push(s-t),n<e-1&&r.push(s+t),i>0&&r.push(s-1),i<t-1&&r.push(s+1),r}function Em(s=1,e=Date.now()){const t=Bs(e),n=4,i=s===1?4:5,r=s===1?4:5,a=n*i/r,o=s===1?{skull:2,crown:1,grave:1}:{skull:2,crown:2,grave:1},l=n*i;let c=null;for(let p=0;p<250&&!c;p++){const g=new Int8Array(l).fill(-1),_=[];let m=!0;for(let f=0;f<a;f++){let M=-1,E=99;const y=[];for(let R=0;R<l;R++)if(g[R]===-1){const A=Vi(R,n,i).filter(P=>g[P]===-1).length;A<E?(E=A,y.length=0,y.push(R)):A===E&&y.push(R)}if(!y.length){m=!1;break}M=y[Math.floor(t()*y.length)];const C=[M];for(g[M]=f;C.length<r;){const R=new Set;for(const b of C)for(const x of Vi(b,n,i))g[x]===-1&&R.add(x);if(!R.size){m=!1;break}const A=Array.from(R);xr(A,t),A.sort((b,x)=>{const D=Vi(b,n,i).filter(N=>g[N]===-1).length,F=Vi(x,n,i).filter(N=>g[N]===-1).length;return D-F});const P=t()<.72?A[0]:A[Math.min(1,A.length-1)];g[P]=f,C.push(P)}if(!m)break;_.push(C)}m&&_.length===a&&(c=_)}if(!c){c=[];for(let p=0;p<n;p++){const g=[];for(let _=0;_<i;_++)g.push(p*i+_);c.push(g)}}const h=new Array(l),u=[];for(const[p,g]of Object.entries(o))for(let _=0;_<g;_++)u.push(p);for(const p of c){const g=xr([...u],t);for(let _=0;_<p.length;_++)h[p[_]]=g[_]}const d=new Set;if(s>=2){const p=xr(Array.from({length:l},(g,_)=>_),t);d.add(p[0]),d.add(p[1])}return{phase:s,rows:n,cols:i,sliceSize:r,sliceCount:a,quota:o,symbols:h,solutionSlices:c,candles:Array.from(d),acid:new Array(l).fill(!1),sliced:new Array(l).fill(!1),slicesCleared:0}}function Fl(s,e){const t=Array.from(new Set(e));if(t.length!==s.sliceSize)return{valid:!1,reason:`Select ${s.sliceSize} connected tiles (${t.length}/${s.sliceSize})`};for(const i of t){if(i<0||i>=s.rows*s.cols)return{valid:!1,reason:"Out of bounds"};if(s.sliced[i])return{valid:!1,reason:"Tile already carved"}}if(!Sm(t,s.cols))return{valid:!1,reason:"Slice must be orthogonally connected!"};const n={skull:0,crown:0,grave:0};for(const i of t)n[s.symbols[i]]=(n[s.symbols[i]]||0)+1;for(const[i,r]of Object.entries(s.quota))if((n[i]||0)!==r)return{valid:!1,reason:`Need ${s.quota.skull} Skull · ${s.quota.crown} Crown · ${s.quota.grave} Grave`};return{valid:!0,reason:"EXACT BALANCE!"}}function Vo(s){for(const i of s.solutionSlices)if(i.every(r=>!s.sliced[r]))return[...i];const e=s.rows*s.cols,t=4e3;let n=0;for(let i=0;i<e;i++){if(s.sliced[i])continue;const r=[[i]];for(;r.length&&n<t;){n++;const a=r.pop();if(a.length===s.sliceSize){if(Fl(s,a).valid)return a;continue}const o={skull:0,crown:0,grave:0};let l=!1;for(const u of a){const d=s.symbols[u];if(o[d]++,o[d]>s.quota[d]){l=!0;break}}if(l)continue;const c=new Set(a),h=new Set;for(const u of a)for(const d of Vi(u,s.rows,s.cols))!s.sliced[d]&&!c.has(d)&&d>i&&h.add(d);for(const u of h)r.push([...a,u])}}return null}const we=Object.freeze({EMPTY:0,PLAYER:1,VORATH:2,WALL:3,SPORE:4});function bm(s=1){const e=s===1?5:7,t=new Uint8Array(e*e),n=(i,r)=>i*e+r;return t[n(0,0)]=we.PLAYER,t[n(e-1,e-1)]=we.PLAYER,t[n(0,e-1)]=we.VORATH,t[n(e-1,0)]=we.VORATH,s===1?t[n(2,2)]=we.SPORE:(t[n(1,3)]=we.WALL,t[n(5,3)]=we.WALL,t[n(3,1)]=we.WALL,t[n(3,5)]=we.WALL,t[n(3,3)]=we.SPORE,t[n(2,2)]=we.SPORE,t[n(4,4)]=we.SPORE),{size:e,phase:s,cells:t}}function Wi(s,e){const{size:t,cells:n}=s,i=[],r=new Set;for(let a=0;a<t;a++)for(let o=0;o<t;o++){const l=a*t+o;if(n[l]===e)for(let c=-2;c<=2;c++)for(let h=-2;h<=2;h++){if(c===0&&h===0)continue;const u=a+c,d=o+h;if(u<0||u>=t||d<0||d>=t)continue;const p=u*t+d;if(n[p]!==we.EMPTY&&n[p]!==we.SPORE)continue;const g=Math.max(Math.abs(c),Math.abs(h));g===1?r.has(p)||(r.add(p),i.push({from:l,to:p,isJump:!1,hitsSpore:n[p]===we.SPORE})):g===2&&i.push({from:l,to:p,isJump:!0,hitsSpore:n[p]===we.SPORE})}}return i}function Tm(s,e,t){const{size:n,cells:i}=s;if(i[e]!==t)return[];const r=Math.floor(e/n),a=e%n,o=[];for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){if(l===0&&c===0)continue;const h=r+l,u=a+c;if(h<0||h>=n||u<0||u>=n)continue;const d=h*n+u;if(i[d]!==we.EMPTY&&i[d]!==we.SPORE)continue;const p=Math.max(Math.abs(l),Math.abs(c));o.push({from:e,to:d,isJump:p===2,hitsSpore:i[d]===we.SPORE})}return o}function Ds(s,e,t){const n=t===we.PLAYER?we.VORATH:we.PLAYER,i=new Uint8Array(s.cells),{size:r}=s,a=i[e.to]===we.SPORE;e.isJump&&(i[e.from]=we.EMPTY),i[e.to]=t;const o=[],l=[],c=Math.floor(e.to/r),h=e.to%r,u=(d,p)=>{l.push(d*r+p);for(let g=-1;g<=1;g++)for(let _=-1;_<=1;_++){const m=d+g,f=p+_;if(m<0||m>=r||f<0||f>=r)continue;const M=m*r+f;i[M]===n||i[M]===we.EMPTY?(i[M]=t,o.push(M)):i[M]===we.SPORE&&(i[M]=t,o.push(M),u(m,f))}};if(a)u(c,h);else for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++){if(d===0&&p===0)continue;const g=c+d,_=h+p;if(g<0||g>=r||_<0||_>=r)continue;const m=g*r+_;i[m]===n&&(i[m]=t,o.push(m))}return{board:{...s,cells:i},converted:o,sporeBlasts:l}}function wm(s,e,t=we.PLAYER){const{size:n,cells:i}=s,r=new Uint8Array(i),a=Math.floor(e/n),o=e%n,l=[],c=[[0,0],[-1,0],[1,0],[0,-1],[0,1]];for(const[h,u]of c){const d=a+h,p=o+u;if(d<0||d>=n||p<0||p>=n)continue;const g=d*n+p;r[g]!==we.WALL&&(r[g]!==t&&l.push(g),r[g]=t)}return{board:{...s,cells:r},converted:l}}function ca(s){let e=0,t=0,n=0,i=0;for(const a of s.cells)a===we.PLAYER?e++:a===we.VORATH?t++:a===we.EMPTY?n++:a===we.SPORE&&i++;const r=e+t+n+i;return{player:e,vorath:t,empty:n+i,playable:r}}function Wo(s){const e=ca(s);return e.vorath-e.player}function Am(s,e=1,t=Math.random){const n=Wi(s,we.VORATH);if(!n.length)return null;const i=n.map(l=>{const c=Ds(s,l,we.VORATH),h=c.converted.length*2.2+(l.isJump?0:1.15)+c.sporeBlasts.length*3.5+t()*.25;return{move:l,res:c,immediate:h}});if(i.sort((l,c)=>c.immediate-l.immediate),e<=1)return i[0].move;const r=i.slice(0,14);let a=r[0].move,o=-1/0;for(const l of r){const c=Wi(l.res.board,we.PLAYER);let h=Wo(l.res.board);if(c.length){let d=-1/0;for(const p of c){const g=Ds(l.res.board,p,we.PLAYER),_=g.converted.length*2+(p.isJump?0:1)+g.sporeBlasts.length*3;_>d&&(d=_,h=Wo(g.board))}}else h+=100;const u=h+(l.move.isJump?0:.4)+t()*.15;u>o&&(o=u,a=l.move)}return a}function Ul(s,e=[],t=new Set){const n=new Int8Array(s).fill(-1);for(const[a,o]of e){if(a<0||a>=s||o<0||o>=s||t.has(a*s+o)||n[a]!==-1&&n[a]!==o)return null;n[a]=o}for(let a=0;a<e.length;a++)for(let o=a+1;o<e.length;o++){const[l,c]=e[a],[h,u]=e[o];if(l===h||c===u||Math.abs(l-h)===Math.abs(c-u))return null}const i=(a,o)=>{if(t.has(a*s+o))return!1;for(let l=0;l<s;l++){if(l===a||n[l]===-1)continue;const c=n[l];if(c===o||Math.abs(l-a)===Math.abs(c-o))return!1}return!0};function r(a){if(a===s)return!0;if(n[a]!==-1)return r(a+1);for(let o=0;o<s;o++)if(i(a,o)){if(n[a]=o,r(a+1))return!0;n[a]=-1}return!1}return r(0)?Array.from(n,(a,o)=>[o,a]):null}function Xo(s){const e=[];for(let t=0;t<s.length;t++)for(let n=t+1;n<s.length;n++){const[i,r]=s[t],[a,o]=s[n];(i===a||r===o||Math.abs(i-a)===Math.abs(r-o))&&e.push([t,n])}return e}function Rm(s=1,e=Date.now()){const t=Bs(e),n=s===1?5:6,i=[];for(let o=0;o<n;o++)for(let l=0;l<n;l++){const c=Ul(n,[[o,l]]);c&&i.push({relic:[o,l],solution:c})}const r=i[Math.floor(t()*i.length)],a=s===1?[r.relic]:[r.relic];return{n,phase:s,locked:a,solution:r.solution}}const Hi=Object.freeze([{index:0,label:"D4",key:"A",num:"1",freq:293.66,color:16716083,hex:"#FF1133"},{index:1,label:"E4",key:"S",num:"2",freq:329.63,color:16733440,hex:"#FF5500"},{index:2,label:"F4",key:"D",num:"3",freq:349.23,color:16766720,hex:"#FFD700"},{index:3,label:"G4",key:"F",num:"4",freq:392,color:3800852,hex:"#39FF14"},{index:4,label:"A4",key:"G",num:"5",freq:440,color:65416,hex:"#00FF88"},{index:5,label:"Bb4",key:"H",num:"6",freq:466.16,color:61695,hex:"#00F0FF"},{index:6,label:"C#5",key:"J",num:"7",freq:554.37,color:22015,hex:"#0055FF"},{index:7,label:"D5",key:"K",num:"8",freq:587.33,color:16711833,hex:"#FF0099"}]);function Cm(s=Date.now()){const e=Bs(s),t=[4,5,6],n=[0,4,5,4,6,7];return t.map((i,r)=>{if(r===0)return[0,4,5+Math.floor(e()*2),7].slice(0,i);const a=[];let o=r===1?4:7;for(let l=0;l<i;l++)if(l===0&&e()<.6)a.push(n[l]),o=n[l];else{let c=Math.floor(e()*8),h=0;for(;(c===o||Math.abs(c-o)>4)&&h<12;)c=Math.floor(e()*8),h++;a.push(c),o=c}return a})}function Pm(s="overdrive",e=Date.now()){const t=Bs(e),n=s==="initiate"?14:s==="nightmare"?22:18,i=s==="initiate"?1.15:s==="nightmare"?.72:.92,r=[];let a=1.6,o=-1;for(let l=0;l<n;l++){const c=l>2&&l%5===4;let h=Math.floor(t()*8);h===o&&(h=(h+2)%8),o=h,r.push({id:l,lane:h,hitTime:Number(a.toFixed(3)),isHazard:c,judged:!1,result:null}),a+=i*(c?1.12:.85+t()*.25)}return r}function qo(s,e=!1){const t=document.createElement("canvas");t.width=256,t.height=256;const n=t.getContext("2d"),i=n.createRadialGradient(128,118,22,128,128,150);if(s==="skull"?(i.addColorStop(0,"#3D002A"),i.addColorStop(1,"#090214")):s==="crown"?(i.addColorStop(0,"#3B2400"),i.addColorStop(1,"#0B0416")):(i.addColorStop(0,"#002D3E"),i.addColorStop(1,"#060314")),n.fillStyle=i,n.fillRect(0,0,256,256),n.strokeStyle=e?"#39FF14":"#FFD700",n.lineWidth=10,n.strokeRect(12,12,232,232),n.strokeStyle=s==="skull"?"#FF0099":s==="crown"?"#FFD700":"#00F0FF",n.lineWidth=4,n.strokeRect(24,24,208,208),n.save(),n.translate(128,128),n.shadowBlur=22,s==="skull"){n.shadowColor="#FF0099",n.fillStyle="#FFFFFF",n.beginPath(),n.arc(0,-14,52,Math.PI*.85,Math.PI*2.15),n.lineTo(34,48),n.lineTo(-34,48),n.closePath(),n.fill(),n.strokeStyle="#FF0099",n.lineWidth=6,n.stroke(),n.fillStyle="#FF0099",n.beginPath(),n.arc(-20,-10,14,0,Math.PI*2),n.arc(20,-10,14,0,Math.PI*2),n.fill(),n.fillStyle="#090214",n.beginPath(),n.moveTo(0,6),n.lineTo(8,22),n.lineTo(-8,22),n.closePath(),n.fill(),n.strokeStyle="#090214",n.lineWidth=5;for(const a of[-16,0,16])n.beginPath(),n.moveTo(a,31),n.lineTo(a,48),n.stroke()}else if(s==="crown"){n.shadowColor="#FFD700",n.fillStyle="#FFD700",n.beginPath(),n.moveTo(-64,44),n.lineTo(-70,-34),n.lineTo(-26,6),n.lineTo(0,-56),n.lineTo(26,6),n.lineTo(70,-34),n.lineTo(64,44),n.closePath(),n.fill(),n.strokeStyle="#FFFFFF",n.lineWidth=5,n.stroke();const a=[[-36,26,"#FF1133"],[0,26,"#00F0FF"],[36,26,"#FF0099"]];for(const[o,l,c]of a)n.fillStyle=c,n.beginPath(),n.arc(o,l,10,0,Math.PI*2),n.fill()}else n.shadowColor="#00F0FF",n.fillStyle="#00F0FF",n.beginPath(),n.moveTo(-48,54),n.lineTo(-48,-12),n.arc(0,-12,48,Math.PI,0,!1),n.lineTo(48,54),n.closePath(),n.fill(),n.strokeStyle="#FFFFFF",n.lineWidth=6,n.stroke(),n.fillStyle="#09041A",n.fillRect(-8,-42,16,66),n.fillRect(-26,-24,52,14);n.restore(),e&&(n.fillStyle="#39FF14",n.beginPath(),n.arc(214,44,18,0,Math.PI*2),n.fill(),n.fillStyle="#FFFFFF",n.beginPath(),n.arc(214,44,7,0,Math.PI*2),n.fill());const r=new lh(t);return r.colorSpace=Pt,r}class Nl{constructor(e,t,{bonusSeconds:n=0,onWin:i,onFail:r}={}){this.engine=e,this.wing=t,this.bonusSeconds=n,this.onWin=i,this.onFail=r,this.diff=e.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(72*this.diff.timeMult)+n,this.board=null,this.selected=[],this.hintCells=[],this.hintTimer=0,this.isDragging=!1,this.tileMeshes=[],this.boardGroup=null,this.acidTimer=5.5,this.finished=!1,this.shaders=[],this.iconTex={},this.statusMsg="Click or drag 4 connected tiles matching the guest quota!",this.hudEl=document.getElementById("mode-subhud")}init(e){this.root=e,this.engine.scene.background=new Se(w.obsidian),this.engine.scene.fog=new cn(1638936,.024),this.engine.baseFov=54,e.add(new Qn(w.magenta,.65));const t=new pt(w.gold,70,42,1.3);t.position.set(0,10,6);const n=new pt(w.cyan,45,36,1.4);n.position.set(-10,6,2);const i=new pt(w.crimson,48,36,1.4);i.position.set(10,6,2),e.add(t,n,i);const r=ei({tileScale:.4,accentA:w.crimson,accentB:w.gold});this.shaders.push(r);const a=new V(new wt(46,46),r);a.rotation.x=-Math.PI/2,a.position.y=-2.2,e.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,25,13.8,w.crimson);o.position.set(0,4.9,-11.2),e.add(o),this.watchEye=this.engine.buildEyeOfVorath(1.15,{irisA:w.crimson,irisB:w.gold}),this.watchEye.position.set(0,8.6,-7.8),e.add(this.watchEye),this.shaders.push(this.watchEye.userData.eyeMat,this.watchEye.userData.oilMat);const l=new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.4,metalness:.96,roughness:.14});for(const c of[-6.8,6.8]){const h=new V(new Mt(.16,.42,3.6,8),l);h.position.set(c,.2,-1.6);const u=new V(new on(.24,.72,6),new Me({color:w.cyan}));u.position.set(c,2.35,-1.6),e.add(h,u)}for(const c of["skull","crown","grave"])this.iconTex[c]=qo(c,!1),this.iconTex[`${c}_candle`]=qo(c,!0);this.boardGroup=new lt,e.add(this.boardGroup),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5.2})}_startPhase(e){this.phase=e,this.selected=[],this.hintCells=[],this.hintTimer=0,this.acidTimer=e===2?4.8*this.diff.hazardRate:999,this.board=Em(e,Date.now()+e*997),this._rebuildBoardMeshes(),this.statusMsg=e===1?`PHASE I: Carve ${this.board.sliceCount} connected slices of 4 (2 Skulls · 1 Crown · 1 Grave)`:"PHASE II OVERDRIVE: Carve 4 slices of 5 (2 Skulls · 2 Crowns · 1 Grave) — DODGE ACID!",this._renderSubHud()}_rebuildBoardMeshes(){for(;this.boardGroup.children.length;){const p=this.boardGroup.children[0];this.boardGroup.remove(p)}this.tileMeshes=[];const{rows:e,cols:t,symbols:n,candles:i}=this.board,r=1.72,a=(t-1)*r/2,o=(e-1)*r/2,l=t*r+1.5,c=e*r+1.4,h=new V(new Ue(l,.45,c),En({tint:w.crimson,intensity:1}));h.position.y=-.35,this.shaders.push(h.material);const u=new V(new Ue(l+.28,.22,c+.28),new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.4,metalness:.96,roughness:.14}));u.position.y=-.18,this.boardGroup.add(h,u);const d=new rt({color:w.plumVoid,emissive:w.crimson,emissiveIntensity:.22,metalness:.72,roughness:.28});for(let p=0;p<e;p++)for(let g=0;g<t;g++){const _=p*t+g,m=n[_],f=i.includes(_),M=new Me({map:this.iconTex[f?`${m}_candle`:m],color:16777215}),E=d.clone(),y=new Ue(1.54,.88,1.54),C=new V(y,[E,E,M,E,E,E]),R=g*r-a,A=p*r-o+.45;C.position.set(R,.36,A),C.userData={idx:_,baseY:.36,sideMat:E,topMat:M,hasCandle:f};const P=new V(new Jn(.92,1.12,4),new Me({color:w.gold,side:xt,transparent:!0,opacity:0}));if(P.rotation.x=-Math.PI/2,P.rotation.z=Math.PI/4,P.position.y=.46,C.add(P),C.userData.ring=P,f){const b=new V(new Mt(.08,.09,.55,8),new rt({color:w.gold,metalness:.95,roughness:.15}));b.position.set(.52,.72,-.52);const x=new V(new on(.11,.28,5),new Me({color:w.acidLime}));x.position.set(.52,1.12,-.52),C.add(b,x)}this.boardGroup.add(C),this.tileMeshes.push(C)}this.engine.camera.position.set(0,this.phase===1?6.6:7.2,this.phase===1?9.6:10.6),this.engine.camera.lookAt(0,1.05,-1.6)}_toggleTile(e,t=!1){if(this.finished||this.board.sliced[e])return;const n=this.selected.indexOf(e);if(n!==-1)t||(this.selected.splice(n,1),this.engine.audio.playTone(300,.06,"triangle",.1));else{if(this.selected.length>=this.board.sliceSize)return;this.selected.push(e);const i=[349,440,523,587,698][Math.min(4,this.selected.length-1)];this.engine.audio.playTone(i,.09,"triangle",.14)}this.selected.length===this.board.sliceSize?this._attemptCarve():this._renderSubHud()}_attemptCarve(){const e=Fl(this.board,this.selected);if(e.valid){const t=[...this.selected];this.selected=[],this.hintCells=[];let n=!1,i=0;const r=new L;for(const o of t){this.board.sliced[o]=!0,this.board.acid[o]&&(this.board.acid[o]=!1,i++),this.board.candles.includes(o)&&(n=!0);const l=this.tileMeshes[o];r.add(l.position),this.engine.spawnBurst(l.position.clone().add(new L(0,.6,0)),{color:n?w.acidLime:w.gold,secondaryColor:w.magenta,count:14,speed:7.5}),l.visible=!1}if(r.divideScalar(t.length),n){const{rows:o,cols:l}=this.board;for(const c of t){const h=Math.floor(c/l),u=c%l;for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++){const g=h+d,_=u+p;if(g>=0&&g<o&&_>=0&&_<l){const m=g*l+_;this.board.acid[m]&&(this.board.acid[m]=!1,i++)}}}}this.board.slicesCleared++;const a=this.engine.state.addScore(420+i*120,2,22);if(this.wingScore+=a,this.timeLeft+=4,this.engine.audio.playSfx("slash",{volume:.72,rate:1.1}),this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.addShake(.24),this.engine.addHitStop(.035),this.engine.flashScreen(n?"rgba(57, 255, 20, 0.34)":"rgba(255, 215, 0, 0.34)",200),this.engine.spawnFloatingText(n?`PURIFIED SLICE! +${a} · +4s`:`SLICE CARVED! +${a} · +4s`,r,n?"#39FF14":"#FFD700","lg"),this.statusMsg=`CLEAN CUT! ${this.board.slicesCleared}/${this.board.sliceCount} slices served!`,this.engine.state.data.combo>=4&&this.engine.host.taunt("combo",{cooldown:5,mood:"combo"}),this.board.slicesCleared>=this.board.sliceCount)if(this.phase===1){this.timeLeft+=Math.round(38*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.85}),this.engine.spawnFloatingText("PHASE II: ACID FROSTING!",null,"#FF0099","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0;const o=Math.round(this.timeLeft*25);this.wingScore+=this.engine.state.addScore(1100+o,3,40),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}else if(!Vo(this.board)){this.statusMsg="DEAD-END CUT! Cake reforming fresh — keep your slices tight!",this.engine.audio.playErrorBuzz(),this.engine.spawnFloatingText("DEAD-END — REBAKING CAKE!",null,"#FF0099","md"),this._startPhase(this.phase);return}}else this.statusMsg=e.reason,this.selected=[],this.engine.state.breakCombo(8),this.engine.audio.playErrorBuzz(),this.engine.addShake(.28),this.engine.flashScreen("rgba(255, 17, 51, 0.34)",180),this.engine.spawnFloatingText(e.reason,null,"#FF1133","sm"),this.engine.host.taunt("mistake",{cooldown:4.5,mood:"taunt"});this._renderSubHud()}triggerHint(){const e=Vo(this.board);if(!e){this._startPhase(this.phase);return}this.hintCells=e,this.hintTimer=4.2,this.selected=[],this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.65,rate:.8}),this.statusMsg="EYE VISION: Highlighted one balanced contiguous slice in cyan!",this._renderSubHud()}triggerPurifyOverdrive(){if(!this.engine.state.consumeOverdrive(50))return;let e=0;for(let t=0;t<this.board.acid.length;t++)this.board.acid[t]&&(this.board.acid[t]=!1,e++);this.timeLeft+=8,this.engine.audio.playSfx("burst",{volume:.85,rate:1.2}),this.engine.flashScreen("rgba(57, 255, 20, 0.45)",250),this.engine.spawnFloatingText(`OVERDRIVE PURIFY! ${e} ACID +8s`,null,"#39FF14","lg"),this._renderSubHud()}_hitTile(e){this.engine.raycaster.setFromCamera(e,this.engine.camera);const t=this.tileMeshes.filter(i=>i.visible),n=this.engine.raycaster.intersectObjects(t,!1);return n.length?n[0].object.userData.idx:-1}onPointerDown(e,t){if(this.finished)return;this.isDragging=!0;const n=this._hitTile(t);n!==-1&&this._toggleTile(n,!1)}onPointerMove(e,t){if(this.finished)return;const n=this._hitTile(t);this.engine.canvas.style.cursor=n!==-1?"pointer":"default",this.isDragging&&n!==-1&&!this.selected.includes(n)&&this._toggleTile(n,!0)}onPointerUp(){this.isDragging=!1}onKeyDown(e){e.code==="KeyC"||e.code==="Backspace"?(this.selected=[],this._renderSubHud()):e.code==="KeyH"?this.triggerHint():e.code==="KeyR"?this._startPhase(this.phase):e.code==="KeyE"&&this.triggerPurifyOverdrive()}_renderSubHud(){var i,r,a;if(!this.hudEl||!this.board)return;const e=this.board.quota,t={skull:0,crown:0,grave:0};for(const o of this.selected)t[this.board.symbols[o]]++;const n=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">PHASE ${this.phase}/2 · CAKE</span>
          <span class="v">${this.board.slicesCleared}/${this.board.sliceCount} SLICED</span>
        </div>
        <div class="subhud-pill">
          <span class="k">CLOCK</span>
          <span class="v ${this.timeLeft<15?"text-crimson":"text-gold"}" id="cake-clock">${this.timeLeft.toFixed(1)}s</span>
        </div>
        <div class="subhud-pill quota-pill">
          <span class="k">SLICE QUOTA (${this.selected.length}/${this.board.sliceSize})</span>
          <span class="v">
            <em style="color:#FF0099">☠ ${t.skull}/${e.skull}</em>
            <em style="color:#FFD700">♛ ${t.crown}/${e.crown}</em>
            <em style="color:#00F0FF">✝ ${t.grave}/${e.grave}</em>
          </span>
        </div>
        <button class="hud-action-btn" id="btn-cake-hint" type="button">EYE HINT [H]</button>
        <button class="hud-action-btn ${n?"ready":"disabled"}" id="btn-cake-od" type="button">PURIFY [E]</button>
        <button class="hud-action-btn" id="btn-cake-reset" type="button">REBAKE [R]</button>
      </div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
        <span><kbd>C</kbd> CLEAR SELECTION</span>
      </div>
    `,(i=document.getElementById("btn-cake-hint"))==null||i.addEventListener("click",()=>this.triggerHint()),(r=document.getElementById("btn-cake-od"))==null||r.addEventListener("click",()=>this.triggerPurifyOverdrive()),(a=document.getElementById("btn-cake-reset"))==null||a.addEventListener("click",()=>this._startPhase(this.phase))}update(e,t){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-e),this.hintTimer=Math.max(0,this.hintTimer-e),this.hintTimer<=0&&(this.hintCells=[]);for(const n of this.shaders)n.uniforms.uTime&&(n.uniforms.uTime.value=t);if(this.watchEye&&(this.watchEye.userData.eyeMat.uniforms.uLook.value.set(this.engine.pointer.x,this.engine.pointer.y),this.watchEye.userData.eyeMat.uniforms.uRage.value=this.phase===2?.55:.1),this.phase===2&&(this.acidTimer-=e,this.acidTimer<=0)){this.acidTimer=4.6*this.diff.hazardRate;const n=[];for(let i=0;i<this.board.symbols.length;i++)!this.board.sliced[i]&&!this.board.acid[i]&&n.push(i);if(n.length){const i=n[Math.floor(Math.random()*n.length)];this.board.acid[i]=!0,this.engine.audio.playTone(150,.18,"sawtooth",.14),this.engine.spawnBurst(this.tileMeshes[i].position.clone().add(new L(0,.5,0)),{color:w.magenta,secondaryColor:w.acidLime,count:10,speed:4});const r=this.board.acid.filter(Boolean).length;r>=5&&(this.timeLeft=Math.max(1,this.timeLeft-2.5),this.statusMsg=`ACID SURGE! Slice magenta tiles or golden candles (${r} corrupted)!`)}}for(let n=0;n<this.tileMeshes.length;n++){const i=this.tileMeshes[n];if(!i.visible)continue;const r=this.selected.includes(n),a=this.hintCells.includes(n),o=this.board.acid[n],l=i.userData.baseY+(r?.42:a?.22+Math.sin(t*9)*.08:0);i.position.y+=(l-i.position.y)*Math.min(1,e*14),r?(i.userData.ring.material.color.setHex(w.gold),i.userData.ring.material.opacity=.95,i.userData.topMat.color.setHex(16777215)):a?(i.userData.ring.material.color.setHex(w.cyan),i.userData.ring.material.opacity=.65+Math.sin(t*10)*.35,i.userData.topMat.color.setHex(14221311)):o?(i.userData.ring.material.color.setHex(w.magenta),i.userData.ring.material.opacity=.55+Math.sin(t*12+n)*.4,i.userData.topMat.color.setHex(16733644)):(i.userData.ring.material.opacity=0,i.userData.topMat.color.setHex(16777215))}if(Math.floor(t*10)!==this._lastTick){this._lastTick=Math.floor(t*10);const n=document.getElementById("cake-clock");n&&(n.textContent=`${this.timeLeft.toFixed(1)}s`,n.className=`v ${this.timeLeft<15?"text-crimson":"text-gold"}`)}this.timeLeft<=0&&(this.finished=!0,this.engine.audio.playErrorBuzz(),this.onFail&&this.onFail({reason:"The Banquet clock struck midnight!"}))}}dispose(){this.engine.canvas.style.cursor="default";for(const e of Object.values(this.iconTex))e.dispose();this.hudEl&&(this.hudEl.innerHTML="")}}class Lm{constructor(e,t,{bonusSeconds:n=0,onWin:i,onFail:r}={}){this.engine=e,this.wing=t,this.bonusSeconds=n,this.onWin=i,this.onFail=r,this.diff=e.state.getDifficulty(),this.phase=1,this.wingScore=0,this.board=null,this.turn="player",this.selectedFrom=-1,this.validMoves=[],this.solarArmed=!1,this.turnMax=8.5,this.turnClock=8.5+Math.min(6,n*.5),this.totalClock=Math.round(95*this.diff.timeMult)+n,this.aiDelay=0,this.finished=!1,this.statusMsg="Select a CYAN orb: green = CLONE (+1), gold = LEAP (jump 2)!",this.cellMeshes=[],this.pieceMeshes=[],this.gears=[],this.shaders=[],this.boardGroup=null,this.hudEl=document.getElementById("mode-subhud")}init(e){this.root=e,this.engine.scene.background=new Se(w.obsidian),this.engine.scene.fog=new cn(1049126,.024),this.engine.baseFov=54,e.add(new Qn(w.ultraviolet,.65));const t=new pt(w.cyan,65,42,1.3);t.position.set(0,11,5);const n=new pt(w.acidLime,48,38,1.4);n.position.set(-10,6,0);const i=new pt(w.magenta,48,38,1.4);i.position.set(10,6,0),e.add(t,n,i);const r=ei({tileScale:.4,accentA:w.acidLime,accentB:w.ultraviolet});this.shaders.push(r);const a=new V(new wt(46,46),r);a.rotation.x=-Math.PI/2,a.position.y=-2.4,e.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.2,w.acidLime);o.position.set(0,5.2,-12.2),e.add(o);const l=new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.45,metalness:.96,roughness:.14}),c=new V(new st(6.2,.22,12,64),l);c.rotation.x=Math.PI/2,c.position.y=-.15,e.add(c),this.gears.push({mesh:c,speed:.22});const h=new V(new st(2.6,.18,8,16),l);h.position.set(-7.6,2.2,-3.5);const u=h.clone();u.position.x=7.6,e.add(h,u),this.gears.push({mesh:h,speed:.9},{mesh:u,speed:-.9}),this.boardGroup=new lt,e.add(this.boardGroup),this.playerMat=new rt({color:w.cyan,emissive:w.cyan,emissiveIntensity:.72,metalness:.25,roughness:.12}),this.vorathMat=En({tint:w.magenta,intensity:1.75,speed:2.6}),this.shaders.push(this.vorathMat),this.sporeMat=new Me({color:w.acidLime}),this.wallMat=new rt({color:w.plumVoid,emissive:w.ultraviolet,emissiveIntensity:.55,metalness:.9,roughness:.18}),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_startPhase(e){this.phase=e,this.board=bm(e),this.turn="player",this.selectedFrom=-1,this.validMoves=[],this.solarArmed=!1,this.turnMax=(e===1?8.5:7)*this.diff.timeMult,this.turnClock=this.turnMax,this._rebuildGrid(),this._syncPieces(),this.statusMsg=e===1?"PHASE I (5×5): Claim ≥ 60% of the slide or win by count! Detonate LIME spores!":"PHASE II (7×7): Mutation Lab! Avoid obsidian walls & chain 3 LIME spore blasts!",this._renderSubHud()}_cellWorld(e){const{size:t}=this.board,n=t===5?1.56:1.22,i=(t-1)*n/2,r=Math.floor(e/t),a=e%t;return new L(a*n-i,.12,r*n-i+.3)}_rebuildGrid(){for(;this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);this.cellMeshes=[],this.pieceMeshes=[];const{size:e}=this.board,t=e===5?1.56:1.22,n=t*.88,i=e*t+.9,r=new V(new Ue(i,.36,i),new rt({color:w.indigoVoid,emissive:w.ultraviolet,emissiveIntensity:.3,metalness:.85,roughness:.16}));r.position.set(0,-.22,.3),this.boardGroup.add(r);for(let a=0;a<e*e;a++){const o=this._cellWorld(a),l=Math.floor(a/e),c=a%e,h=(l+c)%2===0?722208:1247027,u=new rt({color:h,emissive:h,emissiveIntensity:.35,metalness:.55,roughness:.25}),d=new V(new Ue(n,.16,n),u);d.position.set(o.x,0,o.z),d.userData={idx:a,baseColor:h,mat:u};const p=new V(new Jn(n*.3,n*.45,24),new Me({color:w.emerald,side:xt,transparent:!0,opacity:0}));p.rotation.x=-Math.PI/2,p.position.y=.1,d.add(p),d.userData.hl=p,this.boardGroup.add(d),this.cellMeshes.push(d),this.pieceMeshes.push(null)}this.engine.camera.position.set(0,e===5?6.8:7.6,e===5?9.8:10.9),this.engine.camera.lookAt(0,1.15,-1.6)}_syncPieces(){const{size:e,cells:t}=this.board,n=e===5?.52:.41;for(let i=0;i<t.length;i++){const r=t[i],a=this.pieceMeshes[i];if(a&&a.userData.kind===r||(a&&(this.boardGroup.remove(a),this.pieceMeshes[i]=null),r===we.EMPTY))continue;const o=this._cellWorld(i);let l;if(r===we.PLAYER){l=new V(new Sa(n,1),this.playerMat),l.position.set(o.x,n+.08,o.z);const c=new V(new st(n*.72,.045,8,18),new Me({color:w.gold}));c.rotation.x=Math.PI/2,l.add(c)}else if(r===we.VORATH){l=new V(new Us(n*1.03,1),this.vorathMat),l.position.set(o.x,n+.08,o.z);const c=new V(new Ns(n*.26,8,8),new Me({color:w.magenta}));c.position.set(0,n*.75,0),l.add(c)}else if(r===we.SPORE){l=new V(new Nt(n*.86,0),this.sporeMat),l.position.set(o.x,n+.16,o.z);const c=new V(new st(n*.98,.05,8,20),new Me({color:w.opticWhite}));l.add(c)}else if(r===we.WALL){l=new V(new Ue(n*2.35,n*2.1,n*2.35),this.wallMat),l.position.set(o.x,n*1.05,o.z);const c=new V(new Ue(n*2.4,.08,n*2.4),new Me({color:w.ultraviolet}));c.position.y=n*1.05,l.add(c)}l.userData={idx:i,kind:r,pop:1.45,baseY:l.position.y},this.boardGroup.add(l),this.pieceMeshes[i]=l}}_executePlayerMove(e){const t=this.turnClock>this.turnMax-2.8,n=Ds(this.board,e,we.PLAYER);this.board=n.board,this.selectedFrom=-1,this.validMoves=[],this._syncPieces();const i=this._cellWorld(e.to),r=this.engine.state.addScore(140+n.converted.length*130+n.sporeBlasts.length*320+(t?110:0),n.converted.length>0||n.sporeBlasts.length>0?1:0,10+n.converted.length*5+(t?10:0));this.wingScore+=r,n.sporeBlasts.length?(this.engine.audio.playSfx("burst",{volume:.9,rate:1.15}),this.engine.addShake(.42),this.engine.addHitStop(.05),this.engine.flashScreen("rgba(57, 255, 20, 0.42)",240),this.engine.spawnBurst(i,{color:w.acidLime,secondaryColor:w.cyan,count:40,speed:12,scale:1.4}),this.engine.spawnFloatingText(`SPORE BLAST! +${r}`,i,"#39FF14","lg")):n.converted.length?(this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(i,{color:w.cyan,secondaryColor:w.gold,count:16+n.converted.length*4,speed:8}),this.engine.spawnFloatingText(t?`FAST FLIP ×${n.converted.length}! +${r}`:`INFECT ×${n.converted.length}! +${r}`,i,"#00F0FF","md")):(this.engine.audio.playTone(460,.1,"triangle",.16),this.engine.spawnBurst(i,{color:w.cyan,secondaryColor:w.opticWhite,count:8,speed:4})),!this._checkEndConditions()&&(this.turn="ai_wait",this.aiDelay=.42,this.statusMsg="Vorath mutating oil-slick response...",this._renderSubHud())}_executeAiTurn(){const e=Am(this.board,this.diff.aiDepth);if(e){const t=Ds(this.board,e,we.VORATH);this.board=t.board,this._syncPieces();const n=this._cellWorld(e.to);this.engine.audio.playSfx("impact",{volume:.42,rate:1.25}),this.engine.spawnBurst(n,{color:w.magenta,secondaryColor:w.ultraviolet,count:14,speed:6}),t.converted.length>=3&&(this.engine.addShake(.24),this.engine.flashScreen("rgba(255, 0, 153, 0.3)",180),this.engine.host.taunt("mistake",{cooldown:6,mood:"taunt"}))}if(!this._checkEndConditions()){if(Wi(this.board,we.PLAYER).length===0){this._checkEndConditions(!0);return}this.turn="player",this.turnClock=this.turnMax,this.statusMsg="YOUR TURN — Select a CYAN orb to clone or leap!",this._renderSubHud()}}_checkEndConditions(e=!1){const t=ca(this.board),n=t.player/Math.max(1,t.playable),i=Wi(this.board,we.VORATH).length,r=Wi(this.board,we.PLAYER).length,a=this.phase===1?.58:.54,o=t.vorath===0||t.player>=8&&n>=a,l=e||t.empty===0||i===0&&r===0||t.player===0;return o||l&&t.player>t.vorath?(this.phase===1?(this.wingScore+=this.engine.state.addScore(650,2,25),this.totalClock+=Math.round(48*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.spawnFloatingText("SLIDE I CONQUERED! PHASE II!",null,"#39FF14","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2)):(this.finished=!0,this.wingScore+=this.engine.state.addScore(1250+Math.round(this.totalClock*20),3,45),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore})),!0):l&&t.vorath>=t.player?(this.engine.audio.playErrorBuzz(),this.engine.state.breakCombo(15),this.engine.spawnFloatingText("OVERRUN! STERILIZING SLIDE...",null,"#FF1133","lg"),this._startPhase(this.phase),!0):(i===0&&this.turn==="ai_wait"&&(this.turn="player",this.turnClock=this.turnMax),!1)}armSolarBurst(){this.engine.state.data.overdrive<50||this.turn!=="player"||(this.solarArmed=!this.solarArmed,this.selectedFrom=-1,this.validMoves=[],this.statusMsg=this.solarArmed?"SOLAR BURST ARMED! Click ANY tile to convert a 5-tile GOLD CROSS!":"Solar Burst disarmed. Pick a CYAN orb.",this._renderSubHud())}_hitCell(e){this.engine.raycaster.setFromCamera(e,this.engine.camera);const t=[...this.cellMeshes,...this.pieceMeshes.filter(Boolean)],n=this.engine.raycaster.intersectObjects(t,!0);if(!n.length)return-1;let i=n[0].object;for(;i&&i.userData.idx===void 0;)i=i.parent;return i?i.userData.idx:-1}onPointerMove(e,t){if(this.finished)return;const n=this._hitCell(t);this.engine.canvas.style.cursor=n!==-1&&this.turn==="player"?"pointer":"default"}onPointerDown(e,t){if(this.finished||this.turn!=="player")return;const n=this._hitCell(t);if(n===-1)return;if(this.solarArmed){if(!this.engine.state.consumeOverdrive(50)){this.solarArmed=!1,this._renderSubHud();return}this.solarArmed=!1;const r=wm(this.board,n,we.PLAYER);this.board=r.board,this._syncPieces();const a=this._cellWorld(n),o=this.engine.state.addScore(250+r.converted.length*140,2,0);this.wingScore+=o,this.engine.audio.playSfx("burst",{volume:.95,rate:1.3}),this.engine.addShake(.45),this.engine.flashScreen("rgba(255, 215, 0, 0.5)",280),this.engine.spawnBurst(a,{color:w.gold,secondaryColor:w.cyan,count:44,speed:12,scale:1.5}),this.engine.spawnFloatingText(`SOLAR BURST! +${o}`,a,"#FFD700","lg"),this._checkEndConditions()||(this.turn="ai_wait",this.aiDelay=.48),this._renderSubHud();return}if(this.board.cells[n]===we.PLAYER){this.selectedFrom=n,this.validMoves=Tm(this.board,n,we.PLAYER),this.engine.audio.playTone(520,.08,"sine",.14),this._renderSubHud();return}const i=this.validMoves.find(r=>r.to===n);i&&this._executePlayerMove(i)}onKeyDown(e){e.code==="KeyE"?this.armSolarBurst():e.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var r,a;if(!this.hudEl||!this.board)return;const e=ca(this.board),t=Math.round(e.player/Math.max(1,e.playable)*100),n=this.phase===1?58:54,i=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">PHASE ${this.phase}/2 · LAB</span>
          <span class="v text-cyan">YOU ${e.player} (${t}% / ${n}%)</span>
        </div>
        <div class="subhud-pill">
          <span class="k">VORATH</span>
          <span class="v text-magenta">${e.vorath}</span>
        </div>
        <div class="subhud-pill">
          <span class="k">TURN CLOCK</span>
          <span class="v ${this.turnClock<2.5?"text-crimson":"text-lime"}" id="inf-turn-clock">${this.turnClock.toFixed(1)}s</span>
        </div>
        <div class="subhud-pill">
          <span class="k">TOTAL</span>
          <span class="v text-gold" id="inf-total-clock">${this.totalClock.toFixed(0)}s</span>
        </div>
        <button class="hud-action-btn ${this.solarArmed?"armed":i?"ready":"disabled"}" id="btn-inf-solar" type="button">
          ${this.solarArmed?"PICK TARGET!":"SOLAR BURST [E]"}
        </button>
        <button class="hud-action-btn" id="btn-inf-reset" type="button">RESET [R]</button>
      </div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
        <span style="color:#00FF88">● CLONE (1)</span>
        <span style="color:#FFD700">● LEAP (2)</span>
        <span style="color:#39FF14">◆ 3×3 SPORE</span>
      </div>
    `,(r=document.getElementById("btn-inf-solar"))==null||r.addEventListener("click",()=>this.armSolarBurst()),(a=document.getElementById("btn-inf-reset"))==null||a.addEventListener("click",()=>this._startPhase(this.phase))}update(e,t){if(this.finished)return;this.totalClock=Math.max(0,this.totalClock-e);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=t);for(const i of this.gears)i.mesh.rotation.z+=i.speed*e;this.turn==="player"?(this.turnClock-=e,this.turnClock<=0&&(this.engine.state.breakCombo(10),this.engine.audio.playErrorBuzz(),this.engine.spawnFloatingText("TOO SLOW! VORATH STRIKES!",null,"#FF0099","md"),this.selectedFrom=-1,this.validMoves=[],this.turn="ai_wait",this.aiDelay=.25)):this.turn==="ai_wait"&&(this.aiDelay-=e,this.aiDelay<=0&&this._executeAiTurn());const n=new Map(this.validMoves.map(i=>[i.to,i]));for(let i=0;i<this.cellMeshes.length;i++){const a=this.cellMeshes[i].userData.hl;if(this.solarArmed&&this.board.cells[i]!==we.WALL)a.material.color.setHex(w.gold),a.material.opacity=.42+Math.sin(t*10+i)*.2;else if(i===this.selectedFrom)a.material.color.setHex(w.opticWhite),a.material.opacity=.95;else if(n.has(i)){const o=n.get(i);a.material.color.setHex(o.hitsSpore?w.acidLime:o.isJump?w.gold:w.emerald),a.material.opacity=.72+Math.sin(t*8)*.25}else a.material.opacity=0}for(let i=0;i<this.pieceMeshes.length;i++){const r=this.pieceMeshes[i];if(!r)continue;r.userData.pop>1&&(r.userData.pop=Math.max(1,r.userData.pop-e*3.8));const a=r.userData.pop*(i===this.selectedFrom?1.18+Math.sin(t*10)*.06:1);r.scale.setScalar(a),r.userData.kind===we.SPORE?(r.rotation.y=t*3.2,r.rotation.x=t*1.9):r.userData.kind!==we.WALL&&(r.rotation.y=t*1.1+i*.3,r.position.y=r.userData.baseY+Math.sin(t*3.2+i)*.04)}if(Math.floor(t*10)!==this._lastTick){this._lastTick=Math.floor(t*10);const i=document.getElementById("inf-turn-clock"),r=document.getElementById("inf-total-clock");i&&(i.textContent=`${this.turnClock.toFixed(1)}s`,i.className=`v ${this.turnClock<2.5?"text-crimson":"text-lime"}`),r&&(r.textContent=`${this.totalClock.toFixed(0)}s`)}this.totalClock<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The specimen dome collapsed!"}))}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}class Dm{constructor(e,t,{bonusSeconds:n=0,onWin:i,onFail:r}={}){this.engine=e,this.wing=t,this.bonusSeconds=n,this.onWin=i,this.onFail=r,this.diff=e.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(78*this.diff.timeMult)+n,this.puzzle=null,this.queens=[],this.blocked=new Set,this.fallingShards=[],this.shardTimer=5.2,this.hintIdx=-1,this.hintTimer=0,this.finished=!1,this.statusMsg="Crown 5 Queens with zero crossing lasers! Smash falling purple shards!",this.tileMeshes=[],this.laserGroup=null,this.boardGroup=null,this.gears=[],this.shaders=[],this.hudEl=document.getElementById("mode-subhud")}init(e){this.root=e,this.engine.scene.background=new Se(w.obsidian),this.engine.scene.fog=new cn(202777,.022),this.engine.baseFov=54,e.add(new Qn(w.emerald,.55));const t=new pt(w.gold,70,44,1.3);t.position.set(0,11,6);const n=new pt(w.cobalt,50,38,1.3);n.position.set(-10,7,1);const i=new pt(w.emerald,50,38,1.3);i.position.set(10,7,1),e.add(t,n,i);const r=ei({tileScale:.38,accentA:w.emerald,accentB:w.cobalt});this.shaders.push(r);const a=new V(new wt(46,46),r);a.rotation.x=-Math.PI/2,a.position.y=-2.4,e.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.4,w.emerald);o.position.set(0,5.2,-12.4),e.add(o);const l=new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.45,metalness:.96,roughness:.14}),c=[{pos:[-7.4,3.6,-5],r:2.8,spd:.45},{pos:[7.4,3.6,-5],r:2.8,spd:-.45},{pos:[0,-.35,.25],r:5.8,spd:.16,flat:!0}];for(const h of c){const u=new lt,d=new V(new st(h.r,.18,8,28),l);u.add(d);for(let p=0;p<12;p++){const g=p/12*Math.PI*2,_=new V(new Ue(.32,.55,.24),l);_.position.set(Math.cos(g)*(h.r+.26),Math.sin(g)*(h.r+.26),0),_.rotation.z=g-Math.PI/2,u.add(_)}u.position.set(...h.pos),h.flat&&(u.rotation.x=Math.PI/2),e.add(u),this.gears.push({mesh:u,speed:h.spd,flat:!!h.flat})}this.boardGroup=new lt,this.laserGroup=new lt,e.add(this.boardGroup,this.laserGroup),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_buildQueenMesh(e=!1){const t=new lt,n=e?new rt({color:w.emerald,emissive:w.emerald,emissiveIntensity:.65,metalness:.78,roughness:.14}):new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.55,metalness:.96,roughness:.12}),i=new V(new Mt(.36,.48,.24,16),n);i.position.y=.12;const r=new V(new Mt(.18,.34,.98,12),n);r.position.y=.72;const a=new V(new st(.28,.06,8,18),n);a.rotation.x=Math.PI/2,a.position.y=1.2;const o=new V(new Mt(.35,.2,.34,8),n);o.position.y=1.42;const l=new V(new Nt(.16,0),new Me({color:e?w.opticWhite:w.cyan}));return l.position.y=1.78,t.add(i,r,a,o,l),t.userData={mat:n,orb:l},t}_cellWorld(e,t){const n=this.puzzle.n,i=n===5?1.56:1.34,r=(n-1)*i/2;return new L(t*i-r,.12,e*i-r+.3)}_startPhase(e){for(this.phase=e,this.puzzle=Rm(e,Date.now()+e*313),this.queens=[],this.blocked.clear(),this.fallingShards=[],this.hintIdx=-1,this.hintTimer=0,this.shardTimer=(e===1?5.6:4.2)*this.diff.hazardRate;this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);for(;this.laserGroup.children.length;)this.laserGroup.remove(this.laserGroup.children[0]);this.tileMeshes=[];const t=this.puzzle.n,n=t===5?1.56:1.34,i=t*n+.85,r=new V(new Ue(i,.34,i),new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.35,metalness:.96,roughness:.16}));r.position.set(0,-.2,.3),this.boardGroup.add(r);for(let a=0;a<t;a++)for(let o=0;o<t;o++){const l=a*t+o,c=this._cellWorld(a,o),h=(a+o)%2===0,u=h?337978:656415,d=new rt({color:u,emissive:h?19034:1573944,emissiveIntensity:.42,metalness:.65,roughness:.18}),p=new V(new Ue(n*.94,.16,n*.94),d);p.position.set(c.x,0,c.z),p.userData={idx:l,r:a,c:o,mat:d,baseHex:u};const g=new V(new Jn(n*.28,n*.42,4),new Me({color:w.cyan,side:xt,transparent:!0,opacity:0}));g.rotation.x=-Math.PI/2,g.rotation.z=Math.PI/4,g.position.y=.1,p.add(g),p.userData.ring=g,this.boardGroup.add(p),this.tileMeshes.push(p)}for(const[a,o]of this.puzzle.locked){const l=this._buildQueenMesh(!0),c=this._cellWorld(a,o);l.position.set(c.x,.08,c.z),l.userData.r=a,l.userData.c=o,this.boardGroup.add(l),this.queens.push({r:a,c:o,locked:!0,mesh:l})}this.engine.camera.position.set(0,t===5?6.7:7.4,t===5?9.8:10.8),this.engine.camera.lookAt(0,1.2,-1.6),this._rebuildLasers(),this.statusMsg=`PHASE ${e}/2 (${t}×${t}): Place ${t} Queens with ZERO crimson laser conflicts!`,this._renderSubHud()}_rebuildLasers(){for(;this.laserGroup.children.length;)this.laserGroup.remove(this.laserGroup.children[0]);const e=this.queens.map(i=>[i.r,i.c]),t=Xo(e),n=new Set;for(const[i,r]of t){n.add(i),n.add(r);const a=this._cellWorld(this.queens[i].r,this.queens[i].c).add(new L(0,1.05,0)),l=this._cellWorld(this.queens[r].r,this.queens[r].c).add(new L(0,1.05,0)).clone().sub(a),c=l.length(),h=new V(new Mt(.065,.065,c,8),new Me({color:w.crimson}));h.position.copy(a).addScaledVector(l,.5),h.quaternion.setFromUnitVectors(new L(0,1,0),l.normalize()),this.laserGroup.add(h)}return this.queens.forEach((i,r)=>{if(i.locked)return;const a=n.has(r);i.mesh.userData.mat.emissive.setHex(a?w.crimson:w.moltenGold),i.mesh.userData.mat.emissiveIntensity=a?1.1:.52,i.mesh.userData.orb.material.color.setHex(a?w.crimson:w.cyan)}),t.length}_spawnFallingShard(){const e=this.puzzle.n,t=new Set(this.queens.map(d=>d.r*e+d.c));for(const d of this.fallingShards)t.add(d.idx);const n=new Set(this.puzzle.solution.map(([d,p])=>d*e+p)),i=[];for(let d=0;d<e*e;d++)!t.has(d)&&!this.blocked.has(d)&&!n.has(d)&&i.push(d);if(!i.length)return;const r=i[Math.floor(Math.random()*i.length)],a=Math.floor(r/e),o=r%e,l=this._cellWorld(a,o),c=En({tint:w.magenta,intensity:1.8});this.shaders.push(c);const h=new V(new Nt(.46,0),c);h.scale.set(.85,1.8,.85),h.position.set(l.x,8.2,l.z),h.userData={isShard:!0,shardIdx:r};const u=new V(new Jn(.28,.56,18),new Me({color:w.magenta,side:xt}));u.rotation.x=-Math.PI/2,u.position.set(l.x,.14,l.z),this.boardGroup.add(h,u),this.fallingShards.push({idx:r,r:a,c:o,mesh:h,reticle:u,y:8.2,landed:!1}),this.engine.audio.playTone(210,.16,"sawtooth",.11)}_smashShard(e){this.boardGroup.remove(e.mesh,e.reticle),this.blocked.delete(e.idx),this.fallingShards=this.fallingShards.filter(n=>n!==e);const t=this.engine.state.addScore(210,1,14);this.wingScore+=t,this.engine.audio.playSfx("slash",{volume:.72,rate:1.2}),this.engine.spawnBurst(e.mesh.position.clone(),{color:w.magenta,secondaryColor:w.cyan,count:22,speed:9}),this.engine.addShake(.2),this.engine.spawnFloatingText(`SHARD SMASH +${t}`,e.mesh.position,"#00F0FF","md"),this._renderSubHud()}triggerHint(){const e=this.puzzle.n,t=this.queens.filter(a=>a.locked).map(a=>[a.r,a.c]),n=Ul(e,t,this.blocked)||this.puzzle.solution,i=new Set(this.queens.map(a=>a.r*e+a.c)),r=n.find(([a,o])=>!i.has(a*e+o));r&&(this.hintIdx=r[0]*e+r[1],this.hintTimer=4.5,this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.6}),this.statusMsg=`EYE VISION: Highlighted safe Queen square (${r[0]+1}, ${r[1]+1})!`),this._renderSubHud()}triggerShatterAllOverdrive(){if(!this.engine.state.consumeOverdrive(50))return;const e=this.fallingShards.length;for(const t of[...this.fallingShards])this.boardGroup.remove(t.mesh,t.reticle),this.blocked.delete(t.idx),this.engine.spawnBurst(t.mesh.position.clone(),{color:w.gold,secondaryColor:w.cyan,count:16,speed:8});this.fallingShards=[],this.timeLeft+=8,this.engine.audio.playSfx("burst",{volume:.85}),this.engine.flashScreen("rgba(0, 255, 136, 0.4)",220),this.engine.spawnFloatingText(`CLOCKWORK PURGE! ${e} SHARDS +8s`,null,"#00FF88","lg"),this._renderSubHud()}onPointerMove(e,t){if(this.finished)return;this.engine.raycaster.setFromCamera(t,this.engine.camera);const n=this.fallingShards.map(r=>r.mesh),i=this.engine.raycaster.intersectObjects([...n,...this.tileMeshes],!1);this.engine.canvas.style.cursor=i.length?"pointer":"default"}onPointerDown(e,t){if(this.finished)return;this.engine.raycaster.setFromCamera(t,this.engine.camera);const n=this.engine.raycaster.intersectObjects(this.fallingShards.map(g=>g.mesh),!1);if(n.length){const g=this.fallingShards.find(_=>_.mesh===n[0].object);if(g){this._smashShard(g);return}}const i=this.engine.raycaster.intersectObjects(this.queens.map(g=>g.mesh),!0);let r=-1,a=-1;if(i.length){let g=i[0].object;for(;g&&g.userData.r===void 0;)g=g.parent;g&&(r=g.userData.r,a=g.userData.c)}else{const g=this.engine.raycaster.intersectObjects(this.tileMeshes,!1);g.length&&(r=g[0].object.userData.r,a=g[0].object.userData.c)}if(r===-1)return;const o=this.puzzle.n,l=r*o+a,c=this.fallingShards.find(g=>g.idx===l&&g.landed);if(c){this._smashShard(c);return}const h=this.queens.findIndex(g=>g.r===r&&g.c===a);if(h!==-1){if(this.queens[h].locked){this.statusMsg="That Emerald Relic Queen is locked into the clockwork!",this.engine.audio.playTone(240,.08,"triangle",.14),this._renderSubHud();return}this.boardGroup.remove(this.queens[h].mesh),this.queens.splice(h,1),this.engine.audio.playTone(320,.08,"triangle",.14),this._rebuildLasers(),this._renderSubHud();return}if(this.queens.length>=o){this.statusMsg=`Max ${o} Queens placed — click an existing gold Queen to move it!`,this._renderSubHud();return}const u=this._buildQueenMesh(!1),d=this._cellWorld(r,a);u.position.set(d.x,.08,d.z),u.userData.r=r,u.userData.c=a,this.boardGroup.add(u),this.queens.push({r,c:a,locked:!1,mesh:u}),this.hintIdx===l&&(this.hintIdx=-1);const p=this._rebuildLasers();if(p===0){const g=this.engine.state.addScore(180,1,12);if(this.wingScore+=g,this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(d.clone().add(new L(0,1.1,0)),{color:w.gold,secondaryColor:w.emerald,count:14,speed:6}),this.statusMsg=`SAFE CROWN! ${this.queens.length}/${o} Queens aligned.`,this.queens.length===o)if(this.phase===1){this.wingScore+=this.engine.state.addScore(750,2,28),this.timeLeft+=Math.round(45*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.flashScreen("rgba(0, 255, 136, 0.45)",280),this.engine.spawnFloatingText("PHASE I CHECKMATE! 6×6 NEXT!",null,"#00FF88","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0,this.wingScore+=this.engine.state.addScore(1350+Math.round(this.timeLeft*25),3,45),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(255, 215, 0, 0.55)",360),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}}else this.engine.state.breakCombo(6),this.engine.audio.playErrorBuzz(),this.engine.addShake(.2),this.statusMsg=`CONFLICT! ${p} crimson laser crossing(s) — relocate a Queen!`,this.engine.host.taunt("mistake",{cooldown:5.5,mood:"taunt"});this._renderSubHud()}onKeyDown(e){e.code==="KeyH"?this.triggerHint():e.code==="KeyE"?this.triggerShatterAllOverdrive():e.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var i,r,a;if(!this.hudEl||!this.puzzle)return;const e=this.puzzle.n,t=Xo(this.queens.map(o=>[o.r,o.c])).length,n=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">PHASE ${this.phase}/2 · QUEENS</span>
          <span class="v text-emerald">${this.queens.length}/${e} CROWNED</span>
        </div>
        <div class="subhud-pill">
          <span class="k">CONFLICTS</span>
          <span class="v ${t===0?"text-lime":"text-crimson"}">${t}</span>
        </div>
        <div class="subhud-pill">
          <span class="k">SHARDS</span>
          <span class="v text-magenta" id="q-shards">${this.fallingShards.length}</span>
        </div>
        <div class="subhud-pill">
          <span class="k">CLOCK</span>
          <span class="v ${this.timeLeft<15?"text-crimson":"text-gold"}" id="q-clock">${this.timeLeft.toFixed(1)}s</span>
        </div>
        <button class="hud-action-btn" id="btn-q-hint" type="button">EYE HINT [H]</button>
        <button class="hud-action-btn ${n?"ready":"disabled"}" id="btn-q-od" type="button">PURGE [E]</button>
        <button class="hud-action-btn" id="btn-q-reset" type="button">CLEAR [R]</button>
      </div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
        <span style="color:#00FF88">♛ EMERALD = RELIC</span>
        <span style="color:#FF0099">◆ CLICK SHARDS TO SMASH</span>
      </div>
    `,(i=document.getElementById("btn-q-hint"))==null||i.addEventListener("click",()=>this.triggerHint()),(r=document.getElementById("btn-q-od"))==null||r.addEventListener("click",()=>this.triggerShatterAllOverdrive()),(a=document.getElementById("btn-q-reset"))==null||a.addEventListener("click",()=>this._startPhase(this.phase))}update(e,t){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-e),this.hintTimer=Math.max(0,this.hintTimer-e),this.hintTimer<=0&&(this.hintIdx=-1);for(const n of this.shaders)n.uniforms.uTime&&(n.uniforms.uTime.value=t);for(const n of this.gears)n.flat,n.mesh.rotation.z+=n.speed*e;this.shardTimer-=e,this.shardTimer<=0&&this.fallingShards.length<(this.phase===1?3:4)&&(this._spawnFallingShard(),this.shardTimer=(this.phase===1?6.8:4.8)*this.diff.hazardRate);for(const n of this.fallingShards)if(n.mesh.rotation.y=t*3.8,n.landed)n.reticle.rotation.z=t*3;else{n.y-=(this.phase===1?1.85:2.55)*e,n.y<=.85&&(n.y=.85,n.landed=!0,this.blocked.add(n.idx),this.engine.audio.playSfx("impact",{volume:.45,rate:1.1}),this.engine.addShake(.18),this.engine.spawnBurst(n.mesh.position.clone(),{color:w.magenta,secondaryColor:w.gold,count:12,speed:5})),n.mesh.position.y=n.y;const i=.7+Math.sin(t*14)*.25;n.reticle.scale.setScalar(i)}for(const n of this.queens)n.mesh.userData.orb.rotation.y=t*2.8;for(let n=0;n<this.tileMeshes.length;n++){const i=this.tileMeshes[n].userData.ring;n===this.hintIdx?(i.material.color.setHex(w.cyan),i.material.opacity=.65+Math.sin(t*10)*.35):i.material.opacity=0}if(Math.floor(t*10)!==this._lastTick){this._lastTick=Math.floor(t*10);const n=document.getElementById("q-clock"),i=document.getElementById("q-shards");n&&(n.textContent=`${this.timeLeft.toFixed(1)}s`,n.className=`v ${this.timeLeft<15?"text-crimson":"text-gold"}`),i&&(i.textContent=`${this.fallingShards.length}`)}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Study clockwork jammed!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}const Im=["KeyA","KeyS","KeyD","KeyF","KeyG","KeyH","KeyJ","KeyK"],Fm=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8"];class Um{constructor(e,t,{bonusSeconds:n=0,onWin:i,onFail:r}={}){this.engine=e,this.wing=t,this.bonusSeconds=n,this.onWin=i,this.onFail=r,this.diff=e.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(85*this.diff.timeMult)+n,this.rounds=Cm(Date.now()),this.roundIdx=0,this.demoPlaying=!1,this.demoStep=0,this.demoTimer=0,this.inputIdx=0,this.duelChart=[],this.duelTime=0,this.duelHits=0,this.duelRequired=10,this.duelMeshes=new Map,this.strikeZ=1.65,this.spawnY=10.6,this.hitY=1.15,this.fallDuration=2.05,this.keyMeshes=[],this.pipeBeams=[],this.keyPressAnim=new Float32Array(8),this.shaders=[],this.finished=!1,this.statusMsg="Listen to Vorath’s haunted hymn...",this.hudEl=document.getElementById("mode-subhud")}init(e){this.root=e,this.engine.scene.background=new Se(w.obsidian),this.engine.scene.fog=new cn(263972,.02),this.engine.baseFov=58,e.add(new Qn(w.cobalt,.65));const t=new pt(w.gold,70,48,1.3);t.position.set(0,10,7);const n=new pt(w.magenta,55,42,1.3);n.position.set(-10,7,1);const i=new pt(w.cyan,55,42,1.3);i.position.set(10,7,1),e.add(t,n,i);const r=ei({tileScale:.4,accentA:w.cobalt,accentB:w.magenta});this.shaders.push(r);const a=new V(new wt(50,50),r);a.rotation.x=-Math.PI/2,a.position.y=-1.6,e.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,28,15.6,w.cobalt);o.position.set(0,6.2,-11.5),e.add(o);const l=new rt({color:w.gold,emissive:w.moltenGold,emissiveIntensity:.45,metalness:.96,roughness:.14}),c=En({tint:w.cobalt,intensity:1.4});this.shaders.push(c);const h=new V(new Ue(11.6,1.4,3.4),c);h.position.set(0,-.35,2);const u=new V(new Ue(11.9,.18,3.6),l);u.position.set(0,.36,2),e.add(h,u),this.strikeLine=new V(new Ue(11.2,.12,.25),new Me({color:w.gold,transparent:!0,opacity:.25})),this.strikeLine.position.set(0,this.hitY,.35),e.add(this.strikeLine);const d=1.32,p=7*d/2;this.keyMeshes=[],this.pipeBeams=[];for(let g=0;g<8;g++){const _=Hi[g],m=g*d-p,f=8.4+Math.abs(g-3.5)*1.15,M=new V(new Mt(.32,.26,f,14),g%2===0?l:c);M.position.set(m,f/2+.3,-1.35),e.add(M);const E=new V(new st(.36,.06,8,18),new Me({color:_.color}));E.rotation.x=Math.PI/2,E.position.set(m,1.5,-1.35),e.add(E);const y=Il(_.color,.06);this.pipeBeams.push(y);const C=new V(new wt(1.18,14),y);C.position.set(m,6.8,-.3),e.add(C);const R=new rt({color:w.indigoVoid,emissive:_.color,emissiveIntensity:.55,metalness:.35,roughness:.15}),A=new V(new Ue(1.1,.5,2.55),R);A.position.set(m,.65,2.15),A.userData={lane:g,mat:R,baseY:.65,spec:_};const P=new V(new Ue(.92,.08,2.25),new Me({color:_.color}));P.position.y=.27,A.add(P),e.add(A),this.keyMeshes.push(A)}this.noteGroup=new lt,e.add(this.noteGroup),this.engine.camera.position.set(0,4.9,9.8),this.engine.camera.lookAt(0,3.2,-2.5),this.engine.audio.playMusic("foyer"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:4.8}),this._startEchoDemo(),this._renderSubHud()}_pulsePipe(e,t=.55,n=.85,i=!0){const r=Hi[e];this.keyPressAnim[e]=1,i&&this.engine.audio.playOrganNote(r.freq,t,n);const a=this.keyMeshes[e];this.engine.spawnBurst(new L(a.position.x,1.3,1.2),{color:r.color,secondaryColor:w.gold,count:9,speed:5.5,gravity:-2,life:.45})}_startEchoDemo(){this.demoPlaying=!0,this.demoStep=0,this.demoTimer=.65,this.inputIdx=0,this.statusMsg=`ECHO ROUND ${this.roundIdx+1}/3: Watch & listen to Vorath’s pipes...`,this._renderSubHud()}_startPhase2Duel(){for(this.phase=2,this.demoPlaying=!1,this.duelChart=Pm(this.engine.state.data.difficulty,Date.now()),this.duelRequired=Math.max(8,Math.floor(this.duelChart.filter(n=>!n.isHazard).length*.58)),this.duelTime=0,this.duelHits=0,this.fallDuration=this.engine.state.data.difficulty==="nightmare"?1.55:2,this.strikeLine.material.opacity=.92,this.timeLeft=Math.max(this.timeLeft,36);this.noteGroup.children.length;)this.noteGroup.remove(this.noteGroup.children[0]);this.duelMeshes.clear();const e=1.32,t=7*e/2;for(const n of this.duelChart){const i=Hi[n.lane],r=new lt,a=n.isHazard?w.crimson:i.color,o=new V(new st(.48,n.isHazard?.14:.11,10,n.isHazard?4:24),new Me({color:a})),l=new V(new Nt(n.isHazard?.34:.24,0),new Me({color:n.isHazard?w.crimson:w.opticWhite}));r.add(o,l),r.position.set(n.lane*e-t,this.spawnY+5,.35),r.visible=!1,this.noteGroup.add(r),this.duelMeshes.set(n.id,r)}this.engine.audio.playMusic("action"),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.flashScreen("rgba(0, 240, 255, 0.48)",280),this.engine.spawnFloatingText("PHASE II: HARMONIC OVERDRIVE DUEL!",null,"#00F0FF","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this.statusMsg=`PHASE II DUEL: Hit ${this.duelRequired} falling chord rings! Press SPACE on RED spikes!`,this._renderSubHud()}pressLane(e){if(!(this.finished||e<0||e>7))if(this.phase===1){if(this.demoPlaying)return;this._pulsePipe(e,.5,.9,!0);const t=this.rounds[this.roundIdx];if(t[this.inputIdx]===e){this.inputIdx++;const n=this.engine.state.addScore(150,1,10);if(this.wingScore+=n,this.statusMsg=`CLEAN NOTE (${this.inputIdx}/${t.length})!`,this.inputIdx>=t.length){this.roundIdx++;const i=this.engine.state.addScore(420,2,18);if(this.wingScore+=i,this.engine.flashScreen("rgba(255, 215, 0, 0.35)",220),this.engine.spawnFloatingText(`HYMN ${this.roundIdx}/3 SHATTERED! +${i}`,null,"#FFD700","lg"),this.roundIdx>=this.rounds.length){this._startPhase2Duel();return}this._startEchoDemo()}}else this.engine.state.breakCombo(12),this.engine.audio.playErrorBuzz(),this.engine.addShake(.32),this.engine.flashScreen("rgba(255, 17, 51, 0.4)",200),this.engine.spawnFloatingText("DISCORD! REPLAYING HYMN...",null,"#FF1133","md"),this.engine.host.taunt("mistake",{cooldown:4.5,mood:"taunt"}),this._startEchoDemo();this._renderSubHud()}else{this._pulsePipe(e,.42,.92,!0);const t=.38;let n=null,i=1/0;for(const a of this.duelChart){if(a.judged||a.lane!==e)continue;const o=Math.abs(a.hitTime-this.duelTime);o<=t&&o<i&&(i=o,n=a)}if(!n)return;n.judged=!0;const r=this.duelMeshes.get(n.id);if(r&&(r.visible=!1),n.isHazard)n.result="bad",this.engine.state.breakCombo(16),this.engine.audio.playErrorBuzz(),this.engine.addShake(.45),this.engine.flashScreen("rgba(255, 17, 51, 0.5)",220),this.engine.spawnFloatingText("CURSED NOTE! USE SPACE!",r==null?void 0:r.position,"#FF1133","md");else{const a=i<.16;n.result=a?"perfect":"great",this.duelHits++;const o=this.engine.state.addScore(a?320:210,1,14);this.wingScore+=o,this.engine.addShake(a?.16:.08),this.engine.spawnBurst(r.position.clone(),{color:Hi[e].color,secondaryColor:w.gold,count:a?22:12,speed:8.5}),this.engine.spawnFloatingText(`${a?"PERFECT":"GREAT"}! +${o}`,r.position,a?"#FFD700":"#00F0FF",a?"md":"sm"),this.duelHits>=this.duelRequired&&this.engine.state.data.combo>=5&&this.engine.host.taunt("combo",{cooldown:5.5,mood:"combo"})}this._renderSubHud()}}shatterCorruption(){if(this.phase!==2||this.finished)return;const e=this.duelChart.find(i=>!i.judged&&i.isHazard&&Math.abs(i.hitTime-this.duelTime)<=.55);if(!e)return;e.judged=!0,e.result="parry",this.duelHits++;const t=this.duelMeshes.get(e.id);t&&(t.visible=!1);const n=this.engine.state.addScore(420,2,20);this.wingScore+=n,this.engine.audio.playSfx("slash",{volume:.8,rate:1.25}),this.engine.flashScreen("rgba(0, 240, 255, 0.42)",200),this.engine.addShake(.28),this.engine.spawnBurst(t.position.clone(),{color:w.cyan,secondaryColor:w.crimson,count:28,speed:10}),this.engine.spawnFloatingText(`DISSONANCE PARRIED! +${n}`,t.position,"#00F0FF","lg"),this._renderSubHud()}onPointerMove(e,t){if(this.finished)return;this.engine.raycaster.setFromCamera(t,this.engine.camera);const n=this.engine.raycaster.intersectObjects(this.keyMeshes,!0);this.engine.canvas.style.cursor=n.length?"pointer":"default"}onPointerDown(e,t){if(this.finished)return;this.engine.raycaster.setFromCamera(t,this.engine.camera);const n=this.engine.raycaster.intersectObjects(this.keyMeshes,!0);if(!n.length)return;let i=n[0].object;for(;i&&i.userData.lane===void 0;)i=i.parent;i&&this.pressLane(i.userData.lane)}onKeyDown(e){if(e.code==="Space"&&this.phase===2){e.preventDefault(),this.shatterCorruption();return}if(e.code==="KeyR"&&this.phase===1&&!this.demoPlaying){this._startEchoDemo();return}const t=Im.indexOf(e.code);if(t!==-1){this.pressLane(t);return}const n=Fm.indexOf(e.code);n!==-1&&this.pressLane(n)}_renderSubHud(){var n,i;if(!this.hudEl)return;const e=this.rounds[Math.min(this.rounds.length-1,this.roundIdx)]||[],t=Hi.map(r=>`<button class="organ-key-btn" data-lane="${r.index}" style="border-color:${r.hex};color:${r.hex}"><strong>${r.key}</strong><span>${r.label}</span></button>`).join("");this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">PHASE ${this.phase}/2 · ORGAN</span>
          <span class="v text-cyan">${this.phase===1?`HYMN ${this.roundIdx+1}/3 (${this.inputIdx}/${e.length})`:`HITS ${this.duelHits}/${this.duelRequired}`}</span>
        </div>
        <div class="subhud-pill">
          <span class="k">CLOCK</span>
          <span class="v ${this.timeLeft<15?"text-crimson":"text-gold"}">${this.timeLeft.toFixed(1)}s</span>
        </div>
        ${this.phase===1?'<button class="hud-action-btn" id="btn-org-replay" type="button">REPLAY HYMN [R]</button>':'<button class="hud-action-btn ready" id="btn-org-parry" type="button">SHATTER RED [SPACE]</button>'}
      </div>
      <div class="organ-key-bar">${t}</div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
      </div>
    `,(n=document.getElementById("btn-org-replay"))==null||n.addEventListener("click",()=>{this.demoPlaying||this._startEchoDemo()}),(i=document.getElementById("btn-org-parry"))==null||i.addEventListener("click",()=>this.shatterCorruption()),this.hudEl.querySelectorAll(".organ-key-btn").forEach(r=>{r.addEventListener("click",()=>this.pressLane(Number(r.dataset.lane)))})}update(e,t){var n;if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-e);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=t);if(this.phase===1&&this.demoPlaying&&(this.demoTimer-=e,this.demoTimer<=0)){const i=this.rounds[this.roundIdx];this.demoStep<i.length?(this._pulsePipe(i[this.demoStep],.48,.88,!0),this.demoStep++,this.demoTimer=.56):(this.demoPlaying=!1,this.statusMsg=`YOUR TURN! Repeat all ${i.length} glowing pipes (keys A–K or click)!`,this._renderSubHud())}if(this.phase===2){this.duelTime+=e;let i=0;for(const r of this.duelChart){const a=this.duelMeshes.get(r.id);if(r.judged)continue;const o=r.hitTime-this.duelTime;if(o<=this.fallDuration&&o>=-.4){i++;const l=1-o/this.fallDuration;a.visible=!0,a.position.y=this.spawnY+(this.hitY-this.spawnY)*l,a.rotation.z=t*(r.isHazard?6:2.2),a.scale.setScalar(.85+Math.max(0,1-Math.abs(o)*2.5)*.45)}else o<-.4?(r.judged=!0,a.visible=!1,r.isHazard?(r.result="dodged",this.engine.state.addScore(90,0,4)):(r.result="miss",this.engine.state.breakCombo(6))):i++}if(this.duelHits>=this.duelRequired&&(i===0||this.duelHits>=this.duelRequired+3)){this.finished=!0,this.wingScore+=this.engine.state.addScore(1400+Math.round(this.timeLeft*25),3,50),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(0, 240, 255, 0.6)",380),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}if(i===0&&!this.finished){this.duelHits>=this.duelRequired?(this.finished=!0,this.wingScore+=this.engine.state.addScore(1400,3,50),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore})):(this.engine.spawnFloatingText("ENCORE WAVE! KEEP PLAYING!",null,"#FF0099","lg"),this._startPhase2Duel());return}}for(let i=0;i<8;i++){this.keyPressAnim[i]=Math.max(0,this.keyPressAnim[i]-e*2.8);const r=this.keyPressAnim[i],a=this.keyMeshes[i];a.position.y=a.userData.baseY-r*.22,a.userData.mat.emissiveIntensity=.42+r*2.1,this.pipeBeams[i].uniforms.uTime.value=t,this.pipeBeams[i].uniforms.uOpacity.value=.06+r*.52}if(Math.floor(t*5)!==this._lastTick){this._lastTick=Math.floor(t*5);const i=(n=this.hudEl)==null?void 0:n.querySelector(".subhud-strip");if(i){const r=i.querySelectorAll(".subhud-pill .v");r[1]&&(r[1].textContent=`${this.timeLeft.toFixed(1)}s`)}}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The cathedral organ fell silent!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}const Nm={banquet:Nl,lab:Lm,study:Dm,chapel:Um};class Om{constructor(){this.canvas=document.getElementById("game-canvas"),this.state=new Wl,this.audio=new ql(this.state),this.host=new $l(this.state,this.audio),this.engine=new _m(this.canvas,this.state,this.audio,this.host),this.topHud=document.getElementById("top-hud"),this.foyerBar=document.getElementById("foyer-bar"),this.titleScreen=document.getElementById("title-screen"),this.titleMeta=document.getElementById("title-meta"),this.resultModal=document.getElementById("result-modal"),this.blitzModal=document.getElementById("blitz-modal"),this.pauseModal=document.getElementById("pause-modal"),this.hudScore=document.getElementById("hud-score"),this.hudCombo=document.getElementById("hud-combo"),this.hudOdFill=document.getElementById("hud-od-fill"),this.hudOdPct=document.getElementById("hud-od-pct"),this.hudSeals=document.getElementById("hud-seals"),this.muteBtn=document.getElementById("btn-mute"),this.state.subscribe(()=>this.syncHud()),this._bindUi(),this._buildBlitzGrid(),this._syncSettingsInputs(),this.syncHud(),this.showTitle(),this.engine.start(),window.__VORATH_GAME__={showTitle:()=>this.showTitle(),enterFoyer:()=>this.enterFoyer(),launchChase:(e,t=!0)=>this.launchWingChase(es(e),{skipFmv:t}),launchPuzzle:(e,t=!0)=>this.launchWingPuzzle(es(e),8,{skipFmv:t}),launchEscape:(e,t=!1)=>this.launchWingEscape(es(e),{isFinal:t}),showFmvPreview:e=>{const t=es(e);return this.host.playFmvBeat({videoUrl:t.fmv,tag:`WING ${t.roman} · APPARITION VISION`,title:`${t.name}: ${t.puzzleTitle}`,subtitle:t.introLine,durationMs:12e3,accent:t.accentHex})},skipFmv:()=>this.host.skipFmv(),showVictory:()=>this.showFinalVictory({timeLeft:24.5,shardsCollected:6,gatesSmashed:4,caughtCount:0}),getState:()=>({...this.state.data}),getActiveMode:()=>this.engine.activeMode}}_bindUi(){var e,t,n,i,r,a,o,l,c,h,u,d,p,g,_,m,f;document.querySelectorAll(".diff-btn").forEach(M=>{M.addEventListener("click",()=>{this.audio.unlock(),this.audio.playTone(540,.08,"triangle",.14),this.state.setDifficulty(M.dataset.diff),document.querySelectorAll(".diff-btn").forEach(E=>E.classList.toggle("active",E===M))})}),(e=document.getElementById("btn-enter-manor"))==null||e.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("portal",{volume:.72}),this.enterFoyer(!0)}),(t=document.getElementById("btn-title-blitz"))==null||t.addEventListener("click",()=>{this.audio.unlock(),this.blitzModal.classList.remove("hidden")}),(n=document.getElementById("btn-blitz-open"))==null||n.addEventListener("click",()=>{this.blitzModal.classList.remove("hidden")}),(i=document.getElementById("btn-blitz-close"))==null||i.addEventListener("click",()=>{this.blitzModal.classList.add("hidden")}),(r=document.getElementById("btn-blitz-final-escape"))==null||r.addEventListener("click",()=>{this.blitzModal.classList.add("hidden"),this.titleScreen.classList.add("hidden"),this.launchWingEscape(Ft[3],{isFinal:!0})}),(a=document.getElementById("btn-home-foyer"))==null||a.addEventListener("click",()=>{this.resultModal.classList.add("hidden"),this.pauseModal.classList.add("hidden"),this.engine.paused=!1,this.enterFoyer(!1)}),(o=this.muteBtn)==null||o.addEventListener("click",()=>{this.audio.unlock(),this.state.updateSetting("muted",!this.state.data.settings.muted),this.audio.applyVolumes()}),(l=document.getElementById("btn-pause"))==null||l.addEventListener("click",()=>this.togglePause()),(c=document.getElementById("btn-resume"))==null||c.addEventListener("click",()=>this.togglePause(!1)),(h=document.getElementById("btn-pause-foyer"))==null||h.addEventListener("click",()=>{this.togglePause(!1),this.enterFoyer(!1)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>{this.state.resetCampaign(),this._buildBlitzGrid(),this.togglePause(!1),this.enterFoyer(!1),this.host.say("All four seals restored. Fresh blood in the foyer!",{mood:"taunt",duration:3.5})}),(d=document.getElementById("set-bloom"))==null||d.addEventListener("change",M=>{this.state.updateSetting("bloom",M.target.checked)}),(p=document.getElementById("set-fmv"))==null||p.addEventListener("change",M=>{this.state.updateSetting("fmvOverlays",M.target.checked)}),(g=document.getElementById("set-subs"))==null||g.addEventListener("change",M=>{this.state.updateSetting("subtitles",M.target.checked)}),(_=document.getElementById("set-eye"))==null||_.addEventListener("change",M=>{this.state.updateSetting("eyeTracking",M.target.checked)}),(m=document.getElementById("set-music"))==null||m.addEventListener("input",M=>{this.state.updateSetting("musicVolume",Number(M.target.value)),this.audio.applyVolumes()}),(f=document.getElementById("set-sfx"))==null||f.addEventListener("input",M=>{this.state.updateSetting("sfxVolume",Number(M.target.value)),this.audio.applyVolumes()}),window.addEventListener("keydown",M=>{M.code==="Escape"&&this.state.data.mode!=="title"&&!this.host.isFmvActive()&&(this.blitzModal.classList.contains("hidden")?this.resultModal.classList.contains("hidden")&&this.togglePause():this.blitzModal.classList.add("hidden"))})}_syncSettingsInputs(){const e=this.state.data.settings,t=(n,i,r)=>{const a=document.getElementById(n);a&&(a[i]=r)};t("set-bloom","checked",e.bloom),t("set-fmv","checked",e.fmvOverlays),t("set-subs","checked",e.subtitles),t("set-eye","checked",e.eyeTracking),t("set-music","value",e.musicVolume),t("set-sfx","value",e.sfxVolume),document.querySelectorAll(".diff-btn").forEach(n=>{n.classList.toggle("active",n.dataset.diff===this.state.data.difficulty)})}_buildBlitzGrid(){const e=document.getElementById("blitz-grid");if(e){e.innerHTML="";for(const t of Ft){const n=this.state.data.wingRanks[t.id],i=document.createElement("div");i.className="blitz-card",i.style.setProperty("--w-accent",t.accentHex),i.innerHTML=`
        <img src="${t.mural}" alt="${t.name}" />
        <div class="blitz-info">
          <h3>${t.roman}. ${t.name} ${n?`<span style="color:#FFD700">[${n}]</span>`:""}</h3>
          <p>${t.puzzleTitle}</p>
          <div class="blitz-btns">
            <button data-act="full" type="button">FULL RUN</button>
            <button data-act="chase" type="button">CHASE</button>
            <button data-act="puzzle" type="button">PUZZLE</button>
            <button data-act="escape" type="button">ESCAPE</button>
          </div>
        </div>
      `,i.querySelectorAll("button").forEach(r=>{r.addEventListener("click",()=>{this.audio.unlock(),this.blitzModal.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.titleScreen.classList.add("hidden"),this.engine.paused=!1;const a=r.dataset.act;a==="full"?this.launchWingChase(t,{skipFmv:!1}):a==="chase"?this.launchWingChase(t,{skipFmv:!0}):a==="puzzle"?this.launchWingPuzzle(t,8,{skipFmv:!0}):a==="escape"&&this.launchWingEscape(t,{isFinal:!1})})}),e.appendChild(i)}}}_buildFoyerBar(){if(this.foyerBar&&(this.foyerBar.innerHTML="",Ft.forEach((e,t)=>{const n=this.state.data.sealsBroken.includes(e.id),i=this.state.data.wingRanks[e.id],r=document.createElement("button");r.type="button",r.className=`wing-crest ${n?"cleared":""}`,r.style.setProperty("--w-accent",e.accentHex),r.innerHTML=`
        <div class="wc-top">
          <span>[${t+1}] WING ${e.roman}</span>
          <span>${n?`✓ ${i||"A"}`:"LOCKED"}</span>
        </div>
        <div class="wc-name">${e.name}</div>
        <div class="wc-sub">${e.puzzleTitle}</div>
      `,r.addEventListener("click",()=>{this.engine.activeMode&&this.engine.activeMode.triggerGlideToWing?this.engine.activeMode.triggerGlideToWing(e):this.launchWingChase(e)}),this.foyerBar.appendChild(r)}),this.state.allSealsBroken())){const e=document.createElement("button");e.type="button",e.className="wing-crest vault-crest",e.style.setProperty("--w-accent","#00FF88"),e.innerHTML=`
        <div class="wc-top"><span>7TH VAULT</span><span>OPEN!</span></div>
        <div class="wc-name">GRAND ESCAPE</div>
        <div class="wc-sub">CLAIM THE MANOR</div>
      `,e.addEventListener("click",()=>this.launchWingEscape(Ft[3],{isFinal:!0})),this.foyerBar.appendChild(e)}}syncHud(){const e=this.state.data;this.hudScore&&(this.hudScore.textContent=e.score.toLocaleString()),this.hudCombo&&(this.hudCombo.textContent=e.combo>0?`×${e.multiplier} (${e.combo})`:"×1"),this.hudOdFill&&(this.hudOdFill.style.width=`${Math.round(e.overdrive)}%`),this.hudOdPct&&(this.hudOdPct.textContent=`${Math.round(e.overdrive)}%`),this.muteBtn&&(this.muteBtn.textContent=e.settings.muted?"♫ OFF":"♫ ON"),this.hudSeals&&(this.hudSeals.innerHTML=Ft.map(t=>{const n=e.sealsBroken.includes(t.id);return`<div class="seal-pip ${n?"broken":""}" style="--seal-col:${t.accentHex}" title="${t.name}: ${n?"Seal Broken":"Active"}"><span>${t.roman}</span></div>`}).join("")),this.titleMeta&&(this.titleMeta.textContent=`HIGH SCORE ${e.highScore.toLocaleString()} · SEALS BROKEN ${e.sealsBroken.length}/4 · DIFFICULTY ${e.difficulty.toUpperCase()}`)}togglePause(e=null){const t=e===null?!this.engine.paused:e;this.engine.paused=t,this.pauseModal.classList.toggle("hidden",!t)}showTitle(){this.state.data.mode="title",this.topHud.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.pauseModal.classList.add("hidden"),this.titleScreen.classList.remove("hidden"),this.host.skipFmv(),this.engine.paused=!1,this.engine.setMode(new Go(this.engine,{isTitleBackdrop:!0})),this.syncHud()}async enterFoyer(e=!1){this.state.data.mode="foyer",this.state.data.activeWingId=null,this.titleScreen.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),this.foyerBar.classList.remove("hidden"),this._buildFoyerBar(),this.engine.audio.playMusic("foyer"),this.engine.setMode(new Go(this.engine,{isTitleBackdrop:!1,onSelectWing:t=>this.launchWingChase(t,{skipFmv:!1}),onEnterFinalVault:()=>this.launchWingEscape(Ft[3],{isFinal:!0})})),e&&await this.host.playFmvBeat({videoUrl:"./assets/fmv/fmv_eye_portal.mp4",tag:"INVITATION VII · OPEN EYE",title:"WELCOME TO VORATH MANOR",subtitle:"Shatter all four Wing Seals, survive the corridors, and outrun the Hollow Reaper.",durationMs:2400,accent:"#FFD700"}),this.host.taunt("foyer",{cooldown:.5,mood:"intro",duration:4.8}),this.syncHud()}async launchWingChase(e,{skipFmv:t=!1}={}){this.state.data.mode="chase",this.state.data.activeWingId=e.id,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),t||await this.host.playFmvBeat({videoUrl:e.fmv,tag:`WING ${e.roman} · APPARITION VISION`,title:e.name,subtitle:e.introLine,durationMs:2200,accent:e.accentHex}),this.engine.setMode(new vm(this.engine,e,{onComplete:n=>{this.launchWingPuzzle(e,n.bonusSeconds,{skipFmv:!0})}}))}async launchWingPuzzle(e,t=0,{skipFmv:n=!0}={}){this.state.data.mode="puzzle",this.state.data.activeWingId=e.id,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),n||await this.host.playFmvBeat({videoUrl:e.fmv,tag:`BOSS CHAMBER · WING ${e.roman}`,title:e.puzzleTitle,subtitle:e.subtitle,durationMs:2e3,accent:e.accentHex});const i=Nm[e.id]||Nl;this.engine.setMode(new i(this.engine,e,{bonusSeconds:t,onWin:({wingScore:r})=>{this.state.recordWingClear(e.id,r),this._buildBlitzGrid(),this.showModal({tag:`SEAL ${e.roman} SHATTERED!`,title:`${e.name} CONQUERED`,rank:Yo(r,this.state.data.difficulty),body:"The lock splits wide — ALARM! The Hollow Reaper is loose in the hallway. Sprint to the Grand Eye Exit Portal!",stats:[{k:"WING SCORE",v:r.toLocaleString()},{k:"MAX STREAK",v:`×${this.state.data.multiplier} (${this.state.data.maxCombo})`},{k:"SEALS",v:`${this.state.data.sealsBroken.length}/4`}],actions:[{label:"☠ RUN ESCAPE PHASE!",cls:"crimson-btn",fn:()=>this.launchWingEscape(e,{isFinal:!1})},{label:"RETURN TO FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})},onFail:({reason:r})=>{this.showModal({tag:`WING ${e.roman} · SEAL HELD`,title:"VORATH LAUGHS",rank:"C",body:r||"Time expired inside the chamber. Strike back immediately with full momentum!",stats:[{k:"TOTAL SCORE",v:this.state.data.score.toLocaleString()},{k:"SEALS",v:`${this.state.data.sealsBroken.length}/4`}],actions:[{label:"↻ RETRY BOSS PUZZLE",cls:"gold-btn",fn:()=>this.launchWingPuzzle(e,6,{skipFmv:!0})},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})}}))}launchWingEscape(e,{isFinal:t=!1}={}){this.state.data.mode="escape",this.state.data.activeWingId=e.id,this.state.data.isFinalEscape=t,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),this.engine.setMode(new ym(this.engine,e,{isFinal:t,onEscaped:n=>{if(t&&!n.timedOut)this.showFinalVictory(n);else if(n.timedOut)this.showModal({tag:"CORRIDOR COLLAPSE",title:"SWALLOWED BY THE HALL",rank:"B",body:"The shifting labyrinth snapped shut before you reached the Eye Portal. Dash faster and use SPACE Prism Flash to blind the Reaper!",stats:[{k:"SHARDS",v:String(n.shardsCollected)},{k:"MIRRORS",v:String(n.gatesSmashed)},{k:"REAPER HITS",v:String(n.caughtCount)}],actions:[{label:"↻ RETRY ESCAPE",cls:"crimson-btn",fn:()=>this.launchWingEscape(e,{isFinal:t})},{label:"GRAND FOYER",cls:"gold-btn",fn:()=>this.enterFoyer(!1)}]});else{const i=this.state.allSealsBroken();this.showModal({tag:"PORTAL BREACH COMPLETE",title:"ESCAPED THE REAPER!",rank:n.caughtCount===0?"S+":"S",body:i?"ALL FOUR SEALS ARE SHATTERED! The 7th Vault Eye Door above the grand staircase is blazing wide open!":`You dove back into the Grand Foyer with ${n.timeLeft.toFixed(1)}s left! Pick the next sealed wing.`,stats:[{k:"TIME LEFT",v:`${n.timeLeft.toFixed(1)}s`},{k:"SOUL SHARDS",v:String(n.shardsCollected)},{k:"MIRRORS SMASHED",v:String(n.gatesSmashed)},{k:"SEALS BROKEN",v:`${this.state.data.sealsBroken.length}/4`}],actions:i?[{label:"◈ ENTER 7TH VAULT ESCAPE",cls:"gold-btn",fn:()=>this.launchWingEscape(Ft[3],{isFinal:!0})},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]:[{label:"◈ BACK TO GRAND FOYER",cls:"gold-btn",fn:()=>this.enterFoyer(!1)}]})}}}))}showFinalVictory(e){this.state.data.mode="victory",this.host.taunt("victory",{cooldown:0,mood:"clear",duration:6.5}),this.showModal({tag:"THE SEVENTH SEAT IS YOURS",title:"MASTER OF VORATH MANOR",rank:"S+",body:"Every seal shattered, every optical nightmare conquered, and the Hollow Reaper left howling behind the closing Eye.",stats:[{k:"FINAL SCORE",v:this.state.data.score.toLocaleString()},{k:"HIGH SCORE",v:this.state.data.highScore.toLocaleString()},{k:"MAX COMBO",v:String(this.state.data.maxCombo)},{k:"TIME LEFT",v:`${e.timeLeft.toFixed(1)}s`}],actions:[{label:"◈ PLAY AGAIN (GRAND FOYER)",cls:"gold-btn",fn:()=>this.enterFoyer(!1)},{label:"⚡ BLITZ ARCADE",cls:"cyan-btn",fn:()=>{this.resultModal.classList.add("hidden"),this.blitzModal.classList.remove("hidden")}}]})}showModal({tag:e,title:t,rank:n,body:i,stats:r=[],actions:a=[]}){document.getElementById("res-tag").textContent=e,document.getElementById("res-title").textContent=t,document.getElementById("res-rank").textContent=n,document.getElementById("res-body").textContent=i,document.getElementById("res-stats").innerHTML=r.map(l=>`<div class="ms-item"><span>${l.k}</span><strong>${l.v}</strong></div>`).join("");const o=document.getElementById("res-actions");o.innerHTML="";for(const l of a){const c=document.createElement("button");c.type="button",c.className=l.cls||"gold-btn",c.textContent=l.label,c.addEventListener("click",()=>{this.resultModal.classList.add("hidden"),l.fn()}),o.appendChild(c)}this.resultModal.classList.remove("hidden")}}new Om;
