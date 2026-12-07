(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();const P=Object.freeze({obsidian:328968,indigoVoid:590874,plumVoid:1442601,abyssBlue:265512,opticWhite:16777215,gold:16766720,moltenGold:16754688,cyan:61695,magenta:16711833,ultraviolet:10289407,cobalt:22015,crimson:16716083,emerald:65416,acidLime:3800852,solarOrange:16733440}),tn=Object.freeze({obsidian:"#050508",indigoVoid:"#09041A",plumVoid:"#160329",opticWhite:"#FFFFFF",gold:"#FFD700",moltenGold:"#FFA800",cyan:"#00F0FF",magenta:"#FF0099",ultraviolet:"#9D00FF",cobalt:"#0055FF",crimson:"#FF1133",emerald:"#00FF88",acidLime:"#39FF14",solarOrange:"#FF5500"}),Fi=Object.freeze({initiate:{id:"initiate",label:"INITIATE",tagline:"Generous clocks, moderate hazards",timeMult:1.35,chaseSpeed:28,chaseDuration:15,hazardRate:1.35,stalkerSpeed:4.3,scoreMult:1,aiDepth:1},overdrive:{id:"overdrive",label:"OVERDRIVE",tagline:"Signature high-octane Vorath chaos",timeMult:1,chaseSpeed:37,chaseDuration:17,hazardRate:1,stalkerSpeed:5.5,scoreMult:1.5,aiDepth:2},nightmare:{id:"nightmare",label:"NIGHTMARE",tagline:"Razor timers, lethal reaper speed",timeMult:.78,chaseSpeed:46,chaseDuration:19,hazardRate:.72,stalkerSpeed:6.7,scoreMult:2.25,aiDepth:2}}),Ce=Object.freeze([{id:"banquet",roman:"I",name:"THE BANQUET",puzzleTitle:"CURSED CAKE OVERDRIVE",subtitle:"Carve balanced guest slices before neon acid consumes the feast",classicRef:"7th Guest Cake Puzzle",accent:P.crimson,secondary:P.magenta,accentHex:tn.crimson,secondaryHex:tn.magenta,mural:"./assets/plates/banquet_mural.jpg",fmv:"./assets/fmv/fmv_obsidian_hearth.mp4",portalPos:[-11.8,2.7,-1.8],portalRotY:.78,introLine:"Six guests took their seats. Only one kept their skull. Slice clean — the frosting bites back.",phase2Line:"SECOND COURSE! Acidic oil-slick is bleeding through the icing. Carve fast or starve!",clearLine:"A surgical feast! Run — the dining hall hates empty plates!"},{id:"lab",roman:"II",name:"THE LAB",puzzleTitle:"OIL-SLICK INFECTION",subtitle:"Clone, leap, and detonate volatile spores in a timed mitosis duel",classicRef:"7th Guest Microscope Duel",accent:P.acidLime,secondary:P.ultraviolet,accentHex:tn.acidLime,secondaryHex:tn.ultraviolet,mural:"./assets/plates/lab_alchemy_dome.jpg",fmv:"./assets/fmv/fmv_grimoire_orb.mp4",portalPos:[-7.8,2.7,-7.2],portalRotY:.44,introLine:"Peer into the lens, mortal. One drop of my oil-slick devours empires. Show me your immune system.",phase2Line:"MUTATION PROTOCOL! Volatile lime spores armed. One chain reaction flips the entire slide!",clearLine:"Containment breached! Outrun what just crawled off the glass!"},{id:"study",roman:"III",name:"THE STUDY",puzzleTitle:"CLOCKWORK QUEENS",subtitle:"Crown zero-conflict crystal queens while smashing falling skeleton shards",classicRef:"7th Guest 8-Queens / Chess",accent:P.emerald,secondary:P.gold,accentHex:tn.emerald,secondaryHex:tn.gold,mural:"./assets/plates/study_clockwork_library.jpg",fmv:"./assets/fmv/fmv_neon_vault.mp4",portalPos:[-2.8,2.7,-10.3],portalRotY:.14,introLine:"Every queen covets every crown. Place them without crossing sightlines — before my skeletons drop.",phase2Line:"GRANDMASTER CLOCKWORK! Six queens, one locked relic, zero mercy. Watch the ceiling!",clearLine:"Checkmate, intruder. The library walls are closing to collect the board!"},{id:"chapel",roman:"IV",name:"THE CHAPEL",puzzleTitle:"PHANTOM ORGAN",subtitle:"Echo the haunted hymn, then survive the falling harmonic beam duel",classicRef:"7th Guest Pipe Organ",accent:P.cobalt,secondary:P.cyan,accentHex:tn.cobalt,secondaryHex:tn.cyan,mural:"./assets/plates/chapel_organ_altar.jpg",fmv:"./assets/fmv/fmv_eye_portal.mp4",portalPos:[2.8,2.7,-10.3],portalRotY:-.14,introLine:"Play what the mansion remembers. Every wrong pipe cracks another rib in the chandelier.",phase2Line:"FULL CATHEDRAL OVERDRIVE! Ride the falling chord beams — shatter crimson traps with SPACE!",clearLine:"The rose window hears you! Sprint to the Eye before the choir wakes!"},{id:"gallery",roman:"V",name:"THE GALLERY",puzzleTitle:"KNIGHTS SWAP BLITZ",subtitle:"Trade Gold and Oil-Slick Knights via L-leaps over erupting volcanic marble",classicRef:"7th Guest Knights Puzzle",accent:P.solarOrange,secondary:P.gold,accentHex:tn.solarOrange,secondaryHex:tn.gold,mural:"./assets/plates/gallery_knights_arena.jpg",fmv:"./assets/fmv/fmv_gallery_anvil.mp4",portalPos:[7.8,2.7,-7.2],portalRotY:-.44,introLine:"Two gold stallions. Two oil-slick nightmares. Trade their thrones without burning a single hoof.",phase2Line:"VOLCANIC MARBLE! The floor erupts beneath hesitant riders — dodge crimson fissures!",clearLine:"A royal transposition! Outrun the gallery portraits behind you!"},{id:"belfry",roman:"VI",name:"THE BELFRY",puzzleTitle:"SPIDERWEB LASER LOCK",subtitle:"Rotate stained-glass diamond prisms to ignite every crystal eye with twin beams",classicRef:"7th Guest Spider / Attic Lock",accent:P.ultraviolet,secondary:P.cyan,accentHex:tn.ultraviolet,secondaryHex:tn.cyan,mural:"./assets/plates/belfry_laser_web.jpg",fmv:"./assets/fmv/fmv_belfry_web.mp4",portalPos:[11.8,2.7,-1.8],portalRotY:-.78,introLine:"Bend my belfry lightning through every diamond facet. One dark eye keeps the attic barred.",phase2Line:"TWIN-BEAM OVERDRIVE! Cyan and magenta lasers converge while the great bells shake!",clearLine:"Every facet ablaze! The 7th Attic Eye cracks open overhead — RUN!"}]);function Ts(r){return Ce.find(t=>t.id===r)||Ce[0]}const Io="vorath_seventh_guest_save_v1";function Do(){return{difficulty:"overdrive",mode:"title",activeWingId:null,isFinalEscape:!1,score:0,highScore:0,combo:0,maxCombo:0,multiplier:1,overdrive:0,bonusSeconds:0,health:3,maxHealth:3,sealsBroken:[],wingBestScores:{},wingRanks:{},parriesTotal:0,escapesCleared:0,settings:{bloom:!0,fmvOverlays:!0,subtitles:!0,eyeTracking:!0,touchDeck:"auto",musicVolume:.42,sfxVolume:.72,muted:!1}}}function lh(r){return r>=20?8:r>=14?6:r>=9?4:r>=5?3:r>=2?2:1}function tc(r,t="overdrive"){const e=(Fi[t]||Fi.overdrive).scoreMult,n=r/e;return n>=5500?"S+":n>=4e3?"S":n>=2700?"A":n>=1600?"B":"C"}class ch{constructor(t=null){this.storage=t||(typeof window<"u"?window.localStorage:null),this.data=Do(),this.listeners=new Set,this.load()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){for(const t of this.listeners)t(this.data)}getDifficulty(){return Fi[this.data.difficulty]||Fi.overdrive}setDifficulty(t){Fi[t]&&(this.data.difficulty=t,this.save(),this.emit())}addScore(t,e=1,n=8){e>0&&(this.data.combo+=e,this.data.combo>this.data.maxCombo&&(this.data.maxCombo=this.data.combo)),this.data.multiplier=lh(this.data.combo);const i=this.getDifficulty().scoreMult,s=Math.round(t*this.data.multiplier*i);return this.data.score+=s,this.data.score>this.data.highScore&&(this.data.highScore=this.data.score),this.data.overdrive=Math.min(100,this.data.overdrive+n),this.save(),this.emit(),s}breakCombo(t=12){this.data.combo=0,this.data.multiplier=1,this.data.overdrive=Math.max(0,this.data.overdrive-t),this.emit()}consumeOverdrive(t=100){return this.data.overdrive<t?!1:(this.data.overdrive=Math.max(0,this.data.overdrive-t),this.emit(),!0)}recordWingClear(t,e){this.data.sealsBroken.includes(t)||this.data.sealsBroken.push(t);const n=this.data.wingBestScores[t]||0;e>n&&(this.data.wingBestScores[t]=e,this.data.wingRanks[t]=tc(e,this.data.difficulty)),this.save(),this.emit()}allSealsBroken(){return Ce.every(t=>this.data.sealsBroken.includes(t.id))}resetCampaign(){const t=this.data.highScore,e=this.data.difficulty,n={...this.data.settings};this.data=Do(),this.data.highScore=t,this.data.difficulty=e,this.data.settings=n,this.save(),this.emit()}updateSetting(t,e){t in this.data.settings&&(this.data.settings[t]=e,this.save(),this.emit())}save(){if(this.storage)try{const t={difficulty:this.data.difficulty,highScore:this.data.highScore,sealsBroken:this.data.sealsBroken,wingBestScores:this.data.wingBestScores,wingRanks:this.data.wingRanks,parriesTotal:this.data.parriesTotal,escapesCleared:this.data.escapesCleared,settings:this.data.settings};this.storage.setItem(Io,JSON.stringify(t))}catch{}}load(){if(this.storage)try{const t=this.storage.getItem(Io);if(!t)return;const e=JSON.parse(t);e.difficulty&&Fi[e.difficulty]&&(this.data.difficulty=e.difficulty),typeof e.highScore=="number"&&(this.data.highScore=e.highScore),Array.isArray(e.sealsBroken)&&(this.data.sealsBroken=e.sealsBroken.filter(n=>Ce.some(i=>i.id===n))),e.wingBestScores&&typeof e.wingBestScores=="object"&&(this.data.wingBestScores=e.wingBestScores),e.wingRanks&&typeof e.wingRanks=="object"&&(this.data.wingRanks=e.wingRanks),typeof e.parriesTotal=="number"&&(this.data.parriesTotal=e.parriesTotal),typeof e.escapesCleared=="number"&&(this.data.escapesCleared=e.escapesCleared),e.settings&&typeof e.settings=="object"&&(this.data.settings={...this.data.settings,...e.settings})}catch{}}}const hh="https://raw.githubusercontent.com/andrewwhitecog-tech/northstarprime-always-on/main/games/vorath-seventh-guest/",dh=/\.(?:mp4|webm|mov|mkv|mp3|wav|m4a|ogg)(?:$|[?#])/i;function uh(r){const t=String(r||"").toLowerCase();return t==="northstarprime.net"||t.endsWith(".northstarprime.net")||t.endsWith(".github.io")}function ci(r,t=typeof window<"u"?(e=>(e=window.location)==null?void 0:e.hostname)():""){if(typeof r!="string"||!r||/^(?:https?:|data:|blob:|\/)/i.test(r)||!dh.test(r)||!uh(t))return r;const n=r.replace(/^\.\/+/,"");return n.split("/").includes("..")?r:`${hh}${n}`}function fh(r,t=typeof window<"u"?(e=>(e=window.location)==null?void 0:e.hostname)():""){return typeof r!="string"||!r?"":/^(?:https?:|data:|blob:|\/)/i.test(r)?r:r.startsWith("./")||r.startsWith("assets/")?ci(r,t):ci(`./assets/voice/${r}`,t)}const Fo={foyer:"./assets/audio/bgm_foyer_nocturne.mp3",puzzle:"./assets/audio/bgm_subterranean_vorath_suno_loop.mp3",action:"./assets/audio/bgm_vorath_obsidian_loom_136bpm_loop.mp3"},ph={impact:"./assets/audio/sfx_obsidian_impact.mp3",chime:"./assets/audio/sfx_oilslick_shard_chime.mp3",burst:"./assets/audio/sfx_prism_burst_ignition.mp3",slash:"./assets/audio/sfx_scythe_slash_sparks.mp3",bell:"./assets/audio/sfx_vorath_trial_bell.mp3",portal:"./assets/audio/sfx_eye_portal_chime.mp3",whisper:"./assets/audio/sfx_vorath_whisper.mp3"};class mh{constructor(t){this.state=t,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.reverbNode=null,this.unlocked=!1,this.currentTrackKey=null,this.trackElements={},this.sfxBuffers={},this.voiceBuffers={},this.activeVoiceSrc=null,this.voiceAnalyser=null,this.voiceData=null,this.hostPulse=0}unlock(){if(this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}this.unlocked=!0;try{const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.reverbNode=this._buildCathedralImpulse(1.9,2.8),this.voiceAnalyser=this.ctx.createAnalyser(),this.voiceAnalyser.fftSize=64,this.voiceData=new Uint8Array(this.voiceAnalyser.frequencyBinCount),this.voiceAnalyser.connect(this.sfxGain);const e=this.ctx.createGain();if(e.gain.value=.34,this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.sfxGain.connect(this.reverbNode),this.reverbNode.connect(e),e.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes(),this._preloadSfx(),this.currentTrackKey){const n=this.currentTrackKey;this.currentTrackKey=null,this.playMusic(n)}}catch{}}_buildCathedralImpulse(t,e){const n=this.ctx.sampleRate,i=Math.floor(n*t),s=this.ctx.createBuffer(2,i,n);for(let o=0;o<2;o++){const l=s.getChannelData(o);for(let c=0;c<i;c++){const h=Math.pow(1-c/i,e);l[c]=(Math.random()*2-1)*h*.55}}const a=this.ctx.createConvolver();return a.buffer=s,a}async _preloadSfx(){if(this.ctx)for(const[t,e]of Object.entries(ph))try{const n=await fetch(ci(e));if(!n.ok)continue;const i=await n.arrayBuffer();this.sfxBuffers[t]=await this.ctx.decodeAudioData(i)}catch{}}applyVolumes(){const t=this.state.data.settings,e=t.muted;this.masterGain&&this.ctx&&(this.masterGain.gain.setTargetAtTime(e?0:1,this.ctx.currentTime,.05),this.musicGain.gain.setTargetAtTime(e?0:t.musicVolume,this.ctx.currentTime,.08),this.sfxGain.gain.setTargetAtTime(e?0:t.sfxVolume,this.ctx.currentTime,.04));for(const[n,i]of Object.entries(this.trackElements))n===this.currentTrackKey?i.volume=e?0:Math.min(1,t.musicVolume):i.volume=0}playMusic(t){if(!Fo[t]||this.currentTrackKey===t||(this.currentTrackKey=t,!this.unlocked))return;const e=this.state.data.settings,n=e.muted?0:Math.min(1,e.musicVolume);for(const[s,a]of Object.entries(this.trackElements))s!==t&&this._fadeElement(a,0,500,!0);let i=this.trackElements[t];i||(i=new Audio,i.crossOrigin="anonymous",i.src=ci(Fo[t]),i.loop=!0,i.preload="auto",i.volume=0,this.trackElements[t]=i),i.play().catch(()=>{}),this._fadeElement(i,n,650,!1)}_fadeElement(t,e,n,i){const s=t.volume,a=performance.now(),o=l=>{const c=Math.min(1,(l-a)/n);t.volume=Math.max(0,Math.min(1,s+(e-s)*c)),c<1?requestAnimationFrame(o):i&&e<=.001&&t.pause()};requestAnimationFrame(o)}playSfx(t,{volume:e=.85,rate:n=1}={}){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const i=this.sfxBuffers[t];if(i){const s=this.ctx.createBufferSource(),a=this.ctx.createGain();s.buffer=i,s.playbackRate.value=n,a.gain.value=e,s.connect(a),a.connect(this.sfxGain),s.start();return}this.playTone(t==="impact"?110:660,.16,t==="impact"?"sawtooth":"triangle",e*.28)}playTone(t,e=.22,n="triangle",i=.22){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const s=this.ctx.currentTime,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=n,a.frequency.setValueAtTime(t,s),o.gain.setValueAtTime(.001,s),o.gain.exponentialRampToValueAtTime(Math.max(.002,i),s+.015),o.gain.exponentialRampToValueAtTime(8e-4,s+e),a.connect(o),o.connect(this.sfxGain),a.start(s),a.stop(s+e+.02)}playOrganNote(t,e=.65,n=.8){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const i=this.ctx.currentTime,s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.setValueAtTime(Math.min(5400,t*7.5),i),s.frequency.exponentialRampToValueAtTime(Math.max(700,t*2.8),i+e);const a=this.ctx.createGain();a.gain.setValueAtTime(.001,i),a.gain.linearRampToValueAtTime(.26*n,i+.028),a.gain.setTargetAtTime(.18*n,i+.12,.16),a.gain.exponentialRampToValueAtTime(8e-4,i+e),s.connect(a),a.connect(this.sfxGain);const o=[{mult:.5,type:"triangle",gain:.55},{mult:1,type:"sawtooth",gain:.45},{mult:2,type:"triangle",gain:.32},{mult:3,type:"sine",gain:.14}];for(const l of o){const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=l.type,c.frequency.setValueAtTime(t*l.mult,i),c.detune.value=(Math.random()-.5)*6,h.gain.value=l.gain,c.connect(h),h.connect(s),c.start(i),c.stop(i+e+.04)}}playComboChime(t){const e=[293.66,349.23,440,466.16,587.33,698.46,880,1174.66],n=e[Math.min(e.length-1,Math.max(0,t%e.length))];this.playSfx("chime",{volume:.55,rate:.92+Math.min(.6,t*.04)}),this.playTone(n,.24,"sine",.16)}playErrorBuzz(){this.playSfx("impact",{volume:.55,rate:.72}),this.playTone(98,.28,"sawtooth",.2),this.playTone(104,.28,"sawtooth",.16)}playHeartbeat(t=.6){if(!this.unlocked||!this.ctx||this.state.data.settings.muted)return;const e=this.ctx.currentTime,n=(i,s)=>{const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(76,e+i),a.frequency.exponentialRampToValueAtTime(34,e+i+.14),o.gain.setValueAtTime(.001,e+i),o.gain.linearRampToValueAtTime(s*t,e+i+.02),o.gain.exponentialRampToValueAtTime(.001,e+i+.18),a.connect(o),o.connect(this.sfxGain),a.start(e+i),a.stop(e+i+.2)};n(0,.42),n(.19,.27)}async playVoiceClip(t,e="taunt"){if(this.hostPulse=1,!this.unlocked||!this.ctx||this.state.data.settings.muted)return!1;try{let n=this.voiceBuffers[t];if(!n){const a=await fetch(ci(t));if(!a.ok)return this.triggerHostWhisper(e),!1;const o=await a.arrayBuffer();n=await this.ctx.decodeAudioData(o),this.voiceBuffers[t]=n}if(this.activeVoiceSrc)try{this.activeVoiceSrc.stop()}catch{}const i=this.ctx.createBufferSource(),s=this.ctx.createGain();return i.buffer=n,s.gain.value=1.15,i.connect(s),s.connect(this.voiceAnalyser||this.sfxGain),i.onended=()=>{this.activeVoiceSrc===i&&(this.activeVoiceSrc=null)},this.activeVoiceSrc=i,i.start(),!0}catch{return this.triggerHostWhisper(e),!1}}getVoiceEnergy(){if(!this.activeVoiceSrc||!this.voiceAnalyser||!this.voiceData)return 0;this.voiceAnalyser.getByteFrequencyData(this.voiceData);let t=0;for(let e=0;e<this.voiceData.length;e++)t+=this.voiceData[e];return Math.min(1,t/(this.voiceData.length*145))}triggerHostWhisper(t="taunt"){this.hostPulse=1,!(!this.unlocked||!this.ctx||this.state.data.settings.muted)&&(t==="clear"||t==="intro"?this.playSfx("portal",{volume:.45,rate:t==="clear"?1.15:.92}):t==="danger"?this.playSfx("bell",{volume:.55,rate:.85}):this.playSfx("whisper",{volume:.36,rate:.94+Math.random()*.12}))}tick(t){this.hostPulse=Math.max(0,this.hostPulse-t*1.4)}}const gh={foyer:["Welcome back to the seventh invitation. The other six guests never left.","Four seals guard my attic Eye. Pick a doorway — they all enjoy screaming.","My stained glass remembers your pulse. Choose a wing before the candles laugh.","Touch any mirror portal. Every hallway bends faster than your reflexes."],chaseStart:["HOLD ONTO YOUR SKULL! The corridor shifts at full throttle!","Shatter the cyan wards to steal extra seconds. Dodge the gold pendulums!","My oil-slick sentinels love a moving target!"],chaseHit:["HAH! That pendulum took a souvenir off your aura!","Sloppy footwork, guest! The floor demands faster ankles!","Clumsy! Even my headless butler corners smoother than that!"],chaseParry:["Crisp parry — fine, take your stolen seconds!","Shattered my ward?! Impressive hands, mortal.","Keep chaining those shards and the house might actually respect you."],combo:["Overdrive rising! Even the chandeliers are sweating!","Delicious speed! The seventh seat grows warmer!","Unstoppable streak! Let us see if your nerves survive Phase Two!","Oh, NOW you are playing my kind of game!"],mistake:["Wrong move! Hear the obsidian crack beneath your boots?","Tsk, tsk. The manor feeds on hesitation and sloppy math.","That hurt to watch. Try using the brain behind your eyes!","Delicious blunder! My skeletons are taking notes."],escapeStart:["SEAL SHATTERED! RUN!! THE HOLLOW REAPER IS LOOSE IN THE HALLS!","ALARM! Sprint back to the Grand Eye Portal before my wraith collects your shadow!","SHIFT+DASH! SPACE+FLASH! Do NOT look behind you!"],escapeCaught:["CAUGHT! The Reaper sends you back to the breach. Run faster!","Too slow! The corridors swallow tourists who stop sprinting!"],victory:["IMPOSSIBLE! All six seals broken and the Seventh Vault bows open. The Manor crowns a new master."]};class vh{constructor(t,e){this.state=t,this.audio=e,this.mirrorEl=document.getElementById("host-mirror"),this.lineEl=document.getElementById("host-line"),this.tagEl=document.getElementById("host-tag"),this.waveEl=document.getElementById("host-wave"),this.fmvOverlay=document.getElementById("fmv-overlay"),this.fmvVideo=document.getElementById("fmv-video"),this.fmvTitle=document.getElementById("fmv-title"),this.fmvSub=document.getElementById("fmv-sub"),this.fmvTag=document.getElementById("fmv-tag"),this.fmvSkipBtn=document.getElementById("btn-skip-fmv"),this.hideTimer=null,this.speakTime=0,this.speakDuration=0,this._fmvResolve=null,this._fmvTimeout=null,this.lastCategoryAt={},this.voiceMap={},this._loadVoiceManifest(),this.fmvSkipBtn&&this.fmvSkipBtn.addEventListener("click",()=>this.skipFmv())}async _loadVoiceManifest(){try{const t=await fetch("./assets/voice/manifest.json");if(!t.ok)return;const e=await t.json();e&&typeof e=="object"&&e.lines&&(this.voiceMap=e.lines)}catch{}}_normalizeLineKey(t){return String(t||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim().slice(0,72)}say(t,{mood:e="taunt",tag:n="UNCLE VORATH",duration:i=4.8,silent:s=!1,voiceId:a=null}={}){if(!(!this.mirrorEl||!this.lineEl)){if(!this.state.data.settings.subtitles){this.mirrorEl.classList.remove("visible");return}if(this.mirrorEl.dataset.mood=e,this.tagEl&&(this.tagEl.textContent=n),this.lineEl.textContent=t,this.mirrorEl.classList.add("visible"),this.speakTime=0,this.speakDuration=Math.min(i+1.5,Math.max(2,t.length*.052)),!s){const o=this._normalizeLineKey(t),l=a&&this.voiceMap[a]||this.voiceMap[o];l&&l.file?(l.duration&&(this.speakDuration=l.duration,i=Math.max(i,l.duration+.7)),this.audio.playVoiceClip(fh(l.file),e)):this.audio.triggerHostWhisper(e)}clearTimeout(this.hideTimer),this.hideTimer=setTimeout(()=>{this.mirrorEl.classList.remove("visible")},i*1e3)}}taunt(t,{cooldown:e=3.5,mood:n="taunt",duration:i=3.9}={}){const s=performance.now()/1e3;if(this.lastCategoryAt[t]&&s-this.lastCategoryAt[t]<e)return;this.lastCategoryAt[t]=s;const a=gh[t];if(!a||!a.length)return;const o=a[Math.floor(Math.random()*a.length)];this.say(o,{mood:n,duration:i})}playFmvBeat({videoUrl:t,tag:e="APPARITION VISION",title:n,subtitle:i,durationMs:s=2600,accent:a="#00F0FF"}){return!this.state.data.settings.fmvOverlays||!this.fmvOverlay||!this.fmvVideo?Promise.resolve():(this.skipFmv(),new Promise(o=>{this._fmvResolve=o,this.fmvOverlay.style.setProperty("--fmv-accent",a),this.fmvTag&&(this.fmvTag.textContent=e),this.fmvTitle&&(this.fmvTitle.textContent=n),this.fmvSub&&(this.fmvSub.textContent=i||"");const l=ci(t);this.fmvVideo.crossOrigin="anonymous",this.fmvVideo.getAttribute("src")!==l&&this.fmvVideo.setAttribute("src",l),this.fmvVideo.currentTime=0,this.fmvVideo.muted=!0,this.fmvVideo.play().catch(()=>{}),this.fmvOverlay.classList.add("active"),this.audio.playSfx("portal",{volume:.42}),this._fmvTimeout=setTimeout(()=>{this.skipFmv()},s)}))}isFmvActive(){return!!(this.fmvOverlay&&this.fmvOverlay.classList.contains("active"))}skipFmv(){if(clearTimeout(this._fmvTimeout),this._fmvTimeout=null,this.fmvOverlay&&this.fmvOverlay.classList.remove("active"),this.fmvVideo)try{this.fmvVideo.pause()}catch{}if(this._fmvResolve){const t=this._fmvResolve;this._fmvResolve=null,t()}}tick(t){if(!this.mirrorEl||!this.waveEl)return;const e=this.audio.getVoiceEnergy?this.audio.getVoiceEnergy():0;if(e>.02||this.speakDuration>0&&this.speakTime<this.speakDuration){this.speakTime+=t;const n=performance.now()*.014,i=Math.sin(Math.min(1,this.speakTime/Math.max(.5,this.speakDuration))*Math.PI),s=(.32+.68*Math.abs(Math.sin(n)*Math.cos(n*.63)))*i+this.audio.hostPulse*.3,a=Math.min(1,e>.02?.25+e*.95:s);this.mirrorEl.style.setProperty("--vorath-energy",a.toFixed(3));const o=this.waveEl.children;for(let l=0;l<o.length;l++){const c=e>.02&&this.audio.voiceData?this.audio.voiceData[l*3%this.audio.voiceData.length]/255:Math.abs(Math.sin(n*1.3+l*.85)),h=16+Math.round(80*Math.max(a*.45,c));o[l].style.height=`${Math.min(98,h)}%`}}else this.mirrorEl.style.setProperty("--vorath-energy","0.12")}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const no="174",_h=0,Uo=1,xh=2,ec=1,yh=2,Tn=3,Xn=0,Be=1,_e=2,Pn=0,Oi=1,Fn=2,No=3,Oo=4,Mh=5,ri=100,Sh=101,bh=102,wh=103,Eh=104,Th=200,Ah=201,Ch=202,Rh=203,ha=204,da=205,Ph=206,Lh=207,Ih=208,Dh=209,Fh=210,Uh=211,Nh=212,Oh=213,Bh=214,ua=0,fa=1,pa=2,zi=3,ma=4,ga=5,va=6,_a=7,nc=0,kh=1,zh=2,Vn=0,ic=1,sc=2,rc=3,io=4,ac=5,oc=6,lc=7,cc=300,hi=301,Hi=302,xa=303,ya=304,gr=306,di=1e3,oi=1001,Ma=1002,fn=1003,Hh=1004,As=1005,We=1006,Tr=1007,li=1008,Un=1009,hc=1010,dc=1011,ms=1012,so=1013,ui=1014,Cn=1015,Ln=1016,ro=1017,ao=1018,Gi=1020,uc=35902,fc=1021,pc=1022,dn=1023,mc=1024,gc=1025,Bi=1026,Vi=1027,vc=1028,oo=1029,_c=1030,lo=1031,co=1033,sr=33776,rr=33777,ar=33778,or=33779,Sa=35840,ba=35841,wa=35842,Ea=35843,Ta=36196,Aa=37492,Ca=37496,Ra=37808,Pa=37809,La=37810,Ia=37811,Da=37812,Fa=37813,Ua=37814,Na=37815,Oa=37816,Ba=37817,ka=37818,za=37819,Ha=37820,Ga=37821,lr=36492,Va=36494,Wa=36495,xc=36283,Xa=36284,Ya=36285,qa=36286,Gh=3200,Vh=3201,yc=0,Wh=1,An="",be="srgb",Wi="srgb-linear",hr="linear",ce="srgb",gi=7680,Bo=519,Xh=512,Yh=513,qh=514,Mc=515,$h=516,Kh=517,jh=518,Zh=519,$a=35044,ko="300 es",Rn=2e3,dr=2001;class qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ar=Math.PI/180,ur=180/Math.PI;function In(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[r&255]+Ne[r>>8&255]+Ne[r>>16&255]+Ne[r>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Qt(r,t,e){return Math.max(t,Math.min(e,r))}function Jh(r,t){return(r%t+t)%t}function Cr(r,t,e){return(1-e)*r+e*t}function gn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function he(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class k{constructor(t=0,e=0){k.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,i,s,a,o,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],y=i[1],x=i[4],_=i[7],I=i[2],E=i[5],T=i[8];return s[0]=a*v+o*y+l*I,s[3]=a*g+o*x+l*E,s[6]=a*m+o*_+l*T,s[1]=c*v+h*y+d*I,s[4]=c*g+h*x+d*E,s[7]=c*m+h*_+d*T,s[2]=u*v+f*y+p*I,s[5]=u*g+f*x+p*E,s[8]=u*m+f*_+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rr.makeScale(t,e)),this}rotate(t){return this.premultiply(Rr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new $t;function Sc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function gs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Qh(){const r=gs("canvas");return r.style.display="block",r}const zo={};function ni(r){r in zo||(zo[r]=!0,console.warn(r))}function td(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ed(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nd(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ho=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Go=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function id(){const r={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ce&&(i.r=Dn(i.r),i.g=Dn(i.g),i.b=Dn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===An?hr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Wi]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:Ho,fromXYZ:Go,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Ho,fromXYZ:Go,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),r}const ie=id();function Dn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ki(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let vi;class sd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vi===void 0&&(vi=gs("canvas")),vi.width=t.width,vi.height=t.height;const n=vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=gs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Dn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rd=0;class ho{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Pr(i[a].image)):s.push(Pr(i[a]))}else s=Pr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Pr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?sd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ad=0;class Fe extends qi{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=oi,i=oi,s=We,a=li,o=dn,l=Un,c=Fe.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=In(),this.name="",this.source=new ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new k(0,0),this.repeat=new k(1,1),this.center=new k(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=cc;Fe.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,i=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,_=(f+1)/2,I=(m+1)/2,E=(h+u)/4,T=(d+v)/4,L=(p+g)/4;return x>_&&x>I?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=E/n,s=T/n):_>I?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=E/i,s=L/i):I<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(I),n=T/s,i=L/s),this.set(n,i,s,e),this}let y=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class od extends qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new ho(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends od{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bc extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ld extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=s[a+0],f=s[a+1],p=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==p){let g=1-o;const m=l*u+c*f+h*p+d*v,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const I=Math.sqrt(x),E=Math.atan2(I,m*y);g=Math.sin(g*E)/I,o=Math.sin(o*E)/I}const _=o*y;if(l=l*g+u*_,c=c*g+f*_,h=h*g+p*_,d=d*g+v*_,g===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),f=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),d=2*(s*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lr.copy(this).projectOnVector(t),this.sub(Lr)}reflect(t){return this.sub(Lr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lr=new R,Vo=new Ss;class bs{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(s,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cs.copy(n.boundingBox)),Cs.applyMatrix4(t.matrixWorld),this.union(Cs)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(es),Rs.subVectors(this.max,es),_i.subVectors(t.a,es),xi.subVectors(t.b,es),yi.subVectors(t.c,es),On.subVectors(xi,_i),Bn.subVectors(yi,xi),Kn.subVectors(_i,yi);let e=[0,-On.z,On.y,0,-Bn.z,Bn.y,0,-Kn.z,Kn.y,On.z,0,-On.x,Bn.z,0,-Bn.x,Kn.z,0,-Kn.x,-On.y,On.x,0,-Bn.y,Bn.x,0,-Kn.y,Kn.x,0];return!Ir(e,_i,xi,yi,Rs)||(e=[1,0,0,0,1,0,0,0,1],!Ir(e,_i,xi,yi,Rs))?!1:(Ps.crossVectors(On,Bn),e=[Ps.x,Ps.y,Ps.z],Ir(e,_i,xi,yi,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new R,new R,new R,new R,new R,new R,new R,new R],on=new R,Cs=new bs,_i=new R,xi=new R,yi=new R,On=new R,Bn=new R,Kn=new R,es=new R,Rs=new R,Ps=new R,jn=new R;function Ir(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){jn.fromArray(r,s);const o=i.x*Math.abs(jn.x)+i.y*Math.abs(jn.y)+i.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const cd=new bs,ns=new R,Dr=new R;class vr{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ns.subVectors(t,this.center);const e=ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ns,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ns.copy(t.center).add(Dr)),this.expandByPoint(ns.copy(t.center).sub(Dr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new R,Fr=new R,Ls=new R,kn=new R,Ur=new R,Is=new R,Nr=new R;class uo{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fr.copy(t).add(e).multiplyScalar(.5),Ls.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(Fr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ls),o=kn.dot(this.direction),l=-kn.dot(Ls),c=kn.lengthSq(),h=Math.abs(1-a*a);let d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=s*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Fr).addScaledVector(Ls,u),f}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),i=Sn.dot(Sn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,i,s){Ur.subVectors(e,t),Is.subVectors(n,t),Nr.crossVectors(Ur,Is);let a=this.direction.dot(Nr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,t);const l=o*this.direction.dot(Is.crossVectors(kn,Is));if(l<0)return null;const c=o*this.direction.dot(Ur.cross(kn));if(c<0||l+c>a)return null;const h=-o*kn.dot(Nr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,i,s,a,o,l,c,h,d,u,f,p,v,g){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,d,u,f,p,v,g)}set(t,e,n,i,s,a,o,l,c,h,d,u,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Mi.setFromMatrixColumn(t,0).length(),s=1/Mi.setFromMatrixColumn(t,1).length(),a=1/Mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){const u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hd,t,dd)}lookAt(t,e,n){const i=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),zn.crossVectors(n,qe),zn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),zn.crossVectors(n,qe)),zn.normalize(),Ds.crossVectors(qe,zn),i[0]=zn.x,i[4]=Ds.x,i[8]=qe.x,i[1]=zn.y,i[5]=Ds.y,i[9]=qe.y,i[2]=zn.z,i[6]=Ds.z,i[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],x=n[7],_=n[11],I=n[15],E=i[0],T=i[4],L=i[8],b=i[12],M=i[1],F=i[5],H=i[9],z=i[13],K=i[2],Q=i[6],j=i[10],rt=i[14],q=i[3],pt=i[7],vt=i[11],mt=i[15];return s[0]=a*E+o*M+l*K+c*q,s[4]=a*T+o*F+l*Q+c*pt,s[8]=a*L+o*H+l*j+c*vt,s[12]=a*b+o*z+l*rt+c*mt,s[1]=h*E+d*M+u*K+f*q,s[5]=h*T+d*F+u*Q+f*pt,s[9]=h*L+d*H+u*j+f*vt,s[13]=h*b+d*z+u*rt+f*mt,s[2]=p*E+v*M+g*K+m*q,s[6]=p*T+v*F+g*Q+m*pt,s[10]=p*L+v*H+g*j+m*vt,s[14]=p*b+v*z+g*rt+m*mt,s[3]=y*E+x*M+_*K+I*q,s[7]=y*T+x*F+_*Q+I*pt,s[11]=y*L+x*H+_*j+I*vt,s[15]=y*b+x*z+_*rt+I*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*f-n*l*f)+v*(+e*l*f-e*c*u+s*a*u-i*a*f+i*c*h-s*l*h)+g*(+e*c*d-e*o*f-s*a*d+n*a*f+s*o*h-n*c*h)+m*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=d*g*c-v*u*c+v*l*f-o*g*f-d*l*m+o*u*m,x=p*u*c-h*g*c-p*l*f+a*g*f+h*l*m-a*u*m,_=h*v*c-p*d*c+p*o*f-a*v*f-h*o*m+a*d*m,I=p*d*l-h*v*l-p*o*u+a*v*u+h*o*g-a*d*g,E=e*y+n*x+i*_+s*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=y*T,t[1]=(v*u*s-d*g*s-v*i*f+n*g*f+d*i*m-n*u*m)*T,t[2]=(o*g*s-v*l*s+v*i*c-n*g*c-o*i*m+n*l*m)*T,t[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*f-n*l*f)*T,t[4]=x*T,t[5]=(h*g*s-p*u*s+p*i*f-e*g*f-h*i*m+e*u*m)*T,t[6]=(p*l*s-a*g*s-p*i*c+e*g*c+a*i*m-e*l*m)*T,t[7]=(a*u*s-h*l*s+h*i*c-e*u*c-a*i*f+e*l*f)*T,t[8]=_*T,t[9]=(p*d*s-h*v*s-p*n*f+e*v*f+h*n*m-e*d*m)*T,t[10]=(a*v*s-p*o*s+p*n*c-e*v*c-a*n*m+e*o*m)*T,t[11]=(h*o*s-a*d*s-h*n*c+e*d*c+a*n*f-e*o*f)*T,t[12]=I*T,t[13]=(h*v*i-p*d*i+p*n*u-e*v*u-h*n*g+e*d*g)*T,t[14]=(p*o*i-a*v*i-p*n*l+e*v*l+a*n*g-e*o*g)*T,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,p=s*d,v=a*h,g=a*d,m=o*d,y=l*c,x=l*h,_=l*d,I=n.x,E=n.y,T=n.z;return i[0]=(1-(v+m))*I,i[1]=(f+_)*I,i[2]=(p-x)*I,i[3]=0,i[4]=(f-_)*E,i[5]=(1-(u+m))*E,i[6]=(g+y)*E,i[7]=0,i[8]=(p+x)*T,i[9]=(g-y)*T,i[10]=(1-(u+v))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Mi.set(i[0],i[1],i[2]).length();const a=Mi.set(i[4],i[5],i[6]).length(),o=Mi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ln.copy(this);const c=1/s,h=1/a,d=1/o;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=d,ln.elements[9]*=d,ln.elements[10]*=d,e.setFromRotationMatrix(ln),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Rn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,p;if(o===Rn)f=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===dr)f=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Rn){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-s),u=(e+t)*c,f=(n+i)*h;let p,v;if(o===Rn)p=(a+s)*d,v=-2*d;else if(o===dr)p=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Mi=new R,ln=new fe,hd=new R(0,0,0),dd=new R(1,1,1),zn=new R,Ds=new R,qe=new R,Wo=new fe,Xo=new Ss;class vn{constructor(t=0,e=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xo.setFromEuler(this),this.setFromQuaternion(Xo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class fo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ud=0;const Yo=new R,Si=new Ss,bn=new fe,Fs=new R,is=new R,fd=new R,pd=new Ss,qo=new R(1,0,0),$o=new R(0,1,0),Ko=new R(0,0,1),jo={type:"added"},md={type:"removed"},bi={type:"childadded",child:null},Or={type:"childremoved",child:null};class Re extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new R,e=new vn,n=new Ss,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new $t}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.multiply(Si),this}rotateOnWorldAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.premultiply(Si),this}rotateX(t){return this.rotateOnAxis(qo,t)}rotateY(t){return this.rotateOnAxis($o,t)}rotateZ(t){return this.rotateOnAxis(Ko,t)}translateOnAxis(t,e){return Yo.copy(t).applyQuaternion(this.quaternion),this.position.add(Yo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qo,t)}translateY(t){return this.translateOnAxis($o,t)}translateZ(t){return this.translateOnAxis(Ko,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fs.copy(t):Fs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(is,Fs,this.up):bn.lookAt(Fs,is,this.up),this.quaternion.setFromRotationMatrix(bn),i&&(bn.extractRotation(i.matrixWorld),Si.setFromRotationMatrix(bn),this.quaternion.premultiply(Si.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jo),bi.child=t,this.dispatchEvent(bi),bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(md),Or.child=t,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jo),bi.child=t,this.dispatchEvent(bi),bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new R(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new R,wn=new R,Br=new R,En=new R,wi=new R,Ei=new R,Zo=new R,kr=new R,zr=new R,Hr=new R,Gr=new de,Vr=new de,Wr=new de;class nn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),cn.subVectors(t,e),i.cross(cn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){cn.subVectors(i,e),wn.subVectors(n,e),Br.subVectors(t,e);const a=cn.dot(cn),o=cn.dot(wn),l=cn.dot(Br),c=wn.dot(wn),h=wn.dot(Br),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Gr.setScalar(0),Vr.setScalar(0),Wr.setScalar(0),Gr.fromBufferAttribute(t,e),Vr.fromBufferAttribute(t,n),Wr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Gr,s.x),a.addScaledVector(Vr,s.y),a.addScaledVector(Wr,s.z),a}static isFrontFacing(t,e,n,i){return cn.subVectors(n,e),wn.subVectors(t,e),cn.cross(wn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),cn.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;wi.subVectors(i,n),Ei.subVectors(s,n),kr.subVectors(t,n);const l=wi.dot(kr),c=Ei.dot(kr);if(l<=0&&c<=0)return e.copy(n);zr.subVectors(t,i);const h=wi.dot(zr),d=Ei.dot(zr);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(wi,a);Hr.subVectors(t,s);const f=wi.dot(Hr),p=Ei.dot(Hr);if(p>=0&&f<=p)return e.copy(s);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ei,o);const g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Zo.subVectors(s,i),o=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(Zo,o);const m=1/(g+v+u);return a=v*m,o=u*m,e.copy(n).addScaledVector(wi,a).addScaledVector(Ei,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Xr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=Jh(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Xr(a,s,t+1/3),this.g=Xr(a,s,t),this.b=Xr(a,s,t-1/3)}return ie.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=wc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return ie.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Qt(Oe.r*255,0,255))*65536+Math.round(Qt(Oe.g*255,0,255))*256+Math.round(Qt(Oe.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,i=Oe.g,s=Oe.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=be){ie.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,i=Oe.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(Us);const n=Cr(Hn.h,Us.h,e),i=Cr(Hn.s,Us.s,e),s=Cr(Hn.l,Us.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Dt;Dt.NAMES=wc;let gd=0;class pi extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=In(),this.name="",this.type="Material",this.blending=Oi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=da,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ft extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new R,Ns=new k;let vd=0;class Xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$a,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(t),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$a&&(t.usage=this.usage),t}}class Ec extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tc extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let _d=0;const en=new fe,Yr=new Re,Ti=new R,$e=new bs,ss=new bs,Ie=new R;class we extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sc(t)?Tc:Ec)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $t().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Yr.lookAt(t),Yr.updateMatrix(),this.applyMatrix4(Yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];$e.setFromBufferAttribute(s),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors($e.min,ss.min),$e.expandByPoint(Ie),Ie.addVectors($e.max,ss.max),$e.expandByPoint(Ie)):($e.expandByPoint(ss.min),$e.expandByPoint(ss.max))}$e.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ie.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(Ti.fromBufferAttribute(t,c),Ie.add(Ti)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new R,l[L]=new R;const c=new R,h=new R,d=new R,u=new k,f=new k,p=new k,v=new R,g=new R;function m(L,b,M){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),u.fromBufferAttribute(s,L),f.fromBufferAttribute(s,b),p.fromBufferAttribute(s,M),h.sub(c),d.sub(c),f.sub(u),p.sub(u);const F=1/(f.x*p.y-p.x*f.y);isFinite(F)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(F),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(F),o[L].add(v),o[b].add(v),o[M].add(v),l[L].add(g),l[b].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,b=y.length;L<b;++L){const M=y[L],F=M.start,H=M.count;for(let z=F,K=F+H;z<K;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new R,_=new R,I=new R,E=new R;function T(L){I.fromBufferAttribute(i,L),E.copy(I);const b=o[L];x.copy(b),x.sub(I.multiplyScalar(I.dot(b))).normalize(),_.crossVectors(E,b);const F=_.dot(l[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,F)}for(let L=0,b=y.length;L<b;++L){const M=y[L],F=M.start,H=M.count;for(let z=F,K=F+H;z<K;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Xe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jo=new fe,Zn=new uo,Os=new vr,Qo=new R,Bs=new R,ks=new R,zs=new R,qr=new R,Hs=new R,tl=new R,Gs=new R;class D extends Re{constructor(t=new we,e=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Hs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(qr.fromBufferAttribute(d,t),a?Hs.addScaledVector(qr,h):Hs.addScaledVector(qr.sub(e),h))}e.add(Hs)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(s),Zn.copy(t.ray).recast(t.near),!(Os.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Os,Qo)===null||Zn.origin.distanceToSquared(Qo)>(t.far-t.near)**2))&&(Jo.copy(s).invert(),Zn.copy(t.ray).applyMatrix4(Jo),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,I=x;_<I;_+=3){const E=o.getX(_),T=o.getX(_+1),L=o.getX(_+2);i=Vs(this,m,t,n,c,h,d,E,T,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);i=Vs(this,a,t,n,c,h,d,y,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,I=x;_<I;_+=3){const E=_,T=_+1,L=_+2;i=Vs(this,m,t,n,c,h,d,E,T,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=g,x=g+1,_=g+2;i=Vs(this,a,t,n,c,h,d,y,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function xd(r,t,e,n,i,s,a,o){let l;if(t.side===Be?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Xn,o),l===null)return null;Gs.copy(o),Gs.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Gs);return c<e.near||c>e.far?null:{distance:c,point:Gs.clone(),object:r}}function Vs(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Bs),r.getVertexPosition(l,ks),r.getVertexPosition(c,zs);const h=xd(r,t,e,n,Bs,ks,zs,tl);if(h){const d=new R;nn.getBarycoord(tl,Bs,ks,zs,d),i&&(h.uv=nn.getInterpolatedAttribute(i,o,l,c,d,new k)),s&&(h.uv1=nn.getInterpolatedAttribute(s,o,l,c,d,new k)),a&&(h.normal=nn.getInterpolatedAttribute(a,o,l,c,d,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new R,materialIndex:0};nn.getNormal(Bs,ks,zs,u.normal),h.face=u,h.barycoord=d}return h}class Bt extends we{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,s,0),p("z","y","x",1,-1,n,e,-t,a,s,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function p(v,g,m,y,x,_,I,E,T,L,b){const M=_/T,F=I/L,H=_/2,z=I/2,K=E/2,Q=T+1,j=L+1;let rt=0,q=0;const pt=new R;for(let vt=0;vt<j;vt++){const mt=vt*F-z;for(let zt=0;zt<Q;zt++){const Jt=zt*M-H;pt[v]=Jt*y,pt[g]=mt*x,pt[m]=K,c.push(pt.x,pt.y,pt.z),pt[v]=0,pt[g]=0,pt[m]=E>0?1:-1,h.push(pt.x,pt.y,pt.z),d.push(zt/T),d.push(1-vt/L),rt+=1}}for(let vt=0;vt<L;vt++)for(let mt=0;mt<T;mt++){const zt=u+mt+Q*vt,Jt=u+mt+Q*(vt+1),et=u+(mt+1)+Q*(vt+1),X=u+(mt+1)+Q*vt;l.push(zt,Jt,X),l.push(Jt,et,X),q+=6}o.addGroup(f,q,b),f+=q,u+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xi(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function He(r){const t={};for(let e=0;e<r.length;e++){const n=Xi(r[e]);for(const i in n)t[i]=n[i]}return t}function yd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ac(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const vs={clone:Xi,merge:He};var Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cc extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new R,el=new k,nl=new k;class Ve extends Cc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,el,nl),e.subVectors(nl,el)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ai=-90,Ci=1;class bd extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ve(Ai,Ci,t,e);i.layers=this.layers,this.add(i);const s=new Ve(Ai,Ci,t,e);s.layers=this.layers,this.add(s);const a=new Ve(Ai,Ci,t,e);a.layers=this.layers,this.add(a);const o=new Ve(Ai,Ci,t,e);o.layers=this.layers,this.add(o);const l=new Ve(Ai,Ci,t,e);l.layers=this.layers,this.add(l);const c=new Ve(Ai,Ci,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class po extends Fe{constructor(t,e,n,i,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:hi,super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wd extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new po(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bt(5,5,5),s=new Ae({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Pn});s.uniforms.tEquirect.value=e;const a=new D(i,s),o=e.minFilter;return e.minFilter===li&&(e.minFilter=We),new bd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Kt extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ed={type:"move"};class $r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Ze{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new Ze(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Td extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ad{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$a,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new R;class fr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Rc extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ri;const rs=new R,Pi=new R,Li=new R,Ii=new k,as=new k,Pc=new fe,Ws=new R,os=new R,Xs=new R,il=new k,Kr=new k,sl=new k;class Cd extends Re{constructor(t=new Rc){if(super(),this.isSprite=!0,this.type="Sprite",Ri===void 0){Ri=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ad(e,5);Ri.setIndex([0,1,2,0,2,3]),Ri.setAttribute("position",new fr(n,3,0,!1)),Ri.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=Ri,this.material=t,this.center=new k(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pi.setFromMatrixScale(this.matrixWorld),Pc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Li.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pi.multiplyScalar(-Li.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Ys(Ws.set(-.5,-.5,0),Li,a,Pi,i,s),Ys(os.set(.5,-.5,0),Li,a,Pi,i,s),Ys(Xs.set(.5,.5,0),Li,a,Pi,i,s),il.set(0,0),Kr.set(1,0),sl.set(1,1);let o=t.ray.intersectTriangle(Ws,os,Xs,!1,rs);if(o===null&&(Ys(os.set(-.5,.5,0),Li,a,Pi,i,s),Kr.set(0,1),o=t.ray.intersectTriangle(Ws,Xs,os,!1,rs),o===null))return;const l=t.ray.origin.distanceTo(rs);l<t.near||l>t.far||e.push({distance:l,point:rs.clone(),uv:nn.getInterpolation(rs,Ws,os,Xs,il,Kr,sl,new k),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ys(r,t,e,n,i,s){Ii.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(as.x=s*Ii.x-i*Ii.y,as.y=i*Ii.x+s*Ii.y):as.copy(Ii),r.copy(t),r.x+=as.x,r.y+=as.y,r.applyMatrix4(Pc)}const jr=new R,Rd=new R,Pd=new $t;class ii{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=jr.subVectors(n,e).cross(Rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pd.getNormalMatrix(t),i=this.coplanarPoint(jr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new vr,qs=new R;class mo{constructor(t=new ii,e=new ii,n=new ii,i=new ii,s=new ii,a=new ii){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],p=i[9],v=i[10],g=i[11],m=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(l-s,u-c,g-f,_-m).normalize(),n[1].setComponents(l+s,u+c,g+f,_+m).normalize(),n[2].setComponents(l+a,u+h,g+p,_+y).normalize(),n[3].setComponents(l-a,u-h,g-p,_-y).normalize(),n[4].setComponents(l-o,u-d,g-v,_-x).normalize(),e===Rn)n[5].setComponents(l+o,u+d,g+v,_+x).normalize();else if(e===dr)n[5].setComponents(o,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(qs.x=i.normal.x>0?t.max.x:t.min.x,qs.y=i.normal.y>0?t.max.y:t.min.y,qs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(qs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Lc extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const rl=new fe,Ka=new uo,$s=new vr,Ks=new R;class Ld extends Re{constructor(t=new we,e=new Lc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(i),$s.radius+=s,t.ray.intersectsSphere($s)===!1)return;rl.copy(i).invert(),Ka.copy(t.ray).applyMatrix4(rl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,v=f;p<v;p++){const g=c.getX(p);Ks.fromBufferAttribute(d,g),al(Ks,g,l,i,t,e,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,v=f;p<v;p++)Ks.fromBufferAttribute(d,p),al(Ks,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function al(r,t,e,n,i,s,a){const o=Ka.distanceSqToPoint(r);if(o<e){const l=new R;Ka.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Id extends Fe{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:We,this.magFilter=s!==void 0?s:We,this.generateMipmaps=!1;const h=this;function d(){h.needsUpdate=!0,t.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class go extends Fe{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ic extends Fe{constructor(t,e,n,i,s,a,o,l,c,h=Bi){if(h!==Bi&&h!==Vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bi&&(n=ui),n===void 0&&h===Vi&&(n=Gi),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const s=n.length;let a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);const h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new k:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,i=[],s=[],a=[],o=new R,l=new fe;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Qt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Qt(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vo extends _n{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new k){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Dd extends vo{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function _o(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(s){const a=s*s,o=a*s;return r+t*s+e*a+n*o}}}const js=new R,Zr=new _o,Jr=new _o,Qr=new _o;class un extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(js.subVectors(i[0],i[1]).add(i[0]),c=js);const d=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(js.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=js),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Zr.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,g),Jr.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,g),Qr.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Zr.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Jr.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Qr.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Zr.calc(l),Jr.calc(l),Qr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ol(r,t,e,n,i){const s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function Fd(r,t){const e=1-r;return e*e*t}function Ud(r,t){return 2*(1-r)*r*t}function Nd(r,t){return r*r*t}function us(r,t,e,n){return Fd(r,t)+Ud(r,e)+Nd(r,n)}function Od(r,t){const e=1-r;return e*e*e*t}function Bd(r,t){const e=1-r;return 3*e*e*r*t}function kd(r,t){return 3*(1-r)*r*r*t}function zd(r,t){return r*r*r*t}function fs(r,t,e,n,i){return Od(r,t)+Bd(r,e)+kd(r,n)+zd(r,i)}class Dc extends _n{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(fs(t,i.x,s.x,a.x,o.x),fs(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hd extends _n{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(fs(t,i.x,s.x,a.x,o.x),fs(t,i.y,s.y,a.y,o.y),fs(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fc extends _n{constructor(t=new k,e=new k){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gd extends _n{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uc extends _n{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(us(t,i.x,s.x,a.x),us(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nc extends _n{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(us(t,i.x,s.x,a.x),us(t,i.y,s.y,a.y),us(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oc extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new k){const n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(ol(o,l.x,c.x,h.x,d.x),ol(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new k().fromArray(i))}return this}}var pr=Object.freeze({__proto__:null,ArcCurve:Dd,CatmullRomCurve3:un,CubicBezierCurve:Dc,CubicBezierCurve3:Hd,EllipseCurve:vo,LineCurve:Fc,LineCurve3:Gd,QuadraticBezierCurve:Uc,QuadraticBezierCurve3:Nc,SplineCurve:Oc});class Vd extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new pr[i.type]().fromJSON(i))}return this}}class ll extends Vd{constructor(t){super(),this.type="Path",this.currentPoint=new k,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Fc(this.currentPoint.clone(),new k(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Uc(this.currentPoint.clone(),new k(t,e),new k(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){const o=new Dc(this.currentPoint.clone(),new k(t,e),new k(n,i),new k(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Oc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){const c=new vo(t,e,n,i,s,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nn extends we{constructor(t=[new k(0,-.5),new k(.5,0),new k(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Qt(i,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],h=1/e,d=new R,u=new k,f=new R,p=new R,v=new R;let g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let y=0;y<=e;y++){const x=n+y*h*i,_=Math.sin(x),I=Math.cos(x);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*_,d.y=t[E].y,d.z=t[E].x*I,a.push(d.x,d.y,d.z),u.x=y/e,u.y=E/(t.length-1),o.push(u.x,u.y);const T=l[3*E+0]*_,L=l[3*E+1],b=l[3*E+0]*I;c.push(T,L,b)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const _=x+y*t.length,I=_,E=_+t.length,T=_+t.length+1,L=_+1;s.push(I,E,L),s.push(T,L,E)}this.setIndex(s),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.points,t.segments,t.phiStart,t.phiLength)}}class _s extends we{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new R,h=new k;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Gt extends we{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let p=0;const v=[],g=n/2;let m=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function y(){const _=new R,I=new R;let E=0;const T=(e-t)/n;for(let L=0;L<=s;L++){const b=[],M=L/s,F=M*(e-t)+t;for(let H=0;H<=i;H++){const z=H/i,K=z*l+o,Q=Math.sin(K),j=Math.cos(K);I.x=F*Q,I.y=-M*n+g,I.z=F*j,d.push(I.x,I.y,I.z),_.set(Q,T,j).normalize(),u.push(_.x,_.y,_.z),f.push(z,1-M),b.push(p++)}v.push(b)}for(let L=0;L<i;L++)for(let b=0;b<s;b++){const M=v[b][L],F=v[b+1][L],H=v[b+1][L+1],z=v[b][L+1];(t>0||b!==0)&&(h.push(M,F,z),E+=3),(e>0||b!==s-1)&&(h.push(F,H,z),E+=3)}c.addGroup(m,E,0),m+=E}function x(_){const I=p,E=new k,T=new R;let L=0;const b=_===!0?t:e,M=_===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),p++;const F=p;for(let H=0;H<=i;H++){const K=H/i*l+o,Q=Math.cos(K),j=Math.sin(K);T.x=b*j,T.y=g*M,T.z=b*Q,d.push(T.x,T.y,T.z),u.push(0,M,0),E.x=Q*.5+.5,E.y=j*.5*M+.5,f.push(E.x,E.y),p++}for(let H=0;H<i;H++){const z=I+H,K=F+H;_===!0?h.push(K,K+1,z):h.push(K+1,K,z),L+=3}c.addGroup(m,L,_===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hn extends Gt{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new hn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $i extends we{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(s.slice(),3)),this.setAttribute("uv",new te(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new R,_=new R,I=new R;for(let E=0;E<e.length;E+=3)f(e[E+0],x),f(e[E+1],_),f(e[E+2],I),l(x,_,I,y)}function l(y,x,_,I){const E=I+1,T=[];for(let L=0;L<=E;L++){T[L]=[];const b=y.clone().lerp(_,L/E),M=x.clone().lerp(_,L/E),F=E-L;for(let H=0;H<=F;H++)H===0&&L===E?T[L][H]=b:T[L][H]=b.clone().lerp(M,H/F)}for(let L=0;L<E;L++)for(let b=0;b<2*(E-L)-1;b++){const M=Math.floor(b/2);b%2===0?(u(T[L][M+1]),u(T[L+1][M]),u(T[L][M])):(u(T[L][M+1]),u(T[L+1][M+1]),u(T[L+1][M]))}}function c(y){const x=new R;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(y),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function h(){const y=new R;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];const _=g(y)/2/Math.PI+.5,I=m(y)/Math.PI+.5;a.push(_,1-I)}p(),d()}function d(){for(let y=0;y<a.length;y+=6){const x=a[y+0],_=a[y+2],I=a[y+4],E=Math.max(x,_,I),T=Math.min(x,_,I);E>.9&&T<.1&&(x<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),I<.2&&(a[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function f(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function p(){const y=new R,x=new R,_=new R,I=new R,E=new k,T=new k,L=new k;for(let b=0,M=0;b<s.length;b+=9,M+=6){y.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),_.set(s[b+6],s[b+7],s[b+8]),E.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),L.set(a[M+4],a[M+5]),I.copy(y).add(x).add(_).divideScalar(3);const F=g(I);v(E,M+0,y,F),v(T,M+2,x,F),v(L,M+4,_,F)}}function v(y,x,_,I){I<0&&y.x===1&&(a[x]=y.x-1),_.x===0&&_.z===0&&(a[x]=I/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.vertices,t.indices,t.radius,t.details)}}class _r extends $i{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _r(t.radius,t.detail)}}class Ki extends ll{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ll().fromJSON(i))}return this}}class Wd{static triangulate(t,e,n=2){const i=e&&e.length,s=i?e[0]*n:t.length;let a=Bc(t,0,s,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,d,u,f,p;if(i&&(a=Kd(t,e,a,n)),t.length>80*n){l=h=t[0],c=d=t[1];for(let v=n;v<s;v+=n)u=t[v],f=t[v+1],u<l&&(l=u),f<c&&(c=f),u>h&&(h=u),f>d&&(d=f);p=Math.max(h-l,d-c),p=p!==0?32767/p:0}return xs(a,o,n,l,c,p,0),o}}function Bc(r,t,e,n,i){let s,a;if(i===au(r,t,e,n)>0)for(s=t;s<e;s+=n)a=cl(s,r[s],r[s+1],a);else for(s=e-n;s>=t;s-=n)a=cl(s,r[s],r[s+1],a);return a&&xr(a,a.next)&&(Ms(a),a=a.next),a}function fi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(xr(e,e.next)||xe(e.prev,e,e.next)===0)){if(Ms(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xs(r,t,e,n,i,s,a){if(!r)return;!a&&s&&tu(r,n,i,s);let o=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?Yd(r,n,i,s):Xd(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Ms(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=qd(fi(r),t,e),xs(r,t,e,n,i,s,2)):a===2&&$d(r,t,e,n,i,s):xs(fi(r),t,e,n,i,s,1);break}}}function Xd(r){const t=r.prev,e=r,n=r.next;if(xe(t,e,n)>=0)return!1;const i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=i>s?i>a?i:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ui(i,o,s,l,a,c,p.x,p.y)&&xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Yd(r,t,e,n){const i=r.prev,s=r,a=r.next;if(xe(i,s,a)>=0)return!1;const o=i.x,l=s.x,c=a.x,h=i.y,d=s.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,p=h<d?h<u?h:u:d<u?d:u,v=o>l?o>c?o:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,m=ja(f,p,t,e,n),y=ja(v,g,t,e,n);let x=r.prevZ,_=r.nextZ;for(;x&&x.z>=m&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&Ui(o,h,l,d,c,u,x.x,x.y)&&xe(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&Ui(o,h,l,d,c,u,_.x,_.y)&&xe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&Ui(o,h,l,d,c,u,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==a&&Ui(o,h,l,d,c,u,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function qd(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!xr(i,s)&&kc(i,n,n.next,s)&&ys(i,s)&&ys(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Ms(n),Ms(n.next),n=r=s),n=n.next}while(n!==r);return fi(n)}function $d(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&iu(a,o)){let l=zc(a,o);a=fi(a,a.next),l=fi(l,l.next),xs(a,t,e,n,i,s,0),xs(l,t,e,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function Kd(r,t,e,n){const i=[];let s,a,o,l,c;for(s=0,a=t.length;s<a;s++)o=t[s]*n,l=s<a-1?t[s+1]*n:r.length,c=Bc(r,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(nu(c));for(i.sort(jd),s=0;s<i.length;s++)e=Zd(i[s],e);return e}function jd(r,t){return r.x-t.x}function Zd(r,t){const e=Jd(r,t);if(!e)return t;const n=zc(e,r);return fi(n,n.next),fi(e,e.next)}function Jd(r,t){let e=t,n=-1/0,i;const s=r.x,a=r.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===s))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,d;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Ui(a<c?s:n,a,l,c,a<c?n:s,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(s-e.x),ys(e,r)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&Qd(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function Qd(r,t){return xe(r.prev,r,t.prev)<0&&xe(t.next,r,r.next)<0}function tu(r,t,e,n){let i=r;do i.z===0&&(i.z=ja(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,eu(i)}function eu(r){let t,e,n,i,s,a,o,l,c=1;do{for(e=r,r=null,s=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(a>1);return r}function ja(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function nu(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Ui(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function iu(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!su(r,t)&&(ys(r,t)&&ys(t,r)&&ru(r,t)&&(xe(r.prev,r,t.prev)||xe(r,t.prev,t))||xr(r,t)&&xe(r.prev,r,r.next)>0&&xe(t.prev,t,t.next)>0)}function xe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function xr(r,t){return r.x===t.x&&r.y===t.y}function kc(r,t,e,n){const i=Js(xe(r,t,e)),s=Js(xe(r,t,n)),a=Js(xe(e,n,r)),o=Js(xe(e,n,t));return!!(i!==s&&a!==o||i===0&&Zs(r,e,t)||s===0&&Zs(r,n,t)||a===0&&Zs(e,r,n)||o===0&&Zs(e,t,n))}function Zs(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Js(r){return r>0?1:r<0?-1:0}function su(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&kc(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ys(r,t){return xe(r.prev,r,r.next)<0?xe(r,t,r.next)>=0&&xe(r,r.prev,t)>=0:xe(r,t,r.prev)<0||xe(r,r.next,t)<0}function ru(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function zc(r,t){const e=new Za(r.i,r.x,r.y),n=new Za(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function cl(r,t,e,n){const i=new Za(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ms(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Za(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function au(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}class Wn{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Wn.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];hl(t),dl(n,t);let a=t.length;e.forEach(hl);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,dl(n,e[l]);const o=Wd.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function hl(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function dl(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class ji extends we{constructor(t=new Ki([new k(.5,.5),new k(-.5,.5),new k(-.5,-.5),new k(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new te(i,3)),this.setAttribute("uv",new te(s,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:ou;let x,_=!1,I,E,T,L;m&&(x=m.getSpacedPoints(h),_=!0,u=!1,I=m.computeFrenetFrames(h,!1),E=new R,T=new R,L=new R),u||(g=0,f=0,p=0,v=0);const b=o.extractPoints(c);let M=b.shape;const F=b.holes;if(!Wn.isClockWise(M)){M=M.reverse();for(let $=0,V=F.length;$<V;$++){const A=F[$];Wn.isClockWise(A)&&(F[$]=A.reverse())}}const z=Wn.triangulateShape(M,F),K=M;for(let $=0,V=F.length;$<V;$++){const A=F[$];M=M.concat(A)}function Q($,V,A){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(V,A)}const j=M.length,rt=z.length;function q($,V,A){let yt,it,gt;const lt=$.x-V.x,Pt=$.y-V.y,ft=A.x-$.x,C=A.y-$.y,S=lt*lt+Pt*Pt,B=lt*C-Pt*ft;if(Math.abs(B)>Number.EPSILON){const tt=Math.sqrt(S),st=Math.sqrt(ft*ft+C*C),Z=V.x-Pt/tt,At=V.y+lt/tt,_t=A.x-C/st,bt=A.y+ft/st,Vt=((_t-Z)*C-(bt-At)*ft)/(lt*C-Pt*ft);yt=Z+lt*Vt-$.x,it=At+Pt*Vt-$.y;const ct=yt*yt+it*it;if(ct<=2)return new k(yt,it);gt=Math.sqrt(ct/2)}else{let tt=!1;lt>Number.EPSILON?ft>Number.EPSILON&&(tt=!0):lt<-Number.EPSILON?ft<-Number.EPSILON&&(tt=!0):Math.sign(Pt)===Math.sign(C)&&(tt=!0),tt?(yt=-Pt,it=lt,gt=Math.sqrt(S)):(yt=lt,it=Pt,gt=Math.sqrt(S/2))}return new k(yt/gt,it/gt)}const pt=[];for(let $=0,V=K.length,A=V-1,yt=$+1;$<V;$++,A++,yt++)A===V&&(A=0),yt===V&&(yt=0),pt[$]=q(K[$],K[A],K[yt]);const vt=[];let mt,zt=pt.concat();for(let $=0,V=F.length;$<V;$++){const A=F[$];mt=[];for(let yt=0,it=A.length,gt=it-1,lt=yt+1;yt<it;yt++,gt++,lt++)gt===it&&(gt=0),lt===it&&(lt=0),mt[yt]=q(A[yt],A[gt],A[lt]);vt.push(mt),zt=zt.concat(mt)}for(let $=0;$<g;$++){const V=$/g,A=f*Math.cos(V*Math.PI/2),yt=p*Math.sin(V*Math.PI/2)+v;for(let it=0,gt=K.length;it<gt;it++){const lt=Q(K[it],pt[it],yt);ot(lt.x,lt.y,-A)}for(let it=0,gt=F.length;it<gt;it++){const lt=F[it];mt=vt[it];for(let Pt=0,ft=lt.length;Pt<ft;Pt++){const C=Q(lt[Pt],mt[Pt],yt);ot(C.x,C.y,-A)}}}const Jt=p+v;for(let $=0;$<j;$++){const V=u?Q(M[$],zt[$],Jt):M[$];_?(T.copy(I.normals[0]).multiplyScalar(V.x),E.copy(I.binormals[0]).multiplyScalar(V.y),L.copy(x[0]).add(T).add(E),ot(L.x,L.y,L.z)):ot(V.x,V.y,0)}for(let $=1;$<=h;$++)for(let V=0;V<j;V++){const A=u?Q(M[V],zt[V],Jt):M[V];_?(T.copy(I.normals[$]).multiplyScalar(A.x),E.copy(I.binormals[$]).multiplyScalar(A.y),L.copy(x[$]).add(T).add(E),ot(L.x,L.y,L.z)):ot(A.x,A.y,d/h*$)}for(let $=g-1;$>=0;$--){const V=$/g,A=f*Math.cos(V*Math.PI/2),yt=p*Math.sin(V*Math.PI/2)+v;for(let it=0,gt=K.length;it<gt;it++){const lt=Q(K[it],pt[it],yt);ot(lt.x,lt.y,d+A)}for(let it=0,gt=F.length;it<gt;it++){const lt=F[it];mt=vt[it];for(let Pt=0,ft=lt.length;Pt<ft;Pt++){const C=Q(lt[Pt],mt[Pt],yt);_?ot(C.x,C.y+x[h-1].y,x[h-1].x+A):ot(C.x,C.y,d+A)}}}et(),X();function et(){const $=i.length/3;if(u){let V=0,A=j*V;for(let yt=0;yt<rt;yt++){const it=z[yt];Y(it[2]+A,it[1]+A,it[0]+A)}V=h+g*2,A=j*V;for(let yt=0;yt<rt;yt++){const it=z[yt];Y(it[0]+A,it[1]+A,it[2]+A)}}else{for(let V=0;V<rt;V++){const A=z[V];Y(A[2],A[1],A[0])}for(let V=0;V<rt;V++){const A=z[V];Y(A[0]+j*h,A[1]+j*h,A[2]+j*h)}}n.addGroup($,i.length/3-$,0)}function X(){const $=i.length/3;let V=0;ht(K,V),V+=K.length;for(let A=0,yt=F.length;A<yt;A++){const it=F[A];ht(it,V),V+=it.length}n.addGroup($,i.length/3-$,1)}function ht($,V){let A=$.length;for(;--A>=0;){const yt=A;let it=A-1;it<0&&(it=$.length-1);for(let gt=0,lt=h+g*2;gt<lt;gt++){const Pt=j*gt,ft=j*(gt+1),C=V+yt+Pt,S=V+it+Pt,B=V+it+ft,tt=V+yt+ft;nt(C,S,B,tt)}}}function ot($,V,A){l.push($),l.push(V),l.push(A)}function Y($,V,A){dt($),dt(V),dt(A);const yt=i.length/3,it=y.generateTopUV(n,i,yt-3,yt-2,yt-1);Tt(it[0]),Tt(it[1]),Tt(it[2])}function nt($,V,A,yt){dt($),dt(V),dt(yt),dt(V),dt(A),dt(yt);const it=i.length/3,gt=y.generateSideWallUV(n,i,it-6,it-3,it-2,it-1);Tt(gt[0]),Tt(gt[1]),Tt(gt[3]),Tt(gt[1]),Tt(gt[2]),Tt(gt[3])}function dt($){i.push(l[$*3+0]),i.push(l[$*3+1]),i.push(l[$*3+2])}function Tt($){s.push($.x),s.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lu(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,a=t.shapes.length;s<a;s++){const o=e[t.shapes[s]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new pr[i.type]().fromJSON(i)),new ji(n,t.options)}}const ou={generateTopUV:function(r,t,e,n,i){const s=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new k(s,a),new k(o,l),new k(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new k(a,1-l),new k(c,1-d),new k(u,1-p),new k(v,1-m)]:[new k(o,1-l),new k(h,1-d),new k(f,1-p),new k(g,1-m)]}};function lu(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xo extends $i{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xo(t.radius,t.detail)}}class ue extends $i{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ue(t.radius,t.detail)}}class ye extends we{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const y=m*u-a;for(let x=0;x<c;x++){const _=x*d-s;p.push(_,-y,0),v.push(0,0,1),g.push(x/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const x=y+c*m,_=y+c*(m+1),I=y+1+c*(m+1),E=y+1+c*m;f.push(x,_,E),f.push(_,I,E)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.width,t.height,t.widthSegments,t.heightSegments)}}class sn extends we{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new R,p=new k;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const m=s+g/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<i;v++){const g=v*(n+1);for(let m=0;m<n;m++){const y=m+g,x=y,_=y+n+1,I=y+n+2,E=y+1;o.push(x,_,E),o.push(_,I,E)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class yo extends we{constructor(t=new Ki([new k(0,.5),new k(-.5,-.5),new k(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],s=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(i,3)),this.setAttribute("normal",new te(s,3)),this.setAttribute("uv",new te(a,2));function c(h){const d=i.length/3,u=h.extractPoints(e);let f=u.shape;const p=u.holes;Wn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){const y=p[g];Wn.isClockWise(y)===!0&&(p[g]=y.reverse())}const v=Wn.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){const y=p[g];f=f.concat(y)}for(let g=0,m=f.length;g<m;g++){const y=f[g];i.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=v.length;g<m;g++){const y=v[g],x=y[0]+d,_=y[1]+d,I=y[2]+d;n.push(x,_,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return cu(e,t)}static fromJSON(t,e){const n=[];for(let i=0,s=t.shapes.length;i<s;i++){const a=e[t.shapes[i]];n.push(a)}return new yo(n,t.curveSegments)}}function cu(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){const i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}class Ke extends we{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new R,u=new R,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let _=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){const E=I/e;d.x=-t*Math.cos(i+E*s)*Math.sin(a+x*o),d.y=t*Math.cos(a+x*o),d.z=t*Math.sin(i+E*s)*Math.sin(a+x*o),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(E+_,1-x),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const x=h[m][y+1],_=h[m][y],I=h[m+1][y],E=h[m+1][y+1];(m!==0||a>0)&&f.push(x,_,E),(m!==n-1||l<Math.PI)&&f.push(_,I,E)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Mo extends $i{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Mo(t.radius,t.detail)}}class Yt extends we{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new R,d=new R,u=new R;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*s,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,y=(i+1)*f+p;a.push(v,g,y),a.push(g,m,y)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yt(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class je extends we{constructor(t=new Nc(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};const a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,l=new R,c=new k;let h=new R;const d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function v(){for(let x=0;x<e;x++)g(x);g(s===!1?e:0),y(),m()}function g(x){h=t.getPointAt(x/e,h);const _=a.normals[x],I=a.binormals[x];for(let E=0;E<=i;E++){const T=E/i*Math.PI*2,L=Math.sin(T),b=-Math.cos(T);l.x=b*_.x+L*I.x,l.y=b*_.y+L*I.y,l.z=b*_.z+L*I.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=e;x++)for(let _=1;_<=i;_++){const I=(i+1)*(x-1)+(_-1),E=(i+1)*x+(_-1),T=(i+1)*x+_,L=(i+1)*(x-1)+_;p.push(I,E,L),p.push(E,T,L)}}function y(){for(let x=0;x<=e;x++)for(let _=0;_<=i;_++)c.x=x/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new je(new pr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class hu extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class me extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yc,this.normalScale=new k(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class du extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class uu extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ul={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class fu{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const pu=new fu;class So{constructor(t){this.manager=t!==void 0?t:pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}So.DEFAULT_MATERIAL_NAME="__DEFAULT";class mu extends So{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ul.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;const o=gs("img");function l(){h(),ul.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(d){h(),i&&i(d),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(t),o.src=t,o}}class Hc extends So{constructor(t){super(t)}load(t,e,n,i){const s=new Fe,a=new mu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class yr extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Mr extends yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ta=new fe,fl=new R,pl=new R;class Gc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new k(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mo,this._frameExtents=new k(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fl.setFromMatrixPosition(t.matrixWorld),e.position.copy(fl),pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pl),e.updateMatrixWorld(),ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ta),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class gu extends Gc{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ur*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class vu extends yr{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ml=new fe,ls=new R,ea=new R;class _u extends Gc{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new k(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ls.setFromMatrixPosition(t.matrixWorld),n.position.copy(ls),ea.copy(n.position),ea.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ea),n.updateMatrixWorld(),i.makeTranslation(-ls.x,-ls.y,-ls.z),ml.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml)}}class se extends yr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Vc extends Cc{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Zi extends yr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class xu extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class yu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=gl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function gl(){return performance.now()}const vl=new fe;class Mu{constructor(t,e,n=0,i=1/0){this.ray=new uo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vl),this}intersectObject(t,e=!0,n=[]){return Ja(t,this,n,e),n.sort(_l),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Ja(t[i],this,n,e);return n.sort(_l),n}}function _l(r,t){return r.distance-t.distance}function Ja(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)Ja(s[a],t,e,!0)}}function xl(r,t,e,n){const i=Su(n);switch(e){case fc:return r*t;case mc:return r*t;case gc:return r*t*2;case vc:return r*t/i.components*i.byteLength;case oo:return r*t/i.components*i.byteLength;case _c:return r*t*2/i.components*i.byteLength;case lo:return r*t*2/i.components*i.byteLength;case pc:return r*t*3/i.components*i.byteLength;case dn:return r*t*4/i.components*i.byteLength;case co:return r*t*4/i.components*i.byteLength;case sr:case rr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ar:case or:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ea:return Math.max(r,16)*Math.max(t,8)/4;case Sa:case wa:return Math.max(r,8)*Math.max(t,8)/2;case Ta:case Aa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ca:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case za:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case lr:case Va:case Wa:return Math.ceil(r/4)*Math.ceil(t/4)*16;case xc:case Xa:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ya:case qa:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Su(r){switch(r){case Un:case hc:return{byteLength:1,components:1};case ms:case dc:case Ln:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case ui:case so:case Cn:return{byteLength:4,components:1};case uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:no}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=no);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wc(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function bu(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(r.bindBuffer(c,o),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eu=`#ifdef USE_ALPHAHASH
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
#endif`,Tu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Au=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ru=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pu=`#ifdef USE_AOMAP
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
#endif`,Lu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iu=`#ifdef USE_BATCHING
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
#endif`,Du=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ou=`#ifdef USE_IRIDESCENCE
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
#endif`,Bu=`#ifdef USE_BUMPMAP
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qu=`#define PI 3.141592653589793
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
} // validated`,$u=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ku=`vec3 transformedNormal = objectNormal;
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
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gf=`uniform bool receiveShadow;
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
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sf=`PhysicalMaterial material;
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
#endif`,bf=`struct PhysicalMaterial {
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
}`,wf=`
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ff=`#if defined( USE_POINTS_UV )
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
#endif`,Uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cp=`float getShadowMask() {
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
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`#include <common>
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
}`,Lp=`#if DEPTH_PACKING == 3200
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
}`,Ip=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,kp=`uniform vec3 diffuse;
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
}`,zp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,Vp=`#define MATCAP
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define NORMAL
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
}`,Yp=`#define PHONG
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
}`,qp=`#define PHONG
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
}`,$p=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
}`,jp=`#define TOON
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
}`,Zp=`#define TOON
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
}`,Jp=`uniform float size;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,em=`uniform vec3 color;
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
}`,im=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:wu,alphahash_pars_fragment:Eu,alphamap_fragment:Tu,alphamap_pars_fragment:Au,alphatest_fragment:Cu,alphatest_pars_fragment:Ru,aomap_fragment:Pu,aomap_pars_fragment:Lu,batching_pars_vertex:Iu,batching_vertex:Du,begin_vertex:Fu,beginnormal_vertex:Uu,bsdfs:Nu,iridescence_fragment:Ou,bumpmap_pars_fragment:Bu,clipping_planes_fragment:ku,clipping_planes_pars_fragment:zu,clipping_planes_pars_vertex:Hu,clipping_planes_vertex:Gu,color_fragment:Vu,color_pars_fragment:Wu,color_pars_vertex:Xu,color_vertex:Yu,common:qu,cube_uv_reflection_fragment:$u,defaultnormal_vertex:Ku,displacementmap_pars_vertex:ju,displacementmap_vertex:Zu,emissivemap_fragment:Ju,emissivemap_pars_fragment:Qu,colorspace_fragment:tf,colorspace_pars_fragment:ef,envmap_fragment:nf,envmap_common_pars_fragment:sf,envmap_pars_fragment:rf,envmap_pars_vertex:af,envmap_physical_pars_fragment:vf,envmap_vertex:of,fog_vertex:lf,fog_pars_vertex:cf,fog_fragment:hf,fog_pars_fragment:df,gradientmap_pars_fragment:uf,lightmap_pars_fragment:ff,lights_lambert_fragment:pf,lights_lambert_pars_fragment:mf,lights_pars_begin:gf,lights_toon_fragment:_f,lights_toon_pars_fragment:xf,lights_phong_fragment:yf,lights_phong_pars_fragment:Mf,lights_physical_fragment:Sf,lights_physical_pars_fragment:bf,lights_fragment_begin:wf,lights_fragment_maps:Ef,lights_fragment_end:Tf,logdepthbuf_fragment:Af,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:Pf,map_fragment:Lf,map_pars_fragment:If,map_particle_fragment:Df,map_particle_pars_fragment:Ff,metalnessmap_fragment:Uf,metalnessmap_pars_fragment:Nf,morphinstance_vertex:Of,morphcolor_vertex:Bf,morphnormal_vertex:kf,morphtarget_pars_vertex:zf,morphtarget_vertex:Hf,normal_fragment_begin:Gf,normal_fragment_maps:Vf,normal_pars_fragment:Wf,normal_pars_vertex:Xf,normal_vertex:Yf,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Kf,clearcoat_pars_fragment:jf,iridescence_pars_fragment:Zf,opaque_fragment:Jf,packing:Qf,premultiplied_alpha_fragment:tp,project_vertex:ep,dithering_fragment:np,dithering_pars_fragment:ip,roughnessmap_fragment:sp,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:op,shadowmap_vertex:lp,shadowmask_pars_fragment:cp,skinbase_vertex:hp,skinning_pars_vertex:dp,skinning_vertex:up,skinnormal_vertex:fp,specularmap_fragment:pp,specularmap_pars_fragment:mp,tonemapping_fragment:gp,tonemapping_pars_fragment:vp,transmission_fragment:_p,transmission_pars_fragment:xp,uv_pars_fragment:yp,uv_pars_vertex:Mp,uv_vertex:Sp,worldpos_vertex:bp,background_vert:wp,background_frag:Ep,backgroundCube_vert:Tp,backgroundCube_frag:Ap,cube_vert:Cp,cube_frag:Rp,depth_vert:Pp,depth_frag:Lp,distanceRGBA_vert:Ip,distanceRGBA_frag:Dp,equirect_vert:Fp,equirect_frag:Up,linedashed_vert:Np,linedashed_frag:Op,meshbasic_vert:Bp,meshbasic_frag:kp,meshlambert_vert:zp,meshlambert_frag:Hp,meshmatcap_vert:Gp,meshmatcap_frag:Vp,meshnormal_vert:Wp,meshnormal_frag:Xp,meshphong_vert:Yp,meshphong_frag:qp,meshphysical_vert:$p,meshphysical_frag:Kp,meshtoon_vert:jp,meshtoon_frag:Zp,points_vert:Jp,points_frag:Qp,shadow_vert:tm,shadow_frag:em,sprite_vert:nm,sprite_frag:im},xt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new k(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new k(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},mn={basic:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:He([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:He([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:He([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:He([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:He([xt.points,xt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:He([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:He([xt.common,xt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:He([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:He([xt.sprite,xt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:He([xt.common,xt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:He([xt.lights,xt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};mn.physical={uniforms:He([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new k(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new k},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new k},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Qs={r:0,b:0,g:0},Qn=new vn,sm=new fe;function rm(r,t,e,n,i,s,a){const o=new Dt(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const I=p(x);I===null?m(o,l):I&&I.isColor&&(m(I,1),_=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(x,_){const I=p(_);I&&(I.isCubeTexture||I.mapping===gr)?(h===void 0&&(h=new D(new Bt(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Xi(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Qn.copy(_.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(Qn)),h.material.toneMapped=ie.getTransfer(I.colorSpace)!==ce,(d!==I||u!==I.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=I,u=I.version,f=r.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new D(new ye(2,2),new Ae({name:"BackgroundMaterial",uniforms:Xi(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ie.getTransfer(I.colorSpace)!==ce,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||u!==I.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=I,u=I.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,_){x.getRGB(Qs,Ac(r)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,_,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(o,l)},render:v,addToRenderList:g,dispose:y}}function am(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,a=!1;function o(M,F,H,z,K){let Q=!1;const j=d(z,H,F);s!==j&&(s=j,c(s.object)),Q=f(M,z,H,K),Q&&p(M,z,H,K),K!==null&&t.update(K,r.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,_(M,F,H,z),K!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function d(M,F,H){const z=H.wireframe===!0;let K=n[M.id];K===void 0&&(K={},n[M.id]=K);let Q=K[F.id];Q===void 0&&(Q={},K[F.id]=Q);let j=Q[z];return j===void 0&&(j=u(l()),Q[z]=j),j}function u(M){const F=[],H=[],z=[];for(let K=0;K<e;K++)F[K]=0,H[K]=0,z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,F,H,z){const K=s.attributes,Q=F.attributes;let j=0;const rt=H.getAttributes();for(const q in rt)if(rt[q].location>=0){const vt=K[q];let mt=Q[q];if(mt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),vt===void 0||vt.attribute!==mt||mt&&vt.data!==mt.data)return!0;j++}return s.attributesNum!==j||s.index!==z}function p(M,F,H,z){const K={},Q=F.attributes;let j=0;const rt=H.getAttributes();for(const q in rt)if(rt[q].location>=0){let vt=Q[q];vt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor));const mt={};mt.attribute=vt,vt&&vt.data&&(mt.data=vt.data),K[q]=mt,j++}s.attributes=K,s.attributesNum=j,s.index=z}function v(){const M=s.newAttributes;for(let F=0,H=M.length;F<H;F++)M[F]=0}function g(M){m(M,0)}function m(M,F){const H=s.newAttributes,z=s.enabledAttributes,K=s.attributeDivisors;H[M]=1,z[M]===0&&(r.enableVertexAttribArray(M),z[M]=1),K[M]!==F&&(r.vertexAttribDivisor(M,F),K[M]=F)}function y(){const M=s.newAttributes,F=s.enabledAttributes;for(let H=0,z=F.length;H<z;H++)F[H]!==M[H]&&(r.disableVertexAttribArray(H),F[H]=0)}function x(M,F,H,z,K,Q,j){j===!0?r.vertexAttribIPointer(M,F,H,K,Q):r.vertexAttribPointer(M,F,H,z,K,Q)}function _(M,F,H,z){v();const K=z.attributes,Q=H.getAttributes(),j=F.defaultAttributeValues;for(const rt in Q){const q=Q[rt];if(q.location>=0){let pt=K[rt];if(pt===void 0&&(rt==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),rt==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),pt!==void 0){const vt=pt.normalized,mt=pt.itemSize,zt=t.get(pt);if(zt===void 0)continue;const Jt=zt.buffer,et=zt.type,X=zt.bytesPerElement,ht=et===r.INT||et===r.UNSIGNED_INT||pt.gpuType===so;if(pt.isInterleavedBufferAttribute){const ot=pt.data,Y=ot.stride,nt=pt.offset;if(ot.isInstancedInterleavedBuffer){for(let dt=0;dt<q.locationSize;dt++)m(q.location+dt,ot.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let dt=0;dt<q.locationSize;dt++)g(q.location+dt);r.bindBuffer(r.ARRAY_BUFFER,Jt);for(let dt=0;dt<q.locationSize;dt++)x(q.location+dt,mt/q.locationSize,et,vt,Y*X,(nt+mt/q.locationSize*dt)*X,ht)}else{if(pt.isInstancedBufferAttribute){for(let ot=0;ot<q.locationSize;ot++)m(q.location+ot,pt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let ot=0;ot<q.locationSize;ot++)g(q.location+ot);r.bindBuffer(r.ARRAY_BUFFER,Jt);for(let ot=0;ot<q.locationSize;ot++)x(q.location+ot,mt/q.locationSize,et,vt,mt*X,mt/q.locationSize*ot*X,ht)}}else if(j!==void 0){const vt=j[rt];if(vt!==void 0)switch(vt.length){case 2:r.vertexAttrib2fv(q.location,vt);break;case 3:r.vertexAttrib3fv(q.location,vt);break;case 4:r.vertexAttrib4fv(q.location,vt);break;default:r.vertexAttrib1fv(q.location,vt)}}}}y()}function I(){L();for(const M in n){const F=n[M];for(const H in F){const z=F[H];for(const K in z)h(z[K].object),delete z[K];delete F[H]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const F=n[M.id];for(const H in F){const z=F[H];for(const K in z)h(z[K].object),delete z[K];delete F[H]}delete n[M.id]}function T(M){for(const F in n){const H=n[F];if(H[M.id]===void 0)continue;const z=H[M.id];for(const K in z)h(z[K].object),delete z[K];delete H[M.id]}}function L(){b(),a=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function om(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v]*u[v];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lm(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==dn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const L=T===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Un&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Cn&&!L)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:I,maxSamples:E}}function cm(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new ii,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=r.get(d);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{const y=s?0:n,x=y*4;let _=m.clippingState||null;l.value=_,_=h(p,u,x,f);for(let I=0;I!==x;++I)_[I]=e[I];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=f;x!==v;++x,_+=4)a.copy(d[x]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function hm(r){let t=new WeakMap;function e(a,o){return o===xa?a.mapping=hi:o===ya&&(a.mapping=Hi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===xa||o===ya)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new wd(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Ni=4,yl=[.125,.215,.35,.446,.526,.582],ai=20,na=new Vc,Ml=new Dt;let ia=null,sa=0,ra=0,aa=!1;const si=(1+Math.sqrt(5))/2,Di=1/si,Sl=[new R(-si,Di,0),new R(si,Di,0),new R(-Di,0,si),new R(Di,0,si),new R(0,si,-Di),new R(0,si,Di),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],dm=new R;class bl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=dm}=s;ia=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=El(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ia,sa,ra),this._renderer.xr.enabled=aa,t.scissorTest=!1,tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hi||t.mapping===Hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ia=this._renderer.getRenderTarget(),sa=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:Ln,format:dn,colorSpace:Wi,depthBuffer:!1},i=wl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=um(s)),this._blurMaterial=fm(s,t,e)}return i}_compileMaterial(t){const e=new D(this._lodPlanes[0],t);this._renderer.compile(e,na)}_sceneToCubeUV(t,e,n,i,s){const l=new Ve(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Ml),d.toneMapping=Vn,d.autoClear=!1;const p=new Ft({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),v=new D(new Bt,p);let g=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(Ml),g=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));const _=this._cubeSize;tr(i,x*_,y>2?_:0,_,_),d.setRenderTarget(i),g&&d.render(v,l),d.render(t,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===hi||t.mapping===Hi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=El());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new D(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;tr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,na)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Sl[(i-s-1)%Sl.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new D(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ai-1),v=s/p,g=isFinite(s)?1+Math.floor(h*v):ai;g>ai&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ai}`);const m=[];let y=0;for(let T=0;T<ai;++T){const L=T/v,b=Math.exp(-L*L/2);m.push(b),T===0?y+=b:T<g&&(y+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;const _=this._sizeLods[i],I=3*_*(i>x-Ni?i-x+Ni:0),E=4*(this._cubeSize-_);tr(e,I,E,3*_,2*_),l.setRenderTarget(e),l.render(d,na)}}function um(r){const t=[],e=[],n=[];let i=r;const s=r-Ni+1+yl.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Ni?l=yl[a-r+Ni-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,v=3,g=2,m=1,y=new Float32Array(v*p*f),x=new Float32Array(g*p*f),_=new Float32Array(m*p*f);for(let E=0;E<f;E++){const T=E%3*2/3-1,L=E>2?0:-1,b=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];y.set(b,v*p*E),x.set(u,g*p*E);const M=[E,E,E,E,E,E];_.set(M,m*p*E)}const I=new we;I.setAttribute("position",new Xe(y,v)),I.setAttribute("uv",new Xe(x,g)),I.setAttribute("faceIndex",new Xe(_,m)),t.push(I),i>Ni&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wl(r,t,e){const n=new pn(r,t,e);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function fm(r,t,e){const n=new Float32Array(ai),i=new R(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function El(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Tl(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function bo(){return`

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
	`}function pm(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===xa||l===ya,h=l===hi||l===Hi;if(c||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new bl(r)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new bl(r)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function mm(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ni("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function gm(r,t,e,n){const i={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete i[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)t.update(u[f],r.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,p=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const I=y[x+0],E=y[x+1],T=y[x+2];u.push(I,E,E,T,T,I)}}else if(p!==void 0){const y=p.array;v=p.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const I=x+0,E=x+1,T=x+2;u.push(I,E,E,T,T,I)}}else return;const g=new(Sc(u)?Tc:Ec)(u,1);g.version=v;const m=s.get(d);m&&t.remove(m),s.set(d,g)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function vm(r,t,e){let n;function i(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*a),e.update(f,n,1)}function c(u,f,p){p!==0&&(r.drawElementsInstanced(n,f,s,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/a,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,v,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*v[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function _m(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xm(r,t,e){const n=new WeakMap,i=new de;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let M=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let I=o.attributes.position.count*_,E=1;I>t.maxTextureSize&&(E=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const T=new Float32Array(I*E*4*d),L=new bc(T,I,E,d);L.type=Cn,L.needsUpdate=!0;const b=_*4;for(let F=0;F<d;F++){const H=m[F],z=y[F],K=x[F],Q=I*E*4*F;for(let j=0;j<H.count;j++){const rt=j*b;p===!0&&(i.fromBufferAttribute(H,j),T[Q+rt+0]=i.x,T[Q+rt+1]=i.y,T[Q+rt+2]=i.z,T[Q+rt+3]=0),v===!0&&(i.fromBufferAttribute(z,j),T[Q+rt+4]=i.x,T[Q+rt+5]=i.y,T[Q+rt+6]=i.z,T[Q+rt+7]=0),g===!0&&(i.fromBufferAttribute(K,j),T[Q+rt+8]=i.x,T[Q+rt+9]=i.y,T[Q+rt+10]=i.z,T[Q+rt+11]=K.itemSize===4?i.w:1)}}u={count:d,texture:L,size:new k(I,E)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",v),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function ym(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Xc=new Fe,Al=new Ic(1,1),Yc=new bc,qc=new ld,$c=new po,Cl=[],Rl=[],Pl=new Float32Array(16),Ll=new Float32Array(9),Il=new Float32Array(4);function Ji(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Cl[i];if(s===void 0&&(s=new Float32Array(i),Cl[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Pe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Le(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Sr(r,t){let e=Rl[t];e===void 0&&(e=new Int32Array(t),Rl[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Mm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Sm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2fv(this.addr,t),Le(e,t)}}function bm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;r.uniform3fv(this.addr,t),Le(e,t)}}function wm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4fv(this.addr,t),Le(e,t)}}function Em(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Il.set(n),r.uniformMatrix2fv(this.addr,!1,Il),Le(e,n)}}function Tm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Ll.set(n),r.uniformMatrix3fv(this.addr,!1,Ll),Le(e,n)}}function Am(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Pl.set(n),r.uniformMatrix4fv(this.addr,!1,Pl),Le(e,n)}}function Cm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Rm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2iv(this.addr,t),Le(e,t)}}function Pm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;r.uniform3iv(this.addr,t),Le(e,t)}}function Lm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4iv(this.addr,t),Le(e,t)}}function Im(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Dm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2uiv(this.addr,t),Le(e,t)}}function Fm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;r.uniform3uiv(this.addr,t),Le(e,t)}}function Um(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4uiv(this.addr,t),Le(e,t)}}function Nm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Al.compareFunction=Mc,s=Al):s=Xc,e.setTexture2D(t||s,i)}function Om(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||qc,i)}function Bm(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||$c,i)}function km(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Yc,i)}function zm(r){switch(r){case 5126:return Mm;case 35664:return Sm;case 35665:return bm;case 35666:return wm;case 35674:return Em;case 35675:return Tm;case 35676:return Am;case 5124:case 35670:return Cm;case 35667:case 35671:return Rm;case 35668:case 35672:return Pm;case 35669:case 35673:return Lm;case 5125:return Im;case 36294:return Dm;case 36295:return Fm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return km}}function Hm(r,t){r.uniform1fv(this.addr,t)}function Gm(r,t){const e=Ji(t,this.size,2);r.uniform2fv(this.addr,e)}function Vm(r,t){const e=Ji(t,this.size,3);r.uniform3fv(this.addr,e)}function Wm(r,t){const e=Ji(t,this.size,4);r.uniform4fv(this.addr,e)}function Xm(r,t){const e=Ji(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Ym(r,t){const e=Ji(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function qm(r,t){const e=Ji(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function $m(r,t){r.uniform1iv(this.addr,t)}function Km(r,t){r.uniform2iv(this.addr,t)}function jm(r,t){r.uniform3iv(this.addr,t)}function Zm(r,t){r.uniform4iv(this.addr,t)}function Jm(r,t){r.uniform1uiv(this.addr,t)}function Qm(r,t){r.uniform2uiv(this.addr,t)}function t0(r,t){r.uniform3uiv(this.addr,t)}function e0(r,t){r.uniform4uiv(this.addr,t)}function n0(r,t,e){const n=this.cache,i=t.length,s=Sr(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Xc,s[a])}function i0(r,t,e){const n=this.cache,i=t.length,s=Sr(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||qc,s[a])}function s0(r,t,e){const n=this.cache,i=t.length,s=Sr(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||$c,s[a])}function r0(r,t,e){const n=this.cache,i=t.length,s=Sr(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Yc,s[a])}function a0(r){switch(r){case 5126:return Hm;case 35664:return Gm;case 35665:return Vm;case 35666:return Wm;case 35674:return Xm;case 35675:return Ym;case 35676:return qm;case 5124:case 35670:return $m;case 35667:case 35671:return Km;case 35668:case 35672:return jm;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return Qm;case 36295:return t0;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}class o0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zm(e.type)}}class l0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a0(e.type)}}class c0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const oa=/(\w+)(\])?(\[|\.)?/g;function Dl(r,t){r.seq.push(t),r.map[t.id]=t}function h0(r,t,e){const n=r.name,i=n.length;for(oa.lastIndex=0;;){const s=oa.exec(n),a=oa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Dl(e,c===void 0?new o0(o,r,t):new l0(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new c0(o),Dl(e,d)),e=d}}}class cr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);h0(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Fl(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const d0=37297;let u0=0;function f0(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ul=new $t;function p0(r){ie._getMatrix(Ul,ie.workingColorSpace,r);const t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(r)){case hr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Nl(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+f0(r.getShaderSource(t),a)}else return i}function m0(r,t){const e=p0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function g0(r,t){let e;switch(t){case ic:e="Linear";break;case sc:e="Reinhard";break;case rc:e="Cineon";break;case io:e="ACESFilmic";break;case oc:e="AgX";break;case lc:e="Neutral";break;case ac:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const er=new R;function v0(){ie.getLuminanceCoefficients(er);const r=er.x.toFixed(4),t=er.y.toFixed(4),e=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function x0(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function y0(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function hs(r){return r!==""}function Ol(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bl(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const M0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(r){return r.replace(M0,b0)}const S0=new Map;function b0(r,t){let e=Zt[t];if(e===void 0){const n=S0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qa(e)}const w0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kl(r){return r.replace(w0,E0)}function E0(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function zl(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function T0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===ec?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function A0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case hi:case Hi:t="ENVMAP_TYPE_CUBE";break;case gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Hi:t="ENVMAP_MODE_REFRACTION";break}return t}function R0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case nc:t="ENVMAP_BLENDING_MULTIPLY";break;case kh:t="ENVMAP_BLENDING_MIX";break;case zh:t="ENVMAP_BLENDING_ADD";break}return t}function P0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function L0(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=T0(e),c=A0(e),h=C0(e),d=R0(e),u=P0(e),f=_0(e),p=x0(s),v=i.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(hs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(hs).join(`
`),m.length>0&&(m+=`
`)):(g=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),m=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?g0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,m0("linearToOutputTexel",e.outputColorSpace),v0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),a=Qa(a),a=Ol(a,e),a=Bl(a,e),o=Qa(o),o=Ol(o,e),o=Bl(o,e),a=kl(a),o=kl(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+g+a,_=y+m+o,I=Fl(i,i.VERTEX_SHADER,x),E=Fl(i,i.FRAGMENT_SHADER,_);i.attachShader(v,I),i.attachShader(v,E),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function T(F){if(r.debug.checkShaderErrors){const H=i.getProgramInfoLog(v).trim(),z=i.getShaderInfoLog(I).trim(),K=i.getShaderInfoLog(E).trim();let Q=!0,j=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,I,E);else{const rt=Nl(i,I,"vertex"),q=Nl(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+H+`
`+rt+`
`+q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||K==="")&&(j=!1);j&&(F.diagnostics={runnable:Q,programLog:H,vertexShader:{log:z,prefix:g},fragmentShader:{log:K,prefix:m}})}i.deleteShader(I),i.deleteShader(E),L=new cr(i,v),b=y0(i,v)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,d0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=E,this}let I0=0;class D0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new F0(t),e.set(t,n)),n}}class F0{constructor(t){this.id=I0++,this.code=t,this.usedTimes=0}}function U0(r,t,e,n,i,s,a){const o=new fo,l=new D0,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,F,H,z){const K=H.fog,Q=z.geometry,j=b.isMeshStandardMaterial?H.environment:null,rt=(b.isMeshStandardMaterial?e:t).get(b.envMap||j),q=rt&&rt.mapping===gr?rt.image.height:null,pt=p[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const vt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,mt=vt!==void 0?vt.length:0;let zt=0;Q.morphAttributes.position!==void 0&&(zt=1),Q.morphAttributes.normal!==void 0&&(zt=2),Q.morphAttributes.color!==void 0&&(zt=3);let Jt,et,X,ht;if(pt){const le=mn[pt];Jt=le.vertexShader,et=le.fragmentShader}else Jt=b.vertexShader,et=b.fragmentShader,l.update(b),X=l.getVertexShaderID(b),ht=l.getFragmentShaderID(b);const ot=r.getRenderTarget(),Y=r.state.buffers.depth.getReversed(),nt=z.isInstancedMesh===!0,dt=z.isBatchedMesh===!0,Tt=!!b.map,$=!!b.matcap,V=!!rt,A=!!b.aoMap,yt=!!b.lightMap,it=!!b.bumpMap,gt=!!b.normalMap,lt=!!b.displacementMap,Pt=!!b.emissiveMap,ft=!!b.metalnessMap,C=!!b.roughnessMap,S=b.anisotropy>0,B=b.clearcoat>0,tt=b.dispersion>0,st=b.iridescence>0,Z=b.sheen>0,At=b.transmission>0,_t=S&&!!b.anisotropyMap,bt=B&&!!b.clearcoatMap,Vt=B&&!!b.clearcoatNormalMap,ct=B&&!!b.clearcoatRoughnessMap,Ct=st&&!!b.iridescenceMap,Ut=st&&!!b.iridescenceThicknessMap,Ht=Z&&!!b.sheenColorMap,Lt=Z&&!!b.sheenRoughnessMap,ee=!!b.specularMap,jt=!!b.specularColorMap,pe=!!b.specularIntensityMap,U=At&&!!b.transmissionMap,Mt=At&&!!b.thicknessMap,J=!!b.gradientMap,at=!!b.alphaMap,Et=b.alphaTest>0,wt=!!b.alphaHash,qt=!!b.extensions;let Me=Vn;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Me=r.toneMapping);const Ue={shaderID:pt,shaderType:b.type,shaderName:b.name,vertexShader:Jt,fragmentShader:et,defines:b.defines,customVertexShaderID:X,customFragmentShaderID:ht,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:dt,batchingColor:dt&&z._colorsTexture!==null,instancing:nt,instancingColor:nt&&z.instanceColor!==null,instancingMorph:nt&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ot===null?r.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Wi,alphaToCoverage:!!b.alphaToCoverage,map:Tt,matcap:$,envMap:V,envMapMode:V&&rt.mapping,envMapCubeUVHeight:q,aoMap:A,lightMap:yt,bumpMap:it,normalMap:gt,displacementMap:u&&lt,emissiveMap:Pt,normalMapObjectSpace:gt&&b.normalMapType===Wh,normalMapTangentSpace:gt&&b.normalMapType===yc,metalnessMap:ft,roughnessMap:C,anisotropy:S,anisotropyMap:_t,clearcoat:B,clearcoatMap:bt,clearcoatNormalMap:Vt,clearcoatRoughnessMap:ct,dispersion:tt,iridescence:st,iridescenceMap:Ct,iridescenceThicknessMap:Ut,sheen:Z,sheenColorMap:Ht,sheenRoughnessMap:Lt,specularMap:ee,specularColorMap:jt,specularIntensityMap:pe,transmission:At,transmissionMap:U,thicknessMap:Mt,gradientMap:J,opaque:b.transparent===!1&&b.blending===Oi&&b.alphaToCoverage===!1,alphaMap:at,alphaTest:Et,alphaHash:wt,combine:b.combine,mapUv:Tt&&v(b.map.channel),aoMapUv:A&&v(b.aoMap.channel),lightMapUv:yt&&v(b.lightMap.channel),bumpMapUv:it&&v(b.bumpMap.channel),normalMapUv:gt&&v(b.normalMap.channel),displacementMapUv:lt&&v(b.displacementMap.channel),emissiveMapUv:Pt&&v(b.emissiveMap.channel),metalnessMapUv:ft&&v(b.metalnessMap.channel),roughnessMapUv:C&&v(b.roughnessMap.channel),anisotropyMapUv:_t&&v(b.anisotropyMap.channel),clearcoatMapUv:bt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&v(b.sheenRoughnessMap.channel),specularMapUv:ee&&v(b.specularMap.channel),specularColorMapUv:jt&&v(b.specularColorMap.channel),specularIntensityMapUv:pe&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:Mt&&v(b.thicknessMap.channel),alphaMapUv:at&&v(b.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(gt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Q.attributes.uv&&(Tt||at),fog:!!K,useFog:b.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Y,skinning:z.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:zt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&F.length>0,shadowMapType:r.shadowMap.type,toneMapping:Me,decodeVideoTexture:Tt&&b.map.isVideoTexture===!0&&ie.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:Pt&&b.emissiveMap.isVideoTexture===!0&&ie.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_e,flipSided:b.side===Be,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&b.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)M.push(F),M.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const M=p[b.type];let F;if(M){const H=mn[M];F=vs.clone(H.uniforms)}else F=b.uniforms;return F}function I(b,M){let F;for(let H=0,z=h.length;H<z;H++){const K=h[H];if(K.cacheKey===M){F=K,++F.usedTimes;break}}return F===void 0&&(F=new L0(r,M,b,s),h.push(F)),F}function E(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:I,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:L}}function N0(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function O0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Hl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Gl(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,f,p,v,g){let m=r[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:v,group:g},r[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=v,m.group=g),t++,m}function o(d,u,f,p,v,g){const m=a(d,u,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(d,u,f,p,v,g){const m=a(d,u,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||O0),n.length>1&&n.sort(u||Hl),i.length>1&&i.sort(u||Hl)}function h(){for(let d=t,u=r.length;d<u;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function B0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Gl,r.set(n,[a])):i>=s.length?(a=new Gl,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function k0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Dt};break;case"SpotLight":e={position:new R,direction:new R,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new R,halfWidth:new R,halfHeight:new R};break}return r[t.id]=e,e}}}function z0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let H0=0;function G0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function V0(r){const t=new k0,e=z0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,s=new fe,a=new fe;function o(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,y=0,x=0,_=0,I=0,E=0,T=0;c.sort(G0);for(let b=0,M=c.length;b<M;b++){const F=c[b],H=F.color,z=F.intensity,K=F.distance,Q=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=H.r*z,d+=H.g*z,u+=H.b*z;else if(F.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(F.sh.coefficients[j],z);T++}else if(F.isDirectionalLight){const j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const rt=F.shadow,q=e.get(F);q.shadowIntensity=rt.intensity,q.shadowBias=rt.bias,q.shadowNormalBias=rt.normalBias,q.shadowRadius=rt.radius,q.shadowMapSize=rt.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=Q,n.directionalShadowMatrix[f]=F.shadow.matrix,y++}n.directional[f]=j,f++}else if(F.isSpotLight){const j=t.get(F);j.position.setFromMatrixPosition(F.matrixWorld),j.color.copy(H).multiplyScalar(z),j.distance=K,j.coneCos=Math.cos(F.angle),j.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),j.decay=F.decay,n.spot[v]=j;const rt=F.shadow;if(F.map&&(n.spotLightMap[I]=F.map,I++,rt.updateMatrices(F),F.castShadow&&E++),n.spotLightMatrix[v]=rt.matrix,F.castShadow){const q=e.get(F);q.shadowIntensity=rt.intensity,q.shadowBias=rt.bias,q.shadowNormalBias=rt.normalBias,q.shadowRadius=rt.radius,q.shadowMapSize=rt.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=Q,_++}v++}else if(F.isRectAreaLight){const j=t.get(F);j.color.copy(H).multiplyScalar(z),j.halfWidth.set(F.width*.5,0,0),j.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=j,g++}else if(F.isPointLight){const j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),j.distance=F.distance,j.decay=F.decay,F.castShadow){const rt=F.shadow,q=e.get(F);q.shadowIntensity=rt.intensity,q.shadowBias=rt.bias,q.shadowNormalBias=rt.normalBias,q.shadowRadius=rt.radius,q.shadowMapSize=rt.mapSize,q.shadowCameraNear=rt.camera.near,q.shadowCameraFar=rt.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=Q,n.pointShadowMatrix[p]=F.shadow.matrix,x++}n.point[p]=j,p++}else if(F.isHemisphereLight){const j=t.get(F);j.skyColor.copy(F.color).multiplyScalar(z),j.groundColor.copy(F.groundColor).multiplyScalar(z),n.hemi[m]=j,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==y||L.numPointShadows!==x||L.numSpotShadows!==_||L.numSpotMaps!==I||L.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+I-E,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,L.directionalLength=f,L.pointLength=p,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=y,L.numPointShadows=x,L.numSpotShadows=_,L.numSpotMaps=I,L.numLightProbes=T,n.version=H0++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const x=c[m];if(x.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),p++}else if(x.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Vl(r){const t=new V0(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function W0(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Vl(r),t.set(i,[o])):s>=a.length?(o=new Vl(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y0=`uniform sampler2D shadow_pass;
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
}`;function q0(r,t,e){let n=new mo;const i=new k,s=new k,a=new de,o=new du({depthPacking:Vh}),l=new uu,c={},h=e.maxTextureSize,d={[Xn]:Be,[Be]:Xn,[_e]:_e},u=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new k},radius:{value:4}},vertexShader:X0,fragmentShader:Y0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new we;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new D(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ec;let m=this.type;this.render=function(E,T,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const b=r.getRenderTarget(),M=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),H=r.state;H.setBlending(Pn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=m!==Tn&&this.type===Tn,K=m===Tn&&this.type!==Tn;for(let Q=0,j=E.length;Q<j;Q++){const rt=E[Q],q=rt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const pt=q.getFrameExtents();if(i.multiply(pt),s.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/pt.x),i.x=s.x*pt.x,q.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/pt.y),i.y=s.y*pt.y,q.mapSize.y=s.y)),q.map===null||z===!0||K===!0){const mt=this.type!==Tn?{minFilter:fn,magFilter:fn}:{};q.map!==null&&q.map.dispose(),q.map=new pn(i.x,i.y,mt),q.map.texture.name=rt.name+".shadowMap",q.camera.updateProjectionMatrix()}r.setRenderTarget(q.map),r.clear();const vt=q.getViewportCount();for(let mt=0;mt<vt;mt++){const zt=q.getViewport(mt);a.set(s.x*zt.x,s.y*zt.y,s.x*zt.z,s.y*zt.w),H.viewport(a),q.updateMatrices(rt,mt),n=q.getFrustum(),_(T,L,q.camera,rt,this.type)}q.isPointLightShadow!==!0&&this.type===Tn&&y(q,L),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(b,M,F)};function y(E,T){const L=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pn(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(T,null,L,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(T,null,L,f,v,null)}function x(E,T,L,b){let M=null;const F=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)M=F;else if(M=L.isPointLight===!0?l:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const H=M.uuid,z=T.uuid;let K=c[H];K===void 0&&(K={},c[H]=K);let Q=K[z];Q===void 0&&(Q=M.clone(),K[z]=Q,T.addEventListener("dispose",I)),M=Q}if(M.visible=T.visible,M.wireframe=T.wireframe,b===Tn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:d[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=r.properties.get(M);H.light=L}return M}function _(E,T,L,b,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Tn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const z=t.update(E),K=E.material;if(Array.isArray(K)){const Q=z.groups;for(let j=0,rt=Q.length;j<rt;j++){const q=Q[j],pt=K[q.materialIndex];if(pt&&pt.visible){const vt=x(E,pt,b,M);E.onBeforeShadow(r,E,T,L,z,vt,q),r.renderBufferDirect(L,null,z,vt,E,q),E.onAfterShadow(r,E,T,L,z,vt,q)}}}else if(K.visible){const Q=x(E,K,b,M);E.onBeforeShadow(r,E,T,L,z,Q,null),r.renderBufferDirect(L,null,z,Q,E,null),E.onAfterShadow(r,E,T,L,z,Q,null)}}const H=E.children;for(let z=0,K=H.length;z<K;z++)_(H[z],T,L,b,M)}function I(E){E.target.removeEventListener("dispose",I);for(const L in c){const b=c[L],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const $0={[ua]:fa,[pa]:va,[ma]:_a,[zi]:ga,[fa]:ua,[va]:pa,[_a]:ma,[ga]:zi};function K0(r,t){function e(){let U=!1;const Mt=new de;let J=null;const at=new de(0,0,0,0);return{setMask:function(Et){J!==Et&&!U&&(r.colorMask(Et,Et,Et,Et),J=Et)},setLocked:function(Et){U=Et},setClear:function(Et,wt,qt,Me,Ue){Ue===!0&&(Et*=Me,wt*=Me,qt*=Me),Mt.set(Et,wt,qt,Me),at.equals(Mt)===!1&&(r.clearColor(Et,wt,qt,Me),at.copy(Mt))},reset:function(){U=!1,J=null,at.set(-1,0,0,0)}}}function n(){let U=!1,Mt=!1,J=null,at=null,Et=null;return{setReversed:function(wt){if(Mt!==wt){const qt=t.get("EXT_clip_control");Mt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const Me=Et;Et=null,this.setClear(Me)}Mt=wt},getReversed:function(){return Mt},setTest:function(wt){wt?ot(r.DEPTH_TEST):Y(r.DEPTH_TEST)},setMask:function(wt){J!==wt&&!U&&(r.depthMask(wt),J=wt)},setFunc:function(wt){if(Mt&&(wt=$0[wt]),at!==wt){switch(wt){case ua:r.depthFunc(r.NEVER);break;case fa:r.depthFunc(r.ALWAYS);break;case pa:r.depthFunc(r.LESS);break;case zi:r.depthFunc(r.LEQUAL);break;case ma:r.depthFunc(r.EQUAL);break;case ga:r.depthFunc(r.GEQUAL);break;case va:r.depthFunc(r.GREATER);break;case _a:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}at=wt}},setLocked:function(wt){U=wt},setClear:function(wt){Et!==wt&&(Mt&&(wt=1-wt),r.clearDepth(wt),Et=wt)},reset:function(){U=!1,J=null,at=null,Et=null,Mt=!1}}}function i(){let U=!1,Mt=null,J=null,at=null,Et=null,wt=null,qt=null,Me=null,Ue=null;return{setTest:function(le){U||(le?ot(r.STENCIL_TEST):Y(r.STENCIL_TEST))},setMask:function(le){Mt!==le&&!U&&(r.stencilMask(le),Mt=le)},setFunc:function(le,rn,yn){(J!==le||at!==rn||Et!==yn)&&(r.stencilFunc(le,rn,yn),J=le,at=rn,Et=yn)},setOp:function(le,rn,yn){(wt!==le||qt!==rn||Me!==yn)&&(r.stencilOp(le,rn,yn),wt=le,qt=rn,Me=yn)},setLocked:function(le){U=le},setClear:function(le){Ue!==le&&(r.clearStencil(le),Ue=le)},reset:function(){U=!1,Mt=null,J=null,at=null,Et=null,wt=null,qt=null,Me=null,Ue=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],p=null,v=!1,g=null,m=null,y=null,x=null,_=null,I=null,E=null,T=new Dt(0,0,0),L=0,b=!1,M=null,F=null,H=null,z=null,K=null;const Q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,rt=0;const q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=rt>=1):q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=rt>=2);let pt=null,vt={};const mt=r.getParameter(r.SCISSOR_BOX),zt=r.getParameter(r.VIEWPORT),Jt=new de().fromArray(mt),et=new de().fromArray(zt);function X(U,Mt,J,at){const Et=new Uint8Array(4),wt=r.createTexture();r.bindTexture(U,wt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qt=0;qt<J;qt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(Mt,0,r.RGBA,1,1,at,0,r.RGBA,r.UNSIGNED_BYTE,Et):r.texImage2D(Mt+qt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Et);return wt}const ht={};ht[r.TEXTURE_2D]=X(r.TEXTURE_2D,r.TEXTURE_2D,1),ht[r.TEXTURE_CUBE_MAP]=X(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[r.TEXTURE_2D_ARRAY]=X(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ht[r.TEXTURE_3D]=X(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(r.DEPTH_TEST),a.setFunc(zi),it(!1),gt(Uo),ot(r.CULL_FACE),A(Pn);function ot(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function Y(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function nt(U,Mt){return d[U]!==Mt?(r.bindFramebuffer(U,Mt),d[U]=Mt,U===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Mt),U===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Mt),!0):!1}function dt(U,Mt){let J=f,at=!1;if(U){J=u.get(Mt),J===void 0&&(J=[],u.set(Mt,J));const Et=U.textures;if(J.length!==Et.length||J[0]!==r.COLOR_ATTACHMENT0){for(let wt=0,qt=Et.length;wt<qt;wt++)J[wt]=r.COLOR_ATTACHMENT0+wt;J.length=Et.length,at=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,at=!0);at&&r.drawBuffers(J)}function Tt(U){return p!==U?(r.useProgram(U),p=U,!0):!1}const $={[ri]:r.FUNC_ADD,[Sh]:r.FUNC_SUBTRACT,[bh]:r.FUNC_REVERSE_SUBTRACT};$[wh]=r.MIN,$[Eh]=r.MAX;const V={[Th]:r.ZERO,[Ah]:r.ONE,[Ch]:r.SRC_COLOR,[ha]:r.SRC_ALPHA,[Fh]:r.SRC_ALPHA_SATURATE,[Ih]:r.DST_COLOR,[Ph]:r.DST_ALPHA,[Rh]:r.ONE_MINUS_SRC_COLOR,[da]:r.ONE_MINUS_SRC_ALPHA,[Dh]:r.ONE_MINUS_DST_COLOR,[Lh]:r.ONE_MINUS_DST_ALPHA,[Uh]:r.CONSTANT_COLOR,[Nh]:r.ONE_MINUS_CONSTANT_COLOR,[Oh]:r.CONSTANT_ALPHA,[Bh]:r.ONE_MINUS_CONSTANT_ALPHA};function A(U,Mt,J,at,Et,wt,qt,Me,Ue,le){if(U===Pn){v===!0&&(Y(r.BLEND),v=!1);return}if(v===!1&&(ot(r.BLEND),v=!0),U!==Mh){if(U!==g||le!==b){if((m!==ri||_!==ri)&&(r.blendEquation(r.FUNC_ADD),m=ri,_=ri),le)switch(U){case Oi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Fn:r.blendFunc(r.ONE,r.ONE);break;case No:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Oo:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Oi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Fn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case No:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Oo:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,x=null,I=null,E=null,T.set(0,0,0),L=0,g=U,b=le}return}Et=Et||Mt,wt=wt||J,qt=qt||at,(Mt!==m||Et!==_)&&(r.blendEquationSeparate($[Mt],$[Et]),m=Mt,_=Et),(J!==y||at!==x||wt!==I||qt!==E)&&(r.blendFuncSeparate(V[J],V[at],V[wt],V[qt]),y=J,x=at,I=wt,E=qt),(Me.equals(T)===!1||Ue!==L)&&(r.blendColor(Me.r,Me.g,Me.b,Ue),T.copy(Me),L=Ue),g=U,b=!1}function yt(U,Mt){U.side===_e?Y(r.CULL_FACE):ot(r.CULL_FACE);let J=U.side===Be;Mt&&(J=!J),it(J),U.blending===Oi&&U.transparent===!1?A(Pn):A(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const at=U.stencilWrite;o.setTest(at),at&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Pt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ot(r.SAMPLE_ALPHA_TO_COVERAGE):Y(r.SAMPLE_ALPHA_TO_COVERAGE)}function it(U){M!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),M=U)}function gt(U){U!==_h?(ot(r.CULL_FACE),U!==F&&(U===Uo?r.cullFace(r.BACK):U===xh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Y(r.CULL_FACE),F=U}function lt(U){U!==H&&(j&&r.lineWidth(U),H=U)}function Pt(U,Mt,J){U?(ot(r.POLYGON_OFFSET_FILL),(z!==Mt||K!==J)&&(r.polygonOffset(Mt,J),z=Mt,K=J)):Y(r.POLYGON_OFFSET_FILL)}function ft(U){U?ot(r.SCISSOR_TEST):Y(r.SCISSOR_TEST)}function C(U){U===void 0&&(U=r.TEXTURE0+Q-1),pt!==U&&(r.activeTexture(U),pt=U)}function S(U,Mt,J){J===void 0&&(pt===null?J=r.TEXTURE0+Q-1:J=pt);let at=vt[J];at===void 0&&(at={type:void 0,texture:void 0},vt[J]=at),(at.type!==U||at.texture!==Mt)&&(pt!==J&&(r.activeTexture(J),pt=J),r.bindTexture(U,Mt||ht[U]),at.type=U,at.texture=Mt)}function B(){const U=vt[pt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function tt(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Vt(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){Jt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),Jt.copy(U))}function Lt(U){et.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),et.copy(U))}function ee(U,Mt){let J=c.get(Mt);J===void 0&&(J=new WeakMap,c.set(Mt,J));let at=J.get(U);at===void 0&&(at=r.getUniformBlockIndex(Mt,U.name),J.set(U,at))}function jt(U,Mt){const at=c.get(Mt).get(U);l.get(Mt)!==at&&(r.uniformBlockBinding(Mt,at,U.__bindingPointIndex),l.set(Mt,at))}function pe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},pt=null,vt={},d={},u=new WeakMap,f=[],p=null,v=!1,g=null,m=null,y=null,x=null,_=null,I=null,E=null,T=new Dt(0,0,0),L=0,b=!1,M=null,F=null,H=null,z=null,K=null,Jt.set(0,0,r.canvas.width,r.canvas.height),et.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ot,disable:Y,bindFramebuffer:nt,drawBuffers:dt,useProgram:Tt,setBlending:A,setMaterial:yt,setFlipSided:it,setCullFace:gt,setLineWidth:lt,setPolygonOffset:Pt,setScissorTest:ft,activeTexture:C,bindTexture:S,unbindTexture:B,compressedTexImage2D:tt,compressedTexImage3D:st,texImage2D:Ct,texImage3D:Ut,updateUBOMapping:ee,uniformBlockBinding:jt,texStorage2D:Vt,texStorage3D:ct,texSubImage2D:Z,texSubImage3D:At,compressedTexSubImage2D:_t,compressedTexSubImage3D:bt,scissor:Ht,viewport:Lt,reset:pe}}function j0(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new k,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return f?new OffscreenCanvas(C,S):gs("canvas")}function v(C,S,B){let tt=1;const st=ft(C);if((st.width>B||st.height>B)&&(tt=B/Math.max(st.width,st.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(tt*st.width),At=Math.floor(tt*st.height);d===void 0&&(d=p(Z,At));const _t=S?p(Z,At):d;return _t.width=Z,_t.height=At,_t.getContext("2d").drawImage(C,0,0,Z,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Z+"x"+At+")."),_t}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){r.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(C,S,B,tt,st=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=S;if(S===r.RED&&(B===r.FLOAT&&(Z=r.R32F),B===r.HALF_FLOAT&&(Z=r.R16F),B===r.UNSIGNED_BYTE&&(Z=r.R8)),S===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.R8UI),B===r.UNSIGNED_SHORT&&(Z=r.R16UI),B===r.UNSIGNED_INT&&(Z=r.R32UI),B===r.BYTE&&(Z=r.R8I),B===r.SHORT&&(Z=r.R16I),B===r.INT&&(Z=r.R32I)),S===r.RG&&(B===r.FLOAT&&(Z=r.RG32F),B===r.HALF_FLOAT&&(Z=r.RG16F),B===r.UNSIGNED_BYTE&&(Z=r.RG8)),S===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RG8UI),B===r.UNSIGNED_SHORT&&(Z=r.RG16UI),B===r.UNSIGNED_INT&&(Z=r.RG32UI),B===r.BYTE&&(Z=r.RG8I),B===r.SHORT&&(Z=r.RG16I),B===r.INT&&(Z=r.RG32I)),S===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),B===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),B===r.UNSIGNED_INT&&(Z=r.RGB32UI),B===r.BYTE&&(Z=r.RGB8I),B===r.SHORT&&(Z=r.RGB16I),B===r.INT&&(Z=r.RGB32I)),S===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),B===r.UNSIGNED_INT&&(Z=r.RGBA32UI),B===r.BYTE&&(Z=r.RGBA8I),B===r.SHORT&&(Z=r.RGBA16I),B===r.INT&&(Z=r.RGBA32I)),S===r.RGB&&B===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),S===r.RGBA){const At=st?hr:ie.getTransfer(tt);B===r.FLOAT&&(Z=r.RGBA32F),B===r.HALF_FLOAT&&(Z=r.RGBA16F),B===r.UNSIGNED_BYTE&&(Z=At===ce?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(C,S){let B;return C?S===null||S===ui||S===Gi?B=r.DEPTH24_STENCIL8:S===Cn?B=r.DEPTH32F_STENCIL8:S===ms&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ui||S===Gi?B=r.DEPTH_COMPONENT24:S===Cn?B=r.DEPTH_COMPONENT32F:S===ms&&(B=r.DEPTH_COMPONENT16),B}function I(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==We?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){const S=C.target;S.removeEventListener("dispose",E),L(S),S.isVideoTexture&&h.delete(S)}function T(C){const S=C.target;S.removeEventListener("dispose",T),M(S)}function L(C){const S=n.get(C);if(S.__webglInit===void 0)return;const B=C.source,tt=u.get(B);if(tt){const st=tt[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(C),Object.keys(tt).length===0&&u.delete(B)}n.remove(C)}function b(C){const S=n.get(C);r.deleteTexture(S.__webglTexture);const B=C.source,tt=u.get(B);delete tt[S.__cacheKey],a.memory.textures--}function M(C){const S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let st=0;st<S.__webglFramebuffer[tt].length;st++)r.deleteFramebuffer(S.__webglFramebuffer[tt][st]);else r.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)r.deleteFramebuffer(S.__webglFramebuffer[tt]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const B=C.textures;for(let tt=0,st=B.length;tt<st;tt++){const Z=n.get(B[tt]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[tt])}n.remove(C)}let F=0;function H(){F=0}function z(){const C=F;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),F+=1,C}function K(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Q(C,S){const B=n.get(C);if(C.isVideoTexture&&lt(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){const tt=C.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(B,C,S);return}}e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+S)}function j(C,S){const B=n.get(C);if(C.version>0&&B.__version!==C.version){et(B,C,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+S)}function rt(C,S){const B=n.get(C);if(C.version>0&&B.__version!==C.version){et(B,C,S);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+S)}function q(C,S){const B=n.get(C);if(C.version>0&&B.__version!==C.version){X(B,C,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+S)}const pt={[di]:r.REPEAT,[oi]:r.CLAMP_TO_EDGE,[Ma]:r.MIRRORED_REPEAT},vt={[fn]:r.NEAREST,[Hh]:r.NEAREST_MIPMAP_NEAREST,[As]:r.NEAREST_MIPMAP_LINEAR,[We]:r.LINEAR,[Tr]:r.LINEAR_MIPMAP_NEAREST,[li]:r.LINEAR_MIPMAP_LINEAR},mt={[Xh]:r.NEVER,[Zh]:r.ALWAYS,[Yh]:r.LESS,[Mc]:r.LEQUAL,[qh]:r.EQUAL,[jh]:r.GEQUAL,[$h]:r.GREATER,[Kh]:r.NOTEQUAL};function zt(C,S){if(S.type===Cn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===We||S.magFilter===Tr||S.magFilter===As||S.magFilter===li||S.minFilter===We||S.minFilter===Tr||S.minFilter===As||S.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,pt[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,pt[S.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,pt[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,vt[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,vt[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===fn||S.minFilter!==As&&S.minFilter!==li||S.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Jt(C,S){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));const tt=S.source;let st=u.get(tt);st===void 0&&(st={},u.set(tt,st));const Z=K(S);if(Z!==C.__cacheKey){st[Z]===void 0&&(st[Z]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),st[Z].usedTimes++;const At=st[C.__cacheKey];At!==void 0&&(st[C.__cacheKey].usedTimes--,At.usedTimes===0&&b(S)),C.__cacheKey=Z,C.__webglTexture=st[Z].texture}return B}function et(C,S,B){let tt=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=r.TEXTURE_3D);const st=Jt(C,S),Z=S.source;e.bindTexture(tt,C.__webglTexture,r.TEXTURE0+B);const At=n.get(Z);if(Z.version!==At.__version||st===!0){e.activeTexture(r.TEXTURE0+B);const _t=ie.getPrimaries(ie.workingColorSpace),bt=S.colorSpace===An?null:ie.getPrimaries(S.colorSpace),Vt=S.colorSpace===An||_t===bt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let ct=v(S.image,!1,i.maxTextureSize);ct=Pt(S,ct);const Ct=s.convert(S.format,S.colorSpace),Ut=s.convert(S.type);let Ht=x(S.internalFormat,Ct,Ut,S.colorSpace,S.isVideoTexture);zt(tt,S);let Lt;const ee=S.mipmaps,jt=S.isVideoTexture!==!0,pe=At.__version===void 0||st===!0,U=Z.dataReady,Mt=I(S,ct);if(S.isDepthTexture)Ht=_(S.format===Vi,S.type),pe&&(jt?e.texStorage2D(r.TEXTURE_2D,1,Ht,ct.width,ct.height):e.texImage2D(r.TEXTURE_2D,0,Ht,ct.width,ct.height,0,Ct,Ut,null));else if(S.isDataTexture)if(ee.length>0){jt&&pe&&e.texStorage2D(r.TEXTURE_2D,Mt,Ht,ee[0].width,ee[0].height);for(let J=0,at=ee.length;J<at;J++)Lt=ee[J],jt?U&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,Lt.width,Lt.height,Ct,Ut,Lt.data):e.texImage2D(r.TEXTURE_2D,J,Ht,Lt.width,Lt.height,0,Ct,Ut,Lt.data);S.generateMipmaps=!1}else jt?(pe&&e.texStorage2D(r.TEXTURE_2D,Mt,Ht,ct.width,ct.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ct.width,ct.height,Ct,Ut,ct.data)):e.texImage2D(r.TEXTURE_2D,0,Ht,ct.width,ct.height,0,Ct,Ut,ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){jt&&pe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Mt,Ht,ee[0].width,ee[0].height,ct.depth);for(let J=0,at=ee.length;J<at;J++)if(Lt=ee[J],S.format!==dn)if(Ct!==null)if(jt){if(U)if(S.layerUpdates.size>0){const Et=xl(Lt.width,Lt.height,S.format,S.type);for(const wt of S.layerUpdates){const qt=Lt.data.subarray(wt*Et/Lt.data.BYTES_PER_ELEMENT,(wt+1)*Et/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,wt,Lt.width,Lt.height,1,Ct,qt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Lt.width,Lt.height,ct.depth,Ct,Lt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,J,Ht,Lt.width,Lt.height,ct.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Lt.width,Lt.height,ct.depth,Ct,Ut,Lt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,J,Ht,Lt.width,Lt.height,ct.depth,0,Ct,Ut,Lt.data)}else{jt&&pe&&e.texStorage2D(r.TEXTURE_2D,Mt,Ht,ee[0].width,ee[0].height);for(let J=0,at=ee.length;J<at;J++)Lt=ee[J],S.format!==dn?Ct!==null?jt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,J,0,0,Lt.width,Lt.height,Ct,Lt.data):e.compressedTexImage2D(r.TEXTURE_2D,J,Ht,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?U&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,Lt.width,Lt.height,Ct,Ut,Lt.data):e.texImage2D(r.TEXTURE_2D,J,Ht,Lt.width,Lt.height,0,Ct,Ut,Lt.data)}else if(S.isDataArrayTexture)if(jt){if(pe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Mt,Ht,ct.width,ct.height,ct.depth),U)if(S.layerUpdates.size>0){const J=xl(ct.width,ct.height,S.format,S.type);for(const at of S.layerUpdates){const Et=ct.data.subarray(at*J/ct.data.BYTES_PER_ELEMENT,(at+1)*J/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,at,ct.width,ct.height,1,Ct,Ut,Et)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Ut,ct.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ht,ct.width,ct.height,ct.depth,0,Ct,Ut,ct.data);else if(S.isData3DTexture)jt?(pe&&e.texStorage3D(r.TEXTURE_3D,Mt,Ht,ct.width,ct.height,ct.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Ct,Ut,ct.data)):e.texImage3D(r.TEXTURE_3D,0,Ht,ct.width,ct.height,ct.depth,0,Ct,Ut,ct.data);else if(S.isFramebufferTexture){if(pe)if(jt)e.texStorage2D(r.TEXTURE_2D,Mt,Ht,ct.width,ct.height);else{let J=ct.width,at=ct.height;for(let Et=0;Et<Mt;Et++)e.texImage2D(r.TEXTURE_2D,Et,Ht,J,at,0,Ct,Ut,null),J>>=1,at>>=1}}else if(ee.length>0){if(jt&&pe){const J=ft(ee[0]);e.texStorage2D(r.TEXTURE_2D,Mt,Ht,J.width,J.height)}for(let J=0,at=ee.length;J<at;J++)Lt=ee[J],jt?U&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,Ct,Ut,Lt):e.texImage2D(r.TEXTURE_2D,J,Ht,Ct,Ut,Lt);S.generateMipmaps=!1}else if(jt){if(pe){const J=ft(ct);e.texStorage2D(r.TEXTURE_2D,Mt,Ht,J.width,J.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Ct,Ut,ct)}else e.texImage2D(r.TEXTURE_2D,0,Ht,Ct,Ut,ct);g(S)&&m(tt),At.__version=Z.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function X(C,S,B){if(S.image.length!==6)return;const tt=Jt(C,S),st=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+B);const Z=n.get(st);if(st.version!==Z.__version||tt===!0){e.activeTexture(r.TEXTURE0+B);const At=ie.getPrimaries(ie.workingColorSpace),_t=S.colorSpace===An?null:ie.getPrimaries(S.colorSpace),bt=S.colorSpace===An||At===_t?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Vt=S.isCompressedTexture||S.image[0].isCompressedTexture,ct=S.image[0]&&S.image[0].isDataTexture,Ct=[];for(let at=0;at<6;at++)!Vt&&!ct?Ct[at]=v(S.image[at],!0,i.maxCubemapSize):Ct[at]=ct?S.image[at].image:S.image[at],Ct[at]=Pt(S,Ct[at]);const Ut=Ct[0],Ht=s.convert(S.format,S.colorSpace),Lt=s.convert(S.type),ee=x(S.internalFormat,Ht,Lt,S.colorSpace),jt=S.isVideoTexture!==!0,pe=Z.__version===void 0||tt===!0,U=st.dataReady;let Mt=I(S,Ut);zt(r.TEXTURE_CUBE_MAP,S);let J;if(Vt){jt&&pe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,ee,Ut.width,Ut.height);for(let at=0;at<6;at++){J=Ct[at].mipmaps;for(let Et=0;Et<J.length;Et++){const wt=J[Et];S.format!==dn?Ht!==null?jt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,0,0,wt.width,wt.height,Ht,wt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,ee,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,0,0,wt.width,wt.height,Ht,Lt,wt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et,ee,wt.width,wt.height,0,Ht,Lt,wt.data)}}}else{if(J=S.mipmaps,jt&&pe){J.length>0&&Mt++;const at=ft(Ct[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Mt,ee,at.width,at.height)}for(let at=0;at<6;at++)if(ct){jt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Ct[at].width,Ct[at].height,Ht,Lt,Ct[at].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ee,Ct[at].width,Ct[at].height,0,Ht,Lt,Ct[at].data);for(let Et=0;Et<J.length;Et++){const qt=J[Et].image[at].image;jt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,0,0,qt.width,qt.height,Ht,Lt,qt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,ee,qt.width,qt.height,0,Ht,Lt,qt.data)}}else{jt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Ht,Lt,Ct[at]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ee,Ht,Lt,Ct[at]);for(let Et=0;Et<J.length;Et++){const wt=J[Et];jt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,0,0,Ht,Lt,wt.image[at]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et+1,ee,Ht,Lt,wt.image[at])}}}g(S)&&m(r.TEXTURE_CUBE_MAP),Z.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ht(C,S,B,tt,st,Z){const At=s.convert(B.format,B.colorSpace),_t=s.convert(B.type),bt=x(B.internalFormat,At,_t,B.colorSpace),Vt=n.get(S),ct=n.get(B);if(ct.__renderTarget=S,!Vt.__hasExternalTextures){const Ct=Math.max(1,S.width>>Z),Ut=Math.max(1,S.height>>Z);st===r.TEXTURE_3D||st===r.TEXTURE_2D_ARRAY?e.texImage3D(st,Z,bt,Ct,Ut,S.depth,0,At,_t,null):e.texImage2D(st,Z,bt,Ct,Ut,0,At,_t,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),gt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,st,ct.__webglTexture,0,it(S)):(st===r.TEXTURE_2D||st>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,tt,st,ct.__webglTexture,Z),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ot(C,S,B){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){const tt=S.depthTexture,st=tt&&tt.isDepthTexture?tt.type:null,Z=_(S.stencilBuffer,st),At=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=it(S);gt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_t,Z,S.width,S.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,_t,Z,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Z,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,At,r.RENDERBUFFER,C)}else{const tt=S.textures;for(let st=0;st<tt.length;st++){const Z=tt[st],At=s.convert(Z.format,Z.colorSpace),_t=s.convert(Z.type),bt=x(Z.internalFormat,At,_t,Z.colorSpace),Vt=it(S);B&&gt(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Vt,bt,S.width,S.height):gt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Vt,bt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,bt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Y(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(S.depthTexture);tt.__renderTarget=S,(!tt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Q(S.depthTexture,0);const st=tt.__webglTexture,Z=it(S);if(S.depthTexture.format===Bi)gt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,st,0);else if(S.depthTexture.format===Vi)gt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function nt(C){const S=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const tt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){const st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",st)};tt.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=tt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Y(S.__webglFramebuffer,C)}else if(B){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=r.createRenderbuffer(),ot(S.__webglDepthbuffer[tt],C,!1);else{const st=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[tt];r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ot(S.__webglDepthbuffer,C,!1);else{const tt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,st),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,st)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(C,S,B){const tt=n.get(C);S!==void 0&&ht(tt.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&nt(C)}function Tt(C){const S=C.texture,B=n.get(C),tt=n.get(S);C.addEventListener("dispose",T);const st=C.textures,Z=C.isWebGLCubeRenderTarget===!0,At=st.length>1;if(At||(tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture()),tt.__version=S.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[_t]=[];for(let bt=0;bt<S.mipmaps.length;bt++)B.__webglFramebuffer[_t][bt]=r.createFramebuffer()}else B.__webglFramebuffer[_t]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let _t=0;_t<S.mipmaps.length;_t++)B.__webglFramebuffer[_t]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(At)for(let _t=0,bt=st.length;_t<bt;_t++){const Vt=n.get(st[_t]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&gt(C)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let _t=0;_t<st.length;_t++){const bt=st[_t];B.__webglColorRenderbuffer[_t]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[_t]);const Vt=s.convert(bt.format,bt.colorSpace),ct=s.convert(bt.type),Ct=x(bt.internalFormat,Vt,ct,bt.colorSpace,C.isXRRenderTarget===!0),Ut=it(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut,Ct,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,B.__webglColorRenderbuffer[_t])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),ot(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Z){e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),zt(r.TEXTURE_CUBE_MAP,S);for(let _t=0;_t<6;_t++)if(S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)ht(B.__webglFramebuffer[_t][bt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,bt);else ht(B.__webglFramebuffer[_t],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(S)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let _t=0,bt=st.length;_t<bt;_t++){const Vt=st[_t],ct=n.get(Vt);e.bindTexture(r.TEXTURE_2D,ct.__webglTexture),zt(r.TEXTURE_2D,Vt),ht(B.__webglFramebuffer,C,Vt,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,0),g(Vt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let _t=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_t=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(_t,tt.__webglTexture),zt(_t,S),S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)ht(B.__webglFramebuffer[bt],C,S,r.COLOR_ATTACHMENT0,_t,bt);else ht(B.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,_t,0);g(S)&&m(_t),e.unbindTexture()}C.depthBuffer&&nt(C)}function $(C){const S=C.textures;for(let B=0,tt=S.length;B<tt;B++){const st=S[B];if(g(st)){const Z=y(C),At=n.get(st).__webglTexture;e.bindTexture(Z,At),m(Z),e.unbindTexture()}}}const V=[],A=[];function yt(C){if(C.samples>0){if(gt(C)===!1){const S=C.textures,B=C.width,tt=C.height;let st=r.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,At=n.get(C),_t=S.length>1;if(_t)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=r.STENCIL_BUFFER_BIT)),_t){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);const Vt=n.get(S[bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Vt,0)}r.blitFramebuffer(0,0,B,tt,0,0,B,tt,st,r.NEAREST),l===!0&&(V.length=0,A.length=0,V.push(r.COLOR_ATTACHMENT0+bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(V.push(Z),A.push(Z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,A)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,V))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),_t)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(r.FRAMEBUFFER,At.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);const Vt=n.get(S[bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,At.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,Vt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function it(C){return Math.min(i.maxSamples,C.samples)}function gt(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function lt(C){const S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Pt(C,S){const B=C.colorSpace,tt=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Wi&&B!==An&&(ie.getTransfer(B)===ce?(tt!==dn||st!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=Q,this.setTexture2DArray=j,this.setTexture3D=rt,this.setTextureCube=q,this.rebindTextures=dt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=gt}function Z0(r,t){function e(n,i=An){let s;const a=ie.getTransfer(i);if(n===Un)return r.UNSIGNED_BYTE;if(n===ro)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ao)return r.UNSIGNED_SHORT_5_5_5_1;if(n===uc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===hc)return r.BYTE;if(n===dc)return r.SHORT;if(n===ms)return r.UNSIGNED_SHORT;if(n===so)return r.INT;if(n===ui)return r.UNSIGNED_INT;if(n===Cn)return r.FLOAT;if(n===Ln)return r.HALF_FLOAT;if(n===fc)return r.ALPHA;if(n===pc)return r.RGB;if(n===dn)return r.RGBA;if(n===mc)return r.LUMINANCE;if(n===gc)return r.LUMINANCE_ALPHA;if(n===Bi)return r.DEPTH_COMPONENT;if(n===Vi)return r.DEPTH_STENCIL;if(n===vc)return r.RED;if(n===oo)return r.RED_INTEGER;if(n===_c)return r.RG;if(n===lo)return r.RG_INTEGER;if(n===co)return r.RGBA_INTEGER;if(n===sr||n===rr||n===ar||n===or)if(a===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sa||n===ba||n===wa||n===Ea)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Sa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===Aa||n===Ca)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ta||n===Aa)return a===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ca)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ra||n===Pa||n===La||n===Ia||n===Da||n===Fa||n===Ua||n===Na||n===Oa||n===Ba||n===ka||n===za||n===Ha||n===Ga)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ra)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Na)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===za)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ga)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lr||n===Va||n===Wa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===lr)return a===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Va)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===Xa||n===Ya||n===qa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===lr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const J0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q0=`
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

}`;class tg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Fe,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:J0,fragmentShader:Q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new D(new ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eg extends qi{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const v=new tg,g=e.getContextAttributes();let m=null,y=null;const x=[],_=[],I=new k;let E=null;const T=new Ve;T.viewport=new de;const L=new Ve;L.viewport=new de;const b=[T,L],M=new xu;let F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let X=x[et];return X===void 0&&(X=new $r,x[et]=X),X.getTargetRaySpace()},this.getControllerGrip=function(et){let X=x[et];return X===void 0&&(X=new $r,x[et]=X),X.getGripSpace()},this.getHand=function(et){let X=x[et];return X===void 0&&(X=new $r,x[et]=X),X.getHandSpace()};function z(et){const X=_.indexOf(et.inputSource);if(X===-1)return;const ht=x[X];ht!==void 0&&(ht.update(et.inputSource,et.frame,c||a),ht.dispatchEvent({type:et.type,data:et.inputSource}))}function K(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",Q);for(let et=0;et<x.length;et++){const X=_[et];X!==null&&(_[et]=null,x[et].disconnect(X))}F=null,H=null,v.reset(),t.setRenderTarget(m),f=null,u=null,d=null,i=null,y=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",K),i.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,ot=null,Y=null;g.depth&&(Y=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?Vi:Bi,ot=g.stencil?Gi:ui);const nt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(nt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new pn(u.textureWidth,u.textureHeight,{format:dn,type:Un,depthTexture:new Ic(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,ht),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pn(f.framebufferWidth,f.framebufferHeight,{format:dn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(et){for(let X=0;X<et.removed.length;X++){const ht=et.removed[X],ot=_.indexOf(ht);ot>=0&&(_[ot]=null,x[ot].disconnect(ht))}for(let X=0;X<et.added.length;X++){const ht=et.added[X];let ot=_.indexOf(ht);if(ot===-1){for(let nt=0;nt<x.length;nt++)if(nt>=_.length){_.push(ht),ot=nt;break}else if(_[nt]===null){_[nt]=ht,ot=nt;break}if(ot===-1)break}const Y=x[ot];Y&&Y.connect(ht)}}const j=new R,rt=new R;function q(et,X,ht){j.setFromMatrixPosition(X.matrixWorld),rt.setFromMatrixPosition(ht.matrixWorld);const ot=j.distanceTo(rt),Y=X.projectionMatrix.elements,nt=ht.projectionMatrix.elements,dt=Y[14]/(Y[10]-1),Tt=Y[14]/(Y[10]+1),$=(Y[9]+1)/Y[5],V=(Y[9]-1)/Y[5],A=(Y[8]-1)/Y[0],yt=(nt[8]+1)/nt[0],it=dt*A,gt=dt*yt,lt=ot/(-A+yt),Pt=lt*-A;if(X.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Pt),et.translateZ(lt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Y[10]===-1)et.projectionMatrix.copy(X.projectionMatrix),et.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const ft=dt+lt,C=Tt+lt,S=it-Pt,B=gt+(ot-Pt),tt=$*Tt/C*ft,st=V*Tt/C*ft;et.projectionMatrix.makePerspective(S,B,tt,st,ft,C),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function pt(et,X){X===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(X.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let X=et.near,ht=et.far;v.texture!==null&&(v.depthNear>0&&(X=v.depthNear),v.depthFar>0&&(ht=v.depthFar)),M.near=L.near=T.near=X,M.far=L.far=T.far=ht,(F!==M.near||H!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),F=M.near,H=M.far),T.layers.mask=et.layers.mask|2,L.layers.mask=et.layers.mask|4,M.layers.mask=T.layers.mask|L.layers.mask;const ot=et.parent,Y=M.cameras;pt(M,ot);for(let nt=0;nt<Y.length;nt++)pt(Y[nt],ot);Y.length===2?q(M,T,L):M.projectionMatrix.copy(T.projectionMatrix),vt(et,M,ot)};function vt(et,X,ht){ht===null?et.matrix.copy(X.matrixWorld):(et.matrix.copy(ht.matrixWorld),et.matrix.invert(),et.matrix.multiply(X.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(X.projectionMatrix),et.projectionMatrixInverse.copy(X.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ur*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(et){l=et,u!==null&&(u.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let mt=null;function zt(et,X){if(h=X.getViewerPose(c||a),p=X,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ot=!1;ht.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let dt=0;dt<ht.length;dt++){const Tt=ht[dt];let $=null;if(f!==null)$=f.getViewport(Tt);else{const A=d.getViewSubImage(u,Tt);$=A.viewport,dt===0&&(t.setRenderTargetTextures(y,A.colorTexture,u.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(y))}let V=b[dt];V===void 0&&(V=new Ve,V.layers.enable(dt),V.viewport=new de,b[dt]=V),V.matrix.fromArray(Tt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Tt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set($.x,$.y,$.width,$.height),dt===0&&(M.matrix.copy(V.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(V)}const Y=i.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const dt=d.getDepthInformation(ht[0]);dt&&dt.isValid&&dt.texture&&v.init(t,dt,i.renderState)}}for(let ht=0;ht<x.length;ht++){const ot=_[ht],Y=x[ht];ot!==null&&Y!==void 0&&Y.update(ot,X,c||a)}mt&&mt(et,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),p=null}const Jt=new Wc;Jt.setAnimationLoop(zt),this.setAnimationLoop=function(et){mt=et},this.dispose=function(){}}}const ti=new vn,ng=new fe;function ig(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ac(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),v(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Be&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Be&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,ti.copy(_),ti.x*=-1,ti.y*=-1,ti.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),g.envMapRotation.value.setFromMatrix4(ng.makeRotationFromEuler(ti)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Be&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function sg(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function c(y,x){let _=i[y.id];_===void 0&&(p(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",g));const I=x.program;n.updateUBOMapping(y,I);const E=t.render.frame;s[y.id]!==E&&(u(y),s[y.id]=E)}function h(y){const x=d();y.__bindingPointIndex=x;const _=r.createBuffer(),I=y.__size,E=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,I,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,_),_}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=i[y.id],_=y.uniforms,I=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let E=0,T=_.length;E<T;E++){const L=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,M=L.length;b<M;b++){const F=L[b];if(f(F,E,b,I)===!0){const H=F.__offset,z=Array.isArray(F.value)?F.value:[F.value];let K=0;for(let Q=0;Q<z.length;Q++){const j=z[Q],rt=v(j);typeof j=="number"||typeof j=="boolean"?(F.__data[0]=j,r.bufferSubData(r.UNIFORM_BUFFER,H+K,F.__data)):j.isMatrix3?(F.__data[0]=j.elements[0],F.__data[1]=j.elements[1],F.__data[2]=j.elements[2],F.__data[3]=0,F.__data[4]=j.elements[3],F.__data[5]=j.elements[4],F.__data[6]=j.elements[5],F.__data[7]=0,F.__data[8]=j.elements[6],F.__data[9]=j.elements[7],F.__data[10]=j.elements[8],F.__data[11]=0):(j.toArray(F.__data,K),K+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,H,F.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,x,_,I){const E=y.value,T=x+"_"+_;if(I[T]===void 0)return typeof E=="number"||typeof E=="boolean"?I[T]=E:I[T]=E.clone(),!0;{const L=I[T];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return I[T]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function p(y){const x=y.uniforms;let _=0;const I=16;for(let T=0,L=x.length;T<L;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,F=b.length;M<F;M++){const H=b[M],z=Array.isArray(H.value)?H.value:[H.value];for(let K=0,Q=z.length;K<Q;K++){const j=z[K],rt=v(j),q=_%I,pt=q%rt.boundary,vt=q+pt;_+=pt,vt!==0&&I-vt<rt.storage&&(_+=I-vt),H.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=rt.storage}}}const E=_%I;return E>0&&(_+=I-E),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function m(){for(const y in i)r.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:l,update:c,dispose:m}}class rg{constructor(t={}){const{canvas:e=Qh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=Vn,this.toneMappingExposure=1;const _=this;let I=!1,E=0,T=0,L=null,b=-1,M=null;const F=new de,H=new de;let z=null;const K=new Dt(0);let Q=0,j=e.width,rt=e.height,q=1,pt=null,vt=null;const mt=new de(0,0,j,rt),zt=new de(0,0,j,rt);let Jt=!1;const et=new mo;let X=!1,ht=!1;this.transmissionResolutionScale=1;const ot=new fe,Y=new fe,nt=new R,dt=new de,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function V(){return L===null?q:1}let A=n;function yt(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${no}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",wt,!1),A===null){const N="webgl2";if(A=yt(N,w),A===null)throw yt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let it,gt,lt,Pt,ft,C,S,B,tt,st,Z,At,_t,bt,Vt,ct,Ct,Ut,Ht,Lt,ee,jt,pe,U;function Mt(){it=new mm(A),it.init(),jt=new Z0(A,it),gt=new lm(A,it,t,jt),lt=new K0(A,it),gt.reverseDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),Pt=new _m(A),ft=new N0,C=new j0(A,it,lt,ft,gt,jt,Pt),S=new hm(_),B=new pm(_),tt=new bu(A),pe=new am(A,tt),st=new gm(A,tt,Pt,pe),Z=new ym(A,st,tt,Pt),Ht=new xm(A,gt,C),ct=new cm(ft),At=new U0(_,S,B,it,gt,pe,ct),_t=new ig(_,ft),bt=new B0,Vt=new W0(it),Ut=new rm(_,S,B,lt,Z,f,l),Ct=new q0(_,Z,gt),U=new sg(A,Pt,gt,lt),Lt=new om(A,it,Pt),ee=new vm(A,it,Pt),Pt.programs=At.programs,_.capabilities=gt,_.extensions=it,_.properties=ft,_.renderLists=bt,_.shadowMap=Ct,_.state=lt,_.info=Pt}Mt();const J=new eg(_,A);this.xr=J,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const w=it.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=it.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(j,rt,!1))},this.getSize=function(w){return w.set(j,rt)},this.setSize=function(w,N,G=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=w,rt=N,e.width=Math.floor(w*q),e.height=Math.floor(N*q),G===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(j*q,rt*q).floor()},this.setDrawingBufferSize=function(w,N,G){j=w,rt=N,q=G,e.width=Math.floor(w*G),e.height=Math.floor(N*G),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(mt)},this.setViewport=function(w,N,G,W){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,N,G,W),lt.viewport(F.copy(mt).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(zt)},this.setScissor=function(w,N,G,W){w.isVector4?zt.set(w.x,w.y,w.z,w.w):zt.set(w,N,G,W),lt.scissor(H.copy(zt).multiplyScalar(q).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(w){lt.setScissorTest(Jt=w)},this.setOpaqueSort=function(w){pt=w},this.setTransparentSort=function(w){vt=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,G=!0){let W=0;if(w){let O=!1;if(L!==null){const ut=L.texture.format;O=ut===co||ut===lo||ut===oo}if(O){const ut=L.texture.type,St=ut===Un||ut===ui||ut===ms||ut===Gi||ut===ro||ut===ao,Rt=Ut.getClearColor(),It=Ut.getClearAlpha(),Wt=Rt.r,Xt=Rt.g,Nt=Rt.b;St?(p[0]=Wt,p[1]=Xt,p[2]=Nt,p[3]=It,A.clearBufferuiv(A.COLOR,0,p)):(v[0]=Wt,v[1]=Xt,v[2]=Nt,v[3]=It,A.clearBufferiv(A.COLOR,0,v))}else W|=A.COLOR_BUFFER_BIT}N&&(W|=A.DEPTH_BUFFER_BIT),G&&(W|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Ut.dispose(),bt.dispose(),Vt.dispose(),ft.dispose(),S.dispose(),B.dispose(),Z.dispose(),pe.dispose(),U.dispose(),At.dispose(),J.dispose(),J.removeEventListener("sessionstart",Eo),J.removeEventListener("sessionend",To),qn.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const w=Pt.autoReset,N=Ct.enabled,G=Ct.autoUpdate,W=Ct.needsUpdate,O=Ct.type;Mt(),Pt.autoReset=w,Ct.enabled=N,Ct.autoUpdate=G,Ct.needsUpdate=W,Ct.type=O}function wt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qt(w){const N=w.target;N.removeEventListener("dispose",qt),Me(N)}function Me(w){Ue(w),ft.remove(w)}function Ue(w){const N=ft.get(w).programs;N!==void 0&&(N.forEach(function(G){At.releaseProgram(G)}),w.isShaderMaterial&&At.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,G,W,O,ut){N===null&&(N=Tt);const St=O.isMesh&&O.matrixWorld.determinant()<0,Rt=nh(w,N,G,W,O);lt.setMaterial(W,St);let It=G.index,Wt=1;if(W.wireframe===!0){if(It=st.getWireframeAttribute(G),It===void 0)return;Wt=2}const Xt=G.drawRange,Nt=G.attributes.position;let ne=Xt.start*Wt,ae=(Xt.start+Xt.count)*Wt;ut!==null&&(ne=Math.max(ne,ut.start*Wt),ae=Math.min(ae,(ut.start+ut.count)*Wt)),It!==null?(ne=Math.max(ne,0),ae=Math.min(ae,It.count)):Nt!=null&&(ne=Math.max(ne,0),ae=Math.min(ae,Nt.count));const Ee=ae-ne;if(Ee<0||Ee===1/0)return;pe.setup(O,W,Rt,G,It);let Se,re=Lt;if(It!==null&&(Se=tt.get(It),re=ee,re.setIndex(Se)),O.isMesh)W.wireframe===!0?(lt.setLineWidth(W.wireframeLinewidth*V()),re.setMode(A.LINES)):re.setMode(A.TRIANGLES);else if(O.isLine){let kt=W.linewidth;kt===void 0&&(kt=1),lt.setLineWidth(kt*V()),O.isLineSegments?re.setMode(A.LINES):O.isLineLoop?re.setMode(A.LINE_LOOP):re.setMode(A.LINE_STRIP)}else O.isPoints?re.setMode(A.POINTS):O.isSprite&&re.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ni("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const kt=O._multiDrawStarts,De=O._multiDrawCounts,oe=O._multiDrawCount,an=It?tt.get(It).bytesPerElement:1,mi=ft.get(W).currentProgram.getUniforms();for(let Ye=0;Ye<oe;Ye++)mi.setValue(A,"_gl_DrawID",Ye),re.render(kt[Ye]/an,De[Ye])}else if(O.isInstancedMesh)re.renderInstances(ne,Ee,O.count);else if(G.isInstancedBufferGeometry){const kt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,De=Math.min(G.instanceCount,kt);re.renderInstances(ne,Ee,De)}else re.render(ne,Ee)};function le(w,N,G){w.transparent===!0&&w.side===_e&&w.forceSinglePass===!1?(w.side=Be,w.needsUpdate=!0,Es(w,N,G),w.side=Xn,w.needsUpdate=!0,Es(w,N,G),w.side=_e):Es(w,N,G)}this.compile=function(w,N,G=null){G===null&&(G=w),m=Vt.get(G),m.init(N),x.push(m),G.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),w!==G&&w.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const W=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ut=O.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){const Rt=ut[St];le(Rt,G,O),W.add(Rt)}else le(ut,G,O),W.add(ut)}),m=x.pop(),W},this.compileAsync=function(w,N,G=null){const W=this.compile(w,N,G);return new Promise(O=>{function ut(){if(W.forEach(function(St){ft.get(St).currentProgram.isReady()&&W.delete(St)}),W.size===0){O(w);return}setTimeout(ut,10)}it.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let rn=null;function yn(w){rn&&rn(w)}function Eo(){qn.stop()}function To(){qn.start()}const qn=new Wc;qn.setAnimationLoop(yn),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(w){rn=w,J.setAnimationLoop(w),w===null?qn.stop():qn.start()},J.addEventListener("sessionstart",Eo),J.addEventListener("sessionend",To),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(N),N=J.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,L),m=Vt.get(w,x.length),m.init(N),x.push(m),Y.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),et.setFromProjectionMatrix(Y),ht=this.localClippingEnabled,X=ct.init(this.clippingPlanes,ht),g=bt.get(w,y.length),g.init(),y.push(g),J.enabled===!0&&J.isPresenting===!0){const ut=_.xr.getDepthSensingMesh();ut!==null&&wr(ut,N,-1/0,_.sortObjects)}wr(w,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(pt,vt),$=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,$&&Ut.addToRenderList(g,w),this.info.render.frame++,X===!0&&ct.beginShadows();const G=m.state.shadowsArray;Ct.render(G,w,N),X===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,O=g.transmissive;if(m.setupLights(),N.isArrayCamera){const ut=N.cameras;if(O.length>0)for(let St=0,Rt=ut.length;St<Rt;St++){const It=ut[St];Co(W,O,w,It)}$&&Ut.render(w);for(let St=0,Rt=ut.length;St<Rt;St++){const It=ut[St];Ao(g,w,It,It.viewport)}}else O.length>0&&Co(W,O,w,N),$&&Ut.render(w),Ao(g,w,N);L!==null&&T===0&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(_,w,N),pe.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(m=x[x.length-1],X===!0&&ct.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function wr(w,N,G,W){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||et.intersectsSprite(w)){W&&dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Y);const St=Z.update(w),Rt=w.material;Rt.visible&&g.push(w,St,Rt,G,dt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||et.intersectsObject(w))){const St=Z.update(w),Rt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),dt.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),dt.copy(St.boundingSphere.center)),dt.applyMatrix4(w.matrixWorld).applyMatrix4(Y)),Array.isArray(Rt)){const It=St.groups;for(let Wt=0,Xt=It.length;Wt<Xt;Wt++){const Nt=It[Wt],ne=Rt[Nt.materialIndex];ne&&ne.visible&&g.push(w,St,ne,G,dt.z,Nt)}}else Rt.visible&&g.push(w,St,Rt,G,dt.z,null)}}const ut=w.children;for(let St=0,Rt=ut.length;St<Rt;St++)wr(ut[St],N,G,W)}function Ao(w,N,G,W){const O=w.opaque,ut=w.transmissive,St=w.transparent;m.setupLightsView(G),X===!0&&ct.setGlobalState(_.clippingPlanes,G),W&&lt.viewport(F.copy(W)),O.length>0&&ws(O,N,G),ut.length>0&&ws(ut,N,G),St.length>0&&ws(St,N,G),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Co(w,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new pn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Ln:Un,minFilter:li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const ut=m.state.transmissionRenderTarget[W.id],St=W.viewport||F;ut.setSize(St.z*_.transmissionResolutionScale,St.w*_.transmissionResolutionScale);const Rt=_.getRenderTarget();_.setRenderTarget(ut),_.getClearColor(K),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),$&&Ut.render(G);const It=_.toneMapping;_.toneMapping=Vn;const Wt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),X===!0&&ct.setGlobalState(_.clippingPlanes,W),ws(w,G,W),C.updateMultisampleRenderTarget(ut),C.updateRenderTargetMipmap(ut),it.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Nt=0,ne=N.length;Nt<ne;Nt++){const ae=N[Nt],Ee=ae.object,Se=ae.geometry,re=ae.material,kt=ae.group;if(re.side===_e&&Ee.layers.test(W.layers)){const De=re.side;re.side=Be,re.needsUpdate=!0,Ro(Ee,G,W,Se,re,kt),re.side=De,re.needsUpdate=!0,Xt=!0}}Xt===!0&&(C.updateMultisampleRenderTarget(ut),C.updateRenderTargetMipmap(ut))}_.setRenderTarget(Rt),_.setClearColor(K,Q),Wt!==void 0&&(W.viewport=Wt),_.toneMapping=It}function ws(w,N,G){const W=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ut=w.length;O<ut;O++){const St=w[O],Rt=St.object,It=St.geometry,Wt=W===null?St.material:W,Xt=St.group;Rt.layers.test(G.layers)&&Ro(Rt,N,G,It,Wt,Xt)}}function Ro(w,N,G,W,O,ut){w.onBeforeRender(_,N,G,W,O,ut),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(_,N,G,W,w,ut),O.transparent===!0&&O.side===_e&&O.forceSinglePass===!1?(O.side=Be,O.needsUpdate=!0,_.renderBufferDirect(G,N,W,O,w,ut),O.side=Xn,O.needsUpdate=!0,_.renderBufferDirect(G,N,W,O,w,ut),O.side=_e):_.renderBufferDirect(G,N,W,O,w,ut),w.onAfterRender(_,N,G,W,O,ut)}function Es(w,N,G){N.isScene!==!0&&(N=Tt);const W=ft.get(w),O=m.state.lights,ut=m.state.shadowsArray,St=O.state.version,Rt=At.getParameters(w,O.state,ut,N,G),It=At.getProgramCacheKey(Rt);let Wt=W.programs;W.environment=w.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(w.isMeshStandardMaterial?B:S).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",qt),Wt=new Map,W.programs=Wt);let Xt=Wt.get(It);if(Xt!==void 0){if(W.currentProgram===Xt&&W.lightsStateVersion===St)return Lo(w,Rt),Xt}else Rt.uniforms=At.getUniforms(w),w.onBeforeCompile(Rt,_),Xt=At.acquireProgram(Rt,It),Wt.set(It,Xt),W.uniforms=Rt.uniforms;const Nt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=ct.uniform),Lo(w,Rt),W.needsLights=sh(w),W.lightsStateVersion=St,W.needsLights&&(Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Xt,W.uniformsList=null,Xt}function Po(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=cr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Lo(w,N){const G=ft.get(w);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function nh(w,N,G,W,O){N.isScene!==!0&&(N=Tt),C.resetTextureUnits();const ut=N.fog,St=W.isMeshStandardMaterial?N.environment:null,Rt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Wi,It=(W.isMeshStandardMaterial?B:S).get(W.envMap||St),Wt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,ae=!!G.morphAttributes.color;let Ee=Vn;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ee=_.toneMapping);const Se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,re=Se!==void 0?Se.length:0,kt=ft.get(W),De=m.state.lights;if(X===!0&&(ht===!0||w!==M)){const ke=w===M&&W.id===b;ct.setState(W,w,ke)}let oe=!1;W.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==De.state.version||kt.outputColorSpace!==Rt||O.isBatchedMesh&&kt.batching===!1||!O.isBatchedMesh&&kt.batching===!0||O.isBatchedMesh&&kt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&kt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&kt.instancing===!1||!O.isInstancedMesh&&kt.instancing===!0||O.isSkinnedMesh&&kt.skinning===!1||!O.isSkinnedMesh&&kt.skinning===!0||O.isInstancedMesh&&kt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&kt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&kt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&kt.instancingMorph===!1&&O.morphTexture!==null||kt.envMap!==It||W.fog===!0&&kt.fog!==ut||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ct.numPlanes||kt.numIntersection!==ct.numIntersection)||kt.vertexAlphas!==Wt||kt.vertexTangents!==Xt||kt.morphTargets!==Nt||kt.morphNormals!==ne||kt.morphColors!==ae||kt.toneMapping!==Ee||kt.morphTargetsCount!==re)&&(oe=!0):(oe=!0,kt.__version=W.version);let an=kt.currentProgram;oe===!0&&(an=Es(W,N,O));let mi=!1,Ye=!1,ts=!1;const ve=an.getUniforms(),Je=kt.uniforms;if(lt.useProgram(an.program)&&(mi=!0,Ye=!0,ts=!0),W.id!==b&&(b=W.id,Ye=!0),mi||M!==w){lt.buffers.depth.getReversed()?(ot.copy(w.projectionMatrix),ed(ot),nd(ot),ve.setValue(A,"projectionMatrix",ot)):ve.setValue(A,"projectionMatrix",w.projectionMatrix),ve.setValue(A,"viewMatrix",w.matrixWorldInverse);const Ge=ve.map.cameraPosition;Ge!==void 0&&Ge.setValue(A,nt.setFromMatrixPosition(w.matrixWorld)),gt.logarithmicDepthBuffer&&ve.setValue(A,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(A,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Ye=!0,ts=!0)}if(O.isSkinnedMesh){ve.setOptional(A,O,"bindMatrix"),ve.setOptional(A,O,"bindMatrixInverse");const ke=O.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ve.setValue(A,"boneTexture",ke.boneTexture,C))}O.isBatchedMesh&&(ve.setOptional(A,O,"batchingTexture"),ve.setValue(A,"batchingTexture",O._matricesTexture,C),ve.setOptional(A,O,"batchingIdTexture"),ve.setValue(A,"batchingIdTexture",O._indirectTexture,C),ve.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null&&ve.setValue(A,"batchingColorTexture",O._colorsTexture,C));const Qe=G.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&Ht.update(O,G,an),(Ye||kt.receiveShadow!==O.receiveShadow)&&(kt.receiveShadow=O.receiveShadow,ve.setValue(A,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Je.envMap.value=It,Je.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Je.envMapIntensity.value=N.environmentIntensity),Ye&&(ve.setValue(A,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&ih(Je,ts),ut&&W.fog===!0&&_t.refreshFogUniforms(Je,ut),_t.refreshMaterialUniforms(Je,W,q,rt,m.state.transmissionRenderTarget[w.id]),cr.upload(A,Po(kt),Je,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(cr.upload(A,Po(kt),Je,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(A,"center",O.center),ve.setValue(A,"modelViewMatrix",O.modelViewMatrix),ve.setValue(A,"normalMatrix",O.normalMatrix),ve.setValue(A,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const ke=W.uniformsGroups;for(let Ge=0,Er=ke.length;Ge<Er;Ge++){const $n=ke[Ge];U.update($n,an),U.bind($n,an)}}return an}function ih(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function sh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,N,G){ft.get(w.texture).__webglTexture=N,ft.get(w.depthTexture).__webglTexture=G;const W=ft.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const G=ft.get(w);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};const rh=A.createFramebuffer();this.setRenderTarget=function(w,N=0,G=0){L=w,E=N,T=G;let W=!0,O=null,ut=!1,St=!1;if(w){const It=ft.get(w);if(It.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(A.FRAMEBUFFER,null),W=!1;else if(It.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(It.__hasExternalTextures)C.rebindTextures(w,ft.get(w.texture).__webglTexture,ft.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Nt=w.depthTexture;if(It.__boundDepthTexture!==Nt){if(Nt!==null&&ft.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const Wt=w.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(St=!0);const Xt=ft.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[N])?O=Xt[N][G]:O=Xt[N],ut=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?O=ft.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?O=Xt[G]:O=Xt,F.copy(w.viewport),H.copy(w.scissor),z=w.scissorTest}else F.copy(mt).multiplyScalar(q).floor(),H.copy(zt).multiplyScalar(q).floor(),z=Jt;if(G!==0&&(O=rh),lt.bindFramebuffer(A.FRAMEBUFFER,O)&&W&&lt.drawBuffers(w,O),lt.viewport(F),lt.scissor(H),lt.setScissorTest(z),ut){const It=ft.get(w.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,It.__webglTexture,G)}else if(St){const It=ft.get(w.texture),Wt=N;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,It.__webglTexture,G,Wt)}else if(w!==null&&G!==0){const It=ft.get(w.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,It.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(w,N,G,W,O,ut,St){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Rt=Rt[St]),Rt){lt.bindFramebuffer(A.FRAMEBUFFER,Rt);try{const It=w.texture,Wt=It.format,Xt=It.type;if(!gt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-W&&G>=0&&G<=w.height-O&&A.readPixels(N,G,W,O,jt.convert(Wt),jt.convert(Xt),ut)}finally{const It=L!==null?ft.get(L).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,N,G,W,O,ut,St){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Rt=Rt[St]),Rt){const It=w.texture,Wt=It.format,Xt=It.type;if(!gt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-W&&G>=0&&G<=w.height-O){lt.bindFramebuffer(A.FRAMEBUFFER,Rt);const Nt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Nt),A.bufferData(A.PIXEL_PACK_BUFFER,ut.byteLength,A.STREAM_READ),A.readPixels(N,G,W,O,jt.convert(Wt),jt.convert(Xt),0);const ne=L!==null?ft.get(L).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,ne);const ae=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await td(A,ae,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Nt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ut),A.deleteBuffer(Nt),A.deleteSync(ae),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,G=0){w.isTexture!==!0&&(ni("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-G),O=Math.floor(w.image.width*W),ut=Math.floor(w.image.height*W),St=N!==null?N.x:0,Rt=N!==null?N.y:0;C.setTexture2D(w,0),A.copyTexSubImage2D(A.TEXTURE_2D,G,0,0,St,Rt,O,ut),lt.unbindTexture()};const ah=A.createFramebuffer(),oh=A.createFramebuffer();this.copyTextureToTexture=function(w,N,G=null,W=null,O=0,ut=null){w.isTexture!==!0&&(ni("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],N=arguments[2],ut=arguments[3]||0,G=null),ut===null&&(O!==0?(ni("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=O,O=0):ut=0);let St,Rt,It,Wt,Xt,Nt,ne,ae,Ee;const Se=w.isCompressedTexture?w.mipmaps[ut]:w.image;if(G!==null)St=G.max.x-G.min.x,Rt=G.max.y-G.min.y,It=G.isBox3?G.max.z-G.min.z:1,Wt=G.min.x,Xt=G.min.y,Nt=G.isBox3?G.min.z:0;else{const Qe=Math.pow(2,-O);St=Math.floor(Se.width*Qe),Rt=Math.floor(Se.height*Qe),w.isDataArrayTexture?It=Se.depth:w.isData3DTexture?It=Math.floor(Se.depth*Qe):It=1,Wt=0,Xt=0,Nt=0}W!==null?(ne=W.x,ae=W.y,Ee=W.z):(ne=0,ae=0,Ee=0);const re=jt.convert(N.format),kt=jt.convert(N.type);let De;N.isData3DTexture?(C.setTexture3D(N,0),De=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(C.setTexture2DArray(N,0),De=A.TEXTURE_2D_ARRAY):(C.setTexture2D(N,0),De=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);const oe=A.getParameter(A.UNPACK_ROW_LENGTH),an=A.getParameter(A.UNPACK_IMAGE_HEIGHT),mi=A.getParameter(A.UNPACK_SKIP_PIXELS),Ye=A.getParameter(A.UNPACK_SKIP_ROWS),ts=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Se.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Se.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Wt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Nt);const ve=w.isDataArrayTexture||w.isData3DTexture,Je=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const Qe=ft.get(w),ke=ft.get(N),Ge=ft.get(Qe.__renderTarget),Er=ft.get(ke.__renderTarget);lt.bindFramebuffer(A.READ_FRAMEBUFFER,Ge.__webglFramebuffer),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Er.__webglFramebuffer);for(let $n=0;$n<It;$n++)ve&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ft.get(w).__webglTexture,O,Nt+$n),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ft.get(N).__webglTexture,ut,Ee+$n)),A.blitFramebuffer(Wt,Xt,St,Rt,ne,ae,St,Rt,A.DEPTH_BUFFER_BIT,A.NEAREST);lt.bindFramebuffer(A.READ_FRAMEBUFFER,null),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||ft.has(w)){const Qe=ft.get(w),ke=ft.get(N);lt.bindFramebuffer(A.READ_FRAMEBUFFER,ah),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,oh);for(let Ge=0;Ge<It;Ge++)ve?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Qe.__webglTexture,O,Nt+Ge):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Qe.__webglTexture,O),Je?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ke.__webglTexture,ut,Ee+Ge):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ke.__webglTexture,ut),O!==0?A.blitFramebuffer(Wt,Xt,St,Rt,ne,ae,St,Rt,A.COLOR_BUFFER_BIT,A.NEAREST):Je?A.copyTexSubImage3D(De,ut,ne,ae,Ee+Ge,Wt,Xt,St,Rt):A.copyTexSubImage2D(De,ut,ne,ae,Wt,Xt,St,Rt);lt.bindFramebuffer(A.READ_FRAMEBUFFER,null),lt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Je?w.isDataTexture||w.isData3DTexture?A.texSubImage3D(De,ut,ne,ae,Ee,St,Rt,It,re,kt,Se.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(De,ut,ne,ae,Ee,St,Rt,It,re,Se.data):A.texSubImage3D(De,ut,ne,ae,Ee,St,Rt,It,re,kt,Se):w.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ut,ne,ae,St,Rt,re,kt,Se.data):w.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ut,ne,ae,Se.width,Se.height,re,Se.data):A.texSubImage2D(A.TEXTURE_2D,ut,ne,ae,St,Rt,re,kt,Se);A.pixelStorei(A.UNPACK_ROW_LENGTH,oe),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,an),A.pixelStorei(A.UNPACK_SKIP_PIXELS,mi),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ye),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ts),ut===0&&N.generateMipmaps&&A.generateMipmap(De),lt.unbindTexture()},this.copyTextureToTexture3D=function(w,N,G=null,W=null,O=0){return w.isTexture!==!0&&(ni("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,w=arguments[2],N=arguments[3],O=arguments[4]||0),ni('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,G,W,O)},this.initRenderTarget=function(w){ft.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){E=0,T=0,L=null,lt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const Kc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Qi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ag=new Vc(-1,1,1,-1,0,1);class og extends we{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const lg=new og;class wo{constructor(t){this._mesh=new D(lg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ag)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class jc extends Qi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=vs.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new wo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Wl extends Qi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class cg extends Qi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class hg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new k);this._width=n.width,this._height=n.height,e=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jc(Kc),this.copyPass.material.blending=Pn,this.clock=new yu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Wl!==void 0&&(a instanceof Wl?n=!0:a instanceof cg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new k);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class dg extends Qi{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Dt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const ug={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Yi extends Qi{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new k(t.x,t.y):new k(256,256),this.clearColor=new Dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(s,a,{type:Ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new pn(s,a,{type:Ln});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new pn(s,a,{type:Ln});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}const o=ug;this.highPassUniforms=vs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new k(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Kc;this.copyUniforms=vs.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Fn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Dt,this.oldClearAlpha=1,this.basic=new Ft,this.fsQuad=new wo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new k(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Yi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Yi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new k(.5,.5)},direction:{value:new k(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}Yi.BlurDirectionX=new k(1,0);Yi.BlurDirectionY=new k(0,1);const fg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class pg extends Qi{constructor(){super();const t=fg;this.uniforms=vs.clone(t.uniforms),this.material=new hu({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new wo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===io?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ac&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function mg(){const t=d=>{const u=document.createElement("canvas");u.width=128,u.height=128;const f=u.getContext("2d");return f.fillStyle="#060212",f.fillRect(0,0,128,128),d(f,128),u},e=(d,u,f,p,v,g,m="rgba(0,0,0,0)")=>{const y=d.createRadialGradient(u,f,0,u,f,p);y.addColorStop(0,v),y.addColorStop(.42,g),y.addColorStop(1,m),d.fillStyle=y,d.fillRect(0,0,128,128)},n=(d,u,f)=>t((p,v)=>{const g=p.createLinearGradient(0,0,0,v);g.addColorStop(0,"#120430"),g.addColorStop(.55,"#070216"),g.addColorStop(1,"#1a0628"),p.fillStyle=g,p.fillRect(0,0,v,v);for(const[m,y]of[[.2,d],[.5,f],[.8,u]])p.fillStyle=y,p.globalAlpha=.85,p.fillRect(m*v-v*.08,v*.14,v*.16,v*.54),p.globalAlpha=1,e(p,m*v,v*.42,v*.34,"rgba(255,248,220,0.45)",y);e(p,v*.32,v*.62,v*.22,"#fff5d1","rgba(255,190,60,0.55)"),e(p,v*.68,v*.62,v*.22,"#fff5d1","rgba(255,190,60,0.55)")}),i=n("#ff0088","#ff2244","#ffd266"),s=n("#0088ff","#00f0ff","#ffd266"),a=t((d,u)=>{d.fillStyle="#14052e",d.fillRect(0,0,u,u),e(d,u*.5,u*.5,u*.6,"#fff6d6","rgba(255,204,77,0.78)"),e(d,u*.22,u*.32,u*.32,"#ffffff","rgba(255,180,40,0.85)"),e(d,u*.78,u*.32,u*.32,"#ffffff","rgba(255,180,40,0.85)"),e(d,u*.5,u*.8,u*.38,"#ffe082","rgba(157,0,255,0.45)")}),o=t((d,u)=>{d.fillStyle="#180536",d.fillRect(0,0,u,u),e(d,u*.5,u*.5,u*.55,"rgba(255,180,60,0.35)","rgba(64,16,128,0.45)")}),l=n("#00ff88","#ffd700","#ffe49e"),c=t((d,u)=>{d.fillStyle="#0e0226",d.fillRect(0,0,u,u),e(d,u*.5,u*.42,u*.46,"#ffffff","rgba(175,60,255,0.85)"),e(d,u*.25,u*.48,u*.28,"#00f0ff","rgba(0,120,255,0.45)"),e(d,u*.75,u*.48,u*.28,"#ff0099","rgba(255,40,120,0.45)"),e(d,u*.5,u*.76,u*.28,"#ffe699","rgba(255,170,20,0.55)")}),h=new po([i,s,a,o,l,c]);return h.colorSpace=be,h.mapping=hi,h.needsUpdate=!0,h}function gg(r=64){const t=document.createElement("canvas");t.width=r,t.height=r;const e=t.getContext("2d"),n=r/2,i=e.createRadialGradient(n,n,0,n,n,n);i.addColorStop(0,"rgba(255, 255, 255, 1.0)"),i.addColorStop(.22,"rgba(255, 248, 225, 0.92)"),i.addColorStop(.55,"rgba(255, 230, 175, 0.28)"),i.addColorStop(1,"rgba(0, 0, 0, 0.0)"),e.fillStyle=i,e.fillRect(0,0,r,r);const s=new go(t);return s.colorSpace=be,s}function vg(r=96){const t=document.createElement("canvas");t.width=r,t.height=r;const e=t.getContext("2d"),n=r/2,i=e.createRadialGradient(n,n,0,n,n,n);i.addColorStop(0,"rgba(255, 255, 255, 1.0)"),i.addColorStop(.18,"rgba(255, 225, 120, 0.85)"),i.addColorStop(.45,"rgba(255, 145, 20, 0.26)"),i.addColorStop(1,"rgba(0, 0, 0, 0.0)"),e.fillStyle=i,e.fillRect(0,0,r,r),e.save(),e.translate(n,n),e.scale(1,.14);const s=e.createRadialGradient(0,0,0,0,0,n);s.addColorStop(0,"rgba(255, 245, 200, 0.72)"),s.addColorStop(.5,"rgba(255, 180, 40, 0.18)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=s,e.fillRect(-n,-n,r,r),e.restore();const a=new go(t);return a.colorSpace=be,a}class _g{constructor(t){this.engine=t,this.bokehTex=gg(64),this.flameHaloTex=vg(96)}_tiled(t,e,n,i=!0){const s=`${t}::${e}x${n}::${i?"s":"l"}`;if(this.engine.textureCache.has(s))return this.engine.textureCache.get(s);const a=this.engine.texLoader.load(t);return a.wrapS=di,a.wrapT=di,a.repeat.set(e,n),a.colorSpace=i?be:An,a.anisotropy=Math.min(8,this.engine.renderer.capabilities.getMaxAnisotropy()),this.engine.textureCache.set(s,a),a}carvedGold({repeatX:t=2,repeatY:e=2,emissive:n=4858880,emissiveIntensity:i=.14,envMapIntensity:s=2.4,normalScale:a=1.18}={}){return new me({color:16768115,map:this._tiled("./assets/pbr/carved_gold.jpg",t,e,!0),normalMap:this._tiled("./assets/pbr/carved_gold_nrm.jpg",t,e,!1),normalScale:new k(a,a),roughnessMap:this._tiled("./assets/pbr/carved_gold_rough.jpg",t,e,!1),metalness:.96,roughness:.68,emissive:n,emissiveIntensity:i,envMapIntensity:s})}burnishedGold({emissive:t=5581056,emissiveIntensity:e=.15,roughness:n=.16,envMapIntensity:i=2.6}={}){return new me({color:16766562,metalness:.98,roughness:n,emissive:t,emissiveIntensity:e,envMapIntensity:i})}obsidianMarble({repeatX:t=7,repeatY:e=7,envMapIntensity:n=2.2,normalScale:i=.72,tint:s=16777215,emissive:a=459290,emissiveIntensity:o=.18}={}){return new me({color:s,map:this._tiled("./assets/pbr/obsidian_marble.jpg",t,e,!0),normalMap:this._tiled("./assets/pbr/obsidian_marble_nrm.jpg",t,e,!1),normalScale:new k(i,i),roughnessMap:this._tiled("./assets/pbr/obsidian_marble_rough.jpg",t,e,!1),metalness:.42,roughness:.48,emissive:a,emissiveIntensity:o,envMapIntensity:n})}obsidianMasonry({repeatX:t=2,repeatY:e=3,envMapIntensity:n=1.9,normalScale:i=1.3,emissive:s=590367,emissiveIntensity:a=.18}={}){return new me({color:14470655,map:this._tiled("./assets/pbr/obsidian_masonry.jpg",t,e,!0),normalMap:this._tiled("./assets/pbr/obsidian_masonry_nrm.jpg",t,e,!1),normalScale:new k(i,i),metalness:.52,roughness:.24,emissive:s,emissiveIntensity:a,envMapIntensity:n})}corridorGothicWall({repeatX:t=1,repeatY:e=1,emissiveIntensity:n=1.48,envMapIntensity:i=1.75}={}){return new me({color:16777215,map:this._tiled("./assets/pbr/corridor_gothic_wall.jpg",t,e,!0),normalMap:this._tiled("./assets/pbr/corridor_gothic_wall_nrm.jpg",t,e,!1),normalScale:new k(1.15,1.15),emissive:16777215,emissiveMap:this._tiled("./assets/pbr/corridor_gothic_wall_emissive.jpg",t,e,!0),emissiveIntensity:n,metalness:.42,roughness:.24,envMapIntensity:i})}dichroicArmor({color:t=1443638,sheenColor:e=61695,emissive:n=786978,emissiveIntensity:i=.28}={}){return new me({color:t,metalness:.94,roughness:.14,emissive:n===786978?new Dt(e).multiplyScalar(.12):n,emissiveIntensity:i,envMapIntensity:2.9})}royalVelvet({color:t=6029344,emissive:e=2228235,emissiveIntensity:n=.26}={}){return new me({color:t,metalness:.08,roughness:.84,emissive:e,emissiveIntensity:n,envMapIntensity:.9,side:_e})}facetedCrystal({color:t=61695,opacity:e=.72,emissive:n=17510,emissiveIntensity:i=.55}={}){return new me({color:t,metalness:.25,roughness:.05,transparent:!0,opacity:e,emissive:n,emissiveIntensity:i,envMapIntensity:3.1,depthWrite:e>.85})}makeGlowSprite(t=16762967,e=.85,n=.92){const i=new Rc({map:this.flameHaloTex,color:t,transparent:!0,opacity:n,blending:Fn,depthWrite:!1}),s=new Cd(i);return s.scale.set(e,e,1),s}makeDustField({count:t=280,spreadX:e=34,spreadY:n=18,spreadZ:i=30,zOffset:s=-2,size:a=.38,opacity:o=.72,colors:l=[16766720,16755234,61695,10289407,16711833]}={}){const c=new Float32Array(t*3),h=new Float32Array(t*3),d=new Dt;for(let p=0;p<t;p++)c[p*3]=(Math.random()-.5)*e,c[p*3+1]=.5+Math.random()*n,c[p*3+2]=(Math.random()-.5)*i+s,d.setHex(l[p%l.length]),h[p*3]=d.r,h[p*3+1]=d.g,h[p*3+2]=d.b;const u=new we;u.setAttribute("position",new Xe(c,3)),u.setAttribute("color",new Xe(h,3));const f=new Lc({size:a,map:this.bokehTex,vertexColors:!0,transparent:!0,opacity:o,blending:Fn,depthWrite:!1,sizeAttenuation:!0});return new Ld(u,f)}}function Yn({tint:r=61695,intensity:t=1.15,speed:e=1.1,scale:n=2.4,rimPower:i=2.6}={}){return new Ae({uniforms:{uTime:{value:0},uTint:{value:new Dt(r)},uIntensity:{value:t},uSpeed:{value:e},uScale:{value:n},uRimPower:{value:i},uAlert:{value:0}},vertexShader:`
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
    `})}let la=null;function xg(){if(la)return la;const t=new Hc().load("./assets/pbr/obsidian_marble.jpg");return t.wrapS=di,t.wrapT=di,t.colorSpace=be,t.anisotropy=8,la=t,t}function xn({tileScale:r=.55,accentA:t=61695,accentB:e=16711833,pulseSpeed:n=1,marbleTex:i=null}={}){const s=i||xg();return new Ae({uniforms:{uTime:{value:0},uMap:{value:s},uTileScale:{value:r},uAccentA:{value:new Dt(t)},uAccentB:{value:new Dt(e)},uPulseSpeed:{value:n},uDanger:{value:0}},vertexShader:`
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
    `})}function yg({irisA:r=61695,irisB:t=16711833,goldRing:e=16766720}={}){return new Ae({transparent:!0,side:_e,uniforms:{uTime:{value:0},uIrisA:{value:new Dt(r)},uIrisB:{value:new Dt(t)},uGold:{value:new Dt(e)},uRage:{value:0},uPupilScale:{value:1},uLook:{value:new k(0,0)}},vertexShader:`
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
    `})}function Mg(r,t=61695){return new Ae({transparent:!0,side:_e,uniforms:{uMap:{value:r},uTime:{value:0},uAccent:{value:new Dt(t)},uHover:{value:0},uCleared:{value:0}},vertexShader:`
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
    `})}function Zc(r=16765542,t=.14){return new Ae({transparent:!0,depthWrite:!1,blending:Fn,side:_e,uniforms:{uColor:{value:new Dt(r)},uTime:{value:0},uOpacity:{value:t}},vertexShader:`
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
    `})}function Sg(){return{uniforms:{tDiffuse:{value:null},uVignette:{value:.44},uChroma:{value:.0014}},vertexShader:`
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
    `}}class bg{constructor(t,e,n,i){this.canvas=t,this.state=e,this.audio=n,this.host=i,this.renderer=new rg({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.toneMapping=io,this.renderer.toneMappingExposure=1.04,this.renderer.outputColorSpace=be,this.renderer.shadowMap.enabled=!1,this.scene=new Td,this.scene.background=new Dt(P.obsidian),this.scene.fog=new Ze(P.indigoVoid,.02),this.envMap=mg(this.renderer),this.scene.environment=this.envMap,this.camera=new Ve(62,window.innerWidth/window.innerHeight,.1,220),this.camera.position.set(0,4.2,14.5),this.baseFov=62,this.fovOffset=0,this.shakeAmp=0,this.hitStop=0,this.elapsed=0,this.composer=new hg(this.renderer),this.renderPass=new dg(this.scene,this.camera),this.bloomPass=new Yi(new k(window.innerWidth,window.innerHeight),.27,.52,.86),this.gradePass=new jc(Sg()),this.outputPass=new pg,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.gradePass),this.composer.addPass(this.outputPass),this.texLoader=new Hc,this.textureCache=new Map,this.videoCache=new Map,this.pbr=new _g(this),this.modeRoot=new Kt,this.vfxRoot=new Kt,this.scene.add(this.modeRoot),this.scene.add(this.vfxRoot),this.particles=[],this.sharedShardGeo=new ue(.14,0),this.sharedSparkGeo=new Mo(.09,0),this.raycaster=new Mu,this.pointer=new k(0,0),this.pointerDownPos=new k(0,0),this.isPointerDown=!1,this.keys=new Set,this.flashEl=document.getElementById("screen-flash"),this.floatLayer=document.getElementById("float-text-layer"),this.activeMode=null,this.paused=!1,this.onBeforeTick=null,this.onRumble=null,this._rafId=null,this._lastTime=performance.now(),this._bindEvents()}_bindEvents(){window.addEventListener("resize",()=>this.resize()),window.addEventListener("pointermove",t=>{const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.activeMode&&this.activeMode.onPointerMove&&!this.paused&&this.activeMode.onPointerMove(t,this.pointer)}),this.canvas.addEventListener("pointerdown",t=>{this.audio.unlock(),this.isPointerDown=!0,this.pointerDownPos.set(t.clientX,t.clientY);const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.activeMode&&this.activeMode.onPointerDown&&!this.paused&&this.activeMode.onPointerDown(t,this.pointer)}),window.addEventListener("pointerup",t=>{this.isPointerDown&&(this.isPointerDown=!1,this.activeMode&&this.activeMode.onPointerUp&&!this.paused&&this.activeMode.onPointerUp(t,this.pointer))}),window.addEventListener("keydown",t=>{if(this.audio.unlock(),this.host.isFmvActive()&&(t.code==="Space"||t.code==="Enter"||t.code==="Escape")){t.preventDefault(),t.stopImmediatePropagation(),this.host.skipFmv();return}this.keys.add(t.code),this.activeMode&&this.activeMode.onKeyDown&&!this.paused&&this.activeMode.onKeyDown(t)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),this.activeMode&&this.activeMode.onKeyUp&&!this.paused&&this.activeMode.onKeyUp(t)})}resize(){const t=Math.max(320,window.innerWidth),e=Math.max(240,window.innerHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.bloomPass.setSize(t,e)}loadTexture(t){if(this.textureCache.has(t))return this.textureCache.get(t);const e=this.texLoader.load(t);return e.colorSpace=be,e.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this.textureCache.set(t,e),e}loadVideoTexture(t,e=null){if(this.videoCache.has(t)){const s=this.videoCache.get(t);return s.video.play().catch(()=>{}),s.texture}const n=document.createElement("video");n.crossOrigin="anonymous",n.loop=!0,n.muted=!0,n.playsInline=!0,n.preload="auto",n.src=ci(t);const i=new Id(n);return i.colorSpace=be,i.minFilter=We,i.magFilter=We,n.play().catch(()=>{}),this.videoCache.set(t,{video:n,texture:i,fallback:e}),i}addShake(t=.25){this.shakeAmp=Math.min(1.1,Math.max(this.shakeAmp,t)),this.onRumble&&t>=.18&&this.onRumble(Math.min(1,t*1.15),Math.min(1,t*.8),t>.5?210:105)}addHitStop(t=.045){this.hitStop=Math.max(this.hitStop,t)}kickFov(t=8){this.fovOffset=Math.max(-12,Math.min(24,this.fovOffset+t))}flashScreen(t="rgba(0, 240, 255, 0.35)",e=220){this.flashEl&&(this.flashEl.style.background=`radial-gradient(circle at center, transparent 15%, ${t} 100%)`,this.flashEl.style.opacity="1",clearTimeout(this._flashTimer),this._flashTimer=setTimeout(()=>{this.flashEl.style.opacity="0"},e))}spawnFloatingText(t,e=null,n="#FFD700",i="md"){if(!this.floatLayer)return;const s=document.createElement("div");s.className=`float-pop float-${i}`,s.textContent=t,s.style.color=n;let a=window.innerWidth*.5,o=window.innerHeight*.42;if(e){const l=e.clone().project(this.camera);a=(l.x*.5+.5)*window.innerWidth,o=(-l.y*.5+.5)*window.innerHeight}s.style.left=`${Math.max(80,Math.min(window.innerWidth-80,a))}px`,s.style.top=`${Math.max(70,Math.min(window.innerHeight-90,o))}px`,this.floatLayer.appendChild(s),setTimeout(()=>s.remove(),920)}spawnBurst(t,{color:e=P.gold,secondaryColor:n=P.cyan,count:i=24,speed:s=7.5,scale:a=1,gravity:o=9,life:l=.78,shards:c=!0}={}){const h=c?this.sharedShardGeo:this.sharedSparkGeo;for(let d=0;d<i;d++){const u=d%3===0?n:d%5===0?P.opticWhite:e,f=new Ft({color:u,transparent:!0,opacity:1,blending:Fn,depthWrite:!1}),p=new D(h,f);p.position.copy(t);const v=a*(.55+Math.random()*1.15);p.scale.set(v,v*(c?1.5:1),v*.55);const g=Math.random()*Math.PI*2,m=Math.acos(2*Math.random()-1),y=s*(.35+Math.random()*.85),x=new R(Math.sin(m)*Math.cos(g)*y,Math.abs(Math.cos(m))*y+1.8,Math.sin(m)*Math.sin(g)*y),_=new R((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14);this.vfxRoot.add(p),this.particles.push({mesh:p,mat:f,vel:x,rot:_,gravity:o,age:0,life:l*(.7+Math.random()*.5)})}}clearParticles(){for(const t of this.particles)this.vfxRoot.remove(t.mesh),t.mat.dispose();this.particles.length=0}buildEyeOfVorath(t=1.85,{irisA:e=P.cyan,irisB:n=P.magenta}={}){const i=new Kt,s=yg({irisA:e,irisB:n,goldRing:P.gold}),a=new D(new _s(t*.96,64),s);i.add(a);const o=new Ke(t*.96,36,24,0,Math.PI*2,0,Math.PI*.36),l=new D(o,new me({color:16777215,metalness:.15,roughness:.03,transparent:!0,opacity:.2,depthWrite:!1,envMapIntensity:3.4}));l.rotation.x=Math.PI/2,l.position.z=-t*.42,i.add(l);const c=Yn({tint:e,intensity:1.25}),h=new D(new Ke(t*.99,32,20,0,Math.PI*2,Math.PI*.5,Math.PI*.5),c);h.rotation.x=Math.PI/2,h.scale.set(1,1,.58),h.position.z=-.02,i.add(h);const d=this.pbr.carvedGold({repeatX:4,repeatY:1,emissiveIntensity:.16}),u=this.pbr.burnishedGold({emissiveIntensity:.16,roughness:.16}),f=new D(new Yt(t*1.01,t*.088,20,64),d);i.add(f);const p=new D(new Yt(t*.94,t*.028,12,64),u);p.position.z=t*.06,i.add(p);const v=new Kt,g=[];for(let T=0;T<=48;T++){const L=T/48*Math.PI*2,b=Math.cos(L)*t*1.54,M=Math.sin(L)*Math.pow(Math.abs(Math.sin(L)),.18)*t*1.12;g.push(new R(b,M,0))}const m=new un(g,!0);v.add(new D(new je(m,72,t*.042,12,!0),d));const y=new D(new Yt(t*1.24,t*.032,12,64),u);v.add(y);for(let T=0;T<12;T++){const L=T/12*Math.PI*2,b=T%3===0,M=new D(new ue(t*(b?.085:.042),b?0:1),b?this.pbr.facetedCrystal({color:T%6===0?e:n,opacity:.94,emissive:T%6===0?e:n,emissiveIntensity:.65}):u);M.position.set(Math.cos(L)*t*1.24,Math.sin(L)*t*1.24,t*.03),v.add(M)}i.add(v);const x=new Kt;x.add(new D(new Yt(t*1.44,t*.022,12,64),u)),x.add(new D(new Yt(t*1.48,t*.009,8,64),new Ft({color:e,transparent:!0,opacity:.72}))),x.rotation.x=.58,i.add(x);const _=[new k(0,0),new k(t*.078,t*.08),new k(t*.042,t*.16),new k(t*.068,t*.24),new k(0,t*.56)],I=new Nn(_,6);for(let T=0;T<8;T++){const L=T/8*Math.PI*2,b=T%2===0,M=new D(I,u),F=t*(b?1.04:1.02);M.position.set(Math.cos(L)*F,Math.sin(L)*F,0),M.rotation.z=L-Math.PI/2,M.scale.setScalar(b?1.05:.62),i.add(M)}const E=this.pbr.makeGlowSprite(e,t*3.6,.28);return E.position.z=-t*.45,i.add(E),i.userData={eyeMat:s,oilMat:c,ringOuter:v,ringTilt:x},i}buildOilSlickSkeleton({scale:t=1,eyeColor:e=P.crimson,withScythe:n=!1,capeColor:i=P.ultraviolet}={}){const s=new Kt,a=Yn({tint:e,intensity:1.25,speed:1.35,rimPower:2.5}),o=this.pbr.dichroicArmor({color:721692,sheenColor:e,emissive:459028,emissiveIntensity:.2}),l=this.pbr.carvedGold({repeatX:2,repeatY:2,emissiveIntensity:.14}),c=this.pbr.burnishedGold({emissiveIntensity:.15,roughness:.17}),h=i===P.crimson?3866642:i===P.cobalt?332354:1966910,d=this.pbr.royalVelvet({color:h,sheenColor:e,emissive:h,emissiveIntensity:.25}),u=new Ft({color:131333}),f=new Ft({color:e}),p=new Kt;p.position.set(0,1.72,.02);const v=new D(new Ke(.32,24,20),a);v.scale.set(.88,1.08,1.04),p.add(v);const g=new D(new Yt(.24,.048,10,20,Math.PI*.82),o);g.position.set(0,.09,.14),g.rotation.x=Math.PI*.56,g.rotation.z=Math.PI*.09,p.add(g);for(const X of[-1,1]){const ht=new D(new Ke(.11,12,10),o);ht.position.set(X*.17,-.07,.22),ht.scale.set(1,.72,.9),p.add(ht);const ot=new D(new Ke(.088,14,12),u);ot.position.set(X*.11,.015,.26),ot.scale.set(1.08,.85,.6),p.add(ot);const Y=new D(new Ke(.036,12,10),f);Y.position.set(X*.11,.018,.295),p.add(Y);const nt=this.pbr.makeGlowSprite(e,.34,.85);nt.position.set(X*.11,.018,.33),p.add(nt)}const m=new D(new hn(.04,.09,3),u);m.position.set(0,-.08,.29),p.add(m);const y=new D(new Gt(.18,.14,.22,12),a);y.position.set(0,-.22,.12),y.scale.set(1,1,1.12),p.add(y);const x=new D(new Yt(.15,.024,8,16,Math.PI),c);x.position.set(0,-.26,.15),x.rotation.x=Math.PI/2,p.add(x);for(let X=-2;X<=2;X++){const ht=new D(new Bt(.028,.068,.024),c);ht.position.set(X*.046,-.21,.28-Math.abs(X)*.022),p.add(ht)}const _=new D(new Gt(.3,.27,.12,20,1,!0),l);_.position.set(0,.24,.01),p.add(_);const I=new D(new Yt(.285,.026,10,24),c);I.rotation.x=Math.PI/2,I.position.set(0,.19,.01),p.add(I);const E=7;for(let X=0;X<E;X++){const ht=X/E*Math.PI*2-Math.PI/2,ot=X===0,Y=ot?.42:X===1||X===E-1?.3:.22,nt=new D(new hn(ot?.044:.03,Y,5),c);nt.position.set(Math.cos(ht)*.28,.28+Y*.45,Math.sin(ht)*.28+.01),nt.rotation.z=-Math.cos(ht)*.24,nt.rotation.x=Math.sin(ht)*.22,p.add(nt)}const T=new D(new ue(.058,0),this.pbr.facetedCrystal({color:e,opacity:.96,emissive:e,emissiveIntensity:.9}));T.position.set(0,.26,.3),p.add(T);const L=[new R(-.46,-.35,-.02),new R(-.42,.22,-.1),new R(0,.62,-.14),new R(.42,.22,-.1),new R(.46,-.35,-.02)],b=new un(L),M=new D(new je(b,28,.036,10,!1),c);p.add(M);const F=new D(new Ke(.49,20,14,-Math.PI*.12,Math.PI*1.24,0,Math.PI*.72),d);F.position.set(0,.04,-.1),F.rotation.y=Math.PI,p.add(F),s.add(p);const H=new D(new Yt(.32,.062,10,24),l);H.rotation.x=Math.PI*.45,H.position.set(0,1.36,.02),s.add(H);const z=new D(new Gt(.075,.055,1.18,12),a);z.position.set(0,.8,-.05),s.add(z);for(let X=0;X<6;X++){const ht=new D(new Yt(.085,.024,6,12),c);ht.rotation.x=Math.PI/2,ht.position.set(0,1.24-X*.17,-.05),s.add(ht)}const K=new D(new Bt(.11,.58,.07),l);K.position.set(0,1.02,.25),s.add(K);for(let X=0;X<5;X++){const ht=.34-X*.034,ot=new D(new Yt(ht,.032,10,24,Math.PI*1.55),X%2===0?a:o);ot.position.set(0,1.24-X*.13,0),ot.rotation.x=Math.PI/2+.14,ot.rotation.z=-Math.PI*.275,ot.scale.set(1.12,.88,1),s.add(ot)}const Q=new D(new ue(.15,0),this.pbr.facetedCrystal({color:e,opacity:.96,emissive:e,emissiveIntensity:1.2}));Q.position.set(0,1.02,.05),s.add(Q);const j=this.pbr.makeGlowSprite(e,.95,.55);j.position.copy(Q.position),s.add(j);const rt=new D(new Gt(.28,.32,.16,16),l);rt.position.set(0,.56,0),s.add(rt);for(const X of[-1,1]){const ht=new Kt;ht.position.set(X*.5,1.3,0),ht.rotation.z=X*-.22;const ot=new D(new Ke(.26,18,12,0,Math.PI*2,0,Math.PI*.58),o);ot.scale.set(1.25,.85,1.05),ht.add(ot);const Y=new D(new Yt(.26,.028,8,20),c);Y.rotation.x=Math.PI/2,Y.scale.set(1.22,1.02,1),ht.add(Y);for(let $=0;$<2;$++){const V=new D(new hn(.042,.28-$*.06,5),c);V.position.set(X*(.14+$*.12),.22-$*.06,-.02),V.rotation.z=X*-(.45+$*.35),ht.add(V)}s.add(ht);const nt=new D(new Gt(.065,.052,.48,10),a);nt.position.set(X*.6,1.02,.06),nt.rotation.z=X*-.2,nt.rotation.x=-.22,s.add(nt);const dt=new D(new ue(.085,1),c);dt.position.set(X*.66,.8,.13),s.add(dt);const Tt=new D(new Gt(.056,.046,.52,10),l);Tt.position.set(X*.72,.66,.34),Tt.rotation.x=-1.02,Tt.rotation.z=X*-.14,s.add(Tt);for(let $=-1;$<=1;$++){const V=new D(new hn(.022,.19,4),c);V.position.set(X*.75+$*.042,.56-Math.abs($)*.015,.6),V.rotation.x=Math.PI*.44,s.add(V)}}const q=new Kt,pt=[new k(.28,.54),new k(.46,.12),new k(.64,-.22),new k(.74,-.58)],vt=new D(new Nn(pt,18),d);vt.position.y=.08,q.add(vt);const mt=new D(new Yt(.71,.022,8,28),c);mt.rotation.x=Math.PI/2,mt.position.y=-.46,q.add(mt);const zt=new ye(1.38,1.92,6,8),Jt=zt.attributes.position;for(let X=0;X<Jt.count;X++){const ht=Jt.getX(X),Y=(.96-Jt.getY(X))/1.92,nt=1+Y*.38;Jt.setX(X,ht*nt),Jt.setZ(X,-.28-Y*.38+Math.cos(ht*3.8)*.09*Y)}zt.computeVertexNormals();const et=new D(zt,d);if(et.position.set(0,.48,-.02),q.add(et),s.add(q),n){const X=new Kt;X.position.set(.84,1.15,.48),X.rotation.z=-.15;const ht=new D(new Gt(.036,.03,3.15,12),o);X.add(ht);for(const it of[-1.48,-.45,.45,1.32]){const gt=new D(new Yt(.046,.016,8,14),c);gt.rotation.x=Math.PI/2,gt.position.y=it,X.add(gt)}const ot=new D(new hn(.055,.24,5),c);ot.position.y=-1.66,ot.rotation.x=Math.PI,X.add(ot);const Y=new D(new ue(.11,0),l);Y.position.y=1.56,X.add(Y);const nt=new Ki;nt.moveTo(.02,.08),nt.bezierCurveTo(-.42,.26,-.98,.16,-1.38,-.34),nt.bezierCurveTo(-1.02,-.08,-.52,-.05,0,-.14),nt.closePath();const dt=new ji(nt,{depth:.032,bevelEnabled:!0,bevelThickness:.016,bevelSize:.014,bevelSegments:2,curveSegments:22});dt.translate(0,0,-.016);const Tt=new D(dt,o);Tt.position.set(0,1.44,0),X.add(Tt);const $=new un([new R(-.02,1.31,0),new R(-.46,1.38,0),new R(-.96,1.33,0),new R(-1.38,1.1,0)]),V=new D(new je($,28,.018,6,!1),new Ft({color:e}));X.add(V);const A=new un([new R(.02,1.52,0),new R(-.48,1.66,0),new R(-1.02,1.54,0),new R(-1.38,1.1,0)]),yt=new D(new je(A,28,.024,8,!1),c);X.add(yt),s.add(X)}return s.scale.setScalar(t),s.userData={oilMat:a,heart:Q,cloak:q},s}buildMuralBackdrop(t,e=26,n=14.5,i=P.gold){const s=new Kt,a=this.loadTexture(t),o=new D(new ye(e,n),new Ft({map:a,color:16777215}));s.add(o);const l=this.pbr.carvedGold({repeatX:6,repeatY:1,emissiveIntensity:.14}),c=this.pbr.burnishedGold({emissiveIntensity:.16,roughness:.18}),h=this.pbr.obsidianMasonry({repeatX:1,repeatY:4}),d=.54,u=.18,f=(g,m,y,x,_,I,E)=>{const T=new D(new Bt(g,m,y),E);T.position.set(x,_,I),s.add(T)};f(e+d*2.4,d,.85,0,n/2+d/2,.18,l),f(e+d*2.8,.24,1.15,0,n/2+d+.12,.28,c),f(e+d*2.4,d,.85,0,-n/2-d/2,.18,l),f(d,n+d,.85,-e/2-d/2,0,.18,l),f(d,n+d,.85,e/2+d/2,0,.18,l),f(e+u,u,.35,0,n/2-u*.2,.16,c),f(e+u,u,.35,0,-n/2+u*.2,.16,c),f(u,n,.35,-e/2+u*.2,0,.16,c),f(u,n,.35,e/2-u*.2,0,.16,c);for(const g of[-1,1]){const m=g*(e/2+d+.72),y=new D(new Gt(.42,.52,n+2.8,12),h);y.position.set(m,0,.35),s.add(y);const x=new D(new Gt(.76,.44,.72,8),l);x.position.set(m,n/2+.85,.35);const _=new D(new Gt(.56,.78,.85,8),l);_.position.set(m,-n/2-.85,.35),s.add(x,_);for(const M of[-1,1]){const F=new D(new ue(.32,0),c);F.position.set(g*(e/2+d*.5),M*(n/2+d*.5),.65),s.add(F)}const I=m-g*.05,E=n*.08,T=new D(new Gt(.18,.08,.28,10),c);T.position.set(I,E,1.02);const L=this.pbr.makeGlowSprite(16763238,1.65,.88);L.position.set(I,E+.36,1.06);const b=this.pbr.makeGlowSprite(i,2.3,.26);b.position.set(I,E+.36,.98),s.add(T,L,b)}const p=new D(new Yt(.68,.1,10,24),c);p.position.set(0,n/2+d+.65,.38);const v=new D(new ue(.36,0),this.pbr.facetedCrystal({color:i,opacity:.95,emissive:i,emissiveIntensity:.8}));return v.position.copy(p.position),s.add(p,v),s}setMode(t){this.activeMode&&this.activeMode.dispose&&this.activeMode.dispose(),this.clearModeRoot(),this.clearParticles(),this.shakeAmp=0,this.fovOffset=0,this.hitStop=0,this.baseFov=62,this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.keys.clear(),this.activeMode=t,this.activeMode&&this.activeMode.init&&this.activeMode.init(this.modeRoot)}clearModeRoot(){for(;this.modeRoot.children.length;){const t=this.modeRoot.children[0];this.modeRoot.remove(t),t.traverse(e=>{if(e.geometry&&e.geometry!==this.sharedShardGeo&&e.geometry!==this.sharedSparkGeo&&e.geometry.dispose(),e.material){const n=Array.isArray(e.material)?e.material:[e.material];for(const i of n)i&&typeof i.dispose=="function"&&i.dispose()}})}}start(){if(this._rafId!==null)return;this._lastTime=performance.now();const t=e=>{this._rafId=requestAnimationFrame(t);const n=Math.min(.05,Math.max(.001,(e-this._lastTime)/1e3));this._lastTime=e,this.audio.tick(n),this.host.tick(n),this.onBeforeTick&&this.onBeforeTick(n),this.paused||(this.hitStop>0?this.hitStop=Math.max(0,this.hitStop-n):(this.elapsed+=n,this.activeMode&&this.activeMode.update&&this.activeMode.update(n,this.elapsed),this._updateParticles(n))),this.fovOffset*=Math.pow(.015,n);const i=this.baseFov+this.fovOffset;Math.abs(this.camera.fov-i)>.02&&(this.camera.fov=i,this.camera.updateProjectionMatrix());const s=this.camera.position.clone(),a=this.camera.rotation.z;this.shakeAmp>.002?(this.camera.position.x+=(Math.random()-.5)*this.shakeAmp,this.camera.position.y+=(Math.random()-.5)*this.shakeAmp,this.camera.rotation.z+=(Math.random()-.5)*this.shakeAmp*.08,this.shakeAmp*=Math.pow(.0012,n)):this.shakeAmp=0,this.state.data.settings.bloom?this.composer.render():this.renderer.render(this.scene,this.camera),this.camera.position.copy(s),this.camera.rotation.z=a};this._rafId=requestAnimationFrame(t)}_updateParticles(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.age+=t,n.age>=n.life){this.vfxRoot.remove(n.mesh),n.mat.dispose(),this.particles.splice(e,1);continue}n.vel.y-=n.gravity*t,n.mesh.position.addScaledVector(n.vel,t),n.mesh.rotation.x+=n.rot.x*t,n.mesh.rotation.y+=n.rot.y*t,n.mesh.rotation.z+=n.rot.z*t;const i=1-n.age/n.life;n.mat.opacity=i,n.mesh.scale.multiplyScalar(.992)}}}function nr(r,t=.22){if(!Number.isFinite(r))return 0;const e=Math.abs(r);if(e<=t)return 0;const n=(e-t)/(1-t);return Math.sign(r)*Math.min(1,n)}function wg(r,t,e=36){const n=Math.abs(r),i=Math.abs(t);return Math.max(n,i)<e?null:n>=i?r>0?"right":"left":t<0?"up":"down"}class Eg{constructor(t,e){this.engine=t,this.app=e,this.deckEl=document.getElementById("touch-deck"),this.padBadge=document.getElementById("hud-pad-badge"),this.currentModeKey="",this.heldVirtualKeys=new Set,this.prevButtons=[],this.prevStickX=0,this.connectedPadIndex=-1,this.swipeStart=null,this._bindSwipe(),this._bindGamepadEvents(),this.refreshVisibility()}isTouchDevice(){var t;return typeof window>"u"?!1:((t=window.matchMedia)==null?void 0:t.call(window,"(pointer: coarse)").matches)||navigator.maxTouchPoints>0&&window.innerWidth<=1024}shouldShowDeck(){const t=this.engine.state.data.settings.touchDeck,e=this.engine.state.data.mode;return e==="title"||e==="victory"?!1:t==="on"?!0:t==="off"?!1:this.isTouchDevice()}_bindSwipe(){const t=this.engine.canvas;t&&(t.addEventListener("touchstart",e=>{if(e.touches.length!==1)return;const n=e.touches[0];this.swipeStart={x:n.clientX,y:n.clientY,time:performance.now()}},{passive:!0}),t.addEventListener("touchend",e=>{if(!this.swipeStart||!e.changedTouches.length)return;const n=e.changedTouches[0],s=performance.now()-this.swipeStart.time<480?wg(n.clientX-this.swipeStart.x,n.clientY-this.swipeStart.y,34):null;if(this.swipeStart=null,!s||this.engine.paused)return;const a=this.engine.state.data.mode;a==="chase"?s==="left"?this._tapKey("KeyA"):s==="right"?this._tapKey("KeyD"):s==="up"?this._tapKey("Space"):s==="down"&&this._tapKey("KeyE"):a==="boss"&&(s==="left"?this._tapKey("KeyA"):s==="right"?this._tapKey("KeyD"):s==="up"?this._tapKey("Space"):s==="down"&&this._tapKey("KeyS"))},{passive:!0}))}_bindGamepadEvents(){window.addEventListener("gamepadconnected",t=>{this.connectedPadIndex=t.gamepad.index,this._updatePadBadge(!0,t.gamepad.id),this.rumble(.25,.45,110)}),window.addEventListener("gamepaddisconnected",t=>{this.connectedPadIndex===t.gamepad.index&&(this.connectedPadIndex=-1,this._updatePadBadge(!1,""))})}_updatePadBadge(t,e=""){this.padBadge&&(this.padBadge.classList.toggle("hidden",!t),this.padBadge.title=t?`Gamepad connected: ${e}`:"")}rumble(t=.5,e=.4,n=120){if(this.connectedPadIndex<0||!navigator.getGamepads)return;const i=navigator.getGamepads()[this.connectedPadIndex],s=i==null?void 0:i.vibrationActuator;s&&typeof s.playEffect=="function"&&s.playEffect("dual-rumble",{startDelay:0,duration:n,strongMagnitude:Math.min(1,Math.max(0,t)),weakMagnitude:Math.min(1,Math.max(0,e))}).catch(()=>{})}_tapKey(t){if(this.engine.audio.unlock(),this.engine.host.isFmvActive()&&(t==="Space"||t==="Enter")){this.engine.host.skipFmv();return}const e={code:t,preventDefault(){}};this.engine.activeMode&&this.engine.activeMode.onKeyDown&&!this.engine.paused&&this.engine.activeMode.onKeyDown(e)}_setHoldKey(t,e){e?(this.heldVirtualKeys.add(t),this.engine.keys.add(t)):(this.heldVirtualKeys.delete(t),this.engine.keys.delete(t))}releaseAllVirtual(){for(const t of this.heldVirtualKeys)this.engine.keys.delete(t);this.heldVirtualKeys.clear()}refreshVisibility(){if(!this.deckEl)return;const t=this.shouldShowDeck();if(this.deckEl.classList.toggle("hidden",!t),!t){this.releaseAllVirtual();return}const e=this.engine.state.data.mode;e!==this.currentModeKey&&(this.currentModeKey=e,this.releaseAllVirtual(),this._renderDeck(e))}_renderDeck(t){this.deckEl&&(t==="chase"?this.deckEl.innerHTML=`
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
      `,this.deckEl.querySelectorAll("[data-tap]").forEach(e=>{const n=e.dataset.tap;e.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),e.classList.add("pressed"),this._tapKey(n)});const i=()=>e.classList.remove("pressed");e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("pointerleave",i)}),this.deckEl.querySelectorAll("[data-hold]").forEach(e=>{const n=e.dataset.hold;e.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),this.engine.audio.unlock(),e.classList.add("pressed"),this._setHoldKey(n,!0)});const i=()=>{e.classList.remove("pressed"),this._setHoldKey(n,!1)};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("pointerleave",i)}))}tick(t){if(this.refreshVisibility(),!navigator.getGamepads)return;const e=navigator.getGamepads();let n=this.connectedPadIndex>=0?e[this.connectedPadIndex]:null;if(!n){for(const h of e)if(h&&h.connected){n=h,this.connectedPadIndex=h.index,this._updatePadBadge(!0,h.id);break}}if(!n)return;const i=h=>{var d;return!!((d=n.buttons[h])!=null&&d.pressed&&!this.prevButtons[h])},s=h=>{var d;return!!((d=n.buttons[h])!=null&&d.pressed)},a=nr(n.axes[0]||0,.24),o=nr(n.axes[1]||0,.24),l=nr(n.axes[2]||0,.24),c=nr(n.axes[3]||0,.24);if(i(9)&&this.engine.state.data.mode!=="title"&&this.app.togglePause(),this.engine.host.isFmvActive()&&(i(0)||i(1)))this.engine.host.skipFmv();else if(!this.engine.paused){const h=this.engine.state.data.mode;h==="title"&&i(0)?(this.engine.audio.unlock(),this.app.enterFoyer(!0)):h==="foyer"?(this._setHoldKey("KeyW",o<-.25||s(12)),this._setHoldKey("KeyS",o>.25||s(13)),this._setHoldKey("KeyA",a<-.25||s(14)),this._setHoldKey("KeyD",a>.25||s(15)),(Math.abs(l)>.05||Math.abs(c)>.05)&&(this.engine.pointer.x=Math.max(-1,Math.min(1,l)),this.engine.pointer.y=Math.max(-1,Math.min(1,-c)))):h==="chase"?((a<-.55&&this.prevStickX>=-.55||i(14))&&this._tapKey("KeyA"),(a>.55&&this.prevStickX<=.55||i(15))&&this._tapKey("KeyD"),(i(0)||i(12))&&this._tapKey("Space"),(i(2)||i(5)||i(7))&&this._tapKey("KeyE")):h==="escape"?(this._setHoldKey("KeyW",o<-.22||s(12)),this._setHoldKey("KeyS",o>.22||s(13)),this._setHoldKey("KeyA",a<-.22||s(14)),this._setHoldKey("KeyD",a>.22||s(15)),this._setHoldKey("ShiftLeft",s(4)||s(6)),this.engine.activeMode&&typeof this.engine.activeMode.yaw=="number"&&Math.abs(l)>.05&&(this.engine.activeMode.yaw-=l*2.8*t),(i(0)||i(2)||i(5))&&this._tapKey("Space")):h==="boss"?((i(4)||i(2)||i(14))&&this._tapKey("KeyA"),(i(0)||i(12)||i(13))&&this._tapKey("KeyS"),(i(5)||i(1)||i(15))&&this._tapKey("KeyD"),(i(3)||i(6)||i(7))&&this._tapKey("Space")):h==="puzzle"&&(i(3)&&this._tapKey("KeyH"),(i(2)||i(5))&&this._tapKey("KeyE"),i(1)&&this._tapKey("KeyR"),i(0)&&this._tapKey("Space"))}this.prevStickX=a,this.prevButtons=n.buttons.map(h=>!!h.pressed)}}function Xl(r,t){const e=r*.5,n=t*.5,i=-n+t*.57,s=new Ki;s.moveTo(-e,-n),s.lineTo(e,-n),s.lineTo(e,i);const a=20;for(let o=1;o<=a;o++){const l=o/a,h=Math.min(1,Math.max(0,(1-Math.pow(l,1.65))*(1+.12*Math.sin(l*Math.PI))))*e,d=i+l*(n-i);s.lineTo(h,d)}for(let o=a-1;o>=0;o--){const l=o/a,h=-Math.min(1,Math.max(0,(1-Math.pow(l,1.65))*(1+.12*Math.sin(l*Math.PI))))*e,d=i+l*(n-i);s.lineTo(h,d)}return s.closePath(),s}function Yl(r,t,e=0){const n=r*.5,i=t*.5,s=-i+t*.57,a=[],o=16;a.push(new R(-n,-i,e)),a.push(new R(-n,s*.4,e));for(let l=0;l<=o;l++){const c=l/o,h=Math.min(1,Math.max(0,(1-Math.pow(c,1.65))*(1+.12*Math.sin(c*Math.PI))));a.push(new R(-h*n,s+c*(i-s),e))}for(let l=o-1;l>=0;l--){const c=l/o,h=Math.min(1,Math.max(0,(1-Math.pow(c,1.65))*(1+.12*Math.sin(c*Math.PI))));a.push(new R(h*n,s+c*(i-s),e))}return a.push(new R(n,s*.4,e)),a.push(new R(n,-i,e)),new un(a,!1,"centripetal",.25)}function Tg(r,t,e){const n=r.attributes.position,i=new Float32Array(n.count*2);for(let s=0;s<n.count;s++)i[s*2]=(n.getX(s)+t*.5)/t,i[s*2+1]=(n.getY(s)+e*.5)/e;r.setAttribute("uv",new Xe(i,2))}class ql{constructor(t,{isTitleBackdrop:e=!1,onSelectWing:n,onEnterFinalVault:i}={}){this.engine=t,this.isTitleBackdrop=e,this.onSelectWing=n,this.onEnterFinalVault=i,this.portals=[],this.vaultDoor=null,this.shadersToTick=[],this.godRays=[],this.sentinels=[],this.flames=[],this.flameSprites=[],this.chandeliers=[],this.dustPoints=null,this.eyeGroup=null,this.hoveredWing=null,this.glideTarget=null,this.glideProgress=0,this.camPos=new R(0,4.15,14),this.camYaw=0,this.camPitch=.05,this.tooltipEl=document.getElementById("foyer-tooltip")}init(t){this.root=t;const e=this.engine.pbr;this.engine.scene.background=new Dt(262667),this.engine.scene.fog=new Ze(459285,.0145),this.engine.baseFov=this.isTitleBackdrop?56:60;const n=new Mr(4924074,1443108,.72);t.add(n);const i=new vu(16766080,185,52,Math.PI*.42,.58,1.25);i.position.set(0,16.5,9.5),i.target.position.set(0,2,-4.5),t.add(i,i.target);const s=new se(16758861,54,30,1.5);s.position.set(-7.6,10.6,2.4);const a=new se(16758861,54,30,1.5);a.position.set(7.6,10.6,2.4),t.add(s,a);const o=new se(35071,46,38,1.45);o.position.set(-14,7.8,-5.5);const l=new se(11534591,48,40,1.4);l.position.set(0,13,-14.5);const c=new se(16711816,42,38,1.45);c.position.set(14,7.8,-5.5),t.add(o,l,c);const h=e.carvedGold({repeatX:2,repeatY:2,emissiveIntensity:.14}),d=e.carvedGold({repeatX:6,repeatY:1,emissiveIntensity:.14}),u=e.burnishedGold({emissiveIntensity:.15,roughness:.18}),f=e.obsidianMasonry({repeatX:2,repeatY:6,emissiveIntensity:.14}),p=e.obsidianMarble({repeatX:2,repeatY:2,emissiveIntensity:.16}),v=e.royalVelvet({color:5636122,sheenColor:16720486,emissive:1900552,emissiveIntensity:.25}),g=this.engine.loadTexture("./assets/pbr/foyer_cathedral_backdrop.jpg"),m=new D(new Gt(28.5,28.5,29.5,48,1,!0,Math.PI*.56,Math.PI*.88),new Ft({map:g,color:14471167,side:Be,fog:!1}));m.position.set(0,11.4,-1.2),t.add(m);const y=e.corridorGothicWall({repeatX:2,repeatY:1,emissiveIntensity:1.05});for(const Y of[-1,1]){const nt=new D(new ye(24,15.5),y);nt.position.set(Y*20.5,7.4,2.8),nt.rotation.y=Y*-Math.PI*.42,t.add(nt)}const x=xn({tileScale:.46,accentA:P.cyan,accentB:P.ultraviolet,pulseSpeed:.85});this.shadersToTick.push(x);const _=new D(new _s(30,72),x);_.rotation.x=-Math.PI/2,_.receiveShadow=!0,t.add(_);for(const[Y,nt]of[[4.35,4.44],[6.8,6.86],[10.4,10.46]]){const dt=new D(new sn(Y,nt,72),u);dt.rotation.x=-Math.PI/2,dt.position.set(0,.015,-1.6),t.add(dt)}for(let Y=0;Y<12;Y++){const nt=Y/12*Math.PI*2,dt=new D(new ye(.055,6),u);dt.rotation.x=-Math.PI/2,dt.rotation.z=-nt,dt.position.set(Math.sin(nt)*7.4,.014,-1.6+Math.cos(nt)*7.4),t.add(dt)}const I=[[4.25,4.55,.16,.08],[3.65,3.92,.18,.25],[3.15,3.38,.16,.42]];for(const[Y,nt,dt,Tt]of I){const $=new D(new Gt(Y,nt,dt,48),p);$.position.set(0,Tt,-1.6),$.receiveShadow=!0;const V=new D(new Yt(Y+.02,.042,12,64),u);V.rotation.x=Math.PI/2,V.position.set(0,Tt+dt*.5,-1.6),t.add($,V)}for(let Y=0;Y<6;Y++){const nt=Y/6*Math.PI*2+Math.PI/6,dt=Math.cos(nt)*4.05,Tt=Math.sin(nt)*4.05-1.6,$=new D(new Gt(.11,.19,.58,10),h);$.position.set(dt,.45,Tt);const V=new D(new Gt(.24,.1,.16,12),u);V.position.set(dt,.78,Tt);const A=e.makeGlowSprite(16763750,.92,.85);A.position.set(dt,1.02,Tt),A.userData={baseScale:.92,phase:Y*1.3},this.flameSprites.push(A),t.add($,V,A)}const E=[.08,.18,.28,.38,.62,.72,.82,.92].map(Y=>Math.PI*Y);for(let Y=0;Y<E.length;Y++){const nt=E[Y],dt=17.6,Tt=Math.cos(nt)*dt,$=-Math.sin(nt)*dt+1.4,V=new Kt;V.position.set(Tt,0,$);const A=new D(new Gt(.54,.68,19.2,16),f);A.position.y=9.6,V.add(A);for(let ft=0;ft<4;ft++){const C=ft/4*Math.PI*2+Math.PI/4,S=new D(new Gt(.065,.075,18.2,8),u);S.position.set(Math.cos(C)*.58,9.5,Math.sin(C)*.58),V.add(S)}const yt=new D(new Gt(.84,1.04,1.25,8),h);yt.position.y=.62;const it=new D(new Gt(1.18,.6,1.15,8),h);it.position.y=18.6;const gt=new D(new Yt(.68,.07,10,20),u);gt.rotation.x=Math.PI/2,gt.position.y=6.2,V.add(yt,it,gt),t.add(V);const lt=new un([new R(Tt,18.6,$),new R(Tt*.62,22.8,$*.62-.5),new R(0,25,-1.6)]),Pt=new D(new je(lt,20,.16,8,!1),d);t.add(Pt)}const T=this.engine.loadTexture("./assets/plates/foyer_rose_window.jpg"),L=new D(new _s(6.8,72),new Ft({map:T,color:16051455}));L.position.set(0,12.2,-16.8),t.add(L);const b=new D(new Yt(7.05,.42,20,72),d);b.position.copy(L.position);const M=new D(new Yt(6.65,.14,14,72),u);M.position.set(0,12.2,-16.6);const F=e.makeGlowSprite(8139775,18.5,.18);F.position.set(0,12.2,-17.1),t.add(b,M,F);const H=[[16765562,.085,-3.6,-.18],[4491519,.075,-1.2,-.06],[11814143,.075,1.2,.06],[16765562,.085,3.6,.18]];for(const[Y,nt,dt,Tt]of H){const $=Zc(Y,nt);this.godRays.push($);const V=new D(new ye(5.6,24),$);V.position.set(dt,8.2,-7.8),V.rotation.x=-.6,V.rotation.z=Tt,t.add(V)}const z=[new k(.055,0),new k(.04,.15),new k(.065,.45),new k(.032,.78),new k(.052,1.05)],K=new Nn(z,8);for(const Y of[-1,1]){const dt=[],Tt=[];for(let A=0;A<20;A++){const yt=A/19,it=Math.PI*(.14+yt*.355),gt=14.3-yt*2.15,lt=Y*Math.cos(it)*gt,Pt=-Math.sin(it)*gt+1.6,ft=yt*6.9+.2,C=Y*(it-Math.PI/2),S=new D(new Bt(2.75,.44,1.22),p);S.position.set(lt,ft,Pt),S.rotation.y=C,t.add(S);const B=new D(new Bt(2.8,.06,.08),u);B.position.set(lt,ft+.21,Pt),B.rotation.y=C,B.translateZ(.59),t.add(B);const tt=new D(new Bt(1.38,.465,1.25),v);tt.position.set(lt,ft+.005,Pt),tt.rotation.y=C,t.add(tt);const st=new D(new Gt(.022,.022,1.54,6),u);st.position.set(lt,ft+.245,Pt),st.rotation.y=C,st.rotation.z=Math.PI/2,t.add(st);const Z=lt-Y*Math.cos(it)*1.18,At=Pt+Math.sin(it)*1.18,_t=lt+Y*Math.cos(it)*1.18,bt=Pt-Math.sin(it)*1.18;if(dt.push(new R(Z,ft+1.24,At)),Tt.push(new R(_t,ft+1.24,bt)),A%2===0||A===19){const Vt=new D(K,u);Vt.position.set(Z,ft+.2,At),t.add(Vt)}if(A===0){const Vt=new D(new Gt(.16,.22,1.45,10),h);Vt.position.set(Z,ft+.72,At);const ct=e.makeGlowSprite(16764526,.95,.9);ct.position.set(Z,ft+1.62,At),ct.userData={baseScale:.95,phase:Y*2.1},this.flameSprites.push(ct),t.add(Vt,ct)}}const $=new D(new je(new un(dt),36,.068,10,!1),u),V=new D(new je(new un(Tt),36,.062,10,!1),u);t.add($,V)}const Q=new D(new Bt(10.6,.68,3.8),p);Q.position.set(0,7.05,-12);const j=new D(new Bt(11,.24,4.1),d);j.position.set(0,7.45,-12);const rt=new D(new Bt(10.8,.11,.16),u);rt.position.set(0,8.48,-10.12),t.add(Q,j,rt);for(let Y=-5;Y<=5;Y++){const nt=new D(K,u);nt.position.set(Y*1,7.46,-10.12),t.add(nt)}const q=this.engine.state.allSealsBroken(),pt=this.engine.buildEyeOfVorath(1.62,{irisA:q?P.emerald:P.crimson,irisB:q?P.gold:P.ultraviolet});pt.position.set(0,10.1,-13.1),pt.userData.isVaultDoor=!0,t.add(pt),this.vaultDoor=pt,this.shadersToTick.push(pt.userData.eyeMat,pt.userData.oilMat),Ce.forEach((Y,nt)=>{const Tt=this.engine.state.data.sealsBroken.includes(Y.id)?P.gold:Y.accent,$=new D(new ue(.25,0),e.facetedCrystal({color:Tt,opacity:.96,emissive:Tt,emissiveIntensity:.95}));$.position.set((nt-(Ce.length-1)/2)*1.56,8.85,-10.12),$.userData.phase=nt*1.4,this.flames.push($);const V=e.makeGlowSprite(Tt,.85,.55);V.position.copy($.position),V.userData={baseScale:.85,phase:nt*1.7},this.flameSprites.push(V),t.add($,V)}),this.eyeGroup=this.engine.buildEyeOfVorath(1.38,{irisA:P.cyan,irisB:P.magenta}),this.eyeGroup.position.set(0,3.38,-1.6),t.add(this.eyeGroup),this.shadersToTick.push(this.eyeGroup.userData.eyeMat,this.eyeGroup.userData.oilMat);const vt=3.22,mt=5.08,zt=Xl(vt-.06,mt-.08),Jt=new yo(zt,24);Tg(Jt,vt-.06,mt-.08);const et=Yl(vt+.04,mt+.04,.06),X=Yl(vt+.44,mt+.44,.02),ht=new je(et,56,.085,12,!1),ot=new je(X,56,.145,14,!1);this.portals=[];for(const Y of Ce){const nt=new Kt;nt.position.set(Y.portalPos[0],Y.portalPos[1]+.08,Y.portalPos[2]),nt.rotation.y=Y.portalRotY,nt.add(new D(ot,h)),nt.add(new D(ht,u));const dt=new ji(Xl(vt+.56,mt+.52),{depth:.36,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2});dt.translate(0,0,-.44),nt.add(new D(dt,f));for(const st of[-1,1]){const Z=st*(vt*.5+.25),At=new D(new Gt(.15,.2,mt*.62,12),f);At.position.set(Z,-mt*.19,.06);const _t=new D(new Gt(.28,.16,.28,8),u);_t.position.set(Z,mt*.12,.06);const bt=new D(new Gt(.22,.29,.32,8),h);bt.position.set(Z,-mt*.48,.06),nt.add(At,_t,bt);const Vt=new D(new Gt(.03,.03,.34,6),u);Vt.rotation.x=Math.PI/2,Vt.position.set(Z,mt*.14,.24);const ct=new D(new Gt(.09,.04,.14,8),u);ct.position.set(Z,mt*.16,.39);const Ct=new D(new Gt(.032,.036,.22,8),new me({color:16773058,emissive:16755234,emissiveIntensity:.35,roughness:.6}));Ct.position.set(Z,mt*.2,.39),nt.add(Vt,ct,Ct);const Ut=e.makeGlowSprite(16765030,.68,.92);Ut.position.set(Z,mt*.255,.41),Ut.userData={baseScale:.68,phase:Y.portalPos[0]*.7+st*1.9},this.flameSprites.push(Ut),nt.add(Ut);const Ht=new D(new ue(.08,0),e.facetedCrystal({color:Y.accent,opacity:.95,emissive:Y.accent,emissiveIntensity:.9}));Ht.position.set(Z,mt*.12,.24),nt.add(Ht)}const Tt=mt*.5+.28,$=new D(new hn(.17,.72,6),u);$.position.set(0,Tt+.32,.04);const V=new D(new Yt(.2,.045,8,16),u);V.position.set(0,Tt+.04,.06);const A=new D(new ue(.2,0),e.facetedCrystal({color:Y.accent,opacity:.96,emissive:Y.accent,emissiveIntensity:1}));A.position.set(0,Tt+.04,.14);const yt=e.makeGlowSprite(Y.accent,.85,.52);yt.position.set(0,Tt+.04,.18),yt.userData={baseScale:.85,phase:Y.portalPos[0]},this.flameSprites.push(yt),nt.add($,V,A,yt);const it=new D(new Bt(vt+1.18,.22,1.38),p);it.position.set(0,-mt*.5-.15,.16);const gt=new D(new Bt(vt+.86,.14,1.04),h);gt.position.set(0,-mt*.5+.01,.12),nt.add(it,gt);const lt=this.engine.loadTexture(Y.mural),Pt=new D(Jt,new Ft({map:lt,color:16777215}));Pt.position.z=-.04,nt.add(Pt);const ft=this.engine.loadVideoTexture(Y.fmv,Y.mural),C=this.engine.state.data.sealsBroken.includes(Y.id),S=Mg(ft,Y.accent);S.uniforms.uCleared.value=C?1:0,this.shadersToTick.push(S);const B=new D(new ye(vt,mt),S);B.position.z=.01,B.userData={wing:Y,holoMat:S,group:nt},nt.add(B);const tt=new se(Y.accent,11,8.5,1.9);if(tt.position.set(0,.2,1.45),nt.add(tt),C){const st=new D(new Yt(1.12,.045,12,48),u);st.position.set(0,.15,.18),nt.add(st)}t.add(nt),this.portals.push({wing:Y,mesh:B,holoMat:S,group:nt,hoverVal:0})}for(const Y of[-7.6,7.6]){const nt=new Kt;nt.position.set(Y,11.4,2.2);const dt=new D(new Gt(.038,.038,12,8),u);dt.position.y=6.2;const Tt=new D(new Gt(.1,.18,2.4,12),h);Tt.position.y=.4;const $=new D(new ue(.28,0),e.facetedCrystal({color:16766720,opacity:.92,emissive:16750848,emissiveIntensity:.45}));$.position.y=-.95,nt.add(dt,Tt,$);for(const[V,A,yt]of[[2.15,-.1,8],[1.28,.85,6]]){const it=new D(new Yt(V,.072,12,40),h);it.rotation.x=Math.PI/2,it.position.y=A,nt.add(it);for(let gt=0;gt<yt;gt++){const lt=gt/yt*Math.PI*2,Pt=Math.cos(lt)*V,ft=Math.sin(lt)*V,C=new D(new Gt(.02,.02,V,6),u);C.position.set(Pt*.5,A+.16,ft*.5),C.rotation.z=Math.PI/2,C.rotation.y=-lt,nt.add(C);const S=new D(new Gt(.038,.044,.34,8),new me({color:16773316,emissive:16755234,emissiveIntensity:.3,roughness:.65}));S.position.set(Pt,A+.22,ft),nt.add(S);const B=e.makeGlowSprite(16765552,.72,.92);B.position.set(Pt,A+.48,ft),B.userData={baseScale:.72,phase:gt*1.1+Y+A},this.flameSprites.push(B),nt.add(B)}}t.add(nt),this.chandeliers.push(nt)}for(const Y of[-1,1]){const nt=this.engine.buildOilSlickSkeleton({scale:1.12,eyeColor:Y<0?P.cyan:P.magenta,withScythe:!0,capeColor:Y<0?P.cobalt:P.ultraviolet});nt.position.set(Y*6.85,.72,2.75),nt.rotation.y=Y*-.52,t.add(nt),this.sentinels.push({mesh:nt,side:Y,baseY:.72}),this.shadersToTick.push(nt.userData.oilMat)}this.dustPoints=e.makeDustField({count:260,spreadX:34,spreadY:18,spreadZ:28,zOffset:-2,size:.34,opacity:.62,colors:[16765552,16755251,16770723,55551,10306815]}),t.add(this.dustPoints),this.tooltipEl&&this.tooltipEl.classList.remove("visible")}triggerGlideToWing(t){this.glideTarget||(this.glideTarget={type:"wing",wing:t,from:this.engine.camera.position.clone(),to:new R(t.portalPos[0]*.78,t.portalPos[1]+.15,t.portalPos[2]+1.4),lookAt:new R(t.portalPos[0],t.portalPos[1],t.portalPos[2]-2)},this.glideProgress=0,this.engine.audio.playSfx("burst",{volume:.65}),this.engine.kickFov(16),this.engine.flashScreen("rgba(0, 240, 255, 0.36)",260),this.tooltipEl&&this.tooltipEl.classList.remove("visible"))}onPointerMove(t,e){if(this.isTitleBackdrop||this.glideTarget)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const n=this.portals.map(s=>s.mesh),i=this.engine.raycaster.intersectObjects(n,!1);if(i.length){const s=i[0].object.userData.wing;if(this.hoveredWing=s,this.engine.canvas.style.cursor="pointer",this.tooltipEl){const a=this.engine.state.data.sealsBroken.includes(s.id),o=this.engine.state.data.wingRanks[s.id];this.tooltipEl.style.borderColor=s.accentHex,this.tooltipEl.innerHTML=`
          <div class="tt-roman" style="color:${s.accentHex}">WING ${s.roman} · ${a?`SEAL BROKEN (${o||"A"})`:"SEAL ACTIVE"}</div>
          <div class="tt-title">${s.name}: ${s.puzzleTitle}</div>
          <div class="tt-sub">${s.subtitle}</div>
          <div class="tt-cta">CLICK TO LAUNCH CORRIDOR CHASE &amp; BOSS</div>
        `,this.tooltipEl.style.left=`${Math.min(window.innerWidth-310,Math.max(20,t.clientX+20))}px`,this.tooltipEl.style.top=`${Math.min(window.innerHeight-150,Math.max(70,t.clientY-24))}px`,this.tooltipEl.classList.add("visible")}}else this.hoveredWing=null,this.engine.canvas.style.cursor="default",this.tooltipEl&&this.tooltipEl.classList.remove("visible")}onPointerDown(t,e){if(this.isTitleBackdrop||this.glideTarget)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const n=this.engine.raycaster.intersectObjects(this.portals.map(i=>i.mesh),!1);if(n.length){this.triggerGlideToWing(n[0].object.userData.wing);return}this.vaultDoor&&this.engine.state.allSealsBroken()&&this.engine.raycaster.intersectObject(this.vaultDoor,!0).length&&this.onEnterFinalVault&&(this.engine.audio.playSfx("portal",{volume:.85}),this.onEnterFinalVault())}onKeyDown(t){if(this.isTitleBackdrop||this.glideTarget)return;const e=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6"].indexOf(t.code);e!==-1&&Ce[e]&&this.triggerGlideToWing(Ce[e])}update(t,e){for(const n of this.shadersToTick)n&&n.uniforms&&n.uniforms.uTime&&(n.uniforms.uTime.value=e);for(const n of this.godRays)n.uniforms.uTime.value=e;for(const n of this.portals){const i=this.hoveredWing&&this.hoveredWing.id===n.wing.id;n.hoverVal+=((i?1:0)-n.hoverVal)*Math.min(1,t*10),n.holoMat.uniforms.uHover.value=n.hoverVal,n.group.scale.setScalar(1+n.hoverVal*.042)}if(this.eyeGroup){if(this.eyeGroup.position.y=3.38+Math.sin(e*1.25)*.16,this.eyeGroup.userData.ringOuter.rotation.z=e*.22,this.eyeGroup.userData.ringTilt.rotation.y=-e*.48,this.engine.state.data.settings.eyeTracking){const n=this.isTitleBackdrop?Math.sin(e*.65)*.48:this.engine.pointer.x,i=this.isTitleBackdrop?Math.cos(e*.48)*.32:this.engine.pointer.y;this.eyeGroup.rotation.y+=(n*.4-this.eyeGroup.rotation.y)*Math.min(1,t*6),this.eyeGroup.rotation.x+=(-i*.22-this.eyeGroup.rotation.x)*Math.min(1,t*6),this.eyeGroup.userData.eyeMat.uniforms.uLook.value.set(n,i)}this.eyeGroup.userData.eyeMat.uniforms.uPupilScale.value=.96+Math.sin(e*2.2)*.07}this.vaultDoor&&(this.vaultDoor.userData.ringOuter.rotation.z=-e*.32,this.vaultDoor.userData.ringTilt.rotation.x=.42+Math.sin(e*.9)*.22);for(const n of this.sentinels)n.mesh.position.y=n.baseY+Math.sin(e*1.55+n.side)*.12,n.mesh.rotation.y=n.side*-.52+Math.sin(e*.55+n.side)*.1,n.mesh.userData.heart&&(n.mesh.userData.heart.rotation.y=e*2.6);for(let n=0;n<this.chandeliers.length;n++)this.chandeliers[n].rotation.y=e*(n===0?.05:-.05),this.chandeliers[n].rotation.z=Math.sin(e*.6+n*2)*.015;for(const n of this.flames){const i=n.userData.phase||0;n.rotation.y=e*1.6+i;const s=.94+Math.sin(e*4.5+i)*.08;n.scale.setScalar(s)}for(const n of this.flameSprites){const i=n.userData.phase||0,s=n.userData.baseScale||.75,a=.9+Math.sin(e*9.2+i)*.07+Math.cos(e*17.3+i*1.7)*.04;n.scale.set(s*a,s*(a*1.06),1)}if(this.dustPoints&&(this.dustPoints.rotation.y=e*.018,this.dustPoints.position.y=Math.sin(e*.35)*.28),this.glideTarget){this.glideProgress=Math.min(1,this.glideProgress+t*1.95);const n=1-Math.pow(1-this.glideProgress,3);if(this.engine.camera.position.lerpVectors(this.glideTarget.from,this.glideTarget.to,n),this.engine.camera.lookAt(this.glideTarget.lookAt),this.glideProgress>=1){const i=this.glideTarget.wing;this.glideTarget=null,this.onSelectWing&&this.onSelectWing(i)}return}if(this.isTitleBackdrop){const n=Math.sin(e*.2)*.36,i=14+Math.cos(e*.28)*1.1;this.engine.camera.position.set(Math.sin(n)*i,4.35+Math.sin(e*.38)*.5,Math.cos(n)*i-.3),this.engine.camera.lookAt(0,5.2,-6.5)}else{const n=6.5*t;(this.engine.keys.has("KeyW")||this.engine.keys.has("ArrowUp"))&&(this.camPos.z-=n),(this.engine.keys.has("KeyS")||this.engine.keys.has("ArrowDown"))&&(this.camPos.z+=n),(this.engine.keys.has("KeyA")||this.engine.keys.has("ArrowLeft"))&&(this.camPos.x-=n),(this.engine.keys.has("KeyD")||this.engine.keys.has("ArrowRight"))&&(this.camPos.x+=n),this.camPos.x=Math.max(-7.5,Math.min(7.5,this.camPos.x)),this.camPos.z=Math.max(4.8,Math.min(14.6,this.camPos.z));const i=-this.engine.pointer.x*.3,s=this.engine.pointer.y*.13;this.camYaw+=(i-this.camYaw)*Math.min(1,t*4.5),this.camPitch+=(s-this.camPitch)*Math.min(1,t*4.5),this.engine.camera.position.set(this.camPos.x+this.engine.pointer.x*.65,4.15+Math.sin(e*1.05)*.06,this.camPos.z);const a=Math.sin(this.camYaw)*-14+this.camPos.x*.35,o=4.65+this.camPitch*9.5;this.engine.camera.lookAt(a,o,-8.5)}}dispose(){this.engine.canvas.style.cursor="default",this.tooltipEl&&this.tooltipEl.classList.remove("visible")}}const ei=[-3.1,0,3.1];class Ag{constructor(t,e,{onComplete:n}={}){this.engine=t,this.wing=e,this.onComplete=n,this.diff=t.state.getDifficulty(),this.duration=this.diff.chaseDuration,this.speed=this.diff.chaseSpeed,this.timeLeft=this.duration,this.laneIndex=1,this.playerX=0,this.jumpY=0,this.jumpVel=0,this.hitsTaken=0,this.parries=0,this.bonusSeconds=0,this.invuln=0,this.finished=!1,this.arches=[],this.obstacles=[],this.wards=[],this.speedLines=[],this.shaders=[],this.spawnTimer=.85,this.endEye=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t;const e=this.engine.pbr;this.engine.scene.background=new Dt(328205),this.engine.scene.fog=new Ze(721434,.0155),this.engine.baseFov=76,t.add(new Mr(5974220,1705510,.72));const n=new se(16765562,78,48,1.35);n.position.set(0,4.6,4.5),t.add(n);const i=new se(this.wing.accent,44,42,1.45);i.position.set(0,6.2,-16),t.add(i);const s=new se(P.gold,90,98,1.2);s.position.set(0,8,-56),t.add(s),this.floorMat=xn({tileScale:.38,accentA:this.wing.accent,accentB:this.wing.secondary,pulseSpeed:2.2}),this.shaders.push(this.floorMat);const a=new D(new ye(14.6,146),this.floorMat);a.rotation.x=-Math.PI/2,a.position.set(0,0,-56),t.add(a);const o=e.obsidianMasonry({repeatX:3,repeatY:22,emissiveIntensity:.12}),l=new D(new ye(14.6,146),o);l.rotation.x=Math.PI/2,l.position.set(0,11.4,-56),t.add(l);const c=e.burnishedGold({emissiveIntensity:.35,roughness:.14}),h=new Ft({color:this.wing.accent,transparent:!0,opacity:.52});for(let y=0;y<3;y++){const x=new D(new Bt(.085,.03,134),y===1?c:h);x.position.set(ei[y],.02,-55),t.add(x)}const d=e.carvedGold({repeatX:4,repeatY:1,emissiveIntensity:.14}),u=e.burnishedGold({emissiveIntensity:.16,roughness:.16}),f=e.corridorGothicWall({repeatX:1,repeatY:1,emissiveIntensity:1.55}),p=e.obsidianMasonry({repeatX:1,repeatY:4,emissiveIntensity:.14}),v=new un([new R(-6.2,8.2,0),new R(-3.8,10.6,0),new R(0,11.6,0),new R(3.8,10.6,0),new R(6.2,8.2,0)]),g=new je(v,26,.24,10,!1),m=16;for(let y=0;y<m;y++){const x=new Kt,_=-y*8;x.position.z=_;for(const T of[-1,1]){const L=new D(new Gt(.44,.56,9.6,12),p);L.position.set(T*6.25,4.8,0),x.add(L);const b=new D(new Gt(.76,.46,.65,8),d);b.position.set(T*6.25,8.6,0);const M=new D(new Bt(1.15,.72,1.15),d);M.position.set(T*6.25,.36,0),x.add(b,M);const F=new D(new ye(8.1,10.2),f);if(F.position.set(T*6.65,5,-4),F.rotation.y=T*-Math.PI/2,x.add(F),y%2===0){const H=e.makeGlowSprite(16764518,1.45,.78);H.position.set(T*5.65,4.4,.15),x.add(H)}}const I=new D(g,d);x.add(I);const E=new D(new ue(.32,0),u);E.position.set(0,11.45,0),x.add(E),t.add(x),this.arches.push(x)}for(let y=0;y<42;y++){const x=new D(new Bt(.025,.025,3.6+Math.random()*4.5),new Ft({color:y%3===0?16766832:y%2===0?P.cyan:this.wing.accent,transparent:!0,opacity:.48})),_=Math.random()*Math.PI*2,I=4.6+Math.random()*2.4;x.position.set(Math.cos(_)*I,4.4+Math.sin(_)*3.4,-Math.random()*90),t.add(x),this.speedLines.push(x)}this.endEye=this.engine.buildEyeOfVorath(4.2,{irisA:this.wing.accent,irisB:this.wing.secondary}),this.endEye.position.set(0,4.8,-112),t.add(this.endEye),this.shaders.push(this.endEye.userData.eyeMat,this.endEye.userData.oilMat),this.runnerMarker=new D(new sn(.55,.78,24),new Ft({color:P.cyan,side:_e})),this.runnerMarker.rotation.x=-Math.PI/2,this.runnerMarker.position.set(0,.08,-2.5),t.add(this.runnerMarker),this._spawnWave(-38,"ward_and_door"),this._spawnWave(-66,"pendulum"),this._spawnWave(-92,"skeleton"),this._renderSubHud(),this.engine.audio.playMusic("action"),this.engine.host.taunt("chaseStart",{cooldown:.5,mood:"intro",duration:3.6})}_spawnWave(t=-98,e=null){const n=["door","pendulum","scythe","skeleton","ward_and_door"],i=e||n[Math.floor(Math.random()*n.length)];if(i==="door"||i==="ward_and_door"){const s=Math.floor(Math.random()*3);for(let a=0;a<3;a++){if(a===s)continue;const o=new Kt,l=new D(new Bt(2.58,5.4,.55),this.engine.pbr.obsidianMasonry({repeatX:1,repeatY:2,emissive:3801104,emissiveIntensity:.45}));l.position.y=2.7;const c=this.engine.pbr.carvedGold({repeatX:2,repeatY:3,emissive:5570577,emissiveIntensity:.25}),h=new D(new Bt(.18,5.52,.68),c);h.position.set(-1.32,2.7,0);const d=h.clone();d.position.x=1.32;const u=new D(new Bt(2.86,.24,.72),c);u.position.set(0,5.42,0);const f=new D(new ue(.38,0),this.engine.pbr.facetedCrystal({color:P.crimson,opacity:.96,emissive:P.crimson,emissiveIntensity:1.1}));f.position.set(0,2.6,.42);const p=this.engine.pbr.makeGlowSprite(P.crimson,1.55,.65);p.position.copy(f.position),o.add(l,h,d,u,f,p),o.position.set(ei[a],0,t),this.root.add(o),this.obstacles.push({kind:"lane_block",lane:a,mesh:o,hit:!1})}(i==="ward_and_door"||Math.random()<.55)&&this._spawnWard(s,t-3)}else if(i==="scythe"){const s=new Kt,a=new D(new Bt(10.6,.36,.55),new Ft({color:P.acidLime}));a.position.y=1.05;const o=new D(new Bt(10.8,.14,.72),new Ft({color:P.opticWhite}));o.position.y=1.05,s.add(a,o),s.position.set(0,0,t),this.root.add(s),this.obstacles.push({kind:"low_scythe",mesh:s,hit:!1})}else if(i==="pendulum"){const s=new Kt;s.position.set(0,9.6,t);const a=new D(new Gt(.09,.09,7.6,12),this.engine.pbr.carvedGold({repeatX:1,repeatY:6}));a.position.y=-3.8;const o=new Ki;o.moveTo(-1.65,.45),o.quadraticCurveTo(0,-.78,1.65,.45),o.quadraticCurveTo(.85,.02,0,.58),o.quadraticCurveTo(-.85,.02,-1.65,.45);const l=new ji(o,{depth:.08,bevelEnabled:!0,bevelThickness:.04,bevelSize:.03,bevelSegments:2});l.translate(0,0,-.04);const c=new D(l,this.engine.pbr.dichroicArmor({sheenColor:P.crimson}));c.position.y=-7.55;const h=new D(new Yt(1.52,.045,8,28,Math.PI*.72),new Ft({color:P.crimson}));h.position.y=-6.78,h.rotation.z=Math.PI*1.14,s.add(a,c,h),this.root.add(s),this.obstacles.push({kind:"pendulum",mesh:s,phase:Math.random()*Math.PI*2,swingSpeed:2.8,hit:!1}),Math.random()<.65&&this._spawnWard(Math.floor(Math.random()*3),t-6)}else if(i==="skeleton"){const s=Math.floor(Math.random()*3),a=this.engine.buildOilSlickSkeleton({scale:1.45,eyeColor:P.crimson,withScythe:!0,capeColor:this.wing.secondary});a.position.set(ei[s],.25,t),this.root.add(a),this.shaders.push(a.userData.oilMat),this.obstacles.push({kind:"lane_block",lane:s,mesh:a,hit:!1});const o=(s+1+Math.floor(Math.random()*2))%3;this._spawnWard(o,t)}}_spawnWard(t,e){const n=new Kt,i=new D(new ue(.95,0),new Ft({color:P.cyan})),s=new D(new Yt(1.28,.08,8,28),new Ft({color:P.gold}));n.add(i,s),n.position.set(ei[t],2.55,e),i.userData.wardRef=n,this.root.add(n),this.wards.push({lane:t,mesh:n,prism:i,halo:s,shattered:!1})}_tryParryNearest(t=null){let e=null;if(t)e=this.wards.find(s=>!s.shattered&&s.mesh===t&&s.mesh.position.z>-45);else{let s=-1/0;for(const a of this.wards){if(a.shattered)continue;const o=a.mesh.position.z;o>-28&&o<4.5&&o>s&&(s=o,e=a)}}if(!e)return!1;e.shattered=!0;const n=e.mesh.position.clone();this.root.remove(e.mesh),this.parries++,this.bonusSeconds+=4,this.engine.state.data.parriesTotal++;const i=this.engine.state.addScore(250,1,18);return this.engine.audio.playSfx("slash",{volume:.72,rate:1.15}),this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(n,{color:P.cyan,secondaryColor:P.gold,count:28,speed:11,scale:1.3}),this.engine.addHitStop(.032),this.engine.addShake(.22),this.engine.kickFov(6),this.engine.flashScreen("rgba(0, 240, 255, 0.32)",160),this.engine.spawnFloatingText(`PARRY! +${i} · +4s`,n,"#00F0FF","lg"),this.engine.host.taunt("chaseParry",{cooldown:4.5,mood:"combo"}),this._renderSubHud(),!0}onKeyDown(t){this.finished||(t.code==="KeyA"||t.code==="ArrowLeft"?(this.laneIndex=Math.max(0,this.laneIndex-1),this.engine.audio.playTone(340,.08,"triangle",.12)):t.code==="KeyD"||t.code==="ArrowRight"?(this.laneIndex=Math.min(2,this.laneIndex+1),this.engine.audio.playTone(390,.08,"triangle",.12)):(t.code==="Space"||t.code==="KeyW"||t.code==="ArrowUp")&&this.jumpY<=.05?(t.preventDefault(),this.jumpVel=14.2,this.engine.audio.playTone(520,.14,"sine",.18),this.engine.kickFov(4)):(t.code==="KeyE"||t.code==="KeyF")&&this._tryParryNearest())}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const n=this.wards.filter(s=>!s.shattered).map(s=>s.prism),i=this.engine.raycaster.intersectObjects(n,!1);if(i.length){this._tryParryNearest(i[0].object.userData.wardRef);return}e.x<-.28?this.laneIndex=0:e.x>.28?this.laneIndex=2:this.laneIndex=1,this._tryParryNearest()}_takeHit(t){this.invuln>0||(this.invuln=.85,this.hitsTaken++,this.engine.state.breakCombo(18),this.engine.audio.playSfx("impact",{volume:.9,rate:.85}),this.engine.addHitStop(.065),this.engine.addShake(.68),this.engine.kickFov(-8),this.engine.flashScreen("rgba(255, 17, 51, 0.56)",280),this.engine.spawnBurst(t,{color:P.crimson,secondaryColor:P.gold,count:26,speed:9}),this.engine.spawnFloatingText("IMPACT! COMBO LOST",t,"#FF1133","lg"),this.engine.host.taunt("chaseHit",{cooldown:3.5,mood:"danger"}),this._renderSubHud())}_renderSubHud(){if(!this.hudEl)return;const t=Math.max(0,Math.min(100,(this.duration-this.timeLeft)/this.duration*100));this.hudEl.innerHTML=`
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
    `}update(t,e){if(this.finished)return;this.timeLeft=Math.max(0,this.timeLeft-t),this.invuln=Math.max(0,this.invuln-t);const n=1-this.timeLeft/this.duration,i=this.speed*(1+n*.35);for(const o of this.shaders)o.uniforms.uTime&&(o.uniforms.uTime.value=e);for(const o of this.arches)o.position.z+=i*t,o.position.z>10&&(o.position.z-=128);for(const o of this.speedLines)o.position.z+=i*1.9*t,o.position.z>6&&(o.position.z-=96);this.endEye&&(this.endEye.position.z=-112+Math.pow(n,2.2)*92,this.endEye.userData.ringOuter.rotation.z=e*1.8),this.spawnTimer-=t,this.spawnTimer<=0&&this.timeLeft>2.4&&(this._spawnWave(-102),this.spawnTimer=Math.max(.68,(1.28-n*.32)*this.diff.hazardRate));const a=(ei[this.laneIndex]-this.playerX)*Math.min(1,t*15);this.playerX+=a,(this.jumpY>0||this.jumpVel>0)&&(this.jumpY+=this.jumpVel*t,this.jumpVel-=38*t,this.jumpY<=0&&(this.jumpY=0,this.jumpVel=0)),this.runnerMarker.position.x=this.playerX;for(let o=this.obstacles.length-1;o>=0;o--){const l=this.obstacles[o];l.mesh.position.z+=i*t;const c=l.mesh.position.z;if(l.kind==="pendulum"){const h=Math.sin(e*l.swingSpeed+l.phase)*.62;l.mesh.rotation.z=h;const d=Math.sin(h)*7.6;!l.hit&&c>-.6&&c<1.8&&Math.abs(d-this.playerX)<1.75&&(l.hit=!0,this._takeHit(new R(d,2,0)))}else if(l.kind==="low_scythe"){if(!l.hit&&c>-.6&&c<1.6&&this.jumpY<1.05)l.hit=!0,this._takeHit(new R(this.playerX,1.2,0));else if(!l.hit&&c>=1.6){l.hit=!0;const h=this.engine.state.addScore(120,1,8);this.engine.spawnFloatingText(`VAULT +${h}`,new R(this.playerX,2.5,-2),"#39FF14","sm")}}else l.kind==="lane_block"&&!l.hit&&c>-.7&&c<1.7&&Math.abs(ei[l.lane]-this.playerX)<1.42&&(l.hit=!0,this._takeHit(new R(this.playerX,2.2,0)));c>10&&(this.root.remove(l.mesh),this.obstacles.splice(o,1))}for(let o=this.wards.length-1;o>=0;o--){const l=this.wards[o];if(l.shattered){this.wards.splice(o,1);continue}l.mesh.position.z+=i*t,l.prism.rotation.y=e*4.5,l.prism.rotation.x=e*2.5,l.halo.rotation.z=-e*3.2;const c=l.mesh.position.z;if(c>-1&&c<2.2&&Math.abs(ei[l.lane]-this.playerX)<1.45){this._tryParryNearest(l.mesh);continue}c>9&&(this.root.remove(l.mesh),this.wards.splice(o,1))}if(this.engine.camera.position.set(this.playerX,2.65+this.jumpY+Math.sin(e*15)*.08,2.4),this.engine.camera.lookAt(this.playerX*.65,2.6+this.jumpY*.35,-36),this.engine.camera.rotation.z=-a*.14,this._renderSubHud(),this.timeLeft<=0){this.finished=!0;const o=this.hitsTaken===0;o&&(this.bonusSeconds+=8,this.engine.state.addScore(600,2,25),this.engine.spawnFloatingText("FLAWLESS ENTRY! +8s BOSS TIME",null,"#FFD700","lg")),this.engine.state.data.bonusSeconds=this.bonusSeconds,this.engine.audio.playSfx("burst",{volume:.8}),this.engine.flashScreen("rgba(255, 215, 0, 0.55)",320),this.onComplete&&this.onComplete({parries:this.parries,hitsTaken:this.hitsTaken,bonusSeconds:this.bonusSeconds,flawless:o})}}dispose(){this.hudEl&&(this.hudEl.innerHTML="")}}const ge=4.6,Cg=[[1,1,1,1,1,1,1,1,1],[1,2,0,5,1,5,0,0,1],[1,1,1,4,1,0,1,0,1],[1,5,0,0,0,0,1,5,1],[1,0,1,1,4,1,1,0,1],[1,0,0,5,0,0,4,0,1],[1,1,1,0,1,0,1,1,1],[1,5,0,0,1,0,5,3,1],[1,1,1,1,1,1,1,1,1]],Rg=[[1,1,1,1,1,1,1,1,1,1,1],[1,2,0,5,4,0,0,5,1,0,1],[1,0,1,1,1,0,1,0,1,0,1],[1,5,0,0,1,5,1,0,4,0,1],[1,1,1,0,4,0,1,1,1,5,1],[1,5,0,0,1,0,0,5,0,0,1],[1,0,1,4,1,1,1,0,1,0,1],[1,0,0,5,0,0,4,0,1,5,1],[1,1,1,1,1,0,1,0,0,3,1],[1,1,1,1,1,1,1,1,1,1,1]];class Pg{constructor(t,e,{isFinal:n=!1,onEscaped:i}={}){this.engine=t,this.wing=e,this.isFinal=n,this.onEscaped=i,this.diff=t.state.getDifficulty(),this.grid=(n?Rg:Cg).map(s=>[...s]),this.rows=this.grid.length,this.cols=this.grid[0].length,this.playerPos=new R,this.exitPos=new R,this.reaperPos=new R,this.yaw=-Math.PI/2,this.dashEnergy=100,this.flashCooldown=0,this.reaperStun=0,this.timeLeft=n?58:42,this.shardsCollected=0,this.gatesSmashed=0,this.caughtCount=0,this.finished=!1,this.heartbeatTimer=0,this.isDragging=!1,this.lastDragX=0,this.wallBoxes=[],this.gates=[],this.shards=[],this.shaders=[],this.exitEye=null,this.reaperMesh=null,this.hudEl=document.getElementById("mode-subhud"),this.proximityEl=document.getElementById("stalker-vignette")}_gridToWorld(t,e){return new R(e*ge,0,t*ge)}init(t){this.root=t;const e=this.engine.pbr;this.engine.scene.background=new Dt(393482),this.engine.scene.fog=new Ze(1310994,.046),this.engine.baseFov=72,t.add(new Mr(5570606,1442330,.65)),this.torchLight=new se(16764791,56,26,1.35),t.add(this.torchLight),this.reaperLight=new se(P.crimson,68,24,1.3),t.add(this.reaperLight);const n=this.cols*ge,i=this.rows*ge;this.floorMat=xn({tileScale:.48,accentA:P.crimson,accentB:this.isFinal?P.gold:this.wing.accent,pulseSpeed:2.6}),this.floorMat.uniforms.uDanger.value=.72,this.shaders.push(this.floorMat);const s=new D(new ye(n+10,i+10),this.floorMat);s.rotation.x=-Math.PI/2,s.position.set(n/2-ge/2,0,i/2-ge/2),t.add(s);const a=new D(new ye(n+10,i+10),e.obsidianMasonry({repeatX:this.cols,repeatY:this.rows,emissiveIntensity:.14}));a.rotation.x=Math.PI/2,a.position.set(n/2-ge/2,5.4,i/2-ge/2),t.add(a);const o=e.corridorGothicWall({repeatX:.5,repeatY:1,emissiveIntensity:1.45}),l=e.carvedGold({repeatX:3,repeatY:1,emissiveIntensity:.16}),c=e.burnishedGold({emissiveIntensity:.22,roughness:.16}),h=e.facetedCrystal({color:P.cyan,opacity:.56,emissive:43775,emissiveIntensity:.65}),d=new Bt(ge,5.4,ge),u=new Bt(ge+.08,.26,ge+.08),f=new Gt(.18,.22,5.2,8);let p=[1,1],v=[this.rows-2,this.cols-2];for(let x=0;x<this.rows;x++)for(let _=0;_<this.cols;_++){const I=this.grid[x][_],E=this._gridToWorld(x,_);if(I===1){const T=new D(d,o);T.position.set(E.x,2.7,E.z),t.add(T);const L=new D(u,l);L.position.set(E.x,5.26,E.z);const b=new D(u,l);b.position.set(E.x,.13,E.z),t.add(L,b),this.wallBoxes.push({r:x,c:_,x:E.x,z:E.z,half:ge*.5})}else{if((x+_)%2===0){const T=new D(new Bt(ge,.18,.24),l);T.position.set(E.x,5.3,E.z),t.add(T)}if(I===2)p=[x,_],this.playerPos.set(E.x,1.9,E.z);else if(I===3)v=[x,_],this.exitPos.set(E.x,2.4,E.z);else if(I===4){const T=new Kt,L=this.grid[x][_-1]===1&&this.grid[x][_+1]===1,b=ge*.94,M=new D(new Bt(b,4.6,.14),h);M.position.y=2.3,T.add(M);for(const K of[-1,1]){const Q=new D(f,l);Q.position.set(K*(b*.48),2.55,0),T.add(Q)}const F=new D(new Bt(b+.22,.26,.34),c);F.position.set(0,4.68,0);const H=new D(new ue(.42,0),e.facetedCrystal({color:P.cyan,opacity:.95,emissive:P.cyan,emissiveIntensity:1.1}));H.position.set(0,2.35,0);const z=e.makeGlowSprite(P.cyan,1.9,.55);z.position.set(0,2.35,0),T.add(F,H,z),L||(T.rotation.y=Math.PI/2),T.position.set(E.x,0,E.z),t.add(T),this.gates.push({mesh:T,x:E.x,z:E.z,smashed:!1})}else if(I===5){const T=new D(new ue(.38,0),e.facetedCrystal({color:P.gold,opacity:.96,emissive:P.moltenGold,emissiveIntensity:.95}));T.position.set(E.x,1.55,E.z);const L=new D(new Yt(.58,.036,10,28),c),b=e.makeGlowSprite(16766054,1.35,.65);T.add(L,b),t.add(T),this.shards.push({mesh:T,x:E.x,z:E.z,collected:!1})}}}const g=e.makeDustField({count:220,spreadX:n,spreadY:4.8,spreadZ:i,zOffset:i/2-ge/2,size:.24,opacity:.55,colors:[16755251,16720452,16766720]});g.position.x=n/2-ge/2,t.add(g);const m=this._bfsPath(p,v);for(let x=0;x<m.length-1;x++){const _=this._gridToWorld(m[x][0],m[x][1]),I=this._gridToWorld(m[x+1][0],m[x+1][1]),E=new D(new hn(.36,.85,3),new Ft({color:this.isFinal?P.gold:P.emerald,transparent:!0,opacity:.85}));E.position.set((_.x+I.x)*.5,.08,(_.z+I.z)*.5),E.rotation.x=Math.PI/2,E.rotation.z=-Math.atan2(I.x-_.x,I.z-_.z),t.add(E)}this.exitEye=this.engine.buildEyeOfVorath(1.85,{irisA:P.emerald,irisB:P.gold}),this.exitEye.position.copy(this.exitPos),t.add(this.exitEye);const y=new se(P.emerald,60,26,1.3);y.position.copy(this.exitPos),t.add(y),this.shaders.push(this.exitEye.userData.eyeMat,this.exitEye.userData.oilMat),this.reaperMesh=this.engine.buildOilSlickSkeleton({scale:1.52,eyeColor:P.crimson,withScythe:!0,capeColor:P.crimson}),this.reaperPos.set(this.playerPos.x-ge*.2,.3,this.playerPos.z+ge*2.4),this.reaperMesh.position.copy(this.reaperPos),t.add(this.reaperMesh),this.shaders.push(this.reaperMesh.userData.oilMat),this._renderSubHud(),this.engine.audio.playMusic("action"),this.engine.host.taunt("escapeStart",{cooldown:.5,mood:"danger",duration:4.4})}_bfsPath(t,e){const n=(l,c)=>`${l},${c}`,i=[t],s=new Map([[n(t[0],t[1]),null]]);for(;i.length;){const[l,c]=i.shift();if(l===e[0]&&c===e[1])break;for(const[h,d]of[[0,1],[1,0],[0,-1],[-1,0]]){const u=l+h,f=c+d;if(u<0||u>=this.rows||f<0||f>=this.cols||this.grid[u][f]===1)continue;const p=n(u,f);s.has(p)||(s.set(p,[l,c]),i.push([u,f]))}}const a=[];let o=e;for(;o;)a.push(o),o=s.get(n(o[0],o[1]));return a.reverse()}_canStandAt(t,e,n=.72){for(const i of this.wallBoxes)if(Math.abs(t-i.x)<i.half+n&&Math.abs(e-i.z)<i.half+n)return!1;return!0}triggerPrismFlash(){this.flashCooldown>0||this.finished||(this.flashCooldown=6.5,this.reaperStun=3.2,this.engine.audio.playSfx("burst",{volume:.85,rate:1.25}),this.engine.flashScreen("rgba(0, 240, 255, 0.62)",260),this.engine.addShake(.32),this.engine.kickFov(10),this.engine.spawnBurst(this.reaperPos.clone().add(new R(0,2.2,0)),{color:P.cyan,secondaryColor:P.opticWhite,count:34,speed:10}),this.engine.spawnFloatingText("PRISM FLASH! REAPER STUNNED 3.2s",null,"#00F0FF","lg"),this.engine.state.addScore(180,1,10))}onPointerDown(t){this.isDragging=!0,this.lastDragX=t.clientX}onPointerMove(t){if(!this.isDragging)return;const e=t.clientX-this.lastDragX;this.lastDragX=t.clientX,this.yaw-=e*.0065}onPointerUp(){this.isDragging=!1}onKeyDown(t){t.code==="Space"&&(t.preventDefault(),this.triggerPrismFlash())}_drawMinimap(){const t=document.getElementById("escape-minimap");if(!t)return;const e=t.getContext("2d"),n=12;t.width=this.cols*n,t.height=this.rows*n,e.fillStyle="#050508",e.fillRect(0,0,t.width,t.height);for(let a=0;a<this.rows;a++)for(let o=0;o<this.cols;o++){const l=this.grid[a][o];l===1?(e.fillStyle="#2B0057",e.fillRect(o*n,a*n,n-1,n-1)):l===3&&(e.fillStyle="#00FF88",e.fillRect(o*n+1,a*n+1,n-2,n-2))}e.fillStyle="#FFD700";for(const a of this.shards)a.collected||e.fillRect(a.x/ge*n+3,a.z/ge*n+3,5,5);e.fillStyle=this.reaperStun>0?"#00F0FF":"#FF1133",e.beginPath(),e.arc((this.reaperPos.x/ge+.5)*n,(this.reaperPos.z/ge+.5)*n,4.4,0,Math.PI*2),e.fill();const i=(this.playerPos.x/ge+.5)*n,s=(this.playerPos.z/ge+.5)*n;e.fillStyle="#FFFFFF",e.beginPath(),e.arc(i,s,4,0,Math.PI*2),e.fill(),e.strokeStyle="#00F0FF",e.lineWidth=2,e.beginPath(),e.moveTo(i,s),e.lineTo(i-Math.sin(this.yaw)*8,s-Math.cos(this.yaw)*8),e.stroke()}_renderSubHud(){if(!this.hudEl)return;const t=Math.hypot(this.exitPos.x-this.playerPos.x,this.exitPos.z-this.playerPos.z),e=Math.hypot(this.reaperPos.x-this.playerPos.x,this.reaperPos.z-this.playerPos.z),n=this.flashCooldown<=0;if(!document.getElementById("escape-minimap"))this.hudEl.innerHTML=`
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
      `;else{const i=document.getElementById("esc-clock"),s=document.getElementById("esc-exit"),a=document.getElementById("esc-reaper"),o=document.getElementById("esc-dash"),l=document.getElementById("esc-flash"),c=document.getElementById("esc-shards");i&&(i.textContent=`${this.timeLeft.toFixed(1)}s`),s&&(s.textContent=`${t.toFixed(0)}m`),a&&(a.textContent=this.reaperStun>0?`STUN ${this.reaperStun.toFixed(1)}s`:`${e.toFixed(0)}m`),o&&(o.textContent=`${Math.round(this.dashEnergy)}%`),l&&(l.textContent=n?"READY [SPACE]":`${this.flashCooldown.toFixed(1)}s`),c&&(c.textContent=`${this.shardsCollected}`)}this._drawMinimap()}update(t,e){if(this.finished)return;this.timeLeft=Math.max(0,this.timeLeft-t),this.flashCooldown=Math.max(0,this.flashCooldown-t),this.reaperStun=Math.max(0,this.reaperStun-t);for(const g of this.shaders)g.uniforms.uTime&&(g.uniforms.uTime.value=e);const n=2.45;(this.engine.keys.has("KeyQ")||this.engine.keys.has("ArrowLeft"))&&(this.yaw+=n*t),(this.engine.keys.has("KeyE")||this.engine.keys.has("ArrowRight"))&&(this.yaw-=n*t);const i=new R(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),s=new R(Math.cos(this.yaw),0,-Math.sin(this.yaw)),a=new R;(this.engine.keys.has("KeyW")||this.engine.keys.has("ArrowUp"))&&a.add(i),(this.engine.keys.has("KeyS")||this.engine.keys.has("ArrowDown"))&&a.sub(i),this.engine.keys.has("KeyD")&&a.add(s),this.engine.keys.has("KeyA")&&a.sub(s);const l=(this.engine.keys.has("ShiftLeft")||this.engine.keys.has("ShiftRight"))&&a.lengthSq()>0&&this.dashEnergy>2;l?(this.dashEnergy=Math.max(0,this.dashEnergy-46*t),this.engine.fovOffset+=(11-this.engine.fovOffset)*Math.min(1,t*8)):this.dashEnergy=Math.min(100,this.dashEnergy+18*t);const c=l?11.8:7.4;if(a.lengthSq()>0){a.normalize().multiplyScalar(c*t);const g=this.playerPos.x+a.x,m=this.playerPos.z+a.z;this._canStandAt(g,this.playerPos.z)&&(this.playerPos.x=g),this._canStandAt(this.playerPos.x,m)&&(this.playerPos.z=m)}for(const g of this.gates)if(!g.smashed&&Math.hypot(this.playerPos.x-g.x,this.playerPos.z-g.z)<2.2){g.smashed=!0,this.gatesSmashed++,this.root.remove(g.mesh),this.engine.audio.playSfx("slash",{volume:.78,rate:.95}),this.engine.addShake(.3),this.engine.kickFov(6),this.engine.spawnBurst(new R(g.x,2.1,g.z),{color:P.cyan,secondaryColor:P.opticWhite,count:34,speed:11,scale:1.4});const m=this.engine.state.addScore(150,1,10);this.engine.spawnFloatingText(`MIRROR SHATTER +${m}`,null,"#00F0FF","md")}for(const g of this.shards)if(!g.collected&&(g.mesh.rotation.y=e*3,g.mesh.position.y=1.55+Math.sin(e*4+g.x)*.22,Math.hypot(this.playerPos.x-g.x,this.playerPos.z-g.z)<1.85)){g.collected=!0,this.shardsCollected++,this.dashEnergy=Math.min(100,this.dashEnergy+45),this.flashCooldown=Math.max(0,this.flashCooldown-2),this.root.remove(g.mesh),this.engine.audio.playComboChime(this.engine.state.data.combo+2),this.engine.spawnBurst(new R(g.x,1.6,g.z),{color:P.gold,secondaryColor:P.cyan,count:18,speed:7});const m=this.engine.state.addScore(300,1,14);this.engine.spawnFloatingText(`SOUL SHARD +${m}`,null,"#FFD700","md")}const h=this.playerPos.x-this.reaperPos.x,d=this.playerPos.z-this.reaperPos.z,u=Math.hypot(h,d);if(this.reaperStun<=0&&u>.1){const g=this.diff.stalkerSpeed*(this.isFinal?1.12:1);this.reaperPos.x+=h/u*g*t,this.reaperPos.z+=d/u*g*t}this.reaperMesh.position.set(this.reaperPos.x,.35+Math.sin(e*4.5)*.28,this.reaperPos.z),this.reaperMesh.lookAt(this.playerPos.x,1.8,this.playerPos.z),this.reaperMesh.userData.oilMat.uniforms.uAlert.value=this.reaperStun>0?0:.65+Math.sin(e*12)*.35,this.reaperLight.position.set(this.reaperPos.x,2.8,this.reaperPos.z),this.reaperLight.color.setHex(this.reaperStun>0?P.cyan:P.crimson);const f=Math.max(0,Math.min(1,1-(u-2)/14));if(this.proximityEl&&(this.proximityEl.style.opacity=(f*.92).toFixed(2)),this.heartbeatTimer-=t,f>.2&&this.heartbeatTimer<=0&&(this.engine.audio.playHeartbeat(f*.85),this.heartbeatTimer=Math.max(.32,.98-f*.62)),u<1.55&&this.reaperStun<=0&&(this.caughtCount++,this.reaperStun=2.6,this.reaperPos.set(this.playerPos.x-h/Math.max(.1,u)*7.5,.3,this.playerPos.z-d/Math.max(.1,u)*7.5),this.timeLeft=Math.max(5,this.timeLeft-5),this.engine.state.breakCombo(25),this.engine.audio.playSfx("impact",{volume:1,rate:.68}),this.engine.addShake(.9),this.engine.addHitStop(.08),this.engine.flashScreen("rgba(255, 17, 51, 0.78)",380),this.engine.spawnFloatingText("REAPER STRIKE! -5s",null,"#FF1133","lg"),this.engine.host.taunt("escapeCaught",{cooldown:3,mood:"danger"})),this.exitEye.lookAt(this.playerPos.x,2.2,this.playerPos.z),this.exitEye.userData.ringOuter.rotation.z=e*2.4,Math.hypot(this.exitPos.x-this.playerPos.x,this.exitPos.z-this.playerPos.z)<2.6){this.finished=!0,this.engine.state.data.escapesCleared++;const g=Math.round(this.timeLeft*35),m=this.engine.state.addScore(900+g,3,40);this.engine.audio.playSfx("portal",{volume:.95,rate:1.15}),this.engine.flashScreen("rgba(0, 255, 136, 0.65)",420),this.engine.spawnFloatingText(`ESCAPED! +${m}`,null,"#00FF88","lg"),this.proximityEl&&(this.proximityEl.style.opacity="0"),this.onEscaped&&this.onEscaped({timeLeft:this.timeLeft,shardsCollected:this.shardsCollected,gatesSmashed:this.gatesSmashed,caughtCount:this.caughtCount,timedOut:!1});return}if(this.timeLeft<=0){this.finished=!0,this.proximityEl&&(this.proximityEl.style.opacity="0"),this.onEscaped&&this.onEscaped({timeLeft:0,shardsCollected:this.shardsCollected,gatesSmashed:this.gatesSmashed,caughtCount:this.caughtCount,timedOut:!0});return}const v=a.lengthSq()>0?Math.sin(e*(l?18:12))*.14:Math.sin(e*2.2)*.03;this.engine.camera.position.set(this.playerPos.x,2+v,this.playerPos.z),this.engine.camera.lookAt(this.playerPos.x-Math.sin(this.yaw)*10,1.95+v*.3,this.playerPos.z-Math.cos(this.yaw)*10),this.torchLight.position.set(this.playerPos.x,2.5,this.playerPos.z),this._renderSubHud()}dispose(){this.hudEl&&(this.hudEl.innerHTML=""),this.proximityEl&&(this.proximityEl.style.opacity="0")}}function br(r=1337){let t=r>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ca(r,t){for(let e=r.length-1;e>0;e--){const n=Math.floor(t()*(e+1));[r[e],r[n]]=[r[n],r[e]]}return r}function Lg(r,t){if(!r.length)return!1;const e=new Set(r),n=new Set([r[0]]),i=[r[0]];for(;i.length;){const s=i.shift(),a=Math.floor(s/t),o=s%t,l=[a>0?s-t:-1,s+t,o>0?s-1:-1,o<t-1?s+1:-1];for(const c of l)e.has(c)&&!n.has(c)&&(n.add(c),i.push(c))}return n.size===e.size}function ds(r,t,e){const n=Math.floor(r/e),i=r%e,s=[];return n>0&&s.push(r-e),n<t-1&&s.push(r+e),i>0&&s.push(r-1),i<e-1&&s.push(r+1),s}function Ig(r=1,t=Date.now()){const e=br(t),n=4,i=r===1?4:5,s=r===1?4:5,a=n*i/s,o=r===1?{skull:2,crown:1,grave:1}:{skull:2,crown:2,grave:1},l=n*i;let c=null;for(let f=0;f<250&&!c;f++){const p=new Int8Array(l).fill(-1),v=[];let g=!0;for(let m=0;m<a;m++){let y=-1,x=99;const _=[];for(let E=0;E<l;E++)if(p[E]===-1){const T=ds(E,n,i).filter(L=>p[L]===-1).length;T<x?(x=T,_.length=0,_.push(E)):T===x&&_.push(E)}if(!_.length){g=!1;break}y=_[Math.floor(e()*_.length)];const I=[y];for(p[y]=m;I.length<s;){const E=new Set;for(const b of I)for(const M of ds(b,n,i))p[M]===-1&&E.add(M);if(!E.size){g=!1;break}const T=Array.from(E);ca(T,e),T.sort((b,M)=>{const F=ds(b,n,i).filter(z=>p[z]===-1).length,H=ds(M,n,i).filter(z=>p[z]===-1).length;return F-H});const L=e()<.72?T[0]:T[Math.min(1,T.length-1)];p[L]=m,I.push(L)}if(!g)break;v.push(I)}g&&v.length===a&&(c=v)}if(!c){c=[];for(let f=0;f<n;f++){const p=[];for(let v=0;v<i;v++)p.push(f*i+v);c.push(p)}}const h=new Array(l),d=[];for(const[f,p]of Object.entries(o))for(let v=0;v<p;v++)d.push(f);for(const f of c){const p=ca([...d],e);for(let v=0;v<f.length;v++)h[f[v]]=p[v]}const u=new Set;if(r>=2){const f=ca(Array.from({length:l},(p,v)=>v),e);u.add(f[0]),u.add(f[1])}return{phase:r,rows:n,cols:i,sliceSize:s,sliceCount:a,quota:o,symbols:h,solutionSlices:c,candles:Array.from(u),acid:new Array(l).fill(!1),sliced:new Array(l).fill(!1),slicesCleared:0}}function Jc(r,t){const e=Array.from(new Set(t));if(e.length!==r.sliceSize)return{valid:!1,reason:`Select ${r.sliceSize} connected tiles (${e.length}/${r.sliceSize})`};for(const i of e){if(i<0||i>=r.rows*r.cols)return{valid:!1,reason:"Out of bounds"};if(r.sliced[i])return{valid:!1,reason:"Tile already carved"}}if(!Lg(e,r.cols))return{valid:!1,reason:"Slice must be orthogonally connected!"};const n={skull:0,crown:0,grave:0};for(const i of e)n[r.symbols[i]]=(n[r.symbols[i]]||0)+1;for(const[i,s]of Object.entries(r.quota))if((n[i]||0)!==s)return{valid:!1,reason:`Need ${r.quota.skull} Skull · ${r.quota.crown} Crown · ${r.quota.grave} Grave`};return{valid:!0,reason:"EXACT BALANCE!"}}function $l(r){for(const i of r.solutionSlices)if(i.every(s=>!r.sliced[s]))return[...i];const t=r.rows*r.cols,e=4e3;let n=0;for(let i=0;i<t;i++){if(r.sliced[i])continue;const s=[[i]];for(;s.length&&n<e;){n++;const a=s.pop();if(a.length===r.sliceSize){if(Jc(r,a).valid)return a;continue}const o={skull:0,crown:0,grave:0};let l=!1;for(const d of a){const u=r.symbols[d];if(o[u]++,o[u]>r.quota[u]){l=!0;break}}if(l)continue;const c=new Set(a),h=new Set;for(const d of a)for(const u of ds(d,r.rows,r.cols))!r.sliced[u]&&!c.has(u)&&u>i&&h.add(u);for(const d of h)s.push([...a,d])}}return null}const Ot=Object.freeze({EMPTY:0,PLAYER:1,VORATH:2,WALL:3,SPORE:4});function Dg(r=1){const t=r===1?5:7,e=new Uint8Array(t*t),n=(i,s)=>i*t+s;return e[n(0,0)]=Ot.PLAYER,e[n(t-1,t-1)]=Ot.PLAYER,e[n(0,t-1)]=Ot.VORATH,e[n(t-1,0)]=Ot.VORATH,r===1?e[n(2,2)]=Ot.SPORE:(e[n(1,3)]=Ot.WALL,e[n(5,3)]=Ot.WALL,e[n(3,1)]=Ot.WALL,e[n(3,5)]=Ot.WALL,e[n(3,3)]=Ot.SPORE,e[n(2,2)]=Ot.SPORE,e[n(4,4)]=Ot.SPORE),{size:t,phase:r,cells:e}}function ps(r,t){const{size:e,cells:n}=r,i=[],s=new Set;for(let a=0;a<e;a++)for(let o=0;o<e;o++){const l=a*e+o;if(n[l]===t)for(let c=-2;c<=2;c++)for(let h=-2;h<=2;h++){if(c===0&&h===0)continue;const d=a+c,u=o+h;if(d<0||d>=e||u<0||u>=e)continue;const f=d*e+u;if(n[f]!==Ot.EMPTY&&n[f]!==Ot.SPORE)continue;const p=Math.max(Math.abs(c),Math.abs(h));p===1?s.has(f)||(s.add(f),i.push({from:l,to:f,isJump:!1,hitsSpore:n[f]===Ot.SPORE})):p===2&&i.push({from:l,to:f,isJump:!0,hitsSpore:n[f]===Ot.SPORE})}}return i}function Fg(r,t,e){const{size:n,cells:i}=r;if(i[t]!==e)return[];const s=Math.floor(t/n),a=t%n,o=[];for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){if(l===0&&c===0)continue;const h=s+l,d=a+c;if(h<0||h>=n||d<0||d>=n)continue;const u=h*n+d;if(i[u]!==Ot.EMPTY&&i[u]!==Ot.SPORE)continue;const f=Math.max(Math.abs(l),Math.abs(c));o.push({from:t,to:u,isJump:f===2,hitsSpore:i[u]===Ot.SPORE})}return o}function mr(r,t,e){const n=e===Ot.PLAYER?Ot.VORATH:Ot.PLAYER,i=new Uint8Array(r.cells),{size:s}=r,a=i[t.to]===Ot.SPORE;t.isJump&&(i[t.from]=Ot.EMPTY),i[t.to]=e;const o=[],l=[],c=Math.floor(t.to/s),h=t.to%s,d=(u,f)=>{l.push(u*s+f);for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++){const g=u+p,m=f+v;if(g<0||g>=s||m<0||m>=s)continue;const y=g*s+m;i[y]===n||i[y]===Ot.EMPTY?(i[y]=e,o.push(y)):i[y]===Ot.SPORE&&(i[y]=e,o.push(y),d(g,m))}};if(a)d(c,h);else for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){if(u===0&&f===0)continue;const p=c+u,v=h+f;if(p<0||p>=s||v<0||v>=s)continue;const g=p*s+v;i[g]===n&&(i[g]=e,o.push(g))}return{board:{...r,cells:i},converted:o,sporeBlasts:l}}function Ug(r,t,e=Ot.PLAYER){const{size:n,cells:i}=r,s=new Uint8Array(i),a=Math.floor(t/n),o=t%n,l=[],c=[[0,0],[-1,0],[1,0],[0,-1],[0,1]];for(const[h,d]of c){const u=a+h,f=o+d;if(u<0||u>=n||f<0||f>=n)continue;const p=u*n+f;s[p]!==Ot.WALL&&(s[p]!==e&&l.push(p),s[p]=e)}return{board:{...r,cells:s},converted:l}}function to(r){let t=0,e=0,n=0,i=0;for(const a of r.cells)a===Ot.PLAYER?t++:a===Ot.VORATH?e++:a===Ot.EMPTY?n++:a===Ot.SPORE&&i++;const s=t+e+n+i;return{player:t,vorath:e,empty:n+i,playable:s}}function Kl(r){const t=to(r);return t.vorath-t.player}function Ng(r,t=1,e=Math.random){const n=ps(r,Ot.VORATH);if(!n.length)return null;const i=n.map(l=>{const c=mr(r,l,Ot.VORATH),h=c.converted.length*2.2+(l.isJump?0:1.15)+c.sporeBlasts.length*3.5+e()*.25;return{move:l,res:c,immediate:h}});if(i.sort((l,c)=>c.immediate-l.immediate),t<=1)return i[0].move;const s=i.slice(0,14);let a=s[0].move,o=-1/0;for(const l of s){const c=ps(l.res.board,Ot.PLAYER);let h=Kl(l.res.board);if(c.length){let u=-1/0;for(const f of c){const p=mr(l.res.board,f,Ot.PLAYER),v=p.converted.length*2+(f.isJump?0:1)+p.sporeBlasts.length*3;v>u&&(u=v,h=Kl(p.board))}}else h+=100;const d=h+(l.move.isJump?0:.4)+e()*.15;d>o&&(o=d,a=l.move)}return a}function Qc(r,t=[],e=new Set){const n=new Int8Array(r).fill(-1);for(const[a,o]of t){if(a<0||a>=r||o<0||o>=r||e.has(a*r+o)||n[a]!==-1&&n[a]!==o)return null;n[a]=o}for(let a=0;a<t.length;a++)for(let o=a+1;o<t.length;o++){const[l,c]=t[a],[h,d]=t[o];if(l===h||c===d||Math.abs(l-h)===Math.abs(c-d))return null}const i=(a,o)=>{if(e.has(a*r+o))return!1;for(let l=0;l<r;l++){if(l===a||n[l]===-1)continue;const c=n[l];if(c===o||Math.abs(l-a)===Math.abs(c-o))return!1}return!0};function s(a){if(a===r)return!0;if(n[a]!==-1)return s(a+1);for(let o=0;o<r;o++)if(i(a,o)){if(n[a]=o,s(a+1))return!0;n[a]=-1}return!1}return s(0)?Array.from(n,(a,o)=>[o,a]):null}function jl(r){const t=[];for(let e=0;e<r.length;e++)for(let n=e+1;n<r.length;n++){const[i,s]=r[e],[a,o]=r[n];(i===a||s===o||Math.abs(i-a)===Math.abs(s-o))&&t.push([e,n])}return t}function Og(r=1,t=Date.now()){const e=br(t),n=r===1?5:6,i=[];for(let o=0;o<n;o++)for(let l=0;l<n;l++){const c=Qc(n,[[o,l]]);c&&i.push({relic:[o,l],solution:c})}const s=i[Math.floor(e()*i.length)],a=r===1?[s.relic]:[s.relic];return{n,phase:r,locked:a,solution:s.solution}}const cs=Object.freeze([{index:0,label:"D4",key:"A",num:"1",freq:293.66,color:16716083,hex:"#FF1133"},{index:1,label:"E4",key:"S",num:"2",freq:329.63,color:16733440,hex:"#FF5500"},{index:2,label:"F4",key:"D",num:"3",freq:349.23,color:16766720,hex:"#FFD700"},{index:3,label:"G4",key:"F",num:"4",freq:392,color:3800852,hex:"#39FF14"},{index:4,label:"A4",key:"G",num:"5",freq:440,color:65416,hex:"#00FF88"},{index:5,label:"Bb4",key:"H",num:"6",freq:466.16,color:61695,hex:"#00F0FF"},{index:6,label:"C#5",key:"J",num:"7",freq:554.37,color:22015,hex:"#0055FF"},{index:7,label:"D5",key:"K",num:"8",freq:587.33,color:16711833,hex:"#FF0099"}]);function Bg(r=Date.now()){const t=br(r),e=[4,5,6],n=[0,4,5,4,6,7];return e.map((i,s)=>{if(s===0)return[0,4,5+Math.floor(t()*2),7].slice(0,i);const a=[];let o=s===1?4:7;for(let l=0;l<i;l++)if(l===0&&t()<.6)a.push(n[l]),o=n[l];else{let c=Math.floor(t()*8),h=0;for(;(c===o||Math.abs(c-o)>4)&&h<12;)c=Math.floor(t()*8),h++;a.push(c),o=c}return a})}function kg(r="overdrive",t=Date.now()){const e=br(t),n=r==="initiate"?14:r==="nightmare"?22:18,i=r==="initiate"?1.15:r==="nightmare"?.72:.92,s=[];let a=1.6,o=-1;for(let l=0;l<n;l++){const c=l>2&&l%5===4;let h=Math.floor(e()*8);h===o&&(h=(h+2)%8),o=h,s.push({id:l,lane:h,hitTime:Number(a.toFixed(3)),isHazard:c,judged:!1,result:null}),a+=i*(c?1.12:.85+e()*.25)}return s}const th=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];function zg(r=1){const t=new Uint8Array(9);return r===1?(t[0]=1,t[6]=1,t[2]=2,t[8]=2):(t[0]=1,t[2]=1,t[6]=2,t[8]=2),{rows:3,cols:3,phase:r,cells:t,goalGold:[6,8],goalMagenta:[0,2]}}function Zl(r,t){if(r.cells[t]===0)return[];const e=Math.floor(t/r.cols),n=t%r.cols,i=[];for(const[s,a]of th){const o=e+s,l=n+a;if(o<0||o>=r.rows||l<0||l>=r.cols)continue;const c=o*r.cols+l;r.cells[c]===0&&i.push(c)}return i}function eo(r){return r.goalGold.every(t=>r.cells[t]===1)&&r.goalMagenta.every(t=>r.cells[t]===2)}function Jl(r){if(eo(r))return null;const t=o=>Array.from(o).join(""),e=new Uint8Array(9);for(const o of r.goalGold)e[o]=1;for(const o of r.goalMagenta)e[o]=2;const n=t(e),i=t(r.cells),s=new Set([i]),a=[{cells:new Uint8Array(r.cells),firstMove:null,dist:0}];for(;a.length;){const o=a.shift();for(let l=0;l<9;l++){if(o.cells[l]===0)continue;const c=Math.floor(l/3),h=l%3;for(const[d,u]of th){const f=c+d,p=h+u;if(f<0||f>=3||p<0||p>=3)continue;const v=f*3+p;if(o.cells[v]!==0)continue;const g=new Uint8Array(o.cells);g[v]=g[l],g[l]=0;const m=t(g);if(s.has(m))continue;const y=o.firstMove||{from:l,to:v};if(m===n)return{...y,movesRemaining:o.dist+1};s.add(m),a.push({cells:g,firstMove:y,dist:o.dist+1})}}}return null}const Hg={N:[-1,0],E:[0,1],S:[1,0],W:[0,-1]},Gg={E:"N",N:"E",W:"S",S:"W"},Vg={E:"S",S:"E",W:"N",N:"W"};function Wg(r=1){if(r===1){const o={"0,3":2,"2,3":1,"2,1":1,"4,1":2,"1,0":2,"3,4":1},l=["0,1","2,2","4,3"],c=["1,2","3,2"],h={};for(const[d,u]of Object.entries(o))h[d]=d==="0,3"?u:u===1?2:1;return{size:5,phase:r,emitters:[{id:"cyan",r:0,c:0,dir:"E",color:61695,hex:"#00F0FF"}],targets:l,walls:c,mirrors:h,solutionMirrors:o}}const t=6,e={"0,4":2,"3,4":1,"3,1":1,"5,1":2,"5,2":2,"1,2":1,"1,5":2,"2,0":1,"4,5":1},n=["0,1","2,4","3,2","5,4","4,2","1,3"],i=["2,1","4,4"],s={};for(const[a,o]of Object.entries(e))s[a]=a==="5,1"?o:o===1?2:1;return{size:t,phase:r,emitters:[{id:"cyan",r:0,c:0,dir:"E",color:61695,hex:"#00F0FF"},{id:"magenta",r:5,c:5,dir:"W",color:16711833,hex:"#FF0099"}],targets:n,walls:i,mirrors:s,solutionMirrors:e}}function Xg(r,t=null){const e=t||r.mirrors,n=new Set(r.walls),i=new Set(r.targets),s=new Set,a=[];for(const o of r.emitters){let l=o.r,c=o.c,h=o.dir;const d=new Set,u=[[l,c]];for(let f=0;f<r.size*r.size*4;f++){const p=`${l},${c},${h}`;if(d.has(p))break;d.add(p);const v=`${l},${c}`;if(n.has(v))break;i.has(v)&&s.add(v);const g=e[v];g===1?h=Gg[h]:g===2&&(h=Vg[h]);const[m,y]=Hg[h],x=l+m,_=c+y;if(x<0||x>=r.size||_<0||_>=r.size){u.push([l+m*.52,c+y*.52]);break}if(n.has(`${x},${_}`)){u.push([l+m*.44,c+y*.44]);break}l=x,c=_,u.push([l,c])}a.push({emitter:o,points:u})}return{beams:a,litTargets:Array.from(s),solved:r.targets.every(o=>s.has(o))}}function Ql(r,t=!1){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createRadialGradient(128,118,22,128,128,150);if(r==="skull"?(i.addColorStop(0,"#3D002A"),i.addColorStop(1,"#090214")):r==="crown"?(i.addColorStop(0,"#3B2400"),i.addColorStop(1,"#0B0416")):(i.addColorStop(0,"#002D3E"),i.addColorStop(1,"#060314")),n.fillStyle=i,n.fillRect(0,0,256,256),n.strokeStyle=t?"#39FF14":"#FFD700",n.lineWidth=10,n.strokeRect(12,12,232,232),n.strokeStyle=r==="skull"?"#FF0099":r==="crown"?"#FFD700":"#00F0FF",n.lineWidth=4,n.strokeRect(24,24,208,208),n.save(),n.translate(128,128),n.shadowBlur=22,r==="skull"){n.shadowColor="#FF0099",n.fillStyle="#FFFFFF",n.beginPath(),n.arc(0,-14,52,Math.PI*.85,Math.PI*2.15),n.lineTo(34,48),n.lineTo(-34,48),n.closePath(),n.fill(),n.strokeStyle="#FF0099",n.lineWidth=6,n.stroke(),n.fillStyle="#FF0099",n.beginPath(),n.arc(-20,-10,14,0,Math.PI*2),n.arc(20,-10,14,0,Math.PI*2),n.fill(),n.fillStyle="#090214",n.beginPath(),n.moveTo(0,6),n.lineTo(8,22),n.lineTo(-8,22),n.closePath(),n.fill(),n.strokeStyle="#090214",n.lineWidth=5;for(const a of[-16,0,16])n.beginPath(),n.moveTo(a,31),n.lineTo(a,48),n.stroke()}else if(r==="crown"){n.shadowColor="#FFD700",n.fillStyle="#FFD700",n.beginPath(),n.moveTo(-64,44),n.lineTo(-70,-34),n.lineTo(-26,6),n.lineTo(0,-56),n.lineTo(26,6),n.lineTo(70,-34),n.lineTo(64,44),n.closePath(),n.fill(),n.strokeStyle="#FFFFFF",n.lineWidth=5,n.stroke();const a=[[-36,26,"#FF1133"],[0,26,"#00F0FF"],[36,26,"#FF0099"]];for(const[o,l,c]of a)n.fillStyle=c,n.beginPath(),n.arc(o,l,10,0,Math.PI*2),n.fill()}else n.shadowColor="#00F0FF",n.fillStyle="#00F0FF",n.beginPath(),n.moveTo(-48,54),n.lineTo(-48,-12),n.arc(0,-12,48,Math.PI,0,!1),n.lineTo(48,54),n.closePath(),n.fill(),n.strokeStyle="#FFFFFF",n.lineWidth=6,n.stroke(),n.fillStyle="#09041A",n.fillRect(-8,-42,16,66),n.fillRect(-26,-24,52,14);n.restore(),t&&(n.fillStyle="#39FF14",n.beginPath(),n.arc(214,44,18,0,Math.PI*2),n.fill(),n.fillStyle="#FFFFFF",n.beginPath(),n.arc(214,44,7,0,Math.PI*2),n.fill());const s=new go(e);return s.colorSpace=be,s}class eh{constructor(t,e,{bonusSeconds:n=0,onWin:i,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=n,this.onWin=i,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(72*this.diff.timeMult)+n,this.board=null,this.selected=[],this.hintCells=[],this.hintTimer=0,this.isDragging=!1,this.tileMeshes=[],this.boardGroup=null,this.acidTimer=5.5,this.finished=!1,this.shaders=[],this.iconTex={},this.statusMsg="Click or drag 4 connected tiles matching the guest quota!",this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Dt(P.obsidian),this.engine.scene.fog=new Ze(1638936,.024),this.engine.baseFov=54,t.add(new Zi(P.magenta,.65));const e=new se(P.gold,70,42,1.3);e.position.set(0,10,6);const n=new se(P.cyan,45,36,1.4);n.position.set(-10,6,2);const i=new se(P.crimson,48,36,1.4);i.position.set(10,6,2),t.add(e,n,i);const s=xn({tileScale:.4,accentA:P.crimson,accentB:P.gold});this.shaders.push(s);const a=new D(new ye(46,46),s);a.rotation.x=-Math.PI/2,a.position.y=-2.2,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,25,13.8,P.crimson);o.position.set(0,4.9,-11.2),t.add(o),this.watchEye=this.engine.buildEyeOfVorath(1.15,{irisA:P.crimson,irisB:P.gold}),this.watchEye.position.set(0,8.6,-7.8),t.add(this.watchEye),this.shaders.push(this.watchEye.userData.eyeMat,this.watchEye.userData.oilMat);const l=this.engine.pbr.carvedGold({repeatX:2,repeatY:3,emissiveIntensity:.16}),c=this.engine.pbr.burnishedGold({emissiveIntensity:.16,roughness:.16}),h=[new k(0,0),new k(.54,0),new k(.46,.22),new k(.2,.55),new k(.14,1.85),new k(.26,2.35),new k(.14,2.85),new k(.4,3.45),new k(0,3.45)],d=new Nn(h,18);for(const u of[-6.8,6.8]){const f=new D(d,l);f.position.set(u,-1.6,-1.6);const p=new D(new Gt(.08,.09,.65,10),new me({color:16773316,emissive:16755234,emissiveIntensity:.3,roughness:.6}));p.position.set(u,2.15,-1.6);const v=this.engine.pbr.makeGlowSprite(16765552,1.65,.92);v.position.set(u,2.68,-1.6);const g=new D(new Yt(.42,.04,8,20),c);g.rotation.x=Math.PI/2,g.position.set(u,1.85,-1.6),t.add(f,p,v,g)}for(const u of["skull","crown","grave"])this.iconTex[u]=Ql(u,!1),this.iconTex[`${u}_candle`]=Ql(u,!0);this.boardGroup=new Kt,t.add(this.boardGroup),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5.2})}_startPhase(t){this.phase=t,this.selected=[],this.hintCells=[],this.hintTimer=0,this.acidTimer=t===2?4.8*this.diff.hazardRate:999,this.board=Ig(t,Date.now()+t*997),this._rebuildBoardMeshes(),this.statusMsg=t===1?`PHASE I: Carve ${this.board.sliceCount} connected slices of 4 (2 Skulls · 1 Crown · 1 Grave)`:"PHASE II OVERDRIVE: Carve 4 slices of 5 (2 Skulls · 2 Crowns · 1 Grave) — DODGE ACID!",this._renderSubHud()}_rebuildBoardMeshes(){for(;this.boardGroup.children.length;){const f=this.boardGroup.children[0];this.boardGroup.remove(f)}this.tileMeshes=[];const{rows:t,cols:e,symbols:n,candles:i}=this.board,s=1.72,a=(e-1)*s/2,o=(t-1)*s/2,l=e*s+1.5,c=t*s+1.4,h=new D(new Bt(l,.45,c),Yn({tint:P.crimson,intensity:1}));h.position.y=-.35,this.shaders.push(h.material);const d=new D(new Bt(l+.34,.24,c+.34),this.engine.pbr.carvedGold({repeatX:5,repeatY:1,emissiveIntensity:.16}));d.position.y=-.18,this.boardGroup.add(h,d);const u=new me({color:P.plumVoid,emissive:P.crimson,emissiveIntensity:.22,metalness:.72,roughness:.28});for(let f=0;f<t;f++)for(let p=0;p<e;p++){const v=f*e+p,g=n[v],m=i.includes(v),y=new Ft({map:this.iconTex[m?`${g}_candle`:g],color:16777215}),x=u.clone(),_=new Bt(1.54,.88,1.54),I=new D(_,[x,x,y,x,x,x]),E=p*s-a,T=f*s-o+.45;I.position.set(E,.36,T),I.userData={idx:v,baseY:.36,sideMat:x,topMat:y,hasCandle:m};const L=new D(new sn(.92,1.12,4),new Ft({color:P.gold,side:_e,transparent:!0,opacity:0}));if(L.rotation.x=-Math.PI/2,L.rotation.z=Math.PI/4,L.position.y=.46,I.add(L),I.userData.ring=L,m){const b=new D(new Gt(.08,.09,.55,8),new me({color:P.gold,metalness:.95,roughness:.15}));b.position.set(.52,.72,-.52);const M=new D(new hn(.11,.28,5),new Ft({color:P.acidLime}));M.position.set(.52,1.12,-.52),I.add(b,M)}this.boardGroup.add(I),this.tileMeshes.push(I)}this.engine.camera.position.set(0,this.phase===1?6.6:7.2,this.phase===1?9.6:10.6),this.engine.camera.lookAt(0,1.05,-1.6)}_toggleTile(t,e=!1){if(this.finished||this.board.sliced[t])return;const n=this.selected.indexOf(t);if(n!==-1)e||(this.selected.splice(n,1),this.engine.audio.playTone(300,.06,"triangle",.1));else{if(this.selected.length>=this.board.sliceSize)return;this.selected.push(t);const i=[349,440,523,587,698][Math.min(4,this.selected.length-1)];this.engine.audio.playTone(i,.09,"triangle",.14)}this.selected.length===this.board.sliceSize?this._attemptCarve():this._renderSubHud()}_attemptCarve(){const t=Jc(this.board,this.selected);if(t.valid){const e=[...this.selected];this.selected=[],this.hintCells=[];let n=!1,i=0;const s=new R;for(const o of e){this.board.sliced[o]=!0,this.board.acid[o]&&(this.board.acid[o]=!1,i++),this.board.candles.includes(o)&&(n=!0);const l=this.tileMeshes[o];s.add(l.position),this.engine.spawnBurst(l.position.clone().add(new R(0,.6,0)),{color:n?P.acidLime:P.gold,secondaryColor:P.magenta,count:14,speed:7.5}),l.visible=!1}if(s.divideScalar(e.length),n){const{rows:o,cols:l}=this.board;for(const c of e){const h=Math.floor(c/l),d=c%l;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const p=h+u,v=d+f;if(p>=0&&p<o&&v>=0&&v<l){const g=p*l+v;this.board.acid[g]&&(this.board.acid[g]=!1,i++)}}}}this.board.slicesCleared++;const a=this.engine.state.addScore(420+i*120,2,22);if(this.wingScore+=a,this.timeLeft+=4,this.engine.audio.playSfx("slash",{volume:.72,rate:1.1}),this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.addShake(.24),this.engine.addHitStop(.035),this.engine.flashScreen(n?"rgba(57, 255, 20, 0.34)":"rgba(255, 215, 0, 0.34)",200),this.engine.spawnFloatingText(n?`PURIFIED SLICE! +${a} · +4s`:`SLICE CARVED! +${a} · +4s`,s,n?"#39FF14":"#FFD700","lg"),this.statusMsg=`CLEAN CUT! ${this.board.slicesCleared}/${this.board.sliceCount} slices served!`,this.engine.state.data.combo>=4&&this.engine.host.taunt("combo",{cooldown:5,mood:"combo"}),this.board.slicesCleared>=this.board.sliceCount)if(this.phase===1){this.timeLeft+=Math.round(38*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.85}),this.engine.spawnFloatingText("PHASE II: ACID FROSTING!",null,"#FF0099","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0;const o=Math.round(this.timeLeft*25);this.wingScore+=this.engine.state.addScore(1100+o,3,40),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}else if(!$l(this.board)){this.statusMsg="DEAD-END CUT! Cake reforming fresh — keep your slices tight!",this.engine.audio.playErrorBuzz(),this.engine.spawnFloatingText("DEAD-END — REBAKING CAKE!",null,"#FF0099","md"),this._startPhase(this.phase);return}}else this.statusMsg=t.reason,this.selected=[],this.engine.state.breakCombo(8),this.engine.audio.playErrorBuzz(),this.engine.addShake(.28),this.engine.flashScreen("rgba(255, 17, 51, 0.34)",180),this.engine.spawnFloatingText(t.reason,null,"#FF1133","sm"),this.engine.host.taunt("mistake",{cooldown:4.5,mood:"taunt"});this._renderSubHud()}triggerHint(){const t=$l(this.board);if(!t){this._startPhase(this.phase);return}this.hintCells=t,this.hintTimer=4.2,this.selected=[],this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.65,rate:.8}),this.statusMsg="EYE VISION: Highlighted one balanced contiguous slice in cyan!",this._renderSubHud()}triggerPurifyOverdrive(){if(!this.engine.state.consumeOverdrive(50))return;let t=0;for(let e=0;e<this.board.acid.length;e++)this.board.acid[e]&&(this.board.acid[e]=!1,t++);this.timeLeft+=8,this.engine.audio.playSfx("burst",{volume:.85,rate:1.2}),this.engine.flashScreen("rgba(57, 255, 20, 0.45)",250),this.engine.spawnFloatingText(`OVERDRIVE PURIFY! ${t} ACID +8s`,null,"#39FF14","lg"),this._renderSubHud()}_hitTile(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=this.tileMeshes.filter(i=>i.visible),n=this.engine.raycaster.intersectObjects(e,!1);return n.length?n[0].object.userData.idx:-1}onPointerDown(t,e){if(this.finished)return;this.isDragging=!0;const n=this._hitTile(e);n!==-1&&this._toggleTile(n,!1)}onPointerMove(t,e){if(this.finished)return;const n=this._hitTile(e);this.engine.canvas.style.cursor=n!==-1?"pointer":"default",this.isDragging&&n!==-1&&!this.selected.includes(n)&&this._toggleTile(n,!0)}onPointerUp(){this.isDragging=!1}onKeyDown(t){t.code==="KeyC"||t.code==="Backspace"?(this.selected=[],this._renderSubHud()):t.code==="KeyH"?this.triggerHint():t.code==="KeyR"?this._startPhase(this.phase):t.code==="KeyE"&&this.triggerPurifyOverdrive()}_renderSubHud(){var i,s,a;if(!this.hudEl||!this.board)return;const t=this.board.quota,e={skull:0,crown:0,grave:0};for(const o of this.selected)e[this.board.symbols[o]]++;const n=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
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
        <button class="hud-action-btn ${n?"ready":"disabled"}" id="btn-cake-od" type="button">PURIFY [E]</button>
        <button class="hud-action-btn" id="btn-cake-reset" type="button">REBAKE [R]</button>
      </div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
        <span><kbd>C</kbd> CLEAR SELECTION</span>
      </div>
    `,(i=document.getElementById("btn-cake-hint"))==null||i.addEventListener("click",()=>this.triggerHint()),(s=document.getElementById("btn-cake-od"))==null||s.addEventListener("click",()=>this.triggerPurifyOverdrive()),(a=document.getElementById("btn-cake-reset"))==null||a.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintCells=[]);for(const n of this.shaders)n.uniforms.uTime&&(n.uniforms.uTime.value=e);if(this.watchEye&&(this.watchEye.userData.eyeMat.uniforms.uLook.value.set(this.engine.pointer.x,this.engine.pointer.y),this.watchEye.userData.eyeMat.uniforms.uRage.value=this.phase===2?.55:.1),this.phase===2&&(this.acidTimer-=t,this.acidTimer<=0)){this.acidTimer=4.6*this.diff.hazardRate;const n=[];for(let i=0;i<this.board.symbols.length;i++)!this.board.sliced[i]&&!this.board.acid[i]&&n.push(i);if(n.length){const i=n[Math.floor(Math.random()*n.length)];this.board.acid[i]=!0,this.engine.audio.playTone(150,.18,"sawtooth",.14),this.engine.spawnBurst(this.tileMeshes[i].position.clone().add(new R(0,.5,0)),{color:P.magenta,secondaryColor:P.acidLime,count:10,speed:4});const s=this.board.acid.filter(Boolean).length;s>=5&&(this.timeLeft=Math.max(1,this.timeLeft-2.5),this.statusMsg=`ACID SURGE! Slice magenta tiles or golden candles (${s} corrupted)!`)}}for(let n=0;n<this.tileMeshes.length;n++){const i=this.tileMeshes[n];if(!i.visible)continue;const s=this.selected.includes(n),a=this.hintCells.includes(n),o=this.board.acid[n],l=i.userData.baseY+(s?.42:a?.22+Math.sin(e*9)*.08:0);i.position.y+=(l-i.position.y)*Math.min(1,t*14),s?(i.userData.ring.material.color.setHex(P.gold),i.userData.ring.material.opacity=.95,i.userData.topMat.color.setHex(16777215)):a?(i.userData.ring.material.color.setHex(P.cyan),i.userData.ring.material.opacity=.65+Math.sin(e*10)*.35,i.userData.topMat.color.setHex(14221311)):o?(i.userData.ring.material.color.setHex(P.magenta),i.userData.ring.material.opacity=.55+Math.sin(e*12+n)*.4,i.userData.topMat.color.setHex(16733644)):(i.userData.ring.material.opacity=0,i.userData.topMat.color.setHex(16777215))}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const n=document.getElementById("cake-clock");n&&(n.textContent=`${this.timeLeft.toFixed(1)}s`,n.className=`v ${this.timeLeft<15?"text-crimson":"text-gold"}`)}this.timeLeft<=0&&(this.finished=!0,this.engine.audio.playErrorBuzz(),this.onFail&&this.onFail({reason:"The Banquet clock struck midnight!"}))}}dispose(){this.engine.canvas.style.cursor="default";for(const t of Object.values(this.iconTex))t.dispose();this.hudEl&&(this.hudEl.innerHTML="")}}class Yg{constructor(t,e,{bonusSeconds:n=0,onWin:i,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=n,this.onWin=i,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.board=null,this.turn="player",this.selectedFrom=-1,this.validMoves=[],this.solarArmed=!1,this.turnMax=8.5,this.turnClock=8.5+Math.min(6,n*.5),this.totalClock=Math.round(95*this.diff.timeMult)+n,this.aiDelay=0,this.finished=!1,this.statusMsg="Select a CYAN orb: green = CLONE (+1), gold = LEAP (jump 2)!",this.cellMeshes=[],this.pieceMeshes=[],this.gears=[],this.shaders=[],this.boardGroup=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Dt(P.obsidian),this.engine.scene.fog=new Ze(1049126,.024),this.engine.baseFov=54,t.add(new Zi(P.ultraviolet,.65));const e=new se(P.cyan,65,42,1.3);e.position.set(0,11,5);const n=new se(P.acidLime,48,38,1.4);n.position.set(-10,6,0);const i=new se(P.magenta,48,38,1.4);i.position.set(10,6,0),t.add(e,n,i);const s=xn({tileScale:.4,accentA:P.acidLime,accentB:P.ultraviolet});this.shaders.push(s);const a=new D(new ye(46,46),s);a.rotation.x=-Math.PI/2,a.position.y=-2.4,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.2,P.acidLime);o.position.set(0,5.2,-12.2),t.add(o);const l=this.engine.pbr.carvedGold({repeatX:5,repeatY:1,emissiveIntensity:.16}),c=new D(new Yt(6.2,.24,16,72),l);c.rotation.x=Math.PI/2,c.position.y=-.15,t.add(c),this.gears.push({mesh:c,speed:.22});const h=new D(new Yt(2.6,.18,8,16),l);h.position.set(-7.6,2.2,-3.5);const d=h.clone();d.position.x=7.6,t.add(h,d),this.gears.push({mesh:h,speed:.9},{mesh:d,speed:-.9}),this.boardGroup=new Kt,t.add(this.boardGroup),this.playerMat=new me({color:P.cyan,emissive:P.cyan,emissiveIntensity:.72,metalness:.25,roughness:.12}),this.vorathMat=Yn({tint:P.magenta,intensity:1.75,speed:2.6}),this.shaders.push(this.vorathMat),this.sporeMat=new Ft({color:P.acidLime}),this.wallMat=new me({color:P.plumVoid,emissive:P.ultraviolet,emissiveIntensity:.55,metalness:.9,roughness:.18}),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_startPhase(t){this.phase=t,this.board=Dg(t),this.turn="player",this.selectedFrom=-1,this.validMoves=[],this.solarArmed=!1,this.turnMax=(t===1?8.5:7)*this.diff.timeMult,this.turnClock=this.turnMax,this._rebuildGrid(),this._syncPieces(),this.statusMsg=t===1?"PHASE I (5×5): Claim ≥ 60% of the slide or win by count! Detonate LIME spores!":"PHASE II (7×7): Mutation Lab! Avoid obsidian walls & chain 3 LIME spore blasts!",this._renderSubHud()}_cellWorld(t){const{size:e}=this.board,n=e===5?1.56:1.22,i=(e-1)*n/2,s=Math.floor(t/e),a=t%e;return new R(a*n-i,.12,s*n-i+.3)}_rebuildGrid(){for(;this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);this.cellMeshes=[],this.pieceMeshes=[];const{size:t}=this.board,e=t===5?1.56:1.22,n=e*.88,i=t*e+.9,s=new D(new Bt(i,.36,i),new me({color:P.indigoVoid,emissive:P.ultraviolet,emissiveIntensity:.3,metalness:.85,roughness:.16}));s.position.set(0,-.22,.3),this.boardGroup.add(s);for(let a=0;a<t*t;a++){const o=this._cellWorld(a),l=Math.floor(a/t),c=a%t,h=(l+c)%2===0?722208:1247027,d=new me({color:h,emissive:h,emissiveIntensity:.35,metalness:.55,roughness:.25}),u=new D(new Bt(n,.16,n),d);u.position.set(o.x,0,o.z),u.userData={idx:a,baseColor:h,mat:d};const f=new D(new sn(n*.3,n*.45,24),new Ft({color:P.emerald,side:_e,transparent:!0,opacity:0}));f.rotation.x=-Math.PI/2,f.position.y=.1,u.add(f),u.userData.hl=f,this.boardGroup.add(u),this.cellMeshes.push(u),this.pieceMeshes.push(null)}this.engine.camera.position.set(0,t===5?6.8:7.6,t===5?9.8:10.9),this.engine.camera.lookAt(0,1.15,-1.6)}_syncPieces(){const{size:t,cells:e}=this.board,n=t===5?.52:.41;for(let i=0;i<e.length;i++){const s=e[i],a=this.pieceMeshes[i];if(a&&a.userData.kind===s||(a&&(this.boardGroup.remove(a),this.pieceMeshes[i]=null),s===Ot.EMPTY))continue;const o=this._cellWorld(i);let l;if(s===Ot.PLAYER){l=new D(new xo(n,1),this.playerMat),l.position.set(o.x,n+.08,o.z);const c=new D(new Yt(n*.72,.045,8,18),new Ft({color:P.gold}));c.rotation.x=Math.PI/2,l.add(c)}else if(s===Ot.VORATH){l=new D(new _r(n*1.03,1),this.vorathMat),l.position.set(o.x,n+.08,o.z);const c=new D(new Ke(n*.26,8,8),new Ft({color:P.magenta}));c.position.set(0,n*.75,0),l.add(c)}else if(s===Ot.SPORE){l=new D(new ue(n*.86,0),this.sporeMat),l.position.set(o.x,n+.16,o.z);const c=new D(new Yt(n*.98,.05,8,20),new Ft({color:P.opticWhite}));l.add(c)}else if(s===Ot.WALL){l=new D(new Bt(n*2.35,n*2.1,n*2.35),this.wallMat),l.position.set(o.x,n*1.05,o.z);const c=new D(new Bt(n*2.4,.08,n*2.4),new Ft({color:P.ultraviolet}));c.position.y=n*1.05,l.add(c)}l.userData={idx:i,kind:s,pop:1.45,baseY:l.position.y},this.boardGroup.add(l),this.pieceMeshes[i]=l}}_executePlayerMove(t){const e=this.turnClock>this.turnMax-2.8,n=mr(this.board,t,Ot.PLAYER);this.board=n.board,this.selectedFrom=-1,this.validMoves=[],this._syncPieces();const i=this._cellWorld(t.to),s=this.engine.state.addScore(140+n.converted.length*130+n.sporeBlasts.length*320+(e?110:0),n.converted.length>0||n.sporeBlasts.length>0?1:0,10+n.converted.length*5+(e?10:0));this.wingScore+=s,n.sporeBlasts.length?(this.engine.audio.playSfx("burst",{volume:.9,rate:1.15}),this.engine.addShake(.42),this.engine.addHitStop(.05),this.engine.flashScreen("rgba(57, 255, 20, 0.42)",240),this.engine.spawnBurst(i,{color:P.acidLime,secondaryColor:P.cyan,count:40,speed:12,scale:1.4}),this.engine.spawnFloatingText(`SPORE BLAST! +${s}`,i,"#39FF14","lg")):n.converted.length?(this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(i,{color:P.cyan,secondaryColor:P.gold,count:16+n.converted.length*4,speed:8}),this.engine.spawnFloatingText(e?`FAST FLIP ×${n.converted.length}! +${s}`:`INFECT ×${n.converted.length}! +${s}`,i,"#00F0FF","md")):(this.engine.audio.playTone(460,.1,"triangle",.16),this.engine.spawnBurst(i,{color:P.cyan,secondaryColor:P.opticWhite,count:8,speed:4})),!this._checkEndConditions()&&(this.turn="ai_wait",this.aiDelay=.42,this.statusMsg="Vorath mutating oil-slick response...",this._renderSubHud())}_executeAiTurn(){const t=Ng(this.board,this.diff.aiDepth);if(t){const e=mr(this.board,t,Ot.VORATH);this.board=e.board,this._syncPieces();const n=this._cellWorld(t.to);this.engine.audio.playSfx("impact",{volume:.42,rate:1.25}),this.engine.spawnBurst(n,{color:P.magenta,secondaryColor:P.ultraviolet,count:14,speed:6}),e.converted.length>=3&&(this.engine.addShake(.24),this.engine.flashScreen("rgba(255, 0, 153, 0.3)",180),this.engine.host.taunt("mistake",{cooldown:6,mood:"taunt"}))}if(!this._checkEndConditions()){if(ps(this.board,Ot.PLAYER).length===0){this._checkEndConditions(!0);return}this.turn="player",this.turnClock=this.turnMax,this.statusMsg="YOUR TURN — Select a CYAN orb to clone or leap!",this._renderSubHud()}}_checkEndConditions(t=!1){const e=to(this.board),n=e.player/Math.max(1,e.playable),i=ps(this.board,Ot.VORATH).length,s=ps(this.board,Ot.PLAYER).length,a=this.phase===1?.58:.54,o=e.vorath===0||e.player>=8&&n>=a,l=t||e.empty===0||i===0&&s===0||e.player===0;return o||l&&e.player>e.vorath?(this.phase===1?(this.wingScore+=this.engine.state.addScore(650,2,25),this.totalClock+=Math.round(48*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.spawnFloatingText("SLIDE I CONQUERED! PHASE II!",null,"#39FF14","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2)):(this.finished=!0,this.wingScore+=this.engine.state.addScore(1250+Math.round(this.totalClock*20),3,45),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore})),!0):l&&e.vorath>=e.player?(this.engine.audio.playErrorBuzz(),this.engine.state.breakCombo(15),this.engine.spawnFloatingText("OVERRUN! STERILIZING SLIDE...",null,"#FF1133","lg"),this._startPhase(this.phase),!0):(i===0&&this.turn==="ai_wait"&&(this.turn="player",this.turnClock=this.turnMax),!1)}armSolarBurst(){this.engine.state.data.overdrive<50||this.turn!=="player"||(this.solarArmed=!this.solarArmed,this.selectedFrom=-1,this.validMoves=[],this.statusMsg=this.solarArmed?"SOLAR BURST ARMED! Click ANY tile to convert a 5-tile GOLD CROSS!":"Solar Burst disarmed. Pick a CYAN orb.",this._renderSubHud())}_hitCell(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=[...this.cellMeshes,...this.pieceMeshes.filter(Boolean)],n=this.engine.raycaster.intersectObjects(e,!0);if(!n.length)return-1;let i=n[0].object;for(;i&&i.userData.idx===void 0;)i=i.parent;return i?i.userData.idx:-1}onPointerMove(t,e){if(this.finished)return;const n=this._hitCell(e);this.engine.canvas.style.cursor=n!==-1&&this.turn==="player"?"pointer":"default"}onPointerDown(t,e){if(this.finished||this.turn!=="player")return;const n=this._hitCell(e);if(n===-1)return;if(this.solarArmed){if(!this.engine.state.consumeOverdrive(50)){this.solarArmed=!1,this._renderSubHud();return}this.solarArmed=!1;const s=Ug(this.board,n,Ot.PLAYER);this.board=s.board,this._syncPieces();const a=this._cellWorld(n),o=this.engine.state.addScore(250+s.converted.length*140,2,0);this.wingScore+=o,this.engine.audio.playSfx("burst",{volume:.95,rate:1.3}),this.engine.addShake(.45),this.engine.flashScreen("rgba(255, 215, 0, 0.5)",280),this.engine.spawnBurst(a,{color:P.gold,secondaryColor:P.cyan,count:44,speed:12,scale:1.5}),this.engine.spawnFloatingText(`SOLAR BURST! +${o}`,a,"#FFD700","lg"),this._checkEndConditions()||(this.turn="ai_wait",this.aiDelay=.48),this._renderSubHud();return}if(this.board.cells[n]===Ot.PLAYER){this.selectedFrom=n,this.validMoves=Fg(this.board,n,Ot.PLAYER),this.engine.audio.playTone(520,.08,"sine",.14),this._renderSubHud();return}const i=this.validMoves.find(s=>s.to===n);i&&this._executePlayerMove(i)}onKeyDown(t){t.code==="KeyE"?this.armSolarBurst():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var s,a;if(!this.hudEl||!this.board)return;const t=to(this.board),e=Math.round(t.player/Math.max(1,t.playable)*100),n=this.phase===1?58:54,i=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
      <div class="subhud-strip" style="--wing-accent:${this.wing.accentHex}">
        <div class="subhud-pill">
          <span class="k">PHASE ${this.phase}/2 · LAB</span>
          <span class="v text-cyan">YOU ${t.player} (${e}% / ${n}%)</span>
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
    `,(s=document.getElementById("btn-inf-solar"))==null||s.addEventListener("click",()=>this.armSolarBurst()),(a=document.getElementById("btn-inf-reset"))==null||a.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(this.finished)return;this.totalClock=Math.max(0,this.totalClock-t);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);for(const i of this.gears)i.mesh.rotation.z+=i.speed*t;this.turn==="player"?(this.turnClock-=t,this.turnClock<=0&&(this.engine.state.breakCombo(10),this.engine.audio.playErrorBuzz(),this.engine.spawnFloatingText("TOO SLOW! VORATH STRIKES!",null,"#FF0099","md"),this.selectedFrom=-1,this.validMoves=[],this.turn="ai_wait",this.aiDelay=.25)):this.turn==="ai_wait"&&(this.aiDelay-=t,this.aiDelay<=0&&this._executeAiTurn());const n=new Map(this.validMoves.map(i=>[i.to,i]));for(let i=0;i<this.cellMeshes.length;i++){const a=this.cellMeshes[i].userData.hl;if(this.solarArmed&&this.board.cells[i]!==Ot.WALL)a.material.color.setHex(P.gold),a.material.opacity=.42+Math.sin(e*10+i)*.2;else if(i===this.selectedFrom)a.material.color.setHex(P.opticWhite),a.material.opacity=.95;else if(n.has(i)){const o=n.get(i);a.material.color.setHex(o.hitsSpore?P.acidLime:o.isJump?P.gold:P.emerald),a.material.opacity=.72+Math.sin(e*8)*.25}else a.material.opacity=0}for(let i=0;i<this.pieceMeshes.length;i++){const s=this.pieceMeshes[i];if(!s)continue;s.userData.pop>1&&(s.userData.pop=Math.max(1,s.userData.pop-t*3.8));const a=s.userData.pop*(i===this.selectedFrom?1.18+Math.sin(e*10)*.06:1);s.scale.setScalar(a),s.userData.kind===Ot.SPORE?(s.rotation.y=e*3.2,s.rotation.x=e*1.9):s.userData.kind!==Ot.WALL&&(s.rotation.y=e*1.1+i*.3,s.position.y=s.userData.baseY+Math.sin(e*3.2+i)*.04)}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const i=document.getElementById("inf-turn-clock"),s=document.getElementById("inf-total-clock");i&&(i.textContent=`${this.turnClock.toFixed(1)}s`,i.className=`v ${this.turnClock<2.5?"text-crimson":"text-lime"}`),s&&(s.textContent=`${this.totalClock.toFixed(0)}s`)}this.totalClock<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The specimen dome collapsed!"}))}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}class qg{constructor(t,e,{bonusSeconds:n=0,onWin:i,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=n,this.onWin=i,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(78*this.diff.timeMult)+n,this.puzzle=null,this.queens=[],this.blocked=new Set,this.fallingShards=[],this.shardTimer=5.2,this.hintIdx=-1,this.hintTimer=0,this.finished=!1,this.statusMsg="Crown 5 Queens with zero crossing lasers! Smash falling purple shards!",this.tileMeshes=[],this.laserGroup=null,this.boardGroup=null,this.gears=[],this.shaders=[],this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Dt(P.obsidian),this.engine.scene.fog=new Ze(202777,.022),this.engine.baseFov=54,t.add(new Zi(P.emerald,.55));const e=new se(P.gold,70,44,1.3);e.position.set(0,11,6);const n=new se(P.cobalt,50,38,1.3);n.position.set(-10,7,1);const i=new se(P.emerald,50,38,1.3);i.position.set(10,7,1),t.add(e,n,i);const s=xn({tileScale:.38,accentA:P.emerald,accentB:P.cobalt});this.shaders.push(s);const a=new D(new ye(46,46),s);a.rotation.x=-Math.PI/2,a.position.y=-2.4,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.4,P.emerald);o.position.set(0,5.2,-12.4),t.add(o);const l=this.engine.pbr.carvedGold({repeatX:5,repeatY:1,emissiveIntensity:.16}),c=[{pos:[-7.4,3.6,-5],r:2.8,spd:.45},{pos:[7.4,3.6,-5],r:2.8,spd:-.45},{pos:[0,-.35,.25],r:5.8,spd:.16,flat:!0}];for(const h of c){const d=new Kt,u=new D(new Yt(h.r,.18,8,28),l);d.add(u);for(let f=0;f<12;f++){const p=f/12*Math.PI*2,v=new D(new Bt(.32,.55,.24),l);v.position.set(Math.cos(p)*(h.r+.26),Math.sin(p)*(h.r+.26),0),v.rotation.z=p-Math.PI/2,d.add(v)}d.position.set(...h.pos),h.flat&&(d.rotation.x=Math.PI/2),t.add(d),this.gears.push({mesh:d,speed:h.spd,flat:!!h.flat})}this.boardGroup=new Kt,this.laserGroup=new Kt,t.add(this.boardGroup,this.laserGroup),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_buildQueenMesh(t=!1){const e=new Kt,n=this.engine.pbr,i=t?n.facetedCrystal({color:P.emerald,opacity:.94,emissive:34884,emissiveIntensity:.55}):n.carvedGold({repeatX:2,repeatY:3,emissiveIntensity:.2}),s=n.burnishedGold({emissiveIntensity:.2,roughness:.14}),a=[new k(0,0),new k(.49,0),new k(.48,.09),new k(.39,.17),new k(.42,.23),new k(.31,.35),new k(.18,.72),new k(.15,1.02),new k(.28,1.15),new k(.22,1.24),new k(.34,1.48),new k(.26,1.54),new k(0,1.52)];e.add(new D(new Nn(a,28),i));for(let c=0;c<8;c++){const h=c/8*Math.PI*2,d=new D(new hn(.045,.22,5),t?s:i);d.position.set(Math.cos(h)*.3,1.6,Math.sin(h)*.3),d.rotation.z=-Math.cos(h)*.22,d.rotation.x=Math.sin(h)*.22,e.add(d)}const o=new D(new ue(.15,0),n.facetedCrystal({color:t?P.emerald:P.cyan,opacity:.98,emissive:t?P.emerald:P.cyan,emissiveIntensity:1.1}));o.position.y=1.82;const l=n.makeGlowSprite(t?P.emerald:P.cyan,.65,.55);return l.position.copy(o.position),e.add(o,l),e.userData={mat:i,orb:o},e}_cellWorld(t,e){const n=this.puzzle.n,i=n===5?1.56:1.34,s=(n-1)*i/2;return new R(e*i-s,.12,t*i-s+.3)}_startPhase(t){for(this.phase=t,this.puzzle=Og(t,Date.now()+t*313),this.queens=[],this.blocked.clear(),this.fallingShards=[],this.hintIdx=-1,this.hintTimer=0,this.shardTimer=(t===1?5.6:4.2)*this.diff.hazardRate;this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);for(;this.laserGroup.children.length;)this.laserGroup.remove(this.laserGroup.children[0]);this.tileMeshes=[];const e=this.puzzle.n,n=e===5?1.56:1.34,i=e*n+.85,s=new D(new Bt(i,.34,i),new me({color:P.gold,emissive:P.moltenGold,emissiveIntensity:.35,metalness:.96,roughness:.16}));s.position.set(0,-.2,.3),this.boardGroup.add(s);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const l=a*e+o,c=this._cellWorld(a,o),h=(a+o)%2===0,d=h?337978:656415,u=new me({color:d,emissive:h?19034:1573944,emissiveIntensity:.42,metalness:.65,roughness:.18}),f=new D(new Bt(n*.94,.16,n*.94),u);f.position.set(c.x,0,c.z),f.userData={idx:l,r:a,c:o,mat:u,baseHex:d};const p=new D(new sn(n*.28,n*.42,4),new Ft({color:P.cyan,side:_e,transparent:!0,opacity:0}));p.rotation.x=-Math.PI/2,p.rotation.z=Math.PI/4,p.position.y=.1,f.add(p),f.userData.ring=p,this.boardGroup.add(f),this.tileMeshes.push(f)}for(const[a,o]of this.puzzle.locked){const l=this._buildQueenMesh(!0),c=this._cellWorld(a,o);l.position.set(c.x,.08,c.z),l.userData.r=a,l.userData.c=o,this.boardGroup.add(l),this.queens.push({r:a,c:o,locked:!0,mesh:l})}this.engine.camera.position.set(0,e===5?6.7:7.4,e===5?9.8:10.8),this.engine.camera.lookAt(0,1.2,-1.6),this._rebuildLasers(),this.statusMsg=`PHASE ${t}/2 (${e}×${e}): Place ${e} Queens with ZERO crimson laser conflicts!`,this._renderSubHud()}_rebuildLasers(){for(;this.laserGroup.children.length;)this.laserGroup.remove(this.laserGroup.children[0]);const t=this.queens.map(i=>[i.r,i.c]),e=jl(t),n=new Set;for(const[i,s]of e){n.add(i),n.add(s);const a=this._cellWorld(this.queens[i].r,this.queens[i].c).add(new R(0,1.05,0)),l=this._cellWorld(this.queens[s].r,this.queens[s].c).add(new R(0,1.05,0)).clone().sub(a),c=l.length(),h=new D(new Gt(.065,.065,c,8),new Ft({color:P.crimson}));h.position.copy(a).addScaledVector(l,.5),h.quaternion.setFromUnitVectors(new R(0,1,0),l.normalize()),this.laserGroup.add(h)}return this.queens.forEach((i,s)=>{if(i.locked)return;const a=n.has(s);i.mesh.userData.mat.emissive.setHex(a?P.crimson:P.moltenGold),i.mesh.userData.mat.emissiveIntensity=a?1.1:.52,i.mesh.userData.orb.material.color.setHex(a?P.crimson:P.cyan)}),e.length}_spawnFallingShard(){const t=this.puzzle.n,e=new Set(this.queens.map(u=>u.r*t+u.c));for(const u of this.fallingShards)e.add(u.idx);const n=new Set(this.puzzle.solution.map(([u,f])=>u*t+f)),i=[];for(let u=0;u<t*t;u++)!e.has(u)&&!this.blocked.has(u)&&!n.has(u)&&i.push(u);if(!i.length)return;const s=i[Math.floor(Math.random()*i.length)],a=Math.floor(s/t),o=s%t,l=this._cellWorld(a,o),c=Yn({tint:P.magenta,intensity:1.8});this.shaders.push(c);const h=new D(new ue(.46,0),c);h.scale.set(.85,1.8,.85),h.position.set(l.x,8.2,l.z),h.userData={isShard:!0,shardIdx:s};const d=new D(new sn(.28,.56,18),new Ft({color:P.magenta,side:_e}));d.rotation.x=-Math.PI/2,d.position.set(l.x,.14,l.z),this.boardGroup.add(h,d),this.fallingShards.push({idx:s,r:a,c:o,mesh:h,reticle:d,y:8.2,landed:!1}),this.engine.audio.playTone(210,.16,"sawtooth",.11)}_smashShard(t){this.boardGroup.remove(t.mesh,t.reticle),this.blocked.delete(t.idx),this.fallingShards=this.fallingShards.filter(n=>n!==t);const e=this.engine.state.addScore(210,1,14);this.wingScore+=e,this.engine.audio.playSfx("slash",{volume:.72,rate:1.2}),this.engine.spawnBurst(t.mesh.position.clone(),{color:P.magenta,secondaryColor:P.cyan,count:22,speed:9}),this.engine.addShake(.2),this.engine.spawnFloatingText(`SHARD SMASH +${e}`,t.mesh.position,"#00F0FF","md"),this._renderSubHud()}triggerHint(){const t=this.puzzle.n,e=this.queens.filter(a=>a.locked).map(a=>[a.r,a.c]),n=Qc(t,e,this.blocked)||this.puzzle.solution,i=new Set(this.queens.map(a=>a.r*t+a.c)),s=n.find(([a,o])=>!i.has(a*t+o));s&&(this.hintIdx=s[0]*t+s[1],this.hintTimer=4.5,this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.6}),this.statusMsg=`EYE VISION: Highlighted safe Queen square (${s[0]+1}, ${s[1]+1})!`),this._renderSubHud()}triggerShatterAllOverdrive(){if(!this.engine.state.consumeOverdrive(50))return;const t=this.fallingShards.length;for(const e of[...this.fallingShards])this.boardGroup.remove(e.mesh,e.reticle),this.blocked.delete(e.idx),this.engine.spawnBurst(e.mesh.position.clone(),{color:P.gold,secondaryColor:P.cyan,count:16,speed:8});this.fallingShards=[],this.timeLeft+=8,this.engine.audio.playSfx("burst",{volume:.85}),this.engine.flashScreen("rgba(0, 255, 136, 0.4)",220),this.engine.spawnFloatingText(`CLOCKWORK PURGE! ${t} SHARDS +8s`,null,"#00FF88","lg"),this._renderSubHud()}onPointerMove(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const n=this.fallingShards.map(s=>s.mesh),i=this.engine.raycaster.intersectObjects([...n,...this.tileMeshes],!1);this.engine.canvas.style.cursor=i.length?"pointer":"default"}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const n=this.engine.raycaster.intersectObjects(this.fallingShards.map(p=>p.mesh),!1);if(n.length){const p=this.fallingShards.find(v=>v.mesh===n[0].object);if(p){this._smashShard(p);return}}const i=this.engine.raycaster.intersectObjects(this.queens.map(p=>p.mesh),!0);let s=-1,a=-1;if(i.length){let p=i[0].object;for(;p&&p.userData.r===void 0;)p=p.parent;p&&(s=p.userData.r,a=p.userData.c)}else{const p=this.engine.raycaster.intersectObjects(this.tileMeshes,!1);p.length&&(s=p[0].object.userData.r,a=p[0].object.userData.c)}if(s===-1)return;const o=this.puzzle.n,l=s*o+a,c=this.fallingShards.find(p=>p.idx===l&&p.landed);if(c){this._smashShard(c);return}const h=this.queens.findIndex(p=>p.r===s&&p.c===a);if(h!==-1){if(this.queens[h].locked){this.statusMsg="That Emerald Relic Queen is locked into the clockwork!",this.engine.audio.playTone(240,.08,"triangle",.14),this._renderSubHud();return}this.boardGroup.remove(this.queens[h].mesh),this.queens.splice(h,1),this.engine.audio.playTone(320,.08,"triangle",.14),this._rebuildLasers(),this._renderSubHud();return}if(this.queens.length>=o){this.statusMsg=`Max ${o} Queens placed — click an existing gold Queen to move it!`,this._renderSubHud();return}const d=this._buildQueenMesh(!1),u=this._cellWorld(s,a);d.position.set(u.x,.08,u.z),d.userData.r=s,d.userData.c=a,this.boardGroup.add(d),this.queens.push({r:s,c:a,locked:!1,mesh:d}),this.hintIdx===l&&(this.hintIdx=-1);const f=this._rebuildLasers();if(f===0){const p=this.engine.state.addScore(180,1,12);if(this.wingScore+=p,this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(u.clone().add(new R(0,1.1,0)),{color:P.gold,secondaryColor:P.emerald,count:14,speed:6}),this.statusMsg=`SAFE CROWN! ${this.queens.length}/${o} Queens aligned.`,this.queens.length===o)if(this.phase===1){this.wingScore+=this.engine.state.addScore(750,2,28),this.timeLeft+=Math.round(45*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.flashScreen("rgba(0, 255, 136, 0.45)",280),this.engine.spawnFloatingText("PHASE I CHECKMATE! 6×6 NEXT!",null,"#00FF88","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0,this.wingScore+=this.engine.state.addScore(1350+Math.round(this.timeLeft*25),3,45),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(255, 215, 0, 0.55)",360),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}}else this.engine.state.breakCombo(6),this.engine.audio.playErrorBuzz(),this.engine.addShake(.2),this.statusMsg=`CONFLICT! ${f} crimson laser crossing(s) — relocate a Queen!`,this.engine.host.taunt("mistake",{cooldown:5.5,mood:"taunt"});this._renderSubHud()}onKeyDown(t){t.code==="KeyH"?this.triggerHint():t.code==="KeyE"?this.triggerShatterAllOverdrive():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var i,s,a;if(!this.hudEl||!this.puzzle)return;const t=this.puzzle.n,e=jl(this.queens.map(o=>[o.r,o.c])).length,n=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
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
        <button class="hud-action-btn ${n?"ready":"disabled"}" id="btn-q-od" type="button">PURGE [E]</button>
        <button class="hud-action-btn" id="btn-q-reset" type="button">CLEAR [R]</button>
      </div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
        <span style="color:#00FF88">♛ EMERALD = RELIC</span>
        <span style="color:#FF0099">◆ CLICK SHARDS TO SMASH</span>
      </div>
    `,(i=document.getElementById("btn-q-hint"))==null||i.addEventListener("click",()=>this.triggerHint()),(s=document.getElementById("btn-q-od"))==null||s.addEventListener("click",()=>this.triggerShatterAllOverdrive()),(a=document.getElementById("btn-q-reset"))==null||a.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintIdx=-1);for(const n of this.shaders)n.uniforms.uTime&&(n.uniforms.uTime.value=e);for(const n of this.gears)n.flat,n.mesh.rotation.z+=n.speed*t;this.shardTimer-=t,this.shardTimer<=0&&this.fallingShards.length<(this.phase===1?3:4)&&(this._spawnFallingShard(),this.shardTimer=(this.phase===1?6.8:4.8)*this.diff.hazardRate);for(const n of this.fallingShards)if(n.mesh.rotation.y=e*3.8,n.landed)n.reticle.rotation.z=e*3;else{n.y-=(this.phase===1?1.85:2.55)*t,n.y<=.85&&(n.y=.85,n.landed=!0,this.blocked.add(n.idx),this.engine.audio.playSfx("impact",{volume:.45,rate:1.1}),this.engine.addShake(.18),this.engine.spawnBurst(n.mesh.position.clone(),{color:P.magenta,secondaryColor:P.gold,count:12,speed:5})),n.mesh.position.y=n.y;const i=.7+Math.sin(e*14)*.25;n.reticle.scale.setScalar(i)}for(const n of this.queens)n.mesh.userData.orb.rotation.y=e*2.8;for(let n=0;n<this.tileMeshes.length;n++){const i=this.tileMeshes[n].userData.ring;n===this.hintIdx?(i.material.color.setHex(P.cyan),i.material.opacity=.65+Math.sin(e*10)*.35):i.material.opacity=0}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const n=document.getElementById("q-clock"),i=document.getElementById("q-shards");n&&(n.textContent=`${this.timeLeft.toFixed(1)}s`,n.className=`v ${this.timeLeft<15?"text-crimson":"text-gold"}`),i&&(i.textContent=`${this.fallingShards.length}`)}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Study clockwork jammed!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}const $g=["KeyA","KeyS","KeyD","KeyF","KeyG","KeyH","KeyJ","KeyK"],Kg=["Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8"];class jg{constructor(t,e,{bonusSeconds:n=0,onWin:i,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=n,this.onWin=i,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(85*this.diff.timeMult)+n,this.rounds=Bg(Date.now()),this.roundIdx=0,this.demoPlaying=!1,this.demoStep=0,this.demoTimer=0,this.inputIdx=0,this.duelChart=[],this.duelTime=0,this.duelHits=0,this.duelRequired=10,this.duelMeshes=new Map,this.strikeZ=1.65,this.spawnY=10.6,this.hitY=1.15,this.fallDuration=2.05,this.keyMeshes=[],this.pipeBeams=[],this.keyPressAnim=new Float32Array(8),this.shaders=[],this.finished=!1,this.statusMsg="Listen to Vorath’s haunted hymn...",this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Dt(P.obsidian),this.engine.scene.fog=new Ze(263972,.02),this.engine.baseFov=58,t.add(new Zi(P.cobalt,.65));const e=new se(P.gold,70,48,1.3);e.position.set(0,10,7);const n=new se(P.magenta,55,42,1.3);n.position.set(-10,7,1);const i=new se(P.cyan,55,42,1.3);i.position.set(10,7,1),t.add(e,n,i);const s=xn({tileScale:.4,accentA:P.cobalt,accentB:P.magenta});this.shaders.push(s);const a=new D(new ye(50,50),s);a.rotation.x=-Math.PI/2,a.position.y=-1.6,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,28,15.6,P.cobalt);o.position.set(0,6.2,-11.5),t.add(o);const l=this.engine.pbr.carvedGold({repeatX:3,repeatY:5,emissiveIntensity:.18}),c=Yn({tint:P.cobalt,intensity:1.25});this.shaders.push(c);const h=new D(new Bt(11.6,1.4,3.4),this.engine.pbr.obsidianMarble({repeatX:3,repeatY:1,emissiveIntensity:.18}));h.position.set(0,-.35,2);const d=new D(new Bt(11.9,.18,3.6),l);d.position.set(0,.36,2),t.add(h,d),this.strikeLine=new D(new Bt(11.2,.12,.25),new Ft({color:P.gold,transparent:!0,opacity:.25})),this.strikeLine.position.set(0,this.hitY,.35),t.add(this.strikeLine);const u=1.32,f=7*u/2;this.keyMeshes=[],this.pipeBeams=[];for(let p=0;p<8;p++){const v=cs[p],g=p*u-f,m=8.4+Math.abs(p-3.5)*1.15,y=new D(new Gt(.32,.26,m,14),p%2===0?l:c);y.position.set(g,m/2+.3,-1.35),t.add(y);const x=new D(new Yt(.36,.06,8,18),new Ft({color:v.color}));x.rotation.x=Math.PI/2,x.position.set(g,1.5,-1.35),t.add(x);const _=Zc(v.color,.06);this.pipeBeams.push(_);const I=new D(new ye(1.18,14),_);I.position.set(g,6.8,-.3),t.add(I);const E=new me({color:P.indigoVoid,emissive:v.color,emissiveIntensity:.55,metalness:.35,roughness:.15}),T=new D(new Bt(1.1,.5,2.55),E);T.position.set(g,.65,2.15),T.userData={lane:p,mat:E,baseY:.65,spec:v};const L=new D(new Bt(.92,.08,2.25),new Ft({color:v.color}));L.position.y=.27,T.add(L),t.add(T),this.keyMeshes.push(T)}this.noteGroup=new Kt,t.add(this.noteGroup),this.engine.camera.position.set(0,4.9,9.8),this.engine.camera.lookAt(0,3.2,-2.5),this.engine.audio.playMusic("foyer"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:4.8}),this._startEchoDemo(),this._renderSubHud()}_pulsePipe(t,e=.55,n=.85,i=!0){const s=cs[t];this.keyPressAnim[t]=1,i&&this.engine.audio.playOrganNote(s.freq,e,n);const a=this.keyMeshes[t];this.engine.spawnBurst(new R(a.position.x,1.3,1.2),{color:s.color,secondaryColor:P.gold,count:9,speed:5.5,gravity:-2,life:.45})}_startEchoDemo(){this.demoPlaying=!0,this.demoStep=0,this.demoTimer=.65,this.inputIdx=0,this.statusMsg=`ECHO ROUND ${this.roundIdx+1}/3: Watch & listen to Vorath’s pipes...`,this._renderSubHud()}_startPhase2Duel(){for(this.phase=2,this.demoPlaying=!1,this.duelChart=kg(this.engine.state.data.difficulty,Date.now()),this.duelRequired=Math.max(8,Math.floor(this.duelChart.filter(n=>!n.isHazard).length*.58)),this.duelTime=0,this.duelHits=0,this.fallDuration=this.engine.state.data.difficulty==="nightmare"?1.55:2,this.strikeLine.material.opacity=.92,this.timeLeft=Math.max(this.timeLeft,36);this.noteGroup.children.length;)this.noteGroup.remove(this.noteGroup.children[0]);this.duelMeshes.clear();const t=1.32,e=7*t/2;for(const n of this.duelChart){const i=cs[n.lane],s=new Kt,a=n.isHazard?P.crimson:i.color,o=new D(new Yt(.48,n.isHazard?.14:.11,10,n.isHazard?4:24),new Ft({color:a})),l=new D(new ue(n.isHazard?.34:.24,0),new Ft({color:n.isHazard?P.crimson:P.opticWhite}));s.add(o,l),s.position.set(n.lane*t-e,this.spawnY+5,.35),s.visible=!1,this.noteGroup.add(s),this.duelMeshes.set(n.id,s)}this.engine.audio.playMusic("action"),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.flashScreen("rgba(0, 240, 255, 0.48)",280),this.engine.spawnFloatingText("PHASE II: HARMONIC OVERDRIVE DUEL!",null,"#00F0FF","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this.statusMsg=`PHASE II DUEL: Hit ${this.duelRequired} falling chord rings! Press SPACE on RED spikes!`,this._renderSubHud()}pressLane(t){if(!(this.finished||t<0||t>7))if(this.phase===1){if(this.demoPlaying)return;this._pulsePipe(t,.5,.9,!0);const e=this.rounds[this.roundIdx];if(e[this.inputIdx]===t){this.inputIdx++;const n=this.engine.state.addScore(150,1,10);if(this.wingScore+=n,this.statusMsg=`CLEAN NOTE (${this.inputIdx}/${e.length})!`,this.inputIdx>=e.length){this.roundIdx++;const i=this.engine.state.addScore(420,2,18);if(this.wingScore+=i,this.engine.flashScreen("rgba(255, 215, 0, 0.35)",220),this.engine.spawnFloatingText(`HYMN ${this.roundIdx}/3 SHATTERED! +${i}`,null,"#FFD700","lg"),this.roundIdx>=this.rounds.length){this._startPhase2Duel();return}this._startEchoDemo()}}else this.engine.state.breakCombo(12),this.engine.audio.playErrorBuzz(),this.engine.addShake(.32),this.engine.flashScreen("rgba(255, 17, 51, 0.4)",200),this.engine.spawnFloatingText("DISCORD! REPLAYING HYMN...",null,"#FF1133","md"),this.engine.host.taunt("mistake",{cooldown:4.5,mood:"taunt"}),this._startEchoDemo();this._renderSubHud()}else{this._pulsePipe(t,.42,.92,!0);const e=.38;let n=null,i=1/0;for(const a of this.duelChart){if(a.judged||a.lane!==t)continue;const o=Math.abs(a.hitTime-this.duelTime);o<=e&&o<i&&(i=o,n=a)}if(!n)return;n.judged=!0;const s=this.duelMeshes.get(n.id);if(s&&(s.visible=!1),n.isHazard)n.result="bad",this.engine.state.breakCombo(16),this.engine.audio.playErrorBuzz(),this.engine.addShake(.45),this.engine.flashScreen("rgba(255, 17, 51, 0.5)",220),this.engine.spawnFloatingText("CURSED NOTE! USE SPACE!",s==null?void 0:s.position,"#FF1133","md");else{const a=i<.16;n.result=a?"perfect":"great",this.duelHits++;const o=this.engine.state.addScore(a?320:210,1,14);this.wingScore+=o,this.engine.addShake(a?.16:.08),this.engine.spawnBurst(s.position.clone(),{color:cs[t].color,secondaryColor:P.gold,count:a?22:12,speed:8.5}),this.engine.spawnFloatingText(`${a?"PERFECT":"GREAT"}! +${o}`,s.position,a?"#FFD700":"#00F0FF",a?"md":"sm"),this.duelHits>=this.duelRequired&&this.engine.state.data.combo>=5&&this.engine.host.taunt("combo",{cooldown:5.5,mood:"combo"})}this._renderSubHud()}}shatterCorruption(){if(this.phase!==2||this.finished)return;const t=this.duelChart.find(i=>!i.judged&&i.isHazard&&Math.abs(i.hitTime-this.duelTime)<=.55);if(!t)return;t.judged=!0,t.result="parry",this.duelHits++;const e=this.duelMeshes.get(t.id);e&&(e.visible=!1);const n=this.engine.state.addScore(420,2,20);this.wingScore+=n,this.engine.audio.playSfx("slash",{volume:.8,rate:1.25}),this.engine.flashScreen("rgba(0, 240, 255, 0.42)",200),this.engine.addShake(.28),this.engine.spawnBurst(e.position.clone(),{color:P.cyan,secondaryColor:P.crimson,count:28,speed:10}),this.engine.spawnFloatingText(`DISSONANCE PARRIED! +${n}`,e.position,"#00F0FF","lg"),this._renderSubHud()}onPointerMove(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const n=this.engine.raycaster.intersectObjects(this.keyMeshes,!0);this.engine.canvas.style.cursor=n.length?"pointer":"default"}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const n=this.engine.raycaster.intersectObjects(this.keyMeshes,!0);if(!n.length)return;let i=n[0].object;for(;i&&i.userData.lane===void 0;)i=i.parent;i&&this.pressLane(i.userData.lane)}onKeyDown(t){if(t.code==="Space"&&this.phase===2){t.preventDefault(),this.shatterCorruption();return}if(t.code==="KeyR"&&this.phase===1&&!this.demoPlaying){this._startEchoDemo();return}const e=$g.indexOf(t.code);if(e!==-1){this.pressLane(e);return}const n=Kg.indexOf(t.code);n!==-1&&this.pressLane(n)}_renderSubHud(){var n,i;if(!this.hudEl)return;const t=this.rounds[Math.min(this.rounds.length-1,this.roundIdx)]||[],e=cs.map(s=>`<button class="organ-key-btn" data-lane="${s.index}" style="border-color:${s.hex};color:${s.hex}"><strong>${s.key}</strong><span>${s.label}</span></button>`).join("");this.hudEl.innerHTML=`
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
    `,(n=document.getElementById("btn-org-replay"))==null||n.addEventListener("click",()=>{this.demoPlaying||this._startEchoDemo()}),(i=document.getElementById("btn-org-parry"))==null||i.addEventListener("click",()=>this.shatterCorruption()),this.hudEl.querySelectorAll(".organ-key-btn").forEach(s=>{s.addEventListener("click",()=>this.pressLane(Number(s.dataset.lane)))})}update(t,e){var n;if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t);for(const i of this.shaders)i.uniforms.uTime&&(i.uniforms.uTime.value=e);if(this.phase===1&&this.demoPlaying&&(this.demoTimer-=t,this.demoTimer<=0)){const i=this.rounds[this.roundIdx];this.demoStep<i.length?(this._pulsePipe(i[this.demoStep],.48,.88,!0),this.demoStep++,this.demoTimer=.56):(this.demoPlaying=!1,this.statusMsg=`YOUR TURN! Repeat all ${i.length} glowing pipes (keys A–K or click)!`,this._renderSubHud())}if(this.phase===2){this.duelTime+=t;let i=0;for(const s of this.duelChart){const a=this.duelMeshes.get(s.id);if(s.judged)continue;const o=s.hitTime-this.duelTime;if(o<=this.fallDuration&&o>=-.4){i++;const l=1-o/this.fallDuration;a.visible=!0,a.position.y=this.spawnY+(this.hitY-this.spawnY)*l,a.rotation.z=e*(s.isHazard?6:2.2),a.scale.setScalar(.85+Math.max(0,1-Math.abs(o)*2.5)*.45)}else o<-.4?(s.judged=!0,a.visible=!1,s.isHazard?(s.result="dodged",this.engine.state.addScore(90,0,4)):(s.result="miss",this.engine.state.breakCombo(6))):i++}if(this.duelHits>=this.duelRequired&&(i===0||this.duelHits>=this.duelRequired+3)){this.finished=!0,this.wingScore+=this.engine.state.addScore(1400+Math.round(this.timeLeft*25),3,50),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(0, 240, 255, 0.6)",380),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}if(i===0&&!this.finished){this.duelHits>=this.duelRequired?(this.finished=!0,this.wingScore+=this.engine.state.addScore(1400,3,50),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore})):(this.engine.spawnFloatingText("ENCORE WAVE! KEEP PLAYING!",null,"#FF0099","lg"),this._startPhase2Duel());return}}for(let i=0;i<8;i++){this.keyPressAnim[i]=Math.max(0,this.keyPressAnim[i]-t*2.8);const s=this.keyPressAnim[i],a=this.keyMeshes[i];a.position.y=a.userData.baseY-s*.22,a.userData.mat.emissiveIntensity=.42+s*2.1,this.pipeBeams[i].uniforms.uTime.value=e,this.pipeBeams[i].uniforms.uOpacity.value=.06+s*.52}if(Math.floor(e*5)!==this._lastTick){this._lastTick=Math.floor(e*5);const i=(n=this.hudEl)==null?void 0:n.querySelector(".subhud-strip");if(i){const s=i.querySelectorAll(".subhud-pill .v");s[1]&&(s[1].textContent=`${this.timeLeft.toFixed(1)}s`)}}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The cathedral organ fell silent!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}class Zg{constructor(t,e,{bonusSeconds:n=0,onWin:i,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=n,this.onWin=i,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(78*this.diff.timeMult)+n,this.board=null,this.movesMade=0,this.selected=-1,this.legalDests=[],this.hintMove=null,this.hintTimer=0,this.lavaIdx=-1,this.lavaCountdown=5.5,this.warpArmed=!1,this.warpFirst=-1,this.finished=!1,this.statusMsg="Swap GOLD knights to BOTTOM corners and MAGENTA knights to TOP corners!",this.tileMeshes=[],this.knightMeshes=new Map,this.hops=[],this.shaders=[],this.boardGroup=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Dt(P.obsidian),this.engine.scene.fog=new Ze(1705986,.022),this.engine.baseFov=54,t.add(new Zi(P.gold,.52));const e=new se(P.gold,72,44,1.3);e.position.set(0,11,6);const n=new se(P.cyan,52,38,1.3);n.position.set(-10,6,1);const i=new se(P.magenta,52,38,1.3);i.position.set(10,6,1),t.add(e,n,i);const s=xn({tileScale:.38,accentA:P.solarOrange,accentB:P.cyan});this.shaders.push(s);const a=new D(new ye(46,46),s);a.rotation.x=-Math.PI/2,a.position.y=-2.4,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.4,P.solarOrange);o.position.set(0,5.2,-12.2),t.add(o),this.boardGroup=new Kt,t.add(this.boardGroup),this.goldKnightMat=this.engine.pbr.burnishedGold({emissive:7025920,emissiveIntensity:.22,roughness:.17,envMapIntensity:2.7}),this.goldBaseMat=this.engine.pbr.carvedGold({repeatX:2,repeatY:1,emissiveIntensity:.18}),this.goldTrimMat=this.engine.pbr.burnishedGold({emissiveIntensity:.24,roughness:.12}),this.magKnightMat=this.engine.pbr.dichroicArmor({color:1836600,sheenColor:P.magenta,emissive:2490424,emissiveIntensity:.36}),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_buildKnightStatue(t){const e=new Kt,n=t===1?this.goldKnightMat:this.magKnightMat,i=t===1?P.cyan:P.magenta,s=this.engine.pbr,a=[new k(0,0),new k(.64,0),new k(.62,.1),new k(.5,.18),new k(.54,.25),new k(.41,.38),new k(.45,.45),new k(.35,.52),new k(0,.52)];e.add(new D(new Nn(a,28),t===1?this.goldBaseMat:n));const o=new Ki;o.moveTo(-.3,.48),o.bezierCurveTo(-.38,.85,-.44,1.3,-.22,1.72),o.lineTo(-.14,1.98),o.lineTo(.02,1.8),o.bezierCurveTo(.24,1.76,.46,1.56,.54,1.32),o.bezierCurveTo(.52,1.18,.39,1.16,.28,1.24),o.bezierCurveTo(.18,1.3,.1,1.26,.12,1.12),o.bezierCurveTo(.24,.94,.34,.72,.3,.48),o.closePath();const l=new ji(o,{depth:.28,bevelEnabled:!0,bevelThickness:.11,bevelSize:.08,bevelSegments:4,curveSegments:22});l.translate(0,0,-.14),l.rotateY(-Math.PI/2),e.add(new D(l,n));for(const u of[-.19,.19]){const f=new D(new Ke(.052,12,10),s.facetedCrystal({color:i,opacity:1,emissive:i,emissiveIntensity:1.4}));f.position.set(u,1.56,.21),e.add(f)}const c=new un([new R(0,.54,-.34),new R(0,1.08,-.44),new R(0,1.58,-.3),new R(0,1.98,-.14)]);e.add(new D(new je(c,20,.042,8,!1),t===1?this.goldTrimMat:new Ft({color:P.magenta})));const h=new D(new Yt(.46,.036,10,28),t===1?this.goldTrimMat:s.facetedCrystal({color:P.magenta,opacity:.95,emissive:P.magenta,emissiveIntensity:.9}));h.rotation.x=Math.PI/2,h.position.y=.45,e.add(h);const d=new D(new Yt(.62,.03,10,32),new Ft({color:t===1?P.gold:P.magenta,transparent:!0,opacity:.85}));return d.rotation.x=Math.PI/2,d.position.y=.09,e.add(d),e.rotation.y=t===1?Math.PI*.36:-Math.PI*.36,e.userData={side:t},e}_cellWorld(t){const n=Math.floor(t/3),i=t%3;return new R((i-1)*2.22,.14,(n-1)*2.22+.35)}_startPhase(t){for(this.phase=t,this.board=zg(t),this.movesMade=0,this.selected=-1,this.legalDests=[],this.hintMove=null,this.hintTimer=0,this.lavaIdx=-1,this.lavaCountdown=t===2?4.8*this.diff.hazardRate:999,this.warpArmed=!1,this.warpFirst=-1,this.hops=[];this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);this.tileMeshes=[],this.knightMeshes.clear();const e=new D(new Bt(7.6,.42,7.6),new me({color:P.gold,emissive:P.moltenGold,emissiveIntensity:.36,metalness:.96,roughness:.14}));e.position.set(0,-.22,.35),this.boardGroup.add(e);for(let i=0;i<9;i++){const s=this._cellWorld(i),a=i===4,o=this.board.goalGold.includes(i),l=this.board.goalMagenta.includes(i),c=a?1442350:o?3087360:l?3080228:i%2===0?722208:269614,h=new me({color:c,emissive:o?P.moltenGold:l?P.magenta:9786,emissiveIntensity:o||l?.32:.25,metalness:.65,roughness:.2}),d=new D(new Bt(2.04,.22,2.04),h);if(d.position.set(s.x,0,s.z),d.userData={idx:i,mat:h,isGoldGoal:o,isMagGoal:l},o||l){const f=new D(new sn(.76,.92,4),new Ft({color:o?P.gold:P.magenta,side:_e}));f.rotation.x=-Math.PI/2,f.rotation.z=Math.PI/4,f.position.y=.12,d.add(f)}const u=new D(new sn(.55,.75,24),new Ft({color:P.emerald,side:_e,transparent:!0,opacity:0}));u.rotation.x=-Math.PI/2,u.position.y=.135,d.add(u),d.userData.ring=u,this.boardGroup.add(d),this.tileMeshes.push(d)}const n=new D(new ue(.45,0),new Ft({color:P.solarOrange}));n.position.set(0,.55,.35),this.boardGroup.add(n),this.medallion=n;for(let i=0;i<9;i++){const s=this.board.cells[i];if(s===0)continue;const a=this._buildKnightStatue(s),o=this._cellWorld(i);a.position.set(o.x,.12,o.z),a.userData.idx=i,this.boardGroup.add(a),this.knightMeshes.set(i,a)}this.engine.camera.position.set(0,6.7,9.7),this.engine.camera.lookAt(0,1.25,-1.6),this.statusMsg=t===1?"PHASE I (8-Move Sprint): Move GOLD → bottom gold corners, MAGENTA → top magenta corners!":"PHASE II (Classic 7th Guest Guarini + Volcanic Marble): Full 4-corner swap!",this._renderSubHud()}_executeMove(t,e){const n=this.board.cells[t],i=this.knightMeshes.get(t);if(!i)return;const s=this.phase===2&&t===this.lavaIdx;this.board.cells[e]=n,this.board.cells[t]=0,this.knightMeshes.delete(t),this.knightMeshes.set(e,i),i.userData.idx=e;const a=i.position.clone(),o=this._cellWorld(e);this.hops.push({mesh:i,from:a,to:o,t:0}),this.movesMade++,this.selected=-1,this.legalDests=[],this.hintMove=null;const l=this.engine.state.addScore(s?260:120,1,s?16:8);if(this.wingScore+=l,this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(o.clone().add(new R(0,.3,0)),{color:n===1?P.gold:P.magenta,secondaryColor:P.cyan,count:14,speed:6.5}),s&&this.engine.spawnFloatingText(`LAVA DODGE! +${l}`,o,"#39FF14","md"),eo(this.board))if(this.phase===1){this.wingScore+=this.engine.state.addScore(820,2,30),this.timeLeft+=Math.round(54*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.9}),this.engine.flashScreen("rgba(255, 215, 0, 0.5)",280),this.engine.spawnFloatingText("PHASE I SWAPPED! GUARINI OVERDRIVE!",null,"#FFD700","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0,this.wingScore+=this.engine.state.addScore(1450+Math.round(this.timeLeft*25),3,45),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(0, 255, 136, 0.55)",360),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}this._renderSubHud()}triggerHint(){const t=Jl(this.board);t&&(this.hintMove=t,this.hintTimer=4.5,this.selected=t.from,this.legalDests=Zl(this.board,t.from),this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.65}),this.statusMsg=`EYE VISION: Hop highlighted knight (${t.movesRemaining} optimal moves left)!`,this._renderSubHud())}armWarpSwap(){this.engine.state.data.overdrive<50||(this.warpArmed=!this.warpArmed,this.warpFirst=-1,this.statusMsg=this.warpArmed?"WARP SWAP ARMED! Click any 2 Knights to teleport-swap their positions!":"Warp Swap canceled.",this._renderSubHud())}_hitIndex(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=[...Array.from(this.knightMeshes.values()),...this.tileMeshes],n=this.engine.raycaster.intersectObjects(e,!0);if(!n.length)return-1;let i=n[0].object;for(;i&&i.userData.idx===void 0;)i=i.parent;return i?i.userData.idx:-1}onPointerMove(t,e){this.finished||(this.engine.canvas.style.cursor=this._hitIndex(e)!==-1?"pointer":"default")}onPointerDown(t,e){if(this.finished)return;const n=this._hitIndex(e);if(n!==-1){if(this.warpArmed){if(this.board.cells[n]===0)return;if(this.warpFirst===-1)this.warpFirst=n,this.statusMsg="Now click a SECOND Knight to warp-swap!",this._renderSubHud();else if(this.warpFirst!==n){if(!this.engine.state.consumeOverdrive(50))return;const i=this.warpFirst,s=n,a=this.board.cells[i],o=this.board.cells[s];this.board.cells[i]=o,this.board.cells[s]=a;const l=this.knightMeshes.get(i),c=this.knightMeshes.get(s);this.knightMeshes.set(i,c),this.knightMeshes.set(s,l),l.userData.idx=s,c.userData.idx=i,l.position.copy(this._cellWorld(s)),c.position.copy(this._cellWorld(i)),this.warpArmed=!1,this.warpFirst=-1,this.engine.audio.playSfx("burst",{volume:.9,rate:1.3}),this.engine.flashScreen("rgba(0, 240, 255, 0.45)",250),this.engine.spawnFloatingText("WARP SWAP!",null,"#00F0FF","lg"),eo(this.board)&&(this.phase===1?this._startPhase(2):(this.finished=!0,this.wingScore+=this.engine.state.addScore(1400,2,30),this.onWin&&this.onWin({wingScore:this.wingScore}))),this._renderSubHud()}return}if(this.selected!==-1&&this.legalDests.includes(n)){this._executeMove(this.selected,n);return}if(this.board.cells[n]!==0){const i=Zl(this.board,n);if(this.selected===n&&i.length===1){this._executeMove(n,i[0]);return}this.selected=n,this.legalDests=i,this.engine.audio.playTone(480,.08,"triangle",.14),this._renderSubHud()}}}onKeyDown(t){t.code==="KeyH"?this.triggerHint():t.code==="KeyE"?this.armWarpSwap():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var n,i,s,a;if(!this.hudEl||!this.board)return;const t=this.engine.state.data.overdrive>=50,e=((n=Jl(this.board))==null?void 0:n.movesRemaining)??0;this.hudEl.innerHTML=`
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
    `,(i=document.getElementById("btn-kn-hint"))==null||i.addEventListener("click",()=>this.triggerHint()),(s=document.getElementById("btn-kn-warp"))==null||s.addEventListener("click",()=>this.armWarpSwap()),(a=document.getElementById("btn-kn-reset"))==null||a.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintMove=null);for(const n of this.shaders)n.uniforms.uTime&&(n.uniforms.uTime.value=e);this.medallion&&(this.medallion.rotation.y=e*1.8);for(let n=this.hops.length-1;n>=0;n--){const i=this.hops[n];i.t=Math.min(1,i.t+t*6.5),i.mesh.position.lerpVectors(i.from,i.to,i.t),i.mesh.position.y+=Math.sin(i.t*Math.PI)*1.85,i.t>=1&&this.hops.splice(n,1)}if(this.phase===2&&(this.lavaCountdown-=t,this.lavaCountdown<=0)){this.lavaIdx!==-1&&this.board.cells[this.lavaIdx]!==0&&(this.timeLeft=Math.max(1,this.timeLeft-3.5),this.engine.state.breakCombo(8),this.engine.audio.playErrorBuzz(),this.engine.addShake(.32),this.engine.spawnBurst(this._cellWorld(this.lavaIdx),{color:P.crimson,secondaryColor:P.solarOrange,count:20,speed:8}),this.engine.spawnFloatingText("SCORCHED! -3.5s",this._cellWorld(this.lavaIdx),"#FF1133","md"));const n=[];for(let i=0;i<9;i++)this.board.cells[i]!==0&&n.push(i);this.lavaIdx=n[Math.floor(Math.random()*n.length)]??-1,this.lavaCountdown=4.5*this.diff.hazardRate}for(let n=0;n<9;n++){const i=this.tileMeshes[n].userData.ring;this.hintMove&&n===this.hintMove.to?(i.material.color.setHex(P.cyan),i.material.opacity=.72+Math.sin(e*11)*.28):this.legalDests.includes(n)?(i.material.color.setHex(P.emerald),i.material.opacity=.7+Math.sin(e*8)*.25):n===this.selected||n===this.warpFirst?(i.material.color.setHex(P.opticWhite),i.material.opacity=.95):this.phase===2&&n===this.lavaIdx?(i.material.color.setHex(P.crimson),i.material.opacity=.55+Math.sin(e*15)*.45):i.material.opacity=0}if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const n=document.getElementById("kn-clock");n&&(n.textContent=`${this.timeLeft.toFixed(1)}s`)}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Gallery knights turned to ash!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}class Jg{constructor(t,e,{bonusSeconds:n=0,onWin:i,onFail:s}={}){this.engine=t,this.wing=e,this.bonusSeconds=n,this.onWin=i,this.onFail=s,this.diff=t.state.getDifficulty(),this.phase=1,this.wingScore=0,this.timeLeft=Math.round(74*this.diff.timeMult)+n,this.puzzle=null,this.trace=null,this.hintKey=null,this.hintTimer=0,this.bellTimer=9,this.finished=!1,this.statusMsg="Click 24K gold Diamond Prisms to rotate lasers through ALL Crystal Eyes!",this.mirrorMeshes=new Map,this.targetMeshes=new Map,this.bells=[],this.shaders=[],this.boardGroup=null,this.beamGroup=null,this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t,this.engine.scene.background=new Dt(P.obsidian),this.engine.scene.fog=new Ze(1114664,.022),this.engine.baseFov=54,t.add(new Zi(P.ultraviolet,.62));const e=new se(P.cyan,68,44,1.3);e.position.set(0,11,5);const n=new se(P.magenta,50,38,1.3);n.position.set(-10,6,1);const i=new se(P.acidLime,45,38,1.3);i.position.set(10,6,1),t.add(e,n,i);const s=xn({tileScale:.38,accentA:P.ultraviolet,accentB:P.cyan});this.shaders.push(s);const a=new D(new ye(46,46),s);a.rotation.x=-Math.PI/2,a.position.y=-2.4,t.add(a);const o=this.engine.buildMuralBackdrop(this.wing.mural,26,14.4,P.ultraviolet);o.position.set(0,5.2,-12.2),t.add(o);const l=this.engine.pbr.carvedGold({repeatX:3,repeatY:2,emissiveIntensity:.16}),c=this.engine.pbr.burnishedGold({emissiveIntensity:.18,roughness:.16}),h=[new k(0,1.15),new k(.42,1.08),new k(.56,.85),new k(.62,.32),new k(.76,-.35),new k(1.06,-.82),new k(1.24,-1.02),new k(1.16,-1.1),new k(.96,-.85)],d=new Nn(h,28);for(const u of[-7.4,7.4]){const f=new Kt;f.position.set(u,7.2,-4);const p=new D(new Bt(1.4,.32,.42),c);p.position.y=-.8;const v=new D(d,l);v.position.y=-2;const g=new D(new Ke(.24,14,14),this.engine.pbr.facetedCrystal({color:P.cyan,opacity:.96,emissive:P.cyan,emissiveIntensity:1}));g.position.y=-3.08,f.add(p,v,g),t.add(f),this.bells.push({piv:f,side:u<0?-1:1})}this.boardGroup=new Kt,this.beamGroup=new Kt,t.add(this.boardGroup,this.beamGroup),this._startPhase(1),this.engine.audio.playMusic("puzzle"),this.engine.host.say(this.wing.introLine,{mood:"intro",duration:5})}_cellWorld(t,e){const{size:n}=this.puzzle,i=n===5?1.56:1.32,s=(n-1)*i/2;return new R(e*i-s,.55,t*i-s+.3)}_startPhase(t){for(this.phase=t,this.puzzle=Wg(t),this.hintKey=null,this.hintTimer=0,this.bellTimer=9;this.boardGroup.children.length;)this.boardGroup.remove(this.boardGroup.children[0]);this.mirrorMeshes.clear(),this.targetMeshes.clear();const{size:e}=this.puzzle,n=e===5?1.56:1.32,i=e*n+.9,s=this.engine.pbr.carvedGold({repeatX:6,repeatY:1,emissiveIntensity:.16}),a=new D(new Yt(i*.58,.18,14,8),s);a.rotation.x=Math.PI/2,a.position.set(0,-.05,.3),this.boardGroup.add(a);const o=new D(new Bt(i,.34,i),this.engine.pbr.obsidianMarble({repeatX:2,repeatY:2,emissiveIntensity:.18}));o.position.set(0,-.18,.3),this.boardGroup.add(o);for(let c=0;c<e;c++)for(let h=0;h<e;h++){const d=this._cellWorld(c,h),u=new D(new Bt(n*.9,.1,n*.9),new me({color:(c+h)%2===0?656415:1246772,metalness:.6,roughness:.25}));u.position.set(d.x,0,d.z),this.boardGroup.add(u)}for(const c of this.puzzle.emitters){const h=this._cellWorld(c.r,c.c),d=new D(new ue(.46,0),new Ft({color:c.color}));d.position.copy(h);const u=new D(new Yt(.56,.06,8,18),s);u.rotation.x=Math.PI/2,u.position.set(h.x,.2,h.z),this.boardGroup.add(d,u)}const l=Yn({tint:P.crimson,intensity:1.4});this.shaders.push(l);for(const c of this.puzzle.walls){const[h,d]=c.split(",").map(Number),u=this._cellWorld(h,d),f=new D(new Bt(n*.72,1.35,n*.72),l);f.position.set(u.x,.68,u.z),this.boardGroup.add(f)}for(const c of this.puzzle.targets){const[h,d]=c.split(",").map(Number),u=this._cellWorld(h,d),f=new me({color:P.indigoVoid,emissive:P.ultraviolet,emissiveIntensity:.45,metalness:.4,roughness:.1}),p=new D(new ue(.4,1),f);p.position.copy(u);const v=new D(new Yt(.54,.05,8,22),new Ft({color:P.ultraviolet}));v.rotation.x=Math.PI/2,v.position.set(u.x,.16,u.z),this.boardGroup.add(p,v),this.targetMeshes.set(c,{eye:p,mat:f,ring:v})}for(const[c,h]of Object.entries(this.puzzle.mirrors)){const[d,u]=c.split(",").map(Number),f=this._cellWorld(d,u),p=new Kt;p.position.set(f.x,.55,f.z);const v=new D(new Bt(n*.86,.92,.14),new me({color:P.opticWhite,emissive:P.cyan,emissiveIntensity:.55,metalness:.98,roughness:.05})),g=new D(new Bt(n*.92,.18,.2),s);g.position.y=.48;const m=new D(new Gt(.48,.54,.16,12),s);m.position.y=-.45;const y=new D(new Gt(n*.46,n*.46,1.1,8),new Ft({visible:!1})),x=new D(new sn(.55,.72,24),new Ft({color:P.acidLime,side:_e,transparent:!0,opacity:0}));x.rotation.x=-Math.PI/2,x.position.y=-.35,p.add(v,g,m,y,x),p.rotation.y=h===1?Math.PI/4:-Math.PI/4,p.userData={mk:c,targetRot:p.rotation.y,hintRing:x},this.boardGroup.add(p),this.mirrorMeshes.set(c,p)}this.engine.camera.position.set(0,e===5?6.8:7.5,e===5?9.8:10.8),this.engine.camera.lookAt(0,1.15,-1.6),this._retrace(),this.statusMsg=t===1?"PHASE I (5×5): Rotate gold diamond prisms so the CYAN laser lights all 3 Crystal Eyes!":"PHASE II (6×6): TWIN BEAMS — Align CYAN & MAGENTA lasers through all 6 Crystal Eyes!",this._renderSubHud()}_retrace(){for(;this.beamGroup.children.length;)this.beamGroup.remove(this.beamGroup.children[0]);this.trace=Xg(this.puzzle);const t=new Set(this.trace.litTargets);for(const[e,n]of this.targetMeshes.entries()){const i=t.has(e);n.mat.emissive.setHex(i?P.gold:P.ultraviolet),n.mat.emissiveIntensity=i?1.8:.35,n.ring.material.color.setHex(i?P.acidLime:P.ultraviolet)}for(const e of this.trace.beams)for(let n=0;n<e.points.length-1;n++){const i=this._cellWorld(e.points[n][0],e.points[n][1]),a=this._cellWorld(e.points[n+1][0],e.points[n+1][1]).clone().sub(i),o=a.length();if(o<.02)continue;const l=new D(new Gt(.065,.065,o,8),new Ft({color:P.opticWhite}));l.position.copy(i).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new R(0,1,0),a.clone().normalize());const c=new D(new Gt(.16,.16,o,8),new Ft({color:e.emitter.color,transparent:!0,opacity:.65,blending:Fn,depthWrite:!1}));c.position.copy(l.position),c.quaternion.copy(l.quaternion),this.beamGroup.add(l,c)}}_rotateMirror(t){const e=this.trace.litTargets.length,n=this.puzzle.mirrors[t]===1?2:1;this.puzzle.mirrors[t]=n;const i=this.mirrorMeshes.get(t);i&&(i.userData.targetRot=n===1?Math.PI/4:-Math.PI/4),this.hintKey===t&&n===this.puzzle.solutionMirrors[t]&&(this.hintKey=null),this._retrace();const s=this.trace.litTargets.length;if(s>e){const a=this.engine.state.addScore(220*(s-e),1,16);this.wingScore+=a,this.engine.audio.playComboChime(this.engine.state.data.combo),this.engine.spawnBurst(i.position.clone(),{color:P.acidLime,secondaryColor:P.cyan,count:18,speed:8}),this.engine.spawnFloatingText(`EYE IGNITED! +${a}`,i.position,"#39FF14","md")}else this.engine.audio.playTone(620,.08,"sine",.15);if(this.trace.solved)if(this.phase===1){this.wingScore+=this.engine.state.addScore(850,2,30),this.timeLeft+=Math.round(48*this.diff.timeMult),this.engine.audio.playSfx("burst",{volume:.92}),this.engine.flashScreen("rgba(0, 240, 255, 0.5)",280),this.engine.spawnFloatingText("WEB I ALIGNED! TWIN-BEAM PHASE II!",null,"#00F0FF","lg"),this.engine.host.say(this.wing.phase2Line,{mood:"danger",duration:4.8}),this._startPhase(2);return}else{this.finished=!0,this.wingScore+=this.engine.state.addScore(1550+Math.round(this.timeLeft*25),3,50),this.engine.audio.playSfx("portal",{volume:.95}),this.engine.flashScreen("rgba(255, 215, 0, 0.6)",380),this.engine.host.say(this.wing.clearLine,{mood:"clear",duration:4}),this.onWin&&this.onWin({wingScore:this.wingScore});return}this._renderSubHud()}triggerHint(){const t=Object.keys(this.puzzle.solutionMirrors).find(e=>this.puzzle.mirrors[e]!==this.puzzle.solutionMirrors[e]);t&&(this.hintKey=t,this.hintTimer=4.8,this.engine.state.breakCombo(0),this.engine.audio.playSfx("chime",{volume:.65}),this.statusMsg="EYE VISION: Rotate the pulsing ACID-LIME diamond prism!",this._renderSubHud())}triggerAlignOverdrive(){if(!this.engine.state.consumeOverdrive(50))return;let t=0;for(const[e,n]of Object.entries(this.puzzle.solutionMirrors))if(this.puzzle.mirrors[e]!==n&&t<2){this.puzzle.mirrors[e]=n;const i=this.mirrorMeshes.get(e);i&&(i.userData.targetRot=n===1?Math.PI/4:-Math.PI/4),t++}this._retrace(),this.engine.audio.playSfx("burst",{volume:.9,rate:1.25}),this.engine.flashScreen("rgba(57, 255, 20, 0.45)",250),this.engine.spawnFloatingText(`PRISM ALIGN ×${t}!`,null,"#39FF14","lg"),this.trace.solved&&(this.phase===1?this._startPhase(2):(this.finished=!0,this.wingScore+=this.engine.state.addScore(1400,2,35),this.onWin&&this.onWin({wingScore:this.wingScore}))),this._renderSubHud()}_hitMirror(t){this.engine.raycaster.setFromCamera(t,this.engine.camera);const e=this.engine.raycaster.intersectObjects(Array.from(this.mirrorMeshes.values()),!0);if(!e.length)return null;let n=e[0].object;for(;n&&!n.userData.mk;)n=n.parent;return n?n.userData.mk:null}onPointerMove(t,e){this.finished||(this.engine.canvas.style.cursor=this._hitMirror(e)?"pointer":"default")}onPointerDown(t,e){if(this.finished)return;const n=this._hitMirror(e);n&&this._rotateMirror(n)}onKeyDown(t){t.code==="KeyH"?this.triggerHint():t.code==="KeyE"?this.triggerAlignOverdrive():t.code==="KeyR"&&this._startPhase(this.phase)}_renderSubHud(){var e,n,i;if(!this.hudEl||!this.puzzle||!this.trace)return;const t=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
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
    `,(e=document.getElementById("btn-web-hint"))==null||e.addEventListener("click",()=>this.triggerHint()),(n=document.getElementById("btn-web-od"))==null||n.addEventListener("click",()=>this.triggerAlignOverdrive()),(i=document.getElementById("btn-web-reset"))==null||i.addEventListener("click",()=>this._startPhase(this.phase))}update(t,e){if(!this.finished){this.timeLeft=Math.max(0,this.timeLeft-t),this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer<=0&&(this.hintKey=null);for(const n of this.shaders)n.uniforms.uTime&&(n.uniforms.uTime.value=e);for(const n of this.bells)n.piv.rotation.z=Math.sin(e*2.1+n.side)*.24*n.side;for(const[n,i]of this.mirrorMeshes.entries())i.rotation.y+=(i.userData.targetRot-i.rotation.y)*Math.min(1,t*16),i.userData.hintRing.material.opacity=n===this.hintKey?.65+Math.sin(e*11)*.35:0;for(const n of this.targetMeshes.values())n.eye.rotation.y=e*2.4,n.eye.rotation.x=e*1.4;if(Math.floor(e*10)!==this._lastTick){this._lastTick=Math.floor(e*10);const n=document.getElementById("web-clock");n&&(n.textContent=`${this.timeLeft.toFixed(1)}s`)}this.timeLeft<=0&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Belfry midnight bell tolled!"}))}}dispose(){this.engine.canvas.style.cursor="default",this.hudEl&&(this.hudEl.innerHTML="")}}const ir=[-4.2,0,4.2],Qg=["KeyA","KeyS","KeyD"],tv=["Digit1","Digit2","Digit3"];class ev{constructor(t,{onVictory:e,onFail:n}={}){this.engine=t,this.onVictory=e,this.onFail=n,this.diff=t.state.getDifficulty(),this.ringPhase=1,this.bossHp=300,this.bossMaxHp=300,this.playerHp=5,this.maxPlayerHp=5,this.scoreEarned=0,this.parries=0,this.orbTimer=1.1,this.beamState="idle",this.beamTimer=6.2,this.shieldFlash=0,this.orbs=[],this.armorRings=[],this.sigils=[],this.shaders=[],this.bossEye=null,this.finished=!1,this.statusMsg="DEFLECT incoming orbs [A/S/D or CLICK] & reflect RED eye-beams with [SPACE]!",this.hudEl=document.getElementById("mode-subhud")}init(t){this.root=t;const e=this.engine.pbr;this.engine.scene.background=new Dt(262412),this.engine.scene.fog=new Ze(655644,.015),this.engine.baseFov=60,t.add(new Mr(5579485,1573924,.72));const n=new se(16766074,92,56,1.25);n.position.set(0,12,6);const i=new se(35071,58,48,1.35);i.position.set(-12,7,0);const s=new se(P.magenta,54,48,1.35);s.position.set(12,7,0),t.add(n,i,s);const a=xn({tileScale:.42,accentA:P.ultraviolet,accentB:P.cyan,pulseSpeed:1.6});this.shaders.push(a);const o=new D(new ye(58,58),a);o.rotation.x=-Math.PI/2,o.position.y=-2,t.add(o);const l=this.engine.loadTexture("./assets/pbr/attic_observatory_dome.jpg"),c=new D(new Gt(28,28,26,48,1,!0,Math.PI*.56,Math.PI*.88),new Ft({map:l,color:15788287,side:Be,fog:!1}));c.position.set(0,8.8,-2.5),t.add(c),t.add(e.makeDustField({count:220,spreadX:30,spreadY:16,spreadZ:24,zOffset:-6,size:.32,opacity:.65})),this.bossEye=this.engine.buildEyeOfVorath(2.55,{irisA:P.cyan,irisB:P.crimson}),this.bossEye.position.set(0,5.2,-9.2),t.add(this.bossEye),this.shaders.push(this.bossEye.userData.eyeMat,this.bossEye.userData.oilMat);const h=e.carvedGold({repeatX:6,repeatY:1,emissiveIntensity:.18}),d=e.burnishedGold({emissiveIntensity:.2,roughness:.15}),u=[P.cyan,P.magenta,P.gold];for(let p=0;p<3;p++){const v=new Kt,g=3.45+p*.78,m=new D(new Yt(g,.16,16,64),p===2?h:e.dichroicArmor({sheenColor:u[p],emissive:655644}));v.add(m),v.add(new D(new Yt(g+.14,.03,8,64),d));for(let y=0;y<8;y++){const x=y/8*Math.PI*2,_=new D(new ue(y%2===0?.22:.11,0),y%2===0?e.facetedCrystal({color:u[p],opacity:.96,emissive:u[p],emissiveIntensity:.9}):d);_.position.set(Math.cos(x)*g,Math.sin(x)*g,.15),v.add(_)}v.position.copy(this.bossEye.position),t.add(v),this.armorRings.push(v)}const f=[P.cyan,P.gold,P.magenta];for(let p=0;p<3;p++){const v=new Kt;v.add(new D(new Yt(.95,.055,10,36),d)),v.add(new D(new sn(.8,.92,36),new Ft({color:f[p],side:_e,transparent:!0,opacity:.58}))),v.position.set(ir[p],2,2.2),t.add(v)}this.beamMesh=new D(new Gt(.18,2.8,18,16,1,!0),new Ft({color:P.crimson,transparent:!0,opacity:0,side:_e,blending:Fn,depthWrite:!1})),this.beamMesh.rotation.x=Math.PI/2,this.beamMesh.position.set(0,3.6,-1.5),t.add(this.beamMesh),this.engine.camera.position.set(0,3.8,10.6),this.engine.camera.lookAt(0,4.4,-9.2),this._spawnOrb(0,-4),this._spawnOrb(2,-7.5),this.engine.audio.playMusic("action"),this.engine.host.say("YOU REACHED MY ATTIC?! Shatter all three astrolabe rings — if your hands survive!",{mood:"danger",tag:"ATTIC BOSS · UNCLE VORATH",duration:5.5}),this._renderSubHud()}_spawnOrb(t=null,e=-8.5){const n=t!==null?t:Math.floor(Math.random()*3),i=[P.cyan,P.gold,P.magenta],s=new Kt,a=new D(new _r(.68,0),Yn({tint:i[n],intensity:2}));this.shaders.push(a.material);const o=new D(new Yt(.92,.08,8,24),new Ft({color:i[n]}));s.add(a,o),s.position.set(ir[n]*.25,4.8,e),s.userData={lane:n,orbRef:s},this.root.add(s),this.orbs.push({lane:n,mesh:s,halo:o,z:e,state:"incoming",speed:(8.2+this.ringPhase*2.1)/this.diff.hazardRate})}_damageBoss(t,e,n=null,i="#FFD700"){const s=Math.ceil(this.bossHp/100);this.bossHp=Math.max(0,this.bossHp-t);const a=Math.ceil(this.bossHp/100),o=this.engine.state.addScore(t*12,1,14);if(this.scoreEarned+=o,this.engine.audio.playSfx("impact",{volume:.82,rate:1.1}),this.engine.addShake(.32),this.engine.addHitStop(.032),this.engine.spawnBurst(n||this.bossEye.position.clone(),{color:P.gold,secondaryColor:P.cyan,count:26,speed:12,scale:1.4}),this.engine.spawnFloatingText(`${e} -${t} HP`,n||this.bossEye.position,i,"lg"),a<s&&s>=1){const l=3-s;this.armorRings[l]&&(this.armorRings[l].visible=!1,this.engine.audio.playSfx("burst",{volume:1,rate:.9}),this.engine.flashScreen("rgba(255, 215, 0, 0.65)",360),this.engine.addShake(.75),this.engine.spawnBurst(this.bossEye.position.clone(),{color:P.gold,secondaryColor:P.magenta,count:54,speed:16,scale:1.8})),this.bossHp>0&&(this.ringPhase=4-a,this.engine.host.say(this.ringPhase===2?"MY FIRST RING SHATTERED?! Faster! Let the astrolabe burn!":"FINAL RING!! No guest has ever pushed the Seventh Eye this far!",{mood:"danger",duration:4.5}))}this.bossHp<=0&&!this.finished&&(this.finished=!0,this.scoreEarned+=this.engine.state.addScore(2500,5,100),this.engine.audio.playSfx("portal",{volume:1}),this.engine.flashScreen("rgba(0, 255, 136, 0.75)",480),this.engine.spawnFloatingText("ASTROLABE EYE SHATTERED!",null,"#00FF88","lg"),this.onVictory&&this.onVictory({scoreEarned:this.scoreEarned,parries:this.parries})),this._renderSubHud()}deflectLane(t){if(this.finished)return;let e=null,n=-1/0;for(const i of this.orbs)i.state!=="incoming"||i.lane!==t||i.z>-4.8&&i.z<5.6&&i.z>n&&(n=i.z,e=i);e&&(e.state="reflected",this.parries++,e.halo.material.color.setHex(P.acidLime),this.engine.audio.playSfx("slash",{volume:.82,rate:1.25}),this.engine.kickFov(6),this.engine.flashScreen("rgba(0, 240, 255, 0.28)",140),this.statusMsg="DEFLECTED! Orb rocketing back into Vorath’s Eye!",this._renderSubHud())}triggerPrismShield(){this.finished||(this.shieldFlash=.35,this.beamState==="telegraph"||this.beamState==="firing"?(this.beamState="idle",this.beamTimer=Math.max(4.4,7.6-this.ringPhase*.9),this.beamMesh.material.opacity=0,this.engine.audio.playSfx("burst",{volume:.95,rate:1.3}),this.engine.flashScreen("rgba(0, 240, 255, 0.62)",260),this._damageBoss(45,"BEAM REFLECT CRIT!",null,"#00F0FF"),this.statusMsg="PERFECT PRISM REFLECT! +45 CRITICAL DAMAGE!"):this.engine.state.consumeOverdrive(50)?(this.engine.flashScreen("rgba(255, 215, 0, 0.55)",280),this._damageBoss(40,"OVERDRIVE NOVA!",null,"#FFD700")):this.engine.audio.playTone(380,.1,"triangle",.15),this._renderSubHud())}_hurtPlayer(t){this.playerHp=Math.max(0,this.playerHp-1),this.engine.state.breakCombo(20),this.engine.audio.playErrorBuzz(),this.engine.addShake(.72),this.engine.addHitStop(.06),this.engine.flashScreen("rgba(255, 17, 51, 0.68)",300),this.engine.spawnFloatingText(t,null,"#FF1133","lg"),this.playerHp<=0&&!this.finished&&(this.finished=!0,this.onFail&&this.onFail({reason:"The Seventh Eye overwhelmed your Prism Shield!"})),this._renderSubHud()}onPointerDown(t,e){if(this.finished)return;this.engine.raycaster.setFromCamera(e,this.engine.camera);const n=this.orbs.filter(s=>s.state==="incoming").map(s=>s.mesh),i=this.engine.raycaster.intersectObjects(n,!0);if(i.length){let s=i[0].object;for(;s&&s.userData.lane===void 0;)s=s.parent;if(s){this.deflectLane(s.userData.lane);return}}e.x<-.28?this.deflectLane(0):e.x>.28?this.deflectLane(2):this.deflectLane(1)}onKeyDown(t){const e=Qg.indexOf(t.code);if(e!==-1){this.deflectLane(e);return}const n=tv.indexOf(t.code);if(n!==-1){this.deflectLane(n);return}(t.code==="Space"||t.code==="KeyE")&&(t.preventDefault(),this.triggerPrismShield())}_renderSubHud(){var i;if(!this.hudEl)return;const t=Math.max(0,this.bossHp/this.bossMaxHp*100),e="♦".repeat(this.playerHp)+"·".repeat(Math.max(0,this.maxPlayerHp-this.playerHp)),n=this.engine.state.data.overdrive>=50;this.hudEl.innerHTML=`
      <div class="subhud-strip escape-alert" style="--wing-accent:#FFD700">
        <div class="subhud-pill">
          <span class="k">ATTIC SHOWDOWN · RING ${this.ringPhase}/3</span>
          <span class="v text-crimson">${e}</span>
        </div>
        <div class="subhud-bar-wrap" style="width:280px">
          <div class="subhud-bar-fill" style="width:${t.toFixed(1)}%"></div>
          <span class="subhud-bar-label">VORATH EYE ${this.bossHp}/${this.bossMaxHp}</span>
        </div>
        <button class="hud-action-btn ${this.beamState!=="idle"||n?"ready":""}" id="btn-boss-shield" type="button">
          ${this.beamState!=="idle"?"REFLECT BEAM! [SPACE]":n?"GOLD NOVA [SPACE]":"SHIELD [SPACE]"}
        </button>
      </div>
      <div class="controls-ribbon">
        <span class="status-msg">${this.statusMsg}</span>
        <span><kbd>A</kbd>/<kbd>S</kbd>/<kbd>D</kbd> OR CLICK DEFLECT ORBS</span>
        <span><kbd>SPACE</kbd> PRISM REFLECT / NOVA</span>
      </div>
    `,(i=document.getElementById("btn-boss-shield"))==null||i.addEventListener("click",()=>this.triggerPrismShield())}update(t,e){if(!this.finished){for(const n of this.shaders)n.uniforms.uTime&&(n.uniforms.uTime.value=e);this.bossEye.position.y=5.2+Math.sin(e*2.2)*.35,this.bossEye.userData.eyeMat.uniforms.uRage.value=.25+(this.ringPhase-1)*.35+(this.beamState!=="idle"?.4:0),this.armorRings.forEach((n,i)=>{n.position.copy(this.bossEye.position),n.rotation.x=e*(.65+i*.35)*(i%2===0?1:-1),n.rotation.y=e*(.45+i*.28)}),this.orbTimer-=t,this.orbTimer<=0&&(this._spawnOrb(),this.orbTimer=Math.max(.78,(1.85-this.ringPhase*.28)*this.diff.hazardRate));for(let n=this.orbs.length-1;n>=0;n--){const i=this.orbs[n];if(i.mesh.rotation.y=e*4.5,i.state==="incoming"){i.z+=i.speed*t;const s=Math.max(0,Math.min(1,(i.z+8.5)/11.2));i.mesh.position.set(ir[i.lane]*(.25+s*.75),4.8-s*2.8+Math.sin(s*Math.PI)*.9,i.z),i.z>-4.8&&i.z<5.2&&i.halo.scale.setScalar(1.15+Math.sin(e*20)*.15),i.z>6.2&&(this.root.remove(i.mesh),this.orbs.splice(n,1),this._hurtPlayer("ORB IMPACT! -1 ♦"))}else{i.z-=28*t;const s=Math.max(0,Math.min(1,(i.z+9)/11.5));if(i.mesh.position.set(ir[i.lane]*s,5.2-s*2.6,i.z),i.z<=-8.6){const a=i.mesh.position.clone();this.root.remove(i.mesh),this.orbs.splice(n,1),this._damageBoss(25,"PARRY STRIKE!",a,"#FFD700")}}}this.beamTimer-=t,this.beamState==="idle"&&this.beamTimer<=0?(this.beamState="telegraph",this.beamTimer=1.45,this.engine.audio.playSfx("bell",{volume:.75,rate:1.15}),this.statusMsg="⚠ CRIMSON EYE-BEAM CHARGING — PRESS [SPACE] TO REFLECT!",this._renderSubHud()):this.beamState==="telegraph"?(this.beamMesh.material.opacity=.22+Math.sin(e*32)*.14,this.beamMesh.scale.set(.35,1,.35),this.beamTimer<=0&&(this.beamState="firing",this.beamTimer=.45,this.beamMesh.material.opacity=.85,this.beamMesh.scale.set(1.2,1,1.2),this._hurtPlayer("EYE-BEAM HIT! USE [SPACE]!"))):this.beamState==="firing"&&(this.beamMesh.material.opacity=Math.max(0,this.beamTimer*1.8),this.beamTimer<=0&&(this.beamState="idle",this.beamTimer=Math.max(4.8,8.2-this.ringPhase*1),this.beamMesh.material.opacity=0))}}dispose(){this.hudEl&&(this.hudEl.innerHTML="")}}const nv={banquet:eh,lab:Yg,study:qg,chapel:jg,gallery:Zg,belfry:Jg};class iv{constructor(){this.canvas=document.getElementById("game-canvas"),this.state=new ch,this.audio=new mh(this.state),this.host=new vh(this.state,this.audio),this.engine=new bg(this.canvas,this.state,this.audio,this.host),this.touchPad=new Eg(this.engine,this),this.engine.onBeforeTick=t=>this.touchPad.tick(t),this.engine.onRumble=(t,e,n)=>this.touchPad.rumble(t,e,n),this.topHud=document.getElementById("top-hud"),this.foyerBar=document.getElementById("foyer-bar"),this.titleScreen=document.getElementById("title-screen"),this.titleMeta=document.getElementById("title-meta"),this.resultModal=document.getElementById("result-modal"),this.blitzModal=document.getElementById("blitz-modal"),this.pauseModal=document.getElementById("pause-modal"),this.hudScore=document.getElementById("hud-score"),this.hudCombo=document.getElementById("hud-combo"),this.hudOdFill=document.getElementById("hud-od-fill"),this.hudOdPct=document.getElementById("hud-od-pct"),this.hudSeals=document.getElementById("hud-seals"),this.muteBtn=document.getElementById("btn-mute"),this.state.subscribe(()=>this.syncHud()),this._bindUi(),this._buildBlitzGrid(),this._syncSettingsInputs(),this.syncHud(),this.showTitle(),this.engine.start(),window.__VORATH_GAME__={showTitle:()=>this.showTitle(),enterFoyer:()=>this.enterFoyer(),launchChase:(t,e=!0)=>this.launchWingChase(Ts(t),{skipFmv:e}),launchPuzzle:(t,e=!0)=>this.launchWingPuzzle(Ts(t),8,{skipFmv:e}),launchEscape:(t,e=!1)=>this.launchWingEscape(Ts(t),{isFinal:e}),launchAtticBoss:(t=!0)=>this.launchAtticBoss({skipFmv:t}),setTouchDeck:t=>{this.state.updateSetting("touchDeck",t),this.touchPad.refreshVisibility()},showFmvPreview:t=>{const e=Ts(t);return this.host.playFmvBeat({videoUrl:e.fmv,tag:`WING ${e.roman} · APPARITION VISION`,title:`${e.name}: ${e.puzzleTitle}`,subtitle:e.introLine,durationMs:12e3,accent:e.accentHex})},skipFmv:()=>this.host.skipFmv(),showVictory:()=>this.showFinalVictory({timeLeft:24.5,shardsCollected:6,gatesSmashed:4,caughtCount:0}),getState:()=>({...this.state.data}),getActiveMode:()=>this.engine.activeMode}}_bindUi(){var t,e,n,i,s,a,o,l,c,h,d,u,f,p,v,g,m,y,x;document.querySelectorAll(".diff-btn").forEach(_=>{_.addEventListener("click",()=>{this.audio.unlock(),this.audio.playTone(540,.08,"triangle",.14),this.state.setDifficulty(_.dataset.diff),document.querySelectorAll(".diff-btn").forEach(I=>I.classList.toggle("active",I===_))})}),(t=document.getElementById("btn-enter-manor"))==null||t.addEventListener("click",()=>{this.audio.unlock(),this.audio.playSfx("portal",{volume:.72}),this.enterFoyer(!0)}),(e=document.getElementById("btn-title-blitz"))==null||e.addEventListener("click",()=>{this.audio.unlock(),this.blitzModal.classList.remove("hidden")}),(n=document.getElementById("btn-blitz-open"))==null||n.addEventListener("click",()=>{this.blitzModal.classList.remove("hidden")}),(i=document.getElementById("btn-blitz-close"))==null||i.addEventListener("click",()=>{this.blitzModal.classList.add("hidden")}),(s=document.getElementById("btn-blitz-attic-boss"))==null||s.addEventListener("click",()=>{this.blitzModal.classList.add("hidden"),this.titleScreen.classList.add("hidden"),this.launchAtticBoss()}),(a=document.getElementById("btn-blitz-final-escape"))==null||a.addEventListener("click",()=>{this.blitzModal.classList.add("hidden"),this.titleScreen.classList.add("hidden"),this.launchWingEscape(Ce[3],{isFinal:!0})}),(o=document.getElementById("btn-home-foyer"))==null||o.addEventListener("click",()=>{this.resultModal.classList.add("hidden"),this.pauseModal.classList.add("hidden"),this.engine.paused=!1,this.enterFoyer(!1)}),(l=this.muteBtn)==null||l.addEventListener("click",()=>{this.audio.unlock(),this.state.updateSetting("muted",!this.state.data.settings.muted),this.audio.applyVolumes()}),(c=document.getElementById("btn-pause"))==null||c.addEventListener("click",()=>this.togglePause()),(h=document.getElementById("btn-resume"))==null||h.addEventListener("click",()=>this.togglePause(!1)),(d=document.getElementById("btn-pause-foyer"))==null||d.addEventListener("click",()=>{this.togglePause(!1),this.enterFoyer(!1)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>{this.state.resetCampaign(),this._buildBlitzGrid(),this.togglePause(!1),this.enterFoyer(!1),this.host.say("All four seals restored. Fresh blood in the foyer!",{mood:"taunt",duration:3.5})}),(f=document.getElementById("set-bloom"))==null||f.addEventListener("change",_=>{this.state.updateSetting("bloom",_.target.checked)}),(p=document.getElementById("set-fmv"))==null||p.addEventListener("change",_=>{this.state.updateSetting("fmvOverlays",_.target.checked)}),(v=document.getElementById("set-subs"))==null||v.addEventListener("change",_=>{this.state.updateSetting("subtitles",_.target.checked)}),(g=document.getElementById("set-eye"))==null||g.addEventListener("change",_=>{this.state.updateSetting("eyeTracking",_.target.checked)}),(m=document.getElementById("set-touch-deck"))==null||m.addEventListener("change",_=>{this.state.updateSetting("touchDeck",_.target.value),this.touchPad.refreshVisibility()}),(y=document.getElementById("set-music"))==null||y.addEventListener("input",_=>{this.state.updateSetting("musicVolume",Number(_.target.value)),this.audio.applyVolumes()}),(x=document.getElementById("set-sfx"))==null||x.addEventListener("input",_=>{this.state.updateSetting("sfxVolume",Number(_.target.value)),this.audio.applyVolumes()}),window.addEventListener("keydown",_=>{_.defaultPrevented||_.code==="Escape"&&this.state.data.mode!=="title"&&!this.host.isFmvActive()&&(this.blitzModal.classList.contains("hidden")?this.resultModal.classList.contains("hidden")&&this.togglePause():this.blitzModal.classList.add("hidden"))})}_syncSettingsInputs(){const t=this.state.data.settings,e=(n,i,s)=>{const a=document.getElementById(n);a&&(a[i]=s)};e("set-bloom","checked",t.bloom),e("set-fmv","checked",t.fmvOverlays),e("set-subs","checked",t.subtitles),e("set-eye","checked",t.eyeTracking),e("set-touch-deck","value",t.touchDeck||"auto"),e("set-music","value",t.musicVolume),e("set-sfx","value",t.sfxVolume),document.querySelectorAll(".diff-btn").forEach(n=>{n.classList.toggle("active",n.dataset.diff===this.state.data.difficulty)})}_buildBlitzGrid(){const t=document.getElementById("blitz-grid");if(t){t.innerHTML="";for(const e of Ce){const n=this.state.data.wingRanks[e.id],i=document.createElement("div");i.className="blitz-card",i.style.setProperty("--w-accent",e.accentHex),i.innerHTML=`
        <img src="${e.mural}" alt="${e.name}" />
        <div class="blitz-info">
          <h3>${e.roman}. ${e.name} ${n?`<span style="color:#FFD700">[${n}]</span>`:""}</h3>
          <p>${e.puzzleTitle}</p>
          <div class="blitz-btns">
            <button data-act="full" type="button">FULL RUN</button>
            <button data-act="chase" type="button">CHASE</button>
            <button data-act="puzzle" type="button">PUZZLE</button>
            <button data-act="escape" type="button">ESCAPE</button>
          </div>
        </div>
      `,i.querySelectorAll("button").forEach(s=>{s.addEventListener("click",()=>{this.audio.unlock(),this.blitzModal.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.titleScreen.classList.add("hidden"),this.engine.paused=!1;const a=s.dataset.act;a==="full"?this.launchWingChase(e,{skipFmv:!1}):a==="chase"?this.launchWingChase(e,{skipFmv:!0}):a==="puzzle"?this.launchWingPuzzle(e,8,{skipFmv:!0}):a==="escape"&&this.launchWingEscape(e,{isFinal:!1})})}),t.appendChild(i)}}}_buildFoyerBar(){if(this.foyerBar&&(this.foyerBar.innerHTML="",Ce.forEach((t,e)=>{const n=this.state.data.sealsBroken.includes(t.id),i=this.state.data.wingRanks[t.id],s=document.createElement("button");s.type="button",s.className=`wing-crest ${n?"cleared":""}`,s.style.setProperty("--w-accent",t.accentHex),s.innerHTML=`
        <div class="wc-top">
          <span>[${e+1}] WING ${t.roman}</span>
          <span>${n?`✓ ${i||"A"}`:"LOCKED"}</span>
        </div>
        <div class="wc-name">${t.name}</div>
        <div class="wc-sub">${t.puzzleTitle}</div>
      `,s.addEventListener("click",()=>{this.engine.activeMode&&this.engine.activeMode.triggerGlideToWing?this.engine.activeMode.triggerGlideToWing(t):this.launchWingChase(t)}),this.foyerBar.appendChild(s)}),this.state.allSealsBroken())){const t=document.createElement("button");t.type="button",t.className="wing-crest vault-crest",t.style.setProperty("--w-accent","#00FF88"),t.innerHTML=`
        <div class="wc-top"><span>7TH ATTIC</span><span>OPEN!</span></div>
        <div class="wc-name">BOSS SHOWDOWN</div>
        <div class="wc-sub">FACE VORATH</div>
      `,t.addEventListener("click",()=>this.launchAtticBoss()),this.foyerBar.appendChild(t)}}syncHud(){const t=this.state.data;this.hudScore&&(this.hudScore.textContent=t.score.toLocaleString()),this.hudCombo&&(this.hudCombo.textContent=t.combo>0?`×${t.multiplier} (${t.combo})`:"×1"),this.hudOdFill&&(this.hudOdFill.style.width=`${Math.round(t.overdrive)}%`),this.hudOdPct&&(this.hudOdPct.textContent=`${Math.round(t.overdrive)}%`),this.muteBtn&&(this.muteBtn.textContent=t.settings.muted?"♫ OFF":"♫ ON"),this.hudSeals&&(this.hudSeals.innerHTML=Ce.map(e=>{const n=t.sealsBroken.includes(e.id);return`<div class="seal-pip ${n?"broken":""}" style="--seal-col:${e.accentHex}" title="${e.name}: ${n?"Seal Broken":"Active"}"><span>${e.roman}</span></div>`}).join("")),this.titleMeta&&(this.titleMeta.textContent=`HIGH SCORE ${t.highScore.toLocaleString()} · SEALS BROKEN ${t.sealsBroken.length}/${Ce.length} · DIFFICULTY ${t.difficulty.toUpperCase()}`)}togglePause(t=null){const e=t===null?!this.engine.paused:t;this.engine.paused=e,this.pauseModal.classList.toggle("hidden",!e)}showTitle(){this.state.data.mode="title",this.topHud.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.pauseModal.classList.add("hidden"),this.titleScreen.classList.remove("hidden"),this.host.skipFmv(),this.engine.paused=!1,this.engine.setMode(new ql(this.engine,{isTitleBackdrop:!0})),this.syncHud()}async enterFoyer(t=!1){this.state.data.mode="foyer",this.state.data.activeWingId=null,this.titleScreen.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),this.foyerBar.classList.remove("hidden"),this._buildFoyerBar(),this.engine.audio.playMusic("foyer"),this.engine.setMode(new ql(this.engine,{isTitleBackdrop:!1,onSelectWing:e=>this.launchWingChase(e,{skipFmv:!1}),onEnterFinalVault:()=>this.launchAtticBoss()})),t&&await this.host.playFmvBeat({videoUrl:"./assets/fmv/fmv_eye_portal.mp4",tag:"INVITATION VII · OPEN EYE",title:"WELCOME TO VORATH MANOR",subtitle:"Shatter all six Wing Seals, defeat Uncle Vorath in the Attic Showdown, and outrun the Hollow Reaper.",durationMs:2400,accent:"#FFD700"}),this.host.taunt("foyer",{cooldown:.5,mood:"intro",duration:4.8}),this.syncHud()}async launchWingChase(t,{skipFmv:e=!1}={}){this.state.data.mode="chase",this.state.data.activeWingId=t.id,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),e||await this.host.playFmvBeat({videoUrl:t.fmv,tag:`WING ${t.roman} · APPARITION VISION`,title:t.name,subtitle:t.introLine,durationMs:2200,accent:t.accentHex}),this.engine.setMode(new Ag(this.engine,t,{onComplete:n=>{this.launchWingPuzzle(t,n.bonusSeconds,{skipFmv:!0})}}))}async launchWingPuzzle(t,e=0,{skipFmv:n=!0}={}){this.state.data.mode="puzzle",this.state.data.activeWingId=t.id,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),n||await this.host.playFmvBeat({videoUrl:t.fmv,tag:`BOSS CHAMBER · WING ${t.roman}`,title:t.puzzleTitle,subtitle:t.subtitle,durationMs:2e3,accent:t.accentHex});const i=nv[t.id]||eh;this.engine.setMode(new i(this.engine,t,{bonusSeconds:e,onWin:({wingScore:s})=>{this.state.recordWingClear(t.id,s),this._buildBlitzGrid(),this.showModal({tag:`SEAL ${t.roman} SHATTERED!`,title:`${t.name} CONQUERED`,rank:tc(s,this.state.data.difficulty),body:"The lock splits wide — ALARM! The Hollow Reaper is loose in the hallway. Sprint to the Grand Eye Exit Portal!",stats:[{k:"WING SCORE",v:s.toLocaleString()},{k:"MAX STREAK",v:`×${this.state.data.multiplier} (${this.state.data.maxCombo})`},{k:"SEALS",v:`${this.state.data.sealsBroken.length}/${Ce.length}`}],actions:[{label:"☠ RUN ESCAPE PHASE!",cls:"crimson-btn",fn:()=>this.launchWingEscape(t,{isFinal:!1})},{label:"RETURN TO FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})},onFail:({reason:s})=>{this.showModal({tag:`WING ${t.roman} · SEAL HELD`,title:"VORATH LAUGHS",rank:"C",body:s||"Time expired inside the chamber. Strike back immediately with full momentum!",stats:[{k:"TOTAL SCORE",v:this.state.data.score.toLocaleString()},{k:"SEALS",v:`${this.state.data.sealsBroken.length}/${Ce.length}`}],actions:[{label:"↻ RETRY BOSS PUZZLE",cls:"gold-btn",fn:()=>this.launchWingPuzzle(t,6,{skipFmv:!0})},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})}}))}async launchAtticBoss({skipFmv:t=!1}={}){this.state.data.mode="boss",this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),t||await this.host.playFmvBeat({videoUrl:"./assets/fmv/fmv_attic_loomwheel.mp4",tag:"THE SEVENTH INVITATION · FINAL SANCTUM",title:"ATTIC BOSS SHOWDOWN",subtitle:"Shatter all three spinning 24K gold Astrolabe Rings orbiting Uncle Vorath’s Eye!",durationMs:2500,accent:"#FFD700"}),this.engine.setMode(new ev(this.engine,{onVictory:e=>{this.showModal({tag:"THE SEVENTH EYE SHATTERS!",title:"ATTIC BOSS DEFEATED",rank:"S+",body:"Uncle Vorath’s astrolabe rings explode across the dome — the entire manor is collapsing! Sprint through the FINAL GRAND ESCAPE!",stats:[{k:"BOSS SCORE",v:e.scoreEarned.toLocaleString()},{k:"ORB PARRIES",v:String(e.parries)}],actions:[{label:"☠ FINAL GRAND ESCAPE!",cls:"crimson-btn",fn:()=>this.launchWingEscape(Ce[5]||Ce[3],{isFinal:!0})},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})},onFail:({reason:e})=>{this.showModal({tag:"ATTIC SHOWDOWN",title:"THE EYE ENDURES",rank:"B",body:e,stats:[{k:"TOTAL SCORE",v:this.state.data.score.toLocaleString()}],actions:[{label:"↻ REMATCH ATTIC BOSS",cls:"gold-btn",fn:()=>this.launchAtticBoss()},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]})}}))}launchWingEscape(t,{isFinal:e=!1}={}){this.state.data.mode="escape",this.state.data.activeWingId=t.id,this.state.data.isFinalEscape=e,this.titleScreen.classList.add("hidden"),this.foyerBar.classList.add("hidden"),this.resultModal.classList.add("hidden"),this.topHud.classList.remove("hidden"),this.engine.setMode(new Pg(this.engine,t,{isFinal:e,onEscaped:n=>{if(e&&!n.timedOut)this.showFinalVictory(n);else if(n.timedOut)this.showModal({tag:"CORRIDOR COLLAPSE",title:"SWALLOWED BY THE HALL",rank:"B",body:"The shifting labyrinth snapped shut before you reached the Eye Portal. Dash faster and use SPACE Prism Flash to blind the Reaper!",stats:[{k:"SHARDS",v:String(n.shardsCollected)},{k:"MIRRORS",v:String(n.gatesSmashed)},{k:"REAPER HITS",v:String(n.caughtCount)}],actions:[{label:"↻ RETRY ESCAPE",cls:"crimson-btn",fn:()=>this.launchWingEscape(t,{isFinal:e})},{label:"GRAND FOYER",cls:"gold-btn",fn:()=>this.enterFoyer(!1)}]});else{const i=this.state.allSealsBroken();this.showModal({tag:"PORTAL BREACH COMPLETE",title:"ESCAPED THE REAPER!",rank:n.caughtCount===0?"S+":"S",body:i?"ALL SIX SEALS ARE SHATTERED! The 7th Attic Eye Door above the grand staircase is open for the Boss Showdown!":`You dove back into the Grand Foyer with ${n.timeLeft.toFixed(1)}s left! Pick the next sealed wing.`,stats:[{k:"TIME LEFT",v:`${n.timeLeft.toFixed(1)}s`},{k:"SOUL SHARDS",v:String(n.shardsCollected)},{k:"MIRRORS SMASHED",v:String(n.gatesSmashed)},{k:"SEALS BROKEN",v:`${this.state.data.sealsBroken.length}/${Ce.length}`}],actions:i?[{label:"◈ FACE ATTIC BOSS SHOWDOWN",cls:"gold-btn",fn:()=>this.launchAtticBoss()},{label:"GRAND FOYER",cls:"cyan-btn",fn:()=>this.enterFoyer(!1)}]:[{label:"◈ BACK TO GRAND FOYER",cls:"gold-btn",fn:()=>this.enterFoyer(!1)}]})}}}))}showFinalVictory(t){this.state.data.mode="victory",this.host.taunt("victory",{cooldown:0,mood:"clear",duration:6.5}),this.showModal({tag:"THE SEVENTH SEAT IS YOURS",title:"MASTER OF VORATH MANOR",rank:"S+",body:"Every seal shattered, every optical nightmare conquered, and the Hollow Reaper left howling behind the closing Eye.",stats:[{k:"FINAL SCORE",v:this.state.data.score.toLocaleString()},{k:"HIGH SCORE",v:this.state.data.highScore.toLocaleString()},{k:"MAX COMBO",v:String(this.state.data.maxCombo)},{k:"TIME LEFT",v:`${t.timeLeft.toFixed(1)}s`}],actions:[{label:"◈ PLAY AGAIN (GRAND FOYER)",cls:"gold-btn",fn:()=>this.enterFoyer(!1)},{label:"⚡ BLITZ ARCADE",cls:"cyan-btn",fn:()=>{this.resultModal.classList.add("hidden"),this.blitzModal.classList.remove("hidden")}}]})}showModal({tag:t,title:e,rank:n,body:i,stats:s=[],actions:a=[]}){document.getElementById("res-tag").textContent=t,document.getElementById("res-title").textContent=e,document.getElementById("res-rank").textContent=n,document.getElementById("res-body").textContent=i,document.getElementById("res-stats").innerHTML=s.map(l=>`<div class="ms-item"><span>${l.k}</span><strong>${l.v}</strong></div>`).join("");const o=document.getElementById("res-actions");o.innerHTML="";for(const l of a){const c=document.createElement("button");c.type="button",c.className=l.cls||"gold-btn",c.textContent=l.label,c.addEventListener("click",()=>{this.resultModal.classList.add("hidden"),l.fn()}),o.appendChild(c)}this.resultModal.classList.remove("hidden")}}new iv;
