(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();const P=Object.freeze({obsidian:328968,indigoVoid:590874,plumVoid:1442601,abyssBlue:265512,opticWhite:16777215,gold:16766720,moltenGold:16754688,cyan:61695,magenta:16711833,ultraviolet:10289407,cobalt:22015,crimson:16716083,emerald:65416,acidLime:3800852,solarOrange:16733440}),ti=Object.freeze({obsidian:"#050508",indigoVoid:"#09041A",plumVoid:"#160329",opticWhite:"#FFFFFF",gold:"#FFD700",moltenGold:"#FFA800",cyan:"#00F0FF",magenta:"#FF0099",ultraviolet:"#9D00FF",cobalt:"#0055FF",crimson:"#FF1133",emerald:"#00FF88",acidLime:"#39FF14",solarOrange:"#FF5500"}),Fn=Object.freeze({initiate:{id:"initiate",label:"INITIATE",tagline:"Generous clocks, moderate hazards",timeMult:1.35,chaseSpeed:28,chaseDuration:15,hazardRate:1.35,stalkerSpeed:4.3,scoreMult:1,aiDepth:1},overdrive:{id:"overdrive",label:"OVERDRIVE",tagline:"Signature high-octane Vorath chaos",timeMult:1,chaseSpeed:37,chaseDuration:17,hazardRate:1,stalkerSpeed:5.5,scoreMult:1.5,aiDepth:2},nightmare:{id:"nightmare",label:"NIGHTMARE",tagline:"Razor timers, lethal reaper speed",timeMult:.78,chaseSpeed:46,chaseDuration:19,hazardRate:.72,stalkerSpeed:6.7,scoreMult:2.25,aiDepth:2}}),Ce=Object.freeze([{id:"banquet",roman:"I",name:"THE BANQUET",puzzleTitle:"CURSED CAKE OVERDRIVE",subtitle:"Carve balanced feast slices before neon acid consumes the table",classicRef:"Obsidian Banquet Slice Trial",accent:P.crimson,secondary:P.magenta,accentHex:ti.crimson,secondaryHex:ti.magenta,mural:"./assets/plates/banquet_mural.jpg",fmv:"./assets/fmv/fmv_obsidian_hearth.mp4",portalPos:[-11.8,2.7,-1.8],portalRotY:.78,introLine:"Six rivals took their seats. Only one kept their skull. Slice clean — the frosting bites back.",phase2Line:"SECOND COURSE! Acidic oil-slick is bleeding through the icing. Carve fast or starve!",clearLine:"A surgical feast! Run — the dining hall hates empty plates!"},{id:"lab",roman:"II",name:"THE LAB",puzzleTitle:"OIL-SLICK INFECTION",subtitle:"Clone, leap, and detonate volatile spores in a timed mitosis duel",classicRef:"Oil-Slick Mitosis Trial",accent:P.acidLime,secondary:P.ultraviolet,accentHex:ti.acidLime,secondaryHex:ti.ultraviolet,mural:"./assets/plates/lab_alchemy_dome.jpg",fmv:"./assets/fmv/fmv_grimoire_orb.mp4",portalPos:[-7.8,2.7,-7.2],portalRotY:.44,introLine:"Peer into the lens, mortal. One drop of my oil-slick devours empires. Show me your immune system.",phase2Line:"MUTATION PROTOCOL! Volatile lime spores armed. One chain reaction flips the entire slide!",clearLine:"Containment breached! Outrun what just crawled off the glass!"},{id:"study",roman:"III",name:"THE STUDY",puzzleTitle:"CLOCKWORK QUEENS",subtitle:"Crown zero-conflict crystal queens while smashing falling skeleton shards",classicRef:"Clockwork Queens Chess Trial",accent:P.emerald,secondary:P.gold,accentHex:ti.emerald,secondaryHex:ti.gold,mural:"./assets/plates/study_clockwork_library.jpg",fmv:"./assets/fmv/fmv_neon_vault.mp4",portalPos:[-2.8,2.7,-10.3],portalRotY:.14,introLine:"Every queen covets every crown. Place them without crossing sightlines — before my skeletons drop.",phase2Line:"GRANDMASTER CLOCKWORK! Six queens, one locked relic, zero mercy. Watch the ceiling!",clearLine:"Checkmate, intruder. The library walls are closing to collect the board!"},{id:"chapel",roman:"IV",name:"THE CHAPEL",puzzleTitle:"PHANTOM ORGAN",subtitle:"Echo the haunted hymn, then survive the falling harmonic beam duel",classicRef:"Cathedral Pipe Organ Trial",accent:P.cobalt,secondary:P.cyan,accentHex:ti.cobalt,secondaryHex:ti.cyan,mural:"./assets/plates/chapel_organ_altar.jpg",fmv:"./assets/fmv/fmv_eye_portal.mp4",portalPos:[2.8,2.7,-10.3],portalRotY:-.14,introLine:"Play what the mansion remembers. Every wrong pipe cracks another rib in the chandelier.",phase2Line:"FULL CATHEDRAL OVERDRIVE! Ride the falling chord beams — shatter crimson traps with SPACE!",clearLine:"The rose window hears you! Sprint to the Eye before the choir wakes!"},{id:"gallery",roman:"V",name:"THE GALLERY",puzzleTitle:"KNIGHTS SWAP BLITZ",subtitle:"Trade Gold and Oil-Slick Knights via L-leaps over erupting volcanic marble",classicRef:"Guarini Knights Transposition",accent:P.solarOrange,secondary:P.gold,accentHex:ti.solarOrange,secondaryHex:ti.gold,mural:"./assets/plates/gallery_knights_arena.jpg",fmv:"./assets/fmv/fmv_gallery_anvil.mp4",portalPos:[7.8,2.7,-7.2],portalRotY:-.44,introLine:"Two gold stallions. Two oil-slick nightmares. Trade their thrones without burning a single hoof.",phase2Line:"VOLCANIC MARBLE! The floor erupts beneath hesitant riders — dodge crimson fissures!",clearLine:"A royal transposition! Outrun the gallery portraits behind you!"},{id:"belfry",roman:"VI",name:"THE BELFRY",puzzleTitle:"SPIDERWEB LASER LOCK",subtitle:"Rotate stained-glass diamond prisms to ignite every crystal eye with twin beams",classicRef:"Belfry Prism Laser Lock",accent:P.ultraviolet,secondary:P.cyan,accentHex:ti.ultraviolet,secondaryHex:ti.cyan,mural:"./assets/plates/belfry_laser_web.jpg",fmv:"./assets/fmv/fmv_belfry_web.mp4",portalPos:[11.8,2.7,-1.8],portalRotY:-.78,introLine:"Bend my belfry lightning through every diamond facet. One dark eye keeps the attic barred.",phase2Line:"TWIN-BEAM OVERDRIVE! Cyan and magenta lasers converge while the great bells shake!",clearLine:"Every facet ablaze! The 7th Attic Eye cracks open overhead — RUN!"}]);function Ts(r){return Ce.find(t=>t.id===r)||Ce[0]}const Io="vorath_obsidian_manor_save_v1";function Do(){return{difficulty:"overdrive",mode:"title",activeWingId:null,isFinalEscape:!1,score:0,highScore:0,combo:0,maxCombo:0,multiplier:1,overdrive:0,bonusSeconds:0,health:3,maxHealth:3,sealsBroken:[],wingBestScores:{},wingRanks:{},parriesTotal:0,escapesCleared:0,settings:{bloom:!0,fmvOverlays:!0,subtitles:!0,eyeTracking:!0,touchDeck:"auto",musicVolume:.42,sfxVolume:.72,muted:!1}}}function lh(r){return r>=20?8:r>=14?6:r>=9?4:r>=5?3:r>=2?2:1}function tc(r,t="overdrive"){const e=(Fn[t]||Fn.overdrive).scoreMult,i=r/e;return i>=5500?"S+":i>=4e3?"S":i>=2700?"A":i>=1600?"B":"C"}class ch{constructor(t=null){this.storage=t||(typeof window<"u"?window.localStorage:null),this.data=Do(),this.listeners=new Set,this.load()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){for(const t of this.listeners)t(this.data)}getDifficulty(){return Fn[this.data.difficulty]||Fn.overdrive}setDifficulty(t){Fn[t]&&(this.data.difficulty=t,this.save(),this.emit())}addScore(t,e=1,i=8){e>0&&(this.data.combo+=e,this.data.combo>this.data.maxCombo&&(this.data.maxCombo=this.data.combo)),this.data.multiplier=lh(this.data.combo);const n=this.getDifficulty().scoreMult,s=Math.round(t*this.data.multiplier*n);return this.data.score+=s,this.data.score>this.data.highScore&&(this.data.highScore=this.data.score),this.data.overdrive=Math.min(100,this.data.overdrive+i),this.save(),this.emit(),s}breakCombo(t=12){this.data.combo=0,this.data.multiplier=1,this.data.overdrive=Math.max(0,this.data.overdrive-t),this.emit()}consumeOverdrive(t=100){return this.data.overdrive<t?!1:(this.data.overdrive=Math.max(0,this.data.overdrive-t),this.emit(),!0)}recordWingClear(t,e){this.data.sealsBroken.includes(t)||this.data.sealsBroken.push(t);const i=this.data.wingBestScores[t]||0;e>i&&(this.data.wingBestScores[t]=e,this.data.wingRanks[t]=tc(e,this.data.difficulty)),this.save(),this.emit()}allSealsBroken(){return Ce.every(t=>this.data.sealsBroken.includes(t.id))}resetCampaign(){const t=this.data.highScore,e=this.data.difficulty,i={...this.data.settings};this.data=Do(),this.data.highScore=t,this.data.difficulty=e,this.data.settings=i,this.save(),this.emit()}updateSetting(t,e){t in this.data.settings&&(this.data.settings[t]=e,this.save(),this.emit())}save(){if(this.storage)try{const t={difficulty:this.data.difficulty,highScore:this.data.highScore,sealsBroken:this.data.sealsBroken,wingBestScores:this.data.wingBestScores,wingRanks:this.data.wingRanks,parriesTotal:this.data.parriesTotal,escapesCleared:this.data.escapesCleared,settings:this.data.settings};this.storage.setItem(Io,JSON.stringify(t))}catch{}}load(){if(this.storage)try{const t=this.storage.getItem(Io);if(!t)return;const e=JSON.parse(t);e.difficulty&&Fn[e.difficulty]&&(this.data.difficulty=e.difficulty),typeof e.highScore=="number"&&(this.data.highScore=e.highScore),Array.isArray(e.sealsBroken)&&(this.data.sealsBroken=e.sealsBroken.filter(i=>Ce.some(n=>n.id===i))),e.wingBestScores&&typeof e.wingBestScores=="object"&&(this.data.wingBestScores=e.wingBestScores),e.wingRanks&&typeof e.wingRanks=="object"&&(this.data.wingRanks=e.wingRanks),typeof e.parriesTotal=="number"&&(this.data.parriesTotal=e.parriesTotal),typeof e.escapesCleared=="number"&&(this.data.escapesCleared=e.escapesCleared),e.settings&&typeof e.settings=="object"&&(this.data.settings={...this.data.settings,...e.settings})}catch{}}}const hh="https://raw.githubusercontent.com/andrewwhitecog-tech/northstarprime-always-on/main/games/vorath-obsidian-manor/",dh=/\.(?:mp4|webm|mov|mkv|mp3|wav|m4a|ogg|glb|gltf)(?:$|[?#])/i;function uh(r){const t=String(r||"").toLowerCase();return t==="northstarprime.net"||t.endsWith(".northstarprime.net")||t.endsWith(".github.io")}function cn(r,t=typeof window<"u"?(e=>(e=window.location)==null?void 0:e.hostname)():""){if(typeof r!="string"||!r||/^(?:https?:|data:|blob:|\/)/i.test(r)||!dh.test(r)||!uh(t))return r;const i=r.replace(/^\.\/+/,"");return i.split("/").includes("..")?r:`${hh}${i}`}function fh(r,t=typeof window<"u"?(e=>(e=window.location)==null?void 0:e.hostname)():""){return typeof r!="string"||!r?"":/^(?:https?:|data:|blob:|\/)/i.test(r)?r:r.startsWith("./")||r.startsWith("assets/")?cn(r,t):cn(`./assets/voice/${r}`,t)}function ph(r,t,e=0,i=.88){const n=Math.hypot(r,t);if(n<1e-4)return 0;const s=Math.cos(e),a=-Math.sin(e),o=r/n*s+t/n*a;return Math.max(-i,Math.min(i,o*i))}const Fo={foyer:"./assets/audio/bgm_foyer_nocturne.mp3",puzzle:"./assets/audio/bgm_subterranean_vorath_suno_loop.mp3",action:"./assets/audio/bgm_vorath_obsidian_loom_136bpm_loop.mp3"},mh={impact:"./assets/audio/sfx_obsidian_impact.mp3",chime:"./assets/audio/sfx_oilslick_shard_chime.mp3",burst:"./assets/audio/sfx_prism_burst_ignition.mp3",slash:"./assets/audio/sfx_scythe_slash_sparks.mp3",bell:"./assets/audio/sfx_vorath_trial_bell.mp3",portal:"./assets/audio/sfx_eye_portal_chime.mp3",whisper:"./assets/audio/sfx_vorath_whisper.mp3"};class gh{constructor(t){this.state=t,this.ctx=null,this.masterGain=null,this.musicGain=null,this.ambienceGain=null,this.ambienceStarted=!1,this.sfxGain=null,this.reverbNode=null,this.unlocked=!1,this.currentTrackKey=null,this.trackElements={},this.sfxBuffers={},this.voiceBuffers={},this.activeVoiceSrc=null,this.voiceAnalyser=null,this.voiceData=null,this.hostPulse=0}unlock(){if(this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}this.unlocked=!0;try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.ambienceGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.reverbNode=this._buildCathedralImpulse(1.9,2.8),this.voiceAnalyser=this.ctx.createAnalyser(),this.voiceAnalyser.fftSize=64,this.voiceData=new Uint8Array(this.voiceAnalyser.frequencyBinCount),this.voiceAnalyser.connect(this.sfxGain);const e=this.ctx.createGain();if(e.gain.value=.34,this.musicGain.connect(this.masterGain),this.ambienceGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.sfxGain.connect(this.reverbNode),this.reverbNode.connect(e),e.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes(),this._startCathedralAmbience(),this._preloadSfx(),this.currentTrackKey){const i=this.currentTrackKey;this.currentTrackKey=null,this.playMusic(i)}}catch{}}_buildCathedralImpulse(t,e){const i=this.ctx.sampleRate,n=Math.floor(i*t),s=this.ctx.createBuffer(2,n,i);for(let o=0;o<2;o++){const l=s.getChannelData(o);for(let c=0;c<n;c++){const h=Math.pow(1-c/n,e);l[c]=(Math.random()*2-1)*h*.55}}const a=this.ctx.createConvolver();return a.buffer=s,a}_connectWithPan(t,e,i=0){var s;const n=Number.isFinite(i)?Math.max(-1,Math.min(1,i)):0;if(Math.abs(n)>.01&&typeof((s=this.ctx)==null?void 0:s.createStereoPanner)=="function"){const a=this.ctx.createStereoPanner();a.pan.value=n,t.connect(a),a.connect(e);return}t.connect(e)}_startCathedralAmbience(){if(!(this.ambienceStarted||!this.ctx||!this.ambienceGain)){this.ambienceStarted=!0;try{const t=this.ctx.sampleRate,e=Math.floor(t*4),i=this.ctx.createBuffer(2,e,t);for(let c=0;c<2;c++){const h=i.getChannelData(c);let d=0;for(let u=0;u<e;u++){const f=Math.random()*2-1;d=d*.96+f*.04;const m=Math.random()>.99935?(Math.random()*2-1)*.24:0;h[u]=d*.85+m}}const n=this.ctx.createBufferSource();n.buffer=i,n.loop=!0;const s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=175,s.Q.value=1.8;const a=this.ctx.createOscillator();a.type="sine",a.frequency.value=.09;const o=this.ctx.createGain();o.gain.value=65,a.connect(o),o.connect(s.frequency),a.start();const l=this.ctx.createGain();l.gain.value=.16,n.connect(s),s.connect(l),l.connect(this.ambienceGain),n.start();for(const[c,h,d]of[[73.42,.022,-.25],[110,.014,.25]]){const u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type="sine",u.frequency.value=c,f.gain.value=h,u.connect(f),this._connectWithPan(f,this.ambienceGain,d),u.start()}}catch{}}}async _preloadSfx(){if(this.ctx)for(const[t,e]of Object.entries(mh))try{const i=await fetch(cn(e));if(!i.ok)continue;const n=await i.arrayBuffer();this.sfxBuffers[t]=await this.ctx.decodeAudioData(n)}catch{}}applyVolumes(){const t=this.state.data.settings,e=t.muted;this.masterGain&&this.ctx&&(this.masterGain.gain.setTargetAtTime(e?0:1,this.ctx.currentTime,.05),this.musicGain.gain.setTargetAtTime(e?0:t.musicVolume,this.ctx.currentTime,.08),this.ambienceGain&&this.ambienceGain.gain.setTargetAtTime(e?0:Math.min(1,t.musicVolume*.55),this.ctx.currentTime,.12),this.sfxGain.gain.setTargetAtTime(e?0:t.sfxVolume,this.ctx.currentTime,.04));for(const[i,n]of Object.entries(this.trackElements))i===this.currentTrackKey?n.volume=e?0:Math.min(1,t.musicVolume):n.volume=0}playMusic(t){if(!Fo[t]||this.currentTrackKey===t||(this.currentTrackKey=t,!this.unlocked))return;const e=this.state.data.settings,i=e.muted?0:Math.min(1,e.musicVolume);for(const[s,a]of Object.entries(this.trackElements))s!==t&&this._fadeElement(a,0,500,!0);let n=this.trackElements[t];n||(n=new Audio,n.crossOrigin="anonymous",n.src=cn(Fo[t]),n.loop=!0,n.preload="auto",n.volume=0,this.trackElements[t]=n),n.play().catch(()=>{}),this._fadeElement(n,i,650,!1)}_fadeElement(t,e,i,n){const s=t.volume,a=performance.now(),o=l=>{const c=Math.min(1,(l-a)/i);t.volume=Math.max(0,Math.min(1,s+(e-s)*c)),c<1?requestAnimationFrame(o):n&&e<=.001&&t.pause()};requestAnimationFrame(o)}playSfx(t,{volume:e=.85,rate:i=1,pan:n=0}={}){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const s=this.sfxBuffers[t];if(s){const a=this.ctx.createBufferSource(),o=this.ctx.createGain();a.buffer=s,a.playbackRate.value=i,o.gain.value=e,a.connect(o),this._connectWithPan(o,this.sfxGain,n),a.start();return}this.playTone(t==="impact"?110:660,.16,t==="impact"?"sawtooth":"triangle",e*.28,n)}playTone(t,e=.22,i="triangle",n=.22,s=0){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const a=this.ctx.currentTime,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=i,o.frequency.setValueAtTime(t,a),l.gain.setValueAtTime(.001,a),l.gain.exponentialRampToValueAtTime(Math.max(.002,n),a+.015),l.gain.exponentialRampToValueAtTime(8e-4,a+e),o.connect(l),this._connectWithPan(l,this.sfxGain,s),o.start(a),o.stop(a+e+.02)}playOrganNote(t,e=.65,i=.8,n=0){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const s=this.ctx.currentTime,a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(Math.min(5400,t*7.5),s),a.frequency.exponentialRampToValueAtTime(Math.max(700,t*2.8),s+e);const o=this.ctx.createGain();o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.26*i,s+.028),o.gain.setTargetAtTime(.18*i,s+.12,.16),o.gain.exponentialRampToValueAtTime(8e-4,s+e),a.connect(o),this._connectWithPan(o,this.sfxGain,n);const l=[{mult:.5,type:"triangle",gain:.55},{mult:1,type:"sawtooth",gain:.45},{mult:2,type:"triangle",gain:.32},{mult:3,type:"sine",gain:.14}];for(const c of l){const h=this.ctx.createOscillator(),d=this.ctx.createGain();h.type=c.type,h.frequency.setValueAtTime(t*c.mult,s),h.detune.value=(Math.random()-.5)*6,d.gain.value=c.gain,h.connect(d),d.connect(a),h.start(s),h.stop(s+e+.04)}}playComboChime(t){const e=[293.66,349.23,440,466.16,587.33,698.46,880,1174.66],i=e[Math.min(e.length-1,Math.max(0,t%e.length))];this.playSfx("chime",{volume:.55,rate:.92+Math.min(.6,t*.04)}),this.playTone(i,.24,"sine",.16)}playErrorBuzz(){this.playSfx("impact",{volume:.55,rate:.72}),this.playTone(98,.28,"sawtooth",.2),this.playTone(104,.28,"sawtooth",.16)}playHeartbeat(t=.6,e=0){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const i=this.ctx.currentTime,n=(s,a)=>{const o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(76,i+s),o.frequency.exponentialRampToValueAtTime(34,i+s+.14),l.gain.setValueAtTime(.001,i+s),l.gain.linearRampToValueAtTime(a*t,i+s+.02),l.gain.exponentialRampToValueAtTime(.001,i+s+.18),o.connect(l),this._connectWithPan(l,this.sfxGain,e),o.start(i+s),o.stop(i+s+.2)};n(0,.42),n(.19,.27)}async playVoiceClip(t,e="taunt"){if(this.hostPulse=1,!this.unlocked||!this.ctx||this.state.data.settings.muted)return!1;try{let i=this.voiceBuffers[t];if(!i){const a=await fetch(cn(t));if(!a.ok)return this.triggerHostWhisper(e),!1;const o=await a.arrayBuffer();i=await this.ctx.decodeAudioData(o),this.voiceBuffers[t]=i}if(this.activeVoiceSrc)try{this.activeVoiceSrc.stop()}catch{}const n=this.ctx.createBufferSource(),s=this.ctx.createGain();return n.buffer=i,s.gain.value=1.15,n.connect(s),s.connect(this.voiceAnalyser||this.sfxGain),n.onended=()=>{this.activeVoiceSrc===n&&(this.activeVoiceSrc=null)},this.activeVoiceSrc=n,n.start(),!0}catch{return this.triggerHostWhisper(e),!1}}getVoiceEnergy(){if(!this.activeVoiceSrc||!this.voiceAnalyser||!this.voiceData)return 0;this.voiceAnalyser.getByteFrequencyData(this.voiceData);let t=0;for(let e=0;e<this.voiceData.length;e++)t+=this.voiceData[e];return Math.min(1,t/(this.voiceData.length*145))}triggerHostWhisper(t="taunt"){this.hostPulse=1,!(!this.unlocked||!this.ctx||this.state.data.settings.muted)&&(t==="clear"||t==="intro"?this.playSfx("portal",{volume:.45,rate:t==="clear"?1.15:.92}):t==="danger"?this.playSfx("bell",{volume:.55,rate:.85}):this.playSfx("whisper",{volume:.36,rate:.94+Math.random()*.12}))}tick(t){this.hostPulse=Math.max(0,this.hostPulse-t*1.4)}}const vh={foyer:["Welcome back to the Obsidian Manor. Seven seals guard the Attic Eye.","Four seals guard my attic Eye. Pick a doorway — they all enjoy screaming.","My stained glass remembers your pulse. Choose a wing before the candles laugh.","Touch any mirror portal. Every hallway bends faster than your reflexes."],chaseStart:["HOLD ONTO YOUR SKULL! The corridor shifts at full throttle!","Shatter the cyan wards to steal extra seconds. Dodge the gold pendulums!","My oil-slick sentinels love a moving target!"],chaseHit:["HAH! That pendulum took a souvenir off your aura!","Sloppy footwork, challenger! The floor demands faster ankles!","Clumsy! Even my headless butler corners smoother than that!"],chaseParry:["Crisp parry — fine, take your stolen seconds!","Shattered my ward?! Impressive hands, mortal.","Keep chaining those shards and the house might actually respect you."],combo:["Overdrive rising! Even the chandeliers are sweating!","Delicious speed! The seventh seat grows warmer!","Unstoppable streak! Let us see if your nerves survive Phase Two!","Oh, NOW you are playing my kind of game!"],mistake:["Wrong move! Hear the obsidian crack beneath your boots?","Tsk, tsk. The manor feeds on hesitation and sloppy math.","That hurt to watch. Try using the brain behind your eyes!","Delicious blunder! My skeletons are taking notes."],escapeStart:["SEAL SHATTERED! RUN!! THE HOLLOW REAPER IS LOOSE IN THE HALLS!","ALARM! Sprint back to the Grand Eye Portal before my wraith collects your shadow!","SHIFT+DASH! SPACE+FLASH! Do NOT look behind you!"],escapeCaught:["CAUGHT! The Reaper sends you back to the breach. Run faster!","Too slow! The corridors swallow tourists who stop sprinting!"],victory:["IMPOSSIBLE! All six seals broken and the Seventh Vault bows open. The Manor crowns a new master."]};class _h{constructor(t,e){this.state=t,this.audio=e,this.mirrorEl=document.getElementById("host-mirror"),this.lineEl=document.getElementById("host-line"),this.tagEl=document.getElementById("host-tag"),this.waveEl=document.getElementById("host-wave"),this.fmvOverlay=document.getElementById("fmv-overlay"),this.fmvVideo=document.getElementById("fmv-video"),this.fmvTitle=document.getElementById("fmv-title"),this.fmvSub=document.getElementById("fmv-sub"),this.fmvTag=document.getElementById("fmv-tag"),this.fmvSkipBtn=document.getElementById("btn-skip-fmv"),this.hideTimer=null,this.speakTime=0,this.speakDuration=0,this._fmvResolve=null,this._fmvTimeout=null,this.lastCategoryAt={},this.voiceMap={},this._loadVoiceManifest(),this.fmvSkipBtn&&this.fmvSkipBtn.addEventListener("click",()=>this.skipFmv())}async _loadVoiceManifest(){try{const t=await fetch("./assets/voice/manifest.json");if(!t.ok)return;const e=await t.json();e&&typeof e=="object"&&e.lines&&(this.voiceMap=e.lines)}catch{}}_normalizeLineKey(t){return String(t||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim().slice(0,72)}say(t,{mood:e="taunt",tag:i="UNCLE VORATH",duration:n=4.8,silent:s=!1,voiceId:a=null}={}){if(!(!this.mirrorEl||!this.lineEl)){if(!this.state.data.settings.subtitles){this.mirrorEl.classList.remove("visible");return}if(this.mirrorEl.dataset.mood=e,this.tagEl&&(this.tagEl.textContent=i),this.lineEl.textContent=t,this.mirrorEl.classList.add("visible"),this.speakTime=0,this.speakDuration=Math.min(n+1.5,Math.max(2,t.length*.052)),!s){const o=this._normalizeLineKey(t),l=a&&this.voiceMap[a]||this.voiceMap[o];l&&l.file?(l.duration&&(this.speakDuration=l.duration,n=Math.max(n,l.duration+.7)),this.audio.playVoiceClip(fh(l.file),e)):this.audio.triggerHostWhisper(e)}clearTimeout(this.hideTimer),this.hideTimer=setTimeout(()=>{this.mirrorEl.classList.remove("visible")},n*1e3)}}taunt(t,{cooldown:e=3.5,mood:i="taunt",duration:n=3.9}={}){const s=performance.now()/1e3;if(this.lastCategoryAt[t]&&s-this.lastCategoryAt[t]<e)return;this.lastCategoryAt[t]=s;const a=vh[t];if(!a||!a.length)return;const o=a[Math.floor(Math.random()*a.length)];this.say(o,{mood:i,duration:n})}playFmvBeat({videoUrl:t,tag:e="APPARITION VISION",title:i,subtitle:n,durationMs:s=2600,accent:a="#00F0FF"}){return!this.state.data.settings.fmvOverlays||!this.fmvOverlay||!this.fmvVideo?Promise.resolve():(this.skipFmv(),new Promise(o=>{this._fmvResolve=o,this.fmvOverlay.style.setProperty("--fmv-accent",a),this.fmvTag&&(this.fmvTag.textContent=e),this.fmvTitle&&(this.fmvTitle.textContent=i),this.fmvSub&&(this.fmvSub.textContent=n||"");const l=cn(t);this.fmvVideo.crossOrigin="anonymous",this.fmvVideo.getAttribute("src")!==l&&this.fmvVideo.setAttribute("src",l),this.fmvVideo.currentTime=0,this.fmvVideo.muted=!0,this.fmvVideo.play().catch(()=>{}),this.fmvOverlay.classList.add("active"),this.audio.playSfx("portal",{volume:.42}),this._fmvTimeout=setTimeout(()=>{this.skipFmv()},s)}))}isFmvActive(){return!!(this.fmvOverlay&&this.fmvOverlay.classList.contains("active"))}skipFmv(){if(clearTimeout(this._fmvTimeout),this._fmvTimeout=null,this.fmvOverlay&&this.fmvOverlay.classList.remove("active"),this.fmvVideo)try{this.fmvVideo.pause()}catch{}if(this._fmvResolve){const t=this._fmvResolve;this._fmvResolve=null,t()}}tick(t){if(!this.mirrorEl||!this.waveEl)return;const e=this.audio.getVoiceEnergy?this.audio.getVoiceEnergy():0;if(e>.02||this.speakDuration>0&&this.speakTime<this.speakDuration){this.speakTime+=t;const i=performance.now()*.014,n=Math.sin(Math.min(1,this.speakTime/Math.max(.5,this.speakDuration))*Math.PI),s=(.32+.68*Math.abs(Math.sin(i)*Math.cos(i*.63)))*n+this.audio.hostPulse*.3,a=Math.min(1,e>.02?.25+e*.95:s);this.mirrorEl.style.setProperty("--vorath-energy",a.toFixed(3));const o=this.waveEl.children;for(let l=0;l<o.length;l++){const c=e>.02&&this.audio.voiceData?this.audio.voiceData[l*3%this.audio.voiceData.length]/255:Math.abs(Math.sin(i*1.3+l*.85)),h=16+Math.round(80*Math.max(a*.45,c));o[l].style.height=`${Math.min(98,h)}%`}}else this.mirrorEl.style.setProperty("--vorath-energy","0.12")}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const io="174",xh=0,Uo=1,yh=2,ec=1,Mh=2,Ei=3,Wi=0,Be=1,_e=2,Ri=0,On=1,Di=2,No=3,Oo=4,Sh=5,rn=100,bh=101,wh=102,Eh=103,Th=104,Ah=200,Ch=201,Rh=202,Ph=203,ha=204,da=205,Lh=206,Ih=207,Dh=208,Fh=209,Uh=210,Nh=211,Oh=212,Bh=213,kh=214,ua=0,fa=1,pa=2,zn=3,ma=4,ga=5,va=6,_a=7,ic=0,zh=1,Hh=2,Gi=0,nc=1,sc=2,rc=3,no=4,ac=5,oc=6,lc=7,cc=300,hn=301,Hn=302,xa=303,ya=304,gr=306,dn=1e3,on=1001,Ma=1002,ui=1003,Gh=1004,As=1005,We=1006,Tr=1007,ln=1008,Fi=1009,hc=1010,dc=1011,ms=1012,so=1013,un=1014,Ai=1015,Pi=1016,ro=1017,ao=1018,Gn=1020,uc=35902,fc=1021,pc=1022,hi=1023,mc=1024,gc=1025,Bn=1026,Vn=1027,vc=1028,oo=1029,_c=1030,lo=1031,co=1033,sr=33776,rr=33777,ar=33778,or=33779,Sa=35840,ba=35841,wa=35842,Ea=35843,Ta=36196,Aa=37492,Ca=37496,Ra=37808,Pa=37809,La=37810,Ia=37811,Da=37812,Fa=37813,Ua=37814,Na=37815,Oa=37816,Ba=37817,ka=37818,za=37819,Ha=37820,Ga=37821,lr=36492,Va=36494,Wa=36495,xc=36283,Xa=36284,Ya=36285,qa=36286,Vh=3200,Wh=3201,yc=0,Xh=1,Ti="",be="srgb",Wn="srgb-linear",hr="linear",ce="srgb",gn=7680,Bo=519,Yh=512,qh=513,$h=514,Mc=515,Kh=516,jh=517,Zh=518,Jh=519,$a=35044,ko="300 es",Ci=2e3,dr=2001;class qn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ar=Math.PI/180,ur=180/Math.PI;function Li(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ne[r&255]+Ne[r>>8&255]+Ne[r>>16&255]+Ne[r>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]).toLowerCase()}function Qt(r,t,e){return Math.max(t,Math.min(e,r))}function Qh(r,t){return(r%t+t)%t}function Cr(r,t,e){return(1-e)*r+e*t}function mi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function he(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class k{constructor(t=0,e=0){k.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,i,n,s,a,o,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],v=n[0],g=n[3],p=n[6],y=n[1],x=n[4],_=n[7],L=n[2],T=n[5],A=n[8];return s[0]=a*v+o*y+l*L,s[3]=a*g+o*x+l*T,s[6]=a*p+o*_+l*A,s[1]=c*v+h*y+d*L,s[4]=c*g+h*x+d*T,s[7]=c*p+h*_+d*A,s[2]=u*v+f*y+m*L,s[5]=u*g+f*x+m*T,s[8]=u*p+f*_+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,m=e*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rr.makeScale(t,e)),this}rotate(t){return this.premultiply(Rr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new Kt;function Sc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function gs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function td(){const r=gs("canvas");return r.style.display="block",r}const zo={};function en(r){r in zo||(zo[r]=!0,console.warn(r))}function ed(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function id(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nd(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ho=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Go=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sd(){const r={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ce&&(n.r=Ii(n.r),n.g=Ii(n.g),n.b=Ii(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(n.r=kn(n.r),n.g=kn(n.g),n.b=kn(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ti?hr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Wn]:{primaries:t,whitePoint:i,transfer:hr,toXYZ:Ho,fromXYZ:Go,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:Ho,fromXYZ:Go,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),r}const se=sd();function Ii(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function kn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let vn;class rd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vn===void 0&&(vn=gs("canvas")),vn.width=t.width,vn.height=t.height;const i=vn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vn}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=gs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Ii(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ii(e[i]/255)*255):e[i]=Ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ad=0;class ho{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Pr(n[a].image)):s.push(Pr(n[a]))}else s=Pr(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function Pr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?rd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let od=0;class Fe extends qn{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,i=on,n=on,s=We,a=ln,o=hi,l=Fi,c=Fe.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Li(),this.name="",this.source=new ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new k(0,0),this.repeat=new k(1,1),this.center=new k(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dn:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dn:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=cc;Fe.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,i=0,n=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,_=(f+1)/2,L=(p+1)/2,T=(h+u)/4,A=(d+v)/4,I=(m+g)/4;return x>_&&x>L?x<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(x),n=T/i,s=A/i):_>L?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=T/n,s=I/n):L<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(L),i=A/s,n=I/s),this.set(i,n,s,e),this}let y=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ld extends qn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Fe(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new ho(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends ld{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class bc extends Fe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ui,this.minFilter=ui,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class cd extends Fe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ui,this.minFilter=ui,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=s[a+0],f=s[a+1],m=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==m){let g=1-o;const p=l*u+c*f+h*m+d*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const L=Math.sqrt(x),T=Math.atan2(L,p*y);g=Math.sin(g*T)/L,o=Math.sin(o*T)/L}const _=o*y;if(l=l*g+u*_,c=c*g+f*_,h=h*g+m*_,d=d*g+v*_,g===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,a){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],u=s[a+1],f=s[a+2],m=s[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),f=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,a=this._w;let o=a*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lr.copy(this).projectOnVector(t),this.sub(Lr)}reflect(t){return this.sub(Lr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lr=new R,Vo=new Ss;class bs{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(s,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cs.copy(i.boundingBox)),Cs.applyMatrix4(t.matrixWorld),this.union(Cs)}const n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(es),Rs.subVectors(this.max,es),_n.subVectors(t.a,es),xn.subVectors(t.b,es),yn.subVectors(t.c,es),Ni.subVectors(xn,_n),Oi.subVectors(yn,xn),$i.subVectors(_n,yn);let e=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-$i.z,$i.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,$i.z,0,-$i.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-$i.y,$i.x,0];return!Ir(e,_n,xn,yn,Rs)||(e=[1,0,0,0,1,0,0,0,1],!Ir(e,_n,xn,yn,Rs))?!1:(Ps.crossVectors(Ni,Oi),e=[Ps.x,Ps.y,Ps.z],Ir(e,_n,xn,yn,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yi=[new R,new R,new R,new R,new R,new R,new R,new R],ai=new R,Cs=new bs,_n=new R,xn=new R,yn=new R,Ni=new R,Oi=new R,$i=new R,es=new R,Rs=new R,Ps=new R,Ki=new R;function Ir(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Ki.fromArray(r,s);const o=n.x*Math.abs(Ki.x)+n.y*Math.abs(Ki.y)+n.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=i.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const hd=new bs,is=new R,Dr=new R;class vr{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):hd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);const e=is.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(is,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(Dr)),this.expandByPoint(is.copy(t.center).sub(Dr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mi=new R,Fr=new R,Ls=new R,Bi=new R,Ur=new R,Is=new R,Nr=new R;class uo{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Fr.copy(t).add(e).multiplyScalar(.5),Ls.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Fr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ls),o=Bi.dot(this.direction),l=-Bi.dot(Ls),c=Bi.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=s*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Fr).addScaledVector(Ls,u),f}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);const i=Mi.dot(this.direction),n=Mi.dot(Mi)-i*i,s=t.radius*t.radius;if(n>s)return null;const a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,i,n,s){Ur.subVectors(e,t),Is.subVectors(i,t),Nr.crossVectors(Ur,Is);let a=this.direction.dot(Nr),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,t);const l=o*this.direction.dot(Is.crossVectors(Bi,Is));if(l<0)return null;const c=o*this.direction.dot(Ur.cross(Bi));if(c<0||l+c>a)return null;const h=-o*Bi.dot(Nr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,n,s,a,o,l,c,h,d,u,f,m,v,g){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,d,u,f,m,v,g)}set(t,e,i,n,s,a,o,l,c,h,d,u,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Mn.setFromMatrixColumn(t,0).length(),s=1/Mn.setFromMatrixColumn(t,1).length(),a=1/Mn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=a*h,f=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u+v*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,m=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,m=o*h,v=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){const u=a*l,f=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dd,t,ud)}lookAt(t,e,i){const n=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),ki.crossVectors(i,qe),ki.lengthSq()===0&&(Math.abs(i.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),ki.crossVectors(i,qe)),ki.normalize(),Ds.crossVectors(qe,ki),n[0]=ki.x,n[4]=Ds.x,n[8]=qe.x,n[1]=ki.y,n[5]=Ds.y,n[9]=qe.y,n[2]=ki.z,n[6]=Ds.z,n[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],y=i[3],x=i[7],_=i[11],L=i[15],T=n[0],A=n[4],I=n[8],b=n[12],M=n[1],F=n[5],H=n[9],z=n[13],j=n[2],tt=n[6],Z=n[10],rt=n[14],Y=n[3],mt=n[7],_t=n[11],xt=n[15];return s[0]=a*T+o*M+l*j+c*Y,s[4]=a*A+o*F+l*tt+c*mt,s[8]=a*I+o*H+l*Z+c*_t,s[12]=a*b+o*z+l*rt+c*xt,s[1]=h*T+d*M+u*j+f*Y,s[5]=h*A+d*F+u*tt+f*mt,s[9]=h*I+d*H+u*Z+f*_t,s[13]=h*b+d*z+u*rt+f*xt,s[2]=m*T+v*M+g*j+p*Y,s[6]=m*A+v*F+g*tt+p*mt,s[10]=m*I+v*H+g*Z+p*_t,s[14]=m*b+v*z+g*rt+p*xt,s[3]=y*T+x*M+_*j+L*Y,s[7]=y*A+x*F+_*tt+L*mt,s[11]=y*I+x*H+_*Z+L*_t,s[15]=y*b+x*z+_*rt+L*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+s*l*d-n*c*d-s*o*u+i*c*u+n*o*f-i*l*f)+v*(+e*l*f-e*c*u+s*a*u-n*a*f+n*c*h-s*l*h)+g*(+e*c*d-e*o*f-s*a*d+i*a*f+s*o*h-i*c*h)+p*(-n*o*h-e*l*d+e*o*u+n*a*d-i*a*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=d*g*c-v*u*c+v*l*f-o*g*f-d*l*p+o*u*p,x=m*u*c-h*g*c-m*l*f+a*g*f+h*l*p-a*u*p,_=h*v*c-m*d*c+m*o*f-a*v*f-h*o*p+a*d*p,L=m*d*l-h*v*l-m*o*u+a*v*u+h*o*g-a*d*g,T=e*y+i*x+n*_+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=y*A,t[1]=(v*u*s-d*g*s-v*n*f+i*g*f+d*n*p-i*u*p)*A,t[2]=(o*g*s-v*l*s+v*n*c-i*g*c-o*n*p+i*l*p)*A,t[3]=(d*l*s-o*u*s-d*n*c+i*u*c+o*n*f-i*l*f)*A,t[4]=x*A,t[5]=(h*g*s-m*u*s+m*n*f-e*g*f-h*n*p+e*u*p)*A,t[6]=(m*l*s-a*g*s-m*n*c+e*g*c+a*n*p-e*l*p)*A,t[7]=(a*u*s-h*l*s+h*n*c-e*u*c-a*n*f+e*l*f)*A,t[8]=_*A,t[9]=(m*d*s-h*v*s-m*i*f+e*v*f+h*i*p-e*d*p)*A,t[10]=(a*v*s-m*o*s+m*i*c-e*v*c-a*i*p+e*o*p)*A,t[11]=(h*o*s-a*d*s-h*i*c+e*d*c+a*i*f-e*o*f)*A,t[12]=L*A,t[13]=(h*v*n-m*d*n+m*i*u-e*v*u-h*i*g+e*d*g)*A,t[14]=(m*o*n-a*v*n-m*i*l+e*v*l+a*i*g-e*o*g)*A,t[15]=(a*d*n-h*o*n+h*i*l-e*d*l-a*i*u+e*o*u)*A,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,m=s*d,v=a*h,g=a*d,p=o*d,y=l*c,x=l*h,_=l*d,L=i.x,T=i.y,A=i.z;return n[0]=(1-(v+p))*L,n[1]=(f+_)*L,n[2]=(m-x)*L,n[3]=0,n[4]=(f-_)*T,n[5]=(1-(u+p))*T,n[6]=(g+y)*T,n[7]=0,n[8]=(m+x)*A,n[9]=(g-y)*A,n[10]=(1-(u+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=Mn.set(n[0],n[1],n[2]).length();const a=Mn.set(n[4],n[5],n[6]).length(),o=Mn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],oi.copy(this);const c=1/s,h=1/a,d=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,e.setFromRotationMatrix(oi),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,s,a,o=Ci){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let f,m;if(o===Ci)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===dr)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Ci){const l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(a-s),u=(e+t)*c,f=(i+n)*h;let m,v;if(o===Ci)m=(a+s)*d,v=-2*d;else if(o===dr)m=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Mn=new R,oi=new fe,dd=new R(0,0,0),ud=new R(1,1,1),ki=new R,Ds=new R,qe=new R,Wo=new fe,Xo=new Ss;class gi{constructor(t=0,e=0,i=0,n=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wo,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xo.setFromEuler(this),this.setFromQuaternion(Xo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class fo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fd=0;const Yo=new R,Sn=new Ss,Si=new fe,Fs=new R,ns=new R,pd=new R,md=new Ss,qo=new R(1,0,0),$o=new R(0,1,0),Ko=new R(0,0,1),jo={type:"added"},gd={type:"removed"},bn={type:"childadded",child:null},Or={type:"childremoved",child:null};class Re extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new R,e=new gi,i=new Ss,n=new R(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new fe},normalMatrix:{value:new Kt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sn.setFromAxisAngle(t,e),this.quaternion.multiply(Sn),this}rotateOnWorldAxis(t,e){return Sn.setFromAxisAngle(t,e),this.quaternion.premultiply(Sn),this}rotateX(t){return this.rotateOnAxis(qo,t)}rotateY(t){return this.rotateOnAxis($o,t)}rotateZ(t){return this.rotateOnAxis(Ko,t)}translateOnAxis(t,e){return Yo.copy(t).applyQuaternion(this.quaternion),this.position.add(Yo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qo,t)}translateY(t){return this.translateOnAxis($o,t)}translateZ(t){return this.translateOnAxis(Ko,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fs.copy(t):Fs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ns,Fs,this.up):Si.lookAt(Fs,ns,this.up),this.quaternion.setFromRotationMatrix(Si),n&&(Si.extractRotation(n.matrixWorld),Sn.setFromRotationMatrix(Si),this.quaternion.premultiply(Sn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jo),bn.child=t,this.dispatchEvent(bn),bn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gd),Or.child=t,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jo),bn.child=t,this.dispatchEvent(bn),bn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Re.DEFAULT_UP=new R(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new R,bi=new R,Br=new R,wi=new R,wn=new R,En=new R,Zo=new R,kr=new R,zr=new R,Hr=new R,Gr=new ue,Vr=new ue,Wr=new ue;class ii{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),li.subVectors(t,e),n.cross(li);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){li.subVectors(n,e),bi.subVectors(i,e),Br.subVectors(t,e);const a=li.dot(li),o=li.dot(bi),l=li.dot(Br),c=bi.dot(bi),h=bi.dot(Br),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return Gr.setScalar(0),Vr.setScalar(0),Wr.setScalar(0),Gr.fromBufferAttribute(t,e),Vr.fromBufferAttribute(t,i),Wr.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Gr,s.x),a.addScaledVector(Vr,s.y),a.addScaledVector(Wr,s.z),a}static isFrontFacing(t,e,i,n){return li.subVectors(i,e),bi.subVectors(t,e),li.cross(bi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),li.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return ii.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let a,o;wn.subVectors(n,i),En.subVectors(s,i),kr.subVectors(t,i);const l=wn.dot(kr),c=En.dot(kr);if(l<=0&&c<=0)return e.copy(i);zr.subVectors(t,n);const h=wn.dot(zr),d=En.dot(zr);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(wn,a);Hr.subVectors(t,s);const f=wn.dot(Hr),m=En.dot(Hr);if(m>=0&&f<=m)return e.copy(s);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(En,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Zo.subVectors(s,n),o=(d-h)/(d-h+(f-m)),e.copy(n).addScaledVector(Zo,o);const p=1/(g+v+u);return a=v*p,o=u*p,e.copy(i).addScaledVector(wn,a).addScaledVector(En,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Xr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Ft{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=se.workingColorSpace){if(t=Qh(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Xr(a,s,t+1/3),this.g=Xr(a,s,t),this.b=Xr(a,s,t-1/3)}return se.toWorkingColorSpace(this,n),this}setStyle(t,e=be){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const i=wc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return se.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Qt(Oe.r*255,0,255))*65536+Math.round(Qt(Oe.g*255,0,255))*256+Math.round(Qt(Oe.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Oe.copy(this),e);const i=Oe.r,n=Oe.g,s=Oe.b,a=Math.max(i,n,s),o=Math.min(i,n,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=be){se.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,i=Oe.g,n=Oe.b;return t!==be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Us);const i=Cr(zi.h,Us.h,e),n=Cr(zi.s,Us.s,e),s=Cr(zi.l,Us.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Ft;Ft.NAMES=wc;let vd=0;class pn extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=On,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=da,this.blendEquation=rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gn,this.stencilZFail=gn,this.stencilZPass=gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==On&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ha&&(i.blendSrc=this.blendSrc),this.blendDst!==da&&(i.blendDst=this.blendDst),this.blendEquation!==rn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ut extends pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new R,Ns=new k;let _d=0;class Xe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_d++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$a,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(t),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),n=he(n,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$a&&(t.usage=this.usage),t}}class Ec extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Tc extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let xd=0;const ei=new fe,Yr=new Re,Tn=new R,$e=new bs,ss=new bs,Ie=new R;class we extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sc(t)?Tc:Ec)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Kt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return Yr.lookAt(t),Yr.updateMatrix(),this.applyMatrix4(Yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tn).negate(),this.translate(Tn.x,Tn.y,Tn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];$e.setFromBufferAttribute(s),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors($e.min,ss.min),$e.expandByPoint(Ie),Ie.addVectors($e.max,ss.max),$e.expandByPoint(Ie)):($e.expandByPoint(ss.min),$e.expandByPoint(ss.max))}$e.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Ie.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ie));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(Tn.fromBufferAttribute(t,c),Ie.add(Tn)),n=Math.max(n,i.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new R,l[I]=new R;const c=new R,h=new R,d=new R,u=new k,f=new k,m=new k,v=new R,g=new R;function p(I,b,M){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,M),u.fromBufferAttribute(s,I),f.fromBufferAttribute(s,b),m.fromBufferAttribute(s,M),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const F=1/(f.x*m.y-m.x*f.y);isFinite(F)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(F),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(F),o[I].add(v),o[b].add(v),o[M].add(v),l[I].add(g),l[b].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,b=y.length;I<b;++I){const M=y[I],F=M.start,H=M.count;for(let z=F,j=F+H;z<j;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new R,_=new R,L=new R,T=new R;function A(I){L.fromBufferAttribute(n,I),T.copy(L);const b=o[I];x.copy(b),x.sub(L.multiplyScalar(L.dot(b))).normalize(),_.crossVectors(T,b);const F=_.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,F)}for(let I=0,b=y.length;I<b;++I){const M=y[I],F=M.start,H=M.count;for(let z=F,j=F+H;z<j;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Xe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jo=new fe,ji=new uo,Os=new vr,Qo=new R,Bs=new R,ks=new R,zs=new R,qr=new R,Hs=new R,tl=new R,Gs=new R;class D extends Re{constructor(t=new we,e=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){Hs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(qr.fromBufferAttribute(d,t),a?Hs.addScaledVector(qr,h):Hs.addScaledVector(qr.sub(e),h))}e.add(Hs)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Os.copy(i.boundingSphere),Os.applyMatrix4(s),ji.copy(t.ray).recast(t.near),!(Os.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Os,Qo)===null||ji.origin.distanceToSquared(Qo)>(t.far-t.near)**2))&&(Jo.copy(s).invert(),ji.copy(t.ray).applyMatrix4(Jo),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,i){let n;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,L=x;_<L;_+=3){const T=o.getX(_),A=o.getX(_+1),I=o.getX(_+2);n=Vs(this,p,t,i,c,h,d,T,A,I),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);n=Vs(this,a,t,i,c,h,d,y,x,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,L=x;_<L;_+=3){const T=_,A=_+1,I=_+2;n=Vs(this,p,t,i,c,h,d,T,A,I),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=g,x=g+1,_=g+2;n=Vs(this,a,t,i,c,h,d,y,x,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function yd(r,t,e,i,n,s,a,o){let l;if(t.side===Be?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Wi,o),l===null)return null;Gs.copy(o),Gs.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Gs);return c<e.near||c>e.far?null:{distance:c,point:Gs.clone(),object:r}}function Vs(r,t,e,i,n,s,a,o,l,c){r.getVertexPosition(o,Bs),r.getVertexPosition(l,ks),r.getVertexPosition(c,zs);const h=yd(r,t,e,i,Bs,ks,zs,tl);if(h){const d=new R;ii.getBarycoord(tl,Bs,ks,zs,d),n&&(h.uv=ii.getInterpolatedAttribute(n,o,l,c,d,new k)),s&&(h.uv1=ii.getInterpolatedAttribute(s,o,l,c,d,new k)),a&&(h.normal=ii.getInterpolatedAttribute(a,o,l,c,d,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new R,materialIndex:0};ii.getNormal(Bs,ks,zs,u.normal),h.face=u,h.barycoord=d}return h}class Bt extends we{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};const o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,i,e,t,a,s,0),m("z","y","x",1,-1,i,e,-t,a,s,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,s,4),m("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function m(v,g,p,y,x,_,L,T,A,I,b){const M=_/A,F=L/I,H=_/2,z=L/2,j=T/2,tt=A+1,Z=I+1;let rt=0,Y=0;const mt=new R;for(let _t=0;_t<Z;_t++){const xt=_t*F-z;for(let Pt=0;Pt<tt;Pt++){const Jt=Pt*M-H;mt[v]=Jt*y,mt[g]=xt*x,mt[p]=j,c.push(mt.x,mt.y,mt.z),mt[v]=0,mt[g]=0,mt[p]=T>0?1:-1,h.push(mt.x,mt.y,mt.z),d.push(Pt/A),d.push(1-_t/I),rt+=1}}for(let _t=0;_t<I;_t++)for(let xt=0;xt<A;xt++){const Pt=u+xt+tt*_t,Jt=u+xt+tt*(_t+1),et=u+(xt+1)+tt*(_t+1),ut=u+(xt+1)+tt*_t;l.push(Pt,Jt,ut),l.push(Jt,et,ut),Y+=6}o.addGroup(f,Y,b),f+=Y,u+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xn(r){const t={};for(const e in r){t[e]={};for(const i in r[e]){const n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function He(r){const t={};for(let e=0;e<r.length;e++){const i=Xn(r[e]);for(const n in i)t[n]=i[n]}return t}function Md(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ac(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const vs={clone:Xn,merge:He};var Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xn(t.uniforms),this.uniformsGroups=Md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Cc extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new R,el=new k,il=new k;class Ve extends Cc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,el,il),e.subVectors(il,el)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ar*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const An=-90,Cn=1;class wd extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ve(An,Cn,t,e);n.layers=this.layers,this.add(n);const s=new Ve(An,Cn,t,e);s.layers=this.layers,this.add(s);const a=new Ve(An,Cn,t,e);a.layers=this.layers,this.add(a);const o=new Ve(An,Cn,t,e);o.layers=this.layers,this.add(o);const l=new Ve(An,Cn,t,e);l.layers=this.layers,this.add(l);const c=new Ve(An,Cn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class po extends Fe{constructor(t,e,i,n,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:hn,super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ed extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new po(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Bt(5,5,5),s=new Ae({name:"CubemapFromEquirect",uniforms:Xn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:Ri});s.uniforms.tEquirect.value=e;const a=new D(n,s),o=e.minFilter;return e.minFilter===ln&&(e.minFilter=We),new wd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}}class Yt extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Td={type:"move"};class $r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ze{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new Ze(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ad extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$a,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new R;class fr{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),n=he(n,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rc extends pn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Rn;const rs=new R,Pn=new R,Ln=new R,In=new k,as=new k,Pc=new fe,Ws=new R,os=new R,Xs=new R,nl=new k,Kr=new k,sl=new k;class Rd extends Re{constructor(t=new Rc){if(super(),this.isSprite=!0,this.type="Sprite",Rn===void 0){Rn=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cd(e,5);Rn.setIndex([0,1,2,0,2,3]),Rn.setAttribute("position",new fr(i,3,0,!1)),Rn.setAttribute("uv",new fr(i,2,3,!1))}this.geometry=Rn,this.material=t,this.center=new k(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pn.setFromMatrixScale(this.matrixWorld),Pc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ln.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pn.multiplyScalar(-Ln.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const a=this.center;Ys(Ws.set(-.5,-.5,0),Ln,a,Pn,n,s),Ys(os.set(.5,-.5,0),Ln,a,Pn,n,s),Ys(Xs.set(.5,.5,0),Ln,a,Pn,n,s),nl.set(0,0),Kr.set(1,0),sl.set(1,1);let o=t.ray.intersectTriangle(Ws,os,Xs,!1,rs);if(o===null&&(Ys(os.set(-.5,.5,0),Ln,a,Pn,n,s),Kr.set(0,1),o=t.ray.intersectTriangle(Ws,Xs,os,!1,rs),o===null))return;const l=t.ray.origin.distanceTo(rs);l<t.near||l>t.far||e.push({distance:l,point:rs.clone(),uv:ii.getInterpolation(rs,Ws,os,Xs,nl,Kr,sl,new k),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ys(r,t,e,i,n,s){In.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(as.x=s*In.x-n*In.y,as.y=n*In.x+s*In.y):as.copy(In),r.copy(t),r.x+=as.x,r.y+=as.y,r.applyMatrix4(Pc)}const jr=new R,Pd=new R,Ld=new Kt;class nn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=jr.subVectors(i,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(jr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ld.getNormalMatrix(t),n=this.coplanarPoint(jr).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new vr,qs=new R;class mo{constructor(t=new nn,e=new nn,i=new nn,n=new nn,s=new nn,a=new nn){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci){const i=this.planes,n=t.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],f=n[8],m=n[9],v=n[10],g=n[11],p=n[12],y=n[13],x=n[14],_=n[15];if(i[0].setComponents(l-s,u-c,g-f,_-p).normalize(),i[1].setComponents(l+s,u+c,g+f,_+p).normalize(),i[2].setComponents(l+a,u+h,g+m,_+y).normalize(),i[3].setComponents(l-a,u-h,g-m,_-y).normalize(),i[4].setComponents(l-o,u-d,g-v,_-x).normalize(),e===Ci)i[5].setComponents(l+o,u+d,g+v,_+x).normalize();else if(e===dr)i[5].setComponents(o,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(qs.x=n.normal.x>0?t.max.x:t.min.x,qs.y=n.normal.y>0?t.max.y:t.min.y,qs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(qs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lc extends pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const rl=new fe,Ka=new uo,$s=new vr,Ks=new R;class Id extends Re{constructor(t=new we,e=new Lc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(n),$s.radius+=s,t.ray.intersectsSphere($s)===!1)return;rl.copy(n).invert(),Ka.copy(t.ray).applyMatrix4(rl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,v=f;m<v;m++){const g=c.getX(m);Ks.fromBufferAttribute(d,g),al(Ks,g,l,n,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,v=f;m<v;m++)Ks.fromBufferAttribute(d,m),al(Ks,m,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function al(r,t,e,i,n,s,a){const o=Ka.distanceSqToPoint(r);if(o<e){const l=new R;Ka.closestPointToPoint(r,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Dd extends Fe{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:We,this.magFilter=s!==void 0?s:We,this.generateMipmaps=!1;const h=this;function d(){h.needsUpdate=!0,t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class go extends Fe{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ic extends Fe{constructor(t,e,i,n,s,a,o,l,c,h=Bn){if(h!==Bn&&h!==Vn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Bn&&(i=un),i===void 0&&h===Vn&&(i=Gn),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ui,this.minFilter=l!==void 0?l:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const s=i.length;let a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);const h=i[n],u=i[n+1]-h,f=(a-h)/u;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const a=this.getPoint(n),o=this.getPoint(s),l=e||(a.isVector2?new k:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new R,n=[],s=[],a=[],o=new R,l=new fe;for(let f=0;f<=t;f++){const m=f/t;n[f]=this.getTangentAt(m,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Qt(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(Qt(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],f*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vo extends vi{constructor(t=0,e=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new k){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Fd extends vo{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function _o(){let r=0,t=0,e=0,i=0;function n(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,n(a,o,u,f)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+i*o}}}const js=new R,Zr=new _o,Jr=new _o,Qr=new _o;class di extends vi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new R){const i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(js.subVectors(n[0],n[1]).add(n[0]),c=js);const d=n[o%s],u=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(js.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=js),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Zr.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,v,g),Jr.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,v,g),Qr.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Zr.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Jr.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Qr.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Zr.calc(l),Jr.calc(l),Qr.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new R().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ol(r,t,e,i,n){const s=(i-t)*.5,a=(n-e)*.5,o=r*r,l=r*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*r+e}function Ud(r,t){const e=1-r;return e*e*t}function Nd(r,t){return 2*(1-r)*r*t}function Od(r,t){return r*r*t}function us(r,t,e,i){return Ud(r,t)+Nd(r,e)+Od(r,i)}function Bd(r,t){const e=1-r;return e*e*e*t}function kd(r,t){const e=1-r;return 3*e*e*r*t}function zd(r,t){return 3*(1-r)*r*r*t}function Hd(r,t){return r*r*r*t}function fs(r,t,e,i,n){return Bd(r,t)+kd(r,e)+zd(r,i)+Hd(r,n)}class Dc extends vi{constructor(t=new k,e=new k,i=new k,n=new k){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new k){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(fs(t,n.x,s.x,a.x,o.x),fs(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gd extends vi{constructor(t=new R,e=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new R){const i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(fs(t,n.x,s.x,a.x,o.x),fs(t,n.y,s.y,a.y,o.y),fs(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fc extends vi{constructor(t=new k,e=new k){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new k){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vd extends vi{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uc extends vi{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(us(t,n.x,s.x,a.x),us(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nc extends vi{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){const i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(us(t,n.x,s.x,a.x),us(t,n.y,s.y,a.y),us(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oc extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new k){const i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(ol(o,l.x,c.x,h.x,d.x),ol(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new k().fromArray(n))}return this}}var pr=Object.freeze({__proto__:null,ArcCurve:Fd,CatmullRomCurve3:di,CubicBezierCurve:Dc,CubicBezierCurve3:Gd,EllipseCurve:vo,LineCurve:Fc,LineCurve3:Vd,QuadraticBezierCurve:Uc,QuadraticBezierCurve3:Nc,SplineCurve:Oc});class Wd extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pr[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const a=s[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new pr[n.type]().fromJSON(n))}return this}}class ll extends Wd{constructor(t){super(),this.type="Path",this.currentPoint=new k,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Fc(this.currentPoint.clone(),new k(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const s=new Uc(this.currentPoint.clone(),new k(t,e),new k(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,a){const o=new Dc(this.currentPoint.clone(),new k(t,e),new k(i,n),new k(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Oc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,s,a),this}absarc(t,e,i,n,s,a){return this.absellipse(t,e,i,i,n,s,a),this}ellipse(t,e,i,n,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,a,o,l),this}absellipse(t,e,i,n,s,a,o,l){const c=new vo(t,e,i,n,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ui extends we{constructor(t=[new k(0,-.5),new k(.5,0),new k(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Qt(n,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/e,d=new R,u=new k,f=new R,m=new R,v=new R;let g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=e;y++){const x=i+y*h*n,_=Math.sin(x),L=Math.cos(x);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*_,d.y=t[T].y,d.z=t[T].x*L,a.push(d.x,d.y,d.z),u.x=y/e,u.y=T/(t.length-1),o.push(u.x,u.y);const A=l[3*T+0]*_,I=l[3*T+1],b=l[3*T+0]*L;c.push(A,I,b)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const _=x+y*t.length,L=_,T=_+t.length,A=_+t.length+1,I=_+1;s.push(L,T,I),s.push(A,I,T)}this.setIndex(s),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.points,t.segments,t.phiStart,t.phiLength)}}class _s extends we{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new R,h=new k;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gt extends we{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],u=[],f=[];let m=0;const v=[],g=i/2;let p=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function y(){const _=new R,L=new R;let T=0;const A=(e-t)/i;for(let I=0;I<=s;I++){const b=[],M=I/s,F=M*(e-t)+t;for(let H=0;H<=n;H++){const z=H/n,j=z*l+o,tt=Math.sin(j),Z=Math.cos(j);L.x=F*tt,L.y=-M*i+g,L.z=F*Z,d.push(L.x,L.y,L.z),_.set(tt,A,Z).normalize(),u.push(_.x,_.y,_.z),f.push(z,1-M),b.push(m++)}v.push(b)}for(let I=0;I<n;I++)for(let b=0;b<s;b++){const M=v[b][I],F=v[b+1][I],H=v[b+1][I+1],z=v[b][I+1];(t>0||b!==0)&&(h.push(M,F,z),T+=3),(e>0||b!==s-1)&&(h.push(F,H,z),T+=3)}c.addGroup(p,T,0),p+=T}function x(_){const L=m,T=new k,A=new R;let I=0;const b=_===!0?t:e,M=_===!0?1:-1;for(let H=1;H<=n;H++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),m++;const F=m;for(let H=0;H<=n;H++){const j=H/n*l+o,tt=Math.cos(j),Z=Math.sin(j);A.x=b*Z,A.y=g*M,A.z=b*tt,d.push(A.x,A.y,A.z),u.push(0,M,0),T.x=tt*.5+.5,T.y=Z*.5*M+.5,f.push(T.x,T.y),m++}for(let H=0;H<n;H++){const z=L+H,j=F+H;_===!0?h.push(j,j+1,z):h.push(j+1,j,z),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ci extends Gt{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ci(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $n extends we{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(s.slice(),3)),this.setAttribute("uv",new te(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new R,_=new R,L=new R;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],_),f(e[T+2],L),l(x,_,L,y)}function l(y,x,_,L){const T=L+1,A=[];for(let I=0;I<=T;I++){A[I]=[];const b=y.clone().lerp(_,I/T),M=x.clone().lerp(_,I/T),F=T-I;for(let H=0;H<=F;H++)H===0&&I===T?A[I][H]=b:A[I][H]=b.clone().lerp(M,H/F)}for(let I=0;I<T;I++)for(let b=0;b<2*(T-I)-1;b++){const M=Math.floor(b/2);b%2===0?(u(A[I][M+1]),u(A[I+1][M]),u(A[I][M])):(u(A[I][M+1]),u(A[I+1][M+1]),u(A[I+1][M]))}}function c(y){const x=new R;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(y),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function h(){const y=new R;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];const _=g(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;a.push(_,1-L)}m(),d()}function d(){for(let y=0;y<a.length;y+=6){const x=a[y+0],_=a[y+2],L=a[y+4],T=Math.max(x,_,L),A=Math.min(x,_,L);T>.9&&A<.1&&(x<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),L<.2&&(a[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function f(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function m(){const y=new R,x=new R,_=new R,L=new R,T=new k,A=new k,I=new k;for(let b=0,M=0;b<s.length;b+=9,M+=6){y.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),_.set(s[b+6],s[b+7],s[b+8]),T.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),L.copy(y).add(x).add(_).divideScalar(3);const F=g(L);v(T,M+0,y,F),v(A,M+2,x,F),v(I,M+4,_,F)}}function v(y,x,_,L){L<0&&y.x===1&&(a[x]=y.x-1),_.x===0&&_.z===0&&(a[x]=L/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.vertices,t.indices,t.radius,t.details)}}class _r extends $n{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _r(t.radius,t.detail)}}class Kn extends ll{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new ll().fromJSON(n))}return this}}class Xd{static triangulate(t,e,i=2){const n=e&&e.length,s=n?e[0]*i:t.length;let a=Bc(t,0,s,i,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,d,u,f,m;if(n&&(a=jd(t,e,a,i)),t.length>80*i){l=h=t[0],c=d=t[1];for(let v=i;v<s;v+=i)u=t[v],f=t[v+1],u<l&&(l=u),f<c&&(c=f),u>h&&(h=u),f>d&&(d=f);m=Math.max(h-l,d-c),m=m!==0?32767/m:0}return xs(a,o,i,l,c,m,0),o}}function Bc(r,t,e,i,n){let s,a;if(n===ou(r,t,e,i)>0)for(s=t;s<e;s+=i)a=cl(s,r[s],r[s+1],a);else for(s=e-i;s>=t;s-=i)a=cl(s,r[s],r[s+1],a);return a&&xr(a,a.next)&&(Ms(a),a=a.next),a}function fn(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(xr(e,e.next)||xe(e.prev,e,e.next)===0)){if(Ms(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function xs(r,t,e,i,n,s,a){if(!r)return;!a&&s&&eu(r,i,n,s);let o=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?qd(r,i,n,s):Yd(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Ms(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=$d(fn(r),t,e),xs(r,t,e,i,n,s,2)):a===2&&Kd(r,t,e,i,n,s):xs(fn(r),t,e,i,n,s,1);break}}}function Yd(r){const t=r.prev,e=r,i=r.next;if(xe(t,e,i)>=0)return!1;const n=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=n>s?n>a?n:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c;let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Un(n,o,s,l,a,c,m.x,m.y)&&xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qd(r,t,e,i){const n=r.prev,s=r,a=r.next;if(xe(n,s,a)>=0)return!1;const o=n.x,l=s.x,c=a.x,h=n.y,d=s.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,v=o>l?o>c?o:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,p=ja(f,m,t,e,i),y=ja(v,g,t,e,i);let x=r.prevZ,_=r.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==n&&x!==a&&Un(o,h,l,d,c,u,x.x,x.y)&&xe(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==n&&_!==a&&Un(o,h,l,d,c,u,_.x,_.y)&&xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==n&&x!==a&&Un(o,h,l,d,c,u,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&_!==n&&_!==a&&Un(o,h,l,d,c,u,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $d(r,t,e){let i=r;do{const n=i.prev,s=i.next.next;!xr(n,s)&&kc(n,i,i.next,s)&&ys(n,s)&&ys(s,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),Ms(i),Ms(i.next),i=r=s),i=i.next}while(i!==r);return fn(i)}function Kd(r,t,e,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&su(a,o)){let l=zc(a,o);a=fn(a,a.next),l=fn(l,l.next),xs(a,t,e,i,n,s,0),xs(l,t,e,i,n,s,0);return}o=o.next}a=a.next}while(a!==r)}function jd(r,t,e,i){const n=[];let s,a,o,l,c;for(s=0,a=t.length;s<a;s++)o=t[s]*i,l=s<a-1?t[s+1]*i:r.length,c=Bc(r,o,l,i,!1),c===c.next&&(c.steiner=!0),n.push(nu(c));for(n.sort(Zd),s=0;s<n.length;s++)e=Jd(n[s],e);return e}function Zd(r,t){return r.x-t.x}function Jd(r,t){const e=Qd(r,t);if(!e)return t;const i=zc(e,r);return fn(i,i.next),fn(e,e.next)}function Qd(r,t){let e=t,i=-1/0,n;const s=r.x,a=r.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>i&&(i=u,n=e.x<e.next.x?e:e.next,u===s))return n}e=e.next}while(e!==t);if(!n)return null;const o=n,l=n.x,c=n.y;let h=1/0,d;e=n;do s>=e.x&&e.x>=l&&s!==e.x&&Un(a<c?s:i,a,l,c,a<c?i:s,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(s-e.x),ys(e,r)&&(d<h||d===h&&(e.x>n.x||e.x===n.x&&tu(n,e)))&&(n=e,h=d)),e=e.next;while(e!==o);return n}function tu(r,t){return xe(r.prev,r,t.prev)<0&&xe(t.next,r,r.next)<0}function eu(r,t,e,i){let n=r;do n.z===0&&(n.z=ja(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,iu(n)}function iu(r){let t,e,i,n,s,a,o,l,c=1;do{for(e=r,r=null,s=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,o--):(n=i,i=i.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;e=i}s.nextZ=null,c*=2}while(a>1);return r}function ja(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function nu(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Un(r,t,e,i,n,s,a,o){return(n-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(n-a)*(i-o)}function su(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!ru(r,t)&&(ys(r,t)&&ys(t,r)&&au(r,t)&&(xe(r.prev,r,t.prev)||xe(r,t.prev,t))||xr(r,t)&&xe(r.prev,r,r.next)>0&&xe(t.prev,t,t.next)>0)}function xe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function xr(r,t){return r.x===t.x&&r.y===t.y}function kc(r,t,e,i){const n=Js(xe(r,t,e)),s=Js(xe(r,t,i)),a=Js(xe(e,i,r)),o=Js(xe(e,i,t));return!!(n!==s&&a!==o||n===0&&Zs(r,e,t)||s===0&&Zs(r,i,t)||a===0&&Zs(e,r,i)||o===0&&Zs(e,t,i))}function Zs(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Js(r){return r>0?1:r<0?-1:0}function ru(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&kc(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ys(r,t){return xe(r.prev,r,r.next)<0?xe(r,t,r.next)>=0&&xe(r,r.prev,t)>=0:xe(r,t,r.prev)<0||xe(r,r.next,t)<0}function au(r,t){let e=r,i=!1;const n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function zc(r,t){const e=new Za(r.i,r.x,r.y),i=new Za(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function cl(r,t,e,i){const n=new Za(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ms(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Za(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ou(r,t,e,i){let n=0;for(let s=t,a=e-i;s<e;s+=i)n+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return n}class Vi{static area(t){const e=t.length;let i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return Vi.area(t)<0}static triangulateShape(t,e){const i=[],n=[],s=[];hl(t),dl(i,t);let a=t.length;e.forEach(hl);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,dl(i,e[l]);const o=Xd.triangulate(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function hl(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function dl(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class jn extends we{constructor(t=new Kn([new k(.5,.5),new k(-.5,.5),new k(-.5,-.5),new k(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new te(n,3)),this.setAttribute("uv",new te(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:lu;let x,_=!1,L,T,A,I;p&&(x=p.getSpacedPoints(h),_=!0,u=!1,L=p.computeFrenetFrames(h,!1),T=new R,A=new R,I=new R),u||(g=0,f=0,m=0,v=0);const b=o.extractPoints(c);let M=b.shape;const F=b.holes;if(!Vi.isClockWise(M)){M=M.reverse();for(let V=0,$=F.length;V<$;V++){const E=F[V];Vi.isClockWise(E)&&(F[V]=E.reverse())}}const z=Vi.triangulateShape(M,F),j=M;for(let V=0,$=F.length;V<$;V++){const E=F[V];M=M.concat(E)}function tt(V,$,E){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector($,E)}const Z=M.length,rt=z.length;function Y(V,$,E){let ct,nt,pt;const ot=V.x-$.x,Lt=V.y-$.y,dt=E.x-V.x,C=E.y-V.y,S=ot*ot+Lt*Lt,B=ot*C-Lt*dt;if(Math.abs(B)>Number.EPSILON){const K=Math.sqrt(S),st=Math.sqrt(dt*dt+C*C),J=$.x-Lt/K,Mt=$.y+ot/K,gt=E.x-C/st,wt=E.y+dt/st,qt=((gt-J)*C-(wt-Mt)*dt)/(ot*C-Lt*dt);ct=J+ot*qt-V.x,nt=Mt+Lt*qt-V.y;const lt=ct*ct+nt*nt;if(lt<=2)return new k(ct,nt);pt=Math.sqrt(lt/2)}else{let K=!1;ot>Number.EPSILON?dt>Number.EPSILON&&(K=!0):ot<-Number.EPSILON?dt<-Number.EPSILON&&(K=!0):Math.sign(Lt)===Math.sign(C)&&(K=!0),K?(ct=-Lt,nt=ot,pt=Math.sqrt(S)):(ct=ot,nt=Lt,pt=Math.sqrt(S/2))}return new k(ct/pt,nt/pt)}const mt=[];for(let V=0,$=j.length,E=$-1,ct=V+1;V<$;V++,E++,ct++)E===$&&(E=0),ct===$&&(ct=0),mt[V]=Y(j[V],j[E],j[ct]);const _t=[];let xt,Pt=mt.concat();for(let V=0,$=F.length;V<$;V++){const E=F[V];xt=[];for(let ct=0,nt=E.length,pt=nt-1,ot=ct+1;ct<nt;ct++,pt++,ot++)pt===nt&&(pt=0),ot===nt&&(ot=0),xt[ct]=Y(E[ct],E[pt],E[ot]);_t.push(xt),Pt=Pt.concat(xt)}for(let V=0;V<g;V++){const $=V/g,E=f*Math.cos($*Math.PI/2),ct=m*Math.sin($*Math.PI/2)+v;for(let nt=0,pt=j.length;nt<pt;nt++){const ot=tt(j[nt],mt[nt],ct);ft(ot.x,ot.y,-E)}for(let nt=0,pt=F.length;nt<pt;nt++){const ot=F[nt];xt=_t[nt];for(let Lt=0,dt=ot.length;Lt<dt;Lt++){const C=tt(ot[Lt],xt[Lt],ct);ft(C.x,C.y,-E)}}}const Jt=m+v;for(let V=0;V<Z;V++){const $=u?tt(M[V],Pt[V],Jt):M[V];_?(A.copy(L.normals[0]).multiplyScalar($.x),T.copy(L.binormals[0]).multiplyScalar($.y),I.copy(x[0]).add(A).add(T),ft(I.x,I.y,I.z)):ft($.x,$.y,0)}for(let V=1;V<=h;V++)for(let $=0;$<Z;$++){const E=u?tt(M[$],Pt[$],Jt):M[$];_?(A.copy(L.normals[V]).multiplyScalar(E.x),T.copy(L.binormals[V]).multiplyScalar(E.y),I.copy(x[V]).add(A).add(T),ft(I.x,I.y,I.z)):ft(E.x,E.y,d/h*V)}for(let V=g-1;V>=0;V--){const $=V/g,E=f*Math.cos($*Math.PI/2),ct=m*Math.sin($*Math.PI/2)+v;for(let nt=0,pt=j.length;nt<pt;nt++){const ot=tt(j[nt],mt[nt],ct);ft(ot.x,ot.y,d+E)}for(let nt=0,pt=F.length;nt<pt;nt++){const ot=F[nt];xt=_t[nt];for(let Lt=0,dt=ot.length;Lt<dt;Lt++){const C=tt(ot[Lt],xt[Lt],ct);_?ft(C.x,C.y+x[h-1].y,x[h-1].x+E):ft(C.x,C.y,d+E)}}}et(),ut();function et(){const V=n.length/3;if(u){let $=0,E=Z*$;for(let ct=0;ct<rt;ct++){const nt=z[ct];it(nt[2]+E,nt[1]+E,nt[0]+E)}$=h+g*2,E=Z*$;for(let ct=0;ct<rt;ct++){const nt=z[ct];it(nt[0]+E,nt[1]+E,nt[2]+E)}}else{for(let $=0;$<rt;$++){const E=z[$];it(E[2],E[1],E[0])}for(let $=0;$<rt;$++){const E=z[$];it(E[0]+Z*h,E[1]+Z*h,E[2]+Z*h)}}i.addGroup(V,n.length/3-V,0)}function ut(){const V=n.length/3;let $=0;Ct(j,$),$+=j.length;for(let E=0,ct=F.length;E<ct;E++){const nt=F[E];Ct(nt,$),$+=nt.length}i.addGroup(V,n.length/3-V,1)}function Ct(V,$){let E=V.length;for(;--E>=0;){const ct=E;let nt=E-1;nt<0&&(nt=V.length-1);for(let pt=0,ot=h+g*2;pt<ot;pt++){const Lt=Z*pt,dt=Z*(pt+1),C=$+ct+Lt,S=$+nt+Lt,B=$+nt+dt,K=$+ct+dt;q(C,S,B,K)}}}function ft(V,$,E){l.push(V),l.push($),l.push(E)}function it(V,$,E){W(V),W($),W(E);const ct=n.length/3,nt=y.generateTopUV(i,n,ct-3,ct-2,ct-1);vt(nt[0]),vt(nt[1]),vt(nt[2])}function q(V,$,E,ct){W(V),W($),W(ct),W($),W(E),W(ct);const nt=n.length/3,pt=y.generateSideWallUV(i,n,nt-6,nt-3,nt-2,nt-1);vt(pt[0]),vt(pt[1]),vt(pt[3]),vt(pt[1]),vt(pt[2]),vt(pt[3])}function W(V){n.push(l[V*3+0]),n.push(l[V*3+1]),n.push(l[V*3+2])}function vt(V){s.push(V.x),s.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return cu(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new pr[n.type]().fromJSON(n)),new jn(i,t.options)}}const lu={generateTopUV:function(r,t,e,i,n){const s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new k(s,a),new k(o,l),new k(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[n*3],f=t[n*3+1],m=t[n*3+2],v=t[s*3],g=t[s*3+1],p=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new k(a,1-l),new k(c,1-d),new k(u,1-m),new k(v,1-p)]:[new k(o,1-l),new k(h,1-d),new k(f,1-m),new k(g,1-p)]}};function cu(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){const s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xo extends $n{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xo(t.radius,t.detail)}}class de extends $n{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new de(t.radius,t.detail)}}class ye extends we{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const y=p*u-a;for(let x=0;x<c;x++){const _=x*d-s;m.push(_,-y,0),v.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const x=y+c*p,_=y+c*(p+1),L=y+1+c*(p+1),T=y+1+c*p;f.push(x,_,T),f.push(_,L,T)}this.setIndex(f),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.width,t.height,t.widthSegments,t.heightSegments)}}class ni extends we{constructor(t=.5,e=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/n,f=new R,m=new k;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){const p=s+g/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<n;v++){const g=v*(i+1);for(let p=0;p<i;p++){const y=p+g,x=y,_=y+i+1,L=y+i+2,T=y+1;o.push(x,_,T),o.push(_,L,T)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class yo extends we{constructor(t=new Kn([new k(0,.5),new k(-.5,-.5),new k(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],n=[],s=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new te(n,3)),this.setAttribute("normal",new te(s,3)),this.setAttribute("uv",new te(a,2));function c(h){const d=n.length/3,u=h.extractPoints(e);let f=u.shape;const m=u.holes;Vi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const y=m[g];Vi.isClockWise(y)===!0&&(m[g]=y.reverse())}const v=Vi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const y=m[g];f=f.concat(y)}for(let g=0,p=f.length;g<p;g++){const y=f[g];n.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let g=0,p=v.length;g<p;g++){const y=v[g],x=y[0]+d,_=y[1]+d,L=y[2]+d;i.push(x,_,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return hu(e,t)}static fromJSON(t,e){const i=[];for(let n=0,s=t.shapes.length;n<s;n++){const a=e[t.shapes[n]];i.push(a)}return new yo(i,t.curveSegments)}}function hu(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,i=r.length;e<i;e++){const n=r[e];t.shapes.push(n.uuid)}else t.shapes.push(r.uuid);return t}class Ke extends we{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new R,u=new R,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const y=[],x=p/i;let _=0;p===0&&a===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){const T=L/e;d.x=-t*Math.cos(n+T*s)*Math.sin(a+x*o),d.y=t*Math.cos(a+x*o),d.z=t*Math.sin(n+T*s)*Math.sin(a+x*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(T+_,1-x),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){const x=h[p][y+1],_=h[p][y],L=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&f.push(x,_,T),(p!==i-1||l<Math.PI)&&f.push(_,L,T)}this.setIndex(f),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Mo extends $n{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Mo(t.radius,t.detail)}}class Vt extends we{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const a=[],o=[],l=[],c=[],h=new R,d=new R,u=new R;for(let f=0;f<=i;f++)for(let m=0;m<=n;m++){const v=m/n*s,g=f/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=n;m++){const v=(n+1)*f+m-1,g=(n+1)*(f-1)+m-1,p=(n+1)*(f-1)+m,y=(n+1)*f+m;a.push(v,g,y),a.push(g,p,y)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class je extends we{constructor(t=new Nc(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,l=new R,c=new k;let h=new R;const d=[],u=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function v(){for(let x=0;x<e;x++)g(x);g(s===!1?e:0),y(),p()}function g(x){h=t.getPointAt(x/e,h);const _=a.normals[x],L=a.binormals[x];for(let T=0;T<=n;T++){const A=T/n*Math.PI*2,I=Math.sin(A),b=-Math.cos(A);l.x=b*_.x+I*L.x,l.y=b*_.y+I*L.y,l.z=b*_.z+I*L.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=e;x++)for(let _=1;_<=n;_++){const L=(n+1)*(x-1)+(_-1),T=(n+1)*x+(_-1),A=(n+1)*x+_,I=(n+1)*(x-1)+_;m.push(L,T,I),m.push(T,A,I)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=n;_++)c.x=x/e,c.y=_/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new je(new pr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class du extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class me extends pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new k(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class uu extends pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fu extends pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ul={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class pu{constructor(t,e,i){const n=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const mu=new pu;class So{constructor(t){this.manager=t!==void 0?t:mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}So.DEFAULT_MATERIAL_NAME="__DEFAULT";class gu extends So{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ul.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;const o=gs("img");function l(){h(),ul.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(d){h(),n&&n(d),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(t),o.src=t,o}}class Hc extends So{constructor(t){super(t)}load(t,e,i,n){const s=new Fe,a=new gu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}}class yr extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Mr extends yr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ta=new fe,fl=new R,pl=new R;class Gc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new k(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mo,this._frameExtents=new k(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;fl.setFromMatrixPosition(t.matrixWorld),e.position.copy(fl),pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pl),e.updateMatrixWorld(),ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ta),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class vu extends Gc{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=ur*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class _u extends yr{constructor(t,e,i=0,n=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new vu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ml=new fe,ls=new R,ea=new R;class xu extends Gc{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new k(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ls.setFromMatrixPosition(t.matrixWorld),i.position.copy(ls),ea.copy(i.position),ea.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ea),i.updateMatrixWorld(),n.makeTranslation(-ls.x,-ls.y,-ls.z),ml.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml)}}class ie extends yr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Vc extends Cc{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Zn extends yr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class yu extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Mu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=gl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function gl(){return performance.now()}const vl=new fe;class Su{constructor(t,e,i=0,n=1/0){this.ray=new uo(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vl),this}intersectObject(t,e=!0,i=[]){return Ja(t,this,i,e),i.sort(_l),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)Ja(t[n],this,i,e);return i.sort(_l),i}}function _l(r,t){return r.distance-t.distance}function Ja(r,t,e,i){let n=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)Ja(s[a],t,e,!0)}}function xl(r,t,e,i){const n=bu(i);switch(e){case fc:return r*t;case mc:return r*t;case gc:return r*t*2;case vc:return r*t/n.components*n.byteLength;case oo:return r*t/n.components*n.byteLength;case _c:return r*t*2/n.components*n.byteLength;case lo:return r*t*2/n.components*n.byteLength;case pc:return r*t*3/n.components*n.byteLength;case hi:return r*t*4/n.components*n.byteLength;case co:return r*t*4/n.components*n.byteLength;case sr:case rr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ar:case or:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ea:return Math.max(r,16)*Math.max(t,8)/4;case Sa:case wa:return Math.max(r,8)*Math.max(t,8)/2;case Ta:case Aa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ca:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case lr:case Va:case Wa:return Math.ceil(r/4)*Math.ceil(t/4)*16;case xc:case Xa:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ya:case qa:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bu(r){switch(r){case Fi:case hc:return{byteLength:1,components:1};case ms:case dc:case Pi:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case un:case so:case Ai:return{byteLength:4,components:1};case uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:io}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=io);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wc(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function wu(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var Eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,Au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lu=`#ifdef USE_AOMAP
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
#endif`,Iu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Du=`#ifdef USE_BATCHING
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
#endif`,Fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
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
#endif`,ku=`#ifdef USE_BUMPMAP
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$u=`#define PI 3.141592653589793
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
} // validated`,Ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ff=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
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
#endif`,wf=`struct PhysicalMaterial {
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
}`,Ef=`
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Df=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uf=`#if defined( USE_POINTS_UV )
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
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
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
#endif`,Gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$f=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hp=`float getShadowMask() {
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_p=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tp=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Dp=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,Hp=`#define LAMBERT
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
}`,Gp=`#define LAMBERT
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
}`,Vp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,Xp=`#define NORMAL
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
}`,Yp=`#define NORMAL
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
}`,qp=`#define PHONG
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
}`,$p=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,jp=`#define STANDARD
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
}`,Zp=`#define TOON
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
}`,Jp=`#define TOON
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
}`,Qp=`uniform float size;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,im=`uniform vec3 color;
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
}`,nm=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Eu,alphahash_pars_fragment:Tu,alphamap_fragment:Au,alphamap_pars_fragment:Cu,alphatest_fragment:Ru,alphatest_pars_fragment:Pu,aomap_fragment:Lu,aomap_pars_fragment:Iu,batching_pars_vertex:Du,batching_vertex:Fu,begin_vertex:Uu,beginnormal_vertex:Nu,bsdfs:Ou,iridescence_fragment:Bu,bumpmap_pars_fragment:ku,clipping_planes_fragment:zu,clipping_planes_pars_fragment:Hu,clipping_planes_pars_vertex:Gu,clipping_planes_vertex:Vu,color_fragment:Wu,color_pars_fragment:Xu,color_pars_vertex:Yu,color_vertex:qu,common:$u,cube_uv_reflection_fragment:Ku,defaultnormal_vertex:ju,displacementmap_pars_vertex:Zu,displacementmap_vertex:Ju,emissivemap_fragment:Qu,emissivemap_pars_fragment:tf,colorspace_fragment:ef,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:rf,envmap_pars_fragment:af,envmap_pars_vertex:of,envmap_physical_pars_fragment:_f,envmap_vertex:lf,fog_vertex:cf,fog_pars_vertex:hf,fog_fragment:df,fog_pars_fragment:uf,gradientmap_pars_fragment:ff,lightmap_pars_fragment:pf,lights_lambert_fragment:mf,lights_lambert_pars_fragment:gf,lights_pars_begin:vf,lights_toon_fragment:xf,lights_toon_pars_fragment:yf,lights_phong_fragment:Mf,lights_phong_pars_fragment:Sf,lights_physical_fragment:bf,lights_physical_pars_fragment:wf,lights_fragment_begin:Ef,lights_fragment_maps:Tf,lights_fragment_end:Af,logdepthbuf_fragment:Cf,logdepthbuf_pars_fragment:Rf,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:Lf,map_fragment:If,map_pars_fragment:Df,map_particle_fragment:Ff,map_particle_pars_fragment:Uf,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Of,morphinstance_vertex:Bf,morphcolor_vertex:kf,morphnormal_vertex:zf,morphtarget_pars_vertex:Hf,morphtarget_vertex:Gf,normal_fragment_begin:Vf,normal_fragment_maps:Wf,normal_pars_fragment:Xf,normal_pars_vertex:Yf,normal_vertex:qf,normalmap_pars_fragment:$f,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:Zf,iridescence_pars_fragment:Jf,opaque_fragment:Qf,packing:tp,premultiplied_alpha_fragment:ep,project_vertex:ip,dithering_fragment:np,dithering_pars_fragment:sp,roughnessmap_fragment:rp,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:op,shadowmap_pars_vertex:lp,shadowmap_vertex:cp,shadowmask_pars_fragment:hp,skinbase_vertex:dp,skinning_pars_vertex:up,skinning_vertex:fp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:vp,tonemapping_pars_fragment:_p,transmission_fragment:xp,transmission_pars_fragment:yp,uv_pars_fragment:Mp,uv_pars_vertex:Sp,uv_vertex:bp,worldpos_vertex:wp,background_vert:Ep,background_frag:Tp,backgroundCube_vert:Ap,backgroundCube_frag:Cp,cube_vert:Rp,cube_frag:Pp,depth_vert:Lp,depth_frag:Ip,distanceRGBA_vert:Dp,distanceRGBA_frag:Fp,equirect_vert:Up,equirect_frag:Np,linedashed_vert:Op,linedashed_frag:Bp,meshbasic_vert:kp,meshbasic_frag:zp,meshlambert_vert:Hp,meshlambert_frag:Gp,meshmatcap_vert:Vp,meshmatcap_frag:Wp,meshnormal_vert:Xp,meshnormal_frag:Yp,meshphong_vert:qp,meshphong_frag:$p,meshphysical_vert:Kp,meshphysical_frag:jp,meshtoon_vert:Zp,meshtoon_frag:Jp,points_vert:Qp,points_frag:tm,shadow_vert:em,shadow_frag:im,sprite_vert:nm,sprite_frag:sm},yt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new k(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new k(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},pi={basic:{uniforms:He([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:He([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:He([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:He([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:He([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:He([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:He([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:He([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:He([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:He([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:He([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:He([yt.common,yt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:He([yt.lights,yt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};pi.physical={uniforms:He([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new k(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new k},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new k},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Qs={r:0,b:0,g:0},Ji=new gi,rm=new fe;function am(r,t,e,i,n,s,a){const o=new Ft(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const L=m(x);L===null?p(o,l):L&&L.isColor&&(p(L,1),_=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(x,_){const L=m(_);L&&(L.isCubeTexture||L.mapping===gr)?(h===void 0&&(h=new D(new Bt(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Xn(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Ji.copy(_.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(Ji)),h.material.toneMapped=se.getTransfer(L.colorSpace)!==ce,(d!==L||u!==L.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=L,u=L.version,f=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new D(new ye(2,2),new Ae({name:"BackgroundMaterial",uniforms:Xn(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=se.getTransfer(L.colorSpace)!==ce,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||u!==L.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=L,u=L.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(Qs,Ac(r)),i.buffers.color.setClear(Qs.r,Qs.g,Qs.b,_,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:g,dispose:y}}function om(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,a=!1;function o(M,F,H,z,j){let tt=!1;const Z=d(z,H,F);s!==Z&&(s=Z,c(s.object)),tt=f(M,z,H,j),tt&&m(M,z,H,j),j!==null&&t.update(j,r.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,_(M,F,H,z),j!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function d(M,F,H){const z=H.wireframe===!0;let j=i[M.id];j===void 0&&(j={},i[M.id]=j);let tt=j[F.id];tt===void 0&&(tt={},j[F.id]=tt);let Z=tt[z];return Z===void 0&&(Z=u(l()),tt[z]=Z),Z}function u(M){const F=[],H=[],z=[];for(let j=0;j<e;j++)F[j]=0,H[j]=0,z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,F,H,z){const j=s.attributes,tt=F.attributes;let Z=0;const rt=H.getAttributes();for(const Y in rt)if(rt[Y].location>=0){const _t=j[Y];let xt=tt[Y];if(xt===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor)),_t===void 0||_t.attribute!==xt||xt&&_t.data!==xt.data)return!0;Z++}return s.attributesNum!==Z||s.index!==z}function m(M,F,H,z){const j={},tt=F.attributes;let Z=0;const rt=H.getAttributes();for(const Y in rt)if(rt[Y].location>=0){let _t=tt[Y];_t===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));const xt={};xt.attribute=_t,_t&&_t.data&&(xt.data=_t.data),j[Y]=xt,Z++}s.attributes=j,s.attributesNum=Z,s.index=z}function v(){const M=s.newAttributes;for(let F=0,H=M.length;F<H;F++)M[F]=0}function g(M){p(M,0)}function p(M,F){const H=s.newAttributes,z=s.enabledAttributes,j=s.attributeDivisors;H[M]=1,z[M]===0&&(r.enableVertexAttribArray(M),z[M]=1),j[M]!==F&&(r.vertexAttribDivisor(M,F),j[M]=F)}function y(){const M=s.newAttributes,F=s.enabledAttributes;for(let H=0,z=F.length;H<z;H++)F[H]!==M[H]&&(r.disableVertexAttribArray(H),F[H]=0)}function x(M,F,H,z,j,tt,Z){Z===!0?r.vertexAttribIPointer(M,F,H,j,tt):r.vertexAttribPointer(M,F,H,z,j,tt)}function _(M,F,H,z){v();const j=z.attributes,tt=H.getAttributes(),Z=F.defaultAttributeValues;for(const rt in tt){const Y=tt[rt];if(Y.location>=0){let mt=j[rt];if(mt===void 0&&(rt==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),rt==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),mt!==void 0){const _t=mt.normalized,xt=mt.itemSize,Pt=t.get(mt);if(Pt===void 0)continue;const Jt=Pt.buffer,et=Pt.type,ut=Pt.bytesPerElement,Ct=et===r.INT||et===r.UNSIGNED_INT||mt.gpuType===so;if(mt.isInterleavedBufferAttribute){const ft=mt.data,it=ft.stride,q=mt.offset;if(ft.isInstancedInterleavedBuffer){for(let W=0;W<Y.locationSize;W++)p(Y.location+W,ft.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let W=0;W<Y.locationSize;W++)g(Y.location+W);r.bindBuffer(r.ARRAY_BUFFER,Jt);for(let W=0;W<Y.locationSize;W++)x(Y.location+W,xt/Y.locationSize,et,_t,it*ut,(q+xt/Y.locationSize*W)*ut,Ct)}else{if(mt.isInstancedBufferAttribute){for(let ft=0;ft<Y.locationSize;ft++)p(Y.location+ft,mt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let ft=0;ft<Y.locationSize;ft++)g(Y.location+ft);r.bindBuffer(r.ARRAY_BUFFER,Jt);for(let ft=0;ft<Y.locationSize;ft++)x(Y.location+ft,xt/Y.locationSize,et,_t,xt*ut,xt/Y.locationSize*ft*ut,Ct)}}else if(Z!==void 0){const _t=Z[rt];if(_t!==void 0)switch(_t.length){case 2:r.vertexAttrib2fv(Y.location,_t);break;case 3:r.vertexAttrib3fv(Y.location,_t);break;case 4:r.vertexAttrib4fv(Y.location,_t);break;default:r.vertexAttrib1fv(Y.location,_t)}}}}y()}function L(){I();for(const M in i){const F=i[M];for(const H in F){const z=F[H];for(const j in z)h(z[j].object),delete z[j];delete F[H]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const F=i[M.id];for(const H in F){const z=F[H];for(const j in z)h(z[j].object),delete z[j];delete F[H]}delete i[M.id]}function A(M){for(const F in i){const H=i[F];if(H[M.id]===void 0)continue;const z=H[M.id];for(const j in z)h(z[j].object),delete z[j];delete H[M.id]}}function I(){b(),a=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function lm(r,t,e){let i;function n(c){i=c}function s(c,h){r.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,d){d!==0&&(r.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*u[v];e.update(m,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function cm(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==hi&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const I=A===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Fi&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ai&&!I)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:L,maxSamples:T}}function hm(r){const t=this;let e=null,i=0,n=!1,s=!1;const a=new nn,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=r.get(d);if(!n||m===null||m.length===0||s&&!g)s?h(null):c();else{const y=s?0:i,x=y*4;let _=p.clippingState||null;l.value=_,_=h(m,u,x,f);for(let L=0;L!==x;++L)_[L]=e[L];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)a.copy(d[x]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function dm(r){let t=new WeakMap;function e(a,o){return o===xa?a.mapping=hn:o===ya&&(a.mapping=Hn),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===xa||o===ya)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ed(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){const o=a.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Nn=4,yl=[.125,.215,.35,.446,.526,.582],an=20,ia=new Vc,Ml=new Ft;let na=null,sa=0,ra=0,aa=!1;const sn=(1+Math.sqrt(5))/2,Dn=1/sn,Sl=[new R(-sn,Dn,0),new R(sn,Dn,0),new R(-Dn,0,sn),new R(Dn,0,sn),new R(0,sn,-Dn),new R(0,sn,Dn),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],um=new R;class bl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){const{size:a=256,position:o=um}=s;na=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=El(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,sa,ra),this._renderer.xr.enabled=aa,t.scissorTest=!1,tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hn||t.mapping===Hn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:We,minFilter:We,generateMipmaps:!1,type:Pi,format:hi,colorSpace:Wn,depthBuffer:!1},n=wl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wl(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fm(s)),this._blurMaterial=pm(s,t,e)}return n}_compileMaterial(t){const e=new D(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,i,n,s){const l=new Ve(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Ml),d.toneMapping=Gi,d.autoClear=!1;const m=new Ut({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),v=new D(new Bt,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Ml),g=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const _=this._cubeSize;tr(n,x*_,y>2?_:0,_,_),d.setRenderTarget(n),g&&d.render(v,l),d.render(t,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===hn||t.mapping===Hn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=El());const s=n?this._cubemapMaterial:this._equirectMaterial,a=new D(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;tr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ia)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Sl[(n-s-1)%Sl.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,n,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new D(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*an-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):an;g>an&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${an}`);const p=[];let y=0;for(let A=0;A<an;++A){const I=A/v,b=Math.exp(-I*I/2);p.push(b),A===0?y+=b:A<g&&(y+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;const _=this._sizeLods[n],L=3*_*(n>x-Nn?n-x+Nn:0),T=4*(this._cubeSize-_);tr(e,L,T,3*_,2*_),l.setRenderTarget(e),l.render(d,ia)}}function fm(r){const t=[],e=[],i=[];let n=r;const s=r-Nn+1+yl.length;for(let a=0;a<s;a++){const o=Math.pow(2,n);e.push(o);let l=1/o;a>r-Nn?l=yl[a-r+Nn-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*f),x=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,I=T>2?0:-1,b=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];y.set(b,v*m*T),x.set(u,g*m*T);const M=[T,T,T,T,T,T];_.set(M,p*m*T)}const L=new we;L.setAttribute("position",new Xe(y,v)),L.setAttribute("uv",new Xe(x,g)),L.setAttribute("faceIndex",new Xe(_,p)),t.push(L),n>Nn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function wl(r,t,e){const i=new fi(r,t,e);return i.texture.mapping=gr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tr(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function pm(r,t,e){const i=new Float32Array(an),n=new R(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:an,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function El(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Tl(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function bo(){return`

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
	`}function mm(r){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===xa||l===ya,h=l===hn||l===Hn;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new bl(r)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new bl(r)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function gm(r){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&en("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function vm(r,t,e,i){const n={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete n[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)t.update(u[f],r.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const L=y[x+0],T=y[x+1],A=y[x+2];u.push(L,T,T,A,A,L)}}else if(m!==void 0){const y=m.array;v=m.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const L=x+0,T=x+1,A=x+2;u.push(L,T,T,A,A,L)}}else return;const g=new(Sc(u)?Tc:Ec)(u,1);g.version=v;const p=s.get(d);p&&t.remove(p),s.set(d,g)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function _m(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(i,f,s,u*a),e.update(f,i,1)}function c(u,f,m){m!==0&&(r.drawElementsInstanced(i,f,s,u*a,m),e.update(f,i,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function d(u,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*v[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function xm(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ym(r,t,e){const i=new WeakMap,n=new ue;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let M=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let L=o.attributes.position.count*_,T=1;L>t.maxTextureSize&&(T=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const A=new Float32Array(L*T*4*d),I=new bc(A,L,T,d);I.type=Ai,I.needsUpdate=!0;const b=_*4;for(let F=0;F<d;F++){const H=p[F],z=y[F],j=x[F],tt=L*T*4*F;for(let Z=0;Z<H.count;Z++){const rt=Z*b;m===!0&&(n.fromBufferAttribute(H,Z),A[tt+rt+0]=n.x,A[tt+rt+1]=n.y,A[tt+rt+2]=n.z,A[tt+rt+3]=0),v===!0&&(n.fromBufferAttribute(z,Z),A[tt+rt+4]=n.x,A[tt+rt+5]=n.y,A[tt+rt+6]=n.z,A[tt+rt+7]=0),g===!0&&(n.fromBufferAttribute(j,Z),A[tt+rt+8]=n.x,A[tt+rt+9]=n.y,A[tt+rt+10]=n.z,A[tt+rt+11]=j.itemSize===4?n.w:1)}}u={count:d,texture:I,size:new k(L,T)},i.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Mm(r,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function a(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Xc=new Fe,Al=new Ic(1,1),Yc=new bc,qc=new cd,$c=new po,Cl=[],Rl=[],Pl=new Float32Array(16),Ll=new Float32Array(9),Il=new Float32Array(4);function Jn(r,t,e){const i=r[0];if(i<=0||i>0)return r;const n=t*e;let s=Cl[n];if(s===void 0&&(s=new Float32Array(n),Cl[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Pe(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Le(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Sr(r,t){let e=Rl[t];e===void 0&&(e=new Int32Array(t),Rl[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Sm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function bm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2fv(this.addr,t),Le(e,t)}}function wm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;r.uniform3fv(this.addr,t),Le(e,t)}}function Em(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4fv(this.addr,t),Le(e,t)}}function Tm(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Il.set(i),r.uniformMatrix2fv(this.addr,!1,Il),Le(e,i)}}function Am(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Ll.set(i),r.uniformMatrix3fv(this.addr,!1,Ll),Le(e,i)}}function Cm(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Pl.set(i),r.uniformMatrix4fv(this.addr,!1,Pl),Le(e,i)}}function Rm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Pm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2iv(this.addr,t),Le(e,t)}}function Lm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;r.uniform3iv(this.addr,t),Le(e,t)}}function Im(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4iv(this.addr,t),Le(e,t)}}function Dm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Fm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2uiv(this.addr,t),Le(e,t)}}function Um(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;r.uniform3uiv(this.addr,t),Le(e,t)}}function Nm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4uiv(this.addr,t),Le(e,t)}}function Om(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Al.compareFunction=Mc,s=Al):s=Xc,e.setTexture2D(t||s,n)}function Bm(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||qc,n)}function km(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||$c,n)}function zm(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Yc,n)}function Hm(r){switch(r){case 5126:return Sm;case 35664:return bm;case 35665:return wm;case 35666:return Em;case 35674:return Tm;case 35675:return Am;case 35676:return Cm;case 5124:case 35670:return Rm;case 35667:case 35671:return Pm;case 35668:case 35672:return Lm;case 35669:case 35673:return Im;case 5125:return Dm;case 36294:return Fm;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return zm}}function Gm(r,t){r.uniform1fv(this.addr,t)}function Vm(r,t){const e=Jn(t,this.size,2);r.uniform2fv(this.addr,e)}function Wm(r,t){const e=Jn(t,this.size,3);r.uniform3fv(this.addr,e)}function Xm(r,t){const e=Jn(t,this.size,4);r.uniform4fv(this.addr,e)}function Ym(r,t){const e=Jn(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function qm(r,t){const e=Jn(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function $m(r,t){const e=Jn(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Km(r,t){r.uniform1iv(this.addr,t)}function jm(r,t){r.uniform2iv(this.addr,t)}function Zm(r,t){r.uniform3iv(this.addr,t)}function Jm(r,t){r.uniform4iv(this.addr,t)}function Qm(r,t){r.uniform1uiv(this.addr,t)}function t0(r,t){r.uniform2uiv(this.addr,t)}function e0(r,t){r.uniform3uiv(this.addr,t)}function i0(r,t){r.uniform4uiv(this.addr,t)}function n0(r,t,e){const i=this.cache,n=t.length,s=Sr(e,n);Pe(i,s)||(r.uniform1iv(this.addr,s),Le(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Xc,s[a])}function s0(r,t,e){const i=this.cache,n=t.length,s=Sr(e,n);Pe(i,s)||(r.uniform1iv(this.addr,s),Le(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||qc,s[a])}function r0(r,t,e){const i=this.cache,n=t.length,s=Sr(e,n);Pe(i,s)||(r.uniform1iv(this.addr,s),Le(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||$c,s[a])}function a0(r,t,e){const i=this.cache,n=t.length,s=Sr(e,n);Pe(i,s)||(r.uniform1iv(this.addr,s),Le(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Yc,s[a])}function o0(r){switch(r){case 5126:return Gm;case 35664:return Vm;case 35665:return Wm;case 35666:return Xm;case 35674:return Ym;case 35675:return qm;case 35676:return $m;case 5124:case 35670:return Km;case 35667:case 35671:return jm;case 35668:case 35672:return Zm;case 35669:case 35673:return Jm;case 5125:return Qm;case 36294:return t0;case 36295:return e0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return a0}}class l0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hm(e.type)}}class c0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o0(e.type)}}class h0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,a=n.length;s!==a;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const oa=/(\w+)(\])?(\[|\.)?/g;function Dl(r,t){r.seq.push(t),r.map[t.id]=t}function d0(r,t,e){const i=r.name,n=i.length;for(oa.lastIndex=0;;){const s=oa.exec(i),a=oa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Dl(e,c===void 0?new l0(o,r,t):new c0(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new h0(o),Dl(e,d)),e=d}}}class cr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),a=t.getUniformLocation(e,s.name);d0(s,a,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Fl(r,t,e){const i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}const u0=37297;let f0=0;function p0(r,t){const e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Ul=new Kt;function m0(r){se._getMatrix(Ul,se.workingColorSpace,r);const t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(r)){case hr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Nl(r,t,e){const i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+p0(r.getShaderSource(t),a)}else return n}function g0(r,t){const e=m0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v0(r,t){let e;switch(t){case nc:e="Linear";break;case sc:e="Reinhard";break;case rc:e="Cineon";break;case no:e="ACESFilmic";break;case oc:e="AgX";break;case lc:e="Neutral";break;case ac:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const er=new R;function _0(){se.getLuminanceCoefficients(er);const r=er.x.toFixed(4),t=er.y.toFixed(4),e=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function y0(r){const t=[];for(const e in r){const i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function M0(r,t){const e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(t,n),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function hs(r){return r!==""}function Ol(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bl(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const S0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(r){return r.replace(S0,w0)}const b0=new Map;function w0(r,t){let e=Zt[t];if(e===void 0){const i=b0.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}const E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kl(r){return r.replace(E0,T0)}function T0(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function zl(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function A0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===ec?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Mh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function C0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case hn:case Hn:t="ENVMAP_TYPE_CUBE";break;case gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function R0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Hn:t="ENVMAP_MODE_REFRACTION";break}return t}function P0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ic:t="ENVMAP_BLENDING_MULTIPLY";break;case zh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function L0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function I0(r,t,e,i){const n=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=A0(e),c=C0(e),h=R0(e),d=P0(e),u=L0(e),f=x0(e),m=y0(s),v=n.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hs).join(`
`),p.length>0&&(p+=`
`)):(g=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),p=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Gi?v0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,g0("linearToOutputTexel",e.outputColorSpace),_0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),a=Qa(a),a=Ol(a,e),a=Bl(a,e),o=Qa(o),o=Ol(o,e),o=Bl(o,e),a=kl(a),o=kl(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+a,_=y+p+o,L=Fl(n,n.VERTEX_SHADER,x),T=Fl(n,n.FRAGMENT_SHADER,_);n.attachShader(v,L),n.attachShader(v,T),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(F){if(r.debug.checkShaderErrors){const H=n.getProgramInfoLog(v).trim(),z=n.getShaderInfoLog(L).trim(),j=n.getShaderInfoLog(T).trim();let tt=!0,Z=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(tt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,L,T);else{const rt=Nl(n,L,"vertex"),Y=Nl(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+H+`
`+rt+`
`+Y)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||j==="")&&(Z=!1);Z&&(F.diagnostics={runnable:tt,programLog:H,vertexShader:{log:z,prefix:g},fragmentShader:{log:j,prefix:p}})}n.deleteShader(L),n.deleteShader(T),I=new cr(n,v),b=M0(n,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(v,u0)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=T,this}let D0=0;class F0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new U0(t),e.set(t,i)),i}}class U0{constructor(t){this.id=D0++,this.code=t,this.usedTimes=0}}function N0(r,t,e,i,n,s,a){const o=new fo,l=new F0,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,F,H,z){const j=H.fog,tt=z.geometry,Z=b.isMeshStandardMaterial?H.environment:null,rt=(b.isMeshStandardMaterial?e:t).get(b.envMap||Z),Y=rt&&rt.mapping===gr?rt.image.height:null,mt=m[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const _t=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,xt=_t!==void 0?_t.length:0;let Pt=0;tt.morphAttributes.position!==void 0&&(Pt=1),tt.morphAttributes.normal!==void 0&&(Pt=2),tt.morphAttributes.color!==void 0&&(Pt=3);let Jt,et,ut,Ct;if(mt){const le=pi[mt];Jt=le.vertexShader,et=le.fragmentShader}else Jt=b.vertexShader,et=b.fragmentShader,l.update(b),ut=l.getVertexShaderID(b),Ct=l.getFragmentShaderID(b);const ft=r.getRenderTarget(),it=r.state.buffers.depth.getReversed(),q=z.isInstancedMesh===!0,W=z.isBatchedMesh===!0,vt=!!b.map,V=!!b.matcap,$=!!rt,E=!!b.aoMap,ct=!!b.lightMap,nt=!!b.bumpMap,pt=!!b.normalMap,ot=!!b.displacementMap,Lt=!!b.emissiveMap,dt=!!b.metalnessMap,C=!!b.roughnessMap,S=b.anisotropy>0,B=b.clearcoat>0,K=b.dispersion>0,st=b.iridescence>0,J=b.sheen>0,Mt=b.transmission>0,gt=S&&!!b.anisotropyMap,wt=B&&!!b.clearcoatMap,qt=B&&!!b.clearcoatNormalMap,lt=B&&!!b.clearcoatRoughnessMap,Et=st&&!!b.iridescenceMap,zt=st&&!!b.iridescenceThicknessMap,Ht=J&&!!b.sheenColorMap,Rt=J&&!!b.sheenRoughnessMap,ee=!!b.specularMap,jt=!!b.specularColorMap,pe=!!b.specularIntensityMap,U=Mt&&!!b.transmissionMap,St=Mt&&!!b.thicknessMap,Q=!!b.gradientMap,at=!!b.alphaMap,At=b.alphaTest>0,Tt=!!b.alphaHash,$t=!!b.extensions;let Me=Gi;b.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Me=r.toneMapping);const Ue={shaderID:mt,shaderType:b.type,shaderName:b.name,vertexShader:Jt,fragmentShader:et,defines:b.defines,customVertexShaderID:ut,customFragmentShaderID:Ct,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:W,batchingColor:W&&z._colorsTexture!==null,instancing:q,instancingColor:q&&z.instanceColor!==null,instancingMorph:q&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ft===null?r.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Wn,alphaToCoverage:!!b.alphaToCoverage,map:vt,matcap:V,envMap:$,envMapMode:$&&rt.mapping,envMapCubeUVHeight:Y,aoMap:E,lightMap:ct,bumpMap:nt,normalMap:pt,displacementMap:u&&ot,emissiveMap:Lt,normalMapObjectSpace:pt&&b.normalMapType===Xh,normalMapTangentSpace:pt&&b.normalMapType===yc,metalnessMap:dt,roughnessMap:C,anisotropy:S,anisotropyMap:gt,clearcoat:B,clearcoatMap:wt,clearcoatNormalMap:qt,clearcoatRoughnessMap:lt,dispersion:K,iridescence:st,iridescenceMap:Et,iridescenceThicknessMap:zt,sheen:J,sheenColorMap:Ht,sheenRoughnessMap:Rt,specularMap:ee,specularColorMap:jt,specularIntensityMap:pe,transmission:Mt,transmissionMap:U,thicknessMap:St,gradientMap:Q,opaque:b.transparent===!1&&b.blending===On&&b.alphaToCoverage===!1,alphaMap:at,alphaTest:At,alphaHash:Tt,combine:b.combine,mapUv:vt&&v(b.map.channel),aoMapUv:E&&v(b.aoMap.channel),lightMapUv:ct&&v(b.lightMap.channel),bumpMapUv:nt&&v(b.bumpMap.channel),normalMapUv:pt&&v(b.normalMap.channel),displacementMapUv:ot&&v(b.displacementMap.channel),emissiveMapUv:Lt&&v(b.emissiveMap.channel),metalnessMapUv:dt&&v(b.metalnessMap.channel),roughnessMapUv:C&&v(b.roughnessMap.channel),anisotropyMapUv:gt&&v(b.anisotropyMap.channel),clearcoatMapUv:wt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(b.sheenRoughnessMap.channel),specularMapUv:ee&&v(b.specularMap.channel),specularColorMapUv:jt&&v(b.specularColorMap.channel),specularIntensityMapUv:pe&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:St&&v(b.thicknessMap.channel),alphaMapUv:at&&v(b.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(pt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!tt.attributes.uv&&(vt||at),fog:!!j,useFog:b.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:it,skinning:z.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&F.length>0,shadowMapType:r.shadowMap.type,toneMapping:Me,decodeVideoTexture:vt&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:Lt&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_e,flipSided:b.side===Be,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$t&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&b.extensions.multiDraw===!0||W)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)M.push(F),M.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const M=m[b.type];let F;if(M){const H=pi[M];F=vs.clone(H.uniforms)}else F=b.uniforms;return F}function L(b,M){let F;for(let H=0,z=h.length;H<z;H++){const j=h[H];if(j.cacheKey===M){F=j,++F.usedTimes;break}}return F===void 0&&(F=new I0(r,M,b,s),h.push(F)),F}function T(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:L,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function O0(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function B0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Hl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Gl(){const r=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(d,u,f,m,v,g){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},r[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function o(d,u,f,m,v,g){const p=a(d,u,f,m,v,g);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(d,u,f,m,v,g){const p=a(d,u,f,m,v,g);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||B0),i.length>1&&i.sort(u||Hl),n.length>1&&n.sort(u||Hl)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:h,sort:c}}function k0(){let r=new WeakMap;function t(i,n){const s=r.get(i);let a;return s===void 0?(a=new Gl,r.set(i,[a])):n>=s.length?(a=new Gl,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function z0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Ft};break;case"SpotLight":e={position:new R,direction:new R,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new R,halfWidth:new R,halfHeight:new R};break}return r[t.id]=e,e}}}function H0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let G0=0;function V0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function W0(r){const t=new z0,e=H0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const n=new R,s=new fe,a=new fe;function o(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,x=0,_=0,L=0,T=0,A=0;c.sort(V0);for(let b=0,M=c.length;b<M;b++){const F=c[b],H=F.color,z=F.intensity,j=F.distance,tt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=H.r*z,d+=H.g*z,u+=H.b*z;else if(F.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(F.sh.coefficients[Z],z);A++}else if(F.isDirectionalLight){const Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const rt=F.shadow,Y=e.get(F);Y.shadowIntensity=rt.intensity,Y.shadowBias=rt.bias,Y.shadowNormalBias=rt.normalBias,Y.shadowRadius=rt.radius,Y.shadowMapSize=rt.mapSize,i.directionalShadow[f]=Y,i.directionalShadowMap[f]=tt,i.directionalShadowMatrix[f]=F.shadow.matrix,y++}i.directional[f]=Z,f++}else if(F.isSpotLight){const Z=t.get(F);Z.position.setFromMatrixPosition(F.matrixWorld),Z.color.copy(H).multiplyScalar(z),Z.distance=j,Z.coneCos=Math.cos(F.angle),Z.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Z.decay=F.decay,i.spot[v]=Z;const rt=F.shadow;if(F.map&&(i.spotLightMap[L]=F.map,L++,rt.updateMatrices(F),F.castShadow&&T++),i.spotLightMatrix[v]=rt.matrix,F.castShadow){const Y=e.get(F);Y.shadowIntensity=rt.intensity,Y.shadowBias=rt.bias,Y.shadowNormalBias=rt.normalBias,Y.shadowRadius=rt.radius,Y.shadowMapSize=rt.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=tt,_++}v++}else if(F.isRectAreaLight){const Z=t.get(F);Z.color.copy(H).multiplyScalar(z),Z.halfWidth.set(F.width*.5,0,0),Z.halfHeight.set(0,F.height*.5,0),i.rectArea[g]=Z,g++}else if(F.isPointLight){const Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),Z.distance=F.distance,Z.decay=F.decay,F.castShadow){const rt=F.shadow,Y=e.get(F);Y.shadowIntensity=rt.intensity,Y.shadowBias=rt.bias,Y.shadowNormalBias=rt.normalBias,Y.shadowRadius=rt.radius,Y.shadowMapSize=rt.mapSize,Y.shadowCameraNear=rt.camera.near,Y.shadowCameraFar=rt.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=tt,i.pointShadowMatrix[m]=F.shadow.matrix,x++}i.point[m]=Z,m++}else if(F.isHemisphereLight){const Z=t.get(F);Z.skyColor.copy(F.color).multiplyScalar(z),Z.groundColor.copy(F.groundColor).multiplyScalar(z),i.hemi[p]=Z,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const I=i.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==x||I.numSpotShadows!==_||I.numSpotMaps!==L||I.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,I.directionalLength=f,I.pointLength=m,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=x,I.numSpotShadows=_,I.numSpotMaps=L,I.numLightProbes=A,i.version=G0++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const x=c[p];if(x.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),d++}else if(x.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function Vl(r){const t=new W0(r),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function X0(r){let t=new WeakMap;function e(n,s=0){const a=t.get(n);let o;return a===void 0?(o=new Vl(r),t.set(n,[o])):s>=a.length?(o=new Vl(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`;function $0(r,t,e){let i=new mo;const n=new k,s=new k,a=new ue,o=new uu({depthPacking:Wh}),l=new fu,c={},h=e.maxTextureSize,d={[Wi]:Be,[Be]:Wi,[_e]:_e},u=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new k},radius:{value:4}},vertexShader:Y0,fragmentShader:q0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new we;m.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new D(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ec;let p=this.type;this.render=function(T,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const b=r.getRenderTarget(),M=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),H=r.state;H.setBlending(Ri),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=p!==Ei&&this.type===Ei,j=p===Ei&&this.type!==Ei;for(let tt=0,Z=T.length;tt<Z;tt++){const rt=T[tt],Y=rt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;n.copy(Y.mapSize);const mt=Y.getFrameExtents();if(n.multiply(mt),s.copy(Y.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/mt.x),n.x=s.x*mt.x,Y.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/mt.y),n.y=s.y*mt.y,Y.mapSize.y=s.y)),Y.map===null||z===!0||j===!0){const xt=this.type!==Ei?{minFilter:ui,magFilter:ui}:{};Y.map!==null&&Y.map.dispose(),Y.map=new fi(n.x,n.y,xt),Y.map.texture.name=rt.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();const _t=Y.getViewportCount();for(let xt=0;xt<_t;xt++){const Pt=Y.getViewport(xt);a.set(s.x*Pt.x,s.y*Pt.y,s.x*Pt.z,s.y*Pt.w),H.viewport(a),Y.updateMatrices(rt,xt),i=Y.getFrustum(),_(A,I,Y.camera,rt,this.type)}Y.isPointLightShadow!==!0&&this.type===Ei&&y(Y,I),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(b,M,F)};function y(T,A){const I=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new fi(n.x,n.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(A,null,I,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(A,null,I,f,v,null)}function x(T,A,I,b){let M=null;const F=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)M=F;else if(M=I.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const H=M.uuid,z=A.uuid;let j=c[H];j===void 0&&(j={},c[H]=j);let tt=j[z];tt===void 0&&(tt=M.clone(),j[z]=tt,A.addEventListener("dispose",L)),M=tt}if(M.visible=A.visible,M.wireframe=A.wireframe,b===Ei?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=r.properties.get(M);H.light=I}return M}function _(T,A,I,b,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ei)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const z=t.update(T),j=T.material;if(Array.isArray(j)){const tt=z.groups;for(let Z=0,rt=tt.length;Z<rt;Z++){const Y=tt[Z],mt=j[Y.materialIndex];if(mt&&mt.visible){const _t=x(T,mt,b,M);T.onBeforeShadow(r,T,A,I,z,_t,Y),r.renderBufferDirect(I,null,z,_t,T,Y),T.onAfterShadow(r,T,A,I,z,_t,Y)}}}else if(j.visible){const tt=x(T,j,b,M);T.onBeforeShadow(r,T,A,I,z,tt,null),r.renderBufferDirect(I,null,z,tt,T,null),T.onAfterShadow(r,T,A,I,z,tt,null)}}const H=T.children;for(let z=0,j=H.length;z<j;z++)_(H[z],A,I,b,M)}function L(T){T.target.removeEventListener("dispose",L);for(const I in c){const b=c[I],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const K0={[ua]:fa,[pa]:va,[ma]:_a,[zn]:ga,[fa]:ua,[va]:pa,[_a]:ma,[ga]:zn};function j0(r,t){function e(){let U=!1;const St=new ue;let Q=null;const at=new ue(0,0,0,0);return{setMask:function(At){Q!==At&&!U&&(r.colorMask(At,At,At,At),Q=At)},setLocked:function(At){U=At},setClear:function(At,Tt,$t,Me,Ue){Ue===!0&&(At*=Me,Tt*=Me,$t*=Me),St.set(At,Tt,$t,Me),at.equals(St)===!1&&(r.clearColor(At,Tt,$t,Me),at.copy(St))},reset:function(){U=!1,Q=null,at.set(-1,0,0,0)}}}function i(){let U=!1,St=!1,Q=null,at=null,At=null;return{setReversed:function(Tt){if(St!==Tt){const $t=t.get("EXT_clip_control");St?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Me=At;At=null,this.setClear(Me)}St=Tt},getReversed:function(){return St},setTest:function(Tt){Tt?ft(r.DEPTH_TEST):it(r.DEPTH_TEST)},setMask:function(Tt){Q!==Tt&&!U&&(r.depthMask(Tt),Q=Tt)},setFunc:function(Tt){if(St&&(Tt=K0[Tt]),at!==Tt){switch(Tt){case ua:r.depthFunc(r.NEVER);break;case fa:r.depthFunc(r.ALWAYS);break;case pa:r.depthFunc(r.LESS);break;case zn:r.depthFunc(r.LEQUAL);break;case ma:r.depthFunc(r.EQUAL);break;case ga:r.depthFunc(r.GEQUAL);break;case va:r.depthFunc(r.GREATER);break;case _a:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}at=Tt}},setLocked:function(Tt){U=Tt},setClear:function(Tt){At!==Tt&&(St&&(Tt=1-Tt),r.clearDepth(Tt),At=Tt)},reset:function(){U=!1,Q=null,at=null,At=null,St=!1}}}function n(){let U=!1,St=null,Q=null,at=null,At=null,Tt=null,$t=null,Me=null,Ue=null;return{setTest:function(le){U||(le?ft(r.STENCIL_TEST):it(r.STENCIL_TEST))},setMask:function(le){St!==le&&!U&&(r.stencilMask(le),St=le)},setFunc:function(le,si,xi){(Q!==le||at!==si||At!==xi)&&(r.stencilFunc(le,si,xi),Q=le,at=si,At=xi)},setOp:function(le,si,xi){(Tt!==le||$t!==si||Me!==xi)&&(r.stencilOp(le,si,xi),Tt=le,$t=si,Me=xi)},setLocked:function(le){U=le},setClear:function(le){Ue!==le&&(r.clearStencil(le),Ue=le)},reset:function(){U=!1,St=null,Q=null,at=null,At=null,Tt=null,$t=null,Me=null,Ue=null}}}const s=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,L=null,T=null,A=new Ft(0,0,0),I=0,b=!1,M=null,F=null,H=null,z=null,j=null;const tt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,rt=0;const Y=r.getParameter(r.VERSION);Y.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=rt>=1):Y.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=rt>=2);let mt=null,_t={};const xt=r.getParameter(r.SCISSOR_BOX),Pt=r.getParameter(r.VIEWPORT),Jt=new ue().fromArray(xt),et=new ue().fromArray(Pt);function ut(U,St,Q,at){const At=new Uint8Array(4),Tt=r.createTexture();r.bindTexture(U,Tt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<Q;$t++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(St,0,r.RGBA,1,1,at,0,r.RGBA,r.UNSIGNED_BYTE,At):r.texImage2D(St+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,At);return Tt}const Ct={};Ct[r.TEXTURE_2D]=ut(r.TEXTURE_2D,r.TEXTURE_2D,1),Ct[r.TEXTURE_CUBE_MAP]=ut(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[r.TEXTURE_2D_ARRAY]=ut(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ct[r.TEXTURE_3D]=ut(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(r.DEPTH_TEST),a.setFunc(zn),nt(!1),pt(Uo),ft(r.CULL_FACE),E(Ri);function ft(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function it(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function q(U,St){return d[U]!==St?(r.bindFramebuffer(U,St),d[U]=St,U===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=St),U===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=St),!0):!1}function W(U,St){let Q=f,at=!1;if(U){Q=u.get(St),Q===void 0&&(Q=[],u.set(St,Q));const At=U.textures;if(Q.length!==At.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let Tt=0,$t=At.length;Tt<$t;Tt++)Q[Tt]=r.COLOR_ATTACHMENT0+Tt;Q.length=At.length,at=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,at=!0);at&&r.drawBuffers(Q)}function vt(U){return m!==U?(r.useProgram(U),m=U,!0):!1}const V={[rn]:r.FUNC_ADD,[bh]:r.FUNC_SUBTRACT,[wh]:r.FUNC_REVERSE_SUBTRACT};V[Eh]=r.MIN,V[Th]=r.MAX;const $={[Ah]:r.ZERO,[Ch]:r.ONE,[Rh]:r.SRC_COLOR,[ha]:r.SRC_ALPHA,[Uh]:r.SRC_ALPHA_SATURATE,[Dh]:r.DST_COLOR,[Lh]:r.DST_ALPHA,[Ph]:r.ONE_MINUS_SRC_COLOR,[da]:r.ONE_MINUS_SRC_ALPHA,[Fh]:r.ONE_MINUS_DST_COLOR,[Ih]:r.ONE_MINUS_DST_ALPHA,[Nh]:r.CONSTANT_COLOR,[Oh]:r.ONE_MINUS_CONSTANT_COLOR,[Bh]:r.CONSTANT_ALPHA,[kh]:r.ONE_MINUS_CONSTANT_ALPHA};function E(U,St,Q,at,At,Tt,$t,Me,Ue,le){if(U===Ri){v===!0&&(it(r.BLEND),v=!1);return}if(v===!1&&(ft(r.BLEND),v=!0),U!==Sh){if(U!==g||le!==b){if((p!==rn||_!==rn)&&(r.blendEquation(r.FUNC_ADD),p=rn,_=rn),le)switch(U){case On:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Di:r.blendFunc(r.ONE,r.ONE);break;case No:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Oo:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case On:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Di:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case No:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Oo:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,x=null,L=null,T=null,A.set(0,0,0),I=0,g=U,b=le}return}At=At||St,Tt=Tt||Q,$t=$t||at,(St!==p||At!==_)&&(r.blendEquationSeparate(V[St],V[At]),p=St,_=At),(Q!==y||at!==x||Tt!==L||$t!==T)&&(r.blendFuncSeparate($[Q],$[at],$[Tt],$[$t]),y=Q,x=at,L=Tt,T=$t),(Me.equals(A)===!1||Ue!==I)&&(r.blendColor(Me.r,Me.g,Me.b,Ue),A.copy(Me),I=Ue),g=U,b=!1}function ct(U,St){U.side===_e?it(r.CULL_FACE):ft(r.CULL_FACE);let Q=U.side===Be;St&&(Q=!Q),nt(Q),U.blending===On&&U.transparent===!1?E(Ri):E(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const at=U.stencilWrite;o.setTest(at),at&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ft(r.SAMPLE_ALPHA_TO_COVERAGE):it(r.SAMPLE_ALPHA_TO_COVERAGE)}function nt(U){M!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),M=U)}function pt(U){U!==xh?(ft(r.CULL_FACE),U!==F&&(U===Uo?r.cullFace(r.BACK):U===yh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):it(r.CULL_FACE),F=U}function ot(U){U!==H&&(Z&&r.lineWidth(U),H=U)}function Lt(U,St,Q){U?(ft(r.POLYGON_OFFSET_FILL),(z!==St||j!==Q)&&(r.polygonOffset(St,Q),z=St,j=Q)):it(r.POLYGON_OFFSET_FILL)}function dt(U){U?ft(r.SCISSOR_TEST):it(r.SCISSOR_TEST)}function C(U){U===void 0&&(U=r.TEXTURE0+tt-1),mt!==U&&(r.activeTexture(U),mt=U)}function S(U,St,Q){Q===void 0&&(mt===null?Q=r.TEXTURE0+tt-1:Q=mt);let at=_t[Q];at===void 0&&(at={type:void 0,texture:void 0},_t[Q]=at),(at.type!==U||at.texture!==St)&&(mt!==Q&&(r.activeTexture(Q),mt=Q),r.bindTexture(U,St||Ct[U]),at.type=U,at.texture=St)}function B(){const U=_t[mt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qt(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){Jt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Jt.copy(U))}function Rt(U){et.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),et.copy(U))}function ee(U,St){let Q=c.get(St);Q===void 0&&(Q=new WeakMap,c.set(St,Q));let at=Q.get(U);at===void 0&&(at=r.getUniformBlockIndex(St,U.name),Q.set(U,at))}function jt(U,St){const at=c.get(St).get(U);l.get(St)!==at&&(r.uniformBlockBinding(St,at,U.__bindingPointIndex),l.set(St,at))}function pe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},mt=null,_t={},d={},u=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,L=null,T=null,A=new Ft(0,0,0),I=0,b=!1,M=null,F=null,H=null,z=null,j=null,Jt.set(0,0,r.canvas.width,r.canvas.height),et.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ft,disable:it,bindFramebuffer:q,drawBuffers:W,useProgram:vt,setBlending:E,setMaterial:ct,setFlipSided:nt,setCullFace:pt,setLineWidth:ot,setPolygonOffset:Lt,setScissorTest:dt,activeTexture:C,bindTexture:S,unbindTexture:B,compressedTexImage2D:K,compressedTexImage3D:st,texImage2D:Et,texImage3D:zt,updateUBOMapping:ee,uniformBlockBinding:jt,texStorage2D:qt,texStorage3D:lt,texSubImage2D:J,texSubImage3D:Mt,compressedTexSubImage2D:gt,compressedTexSubImage3D:wt,scissor:Ht,viewport:Rt,reset:pe}}function Z0(r,t,e,i,n,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new k,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return f?new OffscreenCanvas(C,S):gs("canvas")}function v(C,S,B){let K=1;const st=dt(C);if((st.width>B||st.height>B)&&(K=B/Math.max(st.width,st.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const J=Math.floor(K*st.width),Mt=Math.floor(K*st.height);d===void 0&&(d=m(J,Mt));const gt=S?m(J,Mt):d;return gt.width=J,gt.height=Mt,gt.getContext("2d").drawImage(C,0,0,J,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+J+"x"+Mt+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(C,S,B,K,st=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=S;if(S===r.RED&&(B===r.FLOAT&&(J=r.R32F),B===r.HALF_FLOAT&&(J=r.R16F),B===r.UNSIGNED_BYTE&&(J=r.R8)),S===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(J=r.R8UI),B===r.UNSIGNED_SHORT&&(J=r.R16UI),B===r.UNSIGNED_INT&&(J=r.R32UI),B===r.BYTE&&(J=r.R8I),B===r.SHORT&&(J=r.R16I),B===r.INT&&(J=r.R32I)),S===r.RG&&(B===r.FLOAT&&(J=r.RG32F),B===r.HALF_FLOAT&&(J=r.RG16F),B===r.UNSIGNED_BYTE&&(J=r.RG8)),S===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(J=r.RG8UI),B===r.UNSIGNED_SHORT&&(J=r.RG16UI),B===r.UNSIGNED_INT&&(J=r.RG32UI),B===r.BYTE&&(J=r.RG8I),B===r.SHORT&&(J=r.RG16I),B===r.INT&&(J=r.RG32I)),S===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(J=r.RGB8UI),B===r.UNSIGNED_SHORT&&(J=r.RGB16UI),B===r.UNSIGNED_INT&&(J=r.RGB32UI),B===r.BYTE&&(J=r.RGB8I),B===r.SHORT&&(J=r.RGB16I),B===r.INT&&(J=r.RGB32I)),S===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),B===r.UNSIGNED_INT&&(J=r.RGBA32UI),B===r.BYTE&&(J=r.RGBA8I),B===r.SHORT&&(J=r.RGBA16I),B===r.INT&&(J=r.RGBA32I)),S===r.RGB&&B===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),S===r.RGBA){const Mt=st?hr:se.getTransfer(K);B===r.FLOAT&&(J=r.RGBA32F),B===r.HALF_FLOAT&&(J=r.RGBA16F),B===r.UNSIGNED_BYTE&&(J=Mt===ce?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(C,S){let B;return C?S===null||S===un||S===Gn?B=r.DEPTH24_STENCIL8:S===Ai?B=r.DEPTH32F_STENCIL8:S===ms&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===un||S===Gn?B=r.DEPTH_COMPONENT24:S===Ai?B=r.DEPTH_COMPONENT32F:S===ms&&(B=r.DEPTH_COMPONENT16),B}function L(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==ui&&C.minFilter!==We?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){const S=C.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&h.delete(S)}function A(C){const S=C.target;S.removeEventListener("dispose",A),M(S)}function I(C){const S=i.get(C);if(S.__webglInit===void 0)return;const B=C.source,K=u.get(B);if(K){const st=K[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(C),Object.keys(K).length===0&&u.delete(B)}i.remove(C)}function b(C){const S=i.get(C);r.deleteTexture(S.__webglTexture);const B=C.source,K=u.get(B);delete K[S.__cacheKey],a.memory.textures--}function M(C){const S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let st=0;st<S.__webglFramebuffer[K].length;st++)r.deleteFramebuffer(S.__webglFramebuffer[K][st]);else r.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)r.deleteFramebuffer(S.__webglFramebuffer[K]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=C.textures;for(let K=0,st=B.length;K<st;K++){const J=i.get(B[K]);J.__webglTexture&&(r.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(B[K])}i.remove(C)}let F=0;function H(){F=0}function z(){const C=F;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),F+=1,C}function j(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function tt(C,S){const B=i.get(C);if(C.isVideoTexture&&ot(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(B,C,S);return}}e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+S)}function Z(C,S){const B=i.get(C);if(C.version>0&&B.__version!==C.version){et(B,C,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+S)}function rt(C,S){const B=i.get(C);if(C.version>0&&B.__version!==C.version){et(B,C,S);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+S)}function Y(C,S){const B=i.get(C);if(C.version>0&&B.__version!==C.version){ut(B,C,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+S)}const mt={[dn]:r.REPEAT,[on]:r.CLAMP_TO_EDGE,[Ma]:r.MIRRORED_REPEAT},_t={[ui]:r.NEAREST,[Gh]:r.NEAREST_MIPMAP_NEAREST,[As]:r.NEAREST_MIPMAP_LINEAR,[We]:r.LINEAR,[Tr]:r.LINEAR_MIPMAP_NEAREST,[ln]:r.LINEAR_MIPMAP_LINEAR},xt={[Yh]:r.NEVER,[Jh]:r.ALWAYS,[qh]:r.LESS,[Mc]:r.LEQUAL,[$h]:r.EQUAL,[Zh]:r.GEQUAL,[Kh]:r.GREATER,[jh]:r.NOTEQUAL};function Pt(C,S){if(S.type===Ai&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===We||S.magFilter===Tr||S.magFilter===As||S.magFilter===ln||S.minFilter===We||S.minFilter===Tr||S.minFilter===As||S.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,mt[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,mt[S.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,mt[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,_t[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,_t[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ui||S.minFilter!==As&&S.minFilter!==ln||S.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Jt(C,S){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));const K=S.source;let st=u.get(K);st===void 0&&(st={},u.set(K,st));const J=j(S);if(J!==C.__cacheKey){st[J]===void 0&&(st[J]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),st[J].usedTimes++;const Mt=st[C.__cacheKey];Mt!==void 0&&(st[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&b(S)),C.__cacheKey=J,C.__webglTexture=st[J].texture}return B}function et(C,S,B){let K=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=r.TEXTURE_3D);const st=Jt(C,S),J=S.source;e.bindTexture(K,C.__webglTexture,r.TEXTURE0+B);const Mt=i.get(J);if(J.version!==Mt.__version||st===!0){e.activeTexture(r.TEXTURE0+B);const gt=se.getPrimaries(se.workingColorSpace),wt=S.colorSpace===Ti?null:se.getPrimaries(S.colorSpace),qt=S.colorSpace===Ti||gt===wt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let lt=v(S.image,!1,n.maxTextureSize);lt=Lt(S,lt);const Et=s.convert(S.format,S.colorSpace),zt=s.convert(S.type);let Ht=x(S.internalFormat,Et,zt,S.colorSpace,S.isVideoTexture);Pt(K,S);let Rt;const ee=S.mipmaps,jt=S.isVideoTexture!==!0,pe=Mt.__version===void 0||st===!0,U=J.dataReady,St=L(S,lt);if(S.isDepthTexture)Ht=_(S.format===Vn,S.type),pe&&(jt?e.texStorage2D(r.TEXTURE_2D,1,Ht,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,Ht,lt.width,lt.height,0,Et,zt,null));else if(S.isDataTexture)if(ee.length>0){jt&&pe&&e.texStorage2D(r.TEXTURE_2D,St,Ht,ee[0].width,ee[0].height);for(let Q=0,at=ee.length;Q<at;Q++)Rt=ee[Q],jt?U&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,Rt.width,Rt.height,Et,zt,Rt.data):e.texImage2D(r.TEXTURE_2D,Q,Ht,Rt.width,Rt.height,0,Et,zt,Rt.data);S.generateMipmaps=!1}else jt?(pe&&e.texStorage2D(r.TEXTURE_2D,St,Ht,lt.width,lt.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,lt.width,lt.height,Et,zt,lt.data)):e.texImage2D(r.TEXTURE_2D,0,Ht,lt.width,lt.height,0,Et,zt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){jt&&pe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Ht,ee[0].width,ee[0].height,lt.depth);for(let Q=0,at=ee.length;Q<at;Q++)if(Rt=ee[Q],S.format!==hi)if(Et!==null)if(jt){if(U)if(S.layerUpdates.size>0){const At=xl(Rt.width,Rt.height,S.format,S.type);for(const Tt of S.layerUpdates){const $t=Rt.data.subarray(Tt*At/Rt.data.BYTES_PER_ELEMENT,(Tt+1)*At/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,Tt,Rt.width,Rt.height,1,Et,$t)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,Rt.width,Rt.height,lt.depth,Et,Rt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,Ht,Rt.width,Rt.height,lt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,Rt.width,Rt.height,lt.depth,Et,zt,Rt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Q,Ht,Rt.width,Rt.height,lt.depth,0,Et,zt,Rt.data)}else{jt&&pe&&e.texStorage2D(r.TEXTURE_2D,St,Ht,ee[0].width,ee[0].height);for(let Q=0,at=ee.length;Q<at;Q++)Rt=ee[Q],S.format!==hi?Et!==null?jt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,Rt.width,Rt.height,Et,Rt.data):e.compressedTexImage2D(r.TEXTURE_2D,Q,Ht,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?U&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,Rt.width,Rt.height,Et,zt,Rt.data):e.texImage2D(r.TEXTURE_2D,Q,Ht,Rt.width,Rt.height,0,Et,zt,Rt.data)}else if(S.isDataArrayTexture)if(jt){if(pe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,St,Ht,lt.width,lt.height,lt.depth),U)if(S.layerUpdates.size>0){const Q=xl(lt.width,lt.height,S.format,S.type);for(const at of S.layerUpdates){const At=lt.data.subarray(at*Q/lt.data.BYTES_PER_ELEMENT,(at+1)*Q/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,at,lt.width,lt.height,1,Et,zt,At)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Et,zt,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ht,lt.width,lt.height,lt.depth,0,Et,zt,lt.data);else if(S.isData3DTexture)jt?(pe&&e.texStorage3D(r.TEXTURE_3D,St,Ht,lt.width,lt.height,lt.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Et,zt,lt.data)):e.texImage3D(r.TEXTURE_3D,0,Ht,lt.width,lt.height,lt.depth,0,Et,zt,lt.data);else if(S.isFramebufferTexture){if(pe)if(jt)e.texStorage2D(r.TEXTURE_2D,St,Ht,lt.width,lt.height);else{let Q=lt.width,at=lt.height;for(let At=0;At<St;At++)e.texImage2D(r.TEXTURE_2D,At,Ht,Q,at,0,Et,zt,null),Q>>=1,at>>=1}}else if(ee.length>0){if(jt&&pe){const Q=dt(ee[0]);e.texStorage2D(r.TEXTURE_2D,St,Ht,Q.width,Q.height)}for(let Q=0,at=ee.length;Q<at;Q++)Rt=ee[Q],jt?U&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,Et,zt,Rt):e.texImage2D(r.TEXTURE_2D,Q,Ht,Et,zt,Rt);S.generateMipmaps=!1}else if(jt){if(pe){const Q=dt(lt);e.texStorage2D(r.TEXTURE_2D,St,Ht,Q.width,Q.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Et,zt,lt)}else e.texImage2D(r.TEXTURE_2D,0,Ht,Et,zt,lt);g(S)&&p(K),Mt.__version=J.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ut(C,S,B){if(S.image.length!==6)return;const K=Jt(C,S),st=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+B);const J=i.get(st);if(st.version!==J.__version||K===!0){e.activeTexture(r.TEXTURE0+B);const Mt=se.getPrimaries(se.workingColorSpace),gt=S.colorSpace===Ti?null:se.getPrimaries(S.colorSpace),wt=S.colorSpace===Ti||Mt===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const qt=S.isCompressedTexture||S.image[0].isCompressedTexture,lt=S.image[0]&&S.image[0].isDataTexture,Et=[];for(let at=0;at<6;at++)!qt&&!lt?Et[at]=v(S.image[at],!0,n.maxCubemapSize):Et[at]=lt?S.image[at].image:S.image[at],Et[at]=Lt(S,Et[at]);const zt=Et[0],Ht=s.convert(S.format,S.colorSpace),Rt=s.convert(S.type),ee=x(S.internalFormat,Ht,Rt,S.colorSpace),jt=S.isVideoTexture!==!0,pe=J.__version===void 0||K===!0,U=st.dataReady;let St=L(S,zt);Pt(r.TEXTURE_CUBE_MAP,S);let Q;if(qt){jt&&pe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,St,ee,zt.width,zt.height);for(let at=0;at<6;at++){Q=Et[at].mipmaps;for(let At=0;At<Q.length;At++){const Tt=Q[At];S.format!==hi?Ht!==null?jt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,At,0,0,Tt.width,Tt.height,Ht,Tt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,At,ee,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,At,0,0,Tt.width,Tt.height,Ht,Rt,Tt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,At,ee,Tt.width,Tt.height,0,Ht,Rt,Tt.data)}}}else{if(Q=S.mipmaps,jt&&pe){Q.length>0&&St++;const at=dt(Et[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,St,ee,at.width,at.height)}for(let at=0;at<6;at++)if(lt){jt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Et[at].width,Et[at].height,Ht,Rt,Et[at].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ee,Et[at].width,Et[at].height,0,Ht,Rt,Et[at].data);for(let At=0;At<Q.length;At++){const $t=Q[At].image[at].image;jt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,At+1,0,0,$t.width,$t.height,Ht,Rt,$t.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,At+1,ee,$t.width,$t.height,0,Ht,Rt,$t.data)}}else{jt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Ht,Rt,Et[at]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ee,Ht,Rt,Et[at]);for(let At=0;At<Q.length;At++){const Tt=Q[At];jt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,At+1,0,0,Ht,Rt,Tt.image[at]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,At+1,ee,Ht,Rt,Tt.image[at])}}}g(S)&&p(r.TEXTURE_CUBE_MAP),J.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ct(C,S,B,K,st,J){const Mt=s.convert(B.format,B.colorSpace),gt=s.convert(B.type),wt=x(B.internalFormat,Mt,gt,B.colorSpace),qt=i.get(S),lt=i.get(B);if(lt.__renderTarget=S,!qt.__hasExternalTextures){const Et=Math.max(1,S.width>>J),zt=Math.max(1,S.height>>J);st===r.TEXTURE_3D||st===r.TEXTURE_2D_ARRAY?e.texImage3D(st,J,wt,Et,zt,S.depth,0,Mt,gt,null):e.texImage2D(st,J,wt,Et,zt,0,Mt,gt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),pt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,st,lt.__webglTexture,0,nt(S)):(st===r.TEXTURE_2D||st>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,st,lt.__webglTexture,J),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ft(C,S,B){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){const K=S.depthTexture,st=K&&K.isDepthTexture?K.type:null,J=_(S.stencilBuffer,st),Mt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=nt(S);pt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,gt,J,S.width,S.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,gt,J,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,J,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,C)}else{const K=S.textures;for(let st=0;st<K.length;st++){const J=K[st],Mt=s.convert(J.format,J.colorSpace),gt=s.convert(J.type),wt=x(J.internalFormat,Mt,gt,J.colorSpace),qt=nt(S);B&&pt(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,wt,S.width,S.height):pt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qt,wt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,wt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function it(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),tt(S.depthTexture,0);const st=K.__webglTexture,J=nt(S);if(S.depthTexture.format===Bn)pt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0);else if(S.depthTexture.format===Vn)pt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function q(C){const S=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",st)};K.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=K}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");it(S.__webglFramebuffer,C)}else if(B){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=r.createRenderbuffer(),ft(S.__webglDepthbuffer[K],C,!1);else{const st=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,J)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ft(S.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,st),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,st)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function W(C,S,B){const K=i.get(C);S!==void 0&&Ct(K.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&q(C)}function vt(C){const S=C.texture,B=i.get(C),K=i.get(S);C.addEventListener("dispose",A);const st=C.textures,J=C.isWebGLCubeRenderTarget===!0,Mt=st.length>1;if(Mt||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=S.version,a.memory.textures++),J){B.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[gt]=[];for(let wt=0;wt<S.mipmaps.length;wt++)B.__webglFramebuffer[gt][wt]=r.createFramebuffer()}else B.__webglFramebuffer[gt]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let gt=0;gt<S.mipmaps.length;gt++)B.__webglFramebuffer[gt]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(Mt)for(let gt=0,wt=st.length;gt<wt;gt++){const qt=i.get(st[gt]);qt.__webglTexture===void 0&&(qt.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&pt(C)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let gt=0;gt<st.length;gt++){const wt=st[gt];B.__webglColorRenderbuffer[gt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[gt]);const qt=s.convert(wt.format,wt.colorSpace),lt=s.convert(wt.type),Et=x(wt.internalFormat,qt,lt,wt.colorSpace,C.isXRRenderTarget===!0),zt=nt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,zt,Et,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,B.__webglColorRenderbuffer[gt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),ft(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Pt(r.TEXTURE_CUBE_MAP,S);for(let gt=0;gt<6;gt++)if(S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)Ct(B.__webglFramebuffer[gt][wt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt);else Ct(B.__webglFramebuffer[gt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let gt=0,wt=st.length;gt<wt;gt++){const qt=st[gt],lt=i.get(qt);e.bindTexture(r.TEXTURE_2D,lt.__webglTexture),Pt(r.TEXTURE_2D,qt),Ct(B.__webglFramebuffer,C,qt,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,0),g(qt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let gt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(gt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(gt,K.__webglTexture),Pt(gt,S),S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)Ct(B.__webglFramebuffer[wt],C,S,r.COLOR_ATTACHMENT0,gt,wt);else Ct(B.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,gt,0);g(S)&&p(gt),e.unbindTexture()}C.depthBuffer&&q(C)}function V(C){const S=C.textures;for(let B=0,K=S.length;B<K;B++){const st=S[B];if(g(st)){const J=y(C),Mt=i.get(st).__webglTexture;e.bindTexture(J,Mt),p(J),e.unbindTexture()}}}const $=[],E=[];function ct(C){if(C.samples>0){if(pt(C)===!1){const S=C.textures,B=C.width,K=C.height;let st=r.COLOR_BUFFER_BIT;const J=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=i.get(C),gt=S.length>1;if(gt)for(let wt=0;wt<S.length;wt++)e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let wt=0;wt<S.length;wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=r.STENCIL_BUFFER_BIT)),gt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);const qt=i.get(S[wt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qt,0)}r.blitFramebuffer(0,0,B,K,0,0,B,K,st,r.NEAREST),l===!0&&($.length=0,E.length=0,$.push(r.COLOR_ATTACHMENT0+wt),C.depthBuffer&&C.resolveDepthBuffer===!1&&($.push(J),E.push(J),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,E)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),gt)for(let wt=0;wt<S.length;wt++){e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);const qt=i.get(S[wt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+wt,r.TEXTURE_2D,qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function nt(C){return Math.min(n.maxSamples,C.samples)}function pt(C){const S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ot(C){const S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Lt(C,S){const B=C.colorSpace,K=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Wn&&B!==Ti&&(se.getTransfer(B)===ce?(K!==hi||st!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function dt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=tt,this.setTexture2DArray=Z,this.setTexture3D=rt,this.setTextureCube=Y,this.rebindTextures=W,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=pt}function J0(r,t){function e(i,n=Ti){let s;const a=se.getTransfer(n);if(i===Fi)return r.UNSIGNED_BYTE;if(i===ro)return r.UNSIGNED_SHORT_4_4_4_4;if(i===ao)return r.UNSIGNED_SHORT_5_5_5_1;if(i===uc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===hc)return r.BYTE;if(i===dc)return r.SHORT;if(i===ms)return r.UNSIGNED_SHORT;if(i===so)return r.INT;if(i===un)return r.UNSIGNED_INT;if(i===Ai)return r.FLOAT;if(i===Pi)return r.HALF_FLOAT;if(i===fc)return r.ALPHA;if(i===pc)return r.RGB;if(i===hi)return r.RGBA;if(i===mc)return r.LUMINANCE;if(i===gc)return r.LUMINANCE_ALPHA;if(i===Bn)return r.DEPTH_COMPONENT;if(i===Vn)return r.DEPTH_STENCIL;if(i===vc)return r.RED;if(i===oo)return r.RED_INTEGER;if(i===_c)return r.RG;if(i===lo)return r.RG_INTEGER;if(i===co)return r.RGBA_INTEGER;if(i===sr||i===rr||i===ar||i===or)if(a===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ar)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ar)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===or)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sa||i===ba||i===wa||i===Ea)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ea)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ta||i===Aa||i===Ca)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ta||i===Aa)return a===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ca)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ra||i===Pa||i===La||i===Ia||i===Da||i===Fa||i===Ua||i===Na||i===Oa||i===Ba||i===ka||i===za||i===Ha||i===Ga)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ra)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pa)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===La)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ia)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Da)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fa)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ua)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Na)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oa)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ba)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ka)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===za)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ha)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ga)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lr||i===Va||i===Wa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===lr)return a===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Va)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xc||i===Xa||i===Ya||i===qa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===lr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Xa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gn?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}const Q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tg=`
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

}`;class eg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Fe,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ae({vertexShader:Q0,fragmentShader:tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new D(new ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ig extends qn{constructor(t,e){super();const i=this;let n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const v=new eg,g=e.getContextAttributes();let p=null,y=null;const x=[],_=[],L=new k;let T=null;const A=new Ve;A.viewport=new ue;const I=new Ve;I.viewport=new ue;const b=[A,I],M=new yu;let F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ut=x[et];return ut===void 0&&(ut=new $r,x[et]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(et){let ut=x[et];return ut===void 0&&(ut=new $r,x[et]=ut),ut.getGripSpace()},this.getHand=function(et){let ut=x[et];return ut===void 0&&(ut=new $r,x[et]=ut),ut.getHandSpace()};function z(et){const ut=_.indexOf(et.inputSource);if(ut===-1)return;const Ct=x[ut];Ct!==void 0&&(Ct.update(et.inputSource,et.frame,c||a),Ct.dispatchEvent({type:et.type,data:et.inputSource}))}function j(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",j),n.removeEventListener("inputsourceschange",tt);for(let et=0;et<x.length;et++){const ut=_[et];ut!==null&&(_[et]=null,x[et].disconnect(ut))}F=null,H=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,y=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(et){if(n=et,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",j),n.addEventListener("inputsourceschange",tt),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,ft=null,it=null;g.depth&&(it=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=g.stencil?Vn:Bn,ft=g.stencil?Gn:un);const q={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(q),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new fi(u.textureWidth,u.textureHeight,{format:hi,type:Fi,depthTexture:new Ic(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Ct={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,Ct),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new fi(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Jt.setContext(n),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function tt(et){for(let ut=0;ut<et.removed.length;ut++){const Ct=et.removed[ut],ft=_.indexOf(Ct);ft>=0&&(_[ft]=null,x[ft].disconnect(Ct))}for(let ut=0;ut<et.added.length;ut++){const Ct=et.added[ut];let ft=_.indexOf(Ct);if(ft===-1){for(let q=0;q<x.length;q++)if(q>=_.length){_.push(Ct),ft=q;break}else if(_[q]===null){_[q]=Ct,ft=q;break}if(ft===-1)break}const it=x[ft];it&&it.connect(Ct)}}const Z=new R,rt=new R;function Y(et,ut,Ct){Z.setFromMatrixPosition(ut.matrixWorld),rt.setFromMatrixPosition(Ct.matrixWorld);const ft=Z.distanceTo(rt),it=ut.projectionMatrix.elements,q=Ct.projectionMatrix.elements,W=it[14]/(it[10]-1),vt=it[14]/(it[10]+1),V=(it[9]+1)/it[5],$=(it[9]-1)/it[5],E=(it[8]-1)/it[0],ct=(q[8]+1)/q[0],nt=W*E,pt=W*ct,ot=ft/(-E+ct),Lt=ot*-E;if(ut.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Lt),et.translateZ(ot),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),it[10]===-1)et.projectionMatrix.copy(ut.projectionMatrix),et.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const dt=W+ot,C=vt+ot,S=nt-Lt,B=pt+(ft-Lt),K=V*vt/C*dt,st=$*vt/C*dt;et.projectionMatrix.makePerspective(S,B,K,st,dt,C),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function mt(et,ut){ut===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ut.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(n===null)return;let ut=et.near,Ct=et.far;v.texture!==null&&(v.depthNear>0&&(ut=v.depthNear),v.depthFar>0&&(Ct=v.depthFar)),M.near=I.near=A.near=ut,M.far=I.far=A.far=Ct,(F!==M.near||H!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),F=M.near,H=M.far),A.layers.mask=et.layers.mask|2,I.layers.mask=et.layers.mask|4,M.layers.mask=A.layers.mask|I.layers.mask;const ft=et.parent,it=M.cameras;mt(M,ft);for(let q=0;q<it.length;q++)mt(it[q],ft);it.length===2?Y(M,A,I):M.projectionMatrix.copy(A.projectionMatrix),_t(et,M,ft)};function _t(et,ut,Ct){Ct===null?et.matrix.copy(ut.matrixWorld):(et.matrix.copy(Ct.matrixWorld),et.matrix.invert(),et.matrix.multiply(ut.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ut.projectionMatrix),et.projectionMatrixInverse.copy(ut.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ur*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(et){l=et,u!==null&&(u.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let xt=null;function Pt(et,ut){if(h=ut.getViewerPose(c||a),m=ut,h!==null){const Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ft=!1;Ct.length!==M.cameras.length&&(M.cameras.length=0,ft=!0);for(let W=0;W<Ct.length;W++){const vt=Ct[W];let V=null;if(f!==null)V=f.getViewport(vt);else{const E=d.getViewSubImage(u,vt);V=E.viewport,W===0&&(t.setRenderTargetTextures(y,E.colorTexture,u.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(y))}let $=b[W];$===void 0&&($=new Ve,$.layers.enable(W),$.viewport=new ue,b[W]=$),$.matrix.fromArray(vt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(vt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(V.x,V.y,V.width,V.height),W===0&&(M.matrix.copy($.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ft===!0&&M.cameras.push($)}const it=n.enabledFeatures;if(it&&it.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&d){const W=d.getDepthInformation(Ct[0]);W&&W.isValid&&W.texture&&v.init(t,W,n.renderState)}}for(let Ct=0;Ct<x.length;Ct++){const ft=_[Ct],it=x[Ct];ft!==null&&it!==void 0&&it.update(ft,ut,c||a)}xt&&xt(et,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),m=null}const Jt=new Wc;Jt.setAnimationLoop(Pt),this.setAnimationLoop=function(et){xt=et},this.dispose=function(){}}}const Qi=new gi,ng=new fe;function sg(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ac(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Be&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Be&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,Qi.copy(_),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),g.envMapRotation.value.setFromMatrix4(ng.makeRotationFromEuler(Qi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function rg(r,t,e,i){let n={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;i.uniformBlockBinding(y,_)}function c(y,x){let _=n[y.id];_===void 0&&(m(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",g));const L=x.program;i.updateUBOMapping(y,L);const T=t.render.frame;s[y.id]!==T&&(u(y),s[y.id]=T)}function h(y){const x=d();y.__bindingPointIndex=x;const _=r.createBuffer(),L=y.__size,T=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,L,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,_),_}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=n[y.id],_=y.uniforms,L=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let T=0,A=_.length;T<A;T++){const I=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,M=I.length;b<M;b++){const F=I[b];if(f(F,T,b,L)===!0){const H=F.__offset,z=Array.isArray(F.value)?F.value:[F.value];let j=0;for(let tt=0;tt<z.length;tt++){const Z=z[tt],rt=v(Z);typeof Z=="number"||typeof Z=="boolean"?(F.__data[0]=Z,r.bufferSubData(r.UNIFORM_BUFFER,H+j,F.__data)):Z.isMatrix3?(F.__data[0]=Z.elements[0],F.__data[1]=Z.elements[1],F.__data[2]=Z.elements[2],F.__data[3]=0,F.__data[4]=Z.elements[3],F.__data[5]=Z.elements[4],F.__data[6]=Z.elements[5],F.__data[7]=0,F.__data[8]=Z.elements[6],F.__data[9]=Z.elements[7],F.__data[10]=Z.elements[8],F.__data[11]=0):(Z.toArray(F.__data,j),j+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,H,F.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,x,_,L){const T=y.value,A=x+"_"+_;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{const I=L[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return L[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function m(y){const x=y.uniforms;let _=0;const L=16;for(let A=0,I=x.length;A<I;A++){const b=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,F=b.length;M<F;M++){const H=b[M],z=Array.isArray(H.value)?H.value:[H.value];for(let j=0,tt=z.length;j<tt;j++){const Z=z[j],rt=v(Z),Y=_%L,mt=Y%rt.boundary,_t=Y+mt;_+=mt,_t!==0&&L-_t<rt.storage&&(_+=L-_t),H.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=rt.storage}}}const T=_%L;return T>0&&(_+=L-T),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(n[x.id]),delete n[x.id],delete s[x.id]}function p(){for(const y in n)r.deleteBuffer(n[y]);a=[],n={},s={}}return{bind:l,update:c,dispose:p}}class ag{constructor(t={}){const{canvas:e=td(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=Gi,this.toneMappingExposure=1;const _=this;let L=!1,T=0,A=0,I=null,b=-1,M=null;const F=new ue,H=new ue;let z=null;const j=new Ft(0);let tt=0,Z=e.width,rt=e.height,Y=1,mt=null,_t=null;const xt=new ue(0,0,Z,rt),Pt=new ue(0,0,Z,rt);let Jt=!1;const et=new mo;let ut=!1,Ct=!1;this.transmissionResolutionScale=1;const ft=new fe,it=new fe,q=new R,W=new ue,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let V=!1;function $(){return I===null?Y:1}let E=i;function ct(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${io}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),E===null){const N="webgl2";if(E=ct(N,w),E===null)throw ct(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let nt,pt,ot,Lt,dt,C,S,B,K,st,J,Mt,gt,wt,qt,lt,Et,zt,Ht,Rt,ee,jt,pe,U;function St(){nt=new gm(E),nt.init(),jt=new J0(E,nt),pt=new cm(E,nt,t,jt),ot=new j0(E,nt),pt.reverseDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),Lt=new xm(E),dt=new O0,C=new Z0(E,nt,ot,dt,pt,jt,Lt),S=new dm(_),B=new mm(_),K=new wu(E),pe=new om(E,K),st=new vm(E,K,Lt,pe),J=new Mm(E,st,K,Lt),Ht=new ym(E,pt,C),lt=new hm(dt),Mt=new N0(_,S,B,nt,pt,pe,lt),gt=new sg(_,dt),wt=new k0,qt=new X0(nt),zt=new am(_,S,B,ot,J,f,l),Et=new $0(_,J,pt),U=new rg(E,Lt,pt,ot),Rt=new lm(E,nt,Lt),ee=new _m(E,nt,Lt),Lt.programs=Mt.programs,_.capabilities=pt,_.extensions=nt,_.properties=dt,_.renderLists=wt,_.shadowMap=Et,_.state=ot,_.info=Lt}St();const Q=new ig(_,E);this.xr=Q,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const w=nt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=nt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(Z,rt,!1))},this.getSize=function(w){return w.set(Z,rt)},this.setSize=function(w,N,G=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=w,rt=N,e.width=Math.floor(w*Y),e.height=Math.floor(N*Y),G===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Z*Y,rt*Y).floor()},this.setDrawingBufferSize=function(w,N,G){Z=w,rt=N,Y=G,e.width=Math.floor(w*G),e.height=Math.floor(N*G),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,N,G,X){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,N,G,X),ot.viewport(F.copy(xt).multiplyScalar(Y).round())},this.getScissor=function(w){return w.copy(Pt)},this.setScissor=function(w,N,G,X){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,N,G,X),ot.scissor(H.copy(Pt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(w){ot.setScissorTest(Jt=w)},this.setOpaqueSort=function(w){mt=w},this.setTransparentSort=function(w){_t=w},this.getClearColor=function(w){return w.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,G=!0){let X=0;if(w){let O=!1;if(I!==null){const ht=I.texture.format;O=ht===co||ht===lo||ht===oo}if(O){const ht=I.texture.type,bt=ht===Fi||ht===un||ht===ms||ht===Gn||ht===ro||ht===ao,It=zt.getClearColor(),Dt=zt.getClearAlpha(),Wt=It.r,Xt=It.g,Nt=It.b;bt?(m[0]=Wt,m[1]=Xt,m[2]=Nt,m[3]=Dt,E.clearBufferuiv(E.COLOR,0,m)):(v[0]=Wt,v[1]=Xt,v[2]=Nt,v[3]=Dt,E.clearBufferiv(E.COLOR,0,v))}else X|=E.COLOR_BUFFER_BIT}N&&(X|=E.DEPTH_BUFFER_BIT),G&&(X|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),zt.dispose(),wt.dispose(),qt.dispose(),dt.dispose(),S.dispose(),B.dispose(),J.dispose(),pe.dispose(),U.dispose(),Mt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Eo),Q.removeEventListener("sessionend",To),Yi.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const w=Lt.autoReset,N=Et.enabled,G=Et.autoUpdate,X=Et.needsUpdate,O=Et.type;St(),Lt.autoReset=w,Et.enabled=N,Et.autoUpdate=G,Et.needsUpdate=X,Et.type=O}function Tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $t(w){const N=w.target;N.removeEventListener("dispose",$t),Me(N)}function Me(w){Ue(w),dt.remove(w)}function Ue(w){const N=dt.get(w).programs;N!==void 0&&(N.forEach(function(G){Mt.releaseProgram(G)}),w.isShaderMaterial&&Mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,G,X,O,ht){N===null&&(N=vt);const bt=O.isMesh&&O.matrixWorld.determinant()<0,It=ih(w,N,G,X,O);ot.setMaterial(X,bt);let Dt=G.index,Wt=1;if(X.wireframe===!0){if(Dt=st.getWireframeAttribute(G),Dt===void 0)return;Wt=2}const Xt=G.drawRange,Nt=G.attributes.position;let ne=Xt.start*Wt,ae=(Xt.start+Xt.count)*Wt;ht!==null&&(ne=Math.max(ne,ht.start*Wt),ae=Math.min(ae,(ht.start+ht.count)*Wt)),Dt!==null?(ne=Math.max(ne,0),ae=Math.min(ae,Dt.count)):Nt!=null&&(ne=Math.max(ne,0),ae=Math.min(ae,Nt.count));const Ee=ae-ne;if(Ee<0||Ee===1/0)return;pe.setup(O,X,It,G,Dt);let Se,re=Rt;if(Dt!==null&&(Se=K.get(Dt),re=ee,re.setIndex(Se)),O.isMesh)X.wireframe===!0?(ot.setLineWidth(X.wireframeLinewidth*$()),re.setMode(E.LINES)):re.setMode(E.TRIANGLES);else if(O.isLine){let kt=X.linewidth;kt===void 0&&(kt=1),ot.setLineWidth(kt*$()),O.isLineSegments?re.setMode(E.LINES):O.isLineLoop?re.setMode(E.LINE_LOOP):re.setMode(E.LINE_STRIP)}else O.isPoints?re.setMode(E.POINTS):O.isSprite&&re.setMode(E.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)en("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const kt=O._multiDrawStarts,De=O._multiDrawCounts,oe=O._multiDrawCount,ri=Dt?K.get(Dt).bytesPerElement:1,mn=dt.get(X).currentProgram.getUniforms();for(let Ye=0;Ye<oe;Ye++)mn.setValue(E,"_gl_DrawID",Ye),re.render(kt[Ye]/ri,De[Ye])}else if(O.isInstancedMesh)re.renderInstances(ne,Ee,O.count);else if(G.isInstancedBufferGeometry){const kt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,De=Math.min(G.instanceCount,kt);re.renderInstances(ne,Ee,De)}else re.render(ne,Ee)};function le(w,N,G){w.transparent===!0&&w.side===_e&&w.forceSinglePass===!1?(w.side=Be,w.needsUpdate=!0,Es(w,N,G),w.side=Wi,w.needsUpdate=!0,Es(w,N,G),w.side=_e):Es(w,N,G)}this.compile=function(w,N,G=null){G===null&&(G=w),p=qt.get(G),p.init(N),x.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),w!==G&&w.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const X=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ht=O.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){const It=ht[bt];le(It,G,O),X.add(It)}else le(ht,G,O),X.add(ht)}),p=x.pop(),X},this.compileAsync=function(w,N,G=null){const X=this.compile(w,N,G);return new Promise(O=>{function ht(){if(X.forEach(function(bt){dt.get(bt).currentProgram.isReady()&&X.delete(bt)}),X.size===0){O(w);return}setTimeout(ht,10)}nt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let si=null;function xi(w){si&&si(w)}function Eo(){Yi.stop()}function To(){Yi.start()}const Yi=new Wc;Yi.setAnimationLoop(xi),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(w){si=w,Q.setAnimationLoop(w),w===null?Yi.stop():Yi.start()},Q.addEventListener("sessionstart",Eo),Q.addEventListener("sessionend",To),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(N),N=Q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,I),p=qt.get(w,x.length),p.init(N),x.push(p),it.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),et.setFromProjectionMatrix(it),Ct=this.localClippingEnabled,ut=lt.init(this.clippingPlanes,Ct),g=wt.get(w,y.length),g.init(),y.push(g),Q.enabled===!0&&Q.isPresenting===!0){const ht=_.xr.getDepthSensingMesh();ht!==null&&wr(ht,N,-1/0,_.sortObjects)}wr(w,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(mt,_t),V=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,V&&zt.addToRenderList(g,w),this.info.render.frame++,ut===!0&&lt.beginShadows();const G=p.state.shadowsArray;Et.render(G,w,N),ut===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,O=g.transmissive;if(p.setupLights(),N.isArrayCamera){const ht=N.cameras;if(O.length>0)for(let bt=0,It=ht.length;bt<It;bt++){const Dt=ht[bt];Co(X,O,w,Dt)}V&&zt.render(w);for(let bt=0,It=ht.length;bt<It;bt++){const Dt=ht[bt];Ao(g,w,Dt,Dt.viewport)}}else O.length>0&&Co(X,O,w,N),V&&zt.render(w),Ao(g,w,N);I!==null&&A===0&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(_,w,N),pe.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],ut===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function wr(w,N,G,X){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||et.intersectsSprite(w)){X&&W.setFromMatrixPosition(w.matrixWorld).applyMatrix4(it);const bt=J.update(w),It=w.material;It.visible&&g.push(w,bt,It,G,W.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||et.intersectsObject(w))){const bt=J.update(w),It=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),W.copy(w.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),W.copy(bt.boundingSphere.center)),W.applyMatrix4(w.matrixWorld).applyMatrix4(it)),Array.isArray(It)){const Dt=bt.groups;for(let Wt=0,Xt=Dt.length;Wt<Xt;Wt++){const Nt=Dt[Wt],ne=It[Nt.materialIndex];ne&&ne.visible&&g.push(w,bt,ne,G,W.z,Nt)}}else It.visible&&g.push(w,bt,It,G,W.z,null)}}const ht=w.children;for(let bt=0,It=ht.length;bt<It;bt++)wr(ht[bt],N,G,X)}function Ao(w,N,G,X){const O=w.opaque,ht=w.transmissive,bt=w.transparent;p.setupLightsView(G),ut===!0&&lt.setGlobalState(_.clippingPlanes,G),X&&ot.viewport(F.copy(X)),O.length>0&&ws(O,N,G),ht.length>0&&ws(ht,N,G),bt.length>0&&ws(bt,N,G),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Co(w,N,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new fi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Pi:Fi,minFilter:ln,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const ht=p.state.transmissionRenderTarget[X.id],bt=X.viewport||F;ht.setSize(bt.z*_.transmissionResolutionScale,bt.w*_.transmissionResolutionScale);const It=_.getRenderTarget();_.setRenderTarget(ht),_.getClearColor(j),tt=_.getClearAlpha(),tt<1&&_.setClearColor(16777215,.5),_.clear(),V&&zt.render(G);const Dt=_.toneMapping;_.toneMapping=Gi;const Wt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ut===!0&&lt.setGlobalState(_.clippingPlanes,X),ws(w,G,X),C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Nt=0,ne=N.length;Nt<ne;Nt++){const ae=N[Nt],Ee=ae.object,Se=ae.geometry,re=ae.material,kt=ae.group;if(re.side===_e&&Ee.layers.test(X.layers)){const De=re.side;re.side=Be,re.needsUpdate=!0,Ro(Ee,G,X,Se,re,kt),re.side=De,re.needsUpdate=!0,Xt=!0}}Xt===!0&&(C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht))}_.setRenderTarget(It),_.setClearColor(j,tt),Wt!==void 0&&(X.viewport=Wt),_.toneMapping=Dt}function ws(w,N,G){const X=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ht=w.length;O<ht;O++){const bt=w[O],It=bt.object,Dt=bt.geometry,Wt=X===null?bt.material:X,Xt=bt.group;It.layers.test(G.layers)&&Ro(It,N,G,Dt,Wt,Xt)}}function Ro(w,N,G,X,O,ht){w.onBeforeRender(_,N,G,X,O,ht),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(_,N,G,X,w,ht),O.transparent===!0&&O.side===_e&&O.forceSinglePass===!1?(O.side=Be,O.needsUpdate=!0,_.renderBufferDirect(G,N,X,O,w,ht),O.side=Wi,O.needsUpdate=!0,_.renderBufferDirect(G,N,X,O,w,ht),O.side=_e):_.renderBufferDirect(G,N,X,O,w,ht),w.onAfterRender(_,N,G,X,O,ht)}function Es(w,N,G){N.isScene!==!0&&(N=vt);const X=dt.get(w),O=p.state.lights,ht=p.state.shadowsArray,bt=O.state.version,It=Mt.getParameters(w,O.state,ht,N,G),Dt=Mt.getProgramCacheKey(It);let Wt=X.programs;X.environment=w.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(w.isMeshStandardMaterial?B:S).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",$t),Wt=new Map,X.programs=Wt);let Xt=Wt.get(Dt);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===bt)return Lo(w,It),Xt}else It.uniforms=Mt.getUniforms(w),w.onBeforeCompile(It,_),Xt=Mt.acquireProgram(It,Dt),Wt.set(Dt,Xt),X.uniforms=It.uniforms;const Nt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=lt.uniform),Lo(w,It),X.needsLights=sh(w),X.lightsStateVersion=bt,X.needsLights&&(Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Xt,X.uniformsList=null,Xt}function Po(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=cr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Lo(w,N){const G=dt.get(w);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function ih(w,N,G,X,O){N.isScene!==!0&&(N=vt),C.resetTextureUnits();const ht=N.fog,bt=X.isMeshStandardMaterial?N.environment:null,It=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Wn,Dt=(X.isMeshStandardMaterial?B:S).get(X.envMap||bt),Wt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,ae=!!G.morphAttributes.color;let Ee=Gi;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ee=_.toneMapping);const Se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,re=Se!==void 0?Se.length:0,kt=dt.get(X),De=p.state.lights;if(ut===!0&&(Ct===!0||w!==M)){const ke=w===M&&X.id===b;lt.setState(X,w,ke)}let oe=!1;X.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==De.state.version||kt.outputColorSpace!==It||O.isBatchedMesh&&kt.batching===!1||!O.isBatchedMesh&&kt.batching===!0||O.isBatchedMesh&&kt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&kt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&kt.instancing===!1||!O.isInstancedMesh&&kt.instancing===!0||O.isSkinnedMesh&&kt.skinning===!1||!O.isSkinnedMesh&&kt.skinning===!0||O.isInstancedMesh&&kt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&kt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&kt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&kt.instancingMorph===!1&&O.morphTexture!==null||kt.envMap!==Dt||X.fog===!0&&kt.fog!==ht||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==lt.numPlanes||kt.numIntersection!==lt.numIntersection)||kt.vertexAlphas!==Wt||kt.vertexTangents!==Xt||kt.morphTargets!==Nt||kt.morphNormals!==ne||kt.morphColors!==ae||kt.toneMapping!==Ee||kt.morphTargetsCount!==re)&&(oe=!0):(oe=!0,kt.__version=X.version);let ri=kt.currentProgram;oe===!0&&(ri=Es(X,N,O));let mn=!1,Ye=!1,ts=!1;const ve=ri.getUniforms(),Je=kt.uniforms;if(ot.useProgram(ri.program)&&(mn=!0,Ye=!0,ts=!0),X.id!==b&&(b=X.id,Ye=!0),mn||M!==w){ot.buffers.depth.getReversed()?(ft.copy(w.projectionMatrix),id(ft),nd(ft),ve.setValue(E,"projectionMatrix",ft)):ve.setValue(E,"projectionMatrix",w.projectionMatrix),ve.setValue(E,"viewMatrix",w.matrixWorldInverse);const Ge=ve.map.cameraPosition;Ge!==void 0&&Ge.setValue(E,q.setFromMatrixPosition(w.matrixWorld)),pt.logarithmicDepthBuffer&&ve.setValue(E,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(E,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Ye=!0,ts=!0)}if(O.isSkinnedMesh){ve.setOptional(E,O,"bindMatrix"),ve.setOptional(E,O,"bindMatrixInverse");const ke=O.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ve.setValue(E,"boneTexture",ke.boneTexture,C))}O.isBatchedMesh&&(ve.setOptional(E,O,"batchingTexture"),ve.setValue(E,"batchingTexture",O._matricesTexture,C),ve.setOptional(E,O,"batchingIdTexture"),ve.setValue(E,"batchingIdTexture",O._indirectTexture,C),ve.setOptional(E,O,"batchingColorTexture"),O._colorsTexture!==null&&ve.setValue(E,"batchingColorTexture",O._colorsTexture,C));const Qe=G.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&Ht.update(O,G,ri),(Ye||kt.receiveShadow!==O.receiveShadow)&&(kt.receiveShadow=O.receiveShadow,ve.setValue(E,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Je.envMap.value=Dt,Je.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(Je.envMapIntensity.value=N.environmentIntensity),Ye&&(ve.setValue(E,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&nh(Je,ts),ht&&X.fog===!0&&gt.refreshFogUniforms(Je,ht),gt.refreshMaterialUniforms(Je,X,Y,rt,p.state.transmissionRenderTarget[w.id]),cr.upload(E,Po(kt),Je,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(cr.upload(E,Po(kt),Je,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(E,"center",O.center),ve.setValue(E,"modelViewMatrix",O.modelViewMatrix),ve.setValue(E,"normalMatrix",O.normalMatrix),ve.setValue(E,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const ke=X.uniformsGroups;for(let Ge=0,Er=ke.length;Ge<Er;Ge++){const qi=ke[Ge];U.update(qi,ri),U.bind(qi,ri)}}return ri}function nh(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function sh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,N,G){dt.get(w.texture).__webglTexture=N,dt.get(w.depthTexture).__webglTexture=G;const X=dt.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const G=dt.get(w);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};const rh=E.createFramebuffer();this.setRenderTarget=function(w,N=0,G=0){I=w,T=N,A=G;let X=!0,O=null,ht=!1,bt=!1;if(w){const Dt=dt.get(w);if(Dt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(E.FRAMEBUFFER,null),X=!1;else if(Dt.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Dt.__hasExternalTextures)C.rebindTextures(w,dt.get(w.texture).__webglTexture,dt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Nt=w.depthTexture;if(Dt.__boundDepthTexture!==Nt){if(Nt!==null&&dt.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const Wt=w.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(bt=!0);const Xt=dt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[N])?O=Xt[N][G]:O=Xt[N],ht=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?O=dt.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?O=Xt[G]:O=Xt,F.copy(w.viewport),H.copy(w.scissor),z=w.scissorTest}else F.copy(xt).multiplyScalar(Y).floor(),H.copy(Pt).multiplyScalar(Y).floor(),z=Jt;if(G!==0&&(O=rh),ot.bindFramebuffer(E.FRAMEBUFFER,O)&&X&&ot.drawBuffers(w,O),ot.viewport(F),ot.scissor(H),ot.setScissorTest(z),ht){const Dt=dt.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+N,Dt.__webglTexture,G)}else if(bt){const Dt=dt.get(w.texture),Wt=N;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Dt.__webglTexture,G,Wt)}else if(w!==null&&G!==0){const Dt=dt.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Dt.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(w,N,G,X,O,ht,bt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(It=It[bt]),It){ot.bindFramebuffer(E.FRAMEBUFFER,It);try{const Dt=w.texture,Wt=Dt.format,Xt=Dt.type;if(!pt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-X&&G>=0&&G<=w.height-O&&E.readPixels(N,G,X,O,jt.convert(Wt),jt.convert(Xt),ht)}finally{const Dt=I!==null?dt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(E.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,N,G,X,O,ht,bt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=dt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(It=It[bt]),It){const Dt=w.texture,Wt=Dt.format,Xt=Dt.type;if(!pt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-X&&G>=0&&G<=w.height-O){ot.bindFramebuffer(E.FRAMEBUFFER,It);const Nt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Nt),E.bufferData(E.PIXEL_PACK_BUFFER,ht.byteLength,E.STREAM_READ),E.readPixels(N,G,X,O,jt.convert(Wt),jt.convert(Xt),0);const ne=I!==null?dt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(E.FRAMEBUFFER,ne);const ae=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await ed(E,ae,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Nt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ht),E.deleteBuffer(Nt),E.deleteSync(ae),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,G=0){w.isTexture!==!0&&(en("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-G),O=Math.floor(w.image.width*X),ht=Math.floor(w.image.height*X),bt=N!==null?N.x:0,It=N!==null?N.y:0;C.setTexture2D(w,0),E.copyTexSubImage2D(E.TEXTURE_2D,G,0,0,bt,It,O,ht),ot.unbindTexture()};const ah=E.createFramebuffer(),oh=E.createFramebuffer();this.copyTextureToTexture=function(w,N,G=null,X=null,O=0,ht=null){w.isTexture!==!0&&(en("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],N=arguments[2],ht=arguments[3]||0,G=null),ht===null&&(O!==0?(en("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=O,O=0):ht=0);let bt,It,Dt,Wt,Xt,Nt,ne,ae,Ee;const Se=w.isCompressedTexture?w.mipmaps[ht]:w.image;if(G!==null)bt=G.max.x-G.min.x,It=G.max.y-G.min.y,Dt=G.isBox3?G.max.z-G.min.z:1,Wt=G.min.x,Xt=G.min.y,Nt=G.isBox3?G.min.z:0;else{const Qe=Math.pow(2,-O);bt=Math.floor(Se.width*Qe),It=Math.floor(Se.height*Qe),w.isDataArrayTexture?Dt=Se.depth:w.isData3DTexture?Dt=Math.floor(Se.depth*Qe):Dt=1,Wt=0,Xt=0,Nt=0}X!==null?(ne=X.x,ae=X.y,Ee=X.z):(ne=0,ae=0,Ee=0);const re=jt.convert(N.format),kt=jt.convert(N.type);let De;N.isData3DTexture?(C.setTexture3D(N,0),De=E.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),De=E.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),De=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,N.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,N.unpackAlignment);const oe=E.getParameter(E.UNPACK_ROW_LENGTH),ri=E.getParameter(E.UNPACK_IMAGE_HEIGHT),mn=E.getParameter(E.UNPACK_SKIP_PIXELS),Ye=E.getParameter(E.UNPACK_SKIP_ROWS),ts=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Se.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Se.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Wt),E.pixelStorei(E.UNPACK_SKIP_ROWS,Xt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Nt);const ve=w.isDataArrayTexture||w.isData3DTexture,Je=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const Qe=dt.get(w),ke=dt.get(N),Ge=dt.get(Qe.__renderTarget),Er=dt.get(ke.__renderTarget);ot.bindFramebuffer(E.READ_FRAMEBUFFER,Ge.__webglFramebuffer),ot.bindFramebuffer(E.DRAW_FRAMEBUFFER,Er.__webglFramebuffer);for(let qi=0;qi<Dt;qi++)ve&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,dt.get(w).__webglTexture,O,Nt+qi),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,dt.get(N).__webglTexture,ht,Ee+qi)),E.blitFramebuffer(Wt,Xt,bt,It,ne,ae,bt,It,E.DEPTH_BUFFER_BIT,E.NEAREST);ot.bindFramebuffer(E.READ_FRAMEBUFFER,null),ot.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||dt.has(w)){const Qe=dt.get(w),ke=dt.get(N);ot.bindFramebuffer(E.READ_FRAMEBUFFER,ah),ot.bindFramebuffer(E.DRAW_FRAMEBUFFER,oh);for(let Ge=0;Ge<Dt;Ge++)ve?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Qe.__webglTexture,O,Nt+Ge):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Qe.__webglTexture,O),Je?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ke.__webglTexture,ht,Ee+Ge):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ke.__webglTexture,ht),O!==0?E.blitFramebuffer(Wt,Xt,bt,It,ne,ae,bt,It,E.COLOR_BUFFER_BIT,E.NEAREST):Je?E.copyTexSubImage3D(De,ht,ne,ae,Ee+Ge,Wt,Xt,bt,It):E.copyTexSubImage2D(De,ht,ne,ae,Wt,Xt,bt,It);ot.bindFramebuffer(E.READ_FRAMEBUFFER,null),ot.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Je?w.isDataTexture||w.isData3DTexture?E.texSubImage3D(De,ht,ne,ae,Ee,bt,It,Dt,re,kt,Se.data):N.isCompressedArrayTexture?E.compressedTexSubImage3D(De,ht,ne,ae,Ee,bt,It,Dt,re,Se.data):E.texSubImage3D(De,ht,ne,ae,Ee,bt,It,Dt,re,kt,Se):w.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ht,ne,ae,bt,It,re,kt,Se.data):w.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ht,ne,ae,Se.width,Se.height,re,Se.data):E.texSubImage2D(E.TEXTURE_2D,ht,ne,ae,bt,It,re,kt,Se);E.pixelStorei(E.UNPACK_ROW_LENGTH,oe),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ri),E.pixelStorei(E.UNPACK_SKIP_PIXELS,mn),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ye),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ts),ht===0&&N.generateMipmaps&&E.generateMipmap(De),ot.unbindTexture()},this.copyTextureToTexture3D=function(w,N,G=null,X=null,O=0){return w.isTexture!==!0&&(en("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,w=arguments[2],N=arguments[3],O=arguments[4]||0),en('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,G,X,O)},this.initRenderTarget=function(w){dt.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),ot.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,ot.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const Kc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Qn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const og=new Vc(-1,1,1,-1,0,1);class lg extends we{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const cg=new lg;class wo{constructor(t){this._mesh=new D(cg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,og)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class jc extends Qn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=vs.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new wo(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Wl extends Qn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class hg extends Qn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class dg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new k);this._width=i.width,this._height=i.height,e=new fi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jc(Kc),this.copyPass.material.blending=Ri,this.clock=new Mu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Wl!==void 0&&(a instanceof Wl?i=!0:a instanceof hg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new k);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ug extends Qn{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ft}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}}const fg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Yn extends Qn{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new k(t.x,t.y):new k(256,256),this.clearColor=new Ft(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new fi(s,a,{type:Pi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new fi(s,a,{type:Pi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new fi(s,a,{type:Pi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=fg;this.highPassUniforms=vs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new k(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Kc;this.copyUniforms=vs.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Di,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ft,this.oldClearAlpha=1,this.basic=new Ut,this.fsQuad=new wo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new k(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Yn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Yn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new k(.5,.5)},direction:{value:new k(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Yn.BlurDirectionX=new k(1,0);Yn.BlurDirectionY=new k(0,1);const pg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class mg extends Qn{constructor(){super();const t=pg;this.uniforms=vs.clone(t.uniforms),this.material=new du({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new wo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===no?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ac&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function gg(){const t=d=>{const u=document.createElement("canvas");u.width=128,u.height=128;const f=u.getContext("2d");return f.fillStyle="#060212",f.fillRect(0,0,128,128),d(f,128),u},e=(d,u,f,m,v,g,p="rgba(0,0,0,0)")=>{const y=d.createRadialGradient(u,f,0,u,f,m);y.addColorStop(0,v),y.addColorStop(.42,g),y.addColorStop(1,p),d.fillStyle=y,d.fillRect(0,0,128,128)},i=(d,u,f)=>t((m,v)=>{const g=m.createLinearGradient(0,0,0,v);g.addColorStop(0,"#120430"),g.addColorStop(.55,"#070216"),g.addColorStop(1,"#1a0628"),m.fillStyle=g,m.fillRect(0,0,v,v);for(const[p,y]of[[.2,d],[.5,f],[.8,u]])m.fillStyle=y,m.globalAlpha=.85,m.fillRect(p*v-v*.08,v*.14,v*.16,v*.54),m.globalAlpha=1,e(m,p*v,v*.42,v*.34,"rgba(255,248,220,0.45)",y);e(m,v*.32,v*.62,v*.22,"#fff5d1","rgba(255,190,60,0.55)"),e(m,v*.68,v*.62,v*.22,"#fff5d1","rgba(255,190,60,0.55)")}),n=i("#ff0088","#ff2244","#ffd266"),s=i("#0088ff","#00f0ff","#ffd266"),a=t((d,u)=>{d.fillStyle="#14052e",d.fillRect(0,0,u,u),e(d,u*.5,u*.5,u*.6,"#fff6d6","rgba(255,204,77,0.78)"),e(d,u*.22,u*.32,u*.32,"#ffffff","rgba(255,180,40,0.85)"),e(d,u*.78,u*.32,u*.32,"#ffffff","rgba(255,180,40,0.85)"),e(d,u*.5,u*.8,u*.38,"#ffe082","rgba(157,0,255,0.45)")}),o=t((d,u)=>{d.fillStyle="#180536",d.fillRect(0,0,u,u),e(d,u*.5,u*.5,u*.55,"rgba(255,180,60,0.35)","rgba(64,16,128,0.45)")}),l=i("#00ff88","#ffd700","#ffe49e"),c=t((d,u)=>{d.fillStyle="#0e0226",d.fillRect(0,0,u,u),e(d,u*.5,u*.42,u*.46,"#ffffff","rgba(175,60,255,0.85)"),e(d,u*.25,u*.48,u*.28,"#00f0ff","rgba(0,120,255,0.45)"),e(d,u*.75,u*.48,u*.28,"#ff0099","rgba(255,40,120,0.45)"),e(d,u*.5,u*.76,u*.28,"#ffe699","rgba(255,170,20,0.55)")}),h=new po([n,s,a,o,l,c]);return h.colorSpace=be,h.mapping=hn,h.needsUpdate=!0,h}function vg(r=64){const t=document.createElement("canvas");t.width=r,t.height=r;const e=t.getContext("2d"),i=r/2,n=e.createRadialGradient(i,i,0,i,i,i);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.22,"rgba(255, 248, 225, 0.92)"),n.addColorStop(.55,"rgba(255, 230, 175, 0.28)"),n.addColorStop(1,"rgba(0, 0, 0, 0.0)"),e.fillStyle=n,e.fillRect(0,0,r,r);const s=new go(t);return s.colorSpace=be,s}function _g(r=96){const t=document.createElement("canvas");t.width=r,t.height=r;const e=t.getContext("2d"),i=r/2,n=e.createRadialGradient(i,i,0,i,i,i);n.addColorStop(0,"rgba(255, 255, 255, 1.0)"),n.addColorStop(.18,"rgba(255, 225, 120, 0.85)"),n.addColorStop(.45,"rgba(255, 145, 20, 0.26)"),n.addColorStop(1,"rgba(0, 0, 0, 0.0)"),e.fillStyle=n,e.fillRect(0,0,r,r),e.save(),e.translate(i,i),e.scale(1,.14);const s=e.createRadialGradient(0,0,0,0,0,i);s.addColorStop(0,"rgba(255, 245, 200, 0.72)"),s.addColorStop(.5,"rgba(255, 180, 40, 0.18)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=s,e.fillRect(-i,-i,r,r),e.restore();const a=new go(t);return a.colorSpace=be,a}class xg{constructor(t){this.engine=t,this.bokehTex=vg(64),this.flameHaloTex=_g(96)}_tiled(t,e,i,n=!0){const s=`${t}::${e}x${i}::${n?"s":"l"}`;if(this.engine.textureCache.has(s))return this.engine.textureCache.get(s);const a=this.engine.texLoader.load(t);return a.wrapS=dn,a.wrapT=dn,a.repeat.set(e,i),a.colorSpace=n?be:Ti,a.anisotropy=Math.min(8,this.engine.renderer.capabilities.getMaxAnisotropy()),this.engine.textureCache.set(s,a),a}carvedGold({repeatX:t=2,repeatY:e=2,emissive:i=4858880,emissiveIntensity:n=.14,envMapIntensity:s=2.4,normalScale:a=1.18}={}){return new me({color:16768115,map:this._tiled("./assets/pbr/carved_gold.jpg",t,e,!0),normalMap:this._tiled("./assets/pbr/carved_gold_nrm.jpg",t,e,!1),normalScale:new k(a,a),roughnessMap:this._tiled("./assets/pbr/carved_gold_rough.jpg",t,e,!1),metalness:.96,roughness:.68,emissive:i,emissiveIntensity:n,envMapIntensity:s})}burnishedGold({emissive:t=5581056,emissiveIntensity:e=.15,roughness:i=.16,envMapIntensity:n=2.6}={}){return new me({color:16766562,metalness:.98,roughness:i,emissive:t,emissiveIntensity:e,envMapIntensity:n})}obsidianMarble({repeatX:t=7,repeatY:e=7,envMapIntensity:i=2.2,normalScale:n=.72,tint:s=16777215,emissive:a=459290,emissiveIntensity:o=.18}={}){return new me({color:s,map:this._tiled("./assets/pbr/obsidian_marble.jpg",t,e,!0),normalMap:this._tiled("./assets/pbr/obsidian_marble_nrm.jpg",t,e,!1),normalScale:new k(n,n),roughnessMap:this._tiled("./assets/pbr/obsidian_marble_rough.jpg",t,e,!1),metalness:.42,roughness:.48,emissive:a,emissiveIntensity:o,envMapIntensity:i})}obsidianMasonry({repeatX:t=2,repeatY:e=3,envMapIntensity:i=1.9,normalScale:n=1.3,emissive:s=590367,emissiveIntensity:a=.18}={}){return new me({color:14470655,map:this._tiled("./assets/pbr/obsidian_masonry.jpg",t,e,!0),normalMap:this._tiled("./assets/pbr/obsidian_masonry_nrm.jpg",t,e,!1),normalScale:new k(n,n),metalness:.52,roughness:.24,emissive:s,emissiveIntensity:a,envMapIntensity:i})}corridorGothicWall({repeatX:t=1,repeatY:e=1,emissiveIntensity:i=1.48,envMapIntensity:n=1.75}={}){return new me({color:16777215,map:this._tiled("./assets/pbr/corridor_gothic_wall.jpg",t,e,!0),normalMap:this._tiled("./assets/pbr/corridor_gothic_wall_nrm.jpg",t,e,!1),normalScale:new k(1.15,1.15),emissive:16777215,emissiveMap:this._tiled("./assets/pbr/corridor_gothic_wall_emissive.jpg",t,e,!0),emissiveIntensity:i,metalness:.42,roughness:.24,envMapIntensity:n})}dichroicArmor({color:t=1443638,sheenColor:e=61695,emissive:i=786978,emissiveIntensity:n=.28}={}){return new me({color:t,metalness:.94,roughness:.14,emissive:i===786978?new Ft(e).multiplyScalar(.12):i,emissiveIntensity:n,envMapIntensity:2.9})}royalVelvet({color:t=6029344,emissive:e=2228235,emissiveIntensity:i=.26}={}){return new me({color:t,metalness:.08,roughness:.84,emissive:e,emissiveIntensity:i,envMapIntensity:.9,side:_e})}facetedCrystal({color:t=61695,opacity:e=.72,emissive:i=17510,emissiveIntensity:n=.55}={}){return new me({color:t,metalness:.25,roughness:.05,transparent:!0,opacity:e,emissive:i,emissiveIntensity:n,envMapIntensity:3.1,depthWrite:e>.85})}makeGlowSprite(t=16762967,e=.85,i=.92){const n=new Rc({map:this.flameHaloTex,color:t,transparent:!0,opacity:i,blending:Di,depthWrite:!1}),s=new Rd(n);return s.scale.set(e,e,1),s}makeDustField({count:t=280,spreadX:e=34,spreadY:i=18,spreadZ:n=30,zOffset:s=-2,size:a=.38,opacity:o=.72,colors:l=[16766720,16755234,61695,10289407,16711833]}={}){const c=new Float32Array(t*3),h=new Float32Array(t*3),d=new Ft;for(let m=0;m<t;m++)c[m*3]=(Math.random()-.5)*e,c[m*3+1]=.5+Math.random()*i,c[m*3+2]=(Math.random()-.5)*n+s,d.setHex(l[m%l.length]),h[m*3]=d.r,h[m*3+1]=d.g,h[m*3+2]=d.b;const u=new we;u.setAttribute("position",new Xe(c,3)),u.setAttribute("color",new Xe(h,3));const f=new Lc({size:a,map:this.bokehTex,vertexColors:!0,transparent:!0,opacity:o,blending:Di,depthWrite:!1,sizeAttenuation:!0});return new Id(u,f)}}function Xi({tint:r=61695,intensity:t=1.15,speed:e=1.1,scale:i=2.4,rimPower:n=2.6}={}){return new Ae({uniforms:{uTime:{value:0},uTint:{value:new Ft(r)},uIntensity:{value:t},uSpeed:{value:e},uScale:{value:i},uRimPower:{value:n},uAlert:{value:0}},vertexShader:`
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
        vec3 cSapph = vec3(0.0, 0.42, 1.0);
        vec3 cCyan  = vec3(0.0, 0.94, 1.0);
        vec3 cUV    = vec3(0.58, 0.0, 1.0);
        vec3 cMag   = vec3(1.0, 0.02, 0.56);
        vec3 cGold  = vec3(1.0, 0.78, 0.08);
        vec3 cEm    = vec3(0.0, 0.96, 0.52);
        float p = fract(t) * 6.0;
        if (p < 1.0) return mix(cSapph, cCyan, p);
        if (p < 2.0) return mix(cCyan, cUV, p - 1.0);
        if (p < 3.0) return mix(cUV, cMag, p - 2.0);
        if (p < 4.0) return mix(cMag, cGold, p - 3.0);
        if (p < 5.0) return mix(cGold, cEm, p - 4.0);
        return mix(cEm, cSapph, p - 5.0);
      }

      float hash3(vec3 p) {
        return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
      }

      float noise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x),
              mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
              mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y),
          f.z
        );
      }

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewDir);
        // Subtle hammered obsidian micro-perturbation
        float grain = noise3(vWorldPos * (uScale * 4.2)) - 0.5;
        N = normalize(N + vec3(grain, -grain * 0.7, grain * 0.8) * 0.14);

        float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndv, uRimPower);

        float film = noise3(vWorldPos * uScale * 0.85 + vec3(0.0, uTime * uSpeed * 0.16, 0.0));
        vec3 irid = oilSpectrum(ndv * 0.95 + film * 0.65 + uTime * 0.05);

        // Deep liquid jet-obsidian linear core
        vec3 base = vec3(0.0018, 0.0008, 0.0075);

        // Warm chandelier key + cool sapphire stained-glass rim + magenta back glint
        vec3 L1 = normalize(vec3(0.35, 0.92, 0.52));
        vec3 L2 = normalize(vec3(-0.72, 0.35, 0.40));
        vec3 L3 = normalize(vec3(0.65, 0.25, -0.68));
        vec3 H1 = normalize(L1 + V);
        vec3 H2 = normalize(L2 + V);
        vec3 H3 = normalize(L3 + V);

        float diff1 = max(dot(N, L1), 0.0);
        float spec1 = pow(max(dot(N, H1), 0.0), 86.0);
        float specBroad = pow(max(dot(N, H1), 0.0), 16.0);
        float spec2 = pow(max(dot(N, H2), 0.0), 48.0);
        float spec3 = pow(max(dot(N, H3), 0.0), 36.0);

        vec3 linIrid = pow(irid, vec3(2.35));
        vec3 linTint = pow(uTint, vec3(2.2));
        vec3 warmGold = vec3(1.0, 0.68, 0.14);

        vec3 col = base
          + linIrid * (0.045 + fresnel * 0.62 + specBroad * 0.22) * uIntensity
          + linTint * (fresnel * 0.30 + spec2 * 0.62)
          + vec3(0.55, 0.02, 0.95) * spec3 * 0.42
          + warmGold * (diff1 * 0.04 + spec1 * 1.45);

        // Menacing molten-crimson ember veins during Stalker / Alert states (never flat bright red plastic!)
        float ember = smoothstep(0.52, 0.85, film) * 0.55 + fresnel * 1.35;
        vec3 crimson = vec3(1.0, 0.015, 0.04) * ember + vec3(1.0, 0.55, 0.05) * spec1 * 0.9;
        col = mix(col, base * 2.0 + crimson * 0.72, clamp(uAlert, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
      }
    `})}let la=null;function yg(){if(la)return la;const t=new Hc().load("./assets/pbr/obsidian_marble.jpg");return t.wrapS=dn,t.wrapT=dn,t.colorSpace=be,t.anisotropy=8,la=t,t}function _i({tileScale:r=.55,accentA:t=61695,accentB:e=16711833,pulseSpeed:i=1,marbleTex:n=null}={}){const s=n||yg();return new Ae({uniforms:{uTime:{value:0},uMap:{value:s},uTileScale:{value:r},uAccentA:{value:new Ft(t)},uAccentB:{value:new Ft(e)},uPulseSpeed:{value:i},uDanger:{value:0}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec3 vViewDir;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform sampler2D uMap;
      uniform float uTileScale;
      uniform vec3 uAccentA;
      uniform vec3 uAccentB;
      uniform float uPulseSpeed;
      uniform float uDanger;
      varying vec3 vWorldPos;
      varying vec3 vViewDir;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        // Sample photographic 4x4 kintsugi obsidian marble slab (convert sRGB -> linear HDR)
        vec2 uvMarble = vWorldPos.xz * (uTileScale * 0.24);
        vec3 srgbTex = texture2D(uMap, uvMarble).rgb;
        vec3 linTex = pow(max(srgbTex, vec3(0.0)), vec3(2.25));

        // Detect bright golden kintsugi veins inside the photographic slab for metallic glint!
        float goldMask = smoothstep(0.14, 0.52, srgbTex.r - srgbTex.b * 0.65) * smoothstep(0.20, 0.55, srgbTex.r);

        // Subtle screen-space ripple normal for wet palace reflection feel
        float n1 = noise(vWorldPos.xz * 1.45);
        float n2 = noise(vWorldPos.xz * 3.8 + 4.2);
        vec3 N = normalize(vec3((n1 - 0.5) * 0.055 + (n2 - 0.5) * 0.025, 1.0, (n2 - 0.5) * 0.055));
        vec3 V = normalize(vViewDir);
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(1.0 - ndv, 3.2);

        // Distance atmospheric focus falloff
        float dist = length(vWorldPos.xz);
        float fade = exp(-dist * 0.042);

        // Virtual overhead chandelier + twin stained-glass specular reflection pools on wet marble!
        vec3 Lkey  = normalize(vec3(0.0, 9.5, -5.0) - vec3(vWorldPos.x, 0.0, vWorldPos.z));
        vec3 Lleft = normalize(vec3(-10.0, 7.0, -7.0) - vec3(vWorldPos.x, 0.0, vWorldPos.z));
        vec3 Lrgt  = normalize(vec3(10.0, 7.0, -7.0) - vec3(vWorldPos.x, 0.0, vWorldPos.z));
        float spKey  = pow(max(dot(N, normalize(Lkey + V)), 0.0), 42.0);
        float spLeft = pow(max(dot(N, normalize(Lleft + V)), 0.0), 22.0);
        float spRgt  = pow(max(dot(N, normalize(Lrgt + V)), 0.0), 22.0);
        float spGold = pow(max(dot(N, normalize(Lkey + V)), 0.0), 14.0);

        // Subtle inlaid brass compass ring pulse radiating very gently around center altar
        float ring = smoothstep(0.97, 1.0, 0.5 + 0.5 * sin(dist * 0.9 - uTime * 1.15 * uPulseSpeed)) * fade;
        vec3 linA = pow(uAccentA, vec3(2.2));
        vec3 linB = pow(uAccentB, vec3(2.2));
        vec3 warmCandle = vec3(1.0, 0.62, 0.14);

        // Subtle wet-obsidian checker gloss variation matching the 4x4 marble slab grid
        vec2 tileId = floor(uvMarble * 4.0);
        float altGloss = 0.82 + 0.36 * mod(tileId.x + tileId.y, 2.0);

        vec3 base = vec3(0.0018, 0.0009, 0.0065) + linTex * (0.48 + 0.58 * fade);
        vec3 reflections =
          warmCandle * (spKey * 0.52 + goldMask * (0.28 + spGold * 0.95))
          + linA * (spLeft * 0.24 + fresnel * 0.11 * altGloss)
          + linB * (spRgt * 0.24 + fresnel * 0.08 * (1.2 - altGloss * 0.35))
          + mix(warmCandle, linA, 0.45) * ring * 0.18;

        vec3 col = base + reflections * (0.45 + 0.55 * fade);

        // Crimson molten vein pulse during Stalker Escape
        if (uDanger > 0.001) {
          float dWave = 0.5 + 0.5 * sin(uTime * 6.2 - dist * 0.55);
          vec3 ember = vec3(1.0, 0.015, 0.04) * (goldMask * (0.45 + 0.65 * dWave) + fresnel * 0.16);
          col += ember * uDanger;
        }

        // Smooth edge vignette into deep indigo-obsidian fog
        float edgeDim = exp(-max(0.0, dist - 14.0) * 0.065);
        col = mix(vec3(0.0025, 0.0008, 0.012), col, edgeDim);

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Mg({irisA:r=61695,irisB:t=16711833,goldRing:e=16766720}={}){return new Ae({transparent:!0,side:_e,uniforms:{uTime:{value:0},uIrisA:{value:new Ft(r)},uIrisB:{value:new Ft(t)},uGold:{value:new Ft(e)},uRage:{value:0},uPupilScale:{value:1},uLook:{value:new k(0,0)}},vertexShader:`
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

      float hash2(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
          mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float outerR = length(p);
        if (outerR > 1.0) discard;

        // Subtle spherical cornea refraction parallax
        vec2 q = p - uLook * 0.16;
        float r = length(q);
        float a = atan(q.y, q.x);

        // Organic layered iris stroma crypts (not simple flat stripes!)
        float nA = vnoise(vec2(a * 6.0 + uTime * 0.25, r * 14.0));
        float nB = vnoise(vec2(a * 16.0 - uTime * 0.4, r * 26.0 + nA * 2.5));
        float fibers = sin(a * 38.0 + nA * 5.2 + r * 6.0 - uTime * 1.4) * 0.5 + 0.5;
        float fineFibers = cos(a * 72.0 - nB * 4.0 - r * 9.0 + uTime * 1.1) * 0.5 + 0.5;
        float crypt = pow(fibers * 0.6 + fineFibers * 0.4, 1.55);

        // Vertical arcane slit pupil with warm molten collarette corona
        float slit = length(vec2(q.x * (2.85 - uRage * 0.85), q.y * 1.08)) / max(0.35, uPupilScale);
        float pupilMask = smoothstep(0.24, 0.30, slit);
        float collarette = (1.0 - smoothstep(0.28, 0.46, slit)) * pupilMask * (0.55 + 0.45 * nB);

        // Deep dramatic limbal shadow ring around outer iris edge (key to photoreal eyes!)
        float limbus = smoothstep(0.96, 0.66, outerR);
        // Subtle spherical cornea shading (top-left warm highlight, bottom-right bounce)
        float domeAO = smoothstep(1.05, 0.25, outerR) * (0.72 + 0.28 * dot(normalize(vec3(p, 0.85)), normalize(vec3(-0.3, 0.65, 0.7))));

        vec3 linA = pow(uIrisA, vec3(2.2));
        vec3 linB = pow(uIrisB, vec3(2.2));
        vec3 deepSapph = vec3(0.015, 0.004, 0.085);
        vec3 linGold = pow(uGold, vec3(2.1));

        vec3 iris = mix(deepSapph, linA, 0.28 + 0.72 * crypt);
        iris = mix(iris, linB, smoothstep(0.32, 0.78, nA) * 0.62);
        iris = mix(iris, vec3(0.95, 0.012, 0.05), uRage * 0.85);
        iris *= (0.35 + 1.05 * domeAO) * (0.18 + 0.82 * limbus);

        // Delicate engraved golden astrolabe tick rings suspended in the iris
        float ring1 = smoothstep(0.018, 0.0, abs(r - 0.55)) * step(0.22, sin(a * 24.0 + uTime * 0.75));
        float ring2 = smoothstep(0.015, 0.0, abs(r - 0.76)) * step(0.1, cos(a * 36.0 - uTime * 0.95));
        float outerGold = smoothstep(0.91, 0.965, outerR) * (1.0 - smoothstep(0.985, 1.0, outerR));

        // Photoreal gothic window-pane dual cornea catchlights
        vec2 gPos = q - vec2(-0.24, 0.27);
        float glintMain = smoothstep(0.14, 0.04, length(gPos * vec2(1.25, 0.85)));
        float mullion = smoothstep(0.01, 0.025, abs(gPos.x)) * smoothstep(0.01, 0.025, abs(gPos.y));
        float glintSub = smoothstep(0.07, 0.015, length(q - vec2(0.22, -0.24))) * 0.45;

        vec3 col = vec3(0.0008, 0.0004, 0.0025);
        col = mix(col, iris, pupilMask);
        col += linGold * (collarette * 1.15 + ring1 * 0.62 + ring2 * 0.48 + outerGold * 1.15);
        col += vec3(1.0, 0.95, 0.82) * (glintMain * (0.4 + 0.6 * mullion) * 1.35 + glintSub);

        float alpha = smoothstep(1.0, 0.94, outerR);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Sg(r,t=61695){return new Ae({transparent:!0,side:_e,uniforms:{uMap:{value:r},uTime:{value:0},uAccent:{value:new Ft(t)},uHover:{value:0},uCleared:{value:0}},vertexShader:`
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
        // Pointed gothic lancet arch mask matching our sculpted 3D archway frame!
        vec2 p = vUv * 2.0 - 1.0;
        float archCut = 1.0;
        float distEdge = 1.0 - abs(p.x);
        if (p.y > 0.14) {
          float ay = (p.y - 0.14) / 0.86;
          float maxW = max(0.0, (1.0 - pow(ay, 1.65)) * (1.0 + 0.12 * sin(ay * 3.14159)));
          maxW = min(1.0, maxW);
          distEdge = min(distEdge, maxW - abs(p.x));
          archCut = smoothstep(0.0, 0.045, maxW - abs(p.x));
        }
        float sideFade = smoothstep(1.0, 0.93, abs(p.x)) * smoothstep(-1.0, -0.92, p.y);
        float mask = archCut * sideFade;
        if (mask < 0.02) discard;

        // Subtle liquid-mirror ripple & delicate optical prism dispersion on hover
        float wave = sin(vUv.y * 16.0 - uTime * 2.4) * (0.0008 + uHover * 0.005);
        float split = 0.0012 + uHover * 0.0065;
        vec2 uvC = clamp(vUv + vec2(wave, 0.0), 0.002, 0.998);
        float r = texture2D(uMap, clamp(uvC + vec2(split, 0.0), 0.002, 0.998)).r;
        float g = texture2D(uMap, uvC).g;
        float b = texture2D(uMap, clamp(uvC - vec2(split, 0.0), 0.002, 0.998)).b;
        vec3 tex = pow(max(vec3(r, g, b), vec3(0.0)), vec3(2.2));

        // Subtle diagonal enchanted-glass mirror sheen sweeping slowly across the pane
        float sweep = smoothstep(0.18, 0.0, abs((vUv.x * 0.7 + vUv.y * 0.5) - fract(uTime * 0.09 + 0.25) * 1.8 + 0.3));
        float innerVignette = smoothstep(0.0, 0.22, distEdge) * smoothstep(-1.0, -0.68, p.y);
        float rimGlow = (1.0 - smoothstep(0.0, 0.11, distEdge)) * (0.45 + 0.85 * uHover);

        vec3 linAccent = pow(uAccent, vec3(2.1));
        vec3 col = tex * (0.76 + 0.26 * innerVignette + uHover * 0.34)
          + linAccent * rimGlow * 0.55
          + vec3(1.0, 0.92, 0.72) * sweep * (0.055 + uHover * 0.08);

        // Golden sanctified rim when seal is broken
        vec3 gold = vec3(1.0, 0.72, 0.05);
        col = mix(col, mix(col, gold * 0.95, 0.18) + gold * rimGlow * 0.72, uCleared);

        gl_FragColor = vec4(col, mask);
      }
    `})}function Zc(r=16765542,t=.14){return new Ae({transparent:!0,depthWrite:!1,blending:Di,side:_e,uniforms:{uColor:{value:new Ft(r)},uTime:{value:0},uOpacity:{value:t}},vertexShader:`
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
        float shafts = 0.65 + 0.35 * sin(vUv.x * 15.0 + uTime * 0.28) * cos(vUv.x * 9.0 - uTime * 0.19);
        float fadeY = smoothstep(0.0, 0.65, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float shimmer = 0.88 + 0.12 * sin(vUv.y * 8.0 - uTime * 0.45);
        float a = pow(max(0.0, beam), 2.4) * shafts * fadeY * shimmer * uOpacity;
        gl_FragColor = vec4(pow(uColor, vec3(1.6)) * 1.35, a);
      }
    `})}function bg(){return{uniforms:{tDiffuse:{value:null},uVignette:{value:.44},uChroma:{value:.0014}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float uVignette;
      uniform float uChroma;
      varying vec2 vUv;
      void main() {
        vec2 c = vUv - 0.5;
        float r2 = dot(c, c);
        vec2 off = c * r2 * uChroma * 4.5;
        float rr = texture2D(tDiffuse, clamp(vUv + off, 0.0, 1.0)).r;
        float gg = texture2D(tDiffuse, vUv).g;
        float bb = texture2D(tDiffuse, clamp(vUv - off, 0.0, 1.0)).b;
        vec3 col = vec3(rr, gg, bb);

        // Deep royal-indigo tinted optical lens vignette (never muddy grey!)
        float vig = smoothstep(0.76, 0.18, sqrt(r2));
        col = mix(col * vec3(0.16, 0.08, 0.28), col, mix(1.0, vig, uVignette));

        // Subtle warm highlight / cool deep-indigo shadow split-grade (cinematic UE5 dark fantasy)
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        vec3 shadowTint = vec3(0.92, 0.90, 1.06);
        vec3 highTint   = vec3(1.04, 1.00, 0.95);
        col *= mix(shadowTint, highTint, smoothstep(0.04, 0.65, lum));

        gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
      }
    `}}class wg{constructor(t,e,i,n){this.canvas=t,this.state=e,this.audio=i,this.host=n,this.renderer=new ag({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.toneMapping=no,this.renderer.toneMappingExposure=1.04,this.renderer.outputColorSpace=be,this.renderer.shadowMap.enabled=!1,this.scene=new Ad,this.scene.background=new Ft(P.obsidian),this.scene.fog=new Ze(P.indigoVoid,.02),this.envMap=gg(),this.scene.environment=this.envMap,this.camera=new Ve(62,window.innerWidth/window.innerHeight,.1,220),this.camera.position.set(0,4.2,14.5),this.baseFov=62,this.fovOffset=0,this.shakeAmp=0,this.hitStop=0,this.elapsed=0,this.composer=new dg(this.renderer),this.renderPass=new ug(this.scene,this.camera),this.bloomPass=new Yn(new k(window.innerWidth,window.innerHeight),.27,.52,.86),this.gradePass=new jc(bg()),this.outputPass=new mg,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.gradePass),this.composer.addPass(this.outputPass),this.texLoader=new Hc,this.textureCache=new Map,this.videoCache=new Map,this.pbr=new xg(this),this.modeRoot=new Yt,this.vfxRoot=new Yt,this.scene.add(this.modeRoot),this.scene.add(this.vfxRoot),this.particles=[],this.flickerLights=[],this.flickerSprites=[],this.animatedRelics=[],this.sharedShardGeo=new de(.14,0),this.sharedSparkGeo=new Mo(.09,0),this.raycaster=new Su,this.pointer=new k(0,0),this.pointerDownPos=new k(0,0),this.isPointerDown=!1,this.keys=new Set,this.flashEl=document.getElementById("screen-flash"),this.floatLayer=document.getElementById("float-text-layer"),this.activeMode=null,this.paused=!1,this.onBeforeTick=null,this.onRumble=null,this._rafId=null,this._lastTime=performance.now(),this._bindEvents()}_bindEvents(){window.addEventListener("resize",()=>this.resize()),window.addEventListener("pointermove",t=>{const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.activeMode&&this.activeMode.onPointerMove&&!this.paused&&this.activeMode.onPointerMove(t,this.pointer)}),this.canvas.addEventListener("pointerdown",t=>{this.audio.unlock(),this.isPointerDown=!0,this.pointerDownPos.set(t.clientX,t.clientY);const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.activeMode&&this.activeMode.onPointerDown&&!this.paused&&this.activeMode.onPointerDown(t,this.pointer)}),window.addEventListener("pointerup",t=>{this.isPointerDown&&(this.isPointerDown=!1,this.activeMode&&this.activeMode.onPointerUp&&!this.paused&&this.activeMode.onPointerUp(t,this.pointer))}),window.addEventListener("keydown",t=>{if(this.audio.unlock(),this.host.isFmvActive()&&(t.code==="Space"||t.code==="Enter"||t.code==="Escape")){t.preventDefault(),t.stopImmediatePropagation(),this.host.skipFmv();return}this.keys.add(t.code),this.activeMode&&this.activeMode.onKeyDown&&!this.paused&&this.activeMode.onKeyDown(t)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),this.activeMode&&this.activeMode.onKeyUp&&!this.paused&&this.activeMode.onKeyUp(t)})}resize(){const t=Math.max(320,window.innerWidth),e=Math.max(240,window.innerHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.bloomPass.setSize(t,e)}loadTexture(t){if(this.textureCache.has(t))return this.textureCache.get(t);const e=this.texLoader.load(t);return e.colorSpace=be,e.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this.textureCache.set(t,e),e}loadVideoTexture(t,e=null){if(this.videoCache.has(t)){const s=this.videoCache.get(t);return s.video.play().catch(()=>{}),s.texture}const i=document.createElement("video");i.crossOrigin="anonymous",i.loop=!0,i.muted=!0,i.playsInline=!0,i.preload="auto",i.src=cn(t);const n=new Dd(i);return n.colorSpace=be,n.minFilter=We,n.magFilter=We,i.play().catch(()=>{}),this.videoCache.set(t,{video:i,texture:n,fallback:e}),n}addShake(t=.25){this.shakeAmp=Math.min(1.1,Math.max(this.shakeAmp,t)),this.onRumble&&t>=.18&&this.onRumble(Math.min(1,t*1.15),Math.min(1,t*.8),t>.5?210:105)}addHitStop(t=.045){this.hitStop=Math.max(this.hitStop,t)}kickFov(t=8){this.fovOffset=Math.max(-12,Math.min(24,this.fovOffset+t))}flashScreen(t="rgba(0, 240, 255, 0.35)",e=220){this.flashEl&&(this.flashEl.style.background=`radial-gradient(circle at center, transparent 15%, ${t} 100%)`,this.flashEl.style.opacity="1",clearTimeout(this._flashTimer),this._flashTimer=setTimeout(()=>{this.flashEl.style.opacity="0"},e))}spawnFloatingText(t,e=null,i="#FFD700",n="md"){if(!this.floatLayer)return;const s=document.createElement("div");s.className=`float-pop float-${n}`,s.textContent=t,s.style.color=i;let a=window.innerWidth*.5,o=window.innerHeight*.42;if(e){const l=e.clone().project(this.camera);a=(l.x*.5+.5)*window.innerWidth,o=(-l.y*.5+.5)*window.innerHeight}s.style.left=`${Math.max(80,Math.min(window.innerWidth-80,a))}px`,s.style.top=`${Math.max(70,Math.min(window.innerHeight-90,o))}px`,this.floatLayer.appendChild(s),setTimeout(()=>s.remove(),920)}spawnBurst(t,{color:e=P.gold,secondaryColor:i=P.cyan,count:n=24,speed:s=7.5,scale:a=1,gravity:o=9,life:l=.78,shards:c=!0}={}){const h=c?this.sharedShardGeo:this.sharedSparkGeo;for(let d=0;d<n;d++){const u=d%3===0?i:d%5===0?P.opticWhite:e,f=new Ut({color:u,transparent:!0,opacity:1,blending:Di,depthWrite:!1}),m=new D(h,f);m.position.copy(t);const v=a*(.55+Math.random()*1.15);m.scale.set(v,v*(c?1.5:1),v*.55);const g=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1),y=s*(.35+Math.random()*.85),x=new R(Math.sin(p)*Math.cos(g)*y,Math.abs(Math.cos(p))*y+1.8,Math.sin(p)*Math.sin(g)*y),_=new R((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14);this.vfxRoot.add(m),this.particles.push({mesh:m,mat:f,vel:x,rot:_,gravity:o,age:0,life:l*(.7+Math.random()*.5)})}}clearParticles(){for(const t of this.particles)this.vfxRoot.remove(t.mesh),t.mat.dispose();this.particles.length=0}buildEyeOfVorath(t=1.85,{irisA:e=P.cyan,irisB:i=P.magenta}={}){const n=new Yt,s=Mg({irisA:e,irisB:i,goldRing:P.gold}),a=new D(new _s(t*.96,64),s);n.add(a);const o=new Ke(t*.96,36,24,0,Math.PI*2,0,Math.PI*.36),l=new D(o,new me({color:16777215,metalness:.15,roughness:.03,transparent:!0,opacity:.2,depthWrite:!1,envMapIntensity:3.4}));l.rotation.x=Math.PI/2,l.position.z=-t*.42,n.add(l);const c=Xi({tint:e,intensity:1.25}),h=new D(new Ke(t*.99,32,20,0,Math.PI*2,Math.PI*.5,Math.PI*.5),c);h.rotation.x=Math.PI/2,h.scale.set(1,1,.58),h.position.z=-.02,n.add(h);const d=this.pbr.carvedGold({repeatX:4,repeatY:1,emissiveIntensity:.16}),u=this.pbr.burnishedGold({emissiveIntensity:.16,roughness:.16}),f=new D(new Vt(t*1.01,t*.088,20,64),d);n.add(f);const m=new D(new Vt(t*.94,t*.028,12,64),u);m.position.z=t*.06,n.add(m);const v=new Yt,g=[];for(let A=0;A<=48;A++){const I=A/48*Math.PI*2,b=Math.cos(I)*t*1.54,M=Math.sin(I)*Math.pow(Math.abs(Math.sin(I)),.18)*t*1.12;g.push(new R(b,M,0))}const p=new di(g,!0);v.add(new D(new je(p,72,t*.042,12,!0),d));const y=new D(new Vt(t*1.24,t*.032,12,64),u);v.add(y);for(let A=0;A<12;A++){const I=A/12*Math.PI*2,b=A%3===0,M=new D(new de(t*(b?.085:.042),b?0:1),b?this.pbr.facetedCrystal({color:A%6===0?e:i,opacity:.94,emissive:A%6===0?e:i,emissiveIntensity:.65}):u);M.position.set(Math.cos(I)*t*1.24,Math.sin(I)*t*1.24,t*.03),v.add(M)}n.add(v);const x=new Yt;x.add(new D(new Vt(t*1.44,t*.022,12,64),u)),x.add(new D(new Vt(t*1.48,t*.009,8,64),new Ut({color:e,transparent:!0,opacity:.72}))),x.rotation.x=.58,n.add(x);const _=[new k(0,0),new k(t*.078,t*.08),new k(t*.042,t*.16),new k(t*.068,t*.24),new k(0,t*.56)],L=new Ui(_,6);for(let A=0;A<8;A++){const I=A/8*Math.PI*2,b=A%2===0,M=new D(L,u),F=t*(b?1.04:1.02);M.position.set(Math.cos(I)*F,Math.sin(I)*F,0),M.rotation.z=I-Math.PI/2,M.scale.setScalar(b?1.05:.62),n.add(M)}const T=this.pbr.makeGlowSprite(e,t*3.6,.28);return T.position.z=-t*.45,n.add(T),n.userData={eyeMat:s,oilMat:c,ringOuter:v,ringTilt:x},n}buildOilSlickSkeleton({scale:t=1,eyeColor:e=P.crimson,withScythe:i=!1,capeColor:n=P.ultraviolet}={}){const s=new Yt,a=Xi({tint:e,intensity:1.25,speed:1.35,rimPower:2.5}),o=this.pbr.dichroicArmor({color:721692,sheenColor:e,emissive:459028,emissiveIntensity:.2}),l=this.pbr.carvedGold({repeatX:2,repeatY:2,emissiveIntensity:.14}),c=this.pbr.burnishedGold({emissiveIntensity:.15,roughness:.17}),h=n===P.crimson?3866642:n===P.cobalt?332354:1966910,d=this.pbr.royalVelvet({color:h,sheenColor:e,emissive:h,emissiveIntensity:.25}),u=new Ut({color:131333}),f=new Ut({color:e}),m=new Yt;m.position.set(0,1.72,.02);const v=new D(new Ke(.32,24,20),a);v.scale.set(.88,1.08,1.04),m.add(v);const g=new D(new Vt(.24,.048,10,20,Math.PI*.82),o);g.position.set(0,.09,.14),g.rotation.x=Math.PI*.56,g.rotation.z=Math.PI*.09,m.add(g);for(const it of[-1,1]){const q=new D(new Ke(.11,12,10),o);q.position.set(it*.17,-.07,.22),q.scale.set(1,.72,.9),m.add(q);const W=new D(new Ke(.088,14,12),u);W.position.set(it*.11,.015,.26),W.scale.set(1.08,.85,.6),m.add(W);const vt=new D(new Ke(.036,12,10),f);vt.position.set(it*.11,.018,.295),m.add(vt);const V=this.pbr.makeGlowSprite(e,.34,.85);V.position.set(it*.11,.018,.33),m.add(V)}const p=new D(new ci(.04,.09,3),u);p.position.set(0,-.08,.29),m.add(p);const y=new D(new Gt(.18,.14,.22,12),a);y.position.set(0,-.22,.12),y.scale.set(1,1,1.12),m.add(y);const x=new D(new Vt(.15,.024,8,16,Math.PI),c);x.position.set(0,-.26,.15),x.rotation.x=Math.PI/2,m.add(x);for(let it=-2;it<=2;it++){const q=new D(new Bt(.028,.068,.024),c);q.position.set(it*.046,-.21,.28-Math.abs(it)*.022),m.add(q)}const _=new D(new Gt(.3,.27,.12,20,1,!0),l);_.position.set(0,.24,.01),m.add(_);const L=new D(new Vt(.285,.026,10,24),c);L.rotation.x=Math.PI/2,L.position.set(0,.19,.01),m.add(L);const T=7;for(let it=0;it<T;it++){const q=it/T*Math.PI*2-Math.PI/2,W=it===0,vt=W?.42:it===1||it===T-1?.3:.22,V=new D(new ci(W?.044:.03,vt,5),c);V.position.set(Math.cos(q)*.28,.28+vt*.45,Math.sin(q)*.28+.01),V.rotation.z=-Math.cos(q)*.24,V.rotation.x=Math.sin(q)*.22,m.add(V)}const A=new D(new de(.058,0),this.pbr.facetedCrystal({color:e,opacity:.96,emissive:e,emissiveIntensity:.9}));A.position.set(0,.26,.3),m.add(A);const I=[new R(-.46,-.35,-.02),new R(-.42,.22,-.1),new R(0,.62,-.14),new R(.42,.22,-.1),new R(.46,-.35,-.02)],b=new di(I),M=new D(new je(b,28,.036,10,!1),c);m.add(M);const F=new D(new Ke(.49,20,14,-Math.PI*.12,Math.PI*1.24,0,Math.PI*.72),d);F.position.set(0,.04,-.1),F.rotation.y=Math.PI,m.add(F),s.add(m);const H=new D(new Vt(.32,.062,10,24),l);H.rotation.x=Math.PI*.45,H.position.set(0,1.36,.02),s.add(H);const z=new D(new Gt(.075,.055,1.18,12),a);z.position.set(0,.8,-.05),s.add(z);for(let it=0;it<6;it++){const q=new D(new Vt(.085,.024,6,12),c);q.rotation.x=Math.PI/2,q.position.set(0,1.24-it*.17,-.05),s.add(q)}const j=new D(new Bt(.11,.58,.07),l);j.position.set(0,1.02,.25),s.add(j);for(let it=0;it<5;it++){const q=.34-it*.034,W=new D(new Vt(q,.032,10,24,Math.PI*1.55),it%2===0?a:o);W.position.set(0,1.24-it*.13,0),W.rotation.x=Math.PI/2+.14,W.rotation.z=-Math.PI*.275,W.scale.set(1.12,.88,1),s.add(W)}const tt=new D(new de(.15,0),this.pbr.facetedCrystal({color:e,opacity:.96,emissive:e,emissiveIntensity:1.2}));tt.position.set(0,1.02,.05),s.add(tt);const Z=this.pbr.makeGlowSprite(e,.95,.55);Z.position.copy(tt.position),s.add(Z);const rt=new D(new Gt(.28,.32,.16,16),l);rt.position.set(0,.56,0),s.add(rt);for(const it of[-1,1]){const q=new Yt;q.position.set(it*.5,1.3,0),q.rotation.z=it*-.22;const W=new D(new Ke(.26,18,12,0,Math.PI*2,0,Math.PI*.58),o);W.scale.set(1.25,.85,1.05),q.add(W);const vt=new D(new Vt(.26,.028,8,20),c);vt.rotation.x=Math.PI/2,vt.scale.set(1.22,1.02,1),q.add(vt);for(let ct=0;ct<2;ct++){const nt=new D(new ci(.042,.28-ct*.06,5),c);nt.position.set(it*(.14+ct*.12),.22-ct*.06,-.02),nt.rotation.z=it*-(.45+ct*.35),q.add(nt)}s.add(q);const V=new D(new Gt(.065,.052,.48,10),a);V.position.set(it*.6,1.02,.06),V.rotation.z=it*-.2,V.rotation.x=-.22,s.add(V);const $=new D(new de(.085,1),c);$.position.set(it*.66,.8,.13),s.add($);const E=new D(new Gt(.056,.046,.52,10),l);E.position.set(it*.72,.66,.34),E.rotation.x=-1.02,E.rotation.z=it*-.14,s.add(E);for(let ct=-1;ct<=1;ct++){const nt=new D(new ci(.022,.19,4),c);nt.position.set(it*.75+ct*.042,.56-Math.abs(ct)*.015,.6),nt.rotation.x=Math.PI*.44,s.add(nt)}}const Y=new Yt,mt=[new k(.28,.54),new k(.46,.12),new k(.64,-.22),new k(.74,-.58)],_t=new D(new Ui(mt,18),d);_t.position.y=.08,Y.add(_t);const xt=new D(new Vt(.71,.022,8,28),c);xt.rotation.x=Math.PI/2,xt.position.y=-.46,Y.add(xt);const Pt=new ye(1.38,1.92,6,8),Jt=Pt.attributes.position;for(let it=0;it<Jt.count;it++){const q=Jt.getX(it),vt=(.96-Jt.getY(it))/1.92,V=1+vt*.38;Jt.setX(it,q*V),Jt.setZ(it,-.28-vt*.38+Math.cos(q*3.8)*.09*vt)}Pt.computeVertexNormals();const et=new D(Pt,d);et.position.set(0,.48,-.02),Y.add(et),s.add(Y);const ut=new Yt;ut.position.set(0,1.88,-.34);const Ct=new D(new Vt(.76,.024,8,36),c),ft=new D(new Vt(.62,.014,6,32),l);ut.add(Ct,ft);for(let it=0;it<6;it++){const q=it/6*Math.PI*2,W=new D(new de(it%2===0?.075:.042,0),it%2===0?this.pbr.facetedCrystal({color:e,opacity:.96,emissive:e,emissiveIntensity:1.15}):c);W.position.set(Math.cos(q)*.76,Math.sin(q)*.76,.02),ut.add(W)}if(s.add(ut),this.animatedRelics.push({halo:ut,cape:et,phase:Math.random()*Math.PI*2}),i){const it=new Yt;it.position.set(.84,1.15,.48),it.rotation.z=-.15;const q=new D(new Gt(.036,.03,3.15,12),o);it.add(q);for(const Lt of[-1.48,-.45,.45,1.32]){const dt=new D(new Vt(.046,.016,8,14),c);dt.rotation.x=Math.PI/2,dt.position.y=Lt,it.add(dt)}const W=new D(new ci(.055,.24,5),c);W.position.y=-1.66,W.rotation.x=Math.PI,it.add(W);const vt=new D(new de(.11,0),l);vt.position.y=1.56,it.add(vt);const V=new Kn;V.moveTo(.02,.08),V.bezierCurveTo(-.42,.26,-.98,.16,-1.38,-.34),V.bezierCurveTo(-1.02,-.08,-.52,-.05,0,-.14),V.closePath();const $=new jn(V,{depth:.032,bevelEnabled:!0,bevelThickness:.016,bevelSize:.014,bevelSegments:2,curveSegments:22});$.translate(0,0,-.016);const E=new D($,o);E.position.set(0,1.44,0),it.add(E);const ct=new di([new R(-.02,1.31,0),new R(-.46,1.38,0),new R(-.96,1.33,0),new R(-1.38,1.1,0)]),nt=new D(new je(ct,28,.018,6,!1),new Ut({color:e}));it.add(nt);const pt=new di([new R(.02,1.52,0),new R(-.48,1.66,0),new R(-1.02,1.54,0),new R(-1.38,1.1,0)]),ot=new D(new je(pt,28,.024,8,!1),c);it.add(ot),s.add(it)}return s.scale.setScalar(t),s.userData={oilMat:a,heart:tt,cloak:Y},s}buildMuralBackdrop(t,e=26,i=14.5,n=P.gold){const s=new Yt,a=this.loadTexture(t),o=new D(new ye(e,i),new Ut({map:a,color:16777215}));s.add(o);const l=this.pbr.carvedGold({repeatX:6,repeatY:1,emissiveIntensity:.14}),c=this.pbr.burnishedGold({emissiveIntensity:.16,roughness:.18}),h=this.pbr.obsidianMasonry({repeatX:1,repeatY:4}),d=.54,u=.18,f=(g,p,y,x,_,L,T)=>{const A=new D(new Bt(g,p,y),T);A.position.set(x,_,L),s.add(A)};f(e+d*2.4,d,.85,0,i/2+d/2,.18,l),f(e+d*2.8,.24,1.15,0,i/2+d+.12,.28,c),f(e+d*2.4,d,.85,0,-i/2-d/2,.18,l),f(d,i+d,.85,-e/2-d/2,0,.18,l),f(d,i+d,.85,e/2+d/2,0,.18,l),f(e+u,u,.35,0,i/2-u*.2,.16,c),f(e+u,u,.35,0,-i/2+u*.2,.16,c),f(u,i,.35,-e/2+u*.2,0,.16,c),f(u,i,.35,e/2-u*.2,0,.16,c);for(const g of[-1,1]){const p=g*(e/2+d+.72),y=new D(new Gt(.42,.52,i+2.8,12),h);y.position.set(p,0,.35),s.add(y);const x=new D(new Gt(.76,.44,.72,8),l);x.position.set(p,i/2+.85,.35);const _=new D(new Gt(.56,.78,.85,8),l);_.position.set(p,-i/2-.85,.35),s.add(x,_);for(const M of[-1,1]){const F=new D(new de(.32,0),c);F.position.set(g*(e/2+d*.5),M*(i/2+d*.5),.65),s.add(F)}const L=p-g*.05,T=i*.08,A=new D(new Gt(.18,.08,.28,10),c);A.position.set(L,T,1.02);const I=this.pbr.makeGlowSprite(16763238,1.65,.88);I.position.set(L,T+.36,1.06),this.flickerSprites.push({sprite:I,baseScale:1.65,phase:g*2.1+e*.3});const b=this.pbr.makeGlowSprite(n,2.3,.26);b.position.set(L,T+.36,.98),s.add(A,I,b)}const m=new D(new Vt(.68,.1,10,24),c);m.position.set(0,i/2+d+.65,.38);const v=new D(new de(.36,0),this.pbr.facetedCrystal({color:n,opacity:.95,emissive:n,emissiveIntensity:.8}));return v.position.copy(m.position),s.add(m,v),s}setMode(t){this.activeMode&&this.activeMode.dispose&&this.activeMode.dispose(),this.clearModeRoot(),this.clearParticles(),this.shakeAmp=0,this.fovOffset=0,this.hitStop=0,this.baseFov=62,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.keys.clear(),this.activeMode=t,this.activeMode&&this.activeMode.init&&this.activeMode.init(this.modeRoot)}registerFlickerLight(t,{amp:e=.16,jitter:i=.045,warmShift:n=.04,phase:s=0,trackPosition:a=!0}={}){return t&&(this.flickerLights.push({light:t,baseIntensity:t.intensity,baseColor:t.color.clone(),basePos:t.position.clone(),amp:e,jitter:i,warmShift:n,phase:s,trackPosition:a}),t)}_updateAmbientAnimations(t){for(const e of this.flickerLights){const i=e.phase,n=Math.sin(t*7.6+i)*.52+Math.cos(t*15.2+i*1.85)*.31+Math.sin(t*26.8+i*.72)*.17;e.light.intensity=Math.max(.1,e.baseIntensity*(1+n*e.amp)),e.warmShift>0&&e.light.color.setRGB(e.baseColor.r,Math.max(0,Math.min(1,e.baseColor.g+n*e.warmShift)),Math.max(0,Math.min(1,e.baseColor.b+n*e.warmShift*.55))),e.trackPosition&&e.jitter>0&&e.light.position.set(e.basePos.x+Math.sin(t*6.4+i)*e.jitter,e.basePos.y+Math.cos(t*11.3+i)*e.jitter*.6,e.basePos.z+Math.cos(t*5.3+i)*e.jitter)}for(const e of this.flickerSprites){const i=.9+Math.sin(t*9.4+e.phase)*.07+Math.cos(t*17.8+e.phase*1.6)*.04;e.sprite.scale.set(e.baseScale*i,e.baseScale*i*1.07,1)}for(const e of this.animatedRelics)e.halo&&(e.halo.rotation.z=t*.58+e.phase),e.cape&&(e.cape.rotation.x=Math.sin(t*2.4+e.phase)*.075+.03,e.cape.rotation.z=Math.cos(t*1.8+e.phase)*.035)}clearModeRoot(){for(this.flickerLights.length=0,this.flickerSprites.length=0,this.animatedRelics.length=0;this.modeRoot.children.length;){const t=this.modeRoot.children[0];this.modeRoot.remove(t),t.traverse(e=>{if(e.geometry&&e.geometry!==this.sharedShardGeo&&e.geometry!==this.sharedSparkGeo&&e.geometry.dispose(),e.material){const i=Array.isArray(e.material)?e.material:[e.material];for(const n of i)n&&typeof n.dispose=="function"&&n.dispose()}})}}start(){if(this._rafId!==null)return;this._lastTime=performance.now();const t=e=>{this._rafId=requestAnimationFrame(t);const i=Math.min(.05,Math.max(.001,(e-this._lastTime)/1e3));this._lastTime=e,this.audio.tick(i),this.host.tick(i),this.onBeforeTick&&this.onBeforeTick(i),this.paused||(this.hitStop>0?this.hitStop=Math.max(0,this.hitStop-i):(this.elapsed+=i,this.activeMode&&this.activeMode.update&&this.activeMode.update(i,this.elapsed),this._updateAmbientAnimations(this.elapsed),this._updateParticles(i))),this.fovOffset*=Math.pow(.015,i);const n=this.baseFov+this.fovOffset;Math.abs(this.camera.fov-n)>.02&&(this.camera.fov=n,this.camera.updateProjectionMatrix());const s=this.camera.position.clone(),a=this.camera.rotation.z;this.shakeAmp>.002?(this.camera.position.x+=(Math.random()-.5)*this.shakeAmp,this.camera.position.y+=(Math.random()-.5)*this.shakeAmp,this.camera.rotation.z+=(Math.random()-.5)*this.shakeAmp*.08,this.shakeAmp*=Math.pow(.0012,i)):this.shakeAmp=0,this.state.data.settings.bloom?this.composer.render():this.renderer.render(this.scene,this.camera),this.camera.position.copy(s),this.camera.rotation.z=a};this._rafId=requestAnimationFrame(t)}_updateParticles(t){for(let e=this.particles.length-1;e>=0;e--){const i=this.particles[e];if(i.age+=t,i.age>=i.life){this.vfxRoot.remove(i.mesh),i.mat.dispose(),this.particles.splice(e,1);continue}i.vel.y-=i.gravity*t,i.mesh.position.addScaledVector(i.vel,t),i.mesh.rotation.x+=i.rot.x*t,i.mesh.rotation.y+=i.rot.y*t,i.mesh.rotation.z+=i.rot.z*t;const n=1-i.age/i.life;i.mat.opacity=n,i.mesh.scale.multiplyScalar(.992)}}}function ir(r,t=.22){if(!Number.isFinite(r))return 0;const e=Math.abs(r);if(e<=t)return 0;const i=(e-t)/(1-t);return Math.sign(r)*Math.min(1,i)}function Eg(r,t,e=36){const i=Math.abs(r),n=Math.abs(t);return Math.max(i,n)<e?null:i>=n?r>0?"right":"left":t<0?"up":"down"}class Tg{constructor(t,e){this.engine=t,this.app=e,this.deckEl=document.getElementById("touch-deck"),this.padBadge=document.getElementById("hud-pad-badge"),this.currentModeKey="",this.heldVirtualKeys=new Set,this.prevButtons=[],this.prevStickX=0,this.connectedPadIndex=-1,this.swipeStart=null,this._bindSwipe(),this._bindGamepadEvents(),this.refreshVisibility()}isTouchDevice(){var t;return typeof window>"u"?!1:((t=window.matchMedia)==null?void 0:t.call(window,"(pointer: coarse)").matches)||navigator.maxTouchPoints>0&&window.innerWidth<=1024}shouldShowDeck(){const t=this.engine.state.data.settings.touchDeck,e=this.engine.state.data.mode;return e==="title"||e==="victory"?!1:t==="on"?!0:t==="off"?!1:this.isTouchDevice()}_bindSwipe(){const t=this.engine.canvas;t&&(t.addEventListener("touchstart",e=>{if(e.touches.length!==1)return;const i=e.touches[0];this.swipeStart={x:i.clientX,y:i.clientY,time:performance.now()}},{passive:!0}),t.addEventListener("touchend",e=>{if(!this.swipeStart||!e.changedTouches.length)return;const i=e.changedTouches[0],s=performance.now()-this.swipeStart.time<480?Eg(i.clientX-this.swipeStart.x,i.clientY-this.swipeStart.y,34):null;if(this.swipeStart=null,!s||this.engine.paused)return;const a=this.engine.state.data.mode;a==="chase"?s==="left"?this._tapKey("KeyA"):s==="right"?this._tapKey("KeyD"):s==="up"?this._tapKey("Space"):s==="down"&&this._tapKey("KeyE"):a==="boss"&&(s==="left"?this._tapKey("KeyA"):s==="right"?this._tapKey("KeyD"):s==="up"?this._tapKey("Space"):s==="down"&&this._tapKey("KeyS"))},{passive:!0}))}_bindGamepadEvents(){window.addEventListener("gamepadconnected",t=>{this.connectedPadIndex=t.gamepad.index,this._updatePadBadge(!0,t.gamepad.id),this.rumble(.25,.45,110)}),window.addEventListener("gamepaddisconnected",t=>{this.connectedPadIndex===t.gamepad.index&&(this.connectedPadIndex=-1,this._updatePadBadge(!1,""))})}_updatePadBadge(t,e=""){this.padBadge&&(this.padBadge.classList.toggle("hidden",!t),this.padBadge.title=t?`Gamepad connected: ${e}`:"")}rumble(t=.5,e=.4,i=120){if(this.connectedPadIndex<0||!navigator.getGamepads)return;const n=navigator.getGamepads()[this.connectedPadIndex],s=n==null?void 0:n.vibrationActuator;s&&typeof s.playEffect=="function"&&s.playEffect("dual-rumble",{startDelay:0,duration:i,strongMagnitude:Math.min(1,Math.max(0,t)),weakMagnitude:Math.min(1,Math.max(0,e))}).catch(()=>{})}_tapKey(t){if(this.engine.audio.unlock(),this.engine.host.isFmvActive()&&(t==="Space"||t==="Enter")){this.engine.host.skipFmv();return}const e={code:t,preventDefault(){}};this.engine.activeMode&&this.engine.activeMode.onKeyDown&&!this.engine.paused&&this.engine.activeMode.onKeyDown(e)}_setHoldKey(t,e){e?(this.heldVirtualKeys.add(t),this.engine.keys.add(t)):(this.heldVirtualKeys.delete(t),this.engine.keys.delete(t))}releaseAllVirtual(){for(const t of this.heldVirtualKeys)this.engine.keys.delete(t);this.heldVirtualKeys.clear()}refreshVisibility(){if(!this.deckEl)return;const t=this.shouldShowDeck();if(this.deckEl.classList.toggle("hidden",!t),!t){this.releaseAllVirtual();return}const e=this.engine.state.data.mode;e!==this.currentModeKey&&(this.currentModeKey=e,this.releaseAllVirtual(),this._renderDeck(e))}_renderDeck(t){this.deckEl&&(t==="chase"?this.deckEl.innerHTML=`
        <div class="td-cluster td-left">
          <button class="td-btn td-cyan" data-tap="KeyA" type="button">◀<span>LANE</span></button>
          <button class="td-btn td-cyan" data-tap="KeyD" type="button">▶<span>LANE</span></button>
        </div>
        <div class="td-cluster td-right">
          <button class="td-btn td-lime" data-tap="Space" type="button">▲<span>JUMP</span></button>
          <button class="td-btn td-gold" data-tap="KeyE" type="button">⚡<span>PARRY</span></button>
        </div>
      `:t==="escape"?this.deckEl.innerHTML=`
        <div class="td-dpad td-left">
          <button class="td-btn td-sm td-up" data-hold="KeyW" type="button">▲</button>
          <button class="td-btn td-sm td-lt" data-hold="KeyA" type="button">◀</button>
          <button class="td-btn td-sm td-dn" data-hold="KeyS" type="button">▼</button>
          <button class="td-btn td-sm td-rt" data-hold="KeyD" type="button">▶</button>
        </div>
        <div class="td-cluster td-right td-col">
          <div class="td-row">
            <button class="td-btn td-sm td-cyan" data-hold="KeyQ" type="button">⟲</button>
            <button class="td-btn td-sm td-cyan" data-hold="KeyE" type="button">⟳</button>
          </div>
          <div class="td-row">
            <button class="td-btn td-gold" data-hold="ShiftLeft" type="button">⚡<span>DASH</span></button>
            <button class="td-btn td-mag" data-tap="Space" type="button">✦<span>FLASH</span></button>
          </div>
        </div>
      `:t==="boss"?this.deckEl.innerHTML=`
        <div class="td-cluster td-left">
          <button class="td-btn td-cyan" data-tap="KeyA" type="button">◀ A<span>DEFLECT</span></button>
          <button class="td-btn td-gold" data-tap="KeyS" type="button">◆ S<span>DEFLECT</span></button>
          <button class="td-btn td-mag" data-tap="KeyD" type="button">▶ D<span>DEFLECT</span></button>
        </div>
        <div class="td-cluster td-right">
          <button class="td-btn td-lime" data-tap="Space" type="button">✦<span>SHIELD / NOVA</span></button>
        </div>
      `:t==="foyer"?this.deckEl.innerHTML=`
        <div class="td-cluster td-left">
          <button class="td-btn td-sm td-cyan" data-hold="KeyA" type="button">◀</button>
          <button class="td-btn td-sm td-gold" data-hold="KeyW" type="button">▲</button>
          <button class="td-btn td-sm td-gold" data-hold="KeyS" type="button">▼</button>
          <button class="td-btn td-sm td-cyan" data-hold="KeyD" type="button">▶</button>
        </div>
        <div class="td-hint-pill td-right">TAP ANY 3D PORTAL</div>
      `:this.deckEl.innerHTML=`
        <div class="td-cluster td-left">
          <button class="td-btn td-sm td-cyan" data-tap="KeyH" type="button">◉<span>HINT</span></button>
          <button class="td-btn td-sm td-lime" data-tap="KeyE" type="button">⚡<span>OD</span></button>
          <button class="td-btn td-sm td-gold" data-tap="KeyR" type="button">↻<span>RESET</span></button>
        </div>
      `,this.deckEl.querySelectorAll("[data-tap]").forEach(e=>{const i=e.dataset.tap;e.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),e.classList.add("pressed"),this._tapKey(i)});const n=()=>e.classList.remove("pressed");e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",n)}),this.deckEl.querySelectorAll("[data-hold]").forEach(e=>{const i=e.dataset.hold;e.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),this.engine.audio.unlock(),e.classList.add("pressed"),this._setHoldKey(i,!0)});const n=()=>{e.classList.remove("pressed"),this._setHoldKey(i,!1)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",n)}))}tick(t){if(this.refreshVisibility(),!navigator.getGamepads)return;const e=navigator.getGamepads();let i=this.connectedPadIndex>=0?e[this.connectedPadIndex]:null;if(!i){for(const h of e)if(h&&h.connected){i=h,this.connectedPadIndex=h.index,this._updatePadBadge(!0,h.id);break}}if(!i)return;const n=h=>{var d;return!!((d=i.buttons[h])!=null&&d.pressed&&!this.prevButtons[h])},s=h=>{var d;return!!((d=i.buttons[h])!=null&&d.pressed)},a=ir(i.axes[0]||0,.24),o=ir(i.axes[1]||0,.24),l=ir(i.axes[2]||0,.24),c=ir(i.axes[3]||0,.24);if(n(9)&&this.engine.state.data.mode!=="title"&&this.app.togglePause(),this.engine.host.isFmvActive()&&(n(0)||n(1)))this.engine.host.skipFmv();else if(!this.engine.paused){const h=this.engine.state.data.mode;h==="title"&&n(0)?(this.engine.audio.unlock(),this.app.enterFoyer(!0)):h==="foyer"?(this._setHoldKey("KeyW",o<-.25||s(12)),this._setHoldKey("KeyS",o>.25||s(13)),this._setHoldKey("KeyA",a<-.25||s(14)),this._setHoldKey("KeyD",a>.25||s(15)),(Math.abs(l)>.05||Math.abs(c)>.05)&&(this.engine.pointer.x=Math.max(-1,Math.min(1,l)),this.engine.pointer.y=Math.max(-1,Math.min(1,-c)))):h==="chase"?((a<-.55&&this.prevStickX>=-.55||n(14))&&this._tapKey("KeyA"),(a>.55&&this.prevStickX<=.55||n(15))&&this._tapKey("KeyD"),(n(0)||n(12))&&this._tapKey("Space"),(n(2)||n(5)||n(7))&&this._tapKey("KeyE")):h==="escape"?(this._setHoldKey("KeyW",o<-.22||s(12)),this._setHoldKey("KeyS",o>.22||s(13)),this._setHoldKey("KeyA",a<-.22||s(14)),this._setHoldKey("KeyD",a>.22||s(15)),this._setHoldKey("ShiftLeft",s(4)||s(6)),this.engine.activeMode&&typeof this.engine.activeMode.yaw=="number"&&Math.abs(l)>.05&&(this.engine.activeMode.yaw-=l*2.8*t),(n(0)||n(2)||n(5))&&this._tapKey("Space")):h==="boss"?((n(4)||n(2)||n(14))&&this._tapKey("KeyA"),(n(0)||n(12)||n(13))&&this._tapKey("KeyS"),(n(5)||n(1)||n(15))&&this._tapKey("KeyD"),(n(3)||n(6)||n(7))&&this._tapKey("Space")):h==="puzzle"&&(n(3)&&this._tapKey("KeyH"),(n(2)||n(5))&&this._tapKey("KeyE"),n(1)&&this._tapKey("KeyR"),n(0)&&this._tapKey("Space"))}this.prevStickX=a,this.prevButtons=i.buttons.map(h=>!!h.pressed)}}function Xl(r,t){const e=r*.5,i=t*.5,n=-i+t*.57,s=new Kn;s.moveTo(-e,-i),s.lineTo(e,-i),s.lineTo(e,n);const a=20;for(let o=1;o<=a;o++){const l=o/a,h=Math.min(1,Math.max(0,(1-Math.pow(l,1.65))*(1+.12*Math.sin(l*Math.PI))))*e,d=n+l*(i-n);s.lineTo(h,d)}for(let o=a-1;o>=0;o--){const l=o/a,h=-Math.min(1,Math.max(0,(1-Math.pow(l,1.65))*(1+.12*Math.sin(l*Math.PI))))*e,d=n+l*(i-n);s.lineTo(h,d)}return s.closePath(),s}function Yl(r,t,e=0){const i=r*.5,n=t*.5,s=-n+t*.57,a=[],o=16;a.push(new R(-i,-n,e)),a.push(new R(-i,s*.4,e));for(let l=0;l<=o;l++){const c=l/o,h=Math.min(1,Math.max(0,(1-Math.pow(c,1.65))*(1+.12*Math.sin(c*Math.PI))));a.push(new R(-h*i,s+c*(n-s),e))}for(let l=o-1;l>=0;l--){const c=l/o,h=Math.min(1,Math.max(0,(1-Math.pow(c,1.65))*(1+.12*Math.sin(c*Math.PI))));a.push(new R(h*i,s+c*(n-s),e))}return a.push(new R(i,s*.4,e)),a.push(new R(i,-n,e)),new di(a,!1,"centripetal",.25)}function Ag(r,t,e){const i=r.attributes.position,n=new Float32Array(i.count*2);for(let s=0;s<i.count;s++)n[s*2]=(i.getX(s)+t*.5)/t,n[s*2+1]=(i.getY(s)+e*.5)/e;r.setAttribute("uv",new Xe(n,2))}class ql{constructor(t,{isTitleBackdrop:e=!1,onSelectWing:i,onEnterFinalVault:n}={}){this.engine=t,this.isTitleBackdrop=e,this.onSelectWing=i,this.onEnterFinalVault=n,this.portals=[],this.vaultDoor=null,this.shadersToTick=[],this.godRays=[],this.sentinels=[],this.flames=[],this.flameSprites=[],this.chandeliers=[],this.dustPoints=null,this.eyeGroup=null,this.hoveredWing=null,this.glideTarget=null,this.glideProgress=0,this.camPos=new R(0,4.15,14),this.camYaw=0,this.camPitch=.05,this.tooltipEl=document.getElementById("foyer-tooltip")}init(t){this.root=t;const e=this.engine.pbr;this.engine.scene.background=new Ft(262667),this.engine.scene.fog=new Ze(459285,.0145),this.engine.baseFov=this.isTitleBackdrop?56:60;const i=new Mr(4924074,1443108,.72);t.add(i);const n=new _u(16766080,185,52,Math.PI*.42,.58,1.25);n.position.set(0,16.5,9.5),n.target.position.set(0,2,-4.5),t.add(n,n.target),this.engine.registerFlickerLight(n,{amp:.08,jitter:.03,warmShift:.02,phase:.2});const s=new ie(16758861,56,30,1.5);s.position.set(-7.6,10.6,2.4);const a=new ie(16758861,56,30,1.5);a.position.set(7.6,10.6,2.4);const o=new ie(16762980,28,16,1.6);o.position.set(0,1.65,-.4),t.add(s,a,o),this.engine.registerFlickerLight(s,{amp:.18,jitter:.06,warmShift:.04,phase:.6}),this.engine.registerFlickerLight(a,{amp:.18,jitter:.06,warmShift:.04,phase:2.9}),this.engine.registerFlickerLight(o,{amp:.22,jitter:.05,warmShift:.045,phase:1.7});const l=new ie(35071,46,38,1.45);l.position.set(-14,7.8,-5.5);const c=new ie(11534591,48,40,1.4);c.position.set(0,13,-14.5);const h=new ie(16711816,42,38,1.45);h.position.set(14,7.8,-5.5),t.add(l,c,h);const d=e.carvedGold({repeatX:2,repeatY:2,emissiveIntensity:.14}),u=e.carvedGold({repeatX:6,repeatY:1,emissiveIntensity:.14}),f=e.burnishedGold({emissiveIntensity:.15,roughness:.18}),m=e.obsidianMasonry({repeatX:2,repeatY:6,emissiveIntensity:.14}),v=e.obsidianMarble({repeatX:2,repeatY:2,emissiveIntensity:.16}),g=e.royalVelvet({color:5636122,sheenColor:16720486,emissive:1900552,emissiveIntensity:.25}),p=this.engine.loadTexture("./assets/pbr/foyer_cathedral_backdrop.jpg"),y=new D(new Gt(28.5,28.5,29.5,48,1,!0,Math.PI*.56,Math.PI*.88),new Ut({map:p,color:14471167,side:Be,fog:!1}));y.position.set(0,11.4,-1.2),t.add(y);const x=e.corridorGothicWall({repeatX:2,repeatY:1,emissiveIntensity:1.05});for(const q of[-1,1]){const W=new D(new ye(24,15.5),x);W.position.set(q*20.5,7.4,2.8),W.rotation.y=q*-Math.PI*.42,t.add(W)}const _=_i({tileScale:.46,accentA:P.cyan,accentB:P.ultraviolet,pulseSpeed:.85});this.shadersToTick.push(_);const L=new D(new _s(30,72),_);L.rotation.x=-Math.PI/2,L.receiveShadow=!0,t.add(L);for(const[q,W]of[[4.35,4.44],[6.8,6.86],[10.4,10.46]]){const vt=new D(new ni(q,W,72),f);vt.rotation.x=-Math.PI/2,vt.position.set(0,.015,-1.6),t.add(vt)}for(let q=0;q<12;q++){const W=q/12*Math.PI*2,vt=new D(new ye(.055,6),f);vt.rotation.x=-Math.PI/2,vt.rotation.z=-W,vt.position.set(Math.sin(W)*7.4,.014,-1.6+Math.cos(W)*7.4),t.add(vt)}const T=[[4.25,4.55,.16,.08],[3.65,3.92,.18,.25],[3.15,3.38,.16,.42]];for(const[q,W,vt,V]of T){const $=new D(new Gt(q,W,vt,48),v);$.position.set(0,V,-1.6),$.receiveShadow=!0;const E=new D(new Vt(q+.02,.042,12,64),f);E.rotation.x=Math.PI/2,E.position.set(0,V+vt*.5,-1.6),t.add($,E)}for(let q=0;q<6;q++){const W=q/6*Math.PI*2+Math.PI/6,vt=Math.cos(W)*4.05,V=Math.sin(W)*4.05-1.6,$=new D(new Gt(.11,.19,.58,10),d);$.position.set(vt,.45,V);const E=new D(new Gt(.24,.1,.16,12),f);E.position.set(vt,.78,V);const ct=e.makeGlowSprite(16763750,.92,.85);ct.position.set(vt,1.02,V),ct.userData={baseScale:.92,phase:q*1.3},this.flameSprites.push(ct),t.add($,E,ct)}const A=[.08,.18,.28,.38,.62,.72,.82,.92].map(q=>Math.PI*q);for(let q=0;q<A.length;q++){const W=A[q],vt=17.6,V=Math.cos(W)*vt,$=-Math.sin(W)*vt+1.4,E=new Yt;E.position.set(V,0,$);const ct=new D(new Gt(.54,.68,19.2,16),m);ct.position.y=9.6,E.add(ct);for(let C=0;C<4;C++){const S=C/4*Math.PI*2+Math.PI/4,B=new D(new Gt(.065,.075,18.2,8),f);B.position.set(Math.cos(S)*.58,9.5,Math.sin(S)*.58),E.add(B)}const nt=new D(new Gt(.84,1.04,1.25,8),d);nt.position.y=.62;const pt=new D(new Gt(1.18,.6,1.15,8),d);pt.position.y=18.6;const ot=new D(new Vt(.68,.07,10,20),f);ot.rotation.x=Math.PI/2,ot.position.y=6.2,E.add(nt,pt,ot),t.add(E);const Lt=new di([new R(V,18.6,$),new R(V*.62,22.8,$*.62-.5),new R(0,25,-1.6)]),dt=new D(new je(Lt,20,.16,8,!1),u);t.add(dt)}const I=this.engine.loadTexture("./assets/plates/foyer_rose_window.jpg"),b=new D(new _s(6.8,72),new Ut({map:I,color:16051455}));b.position.set(0,12.2,-16.8),t.add(b);const M=new D(new Vt(7.05,.42,20,72),u);M.position.copy(b.position);const F=new D(new Vt(6.65,.14,14,72),f);F.position.set(0,12.2,-16.6);const H=e.makeGlowSprite(8139775,18.5,.18);H.position.set(0,12.2,-17.1),t.add(M,F,H);const z=[[16765562,.085,-3.6,-.18],[4491519,.075,-1.2,-.06],[11814143,.075,1.2,.06],[16765562,.085,3.6,.18]];for(const[q,W,vt,V]of z){const $=Zc(q,W);this.godRays.push($);const E=new D(new ye(5.6,24),$);E.position.set(vt,8.2,-7.8),E.rotation.x=-.6,E.rotation.z=V,t.add(E)}const j=[new k(.055,0),new k(.04,.15),new k(.065,.45),new k(.032,.78),new k(.052,1.05)],tt=new Ui(j,8);for(const q of[-1,1]){const vt=[],V=[];for(let ct=0;ct<20;ct++){const nt=ct/19,pt=Math.PI*(.14+nt*.355),ot=14.3-nt*2.15,Lt=q*Math.cos(pt)*ot,dt=-Math.sin(pt)*ot+1.6,C=nt*6.9+.2,S=q*(pt-Math.PI/2),B=new D(new Bt(2.75,.44,1.22),v);B.position.set(Lt,C,dt),B.rotation.y=S,t.add(B);const K=new D(new Bt(2.8,.06,.08),f);K.position.set(Lt,C+.21,dt),K.rotation.y=S,K.translateZ(.59),t.add(K);const st=new D(new Bt(1.38,.465,1.25),g);st.position.set(Lt,C+.005,dt),st.rotation.y=S,t.add(st);const J=new D(new Gt(.022,.022,1.54,6),f);J.position.set(Lt,C+.245,dt),J.rotation.y=S,J.rotation.z=Math.PI/2,t.add(J);const Mt=Lt-q*Math.cos(pt)*1.18,gt=dt+Math.sin(pt)*1.18,wt=Lt+q*Math.cos(pt)*1.18,qt=dt-Math.sin(pt)*1.18;if(vt.push(new R(Mt,C+1.24,gt)),V.push(new R(wt,C+1.24,qt)),ct%2===0||ct===19){const lt=new D(tt,f);lt.position.set(Mt,C+.2,gt),t.add(lt)}if(ct===0){const lt=new D(new Gt(.16,.22,1.45,10),d);lt.position.set(Mt,C+.72,gt);const Et=e.makeGlowSprite(16764526,.95,.9);Et.position.set(Mt,C+1.62,gt),Et.userData={baseScale:.95,phase:q*2.1},this.flameSprites.push(Et),t.add(lt,Et)}}const $=new D(new je(new di(vt),36,.068,10,!1),f),E=new D(new je(new di(V),36,.062,10,!1),f);t.add($,E)}const Z=new D(new Bt(10.6,.68,3.8),v);Z.position.set(0,7.05,-12);const rt=new D(new Bt(11,.24,4.1),u);rt.position.set(0,7.45,-12);const Y=new D(new Bt(10.8,.11,.16),f);Y.position.set(0,8.48,-10.12),t.add(Z,rt,Y);for(let q=-5;q<=5;q++){const W=new D(tt,f);W.position.set(q*1,7.46,-10.12),t.add(W)}const mt=this.engine.state.allSealsBroken(),_t=this.engine.buildEyeOfVorath(1.62,{irisA:mt?P.emerald:P.crimson,irisB:mt?P.gold:P.ultraviolet});_t.position.set(0,10.1,-13.1),_t.userData.isVaultDoor=!0,t.add(_t),this.vaultDoor=_t,this.shadersToTick.push(_t.userData.eyeMat,_t.userData.oilMat),Ce.forEach((q,W)=>{const V=this.engine.state.data.sealsBroken.includes(q.id)?P.gold:q.accent,$=new D(new de(.25,0),e.facetedCrystal({color:V,opacity:.96,emissive:V,emissiveIntensity:.95}));$.position.set((W-(Ce.length-1)/2)*1.56,8.85,-10.12),$.userData.phase=W*1.4,this.flames.push($);const E=e.makeGlowSprite(V,.85,.55);E.position.copy($.position),E.userData={baseScale:.85,phase:W*1.7},this.flameSprites.push(E),t.add($,E)}),this.eyeGroup=this.engine.buildEyeOfVorath(1.38,{irisA:P.cyan,irisB:P.magenta}),this.eyeGroup.position.set(0,3.38,-1.6),t.add(this.eyeGroup),this.shadersToTick.push(this.eyeGroup.userData.eyeMat,this.eyeGroup.userData.oilMat);const xt=3.22,Pt=5.08,Jt=Xl(xt-.06,Pt-.08),et=new yo(Jt,24);Ag(et,xt-.06,Pt-.08);const ut=Yl(xt+.04,Pt+.04,.06),Ct=Yl(xt+.44,Pt+.44,.02),ft=new je(ut,56,.085,12,!1),it=new je(Ct,56,.145,14,!1);this.portals=[];for(const q of Ce){const W=new Yt;W.position.set(q.portalPos[0],q.portalPos[1]+.08,q.portalPos[2]),W.rotation.y=q.portalRotY,W.add(new D(it,d)),W.add(new D(ft,f));const vt=new jn(Xl(xt+.56,Pt+.52),{depth:.36,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});vt.translate(0,0,-.44),W.add(new D(vt,m));for(const J of[-1,1]){const Mt=J*(xt*.5+.25),gt=new D(new Gt(.15,.2,Pt*.62,12),m);gt.position.set(Mt,-Pt*.19,.06);const wt=new D(new Gt(.28,.16,.28,8),f);wt.position.set(Mt,Pt*.12,.06);const qt=new D(new Gt(.22,.29,.32,8),d);qt.position.set(Mt,-Pt*.48,.06),W.add(gt,wt,qt);const lt=new D(new Gt(.03,.03,.34,6),f);lt.rotation.x=Math.PI/2,lt.position.set(Mt,Pt*.14,.24);const Et=new D(new Gt(.09,.04,.14,8),f);Et.position.set(Mt,Pt*.16,.39);const zt=new D(new Gt(.032,.036,.22,8),new me({color:16773058,emissive:16755234,emissiveIntensity:.35,roughness:.6}));zt.position.set(Mt,Pt*.2,.39),W.add(lt,Et,zt);const Ht=e.makeGlowSprite(16765030,.68,.92);Ht.position.set(Mt,Pt*.255,.41),Ht.userData={baseScale:.68,phase:q.portalPos[0]*.7+J*1.9},this.flameSprites.push(Ht),W.add(Ht);const Rt=new D(new de(.08,0),e.facetedCrystal({color:q.accent,opacity:.95,emissive:q.accent,emissiveIntensity:.9}));Rt.position.set(Mt,Pt*.12,.24),W.add(Rt)}const V=Pt*.5+.28,$=new D(new ci(.17,.72,6),f);$.position.set(0,V+.32,.04);const E=new D(new Vt(.2,.045,8,16),f);E.position.set(0,V+.04,.06);const ct=new D(new de(.2,0),e.facetedCrystal({color:q.accent,opacity:.96,emissive:q.accent,emissiveIntensity:1}));ct.position.set(0,V+.04,.14);const nt=e.makeGlowSprite(q.accent,.85,.52);nt.position.set(0,V+.04,.18),nt.userData={baseScale:.85,phase:q.portalPos[0]},this.flameSprites.push(nt),W.add($,E,ct,nt);const pt=new D(new Bt(xt+1.18,.22,1.38),v);pt.position.set(0,-Pt*.5-.15,.16);const ot=new D(new Bt(xt+.86,.14,1.04),d);ot.position.set(0,-Pt*.5+.01,.12),W.add(pt,ot);const Lt=this.engine.loadTexture(q.mural),dt=new D(et,new Ut({map:Lt,color:16777215}));dt.position.z=-.04,W.add(dt);const C=this.engine.loadVideoTexture(q.fmv,q.mural),S=this.engine.state.data.sealsBroken.includes(q.id),B=Sg(C,q.accent);B.uniforms.uCleared.value=S?1:0,this.shadersToTick.push(B);const K=new D(new ye(xt,Pt),B);K.position.z=.01,K.userData={wing:q,holoMat:B,group:W},W.add(K);const st=new ie(q.accent,11,8.5,1.9);if(st.position.set(0,.2,1.45),W.add(st),S){const J=new D(new Vt(1.12,.045,12,48),f);J.position.set(0,.15,.18),W.add(J)}t.add(W),this.portals.push({wing:q,mesh:K,holoMat:B,group:W,hoverVal:0})}for(const q of[-7.6,7.6]){const W=new Yt;W.position.set(q,11.4,2.2);const vt=new D(new Gt(.038,.038,12,8),f);vt.position.y=6.2;const V=new D(new Gt(.1,.18,2.4,12),d);V.position.y=.4;const $=new D(new de(.28,0),e.facetedCrystal({color:16766720,opacity:.92,emissive:16750848,emissiveIntensity:.45}));$.position.y=-.95,W.add(vt,V,$);for(const[E,ct,nt]of[[2.15,-.1,8],[1.28,.85,6]]){const pt=new D(new Vt(E,.072,12,40),d);pt.rotation.x=Math.PI/2,pt.position.y=ct,W.add(pt);for(let ot=0;ot<nt;ot++){const Lt=ot/nt*Math.PI*2,dt=Math.cos(Lt)*E,C=Math.sin(Lt)*E,S=new D(new Gt(.02,.02,E,6),f);S.position.set(dt*.5,ct+.16,C*.5),S.rotation.z=Math.PI/2,S.rotation.y=-Lt,W.add(S);const B=new D(new Gt(.038,.044,.34,8),new me({color:16773316,emissive:16755234,emissiveIntensity:.3,roughness:.65}));B.position.set(dt,ct+.22,C),W.add(B);const K=e.makeGlowSprite(16765552,.72,.92);K.position.set(dt,ct+.48,C),K.userData={baseScale:.72,phase:ot*1.1+q+ct},this.flameSprites.push(K),W.add(K)}}t.add(W),this.chandeliers.push(W)}for(const q of[-1,1]){const W=this.engine.buildOilSlickSkeleton({scale:1.12,eyeColor:q<0?P.cyan:P.magenta,withScythe:!0,capeColor:q<0?P.cobalt:P.ultraviolet});W.position.set(q*6.85,.72,2.75),W.rotation.y=q*-.52,t.add(W),this.sentinels.push({mesh:W,side:q,baseY:.72}),this.shadersToTick.push(W.userData.oilMat)}this.dustPoints=e.makeDustField({count:260,spreadX:34,spreadY:18,spreadZ:28,zOffset:-2,size:.34,opacity:.62,colors:[16765552,16755251,16770723,55551,10306815]}),t.add(this.dustPoints),this.tooltipEl&&this.tooltipEl.classList.remove("visible")}triggerGlideToWing(t){if(this.glideTarget)return;this.glideTarget={type:"wing",wing:t,from:this.engine.camera.position.clone(),to:new R(t.portalPos[0]*.78,t.portalPos[1]+.15,t.portalPos[2]+1.4),lookAt:new R(t.portalPos[0],t.portalPos[1],t.portalPos[2]-2)},this.glideProgress=0;const e=Math.max(-.72,Math.min(.72,(t.portalPos[0]||0)/14));this.engine.audio.playSfx("burst",{volume:.65,pan:e}),this.engine.kickFov(16),this.engine.flashScreen("rgba(0, 240, 255, 0.36)",260),this.tooltipEl&&this.tooltipEl.classList.remove("visible")}onPointerMove(t,e){if(this.isTitleBackdrop||this.glideTarget)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.portals.map(s=>s.mesh),n=this.engine.raycaster.intersectObjects(i,!1);if(n.length){const s=n[0].object.userData.wing;if(this.hoveredWing=s,this.engine.canvas.style.cursor="pointer",this.tooltipEl){const a=this.engine.state.data.sealsBroken.includes(s.id),o=this.engine.state.data.wingRanks[s.id];this.tooltipEl.style.borderColor=s.accentHex,this.tooltipEl.innerHTML=`
          <div class="tt-roman" style="color:${s.accentHex}">WING ${s.roman} · ${a?`SEAL BROKEN (${o||"A"})`:"SEAL ACTIVE"}</div>
          <div class="tt-title">${s.name}: ${s.puzzleTitle}</div>
          <div class="tt-sub">${s.subtitle}</div>
          <div class="tt-cta">CLICK TO LAUNCH CORRIDOR CHASE &amp; BOSS</div>
        `,this.tooltipEl.style.left=`${Math.min(window.innerWidth-310,Math.max(20,t.clientX+20))}px`,this.tooltipEl.style.top=`${Math.min(window.innerHeight-150,Math.max(70,t.clientY-24))}px`,this.tooltipEl.classList.add("visible")}}else this.hoveredWing=null,this.engine.canvas.style.cursor="default",this.tooltipEl&&this.tooltipEl.classList.remove("visible")}onPointerDown(t,e){if(this.isTitleBackdrop||this.glideTarget)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.engine.raycaster.intersectObjects(this.portals.map(n=>n.mesh),!1);if(i.length){this.triggerGlideToWing(i[0].object.userData.wing);return}this.vaultDoor&&this.engine.state.allSealsBroken()&&this.engine.raycaster.intersectObject(this.vaultDoor,!0).length&&this.onEnterFinalVault&&(this.engine.audio.playSfx("portal",{volume:.85}),this.onEnterFinalVault())}onKeyDown(t){if(this.isTitleBackdrop||this.glideTarget)return;const e=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6"].indexOf(t.code);e!==-1&&Ce[e]&&this.triggerGlideToWing(Ce[e])}update(t,e){for(const i of this.shadersToTick)i&&i.uniforms&&i.uniforms.uTime&&(i.uniforms.uTime.value=e);for(const i of this.godRays)i.uniforms.uTime.value=e;for(const i of this.portals){const n=this.hoveredWing&&this.hoveredWing.id===i.wing.id;i.hoverVal+=((n?1:0)-i.hoverVal)*Math.min(1,t*10),i.holoMat.uniforms.uHover.value=i.hoverVal,i.group.scale.setScalar(1+i.hoverVal*.042)}if(this.eyeGroup){if(this.eyeGroup.position.y=3.38+Math.sin(e*1.25)*.16,this.eyeGroup.userData.ringOuter.rotation.z=e*.22,this.eyeGroup.userData.ringTilt.rotation.y=-e*.48,this.engine.state.data.settings.eyeTracking){const i=this.isTitleBackdrop?Math.sin(e*.65)*.48:this.engine.pointer.x,n=this.isTitleBackdrop?Math.cos(e*.48)*.32:this.engine.pointer.y;this.eyeGroup.rotation.y+=(i*.4-this.eyeGroup.rotation.y)*Math.min(1,t*6),this.eyeGroup.rotation.x+=(-n*.22-this.eyeGroup.rotation.x)*Math.min(1,t*6),this.eyeGroup.userData.eyeMat.uniforms.uLook.value.set(i,n)}this.eyeGroup.userData.eyeMat.uniforms.uPupilScale.value=.96+Math.sin(e*2.2)*.07}this.vaultDoor&&(this.vaultDoor.userData.ringOuter.rotation.z=-e*.32,this.vaultDoor.userData.ringTilt.rotation.x=.42+Math.sin(e*.9)*.22);for(const i of this.sentinels)i.mesh.position.y=i.baseY+Math.sin(e*1.55+i.side)*.12,i.mesh.rotation.y=i.side*-.52+Math.sin(e*.55+i.side)*.1,i.mesh.userData.heart&&(i.mesh.userData.heart.rotation.y=e*2.6);for(let i=0;i<this.chandeliers.length;i++)this.chandeliers[i].rotation.y=e*(i===0?.05:-.05),this.chandeliers[i].rotation.z=Math.sin(e*.6+i*2)*.015;for(const i of this.flames){const n=i.userData.phase||0;i.rotation.y=e*1.6+n;const s=.94+Math.sin(e*4.5+n)*.08;i.scale.setScalar(s)}for(const i of this.flameSprites){const n=i.userData.phase||0,s=i.userData.baseScale||.75,a=.9+Math.sin(e*9.2+n)*.07+Math.cos(e*17.3+n*1.7)*.04;i.scale.set(s*a,s*(a*1.06),1)}if(this.dustPoints&&(this.dustPoints.rotation.y=e*.018,this.dustPoints.position.y=Math.sin(e*.35)*.28),this.glideTarget){this.glideProgress=Math.min(1,this.glideProgress+t*1.95);const i=1-Math.pow(1-this.glideProgress,3);if(this.engine.camera.position.lerpVectors(this.glideTarget.from,this.glideTarget.to,i),this.engine.camera.lookAt(this.glideTarget.lookAt),this.glideProgress>=1){const n=this.glideTarget.wing;this.glideTarget=null,this.onSelectWing&&this.onSelectWing(n)}return}if(this.isTitleBackdrop){const i=Math.sin(e*.2)*.36,n=14+Math.cos(e*.28)*1.1;this.engine.camera.position.set(Math.sin(i)*n,4.35+Math.sin(e*.38)*.5,Math.cos(i)*n-.3),this.engine.camera.lookAt(0,5.2,-6.5)}else{const i=6.5*t;(this.engine.keys.has("KeyW")||this.engine.keys.has("ArrowUp"))&&(this.camPos.z-=i),(this.engine.keys.has("KeyS")||this.engine.keys.has("ArrowDown"))&&(this.camPos.z+=i),(this.engine.keys.has("KeyA")||this.engine.keys.has("ArrowLeft"))&&(this.camPos.x-=i),(this.engine.keys.has("KeyD")||this.engine.keys.has("ArrowRight"))&&(this.camPos.x+=i),this.camPos.x=Math.max(-7.5,Math.min(7.5,this.camPos.x)),this.camPos.z=Math.max(4.8,Math.min(14.6,this.camPos.z));const n=-this.engine.pointer.x*.3,s=this.engine.pointer.y*.13;this.camYaw+=(n-this.camYaw)*Math.min(1,t*4.5),this.camPitch+=(s-this.camPitch)*Math.min(1,t*4.5),this.engine.camera.position.set(this.camPos.x+this.engine.pointer.x*.65,4.15+Math.sin(e*1.05)*.06,this.camPos.z);const a=Math.sin(this.camYaw)*-14+this.camPos.x*.35,o=4.65+this.camPitch*9.5;this.engine.camera.lookAt(a,o,-8.5)}}dispose(){this.engine.canvas.style.cursor="default",this.tooltipEl&&this.tooltipEl.classList.remove("visible")}}const tn=[-3.1,0,3.1];class Cg{constructor(t,e,{onComplete:i}={}){this.engine=t,this.wing=e,this.onComplete=i,this.diff=t.state.getDifficulty(),this.duration=this.diff.chaseDuration,this.speed=this.diff.chaseSpeed,this.timeLeft=this.duration,this.laneIndex=1,this.playerX=0,this.jumpY=0,this.jumpVel=0,this.hitsTaken=0,this.parries=0,this.bonusSeconds=0,this.invuln=0,this.finished=!1,this.arches=[],this.obstacles=[],this.wards=[],this.speedLines=[],this.shaders=[],this.spawnTimer=.85,this.endEye=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t;const e=this.engine.pbr;this.engine.scene.background=new Ft(328205),this.engine.scene.fog=new Ze(721434,.0155),this.engine.baseFov=76,t.add(new Mr(5974220,1705510,.72));const i=new ie(16765562,80,48,1.35);i.position.set(0,4.6,4.5),t.add(i),this.engine.registerFlickerLight(i,{amp:.18,jitter:.08,warmShift:.04,phase:.5});const n=new ie(this.wing.accent,44,42,1.45);n.position.set(0,6.2,-16),t.add(n),this.engine.registerFlickerLight(n,{amp:.14,jitter:0,warmShift:0,phase:2.1});const s=new ie(P.gold,90,98,1.2);s.position.set(0,8,-56),t.add(s),this.floorMat=_i({tileScale:.38,accentA:this.wing.accent,accentB:this.wing.secondary,pulseSpeed:2.2}),this.shaders.push(this.floorMat);const a=new D(new ye(14.6,146),this.floorMat);a.rotation.x=-Math.PI/2,a.position.set(0,0,-56),t.add(a);const o=e.obsidianMasonry({repeatX:3,repeatY:22,emissiveIntensity:.12}),l=new D(new ye(14.6,146),o);l.rotation.x=Math.PI/2,l.position.set(0,11.4,-56),t.add(l);const c=e.burnishedGold({emissiveIntensity:.35,roughness:.14}),h=new Ut({color:this.wing.accent,transparent:!0,opacity:.52});for(let y=0;y<3;y++){const x=new D(new Bt(.085,.03,134),y===1?c:h);x.position.set(tn[y],.02,-55),t.add(x)}const d=e.carvedGold({repeatX:4,repeatY:1,emissiveIntensity:.14}),u=e.burnishedGold({emissiveIntensity:.16,roughness:.16}),f=e.corridorGothicWall({repeatX:1,repeatY:1,emissiveIntensity:1.55}),m=e.obsidianMasonry({repeatX:1,repeatY:4,emissiveIntensity:.14}),v=new di([new R(-6.2,8.2,0),new R(-3.8,10.6,0),new R(0,11.6,0),new R(3.8,10.6,0),new R(6.2,8.2,0)]),g=new je(v,26,.24,10,!1),p=16;for(let y=0;y<p;y++){const x=new Yt,_=-y*8;x.position.z=_;for(const A of[-1,1]){const I=new D(new Gt(.44,.56,9.6,12),m);I.position.set(A*6.25,4.8,0),x.add(I);const b=new D(new Gt(.76,.46,.65,8),d);b.position.set(A*6.25,8.6,0);const M=new D(new Bt(1.15,.72,1.15),d);M.position.set(A*6.25,.36,0),x.add(b,M);const F=new D(new ye(8.1,10.2),f);if(F.position.set(A*6.65,5,-4),F.rotation.y=A*-Math.PI/2,x.add(F),y%2===0){const H=e.makeGlowSprite(16764518,1.45,.78);H.position.set(A*5.65,4.4,.15),x.add(H)}}const L=new D(g,d);x.add(L);const T=new D(new de(.32,0),u);T.position.set(0,11.45,0),x.add(T),t.add(x),this.arches.push(x)}for(let y=0;y<42;y++){const x=new D(new Bt(.025,.025,3.6+Math.random()*4.5),new Ut({color:y%3===0?16766832:y%2===0?P.cyan:this.wing.accent,transparent:!0,opacity:.48})),_=Math.random()*Math.PI*2,L=4.6+Math.random()*2.4;x.position.set(Math.cos(_)*L,4.4+Math.sin(_)*3.4,-Math.random()*90),t.add(x),this.speedLines.push(x)}this.endEye=this.engine.buildEyeOfVorath(4.2,{irisA:this.wing.accent,irisB:this.wing.secondary}),this.endEye.position.set(0,4.8,-112),t.add(this.endEye),this.shaders.push(this.endEye.userData.eyeMat,this.endEye.userData.oilMat),this.runnerMarker=new D(new ni(.55,.78,24),new Ut({color:P.cyan,side:_e})),this.runnerMarker.rotation.x=-Math.PI/2,this.runnerMarker.position.set(0,.08,-2.5),t.add(this.runnerMarker),this._spawnWave(-38,"ward_and_door"),this._spawnWave(-66,"pendulum"),this._spawnWave(-92,"skeleton"),this._renderSubHud(),this.engine.audio.playMusic("action"),this.engine.host.taunt("chaseStart",{cooldown:.5,mood:"intro",duration:3.6})}_spawnWave(t=-98,e=null){const i=["door","pendulum","scythe","skeleton","ward_and_door"],n=e||i[Math.floor(Math.random()*i.length)];if(n==="door"||n==="ward_and_door"){const s=Math.floor(Math.random()*3);for(let a=0;a<3;a++){if(a===s)continue;const o=new Yt,l=new D(new Bt(2.58,5.4,.55),this.engine.pbr.obsidianMasonry({repeatX:1,repeatY:2,emissive:3801104,emissiveIntensity:.45}));l.position.y=2.7;const c=this.engine.pbr.carvedGold({repeatX:2,repeatY:3,emissive:5570577,emissiveIntensity:.25}),h=new D(new Bt(.18,5.52,.68),c);h.position.set(-1.32,2.7,0);const d=h.clone();d.position.x=1.32;const u=new D(new Bt(2.86,.24,.72),c);u.position.set(0,5.42,0);const f=new D(new de(.38,0),this.engine.pbr.facetedCrystal({color:P.crimson,opacity:.96,emissive:P.crimson,emissiveIntensity:1.1}));f.position.set(0,2.6,.42);const m=this.engine.pbr.makeGlowSprite(P.crimson,1.55,.65);m.position.copy(f.position),o.add(l,h,d,u,f,m),o.position.set(tn[a],0,t),this.root.add(o),this.obstacles.push({kind:"lane_block",lane:a,mesh:o,hit:!1})}(n==="ward_and_door"||Math.random()<.55)&&this._spawnWard(s,t-3)}else if(n==="scythe"){const s=new Yt,a=new D(new Bt(10.6,.36,.55),new Ut({color:P.acidLime}));a.position.y=1.05;const o=new D(new Bt(10.8,.14,.72),new Ut({color:P.opticWhite}));o.position.y=1.05,s.add(a,o),s.position.set(0,0,t),this.root.add(s),this.obstacles.push({kind:"low_scythe",mesh:s,hit:!1})}else if(n==="pendulum"){const s=new Yt;s.position.set(0,9.6,t);const a=new D(new Gt(.09,.09,7.6,12),this.engine.pbr.carvedGold({repeatX:1,repeatY:6}));a.position.y=-3.8;const o=new Kn;o.moveTo(-1.65,.45),o.quadraticCurveTo(0,-.78,1.65,.45),o.quadraticCurveTo(.85,.02,0,.58),o.quadraticCurveTo(-.85,.02,-1.65,.45);const l=new jn(o,{depth:.08,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});l.translate(0,0,-.04);const c=new D(l,this.engine.pbr.dichroicArmor({sheenColor:P.crimson}));c.position.y=-7.55;const h=new D(new Vt(1.52,.045,8,28,Math.PI*.72),new Ut({color:P.crimson}));h.position.y=-6.78,h.rotation.z=Math.PI*1.14,s.add(a,c,h),this.root.add(s),this.obstacles.push({kind:"pendulum",mesh:s,phase:Math.random()*Math.PI*2,swingSpeed:2.8,hit:!1}),Math.random()<.65&&this._spawnWard(Math.floor(Math.random()*3),t-6)}else if(n==="skeleton"){const s=Math.floor(Math.random()*3),a=this.engine.buildOilSlickSkeleton({scale:1.45,eyeColor:P.crimson,withScythe:!0,capeColor:this.wing.secondary});a.position.set(tn[s],.25,t),this.root.add(a),this.shaders.push(a.userData.oilMat),this.obstacles.push({kind:"lane_block",lane:s,mesh:a,hit:!1});const o=(s+1+Math.floor(Math.random()*2))%3;this._spawnWard(o,t)}}_spawnWard(t,e){const i=new Yt,n=new D(new de(.95,0),new Ut({color:P.cyan})),s=new D(new Vt(1.28,.08,8,28),new Ut({color:P.gold}));i.add(n,s),i.position.set(tn[t],2.55,e),n.userData.wardRef=i,this.root.add(i),this.wards.push({lane:t,mesh:i,prism:n,halo:s,shattered:!1})}_tryParryNearest(t=null){let e=null;if(t)e=this.wards.find(a=>!a.shattered&&a.mesh===t&&a.mesh.position.z>-45);else{let a=-1/0;for(const o of this.wards){if(o.shattered)continue;const l=o.mesh.position.z;l>-28&&l<4.5&&l>a&&(a=l,e=o)}}if(!e)return!1;e.shattered=!0;const i=e.mesh.position.clone();this.root.remove(e.mesh),this.parries++,this.bonusSeconds+=4,this.engine.state.data.parriesTotal++;const n=this.engine.state.addScore(250,1,18),s=Math.max(-.68,Math.min(.68,i.x/4.2));return this.engine.audio.playSfx("slash",{volume:.72,rate:1.15,pan:s}),this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(i,{color:P.cyan,secondaryColor:P.gold,count:28,speed:11,scale:1.3}),this.engine.addHitStop(.032),this.engine.addShake(.22),this.engine.kickFov(6),this.engine.flashScreen("rgba(0, 240, 255, 0.32)",160),this.engine.spawnFloatingText(`PARRY! +${n} · +4s`,i,"#00F0FF","lg"),this.engine.host.taunt("chaseParry",{cooldown:4.5,mood:"combo"}),this._renderSubHud(),!0}onKeyDown(t){this.finished||(t.code==="KeyA"||t.code==="ArrowLeft"?(this.laneIndex=Math.max(0,this.laneIndex-1),this.engine.audio.playTone(340,.08,"triangle",.12,(this.laneIndex-1)*.55)):t.code==="KeyD"||t.code==="ArrowRight"?(this.laneIndex=Math.min(2,this.laneIndex+1),this.engine.audio.playTone(390,.08,"triangle",.12,(this.laneIndex-1)*.55)):(t.code==="Space"||t.code==="KeyW"||t.code==="ArrowUp")&&this.jumpY<=.05?(t.preventDefault(),this.jumpVel=14.2,this.engine.audio.playTone(520,.14,"sine",.18),this.engine.kickFov(4)):(t.code==="KeyE"||t.code==="KeyF")&&this._tryParryNearest())}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.wards.filter(s=>!s.shattered).map(s=>s.prism),n=this.engine.raycaster.intersectObjects(i,!1);if(n.length){this._tryParryNearest(n[0].object.userData.wardRef);return}e.x<-.28?this.laneIndex=0:e.x>.28?this.laneIndex=2:this.laneIndex=1,this._tryParryNearest()}_takeHit(t){if(this.invuln>0)return;this.invuln=.85,this.hitsTaken++,this.engine.state.breakCombo(18);const e=Math.max(-.65,Math.min(.65,((t==null?void 0:t.x)||0)/4.5));this.engine.audio.playSfx("impact",{volume:.9,rate:.85,pan:e}),this.engine.addHitStop(.065),this.engine.addShake(.68),this.engine.kickFov(-8),this.engine.flashScreen("rgba(255, 17, 51, 0.56)",280),this.engine.spawnBurst(t,{color:P.crimson,secondaryColor:P.gold,count:26,speed:9}),this.engine.spawnFloatingText("IMPACT! COMBO LOST",t,"#FF1133","lg"),this.engine.host.taunt("chaseHit",{cooldown:3.5,mood:"danger"}),this._renderSubHud()}_renderSubHud(){if(!this.hudEl)return;const t=Math.max(0,Math.min(100,(this.duration-this.timeLeft)/this.duration*100));this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">CORRIDOR BLITZ</span>
          <span class="v">${this.wing.name}</span>
        </div>
        <div class="subhud-bar-wrap">
          <div class="subhud-bar-fill" style="width:${t.toFixed(1)}%"></div>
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
    `}update(t,e){if(this.finished)return;this.timeLeft=Math.max(0,this.timeLeft-t),this.invuln=Math.max(0,this.invuln-t);const i=1-this.timeLeft/this.duration,n=this.speed*(1+i*.35);for(const o of this.shaders)o.uniforms.uTime&&(o.uniforms.uTime.value=e);for(const o of this.arches)o.position.z+=n*t,o.position.z>10&&(o.position.z-=128);for(const o of this.speedLines)o.position.z+=n*1.9*t,o.position.z>6&&(o.position.z-=96);this.endEye&&(this.endEye.position.z=-112+Math.pow(i,2.2)*92,this.endEye.userData.ringOuter.rotation.z=e*1.8),this.spawnTimer-=t,this.spawnTimer<=0&&this.timeLeft>2.4&&(this._spawnWave(-102),this.spawnTimer=Math.max(.68,(1.28-i*.32)*this.diff.hazardRate));const a=(tn[this.laneIndex]-this.playerX)*Math.min(1,t*15);this.playerX+=a,(this.jumpY>0||this.jumpVel>0)&&(this.jumpY+=this.jumpVel*t,this.jumpVel-=38*t,this.jumpY<=0&&(this.jumpY=0,this.jumpVel=0)),this.runnerMarker.position.x=this.playerX;for(let o=this.obstacles.length-1;o>=0;o--){const l=this.obstacles[o];l.mesh.position.z+=n*t;const c=l.mesh.position.z;if(l.kind==="pendulum"){const h=Math.sin(e*l.swingSpeed+l.phase)*.62;l.mesh.rotation.z=h;const d=Math.sin(h)*7.6;!l.hit&&c>-.6&&c<1.8&&Math.abs(d-this.playerX)<1.75&&(l.hit=!0,this._takeHit(new R(d,2,0)))}else if(l.kind==="low_scythe"){if(!l.hit&&c>-.6&&c<1.6&&this.jumpY<1.05)l.hit=!0,this._takeHit(new R(this.playerX,1.2,0));else if(!l.hit&&c>=1.6){l.hit=!0;const h=this.engine.state.addScore(120,1,8);this.engine.spawnFloatingText(`VAULT +${h}`,new R(this.playerX,2.5,-2),"#39FF14","sm")}}else l.kind==="lane_block"&&!l.hit&&c>-.7&&c<1.7&&Math.abs(tn[l.lane]-this.playerX)<1.42&&(l.hit=!0,this._takeHit(new R(this.playerX,2.2,0)));c>10&&(this.root.remove(l.mesh),this.obstacles.splice(o,1))}for(let o=this.wards.length-1;o>=0;o--){const l=this.wards[o];if(l.shattered){this.wards.splice(o,1);continue}l.mesh.position.z+=n*t,l.prism.rotation.y=e*4.5,l.prism.rotation.x=e*2.5,l.halo.rotation.z=-e*3.2;const c=l.mesh.position.z;if(c>-1&&c<2.2&&Math.abs(tn[l.lane]-this.playerX)<1.45){this._tryParryNearest(l.mesh);continue}c>9&&(this.root.remove(l.mesh),this.wards.splice(o,1))}if(this.engine.camera.position.set(this.playerX,2.65+this.jumpY+Math.sin(e*15)*.08,2.4),this.engine.camera.lookAt(this.playerX*.65,2.6+this.jumpY*.35,-36),this.engine.camera.rotation.z=-a*.14,this._renderSubHud(),this.timeLeft<=0){this.finished=!0;const o=this.hitsTaken===0;o&&(this.bonusSeconds+=8,this.engine.state.addScore(600,2,25),this.engine.spawnFloatingText("FLAWLESS ENTRY! +8s BOSS TIME",null,"#FFD700","lg")),this.engine.state.data.bonusSeconds=this.bonusSeconds,this.engine.audio.playSfx("burst",{volume:.8}),this.engine.flashScreen("rgba(255, 215, 0, 0.55)",320),this.onComplete&&this.onComplete({parries:this.parries,hitsTaken:this.hitsTaken,bonusSeconds:this.bonusSeconds,flawless:o})}}dispose(){this.hudEl&&(this.hudEl.innerHTML="")}}const ge=4.6,Rg=[[1,1,1,1,1,1,1,1,1],[1,2,0,5,1,5,0,0,1],[1,1,1,4,1,0,1,0,1],[1,5,0,0,0,0,1,5,1],[1,0,1,1,4,1,1,0,1],[1,0,0,5,0,0,4,0,1],[1,1,1,0,1,0,1,1,1],[1,5,0,0,1,0,5,3,1],[1,1,1,1,1,1,1,1,1]],Pg=[[1,1,1,1,1,1,1,1,1,1,1],[1,2,0,5,4,0,0,5,1,0,1],[1,0,1,1,1,0,1,0,1,0,1],[1,5,0,0,1,5,1,0,4,0,1],[1,1,1,0,4,0,1,1,1,5,1],[1,5,0,0,1,0,0,5,0,0,1],[1,0,1,4,1,1,1,0,1,0,1],[1,0,0,5,0,0,4,0,1,5,1],[1,1,1,1,1,0,1,0,0,3,1],[1,1,1,1,1,1,1,1,1,1,1]];class Lg{constructor(t,e,{isFinal:i=!1,onEscaped:n}={}){this.engine=t,this.wing=e,this.isFinal=i,this.onEscaped=n,this.diff=t.state.getDifficulty(),this.grid=(i?Pg:Rg).map(s=>[...s]),this.rows=this.grid.length,this.cols=this.grid[0].length,this.playerPos=new R,this.exitPos=new R,this.reaperPos=new R,this.yaw=-Math.PI/2,this.dashEnergy=100,this.flashCooldown=0,this.reaperStun=0,this.timeLeft=i?58:42,this.shardsCollected=0,this.gatesSmashed=0,this.caughtCount=0,this.finished=!1,this.heartbeatTimer=0,this.isDragging=!1,this.lastDragX=0,this.wallBoxes=[],this.gates=[],this.shards=[],this.shaders=[],this.exitEye=null,this.reaperMesh=null,this.hudEl=document.getElementById("mode-subhud"),this.proximityEl=document.getElementById("stalker-vignette")}_gridToWorld(t,e){return new R(e*ge,0,t*ge)}init(t){this.root=t;const e=this.engine.pbr;this.engine.scene.background=new Ft(393482),this.engine.scene.fog=new Ze(1310994,.046),this.engine.baseFov=72,t.add(new Mr(5570606,1442330,.65)),this.torchLight=new ie(16764791,58,26,1.35),t.add(this.torchLight),this.engine.registerFlickerLight(this.torchLight,{amp:.22,jitter:0,warmShift:.045,phase:.9,trackPosition:!1}),this.reaperLight=new ie(P.crimson,68,24,1.3),t.add(this.reaperLight),this.engine.registerFlickerLight(this.reaperLight,{amp:.24,jitter:0,warmShift:0,phase:2.3,trackPosition:!1});const i=this.cols*ge,n=this.rows*ge;this.floorMat=_i({tileScale:.48,accentA:P.crimson,accentB:this.isFinal?P.gold:this.wing.accent,pulseSpeed:2.6}),this.floorMat.uniforms.uDanger.value=.72,this.shaders.push(this.floorMat);const s=new D(new ye(i+10,n+10),this.floorMat);s.rotation.x=-Math.PI/2,s.position.set(i/2-ge/2,0,n/2-ge/2),t.add(s);const a=new D(new ye(i+10,n+10),e.obsidianMasonry({repeatX:this.cols,repeatY:this.rows,emissiveIntensity:.14}));a.rotation.x=Math.PI/2,a.position.set(i/2-ge/2,5.4,n/2-ge/2),t.add(a);const o=e.corridorGothicWall({repeatX:.5,repeatY:1,emissiveIntensity:1.45}),l=e.carvedGold({repeatX:3,repeatY:1,emissiveIntensity:.16}),c=e.burnishedGold({emissiveIntensity:.22,roughness:.16}),h=e.facetedCrystal({color:P.cyan,opacity:.56,emissive:43775,emissiveIntensity:.65}),d=new Bt(ge,5.4,ge),u=new Bt(ge+.08,.26,ge+.08),f=new Gt(.18,.22,5.2,8);let m=[1,1],v=[this.rows-2,this.cols-2];for(let x=0;x<this.rows;x++)for(let _=0;_<this.cols;_++){const L=this.grid[x][_],T=this._gridToWorld(x,_);if(L===1){const A=new D(d,o);A.position.set(T.x,2.7,T.z),t.add(A);const I=new D(u,l);I.position.set(T.x,5.26,T.z);const b=new D(u,l);b.position.set(T.x,.13,T.z),t.add(I,b),this.wallBoxes.push({r:x,c:_,x:T.x,z:T.z,half:ge*.5})}else{if((x+_)%2===0){const A=new D(new Bt(ge,.18,.24),l);A.position.set(T.x,5.3,T.z),t.add(A)}if(L===2)m=[x,_],this.playerPos.set(T.x,1.9,T.z);else if(L===3)v=[x,_],this.exitPos.set(T.x,2.4,T.z);else if(L===4){const A=new Yt,I=this.grid[x][_-1]===1&&this.grid[x][_+1]===1,b=ge*.94,M=new D(new Bt(b,4.6,.14),h);M.position.y=2.3,A.add(M);for(const j of[-1,1]){const tt=new D(f,l);tt.position.set(j*(b*.48),2.55,0),A.add(tt)}const F=new D(new Bt(b+.22,.26,.34),c);F.position.set(0,4.68,0);const H=new D(new de(.42,0),e.facetedCrystal({color:P.cyan,opacity:.95,emissive:P.cyan,emissiveIntensity:1.1}));H.position.set(0,2.35,0);const z=e.makeGlowSprite(P.cyan,1.9,.55);z.position.set(0,2.35,0),A.add(F,H,z),I||(A.rotation.y=Math.PI/2),A.position.set(T.x,0,T.z),t.add(A),this.gates.push({mesh:A,x:T.x,z:T.z,smashed:!1})}else if(L===5){const A=new D(new de(.38,0),e.facetedCrystal({color:P.gold,opacity:.96,emissive:P.moltenGold,emissiveIntensity:.95}));A.position.set(T.x,1.55,T.z);const I=new D(new Vt(.58,.036,10,28),c),b=e.makeGlowSprite(16766054,1.35,.65);A.add(I,b),t.add(A),this.shards.push({mesh:A,x:T.x,z:T.z,collected:!1})}}}const g=e.makeDustField({count:220,spreadX:i,spreadY:4.8,spreadZ:n,zOffset:n/2-ge/2,size:.24,opacity:.55,colors:[16755251,16720452,16766720]});g.position.x=i/2-ge/2,t.add(g);const p=this._bfsPath(m,v);for(let x=0;x<p.length-1;x++){const _=this._gridToWorld(p[x][0],p[x][1]),L=this._gridToWorld(p[x+1][0],p[x+1][1]),T=new D(new ci(.36,.85,3),new Ut({color:this.isFinal?P.gold:P.emerald,transparent:!0,opacity:.85}));T.position.set((_.x+L.x)*.5,.08,(_.z+L.z)*.5),T.rotation.x=Math.PI/2,T.rotation.z=-Math.atan2(L.x-_.x,L.z-_.z),t.add(T)}this.exitEye=this.engine.buildEyeOfVorath(1.85,{irisA:P.emerald,irisB:P.gold}),this.exitEye.position.copy(this.exitPos),t.add(this.exitEye);const y=new ie(P.emerald,60,26,1.3);y.position.copy(this.exitPos),t.add(y),this.shaders.push(this.exitEye.userData.eyeMat,this.exitEye.userData.oilMat),this.reaperMesh=this.engine.buildOilSlickSkeleton({scale:1.52,eyeColor:P.crimson,withScythe:!0,capeColor:P.crimson}),this.reaperPos.set(this.playerPos.x-ge*.2,.3,this.playerPos.z+ge*2.4),this.reaperMesh.position.copy(this.reaperPos),t.add(this.reaperMesh),this.shaders.push(this.reaperMesh.userData.oilMat),this._renderSubHud(),this.engine.audio.playMusic("action"),this.engine.host.taunt("escapeStart",{cooldown:.5,mood:"danger",duration:4.4})}_bfsPath(t,e){const i=(l,c)=>`${l},${c}`,n=[t],s=new Map([[i(t[0],t[1]),null]]);for(;n.length;){const[l,c]=n.shift();if(l===e[0]&&c===e[1])break;for(const[h,d]of[[0,1],[1,0],[0,-1],[-1,0]]){const u=l+h,f=c+d;if(u<0||u>=this.rows||f<0||f>=this.cols||this.grid[u][f]===1)continue;const m=i(u,f);s.has(m)||(s.set(m,[l,c]),n.push([u,f]))}}const a=[];let o=e;for(;o;)a.push(o),o=s.get(i(o[0],o[1]));return a.reverse()}_canStandAt(t,e,i=.72){for(const n of this.wallBoxes)if(Math.abs(t-n.x)<n.half+i&&Math.abs(e-n.z)<n.half+i)return!1;return!0}triggerPrismFlash(){this.flashCooldown>0||this.finished||(this.flashCooldown=6.5,this.reaperStun=3.2,this.engine.audio.playSfx("burst",{volume:.85,rate:1.25}),this.engine.flashScreen("rgba(0, 240, 255, 0.62)",260),this.engine.addShake(.32),this.engine.kickFov(10),this.engine.spawnBurst(this.reaperPos.clone().add(new R(0,2.2,0)),{color:P.cyan,secondaryColor:P.opticWhite,count:34,speed:10}),this.engine.spawnFloatingText("PRISM FLASH! REAPER STUNNED 3.2s",null,"#00F0FF","lg"),this.engine.state.addScore(180,1,10))}onPointerDown(t){this.isDragging=!0,this.lastDragX=t.clientX}onPointerMove(t){if(!this.isDragging)return;const e=t.clientX-this.lastDragX;this.lastDragX=t.clientX,this.yaw-=e*.0065}onPointerUp(){this.isDragging=!1}onKeyDown(t){t.code==="Space"&&(t.preventDefault(),this.triggerPrismFlash())}_drawMinimap(){const t=document.getElementById("escape-minimap");if(!t)return;const e=t.getContext("2d"),i=12;t.width=this.cols*i,t.height=this.rows*i,e.fillStyle="#050508",e.fillRect(0,0,t.width,t.height);for(let a=0;a<this.rows;a++)for(let o=0;o<this.cols;o++){const l=this.grid[a][o];l===1?(e.fillStyle="#2B0057",e.fillRect(o*i,a*i,i-1,i-1)):l===3&&(e.fillStyle="#00FF88",e.fillRect(o*i+1,a*i+1,i-2,i-2))}e.fillStyle="#FFD700";for(const a of this.shards)a.collected||e.fillRect(a.x/ge*i+3,a.z/ge*i+3,5,5);e.fillStyle=this.reaperStun>0?"#00F0FF":"#FF1133",e.beginPath(),e.arc((this.reaperPos.x/ge+.5)*i,(this.reaperPos.z/ge+.5)*i,4.4,0,Math.PI*2),e.fill();const n=(this.playerPos.x/ge+.5)*i,s=(this.playerPos.z/ge+.5)*i;e.fillStyle="#FFFFFF",e.beginPath(),e.arc(n,s,4,0,Math.PI*2),e.fill(),e.strokeStyle="#00F0FF",e.lineWidth=2,e.beginPath(),e.moveTo(n,s),e.lineTo(n-Math.sin(this.yaw)*8,s-Math.cos(this.yaw)*8),e.stroke()}_renderSubHud(){if(!this.hudEl)return;const t=Math.hypot(this.exitPos.x-this.playerPos.x,this.exitPos.z-this.playerPos.z),e=Math.hypot(this.reaperPos.x-this.playerPos.x,this.reaperPos.z-this.playerPos.z),i=this.flashCooldown<=0;if(!document.getElementById("escape-minimap"))this.hudEl.innerHTML=`
        <div class="subhud-strip escape-alert" style="--wing-accent:#FF1133">
          <div class="subhud-pill">
            <span class="k">${this.isFinal?"FINAL GRAND ESCAPE":"BREACH ESCAPE"}</span>
            <span class="v text-crimson" id="esc-clock">${this.timeLeft.toFixed(1)}s</span>
          </div>
          <div class="subhud-pill">
            <span class="k">EXIT EYE</span>
            <span class="v text-emerald" id="esc-exit">${t.toFixed(0)}m</span>
          </div>
          <div class="subhud-pill">
            <span class="k">REAPER</span>
            <span class="v text-crimson" id="esc-reaper">${e.toFixed(0)}m</span>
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
      `;else{const n=document.getElementById("esc-clock"),s=document.getElementById("esc-exit"),a=document.getElementById("esc-reaper"),o=document.getElementById("esc-dash"),l=document.getElementById("esc-flash"),c=document.getElementById("esc-shards");n&&(n.textContent=`${this.timeLeft.toFixed(1)}s`),s&&(s.textContent=`${t.toFixed(0)}m`),a&&(a.textContent=this.reaperStun>0?`STUN ${this.reaperStun.toFixed(1)}s`:`${e.toFixed(0)}m`),o&&(o.textContent=`${Math.round(this.dashEnergy)}%`),l&&(l.textContent=i?"READY [SPACE]":`${this.flashCooldown.toFixed(1)}s`),c&&(c.textContent=`${this.shardsCollected}`)}this._drawMinimap()}update(t,e){if(this.finished)return;this.timeLeft=Math.max(0,this.timeLeft-t),this.flashCooldown=Math.max(0,this.flashCooldown-t),this.reaperStun=Math.max(0,this.reaperStun-t);for(const p of this.shaders)p.uniforms.uTime&&(p.uniforms.uTime.value=e);const i=2.45;(this.engine.keys.has("KeyQ")||this.engine.keys.has("ArrowLeft"))&&(this.yaw+=i*t),(this.engine.keys.has("KeyE")||this.engine.keys.has("ArrowRight"))&&(this.yaw-=i*t);const n=new R(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),s=new R(Math.cos(this.yaw),0,-Math.sin(this.yaw)),a=new R;(this.engine.keys.has("KeyW")||this.engine.keys.has("ArrowUp"))&&a.add(n),(this.engine.keys.has("KeyS")||this.engine.keys.has("ArrowDown"))&&a.sub(n),this.engine.keys.has("KeyD")&&a.add(s),this.engine.keys.has("KeyA")&&a.sub(s);const l=(this.engine.keys.has("ShiftLeft")||this.engine.keys.has("ShiftRight"))&&a.lengthSq()>0&&this.dashEnergy>2;l?(this.dashEnergy=Math.max(0,this.dashEnergy-46*t),this.engine.fovOffset+=(11-this.engine.fovOffset)*Math.min(1,t*8)):this.dashEnergy=Math.min(100,this.dashEnergy+18*t);const c=l?11.8:7.4;if(a.lengthSq()>0){a.normalize().multiplyScalar(c*t);const p=this.playerPos.x+a.x,y=this.playerPos.z+a.z;this._canStandAt(p,this.playerPos.z)&&(this.playerPos.x=p),this._canStandAt(this.playerPos.x,y)&&(this.playerPos.z=y)}for(const p of this.gates)if(!p.smashed&&Math.hypot(this.playerPos.x-p.x,this.playerPos.z-p.z)<2.2){p.smashed=!0,this.gatesSmashed++,this.root.remove(p.mesh),this.engine.audio.playSfx("slash",{volume:.78,rate:.95}),this.engine.addShake(.3),this.engine.kickFov(6),this.engine.spawnBurst(new R(p.x,2.1,p.z),{color:P.cyan,secondaryColor:P.opticWhite,count:34,speed:11,scale:1.4});const y=this.engine.state.addScore(150,1,10);this.engine.spawnFloatingText(`MIRROR SHATTER +${y}`,null,"#00F0FF","md")}for(const p of this.shards)if(!p.collected&&(p.mesh.rotation.y=e*3,p.mesh.position.y=1.55+Math.sin(e*4+p.x)*.22,Math.hypot(this.playerPos.x-p.x,this.playerPos.z-p.z)<1.85)){p.collected=!0,this.shardsCollected++,this.dashEnergy=Math.min(100,this.dashEnergy+45),this.flashCooldown=Math.max(0,this.flashCooldown-2),this.root.remove(p.mesh),this.engine.audio.playComboChime(this.engine.state.data.combo+2),this.engine.spawnBurst(new R(p.x,1.6,p.z),{color:P.gold,secondaryColor:P.cyan,count:18,speed:7});const y=this.engine.state.addScore(300,1,14);this.engine.spawnFloatingText(`SOUL SHARD +${y}`,null,"#FFD700","md")}const h=this.playerPos.x-this.reaperPos.x,d=this.playerPos.z-this.reaperPos.z,u=Math.hypot(h,d);if(this.reaperStun<=0&&u>.1){const p=this.diff.stalkerSpeed*(this.isFinal?1.12:1);this.reaperPos.x+=h/u*p*t,this.reaperPos.z+=d/u*p*t}this.reaperMesh.position.set(this.reaperPos.x,.35+Math.sin(e*4.5)*.28,this.reaperPos.z),this.reaperMesh.lookAt(this.playerPos.x,1.8,this.playerPos.z),this.reaperMesh.userData.oilMat.uniforms.uAlert.value=this.reaperStun>0?0:.65+Math.sin(e*12)*.35,this.reaperLight.position.set(this.reaperPos.x,2.8,this.reaperPos.z),this.reaperLight.color.setHex(this.reaperStun>0?P.cyan:P.crimson);const f=Math.max(0,Math.min(1,1-(u-2)/14)),m=ph(this.reaperPos.x-this.playerPos.x,this.reaperPos.z-this.playerPos.z,this.yaw,.85);if(this.proximityEl&&(this.proximityEl.style.opacity=(f*.92).toFixed(2)),this.heartbeatTimer-=t,f>.2&&this.heartbeatTimer<=0&&(this.engine.audio.playHeartbeat(f*.85,m),this.heartbeatTimer=Math.max(.32,.98-f*.62)),u<1.55&&this.reaperStun<=0&&(this.caughtCount++,this.reaperStun=2.6,this.reaperPos.set(this.playerPos.x-h/Math.max(.1,u)*7.5,.3,this.playerPos.z-d/Math.max(.1,u)*7.5),this.timeLeft=Math.max(5,this.timeLeft-5),this.engine.state.breakCombo(25),this.engine.audio.playSfx("impact",{volume:1,rate:.68,pan:m}),this.engine.addShake(.9),this.engine.addHitStop(.08),this.engine.flashScreen("rgba(255, 17, 51, 0.78)",380),this.engine.spawnFloatingText("REAPER STRIKE! -5s",null,"#FF1133","lg"),this.engine.host.taunt("escapeCaught",{cooldown:3,mood:"danger"})),this.exitEye.lookAt(this.playerPos.x,2.2,this.playerPos.z),this.exitEye.userData.ringOuter.rotation.z=e*2.4,Math.hypot(this.exitPos.x-this.playerPos.x,this.exitPos.z-this.playerPos.z)<2.6){this.finished=!0,this.engine.state.data.escapesCleared++;const p=Math.round(this.timeLeft*35),y=this.engine.state.addScore(900+p,3,40);this.engine.audio.playSfx("portal",{volume:.95,rate:1.15}),this.engine.flashScreen("rgba(0, 255, 136, 0.65)",420),this.engine.spawnFloatingText(`ESCAPED! +${y}`,null,"#00FF88","lg"),this.proximityEl&&(this.proximityEl.style.opacity="0"),this.onEscaped&&this.onEscaped({timeLeft:this.timeLeft,shardsCollected:this.shardsCollected,gatesSmashed:this.gatesSmashed,caughtCount:this.caughtCount,timedOut:!1});return}if(this.timeLeft<=0){this.finished=!0,this.proximityEl&&(this.proximityEl.style.opacity="0"),this.onEscaped&&this.onEscaped({timeLeft:0,shardsCollected:this.shardsCollected,gatesSmashed:this.gatesSmashed,caughtCount:this.caughtCount,timedOut:!0});return}const g=a.lengthSq()>0?Math.sin(e*(l?18:12))*.14:Math.sin(e*2.2)*.03;this.engine.camera.position.set(this.playerPos.x,2+g,this.playerPos.z),this.engine.camera.lookAt(this.playerPos.x-Math.sin(this.yaw)*10,1.95+g*.3,this.playerPos.z-Math.cos(this.yaw)*10),this.torchLight.position.set(this.playerPos.x,2.5,this.playerPos.z),this._renderSubHud()}dispose(){this.hudEl&&(this.hudEl.innerHTML=""),this.proximityEl&&(this.proximityEl.style.opacity="0")}}function br(r=1337){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ca(r,t){for(let e=r.length-1;e>0;e--){const i=Math.floor(t()*(e+1));[r[e],r[i]]=[r[i],r[e]]}return r}function Ig(r,t){if(!r.length)return!1;const e=new Set(r),i=new Set([r[0]]),n=[r[0]];for(;n.length;){const s=n.shift(),a=Math.floor(s/t),o=s%t,l=[a>0?s-t:-1,s+t,o>0?s-1:-1,o<t-1?s+1:-1];for(const c of l)e.has(c)&&!i.has(c)&&(i.add(c),n.push(c))}return i.size===e.size}function ds(r,t,e){const i=Math.floor(r/e),n=r%e,s=[];return i>0&&s.push(r-e),i<t-1&&s.push(r+e),n>0&&s.push(r-1),n<e-1&&s.push(r+1),s}function Dg(r=1,t=Date.now()){const e=br(t),i=4,n=r===1?4:5,s=r===1?4:5,a=i*n/s,o=r===1?{skull:2,crown:1,grave:1}:{skull:2,crown:2,grave:1},l=i*n;let c=null;for(let f=0;f<250&&!c;f++){const m=new Int8Array(l).fill(-1),v=[];let g=!0;for(let p=0;p<a;p++){let y=-1,x=99;const _=[];for(let T=0;T<l;T++)if(m[T]===-1){const A=ds(T,i,n).filter(I=>m[I]===-1).length;A<x?(x=A,_.length=0,_.push(T)):A===x&&_.push(T)}if(!_.length){g=!1;break}y=_[Math.floor(e()*_.length)];const L=[y];for(m[y]=p;L.length<s;){const T=new Set;for(const b of L)for(const M of ds(b,i,n))m[M]===-1&&T.add(M);if(!T.size){g=!1;break}const A=Array.from(T);ca(A,e),A.sort((b,M)=>{const F=ds(b,i,n).filter(z=>m[z]===-1).length,H=ds(M,i,n).filter(z=>m[z]===-1).length;return F-H});const I=e()<.72?A[0]:A[Math.min(1,A.length-1)];m[I]=p,L.push(I)}if(!g)break;v.push(L)}g&&v.length===a&&(c=v)}if(!c){c=[];for(let f=0;f<i;f++){const m=[];for(let v=0;v<n;v++)m.push(f*n+v);c.push(m)}}const h=new Array(l),d=[];for(const[f,m]of Object.entries(o))for(let v=0;v<m;v++)d.push(f);for(const f of c){const m=ca([...d],e);for(let v=0;v<f.length;v++)h[f[v]]=m[v]}const u=new Set;if(r>=2){const f=ca(Array.from({length:l},(m,v)=>v),e);u.add(f[0]),u.add(f[1])}return{phase:r,rows:i,cols:n,sliceSize:s,sliceCount:a,quota:o,symbols:h,solutionSlices:c,candles:Array.from(u),acid:new Array(l).fill(!1),sliced:new Array(l).fill(!1),slicesCleared:0}}function Jc(r,t){const e=Array.from(new Set(t));if(e.length!==r.sliceSize)return{valid:!1,reason:`Select ${r.sliceSize} connected tiles (${e.length}/${r.sliceSize})`};for(const n of e){if(n<0||n>=r.rows*r.cols)return{valid:!1,reason:"Out of bounds"};if(r.sliced[n])return{valid:!1,reason:"Tile already carved"}}if(!Ig(e,r.cols))return{valid:!1,reason:"Slice must be orthogonally connected!"};const i={skull:0,crown:0,grave:0};for(const n of e)i[r.symbols[n]]=(i[r.symbols[n]]||0)+1;for(const[n,s]of Object.entries(r.quota))if((i[n]||0)!==s)return{valid:!1,reason:`Need ${r.quota.skull} Skull · ${r.quota.crown} Crown · ${r.quota.grave} Grave`};return{valid:!0,reason:"EXACT BALANCE!"}}function $l(r){for(const n of r.solutionSlices)if(n.every(s=>!r.sliced[s]))return[...n];const t=r.rows*r.cols,e=4e3;let i=0;for(let n=0;n<t;n++){if(r.sliced[n])continue;const s=[[n]];for(;s.length&&i<e;){i++;const a=s.pop();if(a.length===r.sliceSize){if(Jc(r,a).valid)return a;continue}const o={skull:0,crown:0,grave:0};let l=!1;for(const d of a){const u=r.symbols[d];if(o[u]++,o[u]>r.quota[u]){l=!0;break}}if(l)continue;const c=new Set(a),h=new Set;for(const d of a)for(const u of ds(d,r.rows,r.cols))!r.sliced[u]&&!c.has(u)&&u>n&&h.add(u);for(const d of h)s.push([...a,d])}}return null}const Ot=Object.freeze({EMPTY:0,PLAYER:1,VORATH:2,WALL:3,SPORE:4});function Fg(r=1){const t=r===1?5:7,e=new Uint8Array(t*t),i=(n,s)=>n*t+s;return e[i(0,0)]=Ot.PLAYER,e[i(t-1,t-1)]=Ot.PLAYER,e[i(0,t-1)]=Ot.VORATH,e[i(t-1,0)]=Ot.VORATH,r===1?e[i(2,2)]=Ot.SPORE:(e[i(1,3)]=Ot.WALL,e[i(5,3)]=Ot.WALL,e[i(3,1)]=Ot.WALL,e[i(3,5)]=Ot.WALL,e[i(3,3)]=Ot.SPORE,e[i(2,2)]=Ot.SPORE,e[i(4,4)]=Ot.SPORE),{size:t,phase:r,cells:e}}function ps(r,t){const{size:e,cells:i}=r,n=[],s=new Set;for(let a=0;a<e;a++)for(let o=0;o<e;o++){const l=a*e+o;if(i[l]===t)for(let c=-2;c<=2;c++)for(let h=-2;h<=2;h++){if(c===0&&h===0)continue;const d=a+c,u=o+h;if(d<0||d>=e||u<0||u>=e)continue;const f=d*e+u;if(i[f]!==Ot.EMPTY&&i[f]!==Ot.SPORE)continue;const m=Math.max(Math.abs(c),Math.abs(h));m===1?s.has(f)||(s.add(f),n.push({from:l,to:f,isJump:!1,hitsSpore:i[f]===Ot.SPORE})):m===2&&n.push({from:l,to:f,isJump:!0,hitsSpore:i[f]===Ot.SPORE})}}return n}function Ug(r,t,e){const{size:i,cells:n}=r;if(n[t]!==e)return[];const s=Math.floor(t/i),a=t%i,o=[];for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){if(l===0&&c===0)continue;const h=s+l,d=a+c;if(h<0||h>=i||d<0||d>=i)continue;const u=h*i+d;if(n[u]!==Ot.EMPTY&&n[u]!==Ot.SPORE)continue;const f=Math.max(Math.abs(l),Math.abs(c));o.push({from:t,to:u,isJump:f===2,hitsSpore:n[u]===Ot.SPORE})}return o}function mr(r,t,e){const i=e===Ot.PLAYER?Ot.VORATH:Ot.PLAYER,n=new Uint8Array(r.cells),{size:s}=r,a=n[t.to]===Ot.SPORE;t.isJump&&(n[t.from]=Ot.EMPTY),n[t.to]=e;const o=[],l=[],c=Math.floor(t.to/s),h=t.to%s,d=(u,f)=>{l.push(u*s+f);for(let m=-1;m<=1;m++)for(let v=-1;v<=1;v++){const g=u+m,p=f+v;if(g<0||g>=s||p<0||p>=s)continue;const y=g*s+p;n[y]===i||n[y]===Ot.EMPTY?(n[y]=e,o.push(y)):n[y]===Ot.SPORE&&(n[y]=e,o.push(y),d(g,p))}};if(a)d(c,h);else for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){if(u===0&&f===0)continue;const m=c+u,v=h+f;if(m<0||m>=s||v<0||v>=s)continue;const g=m*s+v;n[g]===i&&(n[g]=e,o.push(g))}return{board:{...r,cells:n},converted:o,sporeBlasts:l}}function Ng(r,t,e=Ot.PLAYER){const{size:i,cells:n}=r,s=new Uint8Array(n),a=Math.floor(t/i),o=t%i,l=[],c=[[0,0],[-1,0],[1,0],[0,-1],[0,1]];for(const[h,d]of c){const u=a+h,f=o+d;if(u<0||u>=i||f<0||f>=i)continue;const m=u*i+f;s[m]!==Ot.WALL&&(s[m]!==e&&l.push(m),s[m]=e)}return{board:{...r,cells:s},converted:l}}function to(r){let t=0,e=0,i=0,n=0;for(const a of r.cells)a===Ot.PLAYER?t++:a===Ot.VORATH?e++:a===Ot.EMPTY?i++:a===Ot.SPORE&&n++;const s=t+e+i+n;return{player:t,vorath:e,empty:i+n,playable:s}}function Kl(r){const t=to(r);return t.vorath-t.player}function Og(r,t=1,e=Math.random){const i=ps(r,Ot.VORATH);if(!i.length)return null;const n=i.map(l=>{const c=mr(r,l,Ot.VORATH),h=c.converted.length*2.2+(l.isJump?0:1.15)+c.sporeBlasts.length*3.5+e()*.25;return{move:l,res:c,immediate:h}});if(n.sort((l,c)=>c.immediate-l.immediate),t<=1)return n[0].move;const s=n.slice(0,14);let a=s[0].move,o=-1/0;for(const l of s){const c=ps(l.res.board,Ot.PLAYER);let h=Kl(l.res.board);if(c.length){let u=-1/0;for(const f of c){const m=mr(l.res.board,f,Ot.PLAYER),v=m.converted.length*2+(f.isJump?0:1)+m.sporeBlasts.length*3;v>u&&(u=v,h=Kl(m.board))}}else h+=100;const d=h+(l.move.isJump?0:.4)+e()*.15;d>o&&(o=d,a=l.move)}return a}function Qc(r,t=[],e=new Set){const i=new Int8Array(r).fill(-1);for(const[a,o]of t){if(a<0||a>=r||o<0||o>=r||e.has(a*r+o)||i[a]!==-1&&i[a]!==o)return null;i[a]=o}for(let a=0;a<t.length;a++)for(let o=a+1;o<t.length;o++){const[l,c]=t[a],[h,d]=t[o];if(l===h||c===d||Math.abs(l-h)===Math.abs(c-d))return null}const n=(a,o)=>{if(e.has(a*r+o))return!1;for(let l=0;l<r;l++){if(l===a||i[l]===-1)continue;const c=i[l];if(c===o||Math.abs(l-a)===Math.abs(c-o))return!1}return!0};function s(a){if(a===r)return!0;if(i[a]!==-1)return s(a+1);for(let o=0;o<r;o++)if(n(a,o)){if(i[a]=o,s(a+1))return!0;i[a]=-1}return!1}return s(0)?Array.from(i,(a,o)=>[o,a]):null}function jl(r){const t=[];for(let e=0;e<r.length;e++)for(let i=e+1;i<r.length;i++){const[n,s]=r[e],[a,o]=r[i];(n===a||s===o||Math.abs(n-a)===Math.abs(s-o))&&t.push([e,i])}return t}function Bg(r=1,t=Date.now()){const e=br(t),i=r===1?5:6,n=[];for(let o=0;o<i;o++)for(let l=0;l<i;l++){const c=Qc(i,[[o,l]]);c&&n.push({relic:[o,l],solution:c})}const s=n[Math.floor(e()*n.length)],a=r===1?[s.relic]:[s.relic];return{n:i,phase:r,locked:a,solution:s.solution}}const cs=Object.freeze([{index:0,label:"D4",key:"A",num:"1",freq:293.66,color:16716083,hex:"#FF1133"},{index:1,label:"E4",key:"S",num:"2",freq:329.63,color:16733440,hex:"#FF5500"},{index:2,label:"F4",key:"D",num:"3",freq:349.23,color:16766720,hex:"#FFD700"},{index:3,label:"G4",key:"F",num:"4",freq:392,color:3800852,hex:"#39FF14"},{index:4,label:"A4",key:"G",num:"5",freq:440,color:65416,hex:"#00FF88"},{index:5,label:"Bb4",key:"H",num:"6",freq:466.16,color:61695,hex:"#00F0FF"},{index:6,label:"C#5",key:"J",num:"7",freq:554.37,color:22015,hex:"#0055FF"},{index:7,label:"D5",key:"K",num:"8",freq:587.33,color:16711833,hex:"#FF0099"}]);function kg(r=Date.now()){const t=br(r),e=[4,5,6],i=[0,4,5,4,6,7];return e.map((n,s)=>{if(s===0)return[0,4,5+Math.floor(t()*2),7].slice(0,n);const a=[];let o=s===1?4:7;for(let l=0;l<n;l++)if(l===0&&t()<.6)a.push(i[l]),o=i[l];else{let c=Math.floor(t()*8),h=0;for(;(c===o||Math.abs(c-o)>4)&&h<12;)c=Math.floor(t()*8),h++;a.push(c),o=c}return a})}function zg(r="overdrive",t=Date.now()){const e=br(t),i=r==="initiate"?14:r==="nightmare"?22:18,n=r==="initiate"?1.15:r==="nightmare"?.72:.92,s=[];let a=1.6,o=-1;for(let l=0;l<i;l++){const c=l>2&&l%5===4;let h=Math.floor(e()*8);h===o&&(h=(h+2)%8),o=h,s.push({id:l,lane:h,hitTime:Number(a.toFixed(3)),isHazard:c,judged:!1,result:null}),a+=n*(c?1.12:.85+e()*.25)}return s}const th=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];function Hg(r=1){const t=new Uint8Array(9);return r===1?(t[0]=1,t[6]=1,t[2]=2,t[8]=2):(t[0]=1,t[2]=1,t[6]=2,t[8]=2),{rows:3,cols:3,phase:r,cells:t,goalGold:[6,8],goalMagenta:[0,2]}}function Zl(r,t){if(r.cells[t]===0)return[];const e=Math.floor(t/r.cols),i=t%r.cols,n=[];for(const[s,a]of th){const o=e+s,l=i+a;if(o<0||o>=r.rows||l<0||l>=r.cols)continue;const c=o*r.cols+l;r.cells[c]===0&&n.push(c)}return n}function eo(r){return r.goalGold.every(t=>r.cells[t]===1)&&r.goalMagenta.every(t=>r.cells[t]===2)}function Jl(r){if(eo(r))return null;const t=o=>Array.from(o).join(""),e=new Uint8Array(9);for(const o of r.goalGold)e[o]=1;for(const o of r.goalMagenta)e[o]=2;const i=t(e),n=t(r.cells),s=new Set([n]),a=[{cells:new Uint8Array(r.cells),firstMove:null,dist:0}];for(;a.length;){const o=a.shift();for(let l=0;l<9;l++){if(o.cells[l]===0)continue;const c=Math.floor(l/3),h=l%3;for(const[d,u]of th){const f=c+d,m=h+u;if(f<0||f>=3||m<0||m>=3)continue;const v=f*3+m;if(o.cells[v]!==0)continue;const g=new Uint8Array(o.cells);g[v]=g[l],g[l]=0;const p=t(g);if(s.has(p))continue;const y=o.firstMove||{from:l,to:v};if(p===i)return{...y,movesRemaining:o.dist+1};s.add(p),a.push({cells:g,firstMove:y,dist:o.dist+1})}}}return null}const Gg={N:[-1,0],E:[0,1],S:[1,0],W:[0,-1]},Vg={E:"N",N:"E",W:"S",S:"W"},Wg={E:"S",S:"E",W:"N",N:"W"};function Xg(r=1){if(r===1){const o={"0,3":2,"2,3":1,"2,1":1,"4,1":2,"1,0":2,"3,4":1},l=["0,1","2,2","4,3"],c=["1,2","3,2"],h={};for(const[d,u]of Object.entries(o))h[d]=d==="0,3"?u:u===1?2:1;return{size:5,phase:r,emitters:[{id:"cyan",r:0,c:0,dir:"E",color:61695,hex:"#00F0FF"}],targets:l,walls:c,mirrors:h,solutionMirrors:o}}const t=6,e={"0,4":2,"3,4":1,"3,1":1,"5,1":2,"5,2":2,"1,2":1,"1,5":2,"2,0":1,"4,5":1},i=["0,1","2,4","3,2","5,4","4,2","1,3"],n=["2,1","4,4"],s={};for(const[a,o]of Object.entries(e))s[a]=a==="5,1"?o:o===1?2:1;return{size:t,phase:r,emitters:[{id:"cyan",r:0,c:0,dir:"E",color:61695,hex:"#00F0FF"},{id:"magenta",r:5,c:5,dir:"W",color:16711833,hex:"#FF0099"}],targets:i,walls:n,mirrors:s,solutionMirrors:e}}function Yg(r,t=null){const e=t||r.mirrors,i=new Set(r.walls),n=new Set(r.targets),s=new Set,a=[];for(const o of r.emitters){let l=o.r,c=o.c,h=o.dir;const d=new Set,u=[[l,c]];for(let f=0;f<r.size*r.size*4;f++){const m=`${l},${c},${h}`;if(d.has(m))break;d.add(m);const v=`${l},${c}`;if(i.has(v))break;n.has(v)&&s.add(v);const g=e[v];g===1?h=Vg[h]:g===2&&(h=Wg[h]);const[p,y]=Gg[h],x=l+p,_=c+y;if(x<0||x>=r.size||_<0||_>=r.size){u.push([l+p*.52,c+y*.52]);break}if(i.has(`${x},${_}`)){u.push([l+p*.44,c+y*.44]);break}l=x,c=_,u.push([l,c])}a.push({emitter:o,points:u})}return{beams:a,litTargets:Array.from(s),solved:r.targets.every(o=>s.has(o))}}function Ql(r,t=!1){const e=document.createElement("canvas");e.width=256,e.height=256;const i=e.getContext("2d"),n=i.createRadialGradient(128,118,22,128,128,150);if(r==="skull"?(n.addColorStop(0,"#3D002A"),n.addColorStop(1,"#090214")):r==="crown"?(n.addColorStop(0,"#3B2400"),n.addColorStop(1,"#0B0416")):(n.addColorStop(0,"#002D3E"),n.addColorStop(1,"#060314")),i.fillStyle=n,i.fillRect(0,0,256,256),i.strokeStyle=t?"#39FF14":"#FFD700",i.lineWidth=10,i.strokeRect(12,12,232,232),i.strokeStyle=r==="skull"?"#FF0099":r==="crown"?"#FFD700":"#00F0FF",i.lineWidth=4,i.strokeRect(24,24,208,208),i.save(),i.translate(128,128),i.shadowBlur=22,r==="skull"){i.shadowColor="#FF0099",i.fillStyle="#FFFFFF",i.beginPath(),i.arc(0,-14,52,Math.PI*.85,Math.PI*2.15),i.lineTo(34,48),i.lineTo(-34,48),i.closePath(),i.fill(),i.strokeStyle="#FF0099",i.lineWidth=6,i.stroke(),i.fillStyle="#FF0099",i.beginPath(),i.arc(-20,-10,14,0,Math.PI*2),i.arc(20,-10,14,0,Math.PI*2),i.fill(),i.fillStyle="#090214",i.beginPath(),i.moveTo(0,6),i.lineTo(8,22),i.lineTo(-8,22),i.closePath(),i.fill(),i.strokeStyle="#090214",i.lineWidth=5;for(const a of[-16,0,16])i.beginPath(),i.moveTo(a,31),i.lineTo(a,48),i.stroke()}else if(r==="crown"){i.shadowColor="#FFD700",i.fillStyle="#FFD700",i.beginPath(),i.moveTo(-64,44),i.lineTo(-70,-34),i.lineTo(-26,6),i.lineTo(0,-56),i.lineTo(26,6),i.lineTo(70,-34),i.lineTo(64,44),i.closePath(),i.fill(),i.strokeStyle="#FFFFFF",i.lineWidth=5,i.stroke();const a=[[-36,26,"#FF1133"],[0,26,"#00F0FF"],[36,26,"#FF0099"]];for(const[o,l,c]of a)i.fillStyle=c,i.beginPath(),i.arc(o,l,10,0,Math.PI*2),i.fill()}else i.shadowColor="#00F0FF",i.fillStyle="#00F0FF",i.beginPath(),i.moveTo(-48,54),i.lineTo(-48,-12),i.arc(0,-12,48,Math.PI,0,!1),i.lineTo(48,54),i.closePath(),i.fill(),i.strokeStyle="#FFFFFF",i.lineWidth=6,i.stroke(),i.fillStyle="#09041A",i.fillRect(-8,-42,16,66),i.fillRect(-26,-24,52,14);i.restore(),t&&(i.fillStyle="#39FF14",i.beginPath(),i.arc(214,44,18,0,Math.PI*2),i.fill(),i.fillStyle="#FFFFFF",i.beginPath(),i.arc(214,44,7,0,Math.PI*2),i.fill());const s=new go(e);return s.colorSpace=be,s}class eh{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(72*this.diff.timeMult)+i,this.board=null,this.selected=[],this.hintCells=[],this.hintTimer=0,this.isDragging=!1,this.tileMeshes=[],this.boardGroup=null,this.acidTimer=5.5,this.finished=!1,this.shaders=[],this.iconTex={},this.statusMsg="Click or drag 4 connected tiles matching the feast quota!",this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Ft(P.obsidian),this.engine.scene.fog=new Ze(1638936,.024),this.engine.baseFov=54,t.add(new Zn(P.magenta,.65));const e=new ie(P.gold,70,42,1.3);e.position.set(0,10,6);const i=new ie(P.cyan,45,36,1.4);i.position.set(-10,6,2);const n=new ie(P.crimson,48,36,1.4);n.position.set(10,6,2),t.add(e,i,n),this.engine.registerFlickerLight(e,{amp:.15,jitter:.04,warmShift:.035,phase:.8}),t.add(this.engine.pbr.makeDustField({count:80,spreadX:22,spreadY:12,spreadZ:16,zOffset:-3,size:.26,opacity:.48}));const s=_i({tileScale:.4,accentA:P.crimson,accentB:P.gold});this.shaders.push(s);const a=new D(new ye(46,46),s);a.rotation.x=-Math.PI/2,a.position.y=-2.2,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,25,13.8,P.crimson);o.position.set(0,4.9,-11.2),t.add(o),this.watchEye=this.engine.buildEyeOfVorath(1.15,{irisA:P.crimson,irisB:P.gold}),this.watchEye.position.set(0,8.6,-7.8),t.add(this.watchEye),this.shaders.push(this.watchEye.userData.eyeMat,this.watchEye.userData.oilMat);const l=this.engine.pbr.carvedGold({repeatX:2,repeatY:3,emissiveIntensity:.16}),c=this.engine.pbr.burnishedGold({emissiveIntensity:.16,roughness:.16}),h=[new k(0,0),new k(.54,0),new k(.46,.22),new k(.2,.55),new k(.14,1.85),new k(.26,2.35),new k(.14,2.85),new k(.4,3.45),new k(0,3.45)],d=new Ui(h,18);for(const u of[-6.8,6.8]){const f=new D(d,l);f.position.set(u,-1.6,-1.6);const m=new D(new Gt(.08,.09,.65,10),new me({color:16773316,emissive:16755234,emissiveIntensity:.3,roughness:.6}));m.position.set(u,2.15,-1.6);const v=this.engine.pbr.makeGlowSprite(16765552,1.65,.92);v.position.set(u,2.68,-1.6);const g=new D(new Vt(.42,.04,8,20),c);g.rotation.x=Math.PI/2,g.position.set(u,1.85,-1.6),t.add(f,m,v,g)}for(const u of["skull","crown","grave"])this.iconTex[u]=Ql(u,!1),this.iconTex[`${u}_candle`]=Ql(u,!0);this.boardGroup=new Yt,t.add(this.boardGroup),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5.2})}_startPhase(t){this.phase=t,this.selected=[],this.hintCells=[],this.hintTimer=0,this.acidTimer=t===2?4.8*this.diff.hazardRate:999,this.board=Dg(t,Date.now()+t*997),this._rebuildBoardMeshes(),this.statusMsg=t===1?`PHASE I: Carve ${this.board.sliceCount} connected slices of 4 (2 Skulls · 1 Crown · 1 Grave)`:"PHASE II OVERDRIVE: Carve 4 slices of 5 (2 Skulls · 2 Crowns · 1 Grave) — DODGE ACID!",this._renderSubHud()}_rebuildBoardMeshes(){for(;this.boardGroup.children.length;){const f=this.boardGroup.children[0];this.boardGroup.remove(f)}this.tileMeshes=[];const{rows:t,cols:e,symbols:i,candles:n}=this.board,s=1.72,a=(e-1)*s/2,o=(t-1)*s/2,l=e*s+1.5,c=t*s+1.4,h=new D(new Bt(l,.45,c),Xi({tint:P.crimson,intensity:1}));h.position.y=-.35,this.shaders.push(h.material);const d=new D(new Bt(l+.34,.24,c+.34),this.engine.pbr.carvedGold({repeatX:5,repeatY:1,emissiveIntensity:.16}));d.position.y=-.18,this.boardGroup.add(h,d);const u=new me({color:P.plumVoid,emissive:P.crimson,emissiveIntensity:.22,metalness:.72,roughness:.28});for(let f=0;f<t;f++)for(let m=0;m<e;m++){const v=f*e+m,g=i[v],p=n.includes(v),y=new Ut({map:this.iconTex[p?`${g}_candle`:g],color:16777215}),x=u.clone(),_=new Bt(1.54,.88,1.54),L=new D(_,[x,x,y,x,x,x]),T=m*s-a,A=f*s-o+.45;L.position.set(T,.36,A),L.userData={idx:v,baseY:.36,sideMat:x,topMat:y,hasCandle:p};const I=new D(new ni(.92,1.12,4),new Ut({color:P.gold,side:_e,transparent:!0,opacity:0}));if(I.rotation.x=-Math.PI/2,I.rotation.z=Math.PI/4,I.position.y=.46,L.add(I),L.userData.ring=I,p){const b=new D(new Gt(.08,.09,.55,8),new me({color:P.gold,metalness:.95,roughness:.15}));b.position.set(.52,.72,-.52);const M=new D(new ci(.11,.28,5),new Ut({color:P.acidLime}));M.position.set(.52,1.12,-.52),L.add(b,M)}this.boardGroup.add(L),this.tileMeshes.push(L)}this.engine.camera.position.set(0,this.phase===1?6.6:7.2,this.phase===1?9.6:10.6),this.engine.camera.lookAt(0,1.05,-1.6)}_toggleTile(t,e=!1){if(this.finished||this.board.sliced[t])return;const i=this.selected.indexOf(t);if(i!==-1)e||(this.selected.splice(i,1),this.engine.audio.playTone(300,.06,"triangle",.1));else{if(this.selected.length>=this.board.sliceSize)return;this.selected.push(t);const n=[349,440,523,587,698][Math.min(4,this.selected.length-1)];this.engine.audio.playTone(n,.09,"triangle",.14)}this.selected.length===this.board.sliceSize?this._attemptCarve():this._renderSubHud()}_attemptCarve(){const t=Jc(this.board,this.selected);if(t.valid){const e=[...this.selected];this.selected=[],this.hintCells=[];let i=!1,n=0;const s=new R;for(const o of e){this.board.sliced[o]=!0,this.board.acid[o]&&(this.board.acid[o]=!1,n++),this.board.candles.includes(o)&&(i=!0);const l=this.tileMeshes[o];s.add(l.position),this.engine.spawnBurst(l.position.clone().add(new R(0,.6,0)),{color:i?P.acidLime:P.gold,secondaryColor:P.magenta,count:14,speed:7.5}),l.visible=!1}if(s.divideScalar(e.length),i){const{rows:o,cols:l}=this.board;for(const c of e){const h=Math.floor(c/l),d=c%l;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const m=h+u,v=d+f;if(m>=0&&m<o&&v>=0&&v<l){const g=m*l+v;this.board.acid[g]&&(this.board.acid[g]=!1,n++)}}}}this.board.slicesCleared++;const a=this.engine.state.addScore(420+n*120,2,22);if(this.wingScore+=a,this.timeLeft+=4,this.engine.audio.playSfx("slash",{volume:.72,rate:1.1}),this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.addShake(.24),this.engine.addHitStop(.035),this.engine.flashScreen(i?"rgba(57, 255, 20, 0.34)":"rgba(255, 215, 0, 0.34)",200),this.engine.spawnFloatingText(i?`PURIFIED SLICE! +${a} · +4s`:`SLICE CARVED! +${a} · +4s`,s,i?"#39FF14":"#FFD700","lg"),this.statusMsg=`CLEAN CUT! ${this.board.slicesCleared}/${this.board.sliceCount} slices served!`,this.engine.state.data.combo>=4&&this.engine.host.taunt("combo",{cooldown:5,mood:"combo"}),this.board.slicesCleared>=this.board.sliceCount)if(this.phase===1){this.timeLeft+=Math.round(38*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.85}),this.engine.spawnFloatingText("PHASE II: ACID FROSTING!",null,"#FF0099","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0;const o=Math.round(this.timeLeft*25);this.wingScore+=this.engine.state.addScore(1100+o,3,40),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}else if(!$l(this.board)){this.statusMsg="DEAD-END CUT! Cake reforming fresh — keep your slices tight!",this.engine.audio.playErrorBuzz(),this.engine.spawnFloatingText("DEAD-END — REBAKING CAKE!",null,"#FF0099","md"),this._startPhase(this.phase);return}}else this.statusMsg=t.reason,this.selected=[],this.engine.state.breakCombo(8),this.engine.audio.playErrorBuzz(),this.engine.addShake(.28),this.engine.flashScreen("rgba(255, 17, 51, 0.34)",180),this.engine.spawnFloatingText(t.reason,null,"#FF1133","sm"),this.engine.host.taunt("mistake",{cooldown:4.5,mood:"taunt"});this._renderSubHud()}triggerHint(){const t=$l(this.board);if(!t){this._startPhase(this.phase);return}this.hintCells=t,this.hintTimer=4.2,this.selected=[],this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.65,rate:.8}),this.statusMsg="EYE VISION: Highlighted one balanced contiguous slice in cyan!",this._renderSubHud()}triggerPurifyOverdrive(){if(!this.engine.state.consumeOverdrive(50))return;let t=0;for(let e=0;e<this.board.acid.length;e++)this.board.acid[e]&&(this.board.acid[e]=!1,t++);this.timeLeft+=8,this.engine.audio.playSfx("burst",{volume:.85,rate:1.2}),this.engine.flashScreen("rgba(57, 255, 20, 0.45)",250),this.engine.spawnFloatingText(`OVERDRIVE PURIFY! ${t} ACID +8s`,null,"#39FF14","lg"),this._renderSubHud()}_hitTile(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=this.tileMeshes.filter(n=>n.visible),i=this.engine.raycaster.intersectObjects(e,!1);return i.length?i[0].object.userData.idx:-1}onPointerDown(t,e){if(this.finished)return;this.isDragging=!0;const i=this._hitTile(e);i!==-1&&this._toggleTile(i,!1)}onPointerMove(t,e){if(this.finished)return;const i=this._hitTile(e);this.engine.canvas.style.cursor=i!==-1?"pointer":"default",this.isDragging&&i!==-1&&!this.selected.includes(i)&&this._toggleTile(i,!0)}onPointerUp(){this.isDragging=!1}onKeyDown(t){t.code==="KeyC"||t.code==="Backspace"?(this.selected=[],this._renderSubHud()):t.code==="KeyH"?this.triggerHint():t.code==="KeyR"?this._startPhase(this.phase):t.code==="KeyE"&&this.triggerPurifyOverdrive()}_renderSubHud(){var n,s,a;if(!this.hudEl||!this.board)return;const t=this.board.quota,e={skull:0,crown:0,grave:0};for(const o of this.selected)e[this.board.symbols[o]]++;const i=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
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
            <em style="color:#FF0099">☠ ${e.skull}/${t.skull}</em>
            <em style="color:#FFD700">♛ ${e.crown}/${t.crown}</em>
            <em style="color:#00F0FF">✝ ${e.grave}/${t.grave}</em>
          </span>
        </div>
        <button class="hud-action-btn" id="btn-cake-hint" type="button">EYE HINT [H]</button>
        <button class="hud-action-btn ${i?"ready":"disabled"}" id="btn-cake-od" type="button">PURIFY [E]</button>
        <button class="hud-action-btn" id="btn-cake-reset" type="button">REBAKE [R]</button>
      </div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
        <span><kbd>C</kbd> CLEAR SELECTION</span>
      </div>
    `,(n=document.getElementById("btn-cake-hint"))==null||n.addEventListener("click",()=>this.triggerHint()),(s=document.getElementById("btn-cake-od"))==null||s.addEventListener("click",()=>this.triggerPurifyOverdrive()),(a=document.getElementById("btn-cake-reset"))==null||a.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintCells=[]);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);if(this.watchEye&&(this.watchEye.userData.eyeMat.uniforms.uLook.value.set(this.engine.pointer.x,this.engine.pointer.y),this.watchEye.userData.eyeMat.uniforms.uRage.value=this.phase===2?.55:.1),this.phase===2&&(this.acidTimer-=t,this.acidTimer<=0)){this.acidTimer=4.6*this.diff.hazardRate;const i=[];for(let n=0;n<this.board.symbols.length;n++)!this.board.sliced[n]&&!this.board.acid[n]&&i.push(n);if(i.length){const n=i[Math.floor(Math.random()*i.length)];this.board.acid[n]=!0,this.engine.audio.playTone(150,.18,"sawtooth",.14),this.engine.spawnBurst(this.tileMeshes[n].position.clone().add(new R(0,.5,0)),{color:P.magenta,secondaryColor:P.acidLime,count:10,speed:4});const s=this.board.acid.filter(Boolean).length;s>=5&&(this.timeLeft=Math.max(1,this.timeLeft-2.5),this.statusMsg=`ACID SURGE! Slice magenta tiles or golden candles (${s} corrupted)!`)}}for(let i=0;i<this.tileMeshes.length;i++){const n=this.tileMeshes[i];if(!n.visible)continue;const s=this.selected.includes(i),a=this.hintCells.includes(i),o=this.board.acid[i],l=n.userData.baseY+(s?.42:a?.22+Math.sin(e*9)*.08:0);n.position.y+=(l-n.position.y)*Math.min(1,t*14),s?(n.userData.ring.material.color.setHex(P.gold),n.userData.ring.material.opacity=.95,n.userData.topMat.color.setHex(16777215)):a?(n.userData.ring.material.color.setHex(P.cyan),n.userData.ring.material.opacity=.65+Math.sin(e*10)*.35,n.userData.topMat.color.setHex(14221311)):o?(n.userData.ring.material.color.setHex(P.magenta),n.userData.ring.material.opacity=.55+Math.sin(e*12+i)*.4,n.userData.topMat.color.setHex(16733644)):(n.userData.ring.material.opacity=0,n.userData.topMat.color.setHex(16777215))}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const i=document.getElementById("cake-clock");i&&(i.textContent=`${this.timeLeft.toFixed(1)}s`,i.className=`v ${this.timeLeft<15?"text-crimson":"text-gold"}`)}this.timeLeft<=0&&(this.finished=!0,this.engine.audio.playErrorBuzz(),this.onFail&&this.onFail({reason:"The Banquet clock struck midnight!"}))}}dispose(){this.engine.canvas.style.cursor="default";for(const t of Object.values(this.iconTex))t.dispose();this.hudEl&&(this.hudEl.innerHTML="")}}class qg{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.board=null,this.turn="player",this.selectedFrom=-1,this.validMoves=[],this.solarArmed=!1,this.turnMax=8.5,this.turnClock=8.5+Math.min(6,i*.5),this.totalClock=Math.round(95*this.diff.timeMult)+i,this.aiDelay=0,this.finished=!1,this.statusMsg="Select a CYAN orb: green = CLONE (+1), gold = LEAP (jump 2)!",this.cellMeshes=[],this.pieceMeshes=[],this.gears=[],this.shaders=[],this.boardGroup=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Ft(P.obsidian),this.engine.scene.fog=new Ze(1049126,.024),this.engine.baseFov=54,t.add(new Zn(P.ultraviolet,.65));const e=new ie(P.cyan,65,42,1.3);e.position.set(0,11,5);const i=new ie(P.acidLime,48,38,1.4);i.position.set(-10,6,0);const n=new ie(P.magenta,48,38,1.4);n.position.set(10,6,0),t.add(e,i,n),this.engine.registerFlickerLight(e,{amp:.13,jitter:.035,warmShift:0,phase:1.4}),t.add(this.engine.pbr.makeDustField({count:80,spreadX:22,spreadY:12,spreadZ:16,zOffset:-3,size:.26,opacity:.48}));const s=_i({tileScale:.4,accentA:P.acidLime,accentB:P.ultraviolet});this.shaders.push(s);const a=new D(new ye(46,46),s);a.rotation.x=-Math.PI/2,a.position.y=-2.4,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.2,P.acidLime);o.position.set(0,5.2,-12.2),t.add(o);const l=this.engine.pbr.carvedGold({repeatX:5,repeatY:1,emissiveIntensity:.16}),c=new D(new Vt(6.2,.24,16,72),l);c.rotation.x=Math.PI/2,c.position.y=-.15,t.add(c),this.gears.push({mesh:c,speed:.22});const h=new D(new Vt(2.6,.18,8,16),l);h.position.set(-7.6,2.2,-3.5);const d=h.clone();d.position.x=7.6,t.add(h,d),this.gears.push({mesh:h,speed:.9},{mesh:d,speed:-.9}),this.boardGroup=new Yt,t.add(this.boardGroup),this.playerMat=new me({color:P.cyan,emissive:P.cyan,emissiveIntensity:.72,metalness:.25,roughness:.12}),this.vorathMat=Xi({tint:P.magenta,intensity:1.75,speed:2.6}),this.shaders.push(this.vorathMat),this.sporeMat=new Ut({color:P.acidLime}),this.wallMat=new me({color:P.plumVoid,emissive:P.ultraviolet,emissiveIntensity:.55,metalness:.9,roughness:.18}),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_startPhase(t){this.phase=t,this.board=Fg(t),this.turn="player",this.selectedFrom=-1,this.validMoves=[],this.solarArmed=!1,this.turnMax=(t===1?8.5:7)*this.diff.timeMult,this.turnClock=this.turnMax,this._rebuildGrid(),this._syncPieces(),this.statusMsg=t===1?"PHASE I (5×5): Claim ≥ 60% of the slide or win by count! Detonate LIME spores!":"PHASE II (7×7): Mutation Lab! Avoid obsidian walls & chain 3 LIME spore blasts!",this._renderSubHud()}_cellWorld(t){const{size:e}=this.board,i=e===5?1.56:1.22,n=(e-1)*i/2,s=Math.floor(t/e),a=t%e;return new R(a*i-n,.12,s*i-n+.3)}_rebuildGrid(){for(;this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);this.cellMeshes=[],this.pieceMeshes=[];const{size:t}=this.board,e=t===5?1.56:1.22,i=e*.88,n=t*e+.9,s=new D(new Bt(n,.36,n),new me({color:P.indigoVoid,emissive:P.ultraviolet,emissiveIntensity:.3,metalness:.85,roughness:.16}));s.position.set(0,-.22,.3),this.boardGroup.add(s);for(let a=0;a<t*t;a++){const o=this._cellWorld(a),l=Math.floor(a/t),c=a%t,h=(l+c)%2===0?722208:1247027,d=new me({color:h,emissive:h,emissiveIntensity:.35,metalness:.55,roughness:.25}),u=new D(new Bt(i,.16,i),d);u.position.set(o.x,0,o.z),u.userData={idx:a,baseColor:h,mat:d};const f=new D(new ni(i*.3,i*.45,24),new Ut({color:P.emerald,side:_e,transparent:!0,opacity:0}));f.rotation.x=-Math.PI/2,f.position.y=.1,u.add(f),u.userData.hl=f,this.boardGroup.add(u),this.cellMeshes.push(u),this.pieceMeshes.push(null)}this.engine.camera.position.set(0,t===5?6.8:7.6,t===5?9.8:10.9),this.engine.camera.lookAt(0,1.15,-1.6)}_syncPieces(){const{size:t,cells:e}=this.board,i=t===5?.52:.41;for(let n=0;n<e.length;n++){const s=e[n],a=this.pieceMeshes[n];if(a&&a.userData.kind===s||(a&&(this.boardGroup.remove(a),this.pieceMeshes[n]=null),s===Ot.EMPTY))continue;const o=this._cellWorld(n);let l;if(s===Ot.PLAYER){l=new D(new xo(i,1),this.playerMat),l.position.set(o.x,i+.08,o.z);const c=new D(new Vt(i*.72,.045,8,18),new Ut({color:P.gold}));c.rotation.x=Math.PI/2,l.add(c)}else if(s===Ot.VORATH){l=new D(new _r(i*1.03,1),this.vorathMat),l.position.set(o.x,i+.08,o.z);const c=new D(new Ke(i*.26,8,8),new Ut({color:P.magenta}));c.position.set(0,i*.75,0),l.add(c)}else if(s===Ot.SPORE){l=new D(new de(i*.86,0),this.sporeMat),l.position.set(o.x,i+.16,o.z);const c=new D(new Vt(i*.98,.05,8,20),new Ut({color:P.opticWhite}));l.add(c)}else if(s===Ot.WALL){l=new D(new Bt(i*2.35,i*2.1,i*2.35),this.wallMat),l.position.set(o.x,i*1.05,o.z);const c=new D(new Bt(i*2.4,.08,i*2.4),new Ut({color:P.ultraviolet}));c.position.y=i*1.05,l.add(c)}l.userData={idx:n,kind:s,pop:1.45,baseY:l.position.y},this.boardGroup.add(l),this.pieceMeshes[n]=l}}_executePlayerMove(t){const e=this.turnClock>this.turnMax-2.8,i=mr(this.board,t,Ot.PLAYER);this.board=i.board,this.selectedFrom=-1,this.validMoves=[],this._syncPieces();const n=this._cellWorld(t.to),s=this.engine.state.addScore(140+i.converted.length*130+i.sporeBlasts.length*320+(e?110:0),i.converted.length>0||i.sporeBlasts.length>0?1:0,10+i.converted.length*5+(e?10:0));this.wingScore+=s,i.sporeBlasts.length?(this.engine.audio.playSfx("burst",{volume:.9,rate:1.15}),this.engine.addShake(.42),this.engine.addHitStop(.05),this.engine.flashScreen("rgba(57, 255, 20, 0.42)",240),this.engine.spawnBurst(n,{color:P.acidLime,secondaryColor:P.cyan,count:40,speed:12,scale:1.4}),this.engine.spawnFloatingText(`SPORE BLAST! +${s}`,n,"#39FF14","lg")):i.converted.length?(this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(n,{color:P.cyan,secondaryColor:P.gold,count:16+i.converted.length*4,speed:8}),this.engine.spawnFloatingText(e?`FAST FLIP ×${i.converted.length}! +${s}`:`INFECT ×${i.converted.length}! +${s}`,n,"#00F0FF","md")):(this.engine.audio.playTone(460,.1,"triangle",.16),this.engine.spawnBurst(n,{color:P.cyan,secondaryColor:P.opticWhite,count:8,speed:4})),!this._checkEndConditions()&&(this.turn="ai_wait",this.aiDelay=.42,this.statusMsg="Vorath mutating oil-slick response...",this._renderSubHud())}_executeAiTurn(){const t=Og(this.board,this.diff.aiDepth);if(t){const e=mr(this.board,t,Ot.VORATH);this.board=e.board,this._syncPieces();const i=this._cellWorld(t.to);this.engine.audio.playSfx("impact",{volume:.42,rate:1.25}),this.engine.spawnBurst(i,{color:P.magenta,secondaryColor:P.ultraviolet,count:14,speed:6}),e.converted.length>=3&&(this.engine.addShake(.24),this.engine.flashScreen("rgba(255, 0, 153, 0.3)",180),this.engine.host.taunt("mistake",{cooldown:6,mood:"taunt"}))}if(!this._checkEndConditions()){if(ps(this.board,Ot.PLAYER).length===0){this._checkEndConditions(!0);return}this.turn="player",this.turnClock=this.turnMax,this.statusMsg="YOUR TURN — Select a CYAN orb to clone or leap!",this._renderSubHud()}}_checkEndConditions(t=!1){const e=to(this.board),i=e.player/Math.max(1,e.playable),n=ps(this.board,Ot.VORATH).length,s=ps(this.board,Ot.PLAYER).length,a=this.phase===1?.58:.54,o=e.vorath===0||e.player>=8&&i>=a,l=t||e.empty===0||n===0&&s===0||e.player===0;return o||l&&e.player>e.vorath?(this.phase===1?(this.wingScore+=this.engine.state.addScore(650,2,25),this.totalClock+=Math.round(48*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.spawnFloatingText("SLIDE I CONQUERED! PHASE II!",null,"#39FF14","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2)):(this.finished=!0,this.wingScore+=this.engine.state.addScore(1250+Math.round(this.totalClock*20),3,45),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore})),!0):l&&e.vorath>=e.player?(this.engine.audio.playErrorBuzz(),this.engine.state.breakCombo(15),this.engine.spawnFloatingText("OVERRUN! STERILIZING SLIDE...",null,"#FF1133","lg"),this._startPhase(this.phase),!0):(n===0&&this.turn==="ai_wait"&&(this.turn="player",this.turnClock=this.turnMax),!1)}armSolarBurst(){this.engine.state.data.overdrive<50||this.turn!=="player"||(this.solarArmed=!this.solarArmed,this.selectedFrom=-1,this.validMoves=[],this.statusMsg=this.solarArmed?"SOLAR BURST ARMED! Click ANY tile to convert a 5-tile GOLD CROSS!":"Solar Burst disarmed. Pick a CYAN orb.",this._renderSubHud())}_hitCell(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=[...this.cellMeshes,...this.pieceMeshes.filter(Boolean)],i=this.engine.raycaster.intersectObjects(e,!0);if(!i.length)return-1;let n=i[0].object;for(;n&&n.userData.idx===void 0;)n=n.parent;return n?n.userData.idx:-1}onPointerMove(t,e){if(this.finished)return;const i=this._hitCell(e);this.engine.canvas.style.cursor=i!==-1&&this.turn==="player"?"pointer":"default"}onPointerDown(t,e){if(this.finished||this.turn!=="player")return;const i=this._hitCell(e);if(i===-1)return;if(this.solarArmed){if(!this.engine.state.consumeOverdrive(50)){this.solarArmed=!1,this._renderSubHud();return}this.solarArmed=!1;const s=Ng(this.board,i,Ot.PLAYER);this.board=s.board,this._syncPieces();const a=this._cellWorld(i),o=this.engine.state.addScore(250+s.converted.length*140,2,0);this.wingScore+=o,this.engine.audio.playSfx("burst",{volume:.95,rate:1.3}),this.engine.addShake(.45),this.engine.flashScreen("rgba(255, 215, 0, 0.5)",280),this.engine.spawnBurst(a,{color:P.gold,secondaryColor:P.cyan,count:44,speed:12,scale:1.5}),this.engine.spawnFloatingText(`SOLAR BURST! +${o}`,a,"#FFD700","lg"),this._checkEndConditions()||(this.turn="ai_wait",this.aiDelay=.48),this._renderSubHud();return}if(this.board.cells[i]===Ot.PLAYER){this.selectedFrom=i,this.validMoves=Ug(this.board,i,Ot.PLAYER),this.engine.audio.playTone(520,.08,"sine",.14),this._renderSubHud();return}const n=this.validMoves.find(s=>s.to===i);n&&this._executePlayerMove(n)}onKeyDown(t){t.code==="KeyE"?this.armSolarBurst():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var s,a;if(!this.hudEl||!this.board)return;const t=to(this.board),e=Math.round(t.player/Math.max(1,t.playable)*100),i=this.phase===1?58:54,n=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">PHASE ${this.phase}/2 · LAB</span>
          <span class="v text-cyan">YOU ${t.player} (${e}% / ${i}%)</span>
        </div>
        <div class="subhud-pill">
          <span class="k">VORATH</span>
          <span class="v text-magenta">${t.vorath}</span>
        </div>
        <div class="subhud-pill">
          <span class="k">TURN CLOCK</span>
          <span class="v ${this.turnClock<2.5?"text-crimson":"text-lime"}" id="inf-turn-clock">${this.turnClock.toFixed(1)}s</span>
        </div>
        <div class="subhud-pill">
          <span class="k">TOTAL</span>
          <span class="v text-gold" id="inf-total-clock">${this.totalClock.toFixed(0)}s</span>
        </div>
        <button class="hud-action-btn ${this.solarArmed?"armed":n?"ready":"disabled"}" id="btn-inf-solar" type="button">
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
    `,(s=document.getElementById("btn-inf-solar"))==null||s.addEventListener("click",()=>this.armSolarBurst()),(a=document.getElementById("btn-inf-reset"))==null||a.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(this.finished)return;this.totalClock=Math.max(0,this.totalClock-t);for(const n of this.shaders)n.uniforms.uTime&&(n.uniforms.uTime.value=e);for(const n of this.gears)n.mesh.rotation.z+=n.speed*t;this.turn==="player"?(this.turnClock-=t,this.turnClock<=0&&(this.engine.state.breakCombo(10),this.engine.audio.playErrorBuzz(),this.engine.spawnFloatingText("TOO SLOW! VORATH STRIKES!",null,"#FF0099","md"),this.selectedFrom=-1,this.validMoves=[],this.turn="ai_wait",this.aiDelay=.25)):this.turn==="ai_wait"&&(this.aiDelay-=t,this.aiDelay<=0&&this._executeAiTurn());const i=new Map(this.validMoves.map(n=>[n.to,n]));for(let n=0;n<this.cellMeshes.length;n++){const a=this.cellMeshes[n].userData.hl;if(this.solarArmed&&this.board.cells[n]!==Ot.WALL)a.material.color.setHex(P.gold),a.material.opacity=.42+Math.sin(e*10+n)*.2;else if(n===this.selectedFrom)a.material.color.setHex(P.opticWhite),a.material.opacity=.95;else if(i.has(n)){const o=i.get(n);a.material.color.setHex(o.hitsSpore?P.acidLime:o.isJump?P.gold:P.emerald),a.material.opacity=.72+Math.sin(e*8)*.25}else a.material.opacity=0}for(let n=0;n<this.pieceMeshes.length;n++){const s=this.pieceMeshes[n];if(!s)continue;s.userData.pop>1&&(s.userData.pop=Math.max(1,s.userData.pop-t*3.8));const a=s.userData.pop*(n===this.selectedFrom?1.18+Math.sin(e*10)*.06:1);s.scale.setScalar(a),s.userData.kind===Ot.SPORE?(s.rotation.y=e*3.2,s.rotation.x=e*1.9):s.userData.kind!==Ot.WALL&&(s.rotation.y=e*1.1+n*.3,s.position.y=s.userData.baseY+Math.sin(e*3.2+n)*.04)}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const n=document.getElementById("inf-turn-clock"),s=document.getElementById("inf-total-clock");n&&(n.textContent=`${this.turnClock.toFixed(1)}s`,n.className=`v ${this.turnClock<2.5?"text-crimson":"text-lime"}`),s&&(s.textContent=`${this.totalClock.toFixed(0)}s`)}this.totalClock<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The specimen dome collapsed!"}))}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}class $g{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(78*this.diff.timeMult)+i,this.puzzle=null,this.queens=[],this.blocked=new Set,this.fallingShards=[],this.shardTimer=5.2,this.hintIdx=-1,this.hintTimer=0,this.finished=!1,this.statusMsg="Crown 5 Queens with zero crossing lasers! Smash falling purple shards!",this.tileMeshes=[],this.laserGroup=null,this.boardGroup=null,this.gears=[],this.shaders=[],this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Ft(P.obsidian),this.engine.scene.fog=new Ze(202777,.022),this.engine.baseFov=54,t.add(new Zn(P.emerald,.55));const e=new ie(P.gold,70,44,1.3);e.position.set(0,11,6);const i=new ie(P.cobalt,50,38,1.3);i.position.set(-10,7,1);const n=new ie(P.emerald,50,38,1.3);n.position.set(10,7,1),t.add(e,i,n),this.engine.registerFlickerLight(e,{amp:.15,jitter:.04,warmShift:.035,phase:2}),t.add(this.engine.pbr.makeDustField({count:85,spreadX:22,spreadY:12,spreadZ:16,zOffset:-3,size:.26,opacity:.48}));const s=_i({tileScale:.38,accentA:P.emerald,accentB:P.cobalt});this.shaders.push(s);const a=new D(new ye(46,46),s);a.rotation.x=-Math.PI/2,a.position.y=-2.4,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.4,P.emerald);o.position.set(0,5.2,-12.4),t.add(o);const l=this.engine.pbr.carvedGold({repeatX:5,repeatY:1,emissiveIntensity:.16}),c=[{pos:[-7.4,3.6,-5],r:2.8,spd:.45},{pos:[7.4,3.6,-5],r:2.8,spd:-.45},{pos:[0,-.35,.25],r:5.8,spd:.16,flat:!0}];for(const h of c){const d=new Yt,u=new D(new Vt(h.r,.18,8,28),l);d.add(u);for(let f=0;f<12;f++){const m=f/12*Math.PI*2,v=new D(new Bt(.32,.55,.24),l);v.position.set(Math.cos(m)*(h.r+.26),Math.sin(m)*(h.r+.26),0),v.rotation.z=m-Math.PI/2,d.add(v)}d.position.set(...h.pos),h.flat&&(d.rotation.x=Math.PI/2),t.add(d),this.gears.push({mesh:d,speed:h.spd,flat:!!h.flat})}this.boardGroup=new Yt,this.laserGroup=new Yt,t.add(this.boardGroup,this.laserGroup),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_buildQueenMesh(t=!1){const e=new Yt,i=this.engine.pbr,n=t?i.facetedCrystal({color:P.emerald,opacity:.94,emissive:34884,emissiveIntensity:.55}):i.carvedGold({repeatX:2,repeatY:3,emissiveIntensity:.2}),s=i.burnishedGold({emissiveIntensity:.2,roughness:.14}),a=[new k(0,0),new k(.49,0),new k(.48,.09),new k(.39,.17),new k(.42,.23),new k(.31,.35),new k(.18,.72),new k(.15,1.02),new k(.28,1.15),new k(.22,1.24),new k(.34,1.48),new k(.26,1.54),new k(0,1.52)];e.add(new D(new Ui(a,28),n));for(let c=0;c<8;c++){const h=c/8*Math.PI*2,d=new D(new ci(.045,.22,5),t?s:n);d.position.set(Math.cos(h)*.3,1.6,Math.sin(h)*.3),d.rotation.z=-Math.cos(h)*.22,d.rotation.x=Math.sin(h)*.22,e.add(d)}const o=new D(new de(.15,0),i.facetedCrystal({color:t?P.emerald:P.cyan,opacity:.98,emissive:t?P.emerald:P.cyan,emissiveIntensity:1.1}));o.position.y=1.82;const l=i.makeGlowSprite(t?P.emerald:P.cyan,.65,.55);return l.position.copy(o.position),e.add(o,l),e.userData={mat:n,orb:o},e}_cellWorld(t,e){const i=this.puzzle.n,n=i===5?1.56:1.34,s=(i-1)*n/2;return new R(e*n-s,.12,t*n-s+.3)}_startPhase(t){for(this.phase=t,this.puzzle=Bg(t,Date.now()+t*313),this.queens=[],this.blocked.clear(),this.fallingShards=[],this.hintIdx=-1,this.hintTimer=0,this.shardTimer=(t===1?5.6:4.2)*this.diff.hazardRate;this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);for(;this.laserGroup.children.length;)this.laserGroup.remove(this.laserGroup.children[0]);this.tileMeshes=[];const e=this.puzzle.n,i=e===5?1.56:1.34,n=e*i+.85,s=new D(new Bt(n,.34,n),new me({color:P.gold,emissive:P.moltenGold,emissiveIntensity:.35,metalness:.96,roughness:.16}));s.position.set(0,-.2,.3),this.boardGroup.add(s);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const l=a*e+o,c=this._cellWorld(a,o),h=(a+o)%2===0,d=h?337978:656415,u=new me({color:d,emissive:h?19034:1573944,emissiveIntensity:.42,metalness:.65,roughness:.18}),f=new D(new Bt(i*.94,.16,i*.94),u);f.position.set(c.x,0,c.z),f.userData={idx:l,r:a,c:o,mat:u,baseHex:d};const m=new D(new ni(i*.28,i*.42,4),new Ut({color:P.cyan,side:_e,transparent:!0,opacity:0}));m.rotation.x=-Math.PI/2,m.rotation.z=Math.PI/4,m.position.y=.1,f.add(m),f.userData.ring=m,this.boardGroup.add(f),this.tileMeshes.push(f)}for(const[a,o]of this.puzzle.locked){const l=this._buildQueenMesh(!0),c=this._cellWorld(a,o);l.position.set(c.x,.08,c.z),l.userData.r=a,l.userData.c=o,this.boardGroup.add(l),this.queens.push({r:a,c:o,locked:!0,mesh:l})}this.engine.camera.position.set(0,e===5?6.7:7.4,e===5?9.8:10.8),this.engine.camera.lookAt(0,1.2,-1.6),this._rebuildLasers(),this.statusMsg=`PHASE ${t}/2 (${e}×${e}): Place ${e} Queens with ZERO crimson laser conflicts!`,this._renderSubHud()}_rebuildLasers(){for(;this.laserGroup.children.length;)this.laserGroup.remove(this.laserGroup.children[0]);const t=this.queens.map(n=>[n.r,n.c]),e=jl(t),i=new Set;for(const[n,s]of e){i.add(n),i.add(s);const a=this._cellWorld(this.queens[n].r,this.queens[n].c).add(new R(0,1.05,0)),l=this._cellWorld(this.queens[s].r,this.queens[s].c).add(new R(0,1.05,0)).clone().sub(a),c=l.length(),h=new D(new Gt(.065,.065,c,8),new Ut({color:P.crimson}));h.position.copy(a).addScaledVector(l,.5),h.quaternion.setFromUnitVectors(new R(0,1,0),l.normalize()),this.laserGroup.add(h)}return this.queens.forEach((n,s)=>{if(n.locked)return;const a=i.has(s);n.mesh.userData.mat.emissive.setHex(a?P.crimson:P.moltenGold),n.mesh.userData.mat.emissiveIntensity=a?1.1:.52,n.mesh.userData.orb.material.color.setHex(a?P.crimson:P.cyan)}),e.length}_spawnFallingShard(){const t=this.puzzle.n,e=new Set(this.queens.map(u=>u.r*t+u.c));for(const u of this.fallingShards)e.add(u.idx);const i=new Set(this.puzzle.solution.map(([u,f])=>u*t+f)),n=[];for(let u=0;u<t*t;u++)!e.has(u)&&!this.blocked.has(u)&&!i.has(u)&&n.push(u);if(!n.length)return;const s=n[Math.floor(Math.random()*n.length)],a=Math.floor(s/t),o=s%t,l=this._cellWorld(a,o),c=Xi({tint:P.magenta,intensity:1.8});this.shaders.push(c);const h=new D(new de(.46,0),c);h.scale.set(.85,1.8,.85),h.position.set(l.x,8.2,l.z),h.userData={isShard:!0,shardIdx:s};const d=new D(new ni(.28,.56,18),new Ut({color:P.magenta,side:_e}));d.rotation.x=-Math.PI/2,d.position.set(l.x,.14,l.z),this.boardGroup.add(h,d),this.fallingShards.push({idx:s,r:a,c:o,mesh:h,reticle:d,y:8.2,landed:!1}),this.engine.audio.playTone(210,.16,"sawtooth",.11)}_smashShard(t){this.boardGroup.remove(t.mesh,t.reticle),this.blocked.delete(t.idx),this.fallingShards=this.fallingShards.filter(i=>i!==t);const e=this.engine.state.addScore(210,1,14);this.wingScore+=e,this.engine.audio.playSfx("slash",{volume:.72,rate:1.2}),this.engine.spawnBurst(t.mesh.position.clone(),{color:P.magenta,secondaryColor:P.cyan,count:22,speed:9}),this.engine.addShake(.2),this.engine.spawnFloatingText(`SHARD SMASH +${e}`,t.mesh.position,"#00F0FF","md"),this._renderSubHud()}triggerHint(){const t=this.puzzle.n,e=this.queens.filter(a=>a.locked).map(a=>[a.r,a.c]),i=Qc(t,e,this.blocked)||this.puzzle.solution,n=new Set(this.queens.map(a=>a.r*t+a.c)),s=i.find(([a,o])=>!n.has(a*t+o));s&&(this.hintIdx=s[0]*t+s[1],this.hintTimer=4.5,this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.6}),this.statusMsg=`EYE VISION: Highlighted safe Queen square (${s[0]+1}, ${s[1]+1})!`),this._renderSubHud()}triggerShatterAllOverdrive(){if(!this.engine.state.consumeOverdrive(50))return;const t=this.fallingShards.length;for(const e of[...this.fallingShards])this.boardGroup.remove(e.mesh,e.reticle),this.blocked.delete(e.idx),this.engine.spawnBurst(e.mesh.position.clone(),{color:P.gold,secondaryColor:P.cyan,count:16,speed:8});this.fallingShards=[],this.timeLeft+=8,this.engine.audio.playSfx("burst",{volume:.85}),this.engine.flashScreen("rgba(0, 255, 136, 0.4)",220),this.engine.spawnFloatingText(`CLOCKWORK PURGE! ${t} SHARDS +8s`,null,"#00FF88","lg"),this._renderSubHud()}onPointerMove(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.fallingShards.map(s=>s.mesh),n=this.engine.raycaster.intersectObjects([...i,...this.tileMeshes],!1);this.engine.canvas.style.cursor=n.length?"pointer":"default"}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.engine.raycaster.intersectObjects(this.fallingShards.map(m=>m.mesh),!1);if(i.length){const m=this.fallingShards.find(v=>v.mesh===i[0].object);if(m){this._smashShard(m);return}}const n=this.engine.raycaster.intersectObjects(this.queens.map(m=>m.mesh),!0);let s=-1,a=-1;if(n.length){let m=n[0].object;for(;m&&m.userData.r===void 0;)m=m.parent;m&&(s=m.userData.r,a=m.userData.c)}else{const m=this.engine.raycaster.intersectObjects(this.tileMeshes,!1);m.length&&(s=m[0].object.userData.r,a=m[0].object.userData.c)}if(s===-1)return;const o=this.puzzle.n,l=s*o+a,c=this.fallingShards.find(m=>m.idx===l&&m.landed);if(c){this._smashShard(c);return}const h=this.queens.findIndex(m=>m.r===s&&m.c===a);if(h!==-1){if(this.queens[h].locked){this.statusMsg="That Emerald Relic Queen is locked into the clockwork!",this.engine.audio.playTone(240,.08,"triangle",.14),this._renderSubHud();return}this.boardGroup.remove(this.queens[h].mesh),this.queens.splice(h,1),this.engine.audio.playTone(320,.08,"triangle",.14),this._rebuildLasers(),this._renderSubHud();return}if(this.queens.length>=o){this.statusMsg=`Max ${o} Queens placed — click an existing gold Queen to move it!`,this._renderSubHud();return}const d=this._buildQueenMesh(!1),u=this._cellWorld(s,a);d.position.set(u.x,.08,u.z),d.userData.r=s,d.userData.c=a,this.boardGroup.add(d),this.queens.push({r:s,c:a,locked:!1,mesh:d}),this.hintIdx===l&&(this.hintIdx=-1);const f=this._rebuildLasers();if(f===0){const m=this.engine.state.addScore(180,1,12);if(this.wingScore+=m,this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(u.clone().add(new R(0,1.1,0)),{color:P.gold,secondaryColor:P.emerald,count:14,speed:6}),this.statusMsg=`SAFE CROWN! ${this.queens.length}/${o} Queens aligned.`,this.queens.length===o)if(this.phase===1){this.wingScore+=this.engine.state.addScore(750,2,28),this.timeLeft+=Math.round(45*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.flashScreen("rgba(0, 255, 136, 0.45)",280),this.engine.spawnFloatingText("PHASE I CHECKMATE! 6×6 NEXT!",null,"#00FF88","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0,this.wingScore+=this.engine.state.addScore(1350+Math.round(this.timeLeft*25),3,45),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(255, 215, 0, 0.55)",360),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}}else this.engine.state.breakCombo(6),this.engine.audio.playErrorBuzz(),this.engine.addShake(.2),this.statusMsg=`CONFLICT! ${f} crimson laser crossing(s) — relocate a Queen!`,this.engine.host.taunt("mistake",{cooldown:5.5,mood:"taunt"});this._renderSubHud()}onKeyDown(t){t.code==="KeyH"?this.triggerHint():t.code==="KeyE"?this.triggerShatterAllOverdrive():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var n,s,a;if(!this.hudEl||!this.puzzle)return;const t=this.puzzle.n,e=jl(this.queens.map(o=>[o.r,o.c])).length,i=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">PHASE ${this.phase}/2 · QUEENS</span>
          <span class="v text-emerald">${this.queens.length}/${t} CROWNED</span>
        </div>
        <div class="subhud-pill">
          <span class="k">CONFLICTS</span>
          <span class="v ${e===0?"text-lime":"text-crimson"}">${e}</span>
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
        <button class="hud-action-btn ${i?"ready":"disabled"}" id="btn-q-od" type="button">PURGE [E]</button>
        <button class="hud-action-btn" id="btn-q-reset" type="button">CLEAR [R]</button>
      </div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
        <span style="color:#00FF88">♛ EMERALD = RELIC</span>
        <span style="color:#FF0099">◆ CLICK SHARDS TO SMASH</span>
      </div>
    `,(n=document.getElementById("btn-q-hint"))==null||n.addEventListener("click",()=>this.triggerHint()),(s=document.getElementById("btn-q-od"))==null||s.addEventListener("click",()=>this.triggerShatterAllOverdrive()),(a=document.getElementById("btn-q-reset"))==null||a.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintIdx=-1);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);for(const i of this.gears)i.flat,i.mesh.rotation.z+=i.speed*t;this.shardTimer-=t,this.shardTimer<=0&&this.fallingShards.length<(this.phase===1?3:4)&&(this._spawnFallingShard(),this.shardTimer=(this.phase===1?6.8:4.8)*this.diff.hazardRate);for(const i of this.fallingShards)if(i.mesh.rotation.y=e*3.8,i.landed)i.reticle.rotation.z=e*3;else{i.y-=(this.phase===1?1.85:2.55)*t,i.y<=.85&&(i.y=.85,i.landed=!0,this.blocked.add(i.idx),this.engine.audio.playSfx("impact",{volume:.45,rate:1.1}),this.engine.addShake(.18),this.engine.spawnBurst(i.mesh.position.clone(),{color:P.magenta,secondaryColor:P.gold,count:12,speed:5})),i.mesh.position.y=i.y;const n=.7+Math.sin(e*14)*.25;i.reticle.scale.setScalar(n)}for(const i of this.queens)i.mesh.userData.orb.rotation.y=e*2.8;for(let i=0;i<this.tileMeshes.length;i++){const n=this.tileMeshes[i].userData.ring;i===this.hintIdx?(n.material.color.setHex(P.cyan),n.material.opacity=.65+Math.sin(e*10)*.35):n.material.opacity=0}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const i=document.getElementById("q-clock"),n=document.getElementById("q-shards");i&&(i.textContent=`${this.timeLeft.toFixed(1)}s`,i.className=`v ${this.timeLeft<15?"text-crimson":"text-gold"}`),n&&(n.textContent=`${this.fallingShards.length}`)}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Study clockwork jammed!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}const Kg=["KeyA","KeyS","KeyD","KeyF","KeyG","KeyH","KeyJ","KeyK"],jg=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8"];class Zg{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(85*this.diff.timeMult)+i,this.rounds=kg(Date.now()),this.roundIdx=0,this.demoPlaying=!1,this.demoStep=0,this.demoTimer=0,this.inputIdx=0,this.duelChart=[],this.duelTime=0,this.duelHits=0,this.duelRequired=10,this.duelMeshes=new Map,this.strikeZ=1.65,this.spawnY=10.6,this.hitY=1.15,this.fallDuration=2.05,this.keyMeshes=[],this.pipeBeams=[],this.keyPressAnim=new Float32Array(8),this.shaders=[],this.finished=!1,this.statusMsg="Listen to Vorath’s haunted hymn...",this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Ft(P.obsidian),this.engine.scene.fog=new Ze(263972,.02),this.engine.baseFov=58,t.add(new Zn(P.cobalt,.65));const e=new ie(P.gold,70,48,1.3);e.position.set(0,10,7);const i=new ie(P.magenta,55,42,1.3);i.position.set(-10,7,1);const n=new ie(P.cyan,55,42,1.3);n.position.set(10,7,1),t.add(e,i,n),this.engine.registerFlickerLight(e,{amp:.14,jitter:.04,warmShift:.03,phase:.4}),t.add(this.engine.pbr.makeDustField({count:90,spreadX:24,spreadY:14,spreadZ:18,zOffset:-3,size:.28,opacity:.52}));const s=_i({tileScale:.4,accentA:P.cobalt,accentB:P.magenta});this.shaders.push(s);const a=new D(new ye(50,50),s);a.rotation.x=-Math.PI/2,a.position.y=-1.6,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,28,15.6,P.cobalt);o.position.set(0,6.2,-11.5),t.add(o);const l=this.engine.pbr.carvedGold({repeatX:3,repeatY:5,emissiveIntensity:.18}),c=Xi({tint:P.cobalt,intensity:1.25});this.shaders.push(c);const h=new D(new Bt(11.6,1.4,3.4),this.engine.pbr.obsidianMarble({repeatX:3,repeatY:1,emissiveIntensity:.18}));h.position.set(0,-.35,2);const d=new D(new Bt(11.9,.18,3.6),l);d.position.set(0,.36,2),t.add(h,d),this.strikeLine=new D(new Bt(11.2,.12,.25),new Ut({color:P.gold,transparent:!0,opacity:.25})),this.strikeLine.position.set(0,this.hitY,.35),t.add(this.strikeLine);const u=1.32,f=7*u/2;this.keyMeshes=[],this.pipeBeams=[];for(let m=0;m<8;m++){const v=cs[m],g=m*u-f,p=8.4+Math.abs(m-3.5)*1.15,y=new D(new Gt(.32,.26,p,14),m%2===0?l:c);y.position.set(g,p/2+.3,-1.35),t.add(y);const x=new D(new Vt(.36,.06,8,18),new Ut({color:v.color}));x.rotation.x=Math.PI/2,x.position.set(g,1.5,-1.35),t.add(x);const _=Zc(v.color,.06);this.pipeBeams.push(_);const L=new D(new ye(1.18,14),_);L.position.set(g,6.8,-.3),t.add(L);const T=new me({color:P.indigoVoid,emissive:v.color,emissiveIntensity:.55,metalness:.35,roughness:.15}),A=new D(new Bt(1.1,.5,2.55),T);A.position.set(g,.65,2.15),A.userData={lane:m,mat:T,baseY:.65,spec:v};const I=new D(new Bt(.92,.08,2.25),new Ut({color:v.color}));I.position.y=.27,A.add(I),t.add(A),this.keyMeshes.push(A)}this.noteGroup=new Yt,t.add(this.noteGroup),this.engine.camera.position.set(0,4.9,9.8),this.engine.camera.lookAt(0,3.2,-2.5),this.engine.audio.playMusic("foyer"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:4.8}),this._startEchoDemo(),this._renderSubHud()}_pulsePipe(t,e=.55,i=.85,n=!0){const s=cs[t];this.keyPressAnim[t]=1;const a=(t-3.5)/3.5*.72;n&&this.engine.audio.playOrganNote(s.freq,e,i,a);const o=this.keyMeshes[t];this.engine.spawnBurst(new R(o.position.x,1.3,1.2),{color:s.color,secondaryColor:P.gold,count:9,speed:5.5,gravity:-2,life:.45})}_startEchoDemo(){this.demoPlaying=!0,this.demoStep=0,this.demoTimer=.65,this.inputIdx=0,this.statusMsg=`ECHO ROUND ${this.roundIdx+1}/3: Watch & listen to Vorath’s pipes...`,this._renderSubHud()}_startPhase2Duel(){for(this.phase=2,this.demoPlaying=!1,this.duelChart=zg(this.engine.state.data.difficulty,Date.now()),this.duelRequired=Math.max(8,Math.floor(this.duelChart.filter(i=>!i.isHazard).length*.58)),this.duelTime=0,this.duelHits=0,this.fallDuration=this.engine.state.data.difficulty==="nightmare"?1.55:2,this.strikeLine.material.opacity=.92,this.timeLeft=Math.max(this.timeLeft,36);this.noteGroup.children.length;)this.noteGroup.remove(this.noteGroup.children[0]);this.duelMeshes.clear();const t=1.32,e=7*t/2;for(const i of this.duelChart){const n=cs[i.lane],s=new Yt,a=i.isHazard?P.crimson:n.color,o=new D(new Vt(.48,i.isHazard?.14:.11,10,i.isHazard?4:24),new Ut({color:a})),l=new D(new de(i.isHazard?.34:.24,0),new Ut({color:i.isHazard?P.crimson:P.opticWhite}));s.add(o,l),s.position.set(i.lane*t-e,this.spawnY+5,.35),s.visible=!1,this.noteGroup.add(s),this.duelMeshes.set(i.id,s)}this.engine.audio.playMusic("action"),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.flashScreen("rgba(0, 240, 255, 0.48)",280),this.engine.spawnFloatingText("PHASE II: HARMONIC OVERDRIVE DUEL!",null,"#00F0FF","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this.statusMsg=`PHASE II DUEL: Hit ${this.duelRequired} falling chord rings! Press SPACE on RED spikes!`,this._renderSubHud()}pressLane(t){if(!(this.finished||t<0||t>7))if(this.phase===1){if(this.demoPlaying)return;this._pulsePipe(t,.5,.9,!0);const e=this.rounds[this.roundIdx];if(e[this.inputIdx]===t){this.inputIdx++;const i=this.engine.state.addScore(150,1,10);if(this.wingScore+=i,this.statusMsg=`CLEAN NOTE (${this.inputIdx}/${e.length})!`,this.inputIdx>=e.length){this.roundIdx++;const n=this.engine.state.addScore(420,2,18);if(this.wingScore+=n,this.engine.flashScreen("rgba(255, 215, 0, 0.35)",220),this.engine.spawnFloatingText(`HYMN ${this.roundIdx}/3 SHATTERED! +${n}`,null,"#FFD700","lg"),this.roundIdx>=this.rounds.length){this._startPhase2Duel();return}this._startEchoDemo()}}else this.engine.state.breakCombo(12),this.engine.audio.playErrorBuzz(),this.engine.addShake(.32),this.engine.flashScreen("rgba(255, 17, 51, 0.4)",200),this.engine.spawnFloatingText("DISCORD! REPLAYING HYMN...",null,"#FF1133","md"),this.engine.host.taunt("mistake",{cooldown:4.5,mood:"taunt"}),this._startEchoDemo();this._renderSubHud()}else{this._pulsePipe(t,.42,.92,!0);const e=.38;let i=null,n=1/0;for(const a of this.duelChart){if(a.judged||a.lane!==t)continue;const o=Math.abs(a.hitTime-this.duelTime);o<=e&&o<n&&(n=o,i=a)}if(!i)return;i.judged=!0;const s=this.duelMeshes.get(i.id);if(s&&(s.visible=!1),i.isHazard)i.result="bad",this.engine.state.breakCombo(16),this.engine.audio.playErrorBuzz(),this.engine.addShake(.45),this.engine.flashScreen("rgba(255, 17, 51, 0.5)",220),this.engine.spawnFloatingText("CURSED NOTE! USE SPACE!",s==null?void 0:s.position,"#FF1133","md");else{const a=n<.16;i.result=a?"perfect":"great",this.duelHits++;const o=this.engine.state.addScore(a?320:210,1,14);this.wingScore+=o,this.engine.addShake(a?.16:.08),this.engine.spawnBurst(s.position.clone(),{color:cs[t].color,secondaryColor:P.gold,count:a?22:12,speed:8.5}),this.engine.spawnFloatingText(`${a?"PERFECT":"GREAT"}! +${o}`,s.position,a?"#FFD700":"#00F0FF",a?"md":"sm"),this.duelHits>=this.duelRequired&&this.engine.state.data.combo>=5&&this.engine.host.taunt("combo",{cooldown:5.5,mood:"combo"})}this._renderSubHud()}}shatterCorruption(){if(this.phase!==2||this.finished)return;const t=this.duelChart.find(n=>!n.judged&&n.isHazard&&Math.abs(n.hitTime-this.duelTime)<=.55);if(!t)return;t.judged=!0,t.result="parry",this.duelHits++;const e=this.duelMeshes.get(t.id);e&&(e.visible=!1);const i=this.engine.state.addScore(420,2,20);this.wingScore+=i,this.engine.audio.playSfx("slash",{volume:.8,rate:1.25}),this.engine.flashScreen("rgba(0, 240, 255, 0.42)",200),this.engine.addShake(.28),this.engine.spawnBurst(e.position.clone(),{color:P.cyan,secondaryColor:P.crimson,count:28,speed:10}),this.engine.spawnFloatingText(`DISSONANCE PARRIED! +${i}`,e.position,"#00F0FF","lg"),this._renderSubHud()}onPointerMove(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.engine.raycaster.intersectObjects(this.keyMeshes,!0);this.engine.canvas.style.cursor=i.length?"pointer":"default"}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.engine.raycaster.intersectObjects(this.keyMeshes,!0);if(!i.length)return;let n=i[0].object;for(;n&&n.userData.lane===void 0;)n=n.parent;n&&this.pressLane(n.userData.lane)}onKeyDown(t){if(t.code==="Space"&&this.phase===2){t.preventDefault(),this.shatterCorruption();return}if(t.code==="KeyR"&&this.phase===1&&!this.demoPlaying){this._startEchoDemo();return}const e=Kg.indexOf(t.code);if(e!==-1){this.pressLane(e);return}const i=jg.indexOf(t.code);i!==-1&&this.pressLane(i)}_renderSubHud(){var i,n;if(!this.hudEl)return;const t=this.rounds[Math.min(this.rounds.length-1,this.roundIdx)]||[],e=cs.map(s=>`<button class="organ-key-btn" data-lane="${s.index}" style="border-color:${s.hex};color:${s.hex}"><strong>${s.key}</strong><span>${s.label}</span></button>`).join("");this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">PHASE ${this.phase}/2 · ORGAN</span>
          <span class="v text-cyan">${this.phase===1?`HYMN ${this.roundIdx+1}/3 (${this.inputIdx}/${t.length})`:`HITS ${this.duelHits}/${this.duelRequired}`}</span>
        </div>
        <div class="subhud-pill">
          <span class="k">CLOCK</span>
          <span class="v ${this.timeLeft<15?"text-crimson":"text-gold"}">${this.timeLeft.toFixed(1)}s</span>
        </div>
        ${this.phase===1?'<button class="hud-action-btn" id="btn-org-replay" type="button">REPLAY HYMN [R]</button>':'<button class="hud-action-btn ready" id="btn-org-parry" type="button">SHATTER RED [SPACE]</button>'}
      </div>
      <div class="organ-key-bar">${e}</div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
      </div>
    `,(i=document.getElementById("btn-org-replay"))==null||i.addEventListener("click",()=>{this.demoPlaying||this._startEchoDemo()}),(n=document.getElementById("btn-org-parry"))==null||n.addEventListener("click",()=>this.shatterCorruption()),this.hudEl.querySelectorAll(".organ-key-btn").forEach(s=>{s.addEventListener("click",()=>this.pressLane(Number(s.dataset.lane)))})}update(t,e){var i;if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t);for(const n of this.shaders)n.uniforms.uTime&&(n.uniforms.uTime.value=e);if(this.phase===1&&this.demoPlaying&&(this.demoTimer-=t,this.demoTimer<=0)){const n=this.rounds[this.roundIdx];this.demoStep<n.length?(this._pulsePipe(n[this.demoStep],.48,.88,!0),this.demoStep++,this.demoTimer=.56):(this.demoPlaying=!1,this.statusMsg=`YOUR TURN! Repeat all ${n.length} glowing pipes (keys A–K or click)!`,this._renderSubHud())}if(this.phase===2){this.duelTime+=t;let n=0;for(const s of this.duelChart){const a=this.duelMeshes.get(s.id);if(s.judged)continue;const o=s.hitTime-this.duelTime;if(o<=this.fallDuration&&o>=-.4){n++;const l=1-o/this.fallDuration;a.visible=!0,a.position.y=this.spawnY+(this.hitY-this.spawnY)*l,a.rotation.z=e*(s.isHazard?6:2.2),a.scale.setScalar(.85+Math.max(0,1-Math.abs(o)*2.5)*.45)}else o<-.4?(s.judged=!0,a.visible=!1,s.isHazard?(s.result="dodged",this.engine.state.addScore(90,0,4)):(s.result="miss",this.engine.state.breakCombo(6))):n++}if(this.duelHits>=this.duelRequired&&(n===0||this.duelHits>=this.duelRequired+3)){this.finished=!0,this.wingScore+=this.engine.state.addScore(1400+Math.round(this.timeLeft*25),3,50),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(0, 240, 255, 0.6)",380),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}if(n===0&&!this.finished){this.duelHits>=this.duelRequired?(this.finished=!0,this.wingScore+=this.engine.state.addScore(1400,3,50),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore})):(this.engine.spawnFloatingText("ENCORE WAVE! KEEP PLAYING!",null,"#FF0099","lg"),this._startPhase2Duel());return}}for(let n=0;n<8;n++){this.keyPressAnim[n]=Math.max(0,this.keyPressAnim[n]-t*2.8);const s=this.keyPressAnim[n],a=this.keyMeshes[n];a.position.y=a.userData.baseY-s*.22,a.userData.mat.emissiveIntensity=.42+s*2.1,this.pipeBeams[n].uniforms.uTime.value=e,this.pipeBeams[n].uniforms.uOpacity.value=.06+s*.52}if(Math.floor(e*5)!==this._lastTick){this._lastTick=Math.floor(e*5);const n=(i=this.hudEl)==null?void 0:i.querySelector(".subhud-strip");if(n){const s=n.querySelectorAll(".subhud-pill .v");s[1]&&(s[1].textContent=`${this.timeLeft.toFixed(1)}s`)}}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The cathedral organ fell silent!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}class Jg{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(78*this.diff.timeMult)+i,this.board=null,this.movesMade=0,this.selected=-1,this.legalDests=[],this.hintMove=null,this.hintTimer=0,this.lavaIdx=-1,this.lavaCountdown=5.5,this.warpArmed=!1,this.warpFirst=-1,this.finished=!1,this.statusMsg="Swap GOLD knights to BOTTOM corners and MAGENTA knights to TOP corners!",this.tileMeshes=[],this.knightMeshes=new Map,this.hops=[],this.shaders=[],this.boardGroup=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Ft(P.obsidian),this.engine.scene.fog=new Ze(1705986,.022),this.engine.baseFov=54,t.add(new Zn(P.gold,.52));const e=new ie(P.gold,72,44,1.3);e.position.set(0,11,6);const i=new ie(P.cyan,52,38,1.3);i.position.set(-10,6,1);const n=new ie(P.magenta,52,38,1.3);n.position.set(10,6,1),t.add(e,i,n),this.engine.registerFlickerLight(e,{amp:.15,jitter:.04,warmShift:.035,phase:2.6}),t.add(this.engine.pbr.makeDustField({count:85,spreadX:22,spreadY:12,spreadZ:16,zOffset:-3,size:.26,opacity:.5}));const s=_i({tileScale:.38,accentA:P.solarOrange,accentB:P.cyan});this.shaders.push(s);const a=new D(new ye(46,46),s);a.rotation.x=-Math.PI/2,a.position.y=-2.4,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.4,P.solarOrange);o.position.set(0,5.2,-12.2),t.add(o),this.boardGroup=new Yt,t.add(this.boardGroup),this.goldKnightMat=this.engine.pbr.burnishedGold({emissive:7025920,emissiveIntensity:.22,roughness:.17,envMapIntensity:2.7}),this.goldBaseMat=this.engine.pbr.carvedGold({repeatX:2,repeatY:1,emissiveIntensity:.18}),this.goldTrimMat=this.engine.pbr.burnishedGold({emissiveIntensity:.24,roughness:.12}),this.magKnightMat=this.engine.pbr.dichroicArmor({color:1836600,sheenColor:P.magenta,emissive:2490424,emissiveIntensity:.36}),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_buildKnightStatue(t){const e=new Yt,i=t===1?this.goldKnightMat:this.magKnightMat,n=t===1?P.cyan:P.magenta,s=this.engine.pbr,a=[new k(0,0),new k(.64,0),new k(.62,.1),new k(.5,.18),new k(.54,.25),new k(.41,.38),new k(.45,.45),new k(.35,.52),new k(0,.52)];e.add(new D(new Ui(a,28),t===1?this.goldBaseMat:i));const o=new Kn;o.moveTo(-.3,.48),o.bezierCurveTo(-.38,.85,-.44,1.3,-.22,1.72),o.lineTo(-.14,1.98),o.lineTo(.02,1.8),o.bezierCurveTo(.24,1.76,.46,1.56,.54,1.32),o.bezierCurveTo(.52,1.18,.39,1.16,.28,1.24),o.bezierCurveTo(.18,1.3,.1,1.26,.12,1.12),o.bezierCurveTo(.24,.94,.34,.72,.3,.48),o.closePath();const l=new jn(o,{depth:.28,bevelEnabled:!0,bevelThickness:.11,bevelSize:.08,bevelSegments:4,curveSegments:22});l.translate(0,0,-.14),l.rotateY(-Math.PI/2),e.add(new D(l,i));for(const u of[-.19,.19]){const f=new D(new Ke(.052,12,10),s.facetedCrystal({color:n,opacity:1,emissive:n,emissiveIntensity:1.4}));f.position.set(u,1.56,.21),e.add(f)}const c=new di([new R(0,.54,-.34),new R(0,1.08,-.44),new R(0,1.58,-.3),new R(0,1.98,-.14)]);e.add(new D(new je(c,20,.042,8,!1),t===1?this.goldTrimMat:new Ut({color:P.magenta})));const h=new D(new Vt(.46,.036,10,28),t===1?this.goldTrimMat:s.facetedCrystal({color:P.magenta,opacity:.95,emissive:P.magenta,emissiveIntensity:.9}));h.rotation.x=Math.PI/2,h.position.y=.45,e.add(h);const d=new D(new Vt(.62,.03,10,32),new Ut({color:t===1?P.gold:P.magenta,transparent:!0,opacity:.85}));return d.rotation.x=Math.PI/2,d.position.y=.09,e.add(d),e.rotation.y=t===1?Math.PI*.36:-Math.PI*.36,e.userData={side:t},e}_cellWorld(t){const i=Math.floor(t/3),n=t%3;return new R((n-1)*2.22,.14,(i-1)*2.22+.35)}_startPhase(t){for(this.phase=t,this.board=Hg(t),this.movesMade=0,this.selected=-1,this.legalDests=[],this.hintMove=null,this.hintTimer=0,this.lavaIdx=-1,this.lavaCountdown=t===2?4.8*this.diff.hazardRate:999,this.warpArmed=!1,this.warpFirst=-1,this.hops=[];this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);this.tileMeshes=[],this.knightMeshes.clear();const e=new D(new Bt(7.6,.42,7.6),new me({color:P.gold,emissive:P.moltenGold,emissiveIntensity:.36,metalness:.96,roughness:.14}));e.position.set(0,-.22,.35),this.boardGroup.add(e);for(let n=0;n<9;n++){const s=this._cellWorld(n),a=n===4,o=this.board.goalGold.includes(n),l=this.board.goalMagenta.includes(n),c=a?1442350:o?3087360:l?3080228:n%2===0?722208:269614,h=new me({color:c,emissive:o?P.moltenGold:l?P.magenta:9786,emissiveIntensity:o||l?.32:.25,metalness:.65,roughness:.2}),d=new D(new Bt(2.04,.22,2.04),h);if(d.position.set(s.x,0,s.z),d.userData={idx:n,mat:h,isGoldGoal:o,isMagGoal:l},o||l){const f=new D(new ni(.76,.92,4),new Ut({color:o?P.gold:P.magenta,side:_e}));f.rotation.x=-Math.PI/2,f.rotation.z=Math.PI/4,f.position.y=.12,d.add(f)}const u=new D(new ni(.55,.75,24),new Ut({color:P.emerald,side:_e,transparent:!0,opacity:0}));u.rotation.x=-Math.PI/2,u.position.y=.135,d.add(u),d.userData.ring=u,this.boardGroup.add(d),this.tileMeshes.push(d)}const i=new D(new de(.45,0),new Ut({color:P.solarOrange}));i.position.set(0,.55,.35),this.boardGroup.add(i),this.medallion=i;for(let n=0;n<9;n++){const s=this.board.cells[n];if(s===0)continue;const a=this._buildKnightStatue(s),o=this._cellWorld(n);a.position.set(o.x,.12,o.z),a.userData.idx=n,this.boardGroup.add(a),this.knightMeshes.set(n,a)}this.engine.camera.position.set(0,6.7,9.7),this.engine.camera.lookAt(0,1.25,-1.6),this.statusMsg=t===1?"PHASE I (8-Move Sprint): Move GOLD → bottom gold corners, MAGENTA → top magenta corners!":"PHASE II (Guarini Overdrive + Volcanic Marble): Full 4-corner swap!",this._renderSubHud()}_executeMove(t,e){const i=this.board.cells[t],n=this.knightMeshes.get(t);if(!n)return;const s=this.phase===2&&t===this.lavaIdx;this.board.cells[e]=i,this.board.cells[t]=0,this.knightMeshes.delete(t),this.knightMeshes.set(e,n),n.userData.idx=e;const a=n.position.clone(),o=this._cellWorld(e);this.hops.push({mesh:n,from:a,to:o,t:0}),this.movesMade++,this.selected=-1,this.legalDests=[],this.hintMove=null;const l=this.engine.state.addScore(s?260:120,1,s?16:8);if(this.wingScore+=l,this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(o.clone().add(new R(0,.3,0)),{color:i===1?P.gold:P.magenta,secondaryColor:P.cyan,count:14,speed:6.5}),s&&this.engine.spawnFloatingText(`LAVA DODGE! +${l}`,o,"#39FF14","md"),eo(this.board))if(this.phase===1){this.wingScore+=this.engine.state.addScore(820,2,30),this.timeLeft+=Math.round(54*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.flashScreen("rgba(255, 215, 0, 0.5)",280),this.engine.spawnFloatingText("PHASE I SWAPPED! GUARINI OVERDRIVE!",null,"#FFD700","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0,this.wingScore+=this.engine.state.addScore(1450+Math.round(this.timeLeft*25),3,45),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(0, 255, 136, 0.55)",360),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}this._renderSubHud()}triggerHint(){const t=Jl(this.board);t&&(this.hintMove=t,this.hintTimer=4.5,this.selected=t.from,this.legalDests=Zl(this.board,t.from),this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.65}),this.statusMsg=`EYE VISION: Hop highlighted knight (${t.movesRemaining} optimal moves left)!`,this._renderSubHud())}armWarpSwap(){this.engine.state.data.overdrive<50||(this.warpArmed=!this.warpArmed,this.warpFirst=-1,this.statusMsg=this.warpArmed?"WARP SWAP ARMED! Click any 2 Knights to teleport-swap their positions!":"Warp Swap canceled.",this._renderSubHud())}_hitIndex(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=[...Array.from(this.knightMeshes.values()),...this.tileMeshes],i=this.engine.raycaster.intersectObjects(e,!0);if(!i.length)return-1;let n=i[0].object;for(;n&&n.userData.idx===void 0;)n=n.parent;return n?n.userData.idx:-1}onPointerMove(t,e){this.finished||(this.engine.canvas.style.cursor=this._hitIndex(e)!==-1?"pointer":"default")}onPointerDown(t,e){if(this.finished)return;const i=this._hitIndex(e);if(i!==-1){if(this.warpArmed){if(this.board.cells[i]===0)return;if(this.warpFirst===-1)this.warpFirst=i,this.statusMsg="Now click a SECOND Knight to warp-swap!",this._renderSubHud();else if(this.warpFirst!==i){if(!this.engine.state.consumeOverdrive(50))return;const n=this.warpFirst,s=i,a=this.board.cells[n],o=this.board.cells[s];this.board.cells[n]=o,this.board.cells[s]=a;const l=this.knightMeshes.get(n),c=this.knightMeshes.get(s);this.knightMeshes.set(n,c),this.knightMeshes.set(s,l),l.userData.idx=s,c.userData.idx=n,l.position.copy(this._cellWorld(s)),c.position.copy(this._cellWorld(n)),this.warpArmed=!1,this.warpFirst=-1,this.engine.audio.playSfx("burst",{volume:.9,rate:1.3}),this.engine.flashScreen("rgba(0, 240, 255, 0.45)",250),this.engine.spawnFloatingText("WARP SWAP!",null,"#00F0FF","lg"),eo(this.board)&&(this.phase===1?this._startPhase(2):(this.finished=!0,this.wingScore+=this.engine.state.addScore(1400,2,30),this.onWin&&this.onWin({wingScore:this.wingScore}))),this._renderSubHud()}return}if(this.selected!==-1&&this.legalDests.includes(i)){this._executeMove(this.selected,i);return}if(this.board.cells[i]!==0){const n=Zl(this.board,i);if(this.selected===i&&n.length===1){this._executeMove(i,n[0]);return}this.selected=i,this.legalDests=n,this.engine.audio.playTone(480,.08,"triangle",.14),this._renderSubHud()}}}onKeyDown(t){t.code==="KeyH"?this.triggerHint():t.code==="KeyE"?this.armWarpSwap():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var i,n,s,a;if(!this.hudEl||!this.board)return;const t=this.engine.state.data.overdrive>=50,e=((i=Jl(this.board))==null?void 0:i.movesRemaining)??0;this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">PHASE ${this.phase}/2 · KNIGHTS</span>
          <span class="v text-gold">${this.movesMade} HOPS (${e} LEFT)</span>
        </div>
        <div class="subhud-pill">
          <span class="k">CLOCK</span>
          <span class="v ${this.timeLeft<15?"text-crimson":"text-cyan"}" id="kn-clock">${this.timeLeft.toFixed(1)}s</span>
        </div>
        <button class="hud-action-btn" id="btn-kn-hint" type="button">EYE HINT [H]</button>
        <button class="hud-action-btn ${this.warpArmed?"armed":t?"ready":"disabled"}" id="btn-kn-warp" type="button">
          ${this.warpArmed?"PICK 2!":"WARP SWAP [E]"}
        </button>
        <button class="hud-action-btn" id="btn-kn-reset" type="button">RESET [R]</button>
      </div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
        <span style="color:#FFD700">♞ GOLD → BOTTOM</span>
        <span style="color:#FF0099">♞ OIL → TOP</span>
      </div>
    `,(n=document.getElementById("btn-kn-hint"))==null||n.addEventListener("click",()=>this.triggerHint()),(s=document.getElementById("btn-kn-warp"))==null||s.addEventListener("click",()=>this.armWarpSwap()),(a=document.getElementById("btn-kn-reset"))==null||a.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintMove=null);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);this.medallion&&(this.medallion.rotation.y=e*1.8);for(let i=this.hops.length-1;i>=0;i--){const n=this.hops[i];n.t=Math.min(1,n.t+t*6.5),n.mesh.position.lerpVectors(n.from,n.to,n.t),n.mesh.position.y+=Math.sin(n.t*Math.PI)*1.85,n.t>=1&&this.hops.splice(i,1)}if(this.phase===2&&(this.lavaCountdown-=t,this.lavaCountdown<=0)){this.lavaIdx!==-1&&this.board.cells[this.lavaIdx]!==0&&(this.timeLeft=Math.max(1,this.timeLeft-3.5),this.engine.state.breakCombo(8),this.engine.audio.playErrorBuzz(),this.engine.addShake(.32),this.engine.spawnBurst(this._cellWorld(this.lavaIdx),{color:P.crimson,secondaryColor:P.solarOrange,count:20,speed:8}),this.engine.spawnFloatingText("SCORCHED! -3.5s",this._cellWorld(this.lavaIdx),"#FF1133","md"));const i=[];for(let n=0;n<9;n++)this.board.cells[n]!==0&&i.push(n);this.lavaIdx=i[Math.floor(Math.random()*i.length)]??-1,this.lavaCountdown=4.5*this.diff.hazardRate}for(let i=0;i<9;i++){const n=this.tileMeshes[i].userData.ring;this.hintMove&&i===this.hintMove.to?(n.material.color.setHex(P.cyan),n.material.opacity=.72+Math.sin(e*11)*.28):this.legalDests.includes(i)?(n.material.color.setHex(P.emerald),n.material.opacity=.7+Math.sin(e*8)*.25):i===this.selected||i===this.warpFirst?(n.material.color.setHex(P.opticWhite),n.material.opacity=.95):this.phase===2&&i===this.lavaIdx?(n.material.color.setHex(P.crimson),n.material.opacity=.55+Math.sin(e*15)*.45):n.material.opacity=0}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const i=document.getElementById("kn-clock");i&&(i.textContent=`${this.timeLeft.toFixed(1)}s`)}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Gallery knights turned to ash!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}class Qg{constructor(t,e,{bonusSeconds:i=0,onWin:n,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=i,this.onWin=n,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(74*this.diff.timeMult)+i,this.puzzle=null,this.trace=null,this.hintKey=null,this.hintTimer=0,this.bellTimer=9,this.finished=!1,this.statusMsg="Click 24K gold Diamond Prisms to rotate lasers through ALL Crystal Eyes!",this.mirrorMeshes=new Map,this.targetMeshes=new Map,this.bells=[],this.shaders=[],this.boardGroup=null,this.beamGroup=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Ft(P.obsidian),this.engine.scene.fog=new Ze(1114664,.022),this.engine.baseFov=54,t.add(new Zn(P.ultraviolet,.62));const e=new ie(P.cyan,68,44,1.3);e.position.set(0,11,5);const i=new ie(P.magenta,50,38,1.3);i.position.set(-10,6,1);const n=new ie(P.acidLime,45,38,1.3);n.position.set(10,6,1),t.add(e,i,n),this.engine.registerFlickerLight(e,{amp:.13,jitter:.035,warmShift:0,phase:3.2}),t.add(this.engine.pbr.makeDustField({count:85,spreadX:22,spreadY:12,spreadZ:16,zOffset:-3,size:.26,opacity:.5}));const s=_i({tileScale:.38,accentA:P.ultraviolet,accentB:P.cyan});this.shaders.push(s);const a=new D(new ye(46,46),s);a.rotation.x=-Math.PI/2,a.position.y=-2.4,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.4,P.ultraviolet);o.position.set(0,5.2,-12.2),t.add(o);const l=this.engine.pbr.carvedGold({repeatX:3,repeatY:2,emissiveIntensity:.16}),c=this.engine.pbr.burnishedGold({emissiveIntensity:.18,roughness:.16}),h=[new k(0,1.15),new k(.42,1.08),new k(.56,.85),new k(.62,.32),new k(.76,-.35),new k(1.06,-.82),new k(1.24,-1.02),new k(1.16,-1.1),new k(.96,-.85)],d=new Ui(h,28);for(const u of[-7.4,7.4]){const f=new Yt;f.position.set(u,7.2,-4);const m=new D(new Bt(1.4,.32,.42),c);m.position.y=-.8;const v=new D(d,l);v.position.y=-2;const g=new D(new Ke(.24,14,14),this.engine.pbr.facetedCrystal({color:P.cyan,opacity:.96,emissive:P.cyan,emissiveIntensity:1}));g.position.y=-3.08,f.add(m,v,g),t.add(f),this.bells.push({piv:f,side:u<0?-1:1})}this.boardGroup=new Yt,this.beamGroup=new Yt,t.add(this.boardGroup,this.beamGroup),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_cellWorld(t,e){const{size:i}=this.puzzle,n=i===5?1.56:1.32,s=(i-1)*n/2;return new R(e*n-s,.55,t*n-s+.3)}_startPhase(t){for(this.phase=t,this.puzzle=Xg(t),this.hintKey=null,this.hintTimer=0,this.bellTimer=9;this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);this.mirrorMeshes.clear(),this.targetMeshes.clear();const{size:e}=this.puzzle,i=e===5?1.56:1.32,n=e*i+.9,s=this.engine.pbr.carvedGold({repeatX:6,repeatY:1,emissiveIntensity:.16}),a=new D(new Vt(n*.58,.18,14,8),s);a.rotation.x=Math.PI/2,a.position.set(0,-.05,.3),this.boardGroup.add(a);const o=new D(new Bt(n,.34,n),this.engine.pbr.obsidianMarble({repeatX:2,repeatY:2,emissiveIntensity:.18}));o.position.set(0,-.18,.3),this.boardGroup.add(o);for(let c=0;c<e;c++)for(let h=0;h<e;h++){const d=this._cellWorld(c,h),u=new D(new Bt(i*.9,.1,i*.9),new me({color:(c+h)%2===0?656415:1246772,metalness:.6,roughness:.25}));u.position.set(d.x,0,d.z),this.boardGroup.add(u)}for(const c of this.puzzle.emitters){const h=this._cellWorld(c.r,c.c),d=new D(new de(.46,0),new Ut({color:c.color}));d.position.copy(h);const u=new D(new Vt(.56,.06,8,18),s);u.rotation.x=Math.PI/2,u.position.set(h.x,.2,h.z),this.boardGroup.add(d,u)}const l=Xi({tint:P.crimson,intensity:1.4});this.shaders.push(l);for(const c of this.puzzle.walls){const[h,d]=c.split(",").map(Number),u=this._cellWorld(h,d),f=new D(new Bt(i*.72,1.35,i*.72),l);f.position.set(u.x,.68,u.z),this.boardGroup.add(f)}for(const c of this.puzzle.targets){const[h,d]=c.split(",").map(Number),u=this._cellWorld(h,d),f=new me({color:P.indigoVoid,emissive:P.ultraviolet,emissiveIntensity:.45,metalness:.4,roughness:.1}),m=new D(new de(.4,1),f);m.position.copy(u);const v=new D(new Vt(.54,.05,8,22),new Ut({color:P.ultraviolet}));v.rotation.x=Math.PI/2,v.position.set(u.x,.16,u.z),this.boardGroup.add(m,v),this.targetMeshes.set(c,{eye:m,mat:f,ring:v})}for(const[c,h]of Object.entries(this.puzzle.mirrors)){const[d,u]=c.split(",").map(Number),f=this._cellWorld(d,u),m=new Yt;m.position.set(f.x,.55,f.z);const v=new D(new Bt(i*.86,.92,.14),new me({color:P.opticWhite,emissive:P.cyan,emissiveIntensity:.55,metalness:.98,roughness:.05})),g=new D(new Bt(i*.92,.18,.2),s);g.position.y=.48;const p=new D(new Gt(.48,.54,.16,12),s);p.position.y=-.45;const y=new D(new Gt(i*.46,i*.46,1.1,8),new Ut({visible:!1})),x=new D(new ni(.55,.72,24),new Ut({color:P.acidLime,side:_e,transparent:!0,opacity:0}));x.rotation.x=-Math.PI/2,x.position.y=-.35,m.add(v,g,p,y,x),m.rotation.y=h===1?Math.PI/4:-Math.PI/4,m.userData={mk:c,targetRot:m.rotation.y,hintRing:x},this.boardGroup.add(m),this.mirrorMeshes.set(c,m)}this.engine.camera.position.set(0,e===5?6.8:7.5,e===5?9.8:10.8),this.engine.camera.lookAt(0,1.15,-1.6),this._retrace(),this.statusMsg=t===1?"PHASE I (5×5): Rotate gold diamond prisms so the CYAN laser lights all 3 Crystal Eyes!":"PHASE II (6×6): TWIN BEAMS — Align CYAN & MAGENTA lasers through all 6 Crystal Eyes!",this._renderSubHud()}_retrace(){for(;this.beamGroup.children.length;)this.beamGroup.remove(this.beamGroup.children[0]);this.trace=Yg(this.puzzle);const t=new Set(this.trace.litTargets);for(const[e,i]of this.targetMeshes.entries()){const n=t.has(e);i.mat.emissive.setHex(n?P.gold:P.ultraviolet),i.mat.emissiveIntensity=n?1.8:.35,i.ring.material.color.setHex(n?P.acidLime:P.ultraviolet)}for(const e of this.trace.beams)for(let i=0;i<e.points.length-1;i++){const n=this._cellWorld(e.points[i][0],e.points[i][1]),a=this._cellWorld(e.points[i+1][0],e.points[i+1][1]).clone().sub(n),o=a.length();if(o<.02)continue;const l=new D(new Gt(.065,.065,o,8),new Ut({color:P.opticWhite}));l.position.copy(n).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new R(0,1,0),a.clone().normalize());const c=new D(new Gt(.16,.16,o,8),new Ut({color:e.emitter.color,transparent:!0,opacity:.65,blending:Di,depthWrite:!1}));c.position.copy(l.position),c.quaternion.copy(l.quaternion),this.beamGroup.add(l,c)}}_rotateMirror(t){const e=this.trace.litTargets.length,i=this.puzzle.mirrors[t]===1?2:1;this.puzzle.mirrors[t]=i;const n=this.mirrorMeshes.get(t);n&&(n.userData.targetRot=i===1?Math.PI/4:-Math.PI/4),this.hintKey===t&&i===this.puzzle.solutionMirrors[t]&&(this.hintKey=null),this._retrace();const s=this.trace.litTargets.length;if(s>e){const a=this.engine.state.addScore(220*(s-e),1,16);this.wingScore+=a,this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(n.position.clone(),{color:P.acidLime,secondaryColor:P.cyan,count:18,speed:8}),this.engine.spawnFloatingText(`EYE IGNITED! +${a}`,n.position,"#39FF14","md")}else this.engine.audio.playTone(620,.08,"sine",.15);if(this.trace.solved)if(this.phase===1){this.wingScore+=this.engine.state.addScore(850,2,30),this.timeLeft+=Math.round(48*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.92}),this.engine.flashScreen("rgba(0, 240, 255, 0.5)",280),this.engine.spawnFloatingText("WEB I ALIGNED! TWIN-BEAM PHASE II!",null,"#00F0FF","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0,this.wingScore+=this.engine.state.addScore(1550+Math.round(this.timeLeft*25),3,50),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(255, 215, 0, 0.6)",380),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}this._renderSubHud()}triggerHint(){const t=Object.keys(this.puzzle.solutionMirrors).find(e=>this.puzzle.mirrors[e]!==this.puzzle.solutionMirrors[e]);t&&(this.hintKey=t,this.hintTimer=4.8,this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.65}),this.statusMsg="EYE VISION: Rotate the pulsing ACID-LIME diamond prism!",this._renderSubHud())}triggerAlignOverdrive(){if(!this.engine.state.consumeOverdrive(50))return;let t=0;for(const[e,i]of Object.entries(this.puzzle.solutionMirrors))if(this.puzzle.mirrors[e]!==i&&t<2){this.puzzle.mirrors[e]=i;const n=this.mirrorMeshes.get(e);n&&(n.userData.targetRot=i===1?Math.PI/4:-Math.PI/4),t++}this._retrace(),this.engine.audio.playSfx("burst",{volume:.9,rate:1.25}),this.engine.flashScreen("rgba(57, 255, 20, 0.45)",250),this.engine.spawnFloatingText(`PRISM ALIGN ×${t}!`,null,"#39FF14","lg"),this.trace.solved&&(this.phase===1?this._startPhase(2):(this.finished=!0,this.wingScore+=this.engine.state.addScore(1400,2,35),this.onWin&&this.onWin({wingScore:this.wingScore}))),this._renderSubHud()}_hitMirror(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=this.engine.raycaster.intersectObjects(Array.from(this.mirrorMeshes.values()),!0);if(!e.length)return null;let i=e[0].object;for(;i&&!i.userData.mk;)i=i.parent;return i?i.userData.mk:null}onPointerMove(t,e){this.finished||(this.engine.canvas.style.cursor=this._hitMirror(e)?"pointer":"default")}onPointerDown(t,e){if(this.finished)return;const i=this._hitMirror(e);i&&this._rotateMirror(i)}onKeyDown(t){t.code==="KeyH"?this.triggerHint():t.code==="KeyE"?this.triggerAlignOverdrive():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var e,i,n;if(!this.hudEl||!this.puzzle||!this.trace)return;const t=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">PHASE ${this.phase}/2 · BELFRY</span>
          <span class="v text-lime">${this.trace.litTargets.length}/${this.puzzle.targets.length} EYES LIT</span>
        </div>
        <div class="subhud-pill">
          <span class="k">CLOCK</span>
          <span class="v ${this.timeLeft<15?"text-crimson":"text-gold"}" id="web-clock">${this.timeLeft.toFixed(1)}s</span>
        </div>
        <button class="hud-action-btn" id="btn-web-hint" type="button">EYE HINT [H]</button>
        <button class="hud-action-btn ${t?"ready":"disabled"}" id="btn-web-od" type="button">ALIGN ×2 [E]</button>
        <button class="hud-action-btn" id="btn-web-reset" type="button">RESET [R]</button>
      </div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
        <span style="color:#00F0FF">━ CLICK PRISMS TO ROTATE 90°</span>
      </div>
    `,(e=document.getElementById("btn-web-hint"))==null||e.addEventListener("click",()=>this.triggerHint()),(i=document.getElementById("btn-web-od"))==null||i.addEventListener("click",()=>this.triggerAlignOverdrive()),(n=document.getElementById("btn-web-reset"))==null||n.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintKey=null);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);for(const i of this.bells)i.piv.rotation.z=Math.sin(e*2.1+i.side)*.24*i.side;for(const[i,n]of this.mirrorMeshes.entries())n.rotation.y+=(n.userData.targetRot-n.rotation.y)*Math.min(1,t*16),n.userData.hintRing.material.opacity=i===this.hintKey?.65+Math.sin(e*11)*.35:0;for(const i of this.targetMeshes.values())i.eye.rotation.y=e*2.4,i.eye.rotation.x=e*1.4;if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const i=document.getElementById("web-clock");i&&(i.textContent=`${this.timeLeft.toFixed(1)}s`)}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Belfry midnight bell tolled!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}const nr=[-4.2,0,4.2],tv=["KeyA","KeyS","KeyD"],ev=["Digit1","Digit2","Digit3"];class iv{constructor(t,{onVictory:e,onFail:i}={}){this.engine=t,this.onVictory=e,this.onFail=i,this.diff=t.state.getDifficulty(),this.ringPhase=1,this.bossHp=300,this.bossMaxHp=300,this.playerHp=5,this.maxPlayerHp=5,this.scoreEarned=0,this.parries=0,this.orbTimer=1.1,this.beamState="idle",this.beamTimer=6.2,this.shieldFlash=0,this.orbs=[],this.armorRings=[],this.sigils=[],this.shaders=[],this.bossEye=null,this.finished=!1,this.statusMsg="DEFLECT incoming orbs [A/S/D or CLICK] & reflect RED eye-beams with [SPACE]!",this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t;const e=this.engine.pbr;this.engine.scene.background=new Ft(262412),this.engine.scene.fog=new Ze(655644,.015),this.engine.baseFov=60,t.add(new Mr(5579485,1573924,.72));const i=new ie(16766074,94,56,1.25);i.position.set(0,12,6);const n=new ie(35071,58,48,1.35);n.position.set(-12,7,0);const s=new ie(P.magenta,54,48,1.35);s.position.set(12,7,0),t.add(i,n,s),this.engine.registerFlickerLight(i,{amp:.14,jitter:.05,warmShift:.035,phase:.4}),this.engine.registerFlickerLight(n,{amp:.12,jitter:.04,warmShift:0,phase:1.8}),this.engine.registerFlickerLight(s,{amp:.12,jitter:.04,warmShift:0,phase:3.1});const a=_i({tileScale:.42,accentA:P.ultraviolet,accentB:P.cyan,pulseSpeed:1.6});this.shaders.push(a);const o=new D(new ye(58,58),a);o.rotation.x=-Math.PI/2,o.position.y=-2,t.add(o);const l=this.engine.loadTexture("./assets/pbr/attic_observatory_dome.jpg"),c=new D(new Gt(28,28,26,48,1,!0,Math.PI*.56,Math.PI*.88),new Ut({map:l,color:15788287,side:Be,fog:!1}));c.position.set(0,8.8,-2.5),t.add(c),t.add(e.makeDustField({count:220,spreadX:30,spreadY:16,spreadZ:24,zOffset:-6,size:.32,opacity:.65})),this.bossEye=this.engine.buildEyeOfVorath(2.55,{irisA:P.cyan,irisB:P.crimson}),this.bossEye.position.set(0,5.2,-9.2),t.add(this.bossEye),this.shaders.push(this.bossEye.userData.eyeMat,this.bossEye.userData.oilMat);const h=e.carvedGold({repeatX:6,repeatY:1,emissiveIntensity:.18}),d=e.burnishedGold({emissiveIntensity:.2,roughness:.15}),u=[P.cyan,P.magenta,P.gold];for(let m=0;m<3;m++){const v=new Yt,g=3.45+m*.78,p=new D(new Vt(g,.16,16,64),m===2?h:e.dichroicArmor({sheenColor:u[m],emissive:655644}));v.add(p),v.add(new D(new Vt(g+.14,.03,8,64),d));for(let y=0;y<8;y++){const x=y/8*Math.PI*2,_=new D(new de(y%2===0?.22:.11,0),y%2===0?e.facetedCrystal({color:u[m],opacity:.96,emissive:u[m],emissiveIntensity:.9}):d);_.position.set(Math.cos(x)*g,Math.sin(x)*g,.15),v.add(_)}v.position.copy(this.bossEye.position),t.add(v),this.armorRings.push(v)}const f=[P.cyan,P.gold,P.magenta];for(let m=0;m<3;m++){const v=new Yt;v.add(new D(new Vt(.95,.055,10,36),d)),v.add(new D(new ni(.8,.92,36),new Ut({color:f[m],side:_e,transparent:!0,opacity:.58}))),v.position.set(nr[m],2,2.2),t.add(v)}this.beamMesh=new D(new Gt(.18,2.8,18,16,1,!0),new Ut({color:P.crimson,transparent:!0,opacity:0,side:_e,blending:Di,depthWrite:!1})),this.beamMesh.rotation.x=Math.PI/2,this.beamMesh.position.set(0,3.6,-1.5),t.add(this.beamMesh),this.engine.camera.position.set(0,3.8,10.6),this.engine.camera.lookAt(0,4.4,-9.2),this._spawnOrb(0,-4),this._spawnOrb(2,-7.5),this.engine.audio.playMusic("action"),this.engine.host.say("YOU REACHED MY ATTIC?! Shatter all three astrolabe rings — if your hands survive!",{mood:"danger",tag:"ATTIC BOSS · UNCLE VORATH",duration:5.5}),this._renderSubHud()}_spawnOrb(t=null,e=-8.5){const i=t!==null?t:Math.floor(Math.random()*3),n=[P.cyan,P.gold,P.magenta],s=new Yt,a=new D(new _r(.68,0),Xi({tint:n[i],intensity:2}));this.shaders.push(a.material);const o=new D(new Vt(.92,.08,8,24),new Ut({color:n[i]}));if(s.add(a,o),s.position.set(nr[i]*.25,4.8,e),s.userData={lane:i,orbRef:s},this.root.add(s),this.orbs.push({lane:i,mesh:s,halo:o,z:e,state:"incoming",speed:(8.2+this.ringPhase*2.1)/this.diff.hazardRate}),t===null){const l=(i-1)*.65;this.engine.audio.playSfx("whisper",{volume:.24,rate:1.05+i*.08,pan:l})}}_damageBoss(t,e,i=null,n="#FFD700"){const s=Math.ceil(this.bossHp/100);this.bossHp=Math.max(0,this.bossHp-t);const a=Math.ceil(this.bossHp/100),o=this.engine.state.addScore(t*12,1,14);if(this.scoreEarned+=o,this.engine.audio.playSfx("impact",{volume:.82,rate:1.1}),this.engine.addShake(.32),this.engine.addHitStop(.032),this.engine.spawnBurst(i||this.bossEye.position.clone(),{color:P.gold,secondaryColor:P.cyan,count:26,speed:12,scale:1.4}),this.engine.spawnFloatingText(`${e} -${t} HP`,i||this.bossEye.position,n,"lg"),a<s&&s>=1){const l=3-s;this.armorRings[l]&&(this.armorRings[l].visible=!1,this.engine.audio.playSfx("burst",{volume:1,rate:.9}),this.engine.flashScreen("rgba(255, 215, 0, 0.65)",360),this.engine.addShake(.75),this.engine.spawnBurst(this.bossEye.position.clone(),{color:P.gold,secondaryColor:P.magenta,count:54,speed:16,scale:1.8})),this.bossHp>0&&(this.ringPhase=4-a,this.engine.host.say(this.ringPhase===2?"MY FIRST RING SHATTERED?! Faster! Let the astrolabe burn!":"FINAL RING!! No challenger has ever pushed the Seventh Eye this far!",{mood:"danger",duration:4.5}))}this.bossHp<=0&&!this.finished&&(this.finished=!0,this.scoreEarned+=this.engine.state.addScore(2500,5,100),this.engine.audio.playSfx("portal",{volume:1}),this.engine.flashScreen("rgba(0, 255, 136, 0.75)",480),this.engine.spawnFloatingText("ASTROLABE EYE SHATTERED!",null,"#00FF88","lg"),this.onVictory&&this.onVictory({scoreEarned:this.scoreEarned,parries:this.parries})),this._renderSubHud()}deflectLane(t){if(this.finished)return;let e=null,i=-1/0;for(const n of this.orbs)n.state!=="incoming"||n.lane!==t||n.z>-4.8&&n.z<5.6&&n.z>i&&(i=n.z,e=n);e&&(e.state="reflected",this.parries++,e.halo.material.color.setHex(P.acidLime),this.engine.audio.playSfx("slash",{volume:.82,rate:1.25,pan:(t-1)*.65}),this.engine.kickFov(6),this.engine.flashScreen("rgba(0, 240, 255, 0.28)",140),this.statusMsg="DEFLECTED! Orb rocketing back into Vorath’s Eye!",this._renderSubHud())}triggerPrismShield(){this.finished||(this.shieldFlash=.35,this.beamState==="telegraph"||this.beamState==="firing"?(this.beamState="idle",this.beamTimer=Math.max(4.4,7.6-this.ringPhase*.9),this.beamMesh.material.opacity=0,this.engine.audio.playSfx("burst",{volume:.95,rate:1.3}),this.engine.flashScreen("rgba(0, 240, 255, 0.62)",260),this._damageBoss(45,"BEAM REFLECT CRIT!",null,"#00F0FF"),this.statusMsg="PERFECT PRISM REFLECT! +45 CRITICAL DAMAGE!"):this.engine.state.consumeOverdrive(50)?(this.engine.flashScreen("rgba(255, 215, 0, 0.55)",280),this._damageBoss(40,"OVERDRIVE NOVA!",null,"#FFD700")):this.engine.audio.playTone(380,.1,"triangle",.15),this._renderSubHud())}_hurtPlayer(t){this.playerHp=Math.max(0,this.playerHp-1),this.engine.state.breakCombo(20),this.engine.audio.playErrorBuzz(),this.engine.addShake(.72),this.engine.addHitStop(.06),this.engine.flashScreen("rgba(255, 17, 51, 0.68)",300),this.engine.spawnFloatingText(t,null,"#FF1133","lg"),this.playerHp<=0&&!this.finished&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Seventh Eye overwhelmed your Prism Shield!"})),this._renderSubHud()}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const i=this.orbs.filter(s=>s.state==="incoming").map(s=>s.mesh),n=this.engine.raycaster.intersectObjects(i,!0);if(n.length){let s=n[0].object;for(;s&&s.userData.lane===void 0;)s=s.parent;if(s){this.deflectLane(s.userData.lane);return}}e.x<-.28?this.deflectLane(0):e.x>.28?this.deflectLane(2):this.deflectLane(1)}onKeyDown(t){const e=tv.indexOf(t.code);if(e!==-1){this.deflectLane(e);return}const i=ev.indexOf(t.code);if(i!==-1){this.deflectLane(i);return}(t.code==="Space"||t.code==="KeyE")&&(t.preventDefault(),this.triggerPrismShield())}_renderSubHud(){var n;if(!this.hudEl)return;const t=Math.max(0,this.bossHp/this.bossMaxHp*100),e="♦".repeat(this.playerHp)+"·".repeat(Math.max(0,this.maxPlayerHp-this.playerHp)),i=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
      <div class="subhud-strip escape-alert" style="--wing-accent:#FFD700">
        <div class="subhud-pill">
          <span class="k">ATTIC SHOWDOWN · RING ${this.ringPhase}/3</span>
          <span class="v text-crimson">${e}</span>
        </div>
        <div class="subhud-bar-wrap" style="width:280px">
          <div class="subhud-bar-fill" style="width:${t.toFixed(1)}%"></div>
          <span class="subhud-bar-label">VORATH EYE ${this.bossHp}/${this.bossMaxHp}</span>
        </div>
        <button class="hud-action-btn ${this.beamState!=="idle"||i?"ready":""}" id="btn-boss-shield" type="button">
          ${this.beamState!=="idle"?"REFLECT BEAM! [SPACE]":i?"GOLD NOVA [SPACE]":"SHIELD [SPACE]"}
        </button>
      </div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
        <span><kbd>A</kbd>/<kbd>S</kbd>/<kbd>D</kbd> OR CLICK DEFLECT ORBS</span>
        <span><kbd>SPACE</kbd> PRISM REFLECT / NOVA</span>
      </div>
    `,(n=document.getElementById("btn-boss-shield"))==null||n.addEventListener("click",()=>this.triggerPrismShield())}update(t,e){if(!this.finished){for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);this.bossEye.position.y=5.2+Math.sin(e*2.2)*.35,this.bossEye.userData.eyeMat.uniforms.uRage.value=.25+(this.ringPhase-1)*.35+(this.beamState!=="idle"?.4:0),this.armorRings.forEach((i,n)=>{i.position.copy(this.bossEye.position),i.rotation.x=e*(.65+n*.35)*(n%2===0?1:-1),i.rotation.y=e*(.45+n*.28)}),this.orbTimer-=t,this.orbTimer<=0&&(this._spawnOrb(),this.orbTimer=Math.max(.78,(1.85-this.ringPhase*.28)*this.diff.hazardRate));for(let i=this.orbs.length-1;i>=0;i--){const n=this.orbs[i];if(n.mesh.rotation.y=e*4.5,n.state==="incoming"){n.z+=n.speed*t;const s=Math.max(0,Math.min(1,(n.z+8.5)/11.2));n.mesh.position.set(nr[n.lane]*(.25+s*.75),4.8-s*2.8+Math.sin(s*Math.PI)*.9,n.z),n.z>-4.8&&n.z<5.2&&n.halo.scale.setScalar(1.15+Math.sin(e*20)*.15),n.z>6.2&&(this.root.remove(n.mesh),this.orbs.splice(i,1),this._hurtPlayer("ORB IMPACT! -1 ♦"))}else{n.z-=28*t;const s=Math.max(0,Math.min(1,(n.z+9)/11.5));if(n.mesh.position.set(nr[n.lane]*s,5.2-s*2.6,n.z),n.z<=-8.6){const a=n.mesh.position.clone();this.root.remove(n.mesh),this.orbs.splice(i,1),this._damageBoss(25,"PARRY STRIKE!",a,"#FFD700")}}}this.beamTimer-=t,this.beamState==="idle"&&this.beamTimer<=0?(this.beamState="telegraph",this.beamTimer=1.45,this.engine.audio.playSfx("bell",{volume:.75,rate:1.15}),this.statusMsg="⚠ CRIMSON EYE-BEAM CHARGING — PRESS [SPACE] TO REFLECT!",this._renderSubHud()):this.beamState==="telegraph"?(this.beamMesh.material.opacity=.22+Math.sin(e*32)*.14,this.beamMesh.scale.set(.35,1,.35),this.beamTimer<=0&&(this.beamState="firing",this.beamTimer=.45,this.beamMesh.material.opacity=.85,this.beamMesh.scale.set(1.2,1,1.2),this._hurtPlayer("EYE-BEAM HIT! USE [SPACE]!"))):this.beamState==="firing"&&(this.beamMesh.material.opacity=Math.max(0,this.beamTimer*1.8),this.beamTimer<=0&&(this.beamState="idle",this.beamTimer=Math.max(4.8,8.2-this.ringPhase*1),this.beamMesh.material.opacity=0))}}dispose(){this.hudEl&&(this.hudEl.innerHTML="")}}const nv={banquet:eh,lab:qg,study:$g,chapel:Zg,gallery:Jg,belfry:Qg};class sv{constructor(){this.canvas=document.getElementById("game-canvas"),this.state=new ch,this.audio=new gh(this.state),this.host=new _h(this.state,this.audio),this.engine=new wg(this.canvas,this.state,this.audio,this.host),this.touchPad=new Tg(this.engine,this),this.engine.onBeforeTick=t=>this.touchPad.tick(t),this.engine.onRumble=(t,e,i)=>this.touchPad.rumble(t,e,i),this.topHud=document.getElementById("top-hud"),this.foyerBar=document.getElementById("foyer-bar"),this.titleScreen=document.getElementById("title-screen"),this.titleMeta=document.getElementById("title-meta"),this.resultModal=document.getElementById("result-modal"),this.blitzModal=document.getElementById("blitz-modal"),this.pauseModal=document.getElementById("pause-modal"),this.hudScore=document.getElementById("hud-score"),this.hudCombo=document.getElementById("hud-combo"),this.hudOdFill=document.getElementById("hud-od-fill"),this.hudOdPct=document.getElementById("hud-od-pct"),this.hudSeals=document.getElementById("hud-seals"),this.muteBtn=document.getElementById("btn-mute"),this.state.subscribe(()=>this.syncHud()),this._bindUi(),this._buildBlitzGrid(),this._syncSettingsInputs(),this.syncHud(),this.showTitle(),this.engine.start(),window.__VORATH_GAME__={showTitle:()=>this.showTitle(),enterFoyer:()=>this.enterFoyer(),launchChase:(t,e=!0)=>this.launchWingChase(Ts(t),{skipFmv:e}),launchPuzzle:(t,e=!0)=>this.launchWingPuzzle(Ts(t),8,{skipFmv:e}),launchEscape:(t,e=!1)=>this.launchWingEscape(Ts(t),{isFinal:e}),launchAtticBoss:(t=!0)=>this.launchAtticBoss({skipFmv:t}),setTouchDeck:t=>{this.state.updateSetting("touchDeck",t),this.touchPad.refreshVisibility()},showFmvPreview:t=>{const e=Ts(t);return this.host.playFmvBeat({videoUrl:e.fmv,tag:`WING ${e.roman} · APPARITION VISION`,title:`${e.name}: ${e.puzzleTitle}`,subtitle:e.introLine,durationMs:12e3,accent:e.accentHex})},skipFmv:()=>this.host.skipFmv(),showVictory:()=>this.showFinalVictory({timeLeft:24.5,shardsCollected:6,gatesSmashed:4,caughtCount:0}),getState:()=>({...this.state.data}),getActiveMode:()=>this.engine.activeMode}}_bindUi(){var t,e,i,n,s,a,o,l,c,h,d,u,f,m,v,g,p,y,x;document.querySelectorAll(".diff-btn").forEach(_=>{_.addEventListener("click",()=>{this.audio.unlock(),this.audio.playTone(540,.08,"triangle",.14),this.state.setDifficulty(_.dataset.diff),document.querySelectorAll(".diff-btn").forEach(L=>L.classList.toggle("active",L===_))})}),(t=document.getElementById("btn-enter-manor"))==null||t.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("portal",{volume:.72}),this.enterFoyer(!0)}),(e=document.getElementById("btn-title-blitz"))==null||e.addEventListener("click",()=>{this.audio.unlock(),this.blitzModal.classList.remove("hidden")}),(i=document.getElementById("btn-blitz-open"))==null||i.addEventListener("click",()=>{this.blitzModal.classList.remove("hidden")}),(n=document.getElementById("btn-blitz-close"))==null||n.addEventListener("click",()=>{this.blitzModal.classList.add("hidden")}),(s=document.getElementById("btn-blitz-attic-boss"))==null||s.addEventListener("click",()=>{this.blitzModal.classList.add("hidden"),this.titleScreen.classList.add("hidden"),this.launchAtticBoss()}),(a=document.getElementById("btn-blitz-final-escape"))==null||a.addEventListener("click",()=>{this.blitzModal.classList.add("hidden"),this.titleScreen.classList.add("hidden"),this.launchWingEscape(Ce[3],{isFinal:!0})}),(o=document.getElementById("btn-home-foyer"))==null||o.addEventListener("click",()=>{this.resultModal.classList.add("hidden"),this.pauseModal.classList.add("hidden"),this.engine.paused=!1,this.enterFoyer(!1)}),(l=this.muteBtn)==null||l.addEventListener("click",()=>{this.audio.unlock(),this.state.updateSetting("muted",!this.state.data.settings.muted),this.audio.applyVolumes()}),(c=document.getElementById("btn-pause"))==null||c.addEventListener("click",()=>this.togglePause()),(h=document.getElementById("btn-resume"))==null||h.addEventListener("click",()=>this.togglePause(!1)),(d=document.getElementById("btn-pause-foyer"))==null||d.addEventListener("click",()=>{this.togglePause(!1),this.enterFoyer(!1)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>{this.state.resetCampaign(),this._buildBlitzGrid(),this.togglePause(!1),this.enterFoyer(!1),this.host.say("All four seals restored. Fresh blood in the foyer!",{mood:"taunt",duration:3.5})}),(f=document.getElementById("set-bloom"))==null||f.addEventListener("change",_=>{this.state.updateSetting("bloom",_.target.checked)}),(m=document.getElementById("set-fmv"))==null||m.addEventListener("change",_=>{this.state.updateSetting("fmvOverlays",_.target.checked)}),(v=document.getElementById("set-subs"))==null||v.addEventListener("change",_=>{this.state.updateSetting("subtitles",_.target.checked)}),(g=document.getElementById("set-eye"))==null||g.addEventListener("change",_=>{this.state.updateSetting("eyeTracking",_.target.checked)}),(p=document.getElementById("set-touch-deck"))==null||p.addEventListener("change",_=>{this.state.updateSetting("touchDeck",_.target.value),this.touchPad.refreshVisibility()}),(y=document.getElementById("set-music"))==null||y.addEventListener("input",_=>{this.state.updateSetting("musicVolume",Number(_.target.value)),this.audio.applyVolumes()}),(x=document.getElementById("set-sfx"))==null||x.addEventListener("input",_=>{this.state.updateSetting("sfxVolume",Number(_.target.value)),this.audio.applyVolumes()}),window.addEventListener("keydown",_=>{_.defaultPrevented||_.code==="Escape"&&this.state.data.mode!=="title"&&!this.host.isFmvActive()&&(this.blitzModal.classList.contains("hidden")?this.resultModal.classList.contains("hidden")&&this.togglePause():this.blitzModal.classList.add("hidden"))})}_syncSettingsInputs(){const t=this.state.data.settings,e=(i,n,s)=>{const a=document.getElementById(i);a&&(a[n]=s)};e("set-bloom","checked",t.bloom),e("set-fmv","checked",t.fmvOverlays),e("set-subs","checked",t.subtitles),e("set-eye","checked",t.eyeTracking),e("set-touch-deck","value",t.touchDeck||"auto"),e("set-music","value",t.musicVolume),e("set-sfx","value",t.sfxVolume),document.querySelectorAll(".diff-btn").forEach(i=>{i.classList.toggle("active",i.dataset.diff===this.state.data.difficulty)})}_buildBlitzGrid(){const t=document.getElementById("blitz-grid");if(t){t.innerHTML="";for(const e of Ce){const i=this.state.data.wingRanks[e.id],n=document.createElement("div");n.className="blitz-card",n.style.setProperty("--w-accent",e.accentHex),n.innerHTML=`
        <img src="${e.mural}" alt="${e.name}" />
        <div class="blitz-info">
          <h3>${e.roman}. ${e.name} ${i?`<span style="color:#FFD700">[${i}]</span>`:""}</h3>
          <p>${e.puzzleTitle}</p>
          <div class="blitz-btns">
            <button data-act="full" type="button">FULL RUN</button>
            <button data-act="chase" type="button">CHASE</button>
            <button data-act="puzzle" type="button">PUZZLE</button>
            <button data-act="escape" type="button">ESCAPE</button>
          </div>
        </div>
      `,n.querySelectorAll("button").forEach(s=>{s.addEventListener("click",()=>{this.audio.unlock(),this.blitzModal.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.titleScreen.classList.add("hidden"),this.engine.paused=!1;const a=s.dataset.act;a==="full"?this.launchWingChase(e,{skipFmv:!1}):a==="chase"?this.launchWingChase(e,{skipFmv:!0}):a==="puzzle"?this.launchWingPuzzle(e,8,{skipFmv:!0}):a==="escape"&&this.launchWingEscape(e,{isFinal:!1})})}),t.appendChild(n)}}}_buildFoyerBar(){if(this.foyerBar&&(this.foyerBar.innerHTML="",Ce.forEach((t,e)=>{const i=this.state.data.sealsBroken.includes(t.id),n=this.state.data.wingRanks[t.id],s=document.createElement("button");s.type="button",s.className=`wing-crest ${i?"cleared":""}`,s.style.setProperty("--w-accent",t.accentHex),s.innerHTML=`
        <div class="wc-top">
          <span>[${e+1}] WING ${t.roman}</span>
          <span>${i?`✓ ${n||"A"}`:"LOCKED"}</span>
        </div>
        <div class="wc-name">${t.name}</div>
        <div class="wc-sub">${t.puzzleTitle}</div>
      `,s.addEventListener("click",()=>{this.engine.activeMode&&this.engine.activeMode.triggerGlideToWing?this.engine.activeMode.triggerGlideToWing(t):this.launchWingChase(t)}),this.foyerBar.appendChild(s)}),this.state.allSealsBroken())){const t=document.createElement("button");t.type="button",t.className="wing-crest vault-crest",t.style.setProperty("--w-accent","#00FF88"),t.innerHTML=`
        <div class="wc-top"><span>7TH ATTIC</span><span>OPEN!</span></div>
        <div class="wc-name">BOSS SHOWDOWN</div>
        <div class="wc-sub">FACE VORATH</div>
      `,t.addEventListener("click",()=>this.launchAtticBoss()),this.foyerBar.appendChild(t)}}syncHud(){const t=this.state.data;this.hudScore&&(this.hudScore.textContent=t.score.toLocaleString()),this.hudCombo&&(this.hudCombo.textContent=t.combo>0?`×${t.multiplier} (${t.combo})`:"×1"),this.hudOdFill&&(this.hudOdFill.style.width=`${Math.round(t.overdrive)}%`),this.hudOdPct&&(this.hudOdPct.textContent=`${Math.round(t.overdrive)}%`),this.muteBtn&&(this.muteBtn.textContent=t.settings.muted?"♫ OFF":"♫ ON"),this.hudSeals&&(this.hudSeals.innerHTML=Ce.map(e=>{const i=t.sealsBroken.includes(e.id);return`<div class="seal-pip ${i?"broken":""}" style="--seal-col:${e.accentHex}" title="${e.name}: ${i?"Seal Broken":"Active"}"><span>${e.roman}</span></div>`}).join("")),this.titleMeta&&(this.titleMeta.textContent=`HIGH SCORE ${t.highScore.toLocaleString()} · SEALS BROKEN ${t.sealsBroken.length}/${Ce.length} · DIFFICULTY ${t.difficulty.toUpperCase()}`)}togglePause(t=null){const e=t===null?!this.engine.paused:t;this.engine.paused=e,this.pauseModal.classList.toggle("hidden",!e)}showTitle(){this.state.data.mode="title",this.topHud.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.pauseModal.classList.add("hidden"),this.titleScreen.classList.remove("hidden"),this.host.skipFmv(),this.engine.paused=!1,this.engine.setMode(new ql(this.engine,{isTitleBackdrop:!0})),this.syncHud()}async enterFoyer(t=!1){this.state.data.mode="foyer",this.state.data.activeWingId=null,this.titleScreen.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),this.foyerBar.classList.remove("hidden"),this._buildFoyerBar(),this.engine.audio.playMusic("foyer"),this.engine.setMode(new ql(this.engine,{isTitleBackdrop:!1,onSelectWing:e=>this.launchWingChase(e,{skipFmv:!1}),onEnterFinalVault:()=>this.launchAtticBoss()})),t&&await this.host.playFmvBeat({videoUrl:"./assets/fmv/fmv_eye_portal.mp4",tag:"INVITATION VII · OPEN EYE",title:"WELCOME TO VORATH MANOR",subtitle:"Shatter all six Wing Seals, defeat Uncle Vorath in the Attic Showdown, and outrun the Hollow Reaper.",durationMs:2400,accent:"#FFD700"}),this.host.taunt("foyer",{cooldown:.5,mood:"intro",duration:4.8}),this.syncHud()}async launchWingChase(t,{skipFmv:e=!1}={}){this.state.data.mode="chase",this.state.data.activeWingId=t.id,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),e||await this.host.playFmvBeat({videoUrl:t.fmv,tag:`WING ${t.roman} · APPARITION VISION`,title:t.name,subtitle:t.introLine,durationMs:2200,accent:t.accentHex}),this.engine.setMode(new Cg(this.engine,t,{onComplete:i=>{this.launchWingPuzzle(t,i.bonusSeconds,{skipFmv:!0})}}))}async launchWingPuzzle(t,e=0,{skipFmv:i=!0}={}){this.state.data.mode="puzzle",this.state.data.activeWingId=t.id,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),i||await this.host.playFmvBeat({videoUrl:t.fmv,tag:`BOSS CHAMBER · WING ${t.roman}`,title:t.puzzleTitle,subtitle:t.subtitle,durationMs:2e3,accent:t.accentHex});const n=nv[t.id]||eh;this.engine.setMode(new n(this.engine,t,{bonusSeconds:e,onWin:({wingScore:s})=>{this.state.recordWingClear(t.id,s),this._buildBlitzGrid(),this.showModal({tag:`SEAL ${t.roman} SHATTERED!`,title:`${t.name} CONQUERED`,rank:tc(s,this.state.data.difficulty),body:"The lock splits wide — ALARM! The Hollow Reaper is loose in the hallway. Sprint to the Grand Eye Exit Portal!",stats:[{k:"WING SCORE",v:s.toLocaleString()},{k:"MAX STREAK",v:`×${this.state.data.multiplier} (${this.state.data.maxCombo})`},{k:"SEALS",v:`${this.state.data.sealsBroken.length}/${Ce.length}`}],actions:[{label:"☠ RUN ESCAPE PHASE!",cls:"crimson-btn",fn:()=>this.launchWingEscape(t,{isFinal:!1})},{label:"RETURN TO FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})},onFail:({reason:s})=>{this.showModal({tag:`WING ${t.roman} · SEAL HELD`,title:"VORATH LAUGHS",rank:"C",body:s||"Time expired inside the chamber. Strike back immediately with full momentum!",stats:[{k:"TOTAL SCORE",v:this.state.data.score.toLocaleString()},{k:"SEALS",v:`${this.state.data.sealsBroken.length}/${Ce.length}`}],actions:[{label:"↻ RETRY BOSS PUZZLE",cls:"gold-btn",fn:()=>this.launchWingPuzzle(t,6,{skipFmv:!0})},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})}}))}async launchAtticBoss({skipFmv:t=!1}={}){this.state.data.mode="boss",this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),t||await this.host.playFmvBeat({videoUrl:"./assets/fmv/fmv_attic_loomwheel.mp4",tag:"SEVEN SEALS OVERDRIVE · FINAL SANCTUM",title:"ATTIC BOSS SHOWDOWN",subtitle:"Shatter all three spinning 24K gold Astrolabe Rings orbiting Uncle Vorath’s Eye!",durationMs:2500,accent:"#FFD700"}),this.engine.setMode(new iv(this.engine,{onVictory:e=>{this.showModal({tag:"THE SEVENTH EYE SHATTERS!",title:"ATTIC BOSS DEFEATED",rank:"S+",body:"Uncle Vorath’s astrolabe rings explode across the dome — the entire manor is collapsing! Sprint through the FINAL GRAND ESCAPE!",stats:[{k:"BOSS SCORE",v:e.scoreEarned.toLocaleString()},{k:"ORB PARRIES",v:String(e.parries)}],actions:[{label:"☠ FINAL GRAND ESCAPE!",cls:"crimson-btn",fn:()=>this.launchWingEscape(Ce[5]||Ce[3],{isFinal:!0})},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})},onFail:({reason:e})=>{this.showModal({tag:"ATTIC SHOWDOWN",title:"THE EYE ENDURES",rank:"B",body:e,stats:[{k:"TOTAL SCORE",v:this.state.data.score.toLocaleString()}],actions:[{label:"↻ REMATCH ATTIC BOSS",cls:"gold-btn",fn:()=>this.launchAtticBoss()},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})}}))}launchWingEscape(t,{isFinal:e=!1}={}){this.state.data.mode="escape",this.state.data.activeWingId=t.id,this.state.data.isFinalEscape=e,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),this.engine.setMode(new Lg(this.engine,t,{isFinal:e,onEscaped:i=>{if(e&&!i.timedOut)this.showFinalVictory(i);else if(i.timedOut)this.showModal({tag:"CORRIDOR COLLAPSE",title:"SWALLOWED BY THE HALL",rank:"B",body:"The shifting labyrinth snapped shut before you reached the Eye Portal. Dash faster and use SPACE Prism Flash to blind the Reaper!",stats:[{k:"SHARDS",v:String(i.shardsCollected)},{k:"MIRRORS",v:String(i.gatesSmashed)},{k:"REAPER HITS",v:String(i.caughtCount)}],actions:[{label:"↻ RETRY ESCAPE",cls:"crimson-btn",fn:()=>this.launchWingEscape(t,{isFinal:e})},{label:"GRAND FOYER",cls:"gold-btn",fn:()=>this.enterFoyer(!1)}]});else{const n=this.state.allSealsBroken();this.showModal({tag:"PORTAL BREACH COMPLETE",title:"ESCAPED THE REAPER!",rank:i.caughtCount===0?"S+":"S",body:n?"ALL SIX SEALS ARE SHATTERED! The 7th Attic Eye Door above the grand staircase is open for the Boss Showdown!":`You dove back into the Grand Foyer with ${i.timeLeft.toFixed(1)}s left! Pick the next sealed wing.`,stats:[{k:"TIME LEFT",v:`${i.timeLeft.toFixed(1)}s`},{k:"SOUL SHARDS",v:String(i.shardsCollected)},{k:"MIRRORS SMASHED",v:String(i.gatesSmashed)},{k:"SEALS BROKEN",v:`${this.state.data.sealsBroken.length}/${Ce.length}`}],actions:n?[{label:"◈ FACE ATTIC BOSS SHOWDOWN",cls:"gold-btn",fn:()=>this.launchAtticBoss()},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]:[{label:"◈ BACK TO GRAND FOYER",cls:"gold-btn",fn:()=>this.enterFoyer(!1)}]})}}}))}showFinalVictory(t){this.state.data.mode="victory",this.host.taunt("victory",{cooldown:0,mood:"clear",duration:6.5}),this.showModal({tag:"THE OBSIDIAN THRONE IS YOURS",title:"MASTER OF VORATH MANOR",rank:"S+",body:"Every seal shattered, every optical nightmare conquered, and the Hollow Reaper left howling behind the closing Eye.",stats:[{k:"FINAL SCORE",v:this.state.data.score.toLocaleString()},{k:"HIGH SCORE",v:this.state.data.highScore.toLocaleString()},{k:"MAX COMBO",v:String(this.state.data.maxCombo)},{k:"TIME LEFT",v:`${t.timeLeft.toFixed(1)}s`}],actions:[{label:"◈ PLAY AGAIN (GRAND FOYER)",cls:"gold-btn",fn:()=>this.enterFoyer(!1)},{label:"⚡ BLITZ ARCADE",cls:"cyan-btn",fn:()=>{this.resultModal.classList.add("hidden"),this.blitzModal.classList.remove("hidden")}}]})}showModal({tag:t,title:e,rank:i,body:n,stats:s=[],actions:a=[]}){document.getElementById("res-tag").textContent=t,document.getElementById("res-title").textContent=e,document.getElementById("res-rank").textContent=i,document.getElementById("res-body").textContent=n,document.getElementById("res-stats").innerHTML=s.map(l=>`<div class="ms-item"><span>${l.k}</span><strong>${l.v}</strong></div>`).join("");const o=document.getElementById("res-actions");o.innerHTML="";for(const l of a){const c=document.createElement("button");c.type="button",c.className=l.cls||"gold-btn",c.textContent=l.label,c.addEventListener("click",()=>{this.resultModal.classList.add("hidden"),l.fn()}),o.appendChild(c)}this.resultModal.classList.remove("hidden")}}new sv;
